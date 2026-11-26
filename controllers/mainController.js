const ApiError = require('../utils/ApiError');
const UtilConstant = require('../utils/UtilConstants');
const { hashPassword, verifyPassword } = require('../middlewares/Passowrd');
const prisma = require('../utils/PrismaClient');
const ApiResponse = require('../utils/ApiResponse');
const { includes, date, gt } = require('zod');
const { generateToken } = require('../utils/JtwToken');
const { generatePasswordRestToken, hashToken } = require('../utils/PasswordResetToken');
const sendPasswordResetEmail = require('../utils/EmailService');

const tempController = async (req, res, next) => {
    try {
        const { email, id } = req.user;
        const userFound = await prisma.user.findUnique({
            where: {
                id,
                email
            },
            select: {
                id: true,
                firstname: true,
                lastname: true,
                email: true,
                phonenumber: true,
                createdAt: true
            }
        })
        if (!userFound) {
            throw new ApiError(401, "Not possible error JTW to valid but user is not there");
        }
        res.status(200).send({
            message: "This is the from router and you know router very well",
            user: userFound
        })
    } catch (error) {
        next(error);
    }

}

const userRegistration = async (req, res, next) => {
    try {
        let { firstname, lastname, email, password, cnfpassword, phonenumber } = req.body;
        //need to check that the user alredy exist or not 
        const userExist = await prisma.user.findFirst({
            where: {
                OR: [
                    { email },
                    ...(phonenumber ? [{ phonenumber }] : [])
                ]
            },
            select: {
                email: true,
                phonenumber: true
            }
        })

        if (userExist) {
            if (userExist.email === email) {
                throw new ApiError(400, UtilConstant.USER_ALREADY_EXISTS_MESSAGE);
            }

            if (userExist.phonenumber === phonenumber) {
                throw new ApiError(400, UtilConstant.USER_ALREADY_EXISTS_MESSAGE_PHONE_NUMBER);
            }

        }

        if (password != cnfpassword) {
            throw new ApiError(400, UtilConstant.INVALID_CONFIRM_PASSWORD_MESSAGE);
        }

        phonenumber = phonenumber ?? null;

        const hashedPassword = await hashPassword(password);

        // creating the new user with the given details

        const newUser = await prisma.user.create({
            data: {
                firstname,
                lastname,
                email,
                password: hashedPassword,
                phonenumber
            },
            select: {
                id: true,
                firstname: true,
                lastname: true,
                email: true,
                phonenumber: true,
                createdAt: true
            }

        })

        //Generating token 
        const token = generateToken({
            id: newUser.id,
            email: newUser.email
        });



        return res.status(201).send(new ApiResponse(201, UtilConstant.USER_REGISTERED_SUCCESSFULLY, newUser, token));

    } catch (err) {
        next(err);
    }

}

const userLogin = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        // finding the user first with unique email
        const exsitingUser = await prisma.user.findUnique({
            where: {
                email
            },
            select: {
                id: true,
                firstname: true,
                lastname: true,
                password: true,
                email: true,
                phonenumber: true,
                failedLoginAttempts: true,
                lockUntil: true
            }
        });

        if (!exsitingUser) {
            throw new ApiError(404, UtilConstant.USER_NOT_EXIST);
        }


        //Cheking that still 30 sec are remianing before user login into again or need throw error 
        // current time and date 
        //after the 5th attampt and 30 sec lock is done you get one chance to login again and in that also failed you will hit into the first if inside the !isCorrectPassowrd condition

        let now = new Date();
        if (exsitingUser.lockUntil && exsitingUser.lockUntil > now) {
            // finding what is time is remaining
            const remainingTime = Math.ceil(exsitingUser.lockUntil.getTime() - now.getTime()) / 1000;

            res.set("Retry-After", String(remainingTime));

            throw new ApiError(400, `Too many failed login attempts. Try again in ${remainingTime} seconds.`);

        }
        //checking passowrd is correct or not 

        const isCorrectPassowrd = await verifyPassword(exsitingUser.password, password);

        //now if password is incorrect then reduceing failedLoginAttempts by 1

        if (!isCorrectPassowrd) {
            const currentAttempts = exsitingUser.failedLoginAttempts;

            if (currentAttempts >= 5) {
                // User has already used all 5 attempts.
                // The single retry after waiting has failed.
                //when attampts is alredy 5 then user used the single chance of login again and if fails get the lock for 30 sec 
                await prisma.user.update({
                    where: {
                        id: exsitingUser.id
                    },
                    data: {
                        //adding 30 sec to the time of the date
                        lockUntil: new Date(Date.now() + 30 * 1000)
                    }
                })

                throw new ApiError(
                    401,
                    "Incorrect password. You have used your additional attempt. Try again in 30 seconds."
                );

            } else {
                const nextAttempts = currentAttempts + 1;

                await prisma.user.update({
                    where: {
                        id: exsitingUser.id
                    },
                    data: {
                        failedLoginAttempts: nextAttempts,
                        ...nextAttempts >= 5 && {
                            lockUntil: new Date(Date.now() + 30 * 1000)
                        }
                    }
                })
                throw new ApiError(401, UtilConstant.USER_ENTER_WRONG_PASSWORD);
            }

        }

        //passowrd is correct set failedLoginAttempts to 0 give user 5 chances 
        await prisma.user.update({
            where: {
                id: exsitingUser.id
            },
            data: {
                failedLoginAttempts: 0,
                lockUntil: null
            }
        })

        //JTW token generation
        const token = generateToken({
            id: exsitingUser.id,
            email: exsitingUser.email
        });

        const { password: _, failedLoginAttempts, lockUntil, ...userData } =
            exsitingUser;

        return res.status(200).send(
            new ApiResponse(200, UtilConstant.USER_LOGIN_SUCCESSFULL, userData, token)
        );

    } catch (error) {
        next(error);
    }
}

