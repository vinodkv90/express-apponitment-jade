const DoctorService = require('../services/doctorService');

exports.index = async (req, res) => {
  try {
    // Fetch a few featured doctors for the homepage
    const featuredDoctors = await DoctorService.getAllDoctors().limit(4);
    
    res.render('home', {
      title: 'Welcome to Hospital Care',
      featuredDoctors
    });
  } catch (error) {
    res.render('home', {
      title: 'Welcome to Hospital Care',
      featuredDoctors: []
    });
  }
};
