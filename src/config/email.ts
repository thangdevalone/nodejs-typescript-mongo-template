export const emailConfig = {
  apiKey: process.env.RESEND_API_KEY || '',
  from: {
    email: process.env.EMAIL_FROM || 'noreply@boardinghouse.com',
    name: process.env.EMAIL_FROM_NAME || 'Boarding House Management',
  },
};

export const emailVerificationConfig = {
  expiry: process.env.EMAIL_VERIFICATION_EXPIRY || '15m',
  tokenLength: parseInt(process.env.EMAIL_VERIFICATION_TOKEN_LENGTH || '32', 10),
};

export const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
