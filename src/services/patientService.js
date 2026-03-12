const Patient = require('../models/Patient');

class PatientService {
  static async getPatientProfile(userId) {
    return Patient.findByUserId(userId);
  }

  static async updatePatientProfile(userId, data) {
    return Patient.upsert(userId, data);
  }
}

module.exports = PatientService;
