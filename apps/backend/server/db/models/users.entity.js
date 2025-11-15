module.exports = (sequelize, DataTypes) => {
  const Users = sequelize.define('Users', {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
        unique: true,
      },
      authCode: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING,
        unique: false,
        allowNull: true,
      },
      gender: {
        type: DataTypes.STRING,
        unique: false,
        allowNull: false,
      },
      legalEntityName: {
        type: DataTypes.STRING,
        unique: false,
        allowNull: false,
      },
      cityId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      jobTitleId: {
        type: DataTypes.INTEGER,
        unique: false,
        allowNull: false,
      },
      experience: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      age: {
        type: DataTypes.INTEGER,
        unique: false,
        allowNull: false,
      },
      certificationStatusId: {
        type: DataTypes.INTEGER,
        unique: false,
        allowNull: false,
      },
      isActivity: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      isWarning: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      isSick: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      lastVacation: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      departmentId: {
        type: DataTypes.INTEGER,
        unique: false,
        allowNull: false,
      }
    },
  );

  Users.associate = function (models) {
    Users.hasOne(models.Sessions, {foreignKey: 'userId'});
    Users.hasOne(models.UsersState, {foreignKey: 'userId'});
    Users.hasOne(models.UsersKPI, {foreignKey: 'userId'});
    Users.belongsTo(models.CertificationStatus, {foreignKey: 'certificationStatusId'})
    Users.belongsTo(models.JobTitles, {foreignKey: 'jobTitleId'})
    Users.belongsTo(models.Cities, {foreignKey: 'cityId'})
    Users.belongsTo(models.Departments, {foreignKey: 'departmentId'})
  }

  return Users;
};
