const routerChat = require('express').Router();
const asyncHandler = require('express-async-handler');
const Joi = require('joi');
const { sendQuery } = require('../controllers/chat.controller');

routerChat.post(
  '/',
  asyncHandler(async (req, res) => {
    const schema = Joi.object({
      user_input: Joi.string().optional(),
      options: Joi.object().optional(),
      chat_id: Joi.string().optional()
    });

    await schema.validateAsync(req.body);

    const requestBody = { ...req.body, userId: req.user.id };

    const result = await sendQuery(requestBody);

    res.send(result);
  })
);


module.exports = routerChat;
