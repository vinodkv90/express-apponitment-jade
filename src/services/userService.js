const bcrypt = require('bcrypt');
const User = require('../models/User');

class UserService {
  static async registerUser(name, email, password, phone) {
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      throw new Error('Email is already registered');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    return User.create({
      name,
      email,
      password: hashedPassword,
      phone
    });
  }

  static async validatePassword(plainPassword, hashedPassword) {
    if (!hashedPassword) return false;
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  static async findOrCreateGoogleUser(profile) {
    const email = profile.emails[0].value;
    let user = await User.findByGoogleId(profile.id);

    if (!user) {
      // Check if email exists to link account eventually, but here we just create or error
      user = await User.findByEmail(email);
      if (user) {
        // Link google id to existing email
        user = await User.update(user.id, { google_id: profile.id });
      } else {
        // Create new user
        user = await User.create({
          name: profile.displayName,
          email: email,
          google_id: profile.id
        });
      }
    }
    return user;
  }
}

module.exports = UserService;
