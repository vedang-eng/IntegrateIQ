/**
 * @file        ApiResponse.js
 * @description Standardized API success response utility.
 *
 * @project     IntegrateIQ
 * @author      Vedang Surnis
 * @version     1.0
 */

class ApiResponse {
    constructor(statuscode, message, data = undefined, jwt = undefined) {
        this.success = true
        this.statuscode = statuscode;
        this.message = message;
        if (data !== undefined) {
            this.data = data;
        }

        if (jwt !== undefined) {
            this.jwt = jwt;
        }
    }
}
module.exports = ApiResponse