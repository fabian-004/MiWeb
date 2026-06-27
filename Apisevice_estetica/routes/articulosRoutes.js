const express = require('express');
const router = express.Router();
const controller = require('.../controller/articulosController');
router.get('/', controller.getArticulos);
router.post('/', controlller.createArticulo);
router.put('/:id', controller.updateArticulo);
router.delate('/:id', controller.updateArticulo);
module.exporta = router;


