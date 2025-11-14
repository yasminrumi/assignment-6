import express from "express";
import bodyParser from "body-parser";
import dataRoutes from "./routes/dataRoutes.js";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// Routes
app.use("/data", dataRoutes);

// Swagger UI - OpenAPI documentation
const swaggerDocument = YAML.load("./openapi.yaml");
// Serve the UI and point it at the JSON endpoint to avoid client-side loading quirks
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(null, {
    swaggerOptions: {
      url: "/openapi.json",
    },
  })
);

// Provide raw OpenAPI JSON for clients that expect a JSON endpoint
app.get("/openapi.json", (req, res) => {
  res.json(swaggerDocument);
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

export default app; // for Jest testing
