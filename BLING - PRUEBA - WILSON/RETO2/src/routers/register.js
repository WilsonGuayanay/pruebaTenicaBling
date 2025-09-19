import { Router } from "express";

// import { registro } from "../controllers/register_controller";
import { registro } from "../controllers/register_controller.js"
import { validationRegister } from "../middlewares/validation.js"
const router = Router()

// ENDPOIN DE REGISTRO
router.post("/register", validationRegister, registro)

export default router