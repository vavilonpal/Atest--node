const express = require('express');
const sequelize = require('./models');
const Category = require('./models/category');
const Book = require('./models/book');

const bookRoutes = require('./routes/bookRoutes');

const app = express();
app.use(express.json());

app.use('/api/books', bookRoutes);

(async () => {
    try {
        await sequelize.sync({ force: true });
        const klassika = await Category.create({
            name: 'Классика',
            slug: 'klassika',
            description: 'Произведения, ставшие вечной классикой литературы'
        });

        const mistika = await Category.create({
            name: 'Мистика',
            slug: 'mistika',
            description: 'Романы с элементами мистики и философии'
        });

        // --- Книги ---
        await Book.create({
            title: 'Маленький принц',
            author: 'Антуан де Сент-Экзюпери',
            genre: 'сказка-притча',
            description: 'Философская сказка о дружбе, ответственности и смысле жизни',
            categoryId: klassika.id,
            tags: ['классика', 'философия']
        });

        await Book.create({
            title: 'Мастер и Маргарита',
            author: 'Михаил Булгаков',
            genre: 'мистика',
            description: 'Философский роман о добре и зле на фоне мистического Петербурга',
            categoryId: mistika.id,
            tags: ['мистика', 'философия']
        });

        console.log('База успешно заполнена тестовыми данными');
        console.log('База данных подключена');
        app.listen(3000, () => console.log('Сервер запущен на http://localhost:3000'));
    } catch (err) {
        console.error('Ошибка подключения к Базе:', err);
    }
})();
