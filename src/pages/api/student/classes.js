// /pages/api/students/classes.js
import knex from '../../../../db/db';
import authenticateToken from '../../../middleware/authenticateToken';

export default async (req, res) => {
    await authenticateToken(req, res, async () => {
        const { method } = req;

        const userId = req.user.userId;
        if (!userId) {
            return res.status(400).json({ message: "Invalid or missing user ID" });
        }

        switch (method) {
            case 'GET':
                try {
                    const classes = await knex('classes')
                        .join('enrollments', 'classes.id', '=', 'enrollments.class_id')
                        .where('enrollments.student_id', userId)
                        .select('classes.id', 'classes.name', 'classes.schedule');

                    if (!classes.length) {
                        return res.status(200).json([]);
                    }

                    res.status(200).json(classes);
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
};
