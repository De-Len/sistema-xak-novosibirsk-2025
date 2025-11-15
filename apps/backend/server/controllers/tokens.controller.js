const createError = require('http-errors');
const { Sessions } = require('../db/models');
const { createTokensAndSession } = require('../utils/session');

const { userNotFound } = require('../enums/errors');

async function refreshToken(token) {
  const session = await Sessions.findOne({ where: { refreshToken: token }});
  if (!session) throw createError('Сессия не найдена');
  const user = session.userId;
  if (!user) throw createError(userNotFound);
  await Sessions.destroy({ where: { refreshToken: token } });
  return createTokensAndSession(user);
}

async function rejectToken(token) {
  return Sessions.destroy({ where: { refreshToken: token } });
}

module.exports = {
  refreshToken,
  rejectToken,
};
