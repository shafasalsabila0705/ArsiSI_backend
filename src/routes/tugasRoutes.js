import express from "express";
import {
  createTugas,
  getAllTugasSaya,
  getPublicTugas,
  updateTugas,
  deleteTugas,
  getTugasById, 
} from "../controllers/tugasController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createTugas);

// 1. Rute Spesifik (Wajib di atas /:id untuk menghindari konflik)
router.get("/saya", authMiddleware, getAllTugasSaya);
router.get("/publik", authMiddleware, getPublicTugas);

// 2. Rute Dinamis (Diletakkan di bawah rute spesifik)
// Rute ini sekarang aman karena /saya dan /publik sudah diproses.
router.get("/:id", authMiddleware, getTugasById); 
router.put("/:id", authMiddleware, updateTugas);
router.delete("/:id", authMiddleware, deleteTugas);

export default router;