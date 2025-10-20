const { DataTypes } = require('sequelize');
const sequelize = require('./index');
const Category = require('./category');

const Book = sequelize.define('Book', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    author: { type: DataTypes.STRING, allowNull: false },
    genre: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: false },
    tags: {
        type: DataTypes.JSON, // хранит массив строк
        allowNull: true
    }
});

// one to many
Category.hasMany(Book, { foreignKey: 'categoryId', onDelete: 'CASCADE' });
Book.belongsTo(Category, { foreignKey: 'categoryId' });

module.exports = Book;
