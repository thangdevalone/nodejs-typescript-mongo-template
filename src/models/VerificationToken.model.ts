import mongoose, { Document, Schema } from 'mongoose';

export interface IVerificationToken extends Document {
  userId: mongoose.Types.ObjectId;
  token: string;
  type: 'email-verification' | 'password-reset';
  expiresAt: Date;
  createdAt: Date;
  isExpired(): boolean;
}

const verificationTokenSchema = new Schema<IVerificationToken>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    token: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    type: {
      type: String,
      enum: ['email-verification', 'password-reset'],
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      // Note: index is created by TTL index below (line 48)
    },
  },
  {
    timestamps: true,
  }
);

// Method to check if token is expired
verificationTokenSchema.methods.isExpired = function (): boolean {
  return this.expiresAt < new Date();
};

// Index for automatic deletion of expired tokens
verificationTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Compound index for efficient queries
verificationTokenSchema.index({ userId: 1, type: 1 });

export const VerificationToken = mongoose.model<IVerificationToken>(
  'VerificationToken',
  verificationTokenSchema
);
