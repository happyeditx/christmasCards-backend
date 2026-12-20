//server setup
import express from "express";
const app = express();
const port = 3000;

//db conncect
import { connectDB } from "./database.js";
await connectDB();

//what server needs to function
//       package
app.use(express.json());
//      port used local host
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

//main endpoint
app.get("/", async (req, res) => {
  try {
    res.send("Hello! This is where the API will be :)! Try /users");
  } catch (error) {
    res.status(500).send("Couldn't connect to server");
  }
});

//routes created
import users from "./routes/users.js";

//routes used
app.use("/users", users);
