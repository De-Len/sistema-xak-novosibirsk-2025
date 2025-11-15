module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query('ALTER TABLE public."Users" ADD COLUMN IF NOT EXISTS "departmentId" INTEGER NOT NULL REFERENCES public."Departments"(id)');
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query('ALTER TABLE public."Users" DROP COLUMN "departmentId"');
  },
};
