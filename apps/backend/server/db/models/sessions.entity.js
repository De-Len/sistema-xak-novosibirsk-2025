module.exports = (sequelize, DataTypes) => {
  const Sessions = sequelize.define('Sessions', {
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
      expiresIn: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      refreshToken: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {},
  );

  Sessions.associate = function (models) {
    Sessions.belongsTo(models.Users, {
      foreignKey: 'userId',
    });
  };
  return Sessions;
};
