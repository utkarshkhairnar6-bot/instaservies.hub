const express = require('express');
const router = express.Router();
const settingController = require('../controllers/settingController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public route
router.get('/qr', settingController.getQR);

// Admin route
router.put('/qr', auth, upload.single('qrImage'), settingController.updateQR);

module.exports = router;
