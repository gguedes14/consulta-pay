import { Router } from 'express';
import { LoginController } from '../../controller/loginController';

const loginRouter = Router();

loginRouter.post('/', LoginController.login);

export { loginRouter };
