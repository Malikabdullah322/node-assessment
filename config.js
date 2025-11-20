import dotenv from 'dotenv';

dotenv.config();

const config = {
  appName: process.env.APP_NAME || 'Node Assessment App',
  port: Number(process.env.PORT) || 3000,
  dbHost: process.env.DB_HOST || 'localhost',
  dbUser: process.env.DB_USER || 'admin',
  apiKey: process.env.API_KEY || 'test_key_12345',
};

export default config;

