import knex from '../../db/db'

class Class {
    constructor(data) {
        this.name = data.name
        this.schedule = data.schedule
        this.teacherId = data.teacherId
        this.code =  data.code
    }
 
    async create() {
        const createClass = await knex('classes').insert({
            name: this.name,
            schedule: this.schedule,
            teacher_id: this.teacherId,
            code: this.code
        })
        return createClass
    }

   /* static async findAll(userId) {
        try {
            const classes = await knex('classes').select('*').where('teacher_id', userId);
            return classes; // This will return an array of classes belonging to the user with the specified ID
        } catch (error) {
            console.error('Failed to fetch classes for user:', error);
            throw error; // Re-throw the error to handle it further up in the call stack or to allow it to be caught by error handling middleware
        }

    }*/
    static async findAllByTeacher(teacherId) {
        try {
            const classes = await knex('classes').select('*').where('teacher_id', teacherId);
            return classes;
        } catch (error) {
            console.error('Failed to fetch classes for teacher:', error);
            throw error;
        }
    }

    static async findAllByStudent(studentId) {
        try {
            const classes = await knex('classes')
                .select('classes.*')
                .join('enrollments', 'classes.id', 'enrollments.class_id')
                .where('enrollments.student_id', studentId);
            return classes;
        } catch (error) {
            console.error('Failed to fetch classes for student:', error);
            throw error;
        }
    }
    
}

export default Class