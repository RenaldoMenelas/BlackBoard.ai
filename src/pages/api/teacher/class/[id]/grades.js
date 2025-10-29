import authenticateToken from "../../../../../middleware/authenticateToken";
import knex from "../../../../../../db/db";

export default async function handler(req, res) {
  return authenticateToken(req, res, async () => {
    if (req.method !== "GET") {
      res.setHeader("Allow", ["GET"]);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
    }

    try {
      // Optionally verify the user is a teacher
      if (req.user.role !== "teacher") {
        return res.status(403).json({ message: "Access denied — teacher only" });
      }
        const { classId, assignmentId } = req.query;
        
        let query = knex("ai_grades")
        .join("student_assignments", "ai_grades.student_assignment_id", "student_assignments.id")
        .join("assignments", "student_assignments.assignment_id", "assignments.id")
        .join("users", "student_assignments.user_id", "users.id")
        .select(
          "ai_grades.id as grade_id",
          "users.name as student_name",
          "assignments.title as assignment_title",
          "assignments.class_id",
          "ai_grades.feedback",
          "student_assignments.submitted_at"
        )
          .orderBy("student_assignments.submitted_at", "desc");
        
         if (classId) query = query.where("assignments.class_id", classId);
          if (assignmentId) query = query.where("assignments.id", assignmentId);
          
          const results = await query.orderBy("student_assignments.submitted_at", "desc");
          res.status(200).json(results);

      res.status(200).json(results);
    } catch (err) {
      console.error("Error fetching AI grades:", err);
      res.status(500).json({ message: "Error retrieving AI grades" });
    }
  });
}
