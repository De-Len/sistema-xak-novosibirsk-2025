const auth = require('./auth.controller');
const token = require('./tokens.controller');

module.exports = {
  login: auth.login,
  rejectToken: token.rejectToken,
  refreshToken: token.refreshToken,
}