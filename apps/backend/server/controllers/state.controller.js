const { UsersState } = require('../db/models');
const { sequelize } = require('../db/models');
const { QueryTypes } = require('sequelize');

async function getState({ userId }) {
  const state = await UsersState.findOne({
    where: { userId },
    attributes: ['recommendations', 'status'],
    order: [['id', 'DESC']]
  });

  return state;
}

async function getStateDepartment() {
  const query = `
    SELECT
      d."name" AS department,
      AVG(
        s.status[array_length(s.status, 1)]
      ) AS avg_index
    FROM (
      SELECT DISTINCT ON ("userId")
        "userId",
        status
      FROM "UsersState"
      ORDER BY "userId", id DESC
    ) s
    JOIN "Users" u ON u.id = s."userId"
    JOIN "Departments" d ON d.id = u."departmentId"
    GROUP BY d."name"
    ORDER BY d."name";
  `;

  const result = await sequelize.query(query, {
    type: QueryTypes.SELECT,
  });

  const response = {};
  for (const row of result) {
    response[row.department] = Number(row.avg_index);
  }

  return response;
}

module.exports = {
  getState,
  getStateDepartment,
};
