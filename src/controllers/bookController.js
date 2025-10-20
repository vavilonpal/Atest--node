const BookRepository = require('../repos/bookRepo');

exports.getAll = async (req, res) => {
    const {q} = req.query;
    try {
        const books = await BookRepository.getAll(q);
        const result = books.map(book => ({
            id: book.id,
            title: book.title,
            author: book.author,
            genre: book.genre,
            descriptionShort: book.description.slice(0, 80),
            tags: book.tags,
            category: book.Category ? {id: book.Category.id, name: book.Category.name} : null
        }));

        res.json(result);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
};

exports.getById = async (req, res) => {
    try {
        const book = await BookRepository.getById(req.params.id);
        if (!book) return res.status(404).json({message: 'Книга не найдена'});

        res.json({
            id: book.id,
            title: book.title,
            author: book.author,
            genre: book.genre,
            description: book.description,
            tags: book.tags,
            category: book.Category ? {id: book.Category.id, name: book.Category.name} : null
        });
    } catch (err) {
        res.status(500).json({message: err.message});
    }
};

exports.create = async (req, res) => {
    try {
        const {title, author, genre, description, categoryId, tags} = req.body;
        if (!title || !author || !genre || !description || !categoryId) {
            return res.status(400).json({message: 'Отсутствуют обязательные поля'});
        }

        const {book, category} = await BookRepository.create({title, author, genre, description, categoryId, tags});

        res.status(201).json({
            id: book.id,
            title: book.title,
            author: book.author,
            genre: book.genre,
            description: book.description,
            tags: book.tags,
            category: category ? {id: category.id, name: category.name} : null
        });
    } catch (err) {
        res.status(500).json({message: err.message});
    }
};

exports.update = async (req, res) => {
    try {
        const {book, category} = await BookRepository.update(req.params.id, req.body);
        if (!book) return res.status(404).json({message: 'Книга не найдена'});

        res.json({
            id: book.id,
            title: book.title,
            author: book.author,
            genre: book.genre,
            description: book.description,
            tags: book.tags,
            category: category ? {id: category.id, name: category.name} : null
        });
    } catch (err) {
        res.status(500).json({message: err.message});
    }
};

exports.deleteById = async (req, res) => {
    try {
        const deleted = await BookRepository.deleteById(req.params.id);
        if (!deleted) return res.status(404).json({message: 'Книга не найдена'});

        res.status(204).send();
    } catch (err) {
        res.status(500).json({message: err.message});
    }
};
