const { UsersState } = require('../db/models');

async function getState({ userId }) {
  const state = await UsersState.findOne({
    where: { userId },
    attributes: ['recommendations', 'status'],
    order: [['id', 'DESC']]
  });

  return state;
}

module.exports = {
  getState,
};
