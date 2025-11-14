import express from "express";
import {
  getAllData,
  getDataById,
  createData,
  deleteData,
  updateData,
  searchData
} from "../controllers/dataController.js";

const router = express.Router();

router.get("/", getAllData);
router.get("/:id", getDataById);
router.post("/", createData);
router.delete("/:id", deleteData);
router.put("/:id", updateData);
router.post("/search", searchData);
// also expose /query to match assignment spec (POST /data/query)
router.post("/query", searchData);

export default router;
