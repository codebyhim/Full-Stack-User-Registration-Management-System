import { users } from "./data.js";
import express from "express";
import cors from "cors";
const port = 3000;
const myapp = express();

// middlewares 
myapp.use(express.json())  // body can be used by req and res
myapp.use(cors()) //cross-origin resource sharing

// i will create routes.

myapp.post("/addUser", (req, res) => {
    let body = req.body;  //name, email, password (3 keys)
    let userObj = {id : users.length + 1, ...body }; // (4 keys)
    users.push(userObj);
    res.status(201).send(userObj);
})

myapp.get("/", (req, res) => {
    res.status(200).send(users);
})

// start the server from here 
myapp.listen(port, () => {
    console.log("Server has been started...");
})