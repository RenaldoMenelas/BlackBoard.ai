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