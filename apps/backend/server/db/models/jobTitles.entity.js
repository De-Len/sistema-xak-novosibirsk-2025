module.exports = (sequelize, DataTypes) => {
  const JobTitles = sequelize.define('JobTitles', {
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

  JobTitles.associate = function (models) {
    JobTitles.hasOne(models.Users, {foreignKey: 'jobTitleId'});
  }

  return JobTitles;
};
