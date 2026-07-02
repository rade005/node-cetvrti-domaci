
const http = require('http');
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, "users.json");
console.log(filePath);

const server = http.createServer((req, res) => {

    let body = '';

    req.on("data", chunk => {
        body += chunk.toString();
    });

    req.on("end", () => {
        const data = JSON.parse(body);

        if(!data.hasOwnProperty("email") || !data.hasOwnProperty("password")) {
            res.writeHead(400, {"Content-Type": "application/json"});

            const jsonResponse = JSON.stringify({success: false, message: "Missing email or password"});
            res.end(jsonResponse);
            return;
        }

        let users = JSON.parse(fs.readFileSync(filePath, "utf8"));

        const existingUser = users.find(user => user.email === data.email);
        if(existingUser) {
            res.writeHead(409, {"Content-Type": "application/json"});
            return res.end(JSON.stringify({success: false, error: "User already exists"}));
        }
        users.push(data);

        fs.writeFileSync(filePath, JSON.stringify(users));

        const successResponse = JSON.stringify({success: true, message: "Uspesno ste pozvali API"});
        res.end(successResponse);
    })

});
server.listen(3000);