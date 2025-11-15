module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
        CREATE TABLE if not exists public."Users" (
        id SERIAL NOT NULL PRIMARY KEY,
        "authCode" VARCHAR NOT NULL,
        "password" VARCHAR NOT NULL,
        "name" VARCHAR NOT NULL,
        "gender" VARCHAR,
        "legalEntityName" VARCHAR,
        "cityId" INTEGER NOT NULL REFERENCES public."Cities"(id),
        "jobTitleId" INTEGER NOT NULL REFERENCES public."JobTitles"(id),
        "experience" INTEGER,
        "age" INTEGER NOT NULL,
        "certificationStatusId" INTEGER NOT NULL REFERENCES public."CertificationStatus"(id),
        "isActivity" BOOLEAN NOT NULL DEFAULT FALSE,
        "isWarning" BOOLEAN NOT NULL DEFAULT FALSE,
        "isSick" BOOLEAN NOT NULL DEFAULT FALSE,
        "lastVacation" TIMESTAMP,
        "createdAt" timestamp NOT NULL DEFAULT now(),
        "updatedAt" timestamp NOT NULL DEFAULT now()
      )
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query('DROP TABLE public."Users"');
  }
};
