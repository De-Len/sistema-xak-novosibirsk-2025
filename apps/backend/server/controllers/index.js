const auth = require('./auth.controller');
const token = require('./tokens.controller');
const chat = require('./chat.controller');
const state = require('./state.controller');

module.exports = {
  login: auth.login,
  rejectToken: token.rejectToken,
  refreshToken: token.refreshToken,
  sendStandardQuery: chat.sendQuery,
  getState: state.getState,
  getStateDepartment: state.getStateDepartment,
}