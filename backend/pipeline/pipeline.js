const generalAgent = require("../agents/generalAgent");
const summaryAgent = require("../agents/summaryAgent");
const translatorAgent = require("../agents/translatorAgent");

async function pipeline(input) {
  const step1 = await generalAgent(input);
  const step2 = await summaryAgent(step1);
  const step3 = await translatorAgent(step2);

  return step3;
}

module.exports = pipeline;