const express = require('express');
const router = express.Router();
const roleController = require('../controllers/roleController');
const { roleValidator } = require('../validators');
const { authenticate, authorizeAdmin } = require('../middlewares/auth');

router.use(authenticate, authorizeAdmin);
router.get('/', roleController.getAll);
router.get('/:id', roleController.getOne);
router.post('/', roleValidator, roleController.create);
router.put('/:id', roleValidator, roleController.update);
router.delete('/:id', roleController.remove);

module.exports = router;