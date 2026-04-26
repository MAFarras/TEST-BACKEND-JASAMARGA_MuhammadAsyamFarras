'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.createTable('employee_family', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      employee_id: {
        type: Sequelize.INTEGER,
        references: { model: 'employee', key: 'id' },
        onDelete: 'CASCADE'
      },
      name: Sequelize.STRING,
      identifier: Sequelize.STRING,
      job: Sequelize.STRING,
      place_of_birth: Sequelize.STRING,
      date_of_birth: Sequelize.DATEONLY,
      religion: Sequelize.ENUM(
        'Islam','Katolik','Buda','Protestan','Konghucu'
      ),
      is_life: Sequelize.BOOLEAN,
      is_divorced: Sequelize.BOOLEAN,
      relation_status: Sequelize.ENUM(
        'Suami','Istri','Anak','Anak Sambung'
      ),
      created_by: Sequelize.STRING,
      updated_by: Sequelize.STRING,
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('employee_family');
  }
};
