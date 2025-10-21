import cookie from 'cookie';

export default function handler(req, res) {
  if (req.method === 'POST') {
    // Clear the JWT cookie
    res.setHeader('Set-Cookie', cookie.serialize('auth_token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV !== 'development', // Secure in production
      maxAge: -1, // Set the expiration date to a past date
      path: '/',
    }));

    return res.status(200).json({ message: 'Logged out' });
  } else {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
