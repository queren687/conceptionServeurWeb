const express = require('express');
const router = express.Router();
const authorController = require('../controllers/authorController');
const { authorValidator } = require('../validators');
const { authenticate, authorizeAdmin } = require('../middlewares/auth');

router.get('/', authenticate, authorController.getAll);
router.get('/:id', authenticate, authorController.getOne);
router.post('/', authenticate, authorizeAdmin, authorValidator, authorController.create);
router.put('/:id', authenticate, authorizeAdmin, authorValidator, authorController.update);
router.delete('/:id', authenticate, authorizeAdmin, authorController.remove);

module.exports = router;