import authenticateToken from '../../middleware/authenticateToken';

export default function handler(req, res) {
  authenticateToken(req, res, () => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { role, userId } = req.user;
    res.status(200).json({ role, userId });
  });
}
