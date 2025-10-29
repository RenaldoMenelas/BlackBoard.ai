/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
 exports.seed = async function(knex) {
  await knex('classes').del(); // Deletes ALL existing entries
  await knex('classes').insert([
    { id: 1, name: 'English 101', schedule: 'MWF 10-11AM', teacher_id: 1, code: 'MATH101' }
  ]);
};
