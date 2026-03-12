const db = require('../config/db');

class User {
  static async findById(id) {
    return db('users').where({ id }).first();
  }

  static async findByEmail(email) {
    return db('users').where({ email }).first();
  }

  static async findByGoogleId(googleId) {
    return db('users').where({ google_id: googleId }).first();
  }

  static async create(userData) {
    const [user] = await db('users').insert(userData).returning('*');
    return user;
  }

  static async update(id, data) {
    const [user] = await db('users').where({ id }).update(data).returning('*');
    return user;
  }
}

module.exports = User;
