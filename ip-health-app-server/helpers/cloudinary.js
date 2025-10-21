const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

//single file
function uploadToCloudinary(filePath, folder = "ip-health") {
  return cloudinary.uploader.upload(filePath, { folder });
}

//multiple files
async function uploadMultiple(files, folder = "ip-health") {
  const results = [];
  for (const file of files) {
    const result = await uploadToCloudinary(file.path, folder);
    results.push(result.secure_url);
  }
  return results;
}

module.exports = { uploadToCloudinary, uploadMultiple };