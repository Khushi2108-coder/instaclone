const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;


app.use(cors());


app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));


app.use((err, req, res, next) => {
  if (err.type === "entity.too.large") {
    return res.status(413).json({ success: false, message: "Image too large. Please use a smaller image." });
  }
  next(err);
});

const filePath    = path.join(__dirname, "users.json");
const postsFile   = path.join(__dirname, "posts.json");
const storiesFile = path.join(__dirname, "stories.json");


function readJSON(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch {
    return [];
  }
}

function writeJSON(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf-8");
}

// ── in-memory state ──────────────────────────────────────────
let posts   = readJSON(postsFile);
let stories = readJSON(storiesFile);

// ================= SIGNUP =================
app.post("/signup", (req, res) => {
  const newUser = req.body;
  const users = readJSON(filePath);

  if (users.find(u => u.username === newUser.username)) {
    return res.status(400).json({ success: false, message: "Username already exists" });
  }

  users.push(newUser);
  writeJSON(filePath, users);
  res.status(201).json({ success: true, message: "User created successfully" });
});

// ================= LOGIN =================
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const users = readJSON(filePath);
  const validUser = users.find(u => u.username === username && u.password === password);

  if (!validUser) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

  res.json({ success: true, message: "Login successful", username: validUser.username });
});

// ================= POSTS =================
app.get("/posts", (req, res) => {
  res.json(posts);
});

app.post("/createPost", (req, res) => {
  const { username, caption, imageUrl } = req.body;

  if (!username || !imageUrl) {
    return res.status(400).json({ success: false, message: "username and imageUrl are required" });
  }

  const newPost = {
    id: Date.now(),
    username,
    caption: caption || "",
    imageUrl,
    createdAt: new Date().toISOString()
  };

  posts.unshift(newPost);
  writeJSON(postsFile, posts);

  res.status(201).json({ success: true, message: "Post created", post: newPost });
});

app.delete("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  posts = posts.filter(p => p.id !== id);
  writeJSON(postsFile, posts);
  res.json({ success: true, message: "Post deleted" });
});

// ================= STORIES =================
app.get("/stories", (req, res) => {
  res.json(stories);
});

app.post("/stories", (req, res) => {
  console.log("📥 POST /stories - body keys:", Object.keys(req.body));

  const { username, image } = req.body;

  if (!username || !image) {
    return res.status(400).json({ success: false, message: "username and image are required" });
  }

  const story = {
    id: Date.now(),
    username,
    image,
    createdAt: new Date().toISOString()
  };

  stories.unshift(story);
  writeJSON(storiesFile, stories);

  console.log(`✅ Story saved for ${username}, total stories: ${stories.length}`);
  res.status(201).json(story);
});

app.delete("/stories/:id", (req, res) => {
  const id = parseInt(req.params.id);
  stories = stories.filter(s => s.id !== id);
  writeJSON(storiesFile, stories);
  res.json({ success: true, message: "Story deleted" });
});


// ================= USER PROFILE =================

// GET user by username
app.get("/user/:username", (req, res) => {
  const users = readJSON(filePath);
  const user = users.find(u => u.username === req.params.username);
  if (!user) return res.status(404).json({ success: false, message: "User not found" });
  // Don't send password
  const { password, ...safeUser } = user;
  res.json({ success: true, user: safeUser });
});

// PUT update user profile
app.put("/user/:username", (req, res) => {
  const users = readJSON(filePath);
  const idx = users.findIndex(u => u.username === req.params.username);
  if (idx === -1) return res.status(404).json({ success: false, message: "User not found" });

  const { fullName, emailOrMobile, bio, avatar, password, dateOfBirth } = req.body;
  if (fullName)                 users[idx].fullName       = fullName;
  if (emailOrMobile)            users[idx].emailOrMobile  = emailOrMobile;
  if (bio !== undefined)        users[idx].bio            = bio;
  if (avatar !== undefined)     users[idx].avatar         = avatar;
  if (password)                 users[idx].password       = password;
  if (dateOfBirth)              users[idx].dateOfBirth    = dateOfBirth;
  users[idx].updatedAt = new Date().toISOString();

  writeJSON(filePath, users);
  const { password: _pw, ...safeUser } = users[idx]; // exclude password from response
  res.json({ success: true, message: "Profile updated", user: safeUser });
});

// GET posts by username
app.get("/posts/user/:username", (req, res) => {
  const userPosts = posts.filter(p => p.username === req.params.username);
  res.json(userPosts);
});

// ================= SEED PICSUM POSTS =================
app.post("/seedPosts", async (req, res) => {
  try {
    const count = req.body.count || 8;
    const [usersRes, imagesRes, captionsRes] = await Promise.all([
      fetch("https://jsonplaceholder.typicode.com/users"),
      fetch(`https://picsum.photos/v2/list?page=${Math.floor(Math.random()*20)+1}&limit=${count}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${count}`)
    ]);

    const usersData    = await usersRes.json();
    const imagesData   = await imagesRes.json();
    const captionsData = await captionsRes.json();

    const seeded = usersData.slice(0, count).map((user, i) => ({
      id: Date.now() + i,
      username: user.username,
      caption: captionsData[i]?.title || "",
      imageUrl: imagesData[i]?.download_url || "",
      createdAt: new Date().toISOString(),
      seeded: true
    }));

    posts = [...seeded, ...posts];
    writeJSON(postsFile, posts);

    res.json({ success: true, message: `Seeded ${seeded.length} posts`, posts: seeded });
  } catch (err) {
    res.status(500).json({ success: false, message: "Seed failed: " + err.message });
  }
});

// ── start server ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`   Posts loaded: ${posts.length}`);
  console.log(`   Stories loaded: ${stories.length}`);
});