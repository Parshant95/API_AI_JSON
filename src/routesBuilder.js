const { v4: uuidv4 } = require("uuid");
const store = require("./store");
const { generateMockData } = require("./mockData");

function buildRoutes(app, projectId, spec) {
  const base = `/p/${projectId}/${spec.resource}`;

  // ✅ Seed some mock data if not already present
  if (!store.data[projectId]) {
    try {
      store.data[projectId] = generateMockData(spec.fields, 5); // 5 mock items
    } catch (err) {
      console.error("Error generating mock data:", err);
      store.data[projectId] = [];
    }
  }

  // GET all
  app.get(base, (req, res) => {
    res.json(store.data[projectId]);
  });

  // POST new
  app.post(base, (req, res) => {
    const newItem = { id: uuidv4(), ...req.body };
    store.data[projectId].push(newItem);
    res.status(201).json(newItem);
  });

  // GET by id
  app.get(`${base}/:id`, (req, res) => {
    const item = store.data[projectId].find((i) => i.id === req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  });

  // PUT update
  app.put(`${base}/:id`, (req, res) => {
    let items = store.data[projectId];
    const index = items.findIndex((i) => i.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: "Not found" });

    items[index] = { ...items[index], ...req.body };
    res.json(items[index]);
  });

  // DELETE
  app.delete(`${base}/:id`, (req, res) => {
    store.data[projectId] = store.data[projectId].filter(
      (i) => i.id !== req.params.id
    );
    res.json({ message: "Deleted successfully" });
  });
}

module.exports = { buildRoutes };
