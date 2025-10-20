const {Op} = require('sequelize');
const Book = require('../models/book');
const Category = require('../models/category');

const BookRepository = {
    getAll: async (q) => {
        const where = q
            ? {
                [Op.or]: [
                    {title: {[Op.like]: `%${q}%`}},
                    {author: {[Op.like]: `%${q}%`}},
                    {genre: {[Op.like]: `%${q}%`}},
                    {description: {[Op.like]: `%${q}%`}}
                ]
            }
            : {};

        const books = await Book.findAll({
            where,
            include: {
                model: Category,
                attributes: ['id', 'name']
            }
        });

        return books;
    },

    getById: async (id) => {
        return await Book.findByPk(id, {
            include: {
                model: Category,
                attributes: ['id', 'name']
            }
        });
    },

    create: async (data) => {
        const book = await Book.create(data);
        const category = await Category.findByPk(data.categoryId);
        return {book, category};
    },

    update: async (id, data) => {
        const book = await Book.findByPk(id);
        if (!book) return null;

        await book.update(data);
        const category = await Category.findByPk(book.categoryId);
        return {book, category};
    },

    deleteById: async (id) => {
        const book = await Book.findByPk(id);
        if (!book) return false;

        await book.destroy();
        return true;
    }
};

module.exports = BookRepository;
