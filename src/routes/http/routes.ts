import { Router } from 'express';
import { RegisterController } from '../../controller/registerController';

const router = Router();

router.use('/register', RegisterController.createRegister);

export { router }
