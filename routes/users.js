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
      name: req.body.name,
      email: req.body.email,
      role: req.body.role,
    });
    res.status(200).json(req.body.name + " has been added");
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
    console.log(result);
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
