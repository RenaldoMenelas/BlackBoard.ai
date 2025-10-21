export default function ensureTeacher(req, res, next) {
    const role = req.user.role;
    if (role !== 'teacher') {
        return res.status(403).json({ message: "Access denied: Only teachers are allowed" });
    }
    next();
}