import { Resend } from 'resend';
import fs from 'fs/promises';
import path from 'path';
import { emailConfig, frontendUrl } from '../config/email';
import { EmailOptions } from '../types';
import { logger } from '../utils/logger';
import { ApiError } from '../utils/ApiError';

class EmailService {
  private resend: Resend | null = null;

  private getResendClient(): Resend {
    if (!this.resend) {
      const apiKey = emailConfig.apiKey;

      if (!apiKey || apiKey.trim() === '') {
        logger.error('Resend API key is missing or empty', {
          hasKey: !!apiKey,
          keyLength: apiKey?.length || 0,
          envVarName: 'RESEND_API_KEY',
        });
        throw ApiError.internal(
          'Resend API key is not configured. Please set RESEND_API_KEY in your .env file'
        );
      }

      logger.info('Initializing Resend client', {
        keyPrefix: apiKey.substring(0, 5) + '...',
      });

      this.resend = new Resend(apiKey);
    }
    return this.resend;
  }

  private async loadTemplate(templateName: string): Promise<string> {
    try {
      const templatePath = path.join(__dirname, '../emails/templates', `${templateName}.html`);
      return await fs.readFile(templatePath, 'utf-8');
    } catch (error) {
      logger.error(`Failed to load email template: ${templateName}`, error);
      throw ApiError.internal('Failed to load email template');
    }
  }

  private replaceVariables(template: string, variables: Record<string, string>): string {
    let result = template;
    Object.entries(variables).forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      result = result.replace(regex, value);
    });
    return result;
  }

  async sendEmail(options: EmailOptions): Promise<void> {
    try {
      const resend = this.getResendClient();

      const { data, error } = await resend.emails.send({
        from: `${emailConfig.from.name} <${emailConfig.from.email}>`,
        to: options.to,
        subject: options.subject,
        html: options.html,
      });

      if (error) {
        logger.error('Failed to send email via Resend', error);
        throw ApiError.internal(`Failed to send email: ${error.message}`);
      }

      logger.info(`Email sent successfully to ${options.to}`, { emailId: data?.id });
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      logger.error('Failed to send email', error);
      throw ApiError.internal('Failed to send email');
    }
  }

  async sendVerificationEmail(
    email: string,
    firstName: string,
    verificationToken: string
  ): Promise<void> {
    const verificationLink = `${frontendUrl}/verify-email?token=${verificationToken}`;
    const template = await this.loadTemplate('verification');

    const html = this.replaceVariables(template, {
      firstName,
      verificationLink,
      expiryTime: '15 minutes',
    });

    await this.sendEmail({
      to: email,
      subject: 'Verify Your Email Address',
      html,
    });
  }

  async sendWelcomeEmail(email: string, firstName: string): Promise<void> {
    const dashboardLink = `${frontendUrl}/dashboard`;
    const template = await this.loadTemplate('welcome');

    const html = this.replaceVariables(template, {
      firstName,
      dashboardLink,
    });

    await this.sendEmail({
      to: email,
      subject: 'Welcome to Boarding House Management!',
      html,
    });
  }

  async verifyConnection(): Promise<boolean> {
    try {
      // Resend doesn't have a verify method, so we check if API key is configured
      if (!emailConfig.apiKey) {
        logger.error('Resend API key is not configured');
        return false;
      }
      logger.info('Email service is ready (Resend API configured)');
      return true;
    } catch (error) {
      logger.error('Email service connection failed', error);
      return false;
    }
  }
}

export const emailService = new EmailService();
