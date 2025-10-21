/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
    return knex.schema.createTable('ai_grades', function (table) {
        table.increments("id").primary();

    // Link to student assignment
    table
      .integer("student_assignment_id")
      .unsigned()
      .notNullable()
      .references("id")
      .inTable("student_assignments")
        .onDelete("CASCADE");
        table.text("feedback"); // GPT grading feedback
        table.timestamp("created_at").defaultTo(knex.fn.now()); 
    })
  
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
    return knex.schema.dropTableIfExists("ai_grades");

};
