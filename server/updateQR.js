const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Setting = require('./src/models/Setting');

dotenv.config();

const updateQR = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    let setting = await Setting.findOne({ key: 'upi_qr' });
    if (setting) {
      setting.value = '/uploads/final_qr.jpg';
    } else {
      setting = new Setting({
        key: 'upi_qr',
        value: '/uploads/final_qr.jpg'
      });
    }

    await setting.save();
    console.log('QR Code setting successfully updated to the uploaded image!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

updateQR();
