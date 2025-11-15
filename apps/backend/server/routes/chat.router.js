const routerChat = require('express').Router();
const asyncHandler = require('express-async-handler');
const Joi = require('joi');
const { sendStreamingQueryController, sendStandardQueryController } = require('../controllers/chat.controller');

routerChat.post(
  '/stream',
  asyncHandler(async (req, res) => {
    const schema = Joi.object({
      query: Joi.string().optional(),
      options: Joi.object().optional()
    });

    await schema.validateAsync(req.body);

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    await sendStreamingQueryController(req.body,
      (chunk) => res.write(`data: ${JSON.stringify(chunk)}\n\n`),
      (error) => res.write(`data: ${JSON.stringify({ error })}\n\n`),
      () => res.end()
    );
  })
);

routerChat.post(
  '/query',
  asyncHandler(async (req, res) => {

    const schema = Joi.object({
      query: Joi.string().optional(),
      options: Joi.object().optional(),
      chat_id: Joi.string().optional()
    });

    await schema.validateAsync(req.body);

    const result = await sendStandardQueryController(req.body);

    res.send(result);
  })
);

module.exports = routerChat;
