/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
 exports.up = function(knex) {
    return knex.schema.createTable('classes', function(table) {
      table.increments('id').primary();
      table.string('name').notNullable();
      table.string('schedule').notNullable();
      table.integer('teacher_id').unsigned().notNullable();
      table.foreign('teacher_id').references('id').inTable('users').onDelete('CASCADE');
      table.string('code', 10).notNullable().unique();
      table.timestamps(true, true);
    });
  };
  
  /**
   * @param { import("knex").Knex } knex
   * @returns { Promise<void> }
   */
  exports.down = function(knex) {
    return knex.schema.dropTable('classes');
  };
  