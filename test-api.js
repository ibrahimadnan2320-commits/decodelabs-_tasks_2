
// Run this after starting server.js to test the API
async function testAPI() {
    console.log("Fetching users...");
    const response = await fetch('http://localhost:3000/users');
    const data = await response.json();
    console.log("Current Users:", data);
}
testAPI();
