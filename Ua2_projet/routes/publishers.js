const express = require('express');
const router = express.Router();
const publisherController = require('../controllers/publisherController');
const { publisherValidator } = require('../validators');
const { authenticate, authorizeAdmin } = require('../middlewares/auth');

router.get('/', authenticate, publisherController.getAll);
router.get('/:id', authenticate, publisherController.getOne);
router.post('/', authenticate, authorizeAdmin, publisherValidator, publisherController.create);
router.put('/:id', authenticate, authorizeAdmin, publisherValidator, publisherController.update);
router.delete('/:id', authenticate, authorizeAdmin, publisherController.remove);

module.exports = router;