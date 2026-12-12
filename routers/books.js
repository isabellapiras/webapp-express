import express from "express";
import {
  index,
  show,
  store,
  update,
  destroy,
  modify,
} from "../controllers/bookControllers.js";

const router = express.Router();

// CRUD
router.get("/", index);
router.get("/:id", show);
router.post("/", store);
router.put("/:id", update);
router.patch("/:id", modify);
router.delete("/:id", destroy);

export default router;
