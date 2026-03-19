const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');
const { loanValidator } = require('../validators');
const { authenticate, authorizeAdmin } = require('../middlewares/auth');

router.get('/', authenticate, authorizeAdmin, loanController.getAll);
router.get('/:id', authenticate, authorizeAdmin, loanController.getOne);
router.post('/', authenticate, authorizeAdmin, loanValidator, loanController.create);
router.put('/:id/return', authenticate, authorizeAdmin, loanController.returnBook);
router.delete('/:id', authenticate, authorizeAdmin, loanController.remove);

module.exports = router;