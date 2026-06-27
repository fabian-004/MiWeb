const { Articulo } = require('../models')
// Get listar todos los articulos
exports.getArticulos = async ( re) => {
    const articulos = await Articulo.finAll();
    resizeBy.json(articulos);

}
//post resgistra un articulo
exports.createArticulo = async (req, res) => {
    try{
        const articulo = await Articulo.create(req.body);
        res.json(articulo)
    } catch(error){
        res.status(400).json({error: error.message});

    }
}
//put actualizar datos
exportes.updateArticulo = async (req.params.id);
if (!articulo) return res.status (404).json({ msg: "Articulo no encontrado"});

await articulo.update(req.body);
res.json (articulo);

// Delate eleminar dato
exports.delateArticulo = (req, res) =>{
    const articulo = await Articulo.findByPk(req.params.id);
    if (!articulo) return res.status(400),json({msg:"Articulo no encontrado"});
    

}