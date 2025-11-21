require("dotenv").config();

const express = require("express");
const cors = require("cors");
const router = require("./routes");

require("./config/dbConfig");

const server = express();

server.use(cors());

server.use(express.json());

server.use(router);

const PORT = 3000 || process.env.PORT;

server.listen(PORT, () => {
  console.log("server is successfully running in", PORT);
});
