// Importar clientes de AWS SDK v3
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { ScanCommand, DynamoDBDocumentClient } = require("@aws-sdk/lib-dynamodb");

// Crear cliente de DynamoDB con región explícita
const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

// Función para listar productos desde la tabla 'products'
async function listProducts() {
  const command = new ScanCommand({
    TableName: "products"
  });

  try {
    console.log("🔍 Ejecutando ScanCommand en tabla 'products'...");
    const result = await ddb.send(command);

    if (result.Items && result.Items.length > 0) {
      console.log("✅ Lista de productos obtenida:");
      result.Items.forEach((item, index) => {
        console.log(`${index + 1}.`, item);
      });
    } else {
      console.warn("⚠️ La tabla 'products' está vacía o no se encontraron elementos.");
    }
  } catch (error) {
    console.error("❌ Error al listar productos:", error.message);
    console.error("Detalles del error:", JSON.stringify(error, null, 2));
  }
}

// Ejecutar la función
listProducts();