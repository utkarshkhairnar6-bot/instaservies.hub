const Setting = require('../models/Setting');

// Get QR Code (Public)
exports.getQR = async (req, res) => {
  try {
    const setting = await Setting.findOne({ key: 'upi_qr' });
    if (!setting) {
      return res.json({ qrPath: '/uploads/final_qr.jpg' });
    }
    res.json({ qrPath: setting.value });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Upload QR Code (Admin)
exports.updateQR = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image provided' });
    }

    const qrPath = `/uploads/${req.file.filename}`;

    let setting = await Setting.findOne({ key: 'upi_qr' });
    if (setting) {
      setting.value = qrPath;
    } else {
      setting = new Setting({
        key: 'upi_qr',
        value: qrPath
      });
    }

    await setting.save();
    res.json({ message: 'QR Code updated successfully', qrPath });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
