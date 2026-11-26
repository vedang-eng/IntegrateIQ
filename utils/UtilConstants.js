/**
 * @file        UtilConstant.js
 * @description Contains application-wide constants used across the project.
 *
 * @project     IntegrateIQ
 * @author      Vedang Surnis
 * @created     03-Nov-2026
 * @lastModified 03-Nov-2026
 * @lastModified 13-Nov-2026
 *
 * @version     1.0
 */

const INTEGRATEIQ_FIRST_NAME_REQUIRED = "First name is required";
const INTEGRATEIQ_MIDDLE_NAME_REQUIRED = "Middle name is required";
const INTEGRATEIQ_LAST_NAME_REQUIRED = "Last name is required";
const INTEGRATEIQ_NAME_MIN_LENGTH_TEXT = "Length of the name must be minimum of length 3";
const INTEGRATEIQ_NAME_MAX_LENGTH_TEXT = "The length of the name is can not be grater than 20";
const INTEGRATEIQ_NAME_MIN_LENGTH = 3;
const INTEGRATEIQ_NAME_MAX_LENGTH = 30;

// Email
const INTEGRATEIQ_EMAIL_REQUIRED = "Email is required."
const INTEGRATEIQ_EMAIL_MAX_LENGTH = 254
const INTEGRATEIQ_EMAIL_MAX_LENGTH_TEXT = "The length of the email is can not be grater than 254"
const INTEGRATEIQ_EMAIL_INVALID = "Please enter a valid email address."

// Password
const INTEGRATEIQ_PASSWORD_REQUIRED = "Password is required."
const INTEGRATEIQ_PASSWORD_MIN_LENGTH = 8
const INTEGRATEIQ_PASSWORD_MIN_LENGTH_TEXT = "Length of the name must be minimum of length 8"
const INTEGRATEIQ_PASSWORD_MAX_LENGTH = 128
const INTEGRATEIQ_PASSWORD_MAX_LENGTH_TEXT = "Length of the name must be maximum of length 128"
const INTEGRATEIQ_PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/
const INTEGRATEIQ_PASSWORD_INVALID = "Password must contain uppercase, lowercase, numeric and special characters."

// Phone Number (India)
const INTEGRATEIQ_PHONE_NUMBER_REQUIRED = "Phone number is required."
const INTEGRATEIQ_PHONE_NUMBER_REGEX = /^[6-9]\d{9}$/
const INTEGRATEIQ_PHONE_NUMBER_INVALID = "Please enter a valid 10-digit Indian mobile number."

//ERROR MESSAGES
const INVALID_CONFIRM_PASSWORD_MESSAGE = "Password and confirm password do not match";
const USER_ALREADY_EXISTS_MESSAGE = "A user with this email address already exists";
const USER_ALREADY_EXISTS_MESSAGE_PHONE_NUMBER = "A user with this phone number already exists";

//SUCCESS MESSAGES
const USER_REGISTERED_SUCCESSFULLY = "User registered successfully"

//Auth messages
const USER_AUTH_TOKEN_REQUIRED = "Authorization token is required";
const USER_UNAUTHTICATED = "Invalid or expired authentication token"

//login erros 
const USER_NOT_EXIST = "User not found. Please check your email address";
const USER_ENTER_WRONG_PASSWORD = "Incorrect password. Please try again.";
const USER_LOGIN_SUCCESSFULL = "Login successfull"

//Reset Email
const RESET_EMIAL_SENT_IF_EMAIL_EXSIST = "If an account exists with this email, a password reset link has been sent."
const EMAIL_SEND_SUCCESSFULLY = "If an account exists with this email, a password reset link has been sent."
const INTEGRATEIQ_TOKEN_REQUIRED = 'Reset password token is required';
const INTEGRATEIQ_TOKEN_MIN_LENGTH = 'Token should be at leat length of one'
const INTEGRATEIQ_PASSWORD_NOT_MATCH = 'New password and confirmation password do not match';
const INTEGRATEIQ_INVALID_TOKEN_PASSWORD_RESET = 'Invalid or expired password reset token.'
const INTEGRATEIQ_PASSWORD_RESET_SUCCESSFULLY = 'Password has been reset successfully.'

module.exports = { INTEGRATEIQ_FIRST_NAME_REQUIRED, INTEGRATEIQ_MIDDLE_NAME_REQUIRED, INTEGRATEIQ_NAME_MIN_LENGTH, INTEGRATEIQ_NAME_MAX_LENGTH, INTEGRATEIQ_EMAIL_REQUIRED, INTEGRATEIQ_EMAIL_MAX_LENGTH, INTEGRATEIQ_EMAIL_INVALID, INTEGRATEIQ_PASSWORD_REQUIRED, INTEGRATEIQ_PASSWORD_MIN_LENGTH, INTEGRATEIQ_PASSWORD_MAX_LENGTH, INTEGRATEIQ_PASSWORD_REGEX, INTEGRATEIQ_PASSWORD_INVALID, INTEGRATEIQ_PHONE_NUMBER_REQUIRED, INTEGRATEIQ_PHONE_NUMBER_REGEX, INTEGRATEIQ_PHONE_NUMBER_INVALID, INTEGRATEIQ_PASSWORD_MIN_LENGTH_TEXT, INTEGRATEIQ_PASSWORD_MAX_LENGTH_TEXT, INTEGRATEIQ_EMAIL_MAX_LENGTH_TEXT, INVALID_CONFIRM_PASSWORD_MESSAGE, USER_ALREADY_EXISTS_MESSAGE, USER_ALREADY_EXISTS_MESSAGE_PHONE_NUMBER, INTEGRATEIQ_LAST_NAME_REQUIRED, USER_REGISTERED_SUCCESSFULLY, USER_AUTH_TOKEN_REQUIRED, USER_UNAUTHTICATED, USER_NOT_EXIST, USER_ENTER_WRONG_PASSWORD, USER_LOGIN_SUCCESSFULL, RESET_EMIAL_SENT_IF_EMAIL_EXSIST, EMAIL_SEND_SUCCESSFULLY, INTEGRATEIQ_TOKEN_REQUIRED, INTEGRATEIQ_TOKEN_MIN_LENGTH, INTEGRATEIQ_PASSWORD_NOT_MATCH, INTEGRATEIQ_INVALID_TOKEN_PASSWORD_RESET,INTEGRATEIQ_PASSWORD_RESET_SUCCESSFULLY };