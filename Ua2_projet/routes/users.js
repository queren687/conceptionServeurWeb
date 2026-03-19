const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { userUpdateValidator } = require('../validators');
const { authenticate, authorizeAdmin } = require('../middlewares/auth');

router.use(authenticate);
router.get('/', authorizeAdmin, userController.getAll);
router.get('/:id', authorizeAdmin, userController.getOne);
router.put('/:id', authorizeAdmin, userUpdateValidator, userController.update);
router.delete('/:id', authorizeAdmin, userController.remove);

module.exports = router;