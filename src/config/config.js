require("dotenv").config();
const env = process.env.NODE_ENV || "development";

const commonConfig = {
  username: process.env.DB_USER_NAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  dialect: "mysql",
  define: {
    timestamps: true,
    paranoid: true,
    underscored: true,
    underscoredAll: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    deletedAt: "deleted_at",
  },
};

const config = {
  development: {
    ...commonConfig,
  },
  test: {
    ...commonConfig,
  },
  production: {
    ...commonConfig,
  },
};

module.exports = config[env];
