import knex from '../../../../../db/db'; 
import authenticateToken from '../../../../middleware/authenticateToken';

export default async (req, res) => {
    await authenticateToken(req, res, async () => {
        const { method } = req;
        switch (method) {
            case 'POST':
                const { title, description, requirements, grade, date, time, classId } = req.body;
                try {
                    const results = [];
                    for (const id of classId) {
                        const [newAssignment] = await knex('assignments')
                            .insert({
                                title,
                                description,
                                requirements,
                                grade,
                                due_date: `${date} ${time}`,
                                class_id: id
                            })
                            .returning('*');
                        results.push(newAssignment);
                    }
                    res.status(201).json({
                        message: 'Assignments created successfully',
                        assignments: results,
                    });
                } catch (error) {
                    console.error('Error creating assignment:', error);
                    res.status(500).json({ message: 'Internal server error' });
                }
                break;

            case 'GET':
                const { classId: queryClassId } = req.query; 
                try {
                    const assignments = await knex('assignments').where({ class_id: queryClassId });
                    res.status(200).json(assignments);
                } catch (error) {
                    console.error('Error fetching assignments:', error);
                    res.status(500).json({ message: 'Internal server error' });
                }
                break;

            default:
                res.setHeader('Allow', ['GET', 'POST']);
                res.status(405).end(`Method ${method} Not Allowed`);
                break;
        }
    });
};
