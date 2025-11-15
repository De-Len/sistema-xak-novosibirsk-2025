module.exports = (sequelize, DataTypes) => {
  const Departments = sequelize.define('Departments', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  Departments.associate = function (models) {
    Departments.hasOne(models.Users, {foreignKey: 'departmentId'});
  }

  return Departments;
};
