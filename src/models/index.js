const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './book.db',
    logging: false
});

module.exports = sequelize;