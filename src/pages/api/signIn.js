import knex from '../../../db/db'  ; // Adjust the path according to your structure
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import cookie from 'cookie';

export default async (req, res) => {
  // Assume login validation logic here and user is validated
  const { username, password } = req.body;
  console.log(username,password)
 try {
    // Query user from the database using Knex
    const user = await knex('users')
      .where({ username: username })
      .first();
    console.log(user)
    if (!user) {
      return res.status(401).json({ message: 'Authentication failed' });
    }
   
    // Compare the password with the hashed one in the database
    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return res.status(401).json({ message: 'Authentication failed' });
    }
   
 
    // Generate JWT
    const token = jwt.sign(
      { userId: user.id, username: username, role:user.role }, // Payload
      process.env.JWT_SECRET, // Secret
      { expiresIn: '7d' } // Options
    );
  

    // Set cookie with HttpOnly and Secure flags
    res.setHeader('Set-Cookie', cookie.serialize('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV !== 'development', // Secure in production
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    }));
    
    res.status(200).json({ message: 'Logged in successfully!', role:user.role });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
