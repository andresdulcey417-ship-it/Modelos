const { Router } = require('express');
const router = Router();
const pqrsController = require('../controllers/pqrs.controller');

router.get('/', pqrsController.getAll);
router.get('/:id', pqrsController.getById);
router.post('/', pqrsController.create);
router.put('/:id', pqrsController.update);
router.delete('/:id', pqrsController.remove);

module.exports = router;
