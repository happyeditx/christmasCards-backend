import { MongoClient } from "mongodb";
import "dotenv/config";

const mongoLink = process.env.MONGO_URI;

const client = new MongoClient(mongoLink);
let db;

export async function connectDB() {
  try {
    await client.connect();
    db = client.db("christmas_cards");
    await db.command({ ping: 1 });
    console.log("Connected to MongoDB successfully");
  } catch (error) {
    console.error("Database connection error:", error.message);
    throw error;
  }
}

export function getDB() {
  return db;
}

export function dbConnect(collectionName) {
  const db = getDB();
  const collection = db.collection(collectionName);
  console.log(collection);
  return collection;
}
