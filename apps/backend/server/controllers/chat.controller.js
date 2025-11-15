const { UsersState } = require('../db/models');
const config = require("../config/config.json");
const {
  api_key,
  api_url,
} = config;

let CURRENT_CHAT_ID = null;

async function sendQuery(requestBody) {
  try {
    if (!CURRENT_CHAT_ID) {
      requestBody.user_input = '';
    }

    if (CURRENT_CHAT_ID && !requestBody.chat_id) {
      requestBody.chat_id = CURRENT_CHAT_ID;
    }

    const response = await fetch(`${api_url}/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': api_key
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`HTTP error! Status: ${response.status}, Detail: ${errorData.detail}`);
    }

    let data = await response.json();

    if (data?.content && typeof data.content === "string") {
      try {
        data.content = JSON.parse(data.content);
      } catch (e) { }
    }

    if (data?.chat_id && !CURRENT_CHAT_ID) {
      CURRENT_CHAT_ID = data.chat_id;
    }

    if (data?.is_analysis === true && data?.content) {
      const c = data.content;
      const status = [
        c.emotional_exhaustion,
        c.depersonalization,
        c.reduction_of_achievements,
        c.burnout_index
      ];

      await UsersState.create({
        userId: requestBody.userId,
        summary: null,
        recommendations: c.recommendations,
        status: status,
      });
    }

    return data;

  } catch (err) {
    throw err;
  }
}

module.exports = {
  sendQuery
};
