/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
 exports.up = function(knex) {
    return knex.schema.table('assignments', function(table) {
      table.specificType('requirements_embedding', 'public.vector(1536)');
    });
  };

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
 exports.down = function(knex) {
    return knex.schema.table('assignments', function(table) {
      table.dropColumn('requirements_embedding');
    });
  };
