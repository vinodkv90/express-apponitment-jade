const db = require('../config/db');

class Patient {
  static async findByUserId(userId) {
    return db('patients').where({ user_id: userId }).first();
  }

  static async upsert(userId, data) {
    const existing = await this.findByUserId(userId);
    if (existing) {
      const [updated] = await db('patients')
        .where({ user_id: userId })
        .update(data)
        .returning('*');
      return updated;
    } else {
      const insertData = { ...data, user_id: userId };
      const [created] = await db('patients').insert(insertData).returning('*');
      return created;
    }
  }
}

module.exports = Patient;
