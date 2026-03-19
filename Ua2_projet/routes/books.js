const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const { bookValidator } = require('../validators');
const { authenticate, authorizeAdmin } = require('../middlewares/auth');

router.get('/', authenticate, bookController.getAll);
router.get('/:id', authenticate, bookController.getOne);
router.post('/', authenticate, authorizeAdmin, bookValidator, bookController.create);
router.put('/:id', authenticate, authorizeAdmin, bookValidator, bookController.update);
router.delete('/:id', authenticate, authorizeAdmin, bookController.remove);

module.exports = router;