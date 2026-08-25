import express from "express";
// import
import cors from "cors"
// import connectD from "../Config/Config";
import connectDB from "../Config/Config";
import route from "../Router/Router";
const app = express();

app.use(express.json());

app.use(
  cors({
    origin: true, // reflect request origin
    credentials: true,
  })
);
connectDB();

app.get("/", (req, res) => {
  res.send("MongoDB Local Server Connected 🚀");
});

app.use("/nodedemo/", route);

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
