import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static("public"));
let posts = [];
let newID = 1;

app.get("/", (req, res) => {
    res.render("index.ejs", {posts});
});

app.post("/submit", (req, res) => {
    const {name, title, body} = req.body;
    const date = new Date();
    const post = {id: newID++, name, title, body, date: date.toLocaleString()};
    posts.unshift(post);
    res.redirect("/");
});

app.post("/edit/:id", (req, res) => {
    const {name, title, body} = req.body;
    const postId = Number(req.params.id);
    let index = -1;

    for (let i = 0; i < posts.length; i++) {
        if (posts[i].id === postId) {
            index = i;
            break;
        }
    }
    if (index !== -1) {
        posts[index] = {id: posts[index].id, name, title, body, date: new Date().toLocaleString()};
    }
    res.redirect("/");
});

app.post("/delete/:id", (req, res) => {
    const postId = Number(req.params.id);
    let remainingPosts = [];

    for (let i = 0; i < posts.length; i++) {
        let p = posts[i];
        if (p.id !== postId) {
            remainingPosts.push(p);
        }
    }

    posts = remainingPosts;
    res.redirect("/");
});

app.listen(port, () => {
    console.log(`Server running on localhost:${port}`);
});
