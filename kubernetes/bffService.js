const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors({ origin: '*', optionsSuccessStatus: 200 }));

// 🔹 Ruta para obtener un usuario por ID
app.get('/bff/users/:id', async (req, res) => {
  try {
    const userId = req.params.id;
    const userResponse = await axios.get(`http://users-service.default.svc.cluster.local:4000/api/usuarios/${userId}`);
    res.json(userResponse.data);
  } catch (error) {
    console.error('❌ Error al obtener datos del usuario:', error.message);
    if (error.response) {
      console.error('Código de estado:', error.response.status);
      console.error('Respuesta:', error.response.data);
    } else if (error.request) {
      console.error('No se recibió respuesta del servicio de usuarios');
    }
    res.status(500).json({ message: 'Error al obtener datos del usuario' });
  }
});

// ✅ Ruta para obtener todos los usuarios (usada por el frontend)
app.get('/api/usuarios', async (req, res) => {
  try {
    const response = await axios.get('http://users-service.default.svc.cluster.local:4000/api/usuarios');
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error al obtener usuarios:', error.message);
    if (error.response) {
      console.error('Código de estado:', error.response.status);
      console.error('Respuesta:', error.response.data);
    } else if (error.request) {
      console.error('No se recibió respuesta del servicio de usuarios');
    }
    res.status(500).json({ message: 'Error al obtener usuarios' });
  }
});

// 🔹 Ruta para obtener lista de productos
app.get('/bff/products', async (req, res) => {
  try {
    const productsResponse = await axios.get('http://products-service.default.svc.cluster.local:5000/api/productos');
    res.json(productsResponse.data);
  } catch (error) {
    console.error('❌ Error al obtener lista de productos:', error.message);
    if (error.response) {
      console.error('Código de estado:', error.response.status);
      console.error('Respuesta:', error.response.data);
    } else if (error.request) {
      console.error('No se recibió respuesta del servicio de productos');
    }
    res.status(500).json({ message: 'Error al obtener lista de productos' });
  }
});

// 🔹 Endpoint de salud
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.listen(PORT, () => {
  console.log(`🟢 Servicio BFF ejecutándose en http://localhost:${PORT}`);
});