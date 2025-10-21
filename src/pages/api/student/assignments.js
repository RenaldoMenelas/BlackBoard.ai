import knex from '../../../../db/db';
import authenticateToken from '../../../middleware/authenticateToken';

export default async (req, res) => {

    await authenticateToken(req, res, async () => {
        const { method } = req;
        const userId = req.user?.userId;
        if (!userId) {
            return res.status(400).json({ message: "Invalid or missing user ID" });
        }

        switch (method) {
            case 'GET':
                try {
                    const assignments = await knex('assignments')
                        .join('classes', 'assignments.class_id', '=', 'classes.id')
                        .join('enrollments', 'classes.id', '=', 'enrollments.class_id')
                        .where('enrollments.student_id', userId)
                        .select(
                            'assignments.id',
                            'assignments.title',
                            'assignments.description',
                            'assignments.requirements',
                            'assignments.due_date',
                            'assignments.grade',
                            'classes.name as class_name'
                        );

                    if (!assignments.length) {
                        return res.status(404).json({ message: "No classes found for this student" });
                    }

                    res.status(200).json(assignments);
                } catch (error) {
                    console.error('Error fetching classes:', error);
                    res.status(500).json({ message: 'Internal server error', error: error.message });
                }
                break;

            default:
                res.setHeader('Allow', ['GET']);
                res.status(405).end(`Method ${method} Not Allowed`);
                break;
        }
    });

}