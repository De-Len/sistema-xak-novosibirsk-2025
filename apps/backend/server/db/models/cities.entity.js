module.exports = (sequelize, DataTypes) => {
  const Cities = sequelize.define('Cities', {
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

  Cities.associate = function (models) {
    Cities.hasOne(models.Users, {foreignKey: 'cityId'});
  }

  return Cities;
};
