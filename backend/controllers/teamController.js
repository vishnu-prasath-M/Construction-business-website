import Team from '../models/Team.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getTeam = asyncHandler(async (req, res) => {
  const team = await Team.find().sort({ createdAt: -1 });
  res.json({ success: true, data: team });
});

export const getTeamMemberById = asyncHandler(async (req, res) => {
  const member = await Team.findById(req.params.id);
  if (!member) {
    return res.status(404).json({ success: false, message: 'Team member not found' });
  }
  res.json({ success: true, data: member });
});

export const createTeamMember = asyncHandler(async (req, res) => {
  const member = await Team.create(req.body);
  res.status(201).json({ success: true, data: member });
});

export const updateTeamMember = asyncHandler(async (req, res) => {
  const member = await Team.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  if (!member) {
    return res.status(404).json({ success: false, message: 'Team member not found' });
  }
  res.json({ success: true, data: member });
});

export const deleteTeamMember = asyncHandler(async (req, res) => {
  const member = await Team.findByIdAndDelete(req.params.id);
  if (!member) {
    return res.status(404).json({ success: false, message: 'Team member not found' });
  }
  res.json({ success: true, message: 'Team member deleted successfully' });
});


