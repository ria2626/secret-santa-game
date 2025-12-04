const express = require('express');
const multer = require('multer');
const path = require('path');
const controller = require('../controller/AssignmentController'); 
const router = express.Router();
const uploadPath = path.join(__dirname, '../../uploads');
const fs = require('fs');
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, 'employees_' + Date.now() + path.extname(file.originalname));
  }
});
const fileFilter = (req, file, cb) => {
  if (!file.originalname.toLowerCase().endsWith('.csv')) {
    return cb(new Error("Only CSV files allowed"), false);
  }
  cb(null, true);
};
const upload = multer({ storage: storage, fileFilter: fileFilter });
router.post('/uploads', upload.single('employees'), controller.generateAssignment);
module.exports = router;
