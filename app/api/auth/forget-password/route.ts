import { NextResponse } from "next/server";
import crypto from "crypto";
import User from "@/models/User";
import ResetToken from "@/models/ResetToken";
import ConnectToDatabase from "@/lib/database";
import { Resend } from "resend";
import ResetPasswordEmail from "@/emails/ResetPasswordEmail";
import { render } from "@react-email/render";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email required" },
        { status: 400 }
      );
    }

    await ConnectToDatabase();
    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json({
        success: true,
        message: "If this email exists, a reset link has been sent.",
      });
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 1000 * 60 * 15);

    await ResetToken.create({ userId: user._id, token, expiresAt });

    const baseUrl =
      process.env.NEXTAUTH_URL ||
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000");

    const resetUrl = `${baseUrl}/reset-password?token=${token}`;

    await resend.emails.send({
      from: "Suns <suns@contactmohamed.online>", // must be verified in Resend
      to: email,
      subject: "Password Reset",
      react: ResetPasswordEmail({ resetUrl: resetUrl, username: user.name })
    });

    return NextResponse.json({
      success: true,
      message: "We've sent Email to You",
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, message: "Something went wrong." },
      { status: 500 }
    );
  }
}
