// pages/api/student/submit.js
import knex from '../../../../db/db';
import authenticateToken from '../../../middleware/authenticateToken';

export default async function handler(req, res) {
  return authenticateToken(req, res, async () => {
    if (req.method === 'POST') {
      try {
        const { assignmentId, fileUrl, extractedText, aiResults } = req.body;
        const userId = req.user?.userId; // from JWT middleware

        if (!userId) {
          return res.status(400).json({ message: "Invalid or missing user ID" });
        }

        // Insert or update submission
        const [submission] = await knex('student_assignments')
          .insert({
            user_id: userId,
            assignment_id: assignmentId,
            status: 'submitted',
            submitted_at: new Date(),
          })
          .onConflict(['user_id', 'assignment_id'])
          .merge()
          .returning('*');

        // (Optional) store AI results only on final submit
        /*
        await knex('ai_grades').insert({
          student_assignment_id: submission.id,
          scores: JSON.stringify(aiResults?.scores || {}),
          overall_numeric: aiResults?.overall_numeric || null,
          overall_letter: aiResults?.overall_letter || null,
          feedback_bullets: JSON.stringify(aiResults?.feedback || []),
          created_at: new Date(),
        });
        */

        return res.status(201).json({ message: 'Submission saved', submission });
      } catch (error) {
        console.error('Error submitting work:', error);
        return res.status(500).json({ message: 'Failed to save submission' });
      }
    } else {
      res.setHeader('Allow', ['POST']);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  });
}
