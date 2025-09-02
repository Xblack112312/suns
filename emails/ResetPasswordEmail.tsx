import {
  Html,
  Head,
  Body,
  Container,
  Heading,
  Text,
  Button,
  Section,
} from "@react-email/components";
import * as React from "react";

interface ResetPasswordEmailProps {
  username?: string;
  resetUrl: string;
}

export default function ResetPasswordEmail({
  username = "there",
  resetUrl,
}: ResetPasswordEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>Reset your password</Heading>
          <Text style={paragraph}>
            Hello {username}, you requested to reset your password.
          </Text>
          <Text style={paragraph}>
            Click the button below to set a new password. This link will expire
            in 15 minutes.
          </Text>

          <Section style={{ textAlign: "center", margin: "24px 0" }}>
            <Button href={resetUrl} style={button}>
              Reset Password
            </Button>
          </Section>

          <Text style={paragraph}>
            If you didn’t request this, you can safely ignore this email.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#ffffff",
  fontFamily: "Arial, sans-serif",
};

const container = {
  maxWidth: "480px",
  margin: "40px auto",
  padding: "20px",
  border: "1px solid #e5e5e5",
  borderRadius: "12px",
};

const heading = {
  fontSize: "22px",
  fontWeight: "bold",
  textAlign: "center" as const,
  marginBottom: "20px",
  color: "#000000",
};

const paragraph = {
  fontSize: "14px",
  lineHeight: "22px",
  color: "#333333",
  marginBottom: "16px",
};

const button = {
  backgroundColor: "#000000",
  color: "#ffffff",
  padding: "12px",
  width: "100%",
  cursor: "pointer",
  borderRadius: "8px",
  textDecoration: "none",
  fontWeight: "med",
};