const forgotPassowrdController = async (req, res, next) => {
    try {
        const { email } = req.body;

        const existingUser = await prisma.user.findUnique({
            where: {
                email
            },
            select: {
                id: true,
                email: true,
                firstname: true
            }
        })

        if (!existingUser) {
            throw new ApiError(200, UtilConstant.RESET_EMIAL_SENT_IF_EMAIL_EXSIST);
        }

        // generate reset token 
        const emailResetToken = generatePasswordRestToken();

        console.log("--------Token without hashed----------", emailResetToken)

        //Before storeing the token hash and store while updating password we can search with token and hash and find the record with unique hash
        const hashedToken = hashToken(emailResetToken);

        console.log("--------Token with hashed----------", emailResetToken)

        //link will consider expried in 15 min
        const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

        //deleting any other token assinged to user if any
        await prisma.passwordResetToken.deleteMany({
            where: {
                userId: existingUser.id
            }
        })

        // store hashed token which newly added 
        await prisma.passwordResetToken.create({
            data: {
                tokenHash: hashedToken,
                userId: existingUser.id,
                expiresAt
            }
        })

        //create url and provid token to the nodemailer to send the email 

        const frontendUrl = `${process.env.FRONTEND_URL}/reset-password?token=${emailResetToken}`

        console.log("--------Frontend URL----------", frontendUrl)

        //use the util method to send the email 
        await sendPasswordResetEmail(existingUser.email, frontendUrl, existingUser.firstname);

        return res.status(200).send(new ApiResponse(200, UtilConstant.EMAIL_SEND_SUCCESSFULLY));

    } catch (error) {
        next(error);

    }
}

const resetPasswordController = async (req, res, next) => {
    try {
        //tokne provided here is just random 32 byte number in hex we need to hash it and then need to check in table PasswordResetToken
        const { token, newpassword, newcnfpassword } = req.body;

        //checking new password and confirm new passowrd are equal 
        if (newpassword != newcnfpassword) {
            throw new ApiError(400, UtilConstant.INVALID_CONFIRM_PASSWORD_MESSAGE);
        }

        //hash token which string hexa so that we can find it in the table for record
        const hashedToken = hashToken(token);

        //fining the user with the hash 
        const exstingUser = await prisma.passwordResetToken.findUnique({
            where: {
                tokenHash: hashedToken
            },
            select: {
                id: true,
                userId: true,
                expiresAt: true

            }
        })

        if (!exstingUser) {
            throw new ApiError(400, UtilConstant.INTEGRATEIQ_INVALID_TOKEN_PASSWORD_RESET);
        }
        //checking that toke is expired if yes throwing error
        if (exstingUser.expiresAt <= new Date()) {
            // as this token is expried we are going to delete this token and relaetd to all this user token as recently created is expired so ofcourse other are also not valid
            await prisma.passwordResetToken.deleteMany({
                where: {
                    userId: exstingUser.userId
                }
            })
            throw new ApiError(400, UtilConstant.INTEGRATEIQ_INVALID_TOKEN_PASSWORD_RESET);
        }

        //Need to check that new passowrd is not same as old one 
        const exstingUserDetilsForOldPassword = await prisma.user.findUnique({
            where: {
                id: exstingUser.userId
            },
            select: {
                password: true
            }
        })

        const isSamePassword = await verifyPassword(
            exstingUserDetilsForOldPassword.password,
            newpassword
        );

        if (isSamePassword) {
            throw new ApiError(400, 'You can not enter newpassword same as old one')
        }

        //hasing new password to store into the database
        const newhashedPassword = await hashPassword(newpassword);

        await prisma.$transaction(async (tx) => {
            //consume valid token 
            const consumedToken = await tx.passwordResetToken.deleteMany({
                where: {
                    tokenHash: hashedToken,
                    expiresAt: {
                        gt: new Date()
                    }
                }

            })

            // If token was already consumed or expired
            if (consumedToken.count != 1) {
                throw new ApiError(400, UtilConstant.INTEGRATEIQ_INVALID_TOKEN_PASSWORD_RESET);
            }

            //update the user with new password
            await tx.user.update({
                where: {
                    id: exstingUser.userId
                },
                data: {
                    password: newhashedPassword,
                    failedLoginAttempts: 0,
                    lockUntil: null
                }
            })

            //delete all the token related to user 
            await tx.passwordResetToken.deleteMany({
                where: {
                    userId: exstingUser.userId
                }
            })

        })

        return res.status(200).send(new ApiResponse(200, UtilConstant.INTEGRATEIQ_PASSWORD_RESET_SUCCESSFULLY))

    } catch (error) {
        next(error)
    }
}


module.exports = { tempController, userRegistration, userLogin, forgotPassowrdController, resetPasswordController }