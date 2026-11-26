/**
 * @file        UserLogin.validation.js
 * @description Defines validation rules and middleware for user login
 *              request payloads to ensure valid and secure input.
 *
 * @project     IntegrateIQ
 * @author      Vedang Surnis
 * @created     03-Nov-2026
 * @lastModified 03-Nov-2026
 * @lastModified 13-Nov-2026
 *
 * @version     2.0
 */
const { z } = require("zod");
const UtilConstant = require("../utils/UtilConstants")

const userRegistrationBody = z.object({
    firstname: z.string({
        error: UtilConstant.INTEGRATEIQ_FIRST_NAME_REQUIRED
    }).trim().min(UtilConstant.INTEGRATEIQ_NAME_MIN_LENGTH, UtilConstant.INTEGRATEIQ_NAME_MIN_LENGTH_TEXT).max(UtilConstant.INTEGRATEIQ_NAME_MAX_LENGTH, UtilConstant.INTEGRATEIQ_NAME_MAX_LENGTH_TEXT),

    lastname: z.string({ error: UtilConstant.INTEGRATEIQ_LAST_NAME_REQUIRED }).trim().min(UtilConstant.INTEGRATEIQ_NAME_MIN_LENGTH, UtilConstant.INTEGRATEIQ_NAME_MIN_LENGTH_TEXT).max(UtilConstant.INTEGRATEIQ_NAME_MAX_LENGTH, UtilConstant.INTEGRATEIQ_NAME_MAX_LENGTH_TEXT),

    email: z.string({
        error: UtilConstant.INTEGRATEIQ_EMAIL_REQUIRED
    }).trim().min(1, UtilConstant.INTEGRATEIQ_EMAIL_REQUIRED).max(UtilConstant.INTEGRATEIQ_EMAIL_MAX_LENGTH, UtilConstant.INTEGRATEIQ_EMAIL_MAX_LENGTH_TEXT).email(UtilConstant.INTEGRATEIQ_EMAIL_INVALID),

    password: z.string({
        error: UtilConstant.INTEGRATEIQ_PASSWORD_REQUIRED
    }).min(UtilConstant.INTEGRATEIQ_PASSWORD_MIN_LENGTH, UtilConstant.INTEGRATEIQ_PASSWORD_MIN_LENGTH_TEXT).max(UtilConstant.INTEGRATEIQ_PASSWORD_MAX_LENGTH, UtilConstant.INTEGRATEIQ_PASSWORD_MAX_LENGTH_TEXT).regex(UtilConstant.INTEGRATEIQ_PASSWORD_REGEX, UtilConstant.INTEGRATEIQ_PASSWORD_INVALID),

    cnfpassword: z.string({
        error: UtilConstant.INTEGRATEIQ_PASSWORD_REQUIRED
    }).min(UtilConstant.INTEGRATEIQ_PASSWORD_MIN_LENGTH, UtilConstant.INTEGRATEIQ_PASSWORD_MIN_LENGTH).max(UtilConstant.INTEGRATEIQ_PASSWORD_MAX_LENGTH, UtilConstant.INTEGRATEIQ_PASSWORD_MAX_LENGTH).regex(UtilConstant.INTEGRATEIQ_PASSWORD_REGEX, UtilConstant.INTEGRATEIQ_PASSWORD_INVALID),

    phonenumber: z.string().trim().regex(UtilConstant.INTEGRATEIQ_PHONE_NUMBER_REGEX, UtilConstant.INTEGRATEIQ_PHONE_NUMBER_INVALID).optional().or(z.literal("")),
})

const userLoginBody = z.object({
    email: z.string({
        error: UtilConstant.INTEGRATEIQ_EMAIL_REQUIRED
    }).trim().min(1, UtilConstant.INTEGRATEIQ_EMAIL_REQUIRED).max(UtilConstant.INTEGRATEIQ_EMAIL_MAX_LENGTH, UtilConstant.INTEGRATEIQ_EMAIL_MAX_LENGTH_TEXT).email(UtilConstant.INTEGRATEIQ_EMAIL_INVALID),

    password: z.string({
        error: UtilConstant.INTEGRATEIQ_PASSWORD_REQUIRED
    }).min(UtilConstant.INTEGRATEIQ_PASSWORD_MIN_LENGTH, UtilConstant.INTEGRATEIQ_PASSWORD_MIN_LENGTH_TEXT).max(UtilConstant.INTEGRATEIQ_PASSWORD_MAX_LENGTH, UtilConstant.INTEGRATEIQ_PASSWORD_MAX_LENGTH_TEXT).regex(UtilConstant.INTEGRATEIQ_PASSWORD_REGEX, UtilConstant.INTEGRATEIQ_PASSWORD_INVALID),
})

const forgotPassword = z.object({
    email: z.string({ error: UtilConstant.INTEGRATEIQ_EMAIL_REQUIRED }).trim().min(1, UtilConstant.INTEGRATEIQ_EMAIL_REQUIRED).max(UtilConstant.INTEGRATEIQ_EMAIL_MAX_LENGTH, UtilConstant.INTEGRATEIQ_EMAIL_MAX_LENGTH_TEXT).email(UtilConstant.INTEGRATEIQ_EMAIL_INVALID)
})

const resetPassword = z.object({
    token: z.string({
        error: UtilConstant.INTEGRATEIQ_TOKEN_REQUIRED
    }).trim().min(1, UtilConstant.INTEGRATEIQ_TOKEN_MIN_LENGTH),

    newpassword: z.string({
        error: UtilConstant.INTEGRATEIQ_PASSWORD_REQUIRED
    }).min(UtilConstant.INTEGRATEIQ_PASSWORD_MIN_LENGTH, UtilConstant.INTEGRATEIQ_PASSWORD_MIN_LENGTH_TEXT).max(UtilConstant.INTEGRATEIQ_PASSWORD_MAX_LENGTH, UtilConstant.INTEGRATEIQ_PASSWORD_MAX_LENGTH_TEXT).regex(UtilConstant.INTEGRATEIQ_PASSWORD_REGEX, UtilConstant.INTEGRATEIQ_PASSWORD_INVALID),

    newcnfpassword: z.string({
        error: UtilConstant.INTEGRATEIQ_PASSWORD_REQUIRED
    }).min(UtilConstant.INTEGRATEIQ_PASSWORD_MIN_LENGTH, UtilConstant.INTEGRATEIQ_PASSWORD_MIN_LENGTH).max(UtilConstant.INTEGRATEIQ_PASSWORD_MAX_LENGTH, UtilConstant.INTEGRATEIQ_PASSWORD_MAX_LENGTH).regex(UtilConstant.INTEGRATEIQ_PASSWORD_REGEX, UtilConstant.INTEGRATEIQ_PASSWORD_INVALID),
})


module.exports = { userRegistrationBody, userLoginBody, forgotPassword, resetPassword }