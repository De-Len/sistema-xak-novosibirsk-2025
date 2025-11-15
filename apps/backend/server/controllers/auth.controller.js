const bcrypt = require('bcryptjs');
const { Users } = require('../db/models');
const createError = require('http-errors');
const { createTokensAndSession } = require('../utils/session');

async function login(authCode, password) {
  const user = await Users.findOne({ where: { authCode } });
  if (!user) {
    throw createError(401, 'Неверный id');
  }

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) {
    throw createError(401, 'Неверный пароль');
  }

  return createTokensAndSession(user)
}

module.exports = { login };
