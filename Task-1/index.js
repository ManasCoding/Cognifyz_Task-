import express from "express";
const app = express();
const port = 5000;
import cookieParser from "cookie-parser";




app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(express.static(Path.join(__dirname, "public")));
app.use(cookieParser());


app.get("/", function (req, res) {
    res.render("signup", { user: null });
});


app.post("/submit", (req, res) => {
    const userData = {
        username: req.body.username,
        email: req.body.email
    };
    

    res.render("signup", { user: userData });
});



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});