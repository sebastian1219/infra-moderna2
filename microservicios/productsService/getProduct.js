const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { GetCommand, DynamoDBDocumentClient } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

async function getProduct(productId) {
  const command = new GetCommand({
    TableName: "products",
    Key: { productId }
  });

  try {
    const result = await ddb.send(command);
    console.log("✅ Producto:", result.Item);
  } catch (error) {
    console.error("❌ Error al obtener producto:", error);
  }
}

getProduct("p001");