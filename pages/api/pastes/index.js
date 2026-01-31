import { createPaste, getAllPastes } from '../../../lib/db';

export default function handler(req, res) {
  if (req.method === 'GET') {
    const pastes = getAllPastes();
    return res.status(200).json(pastes);
  }

  if (req.method === 'POST') {
    const { content, language = 'text' } = req.body;

    if (!content || typeof content !== 'string') {
      return res.status(400).json({ error: 'Content is required and must be a string' });
    }

    const paste = createPaste(content, language);
    return res.status(201).json(paste);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
