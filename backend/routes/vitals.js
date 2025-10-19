import express from 'express';
const router = express.Router();

// Placeholder routes for vitals
router.get('/', (req, res) => {
  res.json({ message: 'Vitals routes coming soon' });
});

export default router;