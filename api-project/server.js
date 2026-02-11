import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(express.json());


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const getUsers = () => {
  const filePath = path.join(__dirname, "data", "users.json"); 
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
};


app.get("/", (req, res) => {
  res.send("REST API Running...");
});

//  Get all users
app.get("/users", (req, res) => {
  const users = getUsers();
  res.json(users);
});

// Search users by name

app.get("/users/search", (req, res) => {
  const users = getUsers();
  const name = req.query.name || "";
  const result = users.filter(u =>
    u.name.toLowerCase().includes(name.toLowerCase())
  );
  res.json(result);
});

//  Get adults only (age >= 18)
app.get("/users/adults", (req, res) => {
  const users = getUsers();
  const adults = users.filter(u => u.age >= 18);
  res.json(adults);
});

//  Get only emails
app.get("/users/emails", (req, res) => {
  const users = getUsers();
  const emails = users.map(u => u.email);
  res.json(emails);
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
