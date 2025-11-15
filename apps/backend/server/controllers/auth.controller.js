const bcrypt = require('bcryptjs');
const { Users } = require('../db/models');
const createError = require('http-errors');
const { createTokensAndSession } = require('../utils/session');

async function register(authCode, password, name) {
  const exists = await Users.findOne({ where: { authCode } });
  if (exists) {
    throw createError(400, 'Пользователь уже существует');
  }

  const hash = bcrypt.hashSync(password, 10);

  const user = await Users.create({
    authCode,
    password: hash,
    name,
  });

  return createTokensAndSession(user)
}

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

module.exports = { register, login };
