const { Router } = require('express');
const ProductoController = require('../controllers/ProductoController');
const router = Router();
router.get('/productos', ProductoController.getProducto);
router.post('/productos', ProductoController.crearProducto);
router.get('/productos/:id', ProductoController.getProductoId);
router.put('/productos/:id', ProductoController.actualizarProducto);
router.delete('/productos/:id', ProductoController.eliminarProducto);
module.exports = router;
