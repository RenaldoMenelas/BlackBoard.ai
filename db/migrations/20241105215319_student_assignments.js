/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable('student_assignments', (table) => {
        table.increments('id').primary();
        
        // Define the user_id column to link to the users table
        table.integer('user_id').unsigned().notNullable(); // Column to reference users table
        table.integer('assignment_id').unsigned().notNullable();
    
        // Additional fields for tracking assignment progress
        table.string('status').defaultTo('in-progress');
        table.timestamp('submitted_at').nullable();
        table.timestamps(true, true);
    
        // Foreign key relationships
        table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
        table.foreign('assignment_id').references('id').inTable('assignments').onDelete('CASCADE');
    
        // Unique constraint to prevent duplicate user-assignment pairs
        table.unique(['user_id', 'assignment_id']);
      });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
    return knex.schema.dropTableIfExists('student_assignments');
};
