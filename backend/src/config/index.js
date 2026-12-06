const path = require('path');
const env = process.env.NODE_ENV || 'development';
require('dotenv').config({path: path.resolve(__dirname, '../../.env.' + env)});
module.exports = { port: Number(process.env.PORT || 3001), origin: process.env.CORS_ORIGIN || 'http://localhost:3000', database: {dialect: 'sqlite', storage: process.env.DB_STORAGE || (env === 'test' ? ':memory:' : path.resolve(__dirname, '../../products.db')), logging: false} };
