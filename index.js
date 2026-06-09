const express = require("express");

const app = express();

app.use(express.json());

app.use(express.static("public"));

app.use(
"/users",
require("./routes/user.routes")
);

app.listen(3000, () => {
console.log("Server running on port 3000");
});
