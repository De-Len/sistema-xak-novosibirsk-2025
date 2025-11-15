module.exports = (sequelize, DataTypes) => {
  const UsersState = sequelize.define('UsersState', {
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
      summary: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      recommendations: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: false,
      },
      status: {
        type: DataTypes.ARRAY(DataTypes.FLOAT),
        allowNull: false,
      }
    },
    {
      tableName: 'UsersState',
      freezeTableName: true,
    },
  );

  UsersState.associate = function (models) {
    UsersState.belongsTo(models.Users, { foreignKey: 'userId', });
  };
  return UsersState;
};
