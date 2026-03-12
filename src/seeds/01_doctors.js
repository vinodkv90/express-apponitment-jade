exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('doctors').del();
  await knex('doctors').insert([
    {
      id: 1,
      name: 'Dr. John Smith',
      specialization: 'Cardiology',
      experience: 15,
      consultation_fee: 150.00,
      profile_image: 'https://res.cloudinary.com/dex04g4xs/image/upload/v1717240525/medium_pexels_thirdman_5327656_97f9f05021.jpg',
      bio: 'Expert in treating heart diseases with 15 years of clinical experience.'
    },
    {
      id: 2,
      name: 'Dr. Emily Chen',
      specialization: 'Dermatology',
      experience: 10,
      consultation_fee: 100.00,
      profile_image: 'https://res.cloudinary.com/dex04g4xs/image/upload/v1717240527/pexels_shkrabaanthony_5215024_d229b6f67a.jpg',
      bio: 'Specializing in cosmetic dermatology and skin health.'
    },
    {
      id: 3,
      name: 'Dr. Michael Johnson',
      specialization: 'Neurology',
      experience: 20,
      consultation_fee: 200.00,
      profile_image: 'https://res.cloudinary.com/dex04g4xs/image/upload/v1717240520/small_pexels_ivan_samkov_4989135_1b26db4bee.jpg',
      bio: 'Renowned neurologist with focus on stroke rehabilitation.'
    },
    {
      id: 4,
      name: 'Dr. Sarah Williams',
      specialization: 'Pediatrics',
      experience: 8,
      consultation_fee: 90.00,
      profile_image: 'https://res.cloudinary.com/dex04g4xs/image/upload/v1717240520/pexels_shkrabaanthony_6749777_05aec8f0a2.jpg',
      bio: 'Compassionate care for children from birth to adolescence.'
    }
  ]);
};
