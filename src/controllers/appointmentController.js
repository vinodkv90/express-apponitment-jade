const AppointmentService = require('../services/appointmentService');

exports.bookSlot = async (req, res) => {
  const { doctorId, date, time } = req.body;
  
  try {
    await AppointmentService.bookSlot(req.user.id, doctorId, date, time);
    req.flash('success_msg', 'Appointment successfully booked!');
    res.redirect('/account/dashboard');
  } catch (error) {
    req.flash('error_msg', error.message || 'Failed to book appointment. The slot might be already taken.');
    res.redirect(`/doctors/${doctorId}?date=${date}`);
  }
};

exports.cancelAppointment = async (req, res) => {
  const appointmentId = req.params.id;
  
  try {
    await AppointmentService.cancelAppointment(appointmentId, req.user.id);
    req.flash('success_msg', 'Appointment cancelled successfully!');
  } catch (error) {
    req.flash('error_msg', 'Failed to cancel appointment.');
  }
  
  res.redirect('/account/dashboard');
};
