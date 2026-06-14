import express  from 'express';
import AuthenticationController from './controller.js';

import type  { Router } from 'express';
import { authenticationMiddleware, restrictToAuthenticatedUser } from '../middlewares/auth.middleware.js';

const authenticationController = new AuthenticationController()

export const authRouter:Router = express.Router()



authRouter.post("/sign-up" , authenticationController.handleSignUp.bind(authenticationController))

authRouter.post("/sign-in" , authenticationController.handleSignin.bind(authenticationController))


authRouter.get('/me' ,authenticationMiddleware() , restrictToAuthenticatedUser() , authenticationController.handleMe.bind(authenticationController))