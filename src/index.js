import express from "express";

const app = express();

const port = 8000;

app.get("/", (req, res) => {
  console.log("Home screen loaded:");
  res.send("Hello World");
});

app.listen(port, () => {
  console.log("Server is running at port:", port);
});
