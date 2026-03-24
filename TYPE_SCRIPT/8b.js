const express = require('express');
const bcrypt = require('bcryptjs');

const app = express();

app.use(express.json());

//temp storage for user
const users = [];


/* ----------------REGISTER (GET)--------------*/

app.get('/register', (req, res) => {
    res.send("Register page working. use POST/register to register new user.");
});

//------------------------REGISTER (POST)------------------------


app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).send("username password are require");
    }
    //check if user already exists
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
        return res.status(400).send("user already exists");
    }
    //hash password and store the user
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ username, password: hashedPassword });
    res.send("user registered successfully");

});

//------------------------LOGIN (GET)---------------------------
app.get('/login', (req, res) => {
    res.send("Login page working. Use POST/login to login");
});

//-------------------------LOGIN (POST)--------------------------


app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).send("Username and password are require");
    }
    const user = users.find(u => u.username === username);
    if (user && await bcrypt.compare(password, user.password)) {
        res.send("Login successful");
    } else {
        res.status(401).send("Invalid credentials");
    }
});

app.listen(8000, () => {
    console.log("server is running on port 8000");
});
//http://localhost:8000/register
//http://localhost:8000/login