const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/killswitch", (req, res) => {
    res.send("ON");
});

app.listen(PORT, () => {
    console.log("Server running");
});