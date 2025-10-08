const ROLES = {
  INNOVATOR: 'innovator',
  MENTOR: 'mentor',
  COORDINATOR: 'coordinator',
  PRINCIPAL: 'principal',
  ADMIN: 'admin'
};

const STATUS_COLORS = {
  draft: 'bg-gray-200 text-gray-800',
  submitted: 'bg-blue-200 text-blue-800',
  validated: 'bg-purple-200 text-purple-800',
  approved: 'bg-green-200 text-green-800',
  rejected: 'bg-red-200 text-red-800'
};

const VALIDATION_OUTCOMES = {
  SLAY: 'Slay',
  MID: 'Mid',
  FLOP: 'Flop'
};

const IDEA_STATUS = {
  DRAFT: 'draft',
  SUBMITTED: 'submitted',
  VALIDATED: 'validated',
  APPROVED: 'approved',
  REJECTED: 'rejected'
};

module.exports = {
  ROLES,
  STATUS_COLORS,
  VALIDATION_OUTCOMES,
  IDEA_STATUS
};