module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
        CREATE TABLE if not exists public."UsersState" (
        id SERIAL NOT NULL PRIMARY KEY,
        "userId" INTEGER NOT NULL REFERENCES public."Users"(id),
        "summary" VARCHAR,
        "recommendations" VARCHAR[] NOT NULL,
        "status" REAL[] NOT NULL,
        "createdAt" timestamp NOT NULL DEFAULT now(),
        "updatedAt" timestamp NOT NULL DEFAULT now()
      )
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query('DROP TABLE public."UsersState"');
  }
};
