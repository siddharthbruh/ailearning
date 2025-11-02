export default function handler(req, res) {
  res.status(200).json({
    status: 'success',
    message: 'Valorant Edits Marketplace API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
}