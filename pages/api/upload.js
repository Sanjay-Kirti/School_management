import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

// Disable body parser for this API route
export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({
      success: false,
      message: `Method ${req.method} not allowed`
    });
  }

  try {
    // Create upload directory if it doesn't exist
    const uploadDir = path.join(process.cwd(), 'public', 'schoolImages');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Configure formidable
    const form = formidable({
      uploadDir: uploadDir,
      keepExtensions: true,
      maxFileSize: 5 * 1024 * 1024, // 5MB
      filter: ({ mimetype }) => {
        return mimetype && mimetype.includes('image');
      }
    });

    // Parse the form
    const [fields, files] = await form.parse(req);
    
    if (!files.image || !files.image[0]) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided'
      });
    }

    const file = files.image[0];
    
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(file.mimetype)) {
      // Delete the uploaded file
      fs.unlinkSync(file.filepath);
      return res.status(400).json({
        success: false,
        message: 'Invalid file type. Only JPG, JPEG, and PNG files are allowed.'
      });
    }

    // Generate unique filename
    const timestamp = Date.now();
    const originalName = file.originalFilename || 'image';
    const extension = path.extname(originalName);
    const newFilename = `school_${timestamp}${extension}`;
    const newFilePath = path.join(uploadDir, newFilename);

    // Move file to final location
    fs.renameSync(file.filepath, newFilePath);

    // Return the image path (relative to public directory)
    const imagePath = `/schoolImages/${newFilename}`;

    res.status(200).json({
      success: true,
      data: {
        imagePath: imagePath,
        filename: newFilename
      },
      message: 'Image uploaded successfully'
    });

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to upload image',
      error: error.message
    });
  }
}
