const { sendStreamingQuery } = require('../utils/sendQuery');
const { sendStandardQuery } = require('../utils/sendQueryBase');

async function sendStreamingQueryController(requestBody, onChunkReceived, onError, onComplete) {
  try {
    await sendStreamingQuery(requestBody, onChunkReceived, onError, onComplete);
  } catch (err) {
    console.error("Ошибка в контроллере streaming query:", err);
    onError(err.message);
    onComplete();
  }
}

async function sendStandardQueryController(requestBody) {
  try {
    return await sendStandardQuery(requestBody);
  } catch (err) {
    console.error("Ошибка в стандартном контроллере:", err);
    throw err;
  }
}

module.exports = {
  sendStreamingQueryController,
  sendStandardQueryController
};
