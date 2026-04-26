module.exports = (sequelize, DataTypes) => {
  const EmployeeProfile = sequelize.define('EmployeeProfile', {
    employee_id: {
      type: DataTypes.INTEGER,
      allowNull: false // This makes it NOT NULL
    },
    place_of_birth: {
      type: DataTypes.STRING,
      allowNull: true // This makes it NULL
    },
    date_of_birth: {
      type: DataTypes.DATE,
      allowNull: null // This makes it NULL
    },
    gender: {
      type: DataTypes.ENUM('Laki-Laki', 'Perempuan'),
      allowNull: true, // This makes it NULL
      defaultValue: 'Laki-Laki'
    },
    is_married: {
      type: DataTypes.BOOLEAN,
      allowNull: true, // This makes it NULL
      defaultValue: false
    },
    prof_pic: {
      type: DataTypes.STRING,
      allowNull: true, // This makes it NULL
    },
    created_by : {
      type: DataTypes.STRING,
      allowNull: true // This makes it NOT NULL
    },
    updated_by : {
      type: DataTypes.STRING,
      allowNull: true // This makes it NOT NULL
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false // This makes it NOT NULL
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false // This makes it NOT NULL
    }
  }, {
    tableName: 'employee_profile',
    timestamps: false
  });

  EmployeeProfile.associate = function(models) {
    EmployeeProfile.belongsTo(models.Employee, {
      foreignKey: 'employee_id'
    });
  };

  return EmployeeProfile;
};