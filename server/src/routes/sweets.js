const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');
const sweetController = require('../controllers/sweetController');

router.get('/', protect, sweetController.listSweets);
router.get('/search', protect, sweetController.searchSweets);
router.post('/', protect, adminOnly, sweetController.createSweet);
router.put('/:id', protect, adminOnly, sweetController.updateSweet);
router.delete('/:id', protect, adminOnly, sweetController.deleteSweet);
router.post('/:id/purchase', protect, sweetController.purchaseSweet);
router.post('/:id/restock', protect, adminOnly, sweetController.restockSweet);

module.exports = router;
