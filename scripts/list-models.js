const fs = require("fs");
const path = require("path");

// Read .env.local manually
const envPath = path.join(__dirname, "..", ".env.local");
let apiKey = "";

try {
  const envContent = fs.readFileSync(envPath, "utf8");
  const match = envContent.match(/GOOGLE_API_KEY=(.*)/);
  if (match && match[1]) {
    apiKey = match[1].trim();
    apiKey = apiKey.replace(/^["']|["']$/g, "");
  }
} catch (e) {
  console.log("Could not read .env.local");
}

if (!apiKey) apiKey = process.env.GOOGLE_API_KEY;

async function listModels() {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`,
    );
    if (!response.ok) throw new Error(response.statusText);
    const data = await response.json();

    console.log("Gemma Models:");
    const models = data.models || [];
    const gemmaModels = models.filter((m) =>
      m.name.toLowerCase().includes("gemma"),
    );

    if (gemmaModels.length === 0) {
      console.log("No Gemma models found. Listing all available variants:");
      models.forEach((m) => console.log(`- ${m.name}`));
    } else {
      gemmaModels.forEach((m) => {
        console.log(`- ${m.name}`);
      });
    }
  } catch (error) {
    console.error("Error listing models:", error);
  }
}

listModels();
