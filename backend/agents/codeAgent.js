const askGroq = require("../utils/groqClient");

async function codeAgent(prompt) {
  return await askGroq("Write code:\n" + prompt);
}

module.exports = codeAgent;