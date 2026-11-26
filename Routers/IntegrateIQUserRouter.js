/**
 * @file        IntegrateIQUserRouter.js
 * @description Defines API routes related to user operations, including
 *              user registration, authentication, login, and profile management.
 *
 * @project     IntegrateIQ
 * @author      Vedang Surnis
 * @created     03-Nov-2026
 * @lastModified 03-Nov-2026
 *
 * @version     1.0
 */
const express = require('express');
const Router = express.Router();
const { tempController, userRegistration, userLogin, forgotPassowrdController,resetPasswordController } = require('../controllers/mainController');
const validate = require('../middlewares/Validation_middleware');
const { userRegistrationBody, userLoginBody, forgotPassword, resetPassword } = require('../validator/UserLoginValidator');
const authUser = require('../utils/AuthUser');

Router.get('/first', authUser, tempController);

//User login and registration
Router.post('/registration', validate(userRegistrationBody), userRegistration);
Router.post('/login', validate(userLoginBody), userLogin);

//forgot passowrd 
Router.post('/forgot-password', validate(forgotPassword), forgotPassowrdController)
Router.post('/reset-password', validate(resetPassword), resetPasswordController)

module.exports = Router
