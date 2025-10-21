import knex from '../../../db/db'  ; // Adjust the path according to your structure
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cookie from 'cookie';


export default async function handler(req, res) {
    

  if (req.method === 'POST') {
    try {
      const { name, username, email, password, role } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);
      console.log(name, username, email, password,role)
      
      const [user] = await knex('users').insert({
        name,
        username,
        email,
        password: hashedPassword,
        role
      }).returning('id'); // Assuming you have a 'users' table with an auto-increment 'id' column
  
          console.log("Inserted user:", user); // Should log: { id: 11 }
          const userId = user.id; // Get the id as a plain integer
          console.log("Extracted userId:", userId); // Should log: 11

      const token = jwt.sign(
        { userId, role },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );
      res.setHeader('Set-Cookie', cookie.serialize('auth_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV !== 'development', // Secure in production
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
      }));

      res.status(200).json({ message: 'User created successfully', userId,token });
    } catch (error) {
      res.status(500).json({ message: 'Error creating user', error: error.message });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
