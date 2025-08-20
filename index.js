const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const { generateSpec } = require("./src/specGenerator");
const { buildRoutes } = require("./src/routesBuilder");
const store = require("./src/store");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ API route to generate new API from prompt
app.post("/api/generate", (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: "Prompt is required" });

  // Generate API spec from user prompt
  const spec = generateSpec(prompt);

  // Save project in store
  const projectId = store.saveProject(spec);

  // Build routes dynamically
  buildRoutes(app, projectId, spec);

  res.json({
    message: "API generated successfully!",
    projectId,
    baseUrl: `/p/${projectId}`
  });
});

// Default route
app.get("/", (req, res) => {
  res.send("🚀 AI_API running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
