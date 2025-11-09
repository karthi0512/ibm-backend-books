const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

let public_routes = require("./general.js").general;
let auth_routes = require("./auth_users.js").authenticated;

app.use("/customer", auth_routes);
app.use("/", public_routes);

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
