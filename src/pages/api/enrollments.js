import authenticateToken from '../../middleware/authenticateToken';
import knex from '../../../db/db';

export default async (req, res) => {
    authenticateToken(req, res, async () => {
        const { code } = req.body; // Code submitted by the student
        const userId = req.user.userId;

        if (req.method === 'POST') {
            // POST-specific logic
            try {
                const classData = await knex('classes').where({ code }).first();
                if (!classData) {
                    return res.status(404).json({ message: 'Class not found' });
                }

                const existingEnrollment = await knex('enrollments').where({
                    class_id: classData.id,
                    student_id: userId // Use student_id instead of user_id
                }).first();

                if (existingEnrollment) {
                    return res.status(409).json({ message: 'Already enrolled in this class' });
                }

                await knex('enrollments').insert({
                    student_id: userId, // Use student_id instead of user_id
                    class_id: classData.id
                });

                res.status(200).json({ message: 'Enrollment successful' });
            } catch (error) {
                console.error('Error enrolling in class:', error);
                res.status(500).json({ message: 'Internal server error' });
            }
        } else if (req.method === 'GET') {
            // GET-specific logic
            try {
                // Perform a join to fetch all classes that the student is enrolled in
                const enrolledClasses = await knex('classes')
                    .join('enrollments', 'classes.id', 'enrollments.class_id') // Join with the enrollment table
                    .where('enrollments.student_id', userId) // Filter by the student's ID
                    .select('classes.*'); // Select all columns from the classes table

                if (enrolledClasses.length === 0) {
                    // No classes found for this student
                    return res.status(200).json([]);
                }

                res.status(200).json(enrolledClasses);
            } catch (error) {
                console.error('Problem fetching classes:', error);
                res.status(500).json({ message: 'Internal server error' });
            }
        } else {
            // Handle any other HTTP methods
            res.status(405).json({ message: 'Method Not Allowed' });
        }
    });
};
