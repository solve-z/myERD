import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import projectRoutes from './routes/projects.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);

// 테스트용 사용자 자동 생성
import prisma from './prisma.js';
async function createTestUser() {
  try {
    await prisma.user.upsert({
      where: { id: '00000000-0000-0000-0000-000000000000' },
      update: {},
      create: {
        id: '00000000-0000-0000-0000-000000000000',
        email: 'test@example.com',
        password: 'password123'
      }
    });
    console.log('Test user is ready.');
  } catch (e) {
    console.error('Error creating test user:', e);
  }
}
createTestUser();

app.get('/', (req, res) => {
  res.send('ERD Cloud API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
