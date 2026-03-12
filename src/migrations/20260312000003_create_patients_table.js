exports.up = function(knex) {
  return knex.schema.createTable('patients', function(table) {
    table.increments('id').primary();
    table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
    table.text('address').nullable();
    table.string('gender').nullable();
    table.date('dob').nullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('patients');
};
