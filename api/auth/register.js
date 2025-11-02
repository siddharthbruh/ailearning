export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    });
  }

  const { username, email, password } = req.body;

  // Basic validation
  if (!username || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username, email, and password are required',
    });
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address',
    });
  }

  // Password validation
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters long',
    });
  }

  // Mock registration for Vercel deployment
  // In production, this would save to a database
  const newUser = {
    id: 'user_' + Math.random().toString(36).substr(2, 9),
    username,
    email,
    role: 'user',
    profile: {
      firstName: '',
      lastName: '',
      avatar: `https://ui-avatars.com/api/?name=${username}&background=ff4655&color=fff&size=150`
    },
    stats: {
      totalOrders: 0,
      totalSpent: 0,
      basicDownloadsUsed: 0,
      premiumDownloadsUsed: 0
    },
    subscription: {
      type: 'none',
      status: 'cancelled'
    }
  };

  // Generate mock JWT token
  const token = 'mock-jwt-token-' + Math.random().toString(36).substr(2, 9);

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user: newUser,
      token,
    },
  });
}