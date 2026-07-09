import express from "express";

import upload from "../middlewares/upload_middleware.js";
import importController from "../controller/import_controller.js";

const router = express.Router();

router.post(
    "/import",
    upload.single("file"),
    importController.importCSV
);

export default router;