import express from "express";
import { protect, authorize } from "../../Middlewares/auth.js";
import validate from "../../Middlewares/validate.js";
import { getPage, savePage } from "./PageCn.js";
import { savePageSchema } from "./PageVl.js";

const router = express.Router();

router.get("/:key", getPage);
router.put("/:key", protect, authorize("admin"), validate(savePageSchema), savePage);

export default router;

