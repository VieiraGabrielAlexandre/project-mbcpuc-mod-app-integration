const { Sequelize, DataTypes } = require('sequelize');
const config = require('../config');
const sequelize = new Sequelize(config.database);
const Product = require('./product')(sequelize, DataTypes);
module.exports = {sequelize, Product};
