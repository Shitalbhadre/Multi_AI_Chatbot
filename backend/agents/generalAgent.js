const askGroq = require("../utils/groqClient");

async function generalAgent(prompt) {
  return await askGroq("Explain in short and simple points:\n" + prompt);
}

module.exports = generalAgent;