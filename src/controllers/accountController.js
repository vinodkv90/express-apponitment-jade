const PatientService = require('../services/patientService');
const AppointmentService = require('../services/appointmentService');

exports.getDashboard = async (req, res) => {
  try {
    const patient = await PatientService.getPatientProfile(req.user.id);
    const upcomingAppointments = await AppointmentService.getUpcomingAppointments(req.user.id);
    const appointmentHistory = await AppointmentService.getAppointmentHistory(req.user.id);
    
    res.render('account/dashboard', {
      title: 'Dashboard',
      user: req.user,
      patient,
      upcomingAppointments,
      appointmentHistory,
      csrfToken: req.csrfToken()
    });
  } catch (error) {
    req.flash('error_msg', 'Failed to load dashboard.');
    res.redirect('/');
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { address, gender, dob } = req.body;
    await PatientService.updatePatientProfile(req.user.id, { address, gender, dob });
    req.flash('success_msg', 'Profile updated successfully.');
    res.redirect('/account/dashboard');
  } catch (error) {
    req.flash('error_msg', 'Failed to update profile.');
    res.redirect('/account/dashboard');
  }
};
