const db = require('../config/db');
const Appointment = require('../models/Appointment');

class AppointmentService {
  /**
   * Books a slot with transaction and row-level locking to prevent race conditions.
   * Rules: Doctors available 9AM – 5PM, 30 min slots.
   */
  static async bookSlot(userId, doctorId, date, time) {
    // Validate slot boundary 09:00:00 to 17:00:00 (5PM)
    const hour = parseInt(time.split(':')[0], 10);
    const minute = parseInt(time.split(':')[1], 10);
    
    if (hour < 9 || hour >= 17 || (minute !== 0 && minute !== 30)) {
      throw new Error('Invalid slot time. Doctors are available 9AM to 5PM in 30-minute intervals.');
    }

    return await db.transaction(async (trx) => {
      // 1. Check if the slot is already booked for this doctor using FOR UPDATE
      // This locks the rows that match, preventing another transaction from reading/writing until this one commits/rolls back.
      // Notice that if the row doesn't exist, FOR UPDATE doesn't lock anything in PostgreSQL unless using serializable isolation level,
      // However, we added a UNIQUE constraint in the DB (`doctor_id`, `appointment_date`, `appointment_time`) which is the ultimate safeguard against double booking.
      
      const existingBooking = await trx('appointments')
        .where({
          doctor_id: doctorId,
          appointment_date: date,
          appointment_time: time,
          status: 'booked'
        })
        .forUpdate()
        .first();

      if (existingBooking) {
        throw new Error('This slot is already booked.');
      }

      // 2. Insert the new booking
      const [appointment] = await trx('appointments')
        .insert({
          user_id: userId,
          doctor_id: doctorId,
          appointment_date: date,
          appointment_time: time,
          status: 'booked'
        })
        .returning('*');

      return appointment;
    });
  }

  static async getAppointmentHistory(userId) {
    return Appointment.findByUser(userId);
  }

  static async getUpcomingAppointments(userId) {
    return Appointment.findUpcomingByUser(userId);
  }

  static async cancelAppointment(appointmentId, userId) {
    return Appointment.updateStatus(appointmentId, userId, 'cancelled');
  }
}

module.exports = AppointmentService;
