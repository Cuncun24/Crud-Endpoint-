const { Producto } = require('../models'); // 👈 Importa el modelo ya inicializado

const ProductoController = {
  async getProducto(req, res) {
    try {
      const productos = await Producto.findAll(); // ✅ ya funciona
      res.json(productos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
  async crearProducto(req, res) {
    const { nombre, precio } = req.body;
    const nuevoProducto = await Producto.create({ nombre, precio });
    return res.json({ mensaje: 'Producto creado',producto: nuevoProducto});
  },
  async getProductoId(req, res) {
    const { id } = req.params;
    const buscar = await Producto.findByPk(id);
    return res.json(buscar);
  },
  async actualizarProducto(req, res) {
    const { id } = req.params;
    const { nombre, precio } = req.body;
    const actualizar = await Producto.update({ nombre, precio }, { where: { id } });
    return res.json(actualizar);
  },
  async eliminarProducto(req, res) {
  try {
    const { id } = req.params;
    const eliminado = await Producto.destroy({ where: { id } });
    if (eliminado === 0) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }
    res.json({ mensaje: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
};

module.exports = ProductoController;