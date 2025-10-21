const express = require('express');
const router = express.Router();
const UploadController = require('../controllers/uploadimageController');
const upload = require('../middlewares/uploadImage');
const { auth } = require('../middlewares/auth');

router.post('/images', auth, upload.array('images', 5), UploadController.uploadImages);

module.exports = router;