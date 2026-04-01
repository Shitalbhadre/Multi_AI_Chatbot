require("dotenv").config();

const express = require("express");
const cors = require("cors");

const generalAgent = require("./agents/generalAgent");
const summaryAgent = require("./agents/summaryAgent");
const translatorAgent = require("./agents/translatorAgent");
const codeAgent = require("./agents/codeAgent");
const ideaAgent = require("./agents/ideaAgent");
const pipeline = require("./pipeline/pipeline");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
    const { message } = req.body;

    let reply;

    try {
        if (message.includes("code")) {
            reply = await codeAgent(message);
        } else if (message.includes("summary")) {
            reply = await summaryAgent(message);
        } else if (message.startsWith("translate")) {
            const parts = message.split(" to ");
            const text = parts[0].replace("translate", "").trim();
            const lang = parts[1] || "Marathi";

            reply = await translatorAgent(text, lang);
        } else if (message.includes("idea")) {
            reply = await ideaAgent(message);
        } else if (message.includes("pipeline")) {
            reply = await pipeline(message);
        } else {
            reply = await generalAgent(message);
        }

        res.json({ reply });

    } catch (err) {
        console.error(err);
        res.json({ reply: "Error: " + err.message });
    }
});

app.listen(3000, () => {
    console.log("🚀 Backend running on port 3000");
});