const express = require("express");
const route = express.Router();
const url = "https://jsonplaceholder.typicode.com";

route.get("/todos/{:id}", async (req, res) => {
  //   try {
  const id = req.params.id;
  const uri = `${url}/todos/${id}`;
  //     const response = await fetch(uri);
  //     const result = await response.json();
  //     res.json(result);
  //   } catch (e) {
  //     console.log(e.message);
  //   }
  fetch(uri) //returns block of promise
    .then((response) => response.json()) //wait the promises to get resolved
    .then((result) => res.send(result)) //resolved parsed promise can be returned
    .catch((e) => console.log(e.message));
});

route.get("/posts/{:id}", async (req, res) => {
  const id = req.params.id;
  const uri = `${url}/posts/${id}`;
  fetch(uri)
    .then((response) => response.json())
    .then((result) => res.send(result))
    .catch((e) => console.log(e.message));
});

route.post("/posts", async (req, res) => {
  const body = req.body;
  const uri = `${url}/posts`;
  fetch(uri, {
    method: "POST",
    body: JSON.stringify(body),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then((response) => response.json())
    .then((result) => res.send(result));
});

route.put("/posts/{:id}", async (req, res) => {
  const body = req.body;
  const id = req.params.id;
  const uri = `${url}/posts/${id}`;
  fetch(uri, {
    method: "PUT",
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
  })
    .then((response) => response.json())
    .then((result) => res.send(result));
});

module.exports = route;
