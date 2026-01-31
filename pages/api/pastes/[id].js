import { getPaste, deletePaste } from '../../../lib/db';

export default function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    const paste = getPaste(id);
    
    if (!paste) {
      return res.status(404).json({ error: 'Paste not found' });
    }

    return res.status(200).json(paste);
  }

  if (req.method === 'DELETE') {
    const paste = getPaste(id);
    
    if (!paste) {
      return res.status(404).json({ error: 'Paste not found' });
    }

    deletePaste(id);
    return res.status(200).json({ message: 'Paste deleted' });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}