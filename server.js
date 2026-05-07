
const http = require('http');

// Simple in-memory "Database" for Project 2
let users = [
    { id: 1, name: "Intern Admin", role: "Developer" },
    { id: 2, name: "DecodeLabs Bot", role: "Automator" }
];

const PORT = 3000;

const server = http.createServer((req, res) => {
    // Set CORS headers for frontend integration
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // GET /users - Retrieve the healthy organism
    if (req.url === '/users' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(users));
    } 
    
    // POST /users - The "Action": Creation
    else if (req.url === '/users' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                const newUser = JSON.parse(body);
                
                // Pillar 4: Basic Data Validation
                if (!newUser.name || !newUser.role) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: "Validation Failed: Name and Role required" }));
                    return;
                }

                newUser.id = users.length + 1;
                users.push(newUser);

                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: "User Created Successfully", user: newUser }));
            } catch (err) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: "Invalid JSON format" }));
            }
        });
    } 
    
    // 404 - Resource Not Found
    else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: "Endpoint not found. Use GET/POST on /users" }));
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
    console.log('Project 2: Backend API Engine - Status: Healthy');
});
