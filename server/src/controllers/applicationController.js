import Application, { APPLICATION_STATUSES } from '../models/Application.js';

const ALLOWED_FIELDS = [
  'companyName',
  'jobTitle',
  'status',
  'appliedDate',
  'interviewDate',
  'jobUrl',
  'location',
  'salary',
  'notes',
];

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const extractApplicationPayload = (body) => {
  const payload = {};

  for (const field of ALLOWED_FIELDS) {
    if (body[field] !== undefined) {
      if (field === 'interviewDate') {
        payload.interviewDate = body.interviewDate ? body.interviewDate : null;
      } else {
        payload[field] = body[field];
      }
    }
  }

  return payload;
};

/**
 * GET /api/applications
 * Lists job applications with optional search (companyName/jobTitle) and status filter.
 */
export const getApplications = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const query = {};

    if (status && status !== 'All') {
      if (!APPLICATION_STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `Invalid status filter. Allowed values: ${APPLICATION_STATUSES.join(', ')}`,
        });
      }
      query.status = status;
    }

    if (search && search.trim()) {
      const regex = new RegExp(escapeRegex(search.trim()), 'i');
      query.$or = [{ companyName: regex }, { jobTitle: regex }];
    }

    const applications = await Application.find(query).sort({
      appliedDate: -1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/applications/stats
 * Returns total count and breakdown across each application status.
 */
export const getApplicationStats = async (req, res, next) => {
  try {
    const grouped = await Application.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const stats = {
      total: 0,
      Applied: 0,
      Shortlisted: 0,
      Interview: 0,
      Rejected: 0,
    };

    for (const item of grouped) {
      if (Object.hasOwn(stats, item._id)) {
        stats[item._id] = item.count;
        stats.total += item.count;
      }
    }

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/applications/:id
 * Fetches a single job application by MongoDB ObjectId.
 */
export const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      const error = new Error('Job application not found');
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/applications
 * Creates a new job application document.
 */
export const createApplication = async (req, res, next) => {
  try {
    const payload = extractApplicationPayload(req.body);
    const application = await Application.create(payload);

    res.status(201).json({
      success: true,
      message: 'Job application added successfully',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/applications/:id
 * Updates an existing job application by ID.
 */
export const updateApplication = async (req, res, next) => {
  try {
    const updates = extractApplicationPayload(req.body);
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!application) {
      const error = new Error('Job application not found');
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      message: 'Job application updated successfully',
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/applications/:id
 * Deletes a job application by ID.
 */
export const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);

    if (!application) {
      const error = new Error('Job application not found');
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      message: 'Job application deleted successfully',
      data: { id: req.params.id },
    });
  } catch (error) {
    next(error);
  }
};
