module.exports = (sequelize, DataTypes) => {
  const CertificationStatus = sequelize.define('CertificationStatus', {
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

  CertificationStatus.associate = function (models) {
    CertificationStatus.hasOne(models.Users, {foreignKey: 'certificationStatusId'});
  }

  return CertificationStatus;
};
