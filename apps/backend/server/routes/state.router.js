const routerState = require('express').Router();
const asyncHandler = require('express-async-handler');
const { getState, getStateDepartment } = require('../controllers/state.controller');

routerState.route('/').get(
  asyncHandler(async (req, res) => {
    res.send(await getState({ userId: req.user.id }));
  }),
);

routerState.route('/departments').get(
  asyncHandler(async (req, res) => {
    const result = await getStateDepartment();
    res.send(result);
  })
);

module.exports = routerState;