const express = require("express");
const { PORT } = require("./config");
const app = express();
const connectDB = require("./db");
app.use(express.json());
connectDB();

const authRouter = require("./routes/auth");


app.use("/api", authRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
