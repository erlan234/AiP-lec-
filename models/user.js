// models/user.js
// Импортируем функцию получения базы данных
const { getDB } = require('../db');

class User {
  // Метод для создания нового пользователя в базе
  static async create(userData) {
    const db = getDB();
    const collection = db.collection('users'); // Коллекция 'users' в MongoDB
    
    // Добавляем дату создания
    userData.createdAt = new Date();
    
    const result = await collection.insertOne(userData);
    return result;
  }

  // Метод для поиска пользователя по логину (нужен для входа и проверки)
  static async findByUsername(username) {
    const db = getDB();
    const collection = db.collection('users');
    return await collection.findOne({ username: username });
  }
}

// Экспортируем класс, чтобы использовать его в роутерах
module.exports = User;