import express from "express";
import { dbConnect } from "../database.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    let collection = dbConnect("");
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.post("/", async (req, res) => {
  try {
    let collection = dbConnect("");
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.put("/", async (req, res) => {
  try {
    let collection = dbConnect("");
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.delete("/", async (req, res) => {
  try {
    let collection = dbConnect("");
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;
