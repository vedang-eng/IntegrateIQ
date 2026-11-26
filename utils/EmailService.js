const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
})

//verify that SMTP server is ready or not
transporter.verify((error, success) => {
    if (error) {
        console.log('SMTP connection failed:', error);
    } else {
        console.log('SMTP server is ready to send emails');
    }
});

const sendPasswordResetEmail = async (email, frontEndUrl, name) => {
    await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: email,
        subject: 'Reset Your IntegrateIQ Password',
        html: `
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Password Reset - IntegrateIQ</title>
    </head>

    <body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: Arial, Helvetica, sans-serif">
        <table
            width="100%"
            cellpadding="0"
            cellspacing="0"
            border="0"
            style="background-color: #f1f5f9; padding: 40px 15px"
        >
            <tr>
                <td align="center">
                    <table
                        width="100%"
                        cellpadding="0"
                        cellspacing="0"
                        border="0"
                        style="max-width: 600px; background-color: #ffffff; border-radius: 10px; overflow: hidden"
                    >
                        <!-- Header -->
                        <tr>
                            <td align="center" style="background-color: #142d4e; padding: 30px 20px">
                                <h1
                                    style="
                                        margin: 0;
                                        color: #ffffff;
                                        font-size: 27px;
                                        font-weight: 700;
                                        letter-spacing: 0.5px;
                                    "
                                >
                                    IntegrateIQ
                                </h1>

                                <p style="margin: 8px 0 0; color: #cbd5e1; font-size: 11px; letter-spacing: 1.5px">
                                    INTEGRATION INTELLIGENCE PLATFORM
                                </p>
                            </td>
                        </tr>

                        <!-- Email Content -->
                        <tr>
                            <td style="padding: 40px 35px">
                                <h2 style="margin: 0 0 20px; color: #172b4d; font-size: 25px; font-weight: 700">
                                    Reset Your Password
                                </h2>

                                <p style="color: #475569; font-size: 15px; line-height: 1.7; margin: 0 0 15px">
                                    Hello, <strong style="color: #172b4d"> ${name}</strong>

                                </p>

                                <p style="color: #475569; font-size: 15px; line-height: 1.7; margin: 0 0 20px">
                                    We received a request to reset the password associated with your IntegrateIQ
                                    account. Click the button below to securely create a new password.
                                </p>

                                <!-- CTA Button -->
                                <table cellpadding="0" cellspacing="0" border="0" style="margin: 30px auto">
                                    <tr>
                                        <td align="center" bgcolor="#2563eb" style="border-radius: 6px">
                                            <a
                                                href="${frontEndUrl}"
                                                target="_blank"
                                                style="
                                                    display: inline-block;
                                                    padding: 15px 35px;
                                                    color: #ffffff;
                                                    font-size: 15px;
                                                    font-weight: 600;
                                                    text-decoration: none;
                                                    border-radius: 6px;
                                                "
                                            >
                                                Reset Password
                                            </a>
                                        </td>
                                    </tr>
                                </table>

                                <p style="color: #64748b; font-size: 13px; line-height: 1.6; margin: 20px 0">
                                    For security reasons, this password reset link will expire in
                                    <strong style="color: #172b4d"> 15 minutes. </strong>
                                </p>

                                <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 25px 0" />

                                <h3 style="color: #172b4d; font-size: 14px; margin: 0 0 10px">
                                    Didn't request a password reset?
                                </h3>

                                <p style="color: #64748b; font-size: 13px; line-height: 1.7; margin: 0">
                                    If you did not make this request, you can safely ignore this email. Your account
                                    password will remain unchanged.
                                </p>
                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td
                                align="center"
                                style="background-color: #f8fafc; padding: 25px 20px; border-top: 1px solid #e2e8f0"
                            >
                                <p style="color: #64748b; font-size: 12px; margin: 0 0 8px">
                                    © 2026 IntegrateIQ. All rights reserved.
                                </p>

                                <p style="color: #94a3b8; font-size: 11px; margin: 0">
                                    This is an automated security notification. Please do not reply to this email.
                                </p>
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
</html>
`
    })
}

module.exports = sendPasswordResetEmail

