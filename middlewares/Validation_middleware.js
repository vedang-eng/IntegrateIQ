// For data encrption and decrpation use argon2  which is more reliable than the bcrpt
/**
 * @file        Validation_middleware.js
 * @description Defines reusable validation middleware for validating
 *              incoming request payloads against Zod schemas.
 *              Ensures data integrity by validating request data,
 *              handling validation errors, and forwarding valid
 *              requests to the next middleware or controller.
 *
 * @project     IntegrateIQ
 * @author      Vedang Surnis
 * @created     13-Nov-2026
 * @lastModified 13-Nov-2026
 *
 * @version     1.0
 */
const ErrorHandler = require('../utils/ErrorHandler');

const validate = (schema) => async (req, res, next) => {
    try {
        //validate the zod sechma and the request body
        const paserseBody = await schema.parseAsync(req.body);
        req.body= paserseBody;
        next();
    } catch (error) {
        next(error);
    }
}

module.exports = validate;

