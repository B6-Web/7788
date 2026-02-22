const express = require('express');
const router = express.Router();

// orders 路由
router.get('/', (req, res) => {
  res.json({ success: true, message: 'orders 路由' });
});

module.exports = router;
