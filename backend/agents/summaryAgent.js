const askGroq = require("../utils/groqClient");

async function summaryAgent(text) {
  return await askGroq("Summarize in simple words:\n" + text);
}

module.exports = summaryAgent;