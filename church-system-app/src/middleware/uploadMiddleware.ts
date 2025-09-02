import { Request, Response, NextFunction } from 'express';
import multer from 'multer';

// Set up multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Specify the directory to save uploaded files
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`); // Rename the file to avoid conflicts
  },
});

// Filter for image files
const fileFilter = (req: Request, file: Express.Multer.File, cb: Function) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true); // Accept the file
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, and GIF are allowed.'), false); // Reject the file
  }
};

// Initialize multer with the defined storage and file filter
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 1024 * 1024 * 5, // Limit file size to 5MB
  },
  fileFilter: fileFilter,
});

// Middleware function to handle file uploads
export const uploadMiddleware = (req: Request, res: Response, next: NextFunction) => {
  upload.single('picture')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message }); // Handle errors
    }
    next(); // Proceed to the next middleware or route handler
  });
};