const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { categoryValidator } = require('../validators');
const { authenticate, authorizeAdmin } = require('../middlewares/auth');

router.get('/', authenticate, categoryController.getAll);
router.get('/:id', authenticate, categoryController.getOne);
router.post('/', authenticate, authorizeAdmin, categoryValidator, categoryController.create);
router.put('/:id', authenticate, authorizeAdmin, categoryValidator, categoryController.update);
router.delete('/:id', authenticate, authorizeAdmin, categoryController.remove);

module.exports = router;