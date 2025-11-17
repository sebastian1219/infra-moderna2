const express = require("express");
const {
  DynamoDBClient
} = require("@aws-sdk/client-dynamodb");
const {
  DynamoDBDocumentClient,
  ScanCommand,
  GetCommand,
  PutCommand,
  DeleteCommand,
  UpdateCommand
} = require("@aws-sdk/lib-dynamodb");

const app = express();
app.use(express.json());

const TABLE_NAME = "products";

// Configurar cliente DynamoDB con variables de entorno
const ddb = DynamoDBDocumentClient.from(
  new DynamoDBClient({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
      sessionToken: process.env.AWS_SESSION_TOKEN
    }
  })
);

// 🔍 Obtener todos los productos
app.get("/api/productos", async (req, res) => {
  try {
    console.log("🔍 Ejecutando ScanCommand en tabla:", TABLE_NAME);
    const result = await ddb.send(new ScanCommand({ TableName: TABLE_NAME }));
    console.log("✅ Productos obtenidos:", result.Items);
    res.json(result.Items);
  } catch (err) {
    console.error("❌ Error al listar productos:", err.message);
    console.error("Detalles del error:", JSON.stringify(err, null, 2));
    res.status(500).json({ error: "Error al listar productos" });
  }
});

// 🔎 Obtener un producto por ID
app.get("/api/productos/:id", async (req, res) => {
  try {
    const result = await ddb.send(new GetCommand({
      TableName: TABLE_NAME,
      Key: { productId: req.params.id }
    }));
    if (!result.Item) {
      console.warn("⚠️ Producto no encontrado:", req.params.id);
      return res.status(404).json({ error: "Producto no encontrado" });
    }
    res.json(result.Item);
  } catch (err) {
    console.error("❌ Error al obtener producto:", err.message);
    res.status(500).json({ error: "Error al obtener producto" });
  }
});

// 📦 Insertar un nuevo producto
app.post("/api/productos", async (req, res) => {
  try {
    const item = req.body;
    console.log("📦 Insertando producto:", item);
    await ddb.send(new PutCommand({
      TableName: TABLE_NAME,
      Item: item
    }));
    res.status(201).json({ message: "Producto insertado correctamente" });
  } catch (err) {
    console.error("❌ Error al insertar producto:", err.message);
    res.status(500).json({ error: "Error al insertar producto" });
  }
});

// ✏️ Actualizar un producto
app.put("/api/productos/:id", async (req, res) => {
  const { name, category, price, stock } = req.body;
  try {
    console.log("✏️ Actualizando producto:", req.params.id);
    await ddb.send(new UpdateCommand({
      TableName: TABLE_NAME,
      Key: { productId: req.params.id },
      UpdateExpression: "set #n = :n, category = :c, price = :p, stock = :s",
      ExpressionAttributeNames: { "#n": "name" },
      ExpressionAttributeValues: {
        ":n": name,
        ":c": category,
        ":p": price,
        ":s": stock
      }
    }));
    res.json({ message: "Producto actualizado correctamente" });
  } catch (err) {
    console.error("❌ Error al actualizar producto:", err.message);
    res.status(500).json({ error: "Error al actualizar producto" });
  }
});

// 🗑️ Eliminar un producto
app.delete("/api/productos/:id", async (req, res) => {
  try {
    console.log("🗑️ Eliminando producto:", req.params.id);
    await ddb.send(new DeleteCommand({
      TableName: TABLE_NAME,
      Key: { productId: req.params.id }
    }));
    res.json({ message: "Producto eliminado correctamente" });
  } catch (err) {
    console.error("❌ Error al eliminar producto:", err.message);
    res.status(500).json({ error: "Error al eliminar producto" });
  }
});

// 🩺 Ruta de salud para probes
app.get("/health", (req, res) => {
  res.send("OK");
});

// 🚀 Iniciar servidor
app.listen(5000, () => {
  console.log("🟢 productsService corriendo en puerto 5000");
});