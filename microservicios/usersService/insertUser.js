const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { PutCommand, DynamoDBDocumentClient } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({ region: "us-east-1" });
const ddb = DynamoDBDocumentClient.from(client);

async function insertUser() {
  const command = new PutCommand({
    TableName: "users",
    Item: {
      userId: "u001",
      name: "Juan Vargas",
      email: "juan@example.com",
      role: "cliente"
    }
  });

  try {
    await ddb.send(command);
    console.log("✅ Usuario insertado correctamente");
  } catch (error) {
    console.error("❌ Error al insertar usuario:", error);
  }
}

insertUser();