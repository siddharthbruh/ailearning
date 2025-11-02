export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    });
  }

  const { identifier, password } = req.body;

  // Mock authentication for Vercel deployment
  // In production, this would connect to a database
  const mockUsers = [
    {
      id: 'user123',
      username: 'testuser',
      email: 'user@example.com',
      password: 'password123',
      profile: {
        firstName: 'Test',
        lastName: 'User',
        avatar: 'https://via.placeholder.com/150/150/ff4655/ffffff?text=TU'
      }
    },
    {
      id: 'admin123',
      username: 'admin',
      email: 'admin@valorantedits.com',
      password: 'admin123',
      role: 'admin',
      profile: {
        firstName: 'Admin',
        lastName: 'User',
        avatar: 'https://via.placeholder.com/150/150/ff4655/ffffff?text=AU'
      }
    }
  ];

  // Find user by email or username
  const user = mockUsers.find(u =>
    u.email === identifier || u.username === identifier
  );

  if (!user || user.password !== password) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials',
    });
  }

  // Remove password from user object
  const { password: _, ...userWithoutPassword } = user;

  // Generate mock JWT token
  const token = 'mock-jwt-token-' + Math.random().toString(36).substr(2, 9);

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: {
      user: userWithoutPassword,
      token,
    },
  });
}