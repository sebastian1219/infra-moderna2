const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { PutCommand, DynamoDBDocumentClient } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

async function insertProduct() {
  const command = new PutCommand({
    TableName: "products",
    Item: {
      productId: "p001",
      name: "Camiseta",
      price: 19990,
      stock: 50,
      category: "Ropa"
    }
  });

  try {
    await ddb.send(command);
    console.log("✅ Producto insertado correctamente");
  } catch (error) {
    console.error("❌ Error al insertar producto:", error);
  }
}

insertProduct();