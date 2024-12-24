"use strict";
module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Create users Table first
    await queryInterface.createTable("users", {
      user_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      email: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: false,
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      role: {
        type: Sequelize.STRING,
        defaultValue: "user",
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
    });

    // Create projects Table
    await queryInterface.createTable("projects", {
      project_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: Sequelize.STRING,
      },
      color: {
        type: Sequelize.STRING,
      },
      is_favorite: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      user_id: {
        type: Sequelize.INTEGER,
        references: {
          model: "users",
          key: "user_id",
        },
        onDelete: "CASCADE",
      },
    });

    // Add default_project column to users Table
    await queryInterface.addColumn("users", "default_project", {
      type: Sequelize.INTEGER,
      references: {
        model: "projects",
        key: "project_id",
      },
      onDelete: "CASCADE",
    });

    // Create tasks Table
    await queryInterface.createTable("tasks", {
      task_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      content: {
        type: Sequelize.STRING,
      },
      description: {
        type: Sequelize.TEXT,
      },
      due_date: {
        type: Sequelize.DATEONLY,
      },
      is_completed: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      project_id: {
        type: Sequelize.INTEGER,
        references: {
          model: "projects",
          key: "project_id",
        },
        onDelete: "CASCADE",
      },
      user_id: {
        type: Sequelize.INTEGER,
        references: {
          model: "users",
          key: "user_id",
        },
        onDelete: "CASCADE",
      },
      parent_task_id: {
        type: Sequelize.INTEGER,
        references: {
          model: "tasks",
          key: "task_id",
        },
        onDelete: "CASCADE",
      },
    });

    // Create comments Table
    await queryInterface.createTable("comments", {
      comment_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      content: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      posted_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      task_id: {
        type: Sequelize.INTEGER,
        references: {
          model: "tasks",
          key: "task_id",
        },
        onDelete: "CASCADE",
      },
      project_id: {
        type: Sequelize.INTEGER,
        references: {
          model: "projects",
          key: "project_id",
        },
        onDelete: "CASCADE",
      },
      user_id: {
        type: Sequelize.INTEGER,
        references: {
          model: "users",
          key: "user_id",
        },
      },
    });
    await queryInterface.bulkInsert("users", [
      {
        name: "admin",
        email: "prasadbandaru749@gmail.com",
        password:
          "$2b$10$VgLRLd4E0zwuSs48XFtNp.9rnb2D29Y/kP53lV87Ev2X2SMCQvgQq",
        role: "admin",
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeConstraint("users", "fk_default_project");
    await queryInterface.dropTable("comments");
    await queryInterface.dropTable("tasks");
    await queryInterface.dropTable("projects");
    await queryInterface.dropTable("users");
  },
};
