const express = require("express");
const app = express();

let killSwitch = "ON";

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.get("/killswitch", (req, res) => {
    res.send(killSwitch);
});

app.get("/on", (req, res) => {
    killSwitch = "ON";
    res.send("Switch ON");
});

app.get("/off", (req, res) => {
    killSwitch = "OFF";
    res.send("Switch OFF");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Running"));