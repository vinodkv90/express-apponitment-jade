const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

class DoctorService {
  static async getAllDoctors(filters) {
    return Doctor.findAll(filters);
  }

  static async getDoctorById(id) {
    const doctor = await Doctor.findById(id);
    if (!doctor) {
      throw new Error('Doctor not found');
    }
    return doctor;
  }

  /**
   * Generates available slots for a doctor on a specific date.
   * Assumes 9 AM to 5 PM availability, 30 min slots.
   */
  static async getAvailableSlots(doctorId, date) {
    const doctor = await this.getDoctorById(doctorId);
    
    // Generate all possible slots (09:00, 09:30, ..., 16:30)
    const allSlots = [];
    for (let hour = 9; hour < 17; hour++) {
      allSlots.push(`${hour.toString().padStart(2, '0')}:00:00`);
      allSlots.push(`${hour.toString().padStart(2, '0')}:30:00`);
    }

    // Fetch booked slots for this date
    // (In a real app, we'd query just the booked slots and filter `allSlots`)
    // Let's get all booked for that day
    const db = require('../config/db');
    const booked = await db('appointments')
      .where({
        doctor_id: doctorId,
        appointment_date: date,
        status: 'booked'
      })
      .select('appointment_time');

    const bookedTimes = booked.map(b => b.appointment_time);
    
    // Filter available
    const availableSlots = allSlots.filter(slot => !bookedTimes.includes(slot));
    
    return { doctor, availableSlots };
  }
}

module.exports = DoctorService;
