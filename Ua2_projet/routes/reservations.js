const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const { reservationValidator, reservationStatusValidator } = require('../validators');
const { authenticate, authorizeAdmin } = require('../middlewares/auth');

router.get('/', authenticate, authorizeAdmin, reservationController.getAll);
router.get('/:id', authenticate, reservationController.getOne);
router.post('/', authenticate, reservationValidator, reservationController.create);
router.put('/:id', authenticate, authorizeAdmin, reservationStatusValidator, reservationController.updateStatus);
router.delete('/:id', authenticate, authorizeAdmin, reservationController.remove);

module.exports = router;