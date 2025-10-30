const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let blogs = [];

app.get("/api/blogs", (req, res) => {
  res.json(blogs);
});

app.post("/api/blogs", (req, res) => {
  const { title, description } = req.body;
  const newBlog = { title, description, date: new Date() };
  blogs.push(newBlog);
  res.json({ message: "Blog added successfully!" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
