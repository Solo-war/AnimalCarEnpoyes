CREATE TABLE IF NOT EXISTS animals (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    species TEXT NOT NULL,
    age INTEGER NOT NULL CHECK (age >= 0)
);

CREATE TABLE IF NOT EXISTS employees (
    id SERIAL PRIMARY KEY,
    full_name TEXT NOT NULL,
    department TEXT NOT NULL,
    position TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS cars (
    id SERIAL PRIMARY KEY,
    brand TEXT NOT NULL,
    model TEXT NOT NULL,
    production_year INTEGER NOT NULL
);

INSERT INTO animals (name, species, age) VALUES
    ('Барсик', 'Кот', 4),
    ('Граф', 'Пес', 7),
    ('Молли', 'Попугай', 2),
    ('Снежок', 'Кролик', 1),
    ('Рекс', 'Пес', 5),
    ('Луна', 'Кошка', 3),
    ('Бусинка', 'Хомяк', 1),
    ('Арчи', 'Попугай', 4),
    ('Нора', 'Черепаха', 12),
    ('Тиша', 'Кот', 6),
    ('Джесси', 'Пес', 2),
    ('Гоша', 'Попугай', 8),
    ('Фунтик', 'Морская свинка', 2),
    ('Марта', 'Кошка', 5),
    ('Спайк', 'Пес', 9)
ON CONFLICT DO NOTHING;

INSERT INTO employees (full_name, department, position) VALUES
    ('Анна Смирнова', 'Продажи', 'Менеджер'),
    ('Игорь Лебедев', 'Разработка', 'Backend Engineer'),
    ('Мария Орлова', 'HR', 'Рекрутер'),
    ('Олег Романов', 'Разработка', 'Frontend Engineer'),
    ('Екатерина Власова', 'Финансы', 'Бухгалтер'),
    ('Дмитрий Павлов', 'Поддержка', 'Специалист поддержки'),
    ('Светлана Миронова', 'Маркетинг', 'Маркетолог'),
    ('Артем Кузнецов', 'Продажи', 'Аккаунт-менеджер'),
    ('Юлия Белова', 'Разработка', 'QA Engineer'),
    ('Никита Серов', 'Аналитика', 'Data Analyst'),
    ('Татьяна Федорова', 'Офис', 'Офис-менеджер'),
    ('Кирилл Захаров', 'Инфраструктура', 'DevOps Engineer'),
    ('Вера Николаева', 'Юридический', 'Юрист'),
    ('Павел Громов', 'Логистика', 'Координатор'),
    ('Алина Семина', 'Дизайн', 'UI Designer')
ON CONFLICT DO NOTHING;

INSERT INTO cars (brand, model, production_year) VALUES
    ('Toyota', 'Camry', 2021),
    ('Lada', 'Vesta', 2023),
    ('BMW', 'X5', 2020),
    ('Kia', 'Rio', 2019),
    ('Hyundai', 'Solaris', 2022),
    ('Skoda', 'Octavia', 2018),
    ('Volkswagen', 'Polo', 2021),
    ('Renault', 'Duster', 2017),
    ('Nissan', 'Qashqai', 2020),
    ('Ford', 'Focus', 2016),
    ('Audi', 'A4', 2019),
    ('Mercedes-Benz', 'C-Class', 2022),
    ('Mazda', 'CX-5', 2021),
    ('Chevrolet', 'Cruze', 2015)
ON CONFLICT DO NOTHING;
