const express = require('express');
const router = express.Router();

// admin 路由
router.get('/', (req, res) => {
  res.json({ success: true, message: 'admin 路由' });
});

module.exports = router;
