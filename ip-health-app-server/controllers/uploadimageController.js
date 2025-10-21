const { uploadMultiple } = require('../helpers/cloudinary');

class UploadController {
  static async uploadImages(req, res, next) {
    try {
      if (!req.files || req.files.length === 0) {
        throw { status: 400, message: "No files uploaded" };
      }

      const urls = await uploadMultiple(req.files, "ip-health");
      res.json({ message: "Upload success", urls });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = UploadController;