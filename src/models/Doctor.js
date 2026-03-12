const db = require('../config/db');

class Doctor {
  static async findAll(filters = {}) {
    let query = db('doctors').select('*').orderBy('id', 'asc');
    
    if (filters.search) {
      query.where('name', 'ilike', `%${filters.search}%`)
           .orWhere('specialization', 'ilike', `%${filters.search}%`);
    }

    if (filters.specialization) {
      query.where({ specialization: filters.specialization });
    }

    return query;
  }

  static async findById(id) {
    return db('doctors').where({ id }).first();
  }

  static async create(data) {
    const [doctor] = await db('doctors').insert(data).returning('*');
    return doctor;
  }
}

module.exports = Doctor;
