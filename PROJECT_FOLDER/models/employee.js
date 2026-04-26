'use strict';

module.exports = (sequelize, DataTypes) => {
  const Employee = sequelize.define('Employee', {
    nik: {
      type: DataTypes.STRING,
      allowNull: true // This makes it NULL
    },
    name: {
      type: DataTypes.STRING,
      allowNull: true // This makes it NULL
    },
    is_active: DataTypes.BOOLEAN,
    start_date: {
      type: DataTypes.DATEONLY,
      allowNull: false // This makes it NOT NULL
    },
    end_date: {
      type: DataTypes.DATEONLY,
      allowNull: false // This makes it NOT NULL
    },
    created_by: {
      type: DataTypes.STRING,
      allowNull: true // This makes it NOT NULL
    },
    updated_by: {
      type: DataTypes.STRING,
      allowNull: true // This makes it NOT NULL
    },
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE
  }, {
    tableName: 'employee',
    timestamps: false
  });

  Employee.associate = function(models) {
    Employee.hasOne(models.EmployeeProfile, {
      foreignKey: 'employee_id'
    });

    Employee.hasMany(models.Education, {
      foreignKey: 'employee_id'
    });

    Employee.hasMany(models.EmployeeFamily, {
      foreignKey: 'employee_id'
    });
  };

  return Employee;
};