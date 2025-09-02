const configurations = {
    env: {
        Database_Url: process.env.DATABASE_URL!,
        resend_key: process.env.RESEND_KEY!,
        suth_secret: process.env.AUTH_SECRET,
        cloudinary: {
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
            api_key: process.env.CLOUDINARY_API_KEY!,
            api_secret: process.env.CLOUDINARY_API_SECRET!
        },
        verificationcode: process.env.VERIFICATION_CODE!,
    }
}

export default configurations