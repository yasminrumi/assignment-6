import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataFilePath = path.join(__dirname, "../data/dataset.json");

let data = JSON.parse(fs.readFileSync(dataFilePath, "utf8"));

// Helper to save dataset
const saveData = () => {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), "utf8");
};

// GET /data
export const getAllData = (req, res) => {
  res.json(data);
};

// GET /data/:id
export const getDataById = (req, res) => {
  const id = parseInt(req.params.id);
  const item = data.find((d) => d.id === id);
  if (!item) return res.status(404).json({ error: "Data not found" });
  res.json(item);
};

// POST /data
export const createData = (req, res) => {
  if (req.headers["content-type"] !== "application/json")
    return res.status(415).json({ error: "Unsupported Media Type" });

  const newItem = req.body;
  newItem.id = data.length ? Math.max(...data.map((d) => d.id)) + 1 : 1;
  data.push(newItem);
  saveData();
  res.status(201).json(newItem);
};

// DELETE /data/:id
export const deleteData = (req, res) => {
  const id = parseInt(req.params.id);
  const index = data.findIndex((d) => d.id === id);
  if (index === -1) return res.status(404).json({ error: "Data not found" });
  data.splice(index, 1);
  saveData();
  res.status(200).json({ message: `Data with id ${id} deleted` });
};

// PUT /data/:id
export const updateData = (req, res) => {
  if (req.headers["content-type"] !== "application/json")
    return res.status(415).json({ error: "Unsupported Media Type" });

  const id = parseInt(req.params.id);
  const index = data.findIndex((d) => d.id === id);

  if (index === -1) {
    // Create new if not exist
    const newItem = { id, ...req.body };
    data.push(newItem);
    saveData();
    return res.status(201).json(newItem);
  }

  data[index] = { ...data[index], ...req.body, id };
  saveData();
  res.status(200).json(data[index]);
};

// POST /data/search
export const searchData = (req, res) => {
  if (req.headers["content-type"] !== "application/json")
    return res.status(415).json({ error: "Unsupported Media Type" });

  const { forename } = req.body;
  const results = data.filter(
    (d) => d.forename.toLowerCase() === forename.toLowerCase()
  );

  if (results.length === 0)
    return res.status(404).json({ error: "User not found" });

  res.status(200).json(results);
};
