const askGroq = require("../utils/groqClient");

async function ideaAgent(prompt) {
  return await askGroq("Give creative ideas:\n" + prompt);
}

module.exports = ideaAgent;