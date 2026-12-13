import express from "express";
import {
  index,
  show,
  store,
  destroy,
  modify,
} from "../controllers/bookControllers.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

// CRUD
router.get("/", index);
router.get("/:id", show);
router.post("/", upload.single("cover"), store);
router.patch("/:id", upload.single("cover"), modify);
router.delete("/:id", destroy);

export default router;
