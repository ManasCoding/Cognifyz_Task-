import express from "express";

const app = express();
const PORT = 3000;

app.use(express.static("public"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("signup");
});

app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}`);
});