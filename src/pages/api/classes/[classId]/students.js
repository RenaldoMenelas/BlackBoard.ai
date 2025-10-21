// pages/api/classes/[classId]/students.js
import authenticateToken from '../../../../middleware/authenticateToken';
import knex from '../../../../../db/db'; // Adjust the path to your Knex instance

export default async (req, res) => {
  await authenticateToken(req, res, async () => {
    const { classId } = req.query;
    const teacherId = req.user.userId; // Assume you get the teacher ID from the authenticated user

    console.log("Class ID:", classId);
    console.log("Teacher ID:", teacherId);

    if (!classId || !teacherId) {
      return res.status(400).json({ message: 'Invalid request parameters' });
    }

    try {
      const studentsInMyClasses = await knex('enrollments')
        .join('classes', 'enrollments.class_id', 'classes.id')
        .join('users', 'enrollments.student_id', 'users.id') // Join with users table to get student details
        .select('users.id', 'users.name') // Select the user fields you need
        .where({
          'classes.id': classId,
          'classes.teacher_id': teacherId // Filter by the teacher's user ID
        });

      return res.status(200).json(studentsInMyClasses);
    } catch (error) {
      console.error('Error getting students:', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  });
};
