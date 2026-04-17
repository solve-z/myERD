import express from 'express';
import prisma from '../prisma.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get all projects for a user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      where: { userId: req.user.id },
      include: { diagram: true },
      orderBy: { updatedAt: 'desc' },
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching projects' });
  }
});

// Create a new project
router.post('/', authenticateToken, async (req, res) => {
  const { name, data } = req.body;
  try {
    const project = await prisma.project.create({
      data: {
        userId: req.user.id,
        name: name || 'New Project',
        diagram: {
          create: {
            data: JSON.stringify(data || { nodes: [], edges: [] }),
          },
        },
      },
      include: { diagram: true },
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: 'Error creating project' });
  }
});

// Get a single project with its diagram
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id },
      include: { diagram: true },
    });
    
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (project.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching project' });
  }
});

// Update project (name and diagram data)
router.patch('/:id', authenticateToken, async (req, res) => {
  const { name, data } = req.body;
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id }
    });

    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (project.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    const updatedProject = await prisma.project.update({
      where: { id: req.params.id },
      data: {
        name: name !== undefined ? name : project.name,
        diagram: data ? {
          update: {
            data: JSON.stringify(data),
          }
        } : undefined,
      },
      include: { diagram: true },
    });
    
    res.json(updatedProject);
  } catch (error) {
    res.status(400).json({ message: 'Error updating project' });
  }
});

// Delete project
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id }
    });

    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (project.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

    await prisma.project.delete({
      where: { id: req.params.id },
    });
    
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: 'Error deleting project' });
  }
});

export default router;
