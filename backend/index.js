const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());
app.use(express.json());
const router = require("./routes/index");


app.use("/api/v1",router);

app.listen(4002);       