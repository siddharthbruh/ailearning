import express from 'express';
import multer from 'multer';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024, // 10MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/webp').split(',');
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, and WebP images are allowed.'));
    }
  },
});

// All upload routes require authentication
router.use(authenticate);

// Upload single file
router.post('/single', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded',
      });
    }

    // TODO: Upload to AWS S3
    // For now, return a mock URL
    const fileUrl = `https://example.com/uploads/${req.file.originalname}`;

    res.json({
      success: true,
      data: {
        filename: req.file.originalname,
        url: fileUrl,
        size: req.file.size,
        mimetype: req.file.mimetype,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to upload file',
    });
  }
});

// Upload multiple files
router.post('/multiple', upload.array('files', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No files uploaded',
      });
    }

    // TODO: Upload files to AWS S3
    const uploadedFiles = req.files.map(file => ({
      filename: file.originalname,
      url: `https://example.com/uploads/${file.originalname}`,
      size: file.size,
      mimetype: file.mimetype,
    }));

    res.json({
      success: true,
      data: {
        files: uploadedFiles,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to upload files',
    });
  }
});

export default router;