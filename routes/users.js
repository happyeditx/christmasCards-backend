import { dbConnect } from "../database.js";

import express from "express";

//create router
const router = express.Router();

//get all users
router.get("/", async (req, res) => {
  try {
    let collection = dbConnect("users");
    let users = await collection.find({}).toArray();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

//add a new user
router.post("/", async (req, res) => {
  try {
    let collection = dbConnect("users");
    await collection.insertOne({
      username: req.body.username,
      password: req.body.password,
      role: req.body.role,
    });
    res.status(200).json(req.body.username + " has been added");
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

//login
router.post("/login", async (req, res) => {
  try {
    let collection = dbConnect("users");
    const { username, password } = req.body;
    //CHECK IF EXISTS & RETURn PASSWORD AND USERNAME
    const user = await collection.findOne(
      { username: username },
      { projection: { username: 1, password: 1 } },
    );
    console.log(username, password);
    // NO USER
    if (!user) {
      return res.status(401).json({
        login: false,
        message:
          "User not found, please check your username or click on forgot username",
      });
    }
    console.log(user.password);
    // password match
    if (user.password == password) {
      res.send("Login succesful");
    } else {
      res.status(401).json({
        login: false,
        message: "Invalid password. Please try again",
        data: { username: username, password: password },
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

//clear all users -> wipe clean
router.delete("/", async (req, res) => {
  try {
    let collection = await dbConnect("users");
    const result = await collection.deleteMany({});
    res.status(200).json({
      message: "Collection successfully emptied",
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

//delete a user
router.delete("/:username", async (req, res) => {
  try {
    let collection = await dbConnect("users");
    let name = req.params.username;
    let result = await collection.deleteOne({ name: cardId });
    res.send("You have successfully removed:" + name);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;
