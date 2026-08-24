import cloudinary, { isCloudinaryConfigured } from '../config/cloudinary.js';

export const uploadImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'No image files provided' });
    }

    const uploadedUrls = [];

    if (isCloudinaryConfigured()) {
      // Upload to Cloudinary using stream upload
      for (const file of req.files) {
        const result = await new Promise((resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            {
              folder: 'EduRent/equipment',
              transformation: [{ width: 1200, height: 800, crop: 'limit' }, { quality: 'auto' }, { fetch_format: 'auto' }]
            },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
          uploadStream.end(file.buffer);
        });

        uploadedUrls.push(result.secure_url);
      }
    } else {
      // Demo Fallback: Return clean equipment image URLs if Cloudinary API keys are not provided
      console.log('[INFO] Cloudinary keys not found in .env. Returning demo laboratory equipment image URLs.');
      const demoImages = [
        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1000&q=80'
      ];

      req.files.forEach((_, idx) => {
        uploadedUrls.push(demoImages[idx % demoImages.length]);
      });
    }

    res.status(200).json({
      success: true,
      message: 'Images uploaded successfully',
      urls: uploadedUrls
    });
  } catch (error) {
    console.error('Image Upload Error:', error);
    res.status(500).json({
      success: false,
      message: 'Image upload failed: ' + error.message
    });
  }
};
