const routerAuth = require('express').Router();
const asyncHandler = require('express-async-handler');
const Joi = require('joi');
const createError = require('http-errors');
const { register, login } = require('../controllers/auth.controller');

routerAuth.post(
  '/registration',
  asyncHandler(async (req, res) => {
    const {
      password, authCode, name,
    } = req.body;
    const schema = Joi.object({
      password: Joi.string()
        .required()
        .min(5)
        .error(() => createError(400, 'Длина пароля должна быть больше 5 символов')),
      authCode: Joi.string()
        .required()
        .error(() => createError(400, 'Email обязательное поле')),
      name: Joi.string().error(() => createError(400, 'Name обязательное поле'))
    });
    await schema.validateAsync(req.body);

    res.send(await register(authCode, password, name));
  }),
);

routerAuth.post(
  '/login',
  asyncHandler(async (req, res) => {
    const schema = Joi.object({
      password: Joi.string()
        .required()
        .min(5)
        .error(() => createError(400, 'Длина пароля должна быть больше 5 символов')),
      authCode: Joi.string()
        .required()
        .error(() => createError(400, 'AuthCode обязательное поле')),
    });
    await schema.validateAsync(req.body);

    res.send(await login(req.body.authCode, req.body.password));
  }),
);

module.exports = routerAuth;
