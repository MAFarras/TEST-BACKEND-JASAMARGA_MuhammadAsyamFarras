module.exports = (sequelize, DataTypes) => {
  const EmployeeFamily = sequelize.define('EmployeeFamily', {
    employee_id: {
      type: DataTypes.INTEGER,
      allowNull: false // This makes it NOT NULL
    },
    name: {
      type: DataTypes.STRING,
      allowNull: true // This makes it NULL
    },
    identifier: {
      type: DataTypes.STRING,
      allowNull: true // This makes it NULL
    },
    job: {
      type: DataTypes.STRING,
      allowNull: true // This makes it NULL
    },
    place_of_birth: {
      type: DataTypes.STRING,
      allowNull: true // This makes it NULL
    },
    date_of_birth: {
      type: DataTypes.DATE,
      allowNull: true // This makes it NULL
    },
    religion: {
      type: DataTypes.ENUM('Islam','Katolik','Buda','Protestan','Konghucu'),
      allowNull: true, // This makes it NULL
      defaultValue: 'Islam'
    },
    is_life: {
      type: DataTypes.BOOLEAN,
      allowNull: true, // This makes it NULL
      defaultValue: true
    },
    is_divorced: {
      type: DataTypes.BOOLEAN,
      allowNull: true, // This makes it NULL
      defaultValue: false
    },
    relation_status: {
      type: DataTypes.ENUM('Suami','Istri','Anak','Anak Sambung'),
      allowNull: true, // This makes it NULL
      defaultValue: 'Anak'
    },
    created_by: {
      type: DataTypes.STRING,
      allowNull: true // This makes it NULL
    },
    updated_by: {
      type: DataTypes.STRING,
      allowNull: true // This makes it NULL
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
    tableName: 'employee_family',
    timestamps: false
  });

  EmployeeFamily.associate = function(models) {
    EmployeeFamily.belongsTo(models.Employee, {
      foreignKey: 'employee_id'
    });
  };

  return EmployeeFamily;
};