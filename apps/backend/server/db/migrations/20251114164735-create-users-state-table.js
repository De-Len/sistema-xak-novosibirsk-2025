module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
        CREATE TABLE if not exists public."UsersState" (
        id SERIAL NOT NULL PRIMARY KEY,
        "userId" INTEGER NOT NULL REFERENCES public."Users"(id),
        "summary" VARCHAR NOT NULL,
        "recommendations" VARCHAR NOT NULL,
        "status" INTEGER[] NOT NULL,
        "createdAt" timestamp NOT NULL DEFAULT now(),
        "updatedAt" timestamp NOT NULL DEFAULT now()
      )
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query('DROP TABLE public."UsersState"');
  }
};
