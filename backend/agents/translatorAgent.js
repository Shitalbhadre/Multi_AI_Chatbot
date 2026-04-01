const askGroq = require("../utils/groqClient");

async function translatorAgent(text, targetLang) {
  return await askGroq(
    `Translate ONLY the sentence into ${targetLang}. 
     Do NOT explain. Do NOT add extra text:\n${text}`
  );
}

module.exports = translatorAgent;