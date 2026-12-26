import {Router} from 'express';
import shortURLController from '../controller/shortURL.controller.js';
import authMiddleware from "../middleware/auth.middleware.js"

const shortURLRouter = Router();

//localhost:5000/api/shorten
shortURLRouter.post('/shorten', authMiddleware, shortURLController.shortenURL);

//localhost:5000/api/:id
shortURLRouter.get('/:id', shortURLController.redirectToOriginalURL);

export default shortURLRouter;