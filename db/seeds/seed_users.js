const bcrypt = require('bcrypt');

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function(knex) {
  await knex('users').del(); // Deletes ALL existing entries
  const hashedPassword = await bcrypt.hash('1234', 10);
  await knex('users').insert([
    { id: 1, name: 'John Doe', username: 'johndoe', email: 'johndoe@example.com', password: hashedPassword, role: 'teacher' },
    { id: 2, name: 'Jane Smith', username: 'janesmith', email: 'janesmith@example.com', password: hashedPassword, role: 'student' }
  ]);
};
