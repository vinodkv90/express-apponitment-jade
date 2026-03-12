const db = require('../config/db');

class Appointment {
  static async create(data, trx = null) {
    const query = db('appointments').insert(data).returning('*');
    if (trx) {
      query.transacting(trx);
    }
    const [appointment] = await query;
    return appointment;
  }

  static async findByDoctorAndSlot(doctorId, date, time, trx = null) {
    const query = db('appointments')
      .where({
        doctor_id: doctorId,
        appointment_date: date,
        appointment_time: time,
        status: 'booked'
      })
      .first();
      
    if (trx) {
      // FOR UPDATE locks the row, preventing concurrent reads/writes for this slot during a transaction
      query.transacting(trx).forUpdate(); 
    }
    return query;
  }

  static async findByUser(userId) {
    return db('appointments')
      .join('doctors', 'appointments.doctor_id', 'doctors.id')
      .where('appointments.user_id', userId)
      .select('appointments.*', 'doctors.name as doctor_name', 'doctors.specialization')
      .orderBy('appointments.appointment_date', 'desc')
      .orderBy('appointments.appointment_time', 'desc');
  }

  static async findUpcomingByUser(userId) {
    const today = new Date().toISOString().split('T')[0];
    return db('appointments')
      .join('doctors', 'appointments.doctor_id', 'doctors.id')
      .where('appointments.user_id', userId)
      .andWhere('appointments.appointment_date', '>=', today)
      .andWhere('appointments.status', 'booked')
      .select('appointments.*', 'doctors.name as doctor_name', 'doctors.specialization')
      .orderBy('appointments.appointment_date', 'asc')
      .orderBy('appointments.appointment_time', 'asc');
  }

  static async updateStatus(id, userId, status) {
    const [appointment] = await db('appointments')
      .where({ id, user_id: userId }) // Ensure user owns the appointment
      .update({ status })
      .returning('*');
    return appointment;
  }
}

module.exports = Appointment;
