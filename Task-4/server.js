import express from "express";

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index", { error: null, success: null });
});

app.post("/register", (req, res) => {
  const { username, password } = req.body;

  // Server-side validation
  if (password.length < 8) {
    return res.render("index", {
      error: "Password must be at least 8 characters long",
      success: null
    });
  }

  res.render("index", {
    error: null,
    success: "Registration successful!"
  });
});

app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}`);
});