const express = require("express");
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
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

const ddb = DynamoDBDocumentClient.from(
  new DynamoDBClient({ region: process.env.AWS_REGION || "us-east-1" })
);

const TABLE_NAME = "Users";

// Obtener todos los usuarios
app.get("/api/usuarios", async (req, res) => {
  try {
    const result = await ddb.send(new ScanCommand({ TableName: TABLE_NAME }));
    res.json(result.Items);
  } catch (err) {
    res.status(500).json({ error: "Error al listar usuarios" });
  }
});

// Obtener un usuario por ID
app.get("/api/usuarios/:id", async (req, res) => {
  try {
    const result = await ddb.send(
      new GetCommand({
        TableName: TABLE_NAME,
        Key: { userId: req.params.id }
      })
    );
    if (!result.Item) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json(result.Item);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener usuario" });
  }
});

// Insertar un nuevo usuario
app.post("/api/usuarios", async (req, res) => {
  try {
    const item = req.body;
    await ddb.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: item
      })
    );
    res.status(201).json({ message: "Usuario insertado correctamente" });
  } catch (err) {
    res.status(500).json({ error: "Error al insertar usuario" });
  }
});

// Actualizar un usuario
app.put("/api/usuarios/:id", async (req, res) => {
  const { name, email, age } = req.body;
  try {
    await ddb.send(
      new UpdateCommand({
        TableName: TABLE_NAME,
        Key: { userId: req.params.id },
        UpdateExpression: "set #n = :n, email = :e, age = :a",
        ExpressionAttributeNames: { "#n": "name" },
        ExpressionAttributeValues: {
          ":n": name,
          ":e": email,
          ":a": age
        }
      })
    );
    res.json({ message: "Usuario actualizado correctamente" });
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
});

// Eliminar un usuario
app.delete("/api/usuarios/:id", async (req, res) => {
  try {
    await ddb.send(
      new DeleteCommand({
        TableName: TABLE_NAME,
        Key: { userId: req.params.id }
      })
    );
    res.json({ message: "Usuario eliminado correctamente" });
  } catch (err) {
    res.status(500).json({ error: "Error al eliminar usuario" });
  }
});

// Ruta de salud para probes
app.get("/health", (req, res) => {
  res.send("OK");
});

app.listen(4000, () => {
  console.log("🟢 usersService corriendo en puerto 4000");
});