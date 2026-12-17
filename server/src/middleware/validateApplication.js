import mongoose from 'mongoose';
import { APPLICATION_STATUSES } from '../models/Application.js';

const isValidHttpUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

const isValidDateValue = (value) => {
  if (!value) return false;
  const parsed = new Date(value);
  return !Number.isNaN(parsed.getTime());
};

/**
 * Validates that route :id parameter is a valid MongoDB ObjectId before querying DB.
 */
export const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid application ID format',
    });
  }
  next();
};

/**
 * Validates job application payload for create (POST) and update (PUT) requests.
 */
export const validateApplication = (req, res, next) => {
  const isCreate = req.method === 'POST';
  const {
    companyName,
    jobTitle,
    status,
    appliedDate,
    interviewDate,
    jobUrl,
  } = req.body;

  const errors = [];

  if (isCreate || companyName !== undefined) {
    if (typeof companyName !== 'string' || companyName.trim().length === 0) {
      errors.push('Company name is required');
    }
  }

  if (isCreate || jobTitle !== undefined) {
    if (typeof jobTitle !== 'string' || jobTitle.trim().length === 0) {
      errors.push('Job title is required');
    }
  }

  if (isCreate || status !== undefined) {
    if (!APPLICATION_STATUSES.includes(status)) {
      errors.push(
        `Status is required and must be one of: ${APPLICATION_STATUSES.join(', ')}`
      );
    }
  }

  if (isCreate || appliedDate !== undefined) {
    if (!isValidDateValue(appliedDate)) {
      errors.push('A valid applied date is required');
    }
  }

  // Optional fields: validate format only when a non-empty value is provided
  if (interviewDate !== undefined && interviewDate !== null && interviewDate !== '') {
    if (!isValidDateValue(interviewDate)) {
      errors.push('Interview date must be a valid date');
    }
  }

  if (jobUrl !== undefined && jobUrl !== null && String(jobUrl).trim() !== '') {
    if (!isValidHttpUrl(String(jobUrl).trim())) {
      errors.push('Job URL must be a valid http:// or https:// URL');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors[0],
      errors,
    });
  }

  next();
};
