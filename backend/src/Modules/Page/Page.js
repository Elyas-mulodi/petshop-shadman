import express from "express";
import { protect, authorize } from "../../Middlewares/auth.js";
import validate from "../../Middlewares/validate.js";
import { getPage, savePage } from "./PageCn.js";
import { savePageSchema } from "./PageValidation.js";

const router = express.Router();

router.get("/:key", getPage);
router.put("/:key", protect, authorize("admin"), validate(savePageSchema), savePage);

export default router;

// در فایل اصلی سرور (کنار بقیه‌ی روت‌ها) ثبت کن:
//   import pageRoutes from "./Modules/Page/PageRoutes.js";
//   app.use("/api/pages", pageRoutes);