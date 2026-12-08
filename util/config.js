require("dotenv").config();

/**
 * Read a required environment variable. Throws if it is missing or blank.
 * Never substitutes a default, including for JWT_SECRET.
 */
function requiredEnv(name) {
  const value = process.env[name];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(
      `Missing required environment variable: ${name}. Copy .env.example to .env and set it.`
    );
  }
  return value;
}

module.exports = {
  port: requiredEnv("PORT"),
  jwtSecret: requiredEnv("JWT_SECRET"),
  mongodbConnectString: requiredEnv("MONGODB_CONNECT_STRING"),
  email: requiredEnv("EMAIL"),
  emailPassword: requiredEnv("EMAIL_PASSWORD"),
  baseUrl: requiredEnv("BASE_URL"),
};
