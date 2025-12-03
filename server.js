const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

// Render server PORT
const PORT = process.env.PORT || 5000;

// Users.json FILE PATH (Render uchun to‘g‘ri)
const dbPath = path.join(__dirname, "users.json");

// Read DB
const readDB = () => {
  return JSON.parse(fs.readFileSync(dbPath, "utf8"));
};

// Write DB
const writeDB = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};


// CREATE (POST)
app.post("/users", (req, res) => {
  const users = readDB();
  const newUser = {
    id: Date.now(),
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    avatar: req.body.avatar,
    info: req.body.info
  };

  users.push(newUser);
  writeDB(users);
  res.json(newUser);
});


// READ ALL
app.get("/users", (req, res) => {
  res.json(readDB());
});


// READ ONE
app.get("/users/:id", (req, res) => {
  const users = readDB();
  const user = users.find(u => u.id == req.params.id);

  user
    ? res.json(user)
    : res.status(404).json({ msg: "User not found" });
});


// UPDATE
app.put("/users/:id", (req, res) => {
  const users = readDB();
  const index = users.findIndex(u => u.id == req.params.id);

  if (index === -1)
    return res.status(404).json({ msg: "User not found" });

  users[index] = { ...users[index], ...req.body };
  writeDB(users);

  res.json(users[index]);
});


// DELETE
app.delete("/users/:id", (req, res) => {
  const users = readDB();
  const newUsers = users.filter(u => u.id != req.params.id);

  if (newUsers.length === users.length)
    return res.status(404).json({ msg: "User not found" });

  writeDB(newUsers);

  res.json({ msg: "Deleted" });
});


// START SERVER
app.listen(PORT, () => console.log("Server running on port " + PORT));
