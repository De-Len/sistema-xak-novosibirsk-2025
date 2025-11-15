const auth = require('./auth.controller');
const token = require('./tokens.controller');

module.exports = {
  login: auth.login,
  register: auth.register,
  rejectToken: token.rejectToken,
  refreshToken: token.refreshToken,
}