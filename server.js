const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.redirect("/dashboard");
});

app.use("/", require("./routes/studentRoutes"));

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
