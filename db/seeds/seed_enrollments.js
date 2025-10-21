/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
 exports.seed = async function(knex) {
  await knex('enrollments').del(); // Deletes ALL existing entries
  await knex('enrollments').insert([
    { id: 1, class_id: 1, student_id: 2 }
  ]);
};
