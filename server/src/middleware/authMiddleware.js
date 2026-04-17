import jwt from 'jsonwebtoken';

// 테스트를 위해 인증을 건너뛰는 모드
const SKIP_AUTH = true; 

export const authenticateToken = (req, res, next) => {
  if (SKIP_AUTH) {
    // 테스트용 고정 사용자 정보 주입 (DB에 이 ID를 가진 사용자가 있거나, 
    // 프로젝트 생성 시 이 ID를 사용하게 됩니다.)
    req.user = { 
      id: '00000000-0000-0000-0000-000000000000', 
      email: 'test@example.com' 
    };
    return next();
  }

  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Access Token Required' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid or Expired Token' });
    req.user = user;
    next();
  });
};
