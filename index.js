//CRUD
// C -> Create
//status 200 , 400, 500

const database = {
  todos: [],
};

const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res
    .status(200)
    .json({ status: "success", message: "Welcome to the API 8000" });
});

app.post("/create-todo", (req, res) => {
  // Logic to create a new todo item

  const title = req.body?.title;

  if (!title) {
    return res
      .status(404)
      .json({ status: "error", message: "Title not found" });
  }

  database.todos.push({ title });

  res
    .status(201)
    .json({
      status: "success",
      message: "Todo created successfully",
      data: database.todos,
    });
});

app.listen(8000, () => {
  console.log(`Server is running on port 8000`);
});
