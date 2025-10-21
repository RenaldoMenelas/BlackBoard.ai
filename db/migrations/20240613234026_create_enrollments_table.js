/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
 exports.up = function(knex) {
    return knex.schema.createTable('enrollments', function(table) {
      table.increments('id').primary();
      table.integer('class_id').unsigned().notNullable();
      table.foreign('class_id').references('id').inTable('classes').onDelete('CASCADE');
      table.integer('student_id').unsigned().notNullable();
      table.foreign('student_id').references('id').inTable('users').onDelete('CASCADE');
      table.timestamps(true, true);
    });
  };
  
  /**
   * @param { import("knex").Knex } knex
   * @returns { Promise<void> }
   */
  exports.down = function(knex) {
    return knex.schema.dropTable('enrollments');
  };
  