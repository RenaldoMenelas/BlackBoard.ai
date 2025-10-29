import Class from '../../../models/Class';
import authenticateToken from '../../../middleware/authenticateToken';
import ensureTeacher from '../../../middleware/ensureTeacher';
import { nanoid } from 'nanoid';

// POST handler
async function handlePost(req, res) {
    try {
        const classCode = nanoid(10);
        const newClassData = { ...req.body, teacherId: req.user.userId, code: classCode };
        const newClass = new Class(newClassData);
        const savedClass = await newClass.create();
        res.status(201).json(savedClass);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// GET handler for teachers
async function handleGetForTeacher(req, res) {
    const teacherId = req.user.userId;
    try {
        const classes = await Class.findAllByTeacher(teacherId);
        console.log(classes)
        res.status(200).json(classes);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch classes", error: error.message });
    }
}

// GET handler for students
async function handleGetForStudent(req, res) {
    const studentId = req.user.userId;
    try {
        const classes = await Class.findAllByStudent(studentId);
        res.status(200).json(classes);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch classes", error: error.message });
    }
}

// Main handler that delegates to specific method handlers
export default function handler(req, res) {
    authenticateToken(req, res, () => {
        console.log("Authenticated user:", req.user); // Add this to verify `req.user`
        const userRole = req.user.role;
        console.log('role',userRole)      
        if (!userRole) {
            console.error("User role is missing in req.user");
            return res.status(403).json({ message: "Access denied: Missing role" });
        }
        
        switch (req.method) {
            case 'POST':
                ensureTeacher(req, res, () => handlePost(req, res)); // Ensure teacher middleware for POST
                break;
            case 'GET':
                if (userRole === 'teacher') {
                    handleGetForTeacher(req, res);
                } else if (userRole === 'student') {
                    handleGetForStudent(req, res);
                } else {
                  //  res.status(403).json({ message: "Access denied: Invalid role" });
                }
                break;
            default:
                res.setHeader('Allow', ['POST', 'GET']);
                res.status(405).end(`Method ${req.method} Not Allowed`);
        }
    });
}
