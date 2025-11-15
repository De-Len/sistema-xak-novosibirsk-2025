const routerState = require('express').Router();
const asyncHandler = require('express-async-handler');
const { getState } = require('../controllers/state.controller');

routerState.route('/').get(
  asyncHandler(async (req, res) => {
    res.send(await getState({ userId: req.user.id }));
  }),
);

module.exports = routerState;