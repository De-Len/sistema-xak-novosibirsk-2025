module.exports = (sequelize, DataTypes) => {
  const UsersKPI = sequelize.define('UsersKPI', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      month: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      valueKPI: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {},
  );

  UsersKPI.associate = function (models) {
    UsersKPI.belongsTo(models.Users, { foreignKey: 'userId', });
  };
  return UsersKPI;
};
