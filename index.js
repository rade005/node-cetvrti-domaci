
const http = require('http');
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, "users.json");
console.log(filePath);

const server = http.createServer((req, res) => {
       if(req.method !== 'POST' || req.url !== "/register"){
           res.writeHead(404, {"Content-Type": "application/json"});
           return res.end(JSON.stringify({
               success: false,
               message: "Route not found"
           }));
       }

    let body = '';

    req.on("data", chunk => {
        body += chunk.toString();
    });

    req.on("end", () => {

        let data;
        try {
            data = JSON.parse(body);
        } catch (err) {
            res.writeHead(404, {"Content-Type": "application/json"});
            return res.end(JSON.stringify({
                success: false,
                message: "Invalid JSON"
            }));
        }

        if(!data.hasOwnProperty("email") || !data.hasOwnProperty("password")) {
            res.writeHead(400, {"Content-Type": "application/json"});

            return res.end(JSON.stringify({
                success: false, message: "Missing email or password"}));
        }

        let users = JSON.parse(fs.readFileSync(filePath, "utf8"));

        const existingUser = users.find(user => user.email === data.email);

        if(existingUser) {
            res.writeHead(409, {"Content-Type": "application/json"});
            return res.end(JSON.stringify({success: false, error: "User already exists"}));
        }
        users.push(data);

        fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

        return res.end(JSON.stringify({success: true, message: "Uspesno ste pozvali API"
        }));
    })
});
server.listen(3000, () => {
    console.log("Server is running on port http://localhost:3000");
});