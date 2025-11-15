module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
        CREATE TABLE if not exists public."UsersKPI" (
        id SERIAL NOT NULL PRIMARY KEY,
        "userId" INTEGER NOT NULL REFERENCES public."Users"(id),
        "month" DATE NOT NULL,
        "valueKPI" INTEGER,
        "createdAt" timestamp NOT NULL DEFAULT now(),
        "updatedAt" timestamp NOT NULL DEFAULT now()
      )
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query('DROP TABLE public."UsersKPI"');
  }
};
