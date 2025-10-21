/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
 exports.seed = async function(knex) {
  await knex('assignments').del(); // Deletes ALL existing entries
  await knex('assignments').insert([
    {
      id: 1,
      title: 'English Assignment 1',
      description: 'Write a short essay (at least 4 sentences) about the happiest moment in your childhood. Describe what happened, who was involved, and why it was meaningful to you.',
      requirements: 'Needs to have at least 4 sentences and explain why it was your happiest moment',
      grade: 10,
      due_date: '2024-06-30 23:59:59',
      class_id: 1,
      created_at: knex.fn.now(),
      updated_at: knex.fn.now()
    },
    {
      id: 2,
      title: 'Read Chapter Two Of "To Kill A Mocking Bird"',
      description: 'In a minimum of 2 paragraphs explain the main issues of this chapter',
      requirements: "Write Two solid paragrpahs explaining main issues in this, include your personal thoughts and connecting the reading to your own persoanl life",
      grade: 10,
      due_date: '2024-06-30 23:59:59',
      class_id: 1,
      created_at: knex.fn.now(),
      updated_at: knex.fn.now()
    }


  ]);
};
