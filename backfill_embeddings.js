const fetch = require("node-fetch"); // npm install node-fetch if not already
const knexConfig = require("./knexfile.js"); // adjust if your knexfile path is different
const knex = require("knex")(knexConfig.development); // or .production if that’s your env

async function embedText(text) {
  const response = await fetch("https://openai-embedding-v3-large.p.rapidapi.com/embeddings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-RapidAPI-Key": process.env.RAPID_API_KEY,
      'x-rapidapi-host': 'openai-embedding-v3-large.p.rapidapi.com',
    },
    body: JSON.stringify({
      model: "text-embedding-3-small",
      input: text,
    }),
  });

  if (!response.ok) throw new Error("Embedding API failed");

  const data = await response.json();
  return `[${data.data[0].embedding.join(",")}]`;
}

async function backfill() {
  const assignments = await knex("assignments")
    .select("id", "title", "description", "requirements");

  for (const a of assignments) {
      if (!a.requirements) continue;
      const inputText = `${a.title}. ${a.description}. Requirements: ${a.requirements}`;

    const embedding = await embedText(inputText);

    await knex("assignments")
      .where({ id: a.id })
      .update({ requirements_embedding: embedding });

    console.log(`✅ Updated assignment ${a.id} with embedding`);
  }

  process.exit(0);
}

backfill();
