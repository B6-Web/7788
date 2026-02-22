const express = require('express');
const router = express.Router();

// users 路由
router.get('/', (req, res) => {
  res.json({ success: true, message: 'users 路由' });
});

module.exports = router;
