"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("user_types", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT,
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      slug: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
    });

    const userTypes = [
      {
        title: "App Admin",
        slug: "app-admin",
        description: "",
      },
      {
        title: "Retailer",
        slug: "retailer",
        description: "",
      },
      {
        title: "Customer",
        slug: "customer",
        description: "",
      },
    ];
    await queryInterface.bulkInsert("user_types", userTypes);
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("user_types");
  },
};
