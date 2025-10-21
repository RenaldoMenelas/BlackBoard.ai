import authenticateToken from '../../middleware/authenticateToken';
import knex from "../../../db/db"; // adjust path if needed

// Helper: generate embedding
async function embedText(text) {

  const response = await fetch('https://openai-embedding-v3-large.p.rapidapi.com/embeddings', {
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

  if (!response.ok) {
    throw new Error(`Embedding API failed: ${response.statusText}`);
  }

    const data = await response.json();
    const embedding = data.data[0].embedding;
  return `[${embedding.join(',')}]` // json data needs to be converted to pgvector language before send to data base
}

// Helper: grade with GPT
async function gradeWork(assignment, studentWork) {
  const response = await fetch("https://gpt-4o.p.rapidapi.com/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-RapidAPI-Key": process.env.RAPID_API_KEY,
      "X-RapidAPI-Host": "gpt-4o.p.rapidapi.com",
    },
    body: JSON.stringify({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: `You are an expert grader. Here is the assignment:
          Title: ${assignment.title}
          Description: ${assignment.description}
          Requirements: ${assignment.requirements}

          Student submission:
          ${studentWork}

          Grade this submission from 1–10. Provide the grade and short feedback under 50 words. 
          Start with "I’d grade this assignment a [score] out of 10". End with one emoji.`,
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`GPT API failed: ${response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export default async function handler(req, res) {
  return authenticateToken(req, res, async () => {
    if (req.method !== "POST") {
      res.setHeader("Allow", ["POST"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
    }

    try {
      const { studentWork,chosenAssignmentId } = req.body;
      const studentId = req.user?.userId; // comes from JWT middleware

      if (!studentId || !studentWork) {
      return res.status(400).json({ message: "Missing submission or invalid token" });
    }
        
    if (chosenAssignmentId) {
      const matchedAssignment = await knex('assignments')
        .where({ id: chosenAssignmentId })
        .first();

      if (!matchedAssignment) {
        return res.status(404).json({ message: "Selected assignment not found" });
      }
      const gradeFeedback = await gradeWork(matchedAssignment, studentWork);

        const [submission] = await knex("student_assignments")
          .insert({
            user_id: studentId,
            assignment_id: matchedAssignment.id,
            status: "submitted",
            submitted_at: new Date(),
          })
          .onConflict(["user_id", "assignment_id"])
          .merge()
          .returning("*");

      await knex("ai_grades").insert({
        student_assignment_id: submission.id,
        feedback: gradeFeedback,
      });
      
      return res.status(200).json({
        message: "✅ Graded after user confirmation",
        assignment: matchedAssignment,
        feedback: gradeFeedback,
      });
    }

      // 1. Embed student submission
      const submissionEmbedding = await embedText(studentWork);

      // 2. Find best matching assignment
      const results = await knex.raw(
        `SELECT id, title, description, requirements,
              1 - (requirements_embedding <=> ?) AS similarity
       FROM assignments
       ORDER BY requirements_embedding <=> ?
       LIMIT 2;`,
        [submissionEmbedding, submissionEmbedding]
      );

      const [top, second] = results.rows;
      const ABS_THRESHOLD = 0.60;
      const DIFF_THRESHOLD = 0.02;
     

      let matchedAssignment = null;
      if (
        top.similarity >= ABS_THRESHOLD &&
        (!second || top.similarity - second.similarity >= DIFF_THRESHOLD)
      ) {
        matchedAssignment = top;
        console.log(top)
      } else {
        console.log(top, second)
      
       
        return res.status(200).json({
          message: "Uncertain match — student confirmation required",
          candidates: results.rows,
        });
      }

      // 3. Grade using GPT
      const gradeFeedback = await gradeWork(matchedAssignment, studentWork);

      // 4. Save submission + AI grade
      const [submission] = await knex("student_assignments")
        .insert({
          user_id: studentId,
          assignment_id: matchedAssignment.id,
          status: "submitted",
          submitted_at: new Date(),
        })
        .onConflict(["user_id", "assignment_id"])
        .merge()
        .returning("*");

      await knex("ai_grades").insert({
        student_assignment_id: submission.id,
        feedback: gradeFeedback,

      });

      res.status(201).json({
        message: "Graded successfully",
        assignment: matchedAssignment,
        feedback: gradeFeedback,
      });
    } catch (err) {
      console.error("Error grading submission:", err);
      res.status(500).json({ message: "Error grading submission", error: err.message });
    }
  })
}