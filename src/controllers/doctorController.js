const DoctorService = require('../services/doctorService');

exports.listDoctors = async (req, res) => {
  try {
    const filters = {
      search: req.query.search,
      specialization: req.query.specialization
    };
    
    // Pass query builder to get all results
    const doctorsDb = await DoctorService.getAllDoctors(filters);
    
    res.render('doctors/list', {
      title: 'Our Doctors',
      doctors: doctorsDb,
      search: filters.search
    });
  } catch (error) {
    req.flash('error_msg', 'Failed to load doctors.');
    res.redirect('/');
  }
};

exports.doctorDetails = async (req, res) => {
  try {
    const doctorId = req.params.id;
    // Default to today if no date provided
    const date = req.query.date || new Date().toISOString().split('T')[0];
    
    const { doctor, availableSlots } = await DoctorService.getAvailableSlots(doctorId, date);
    
    res.render('doctors/details', {
      title: doctor.name,
      doctor,
      availableSlots,
      selectedDate: date,
      csrfToken: req.csrfToken()
    });
  } catch (error) {
    req.flash('error_msg', 'Doctor not found.');
    res.redirect('/doctors');
  }
};
