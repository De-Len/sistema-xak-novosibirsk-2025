const auth = require('./auth.controller');
const token = require('./tokens.controller');
const chat = require('./chat.controller');

module.exports = {
  login: auth.login,
  rejectToken: token.rejectToken,
  refreshToken: token.refreshToken,
  sendStandardQuery: chat.sendStandardQueryController,
  sendStreamingQuery: chat.sendStreamingQueryController,
}