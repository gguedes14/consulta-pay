import { Router } from 'express';
import { RegisterController } from '../../controller/registerController';

const registerRouter = Router();

registerRouter.post('/create', RegisterController.createRegister);

export { registerRouter };
