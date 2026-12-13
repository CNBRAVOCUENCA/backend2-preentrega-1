import { Router } from 'express';
import { getSessionsStatus } from '../controllers/sessions.controller.js';

const router = Router();

// Estructura inicial: la lógica de registro, login y sesión se suma en las próximas entregas.
router.get('/', getSessionsStatus);

export default router;
