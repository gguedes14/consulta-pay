import { Router } from 'express';
import { RegisterController } from '../../controller/registerController';
import { LoginController } from '../../controller/loginController';

const router = Router();

router.use('/register', RegisterController.createRegister);

router.use('/login', LoginController.login);

export { router }
