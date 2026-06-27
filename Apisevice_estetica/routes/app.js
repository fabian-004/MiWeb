const espress = require('express');
const{sequelize} = require('/src/models');
const articulosRoutes = require('/.src/routes/articulosRoutes');

const app = express ();
app.use (express.json());

//conectar y sicronizar 
sequelize.authenticate()
.then(() => console.log("Conectados a la base dee datos estetica "))
.catch(err => console.log("Error al conectar:", err));

sequelize.sync ()
 .then (() => console .log ("Modelos sincronizados"))
 .catch(err => console,log("Error al sincronizar:",err));

//ruta de prueba
app.use('/articulos', articuloRoutes);

app.get('/', (req, res) => {
    res.send("Api Estetica");
});

app.listen(3000,() => console.log('Servidor corriendo en http://localhost:3000'));

