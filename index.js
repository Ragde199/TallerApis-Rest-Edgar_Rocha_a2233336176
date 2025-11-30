//1. importar express
const express = require('express');

//2. creamos instamncia de la aplicacion
const app = express();
app.use(express.json()); //middleware para parsear JSON en las solicitudes

const port = 3000; //puerto donde escuchara el servidor

//definir una ruta para el endpoint raiz
app.get('/', (req, res) => {
    res.send('¡Hola, mundo desde Express! Este es mi primer servidor web.');
});

app.get('/saludo', (req, res) => {
    res.json({
        mensaje: "hola",
        autor: "Edgar",
        fecha: new Date()
    });
});

 //Mock de datos
const usuarios = [
    { id: 1, nombre: 'Juan', edad: 28 },
    { id: 2, nombre: 'Maria', edad: 35 },
    { id: 3, nombre: 'Pedro', edad: 45 }
];

app.get('/user', (req, res) => {
    res.json({
        usuarios: usuarios
    })
});

 app.post('/user', (req, res) => {
    /*
    Estructura esperada de la peticion:
    nombre: string,
    edad: int
    */
    const cuerpo=req.body;

    const usuario=({
        id: usuarios.length + 1, 
        nombre: cuerpo.nombre, 
        edad: cuerpo.edad
    });

    usuarios.push(usuario);

    res.json({
        mensaje: "Usuario agregado exitosamente",
        nuevo_usuario: usuario,
        usuarios_actualizados: usuarios
    });
});

//PUT /user/1 HTTP/1.1
app.put('/user/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const cuerpo = req.body;

    const usuarioIndex = usuarios.findIndex(u => u.id === id);
    if (usuarioIndex === -1) {
        return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    usuarios[usuarioIndex].nombre = cuerpo.nombre|| usuarios[usuarioIndex].nombre;
    usuarios[usuarioIndex].edad = cuerpo.edad|| usuarios[usuarioIndex].edad;
    
    res.json({
        mensaje: "Usuario actualizado exitosamente",
        usuario_actualizado: usuarios[usuarioIndex],
        usuarios_actualizados: usuarios
    });
});

app.delete('/user/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const usuarioIndex = usuarios.findIndex(u => u.id === id);
    if (usuarioIndex === -1) {
        return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    const usuarioEliminado = usuarios.splice(usuarioIndex, 1);

    res.json({
        mensaje: "Usuario eliminado exitosamente",
        usuario_eliminado: usuarioEliminado[0],
        usuarios_actualizados: usuarios
    });
});

//3. iniciamos el servidor
app.listen(port, () => {
  console.log('Servidor corriendo exitosamente en http://localhost:' + port);
});

