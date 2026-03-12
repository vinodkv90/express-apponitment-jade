exports.up = function(knex) {
  return knex.schema.createTable('appointments', function(table) {
    table.increments('id').primary();
    table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE').notNullable();
    table.integer('doctor_id').unsigned().references('id').inTable('doctors').onDelete('CASCADE').notNullable();
    table.date('appointment_date').notNullable();
    table.time('appointment_time').notNullable();
    table.enu('status', ['booked', 'cancelled', 'completed']).defaultTo('booked');
    table.timestamp('created_at').defaultTo(knex.fn.now());

    // Ensure combination of doctor, date, and time is unique to prevent double booking at the database level
    table.unique(['doctor_id', 'appointment_date', 'appointment_time']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('appointments');
};
