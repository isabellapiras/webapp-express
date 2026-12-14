import express from "express";
import {
  index,
  show,
  store,
  destroy,
  modify,
} from "../controllers/bookControllers.js";
import upload from "../middlewares/upload.js";
import { checkJwt, isOwner } from "../middlewares/auth.js";

const router = express.Router();

// CRUD
router.get("/", index);
router.get("/:id", show);
router.post("/", checkJwt, isOwner, upload.single("cover"), store);
router.patch("/:id", checkJwt, isOwner, upload.single("cover"), modify);
router.delete("/:id", checkJwt, isOwner, destroy);

export default router;
