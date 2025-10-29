import authenticateToken from '../../../middleware/authenticateToken'
import knex from '../../../../db/db';

export default async (req, res) => {
    authenticateToken(req, res, async () => {
        let teacherId = req.user.userId
        let { classId } = req.query
         console.log('classid',classId)
        try {
     const studentsInMyClasses = await knex('enrollments')
    .join('classes', 'enrollments.class_id', 'classes.id')
    .join('users', 'enrollments.student_id', 'users.id') // Join with users table to get student details
    .select('users.name') // Select the user fields you need // Filter by the class ID
    .where('classes.teacher_id', teacherId); // Filter by the teacher's user ID
 
    res.status(200).json(studentsInMyClasses);

        } catch (error) {
            console.error('Error getting student:', error);
            res.status(500).json({ message: 'Internal server error' });

            
     }
   
    })
    
}