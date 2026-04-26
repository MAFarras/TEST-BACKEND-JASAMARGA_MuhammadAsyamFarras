module.exports = (sequelize, DataTypes) => {
  const Education = sequelize.define('Education', {
    employee_id: {
      type: DataTypes.INTEGER,
      allowNull: false // This makes it NOT NULL
    },
    name: {
      type: DataTypes.STRING,
      allowNull: true // This makes it NULL
    },
    level: {
      type: DataTypes.ENUM('Tk','Sd','Smp','Sma','Strata 1','Strata 2','Doktor','Profesor'),
      allowNull: true, // This makes it NULL
      defaultValue: 'Sma'
    },
    description:  {
      type: DataTypes.STRING,
      allowNull: false // This makes it NOT NULL
    },
    created_by : {
      type: DataTypes.STRING,
      allowNull: false // This makes it NOT NULL
    },
    updated_by : {
      type: DataTypes.STRING,
      allowNull: false // This makes it NOT NULL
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
    tableName: 'education',
    timestamps: false
  });

  Education.associate = function(models) {
    Education.belongsTo(models.Employee, {
      foreignKey: 'employee_id'
    });
  };

  return Education;
};