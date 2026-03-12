exports.up = function(knex) {
  return knex.schema.createTable('doctors', function(table) {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.string('specialization').notNullable();
    table.integer('experience').notNullable(); // in years
    table.decimal('consultation_fee', 8, 2).notNullable();
    table.string('profile_image').nullable(); // Cloudinary URL
    table.text('bio').nullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('doctors');
};
