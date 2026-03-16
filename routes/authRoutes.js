const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

console.log('ملف authRoutes.js تم تحميله بنجاح');

router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;