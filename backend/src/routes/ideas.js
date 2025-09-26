import express from 'express';
import { validationResult } from 'express-validator';
import { ideaValidator, commentValidator } from '../utils/validators.js';
import { requireAuth } from '../middleware/auth.js';
import { readIdeas, writeIdeas } from '../db/fsdb.js';

const router = express.Router();

// list all ideas (students see all, could be filtered; keep simple)
router.get('/', requireAuth, (req, res) => {
  const ideas = readIdeas().sort((a,b)=>b.createdAt - a.createdAt);
  res.json(ideas);
});

// create idea (student)
router.post('/', requireAuth, ideaValidator, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { title, description } = req.body;
  const ideas = readIdeas();
  const id = 'i_' + Date.now();
  const idea = {
    id,
    title,
    description,
    authorId: req.user.id,
    authorName: req.user.name,
    status: 'Pending',
    comments: [],
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
  ideas.push(idea);
  writeIdeas(ideas);
  res.status(201).json(idea);
});

// update idea (only owner or teacher can change status; owner can edit content)
router.put('/:id', requireAuth, (req, res) => {
  const ideas = readIdeas();
  const idx = ideas.findIndex(i => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Idea not found' });
  const idea = ideas[idx];

  const isOwner = idea.authorId === req.user.id;
  const isTeacher = req.user.role === 'teacher';

  const { title, description, status } = req.body;

  if ((title || description) && !isOwner) {
    return res.status(403).json({ error: 'Only owner can edit title/description' });
  }
  if (status && !isTeacher) {
    return res.status(403).json({ error: 'Only teacher can change status' });
  }

  if (title) idea.title = title;
  if (description) idea.description = description;
  if (status) idea.status = status;
  idea.updatedAt = Date.now();
  ideas[idx] = idea;
  writeIdeas(ideas);
  res.json(idea);
});

// delete idea (only owner)
router.delete('/:id', requireAuth, (req, res) => {
  const ideas = readIdeas();
  const idea = ideas.find(i => i.id === req.params.id);
  if (!idea) return res.status(404).json({ error: 'Idea not found' });
  if (idea.authorId !== req.user.id) return res.status(403).json({ error: 'Only owner can delete' });
  const filtered = ideas.filter(i => i.id !== req.params.id);
  writeIdeas(filtered);
  res.json({ ok: true });
});

// add comment (teacher only or anyone? here: teacher only to "review")
router.post('/:id/comments', requireAuth, commentValidator, (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const ideas = readIdeas();
  const idx = ideas.findIndex(i => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Idea not found' });

  const idea = ideas[idx];
  // Allow both roles to comment? Keeping teacher-only as requested for review.
  if (req.user.role !== 'teacher') return res.status(403).json({ error: 'Only teachers can comment (review)' });

  const comment = {
    id: 'c_' + Date.now(),
    authorId: req.user.id,
    authorName: req.user.name,
    text: req.body.text,
    createdAt: Date.now()
  };
  idea.comments.push(comment);
  idea.updatedAt = Date.now();
  ideas[idx] = idea;
  writeIdeas(ideas);
  res.status(201).json(comment);
});

export default router;
