// controllers/focalPointMappingController.js
import FocalPointMapping from '../models/focalPointMappingModel.js';
import StakeholderType from '../models/stakeholderTypeModel.js';

/**
 * Helper: Cari ObjectId dari nama stakeholderType (case-insensitive, trim)
 */
const findStakeholderTypeIdByName = async (name) => {
  if (!name) return null;
  const doc = await StakeholderType.findOne({
    name: new RegExp(`^${name.trim()}$`, 'i'),
  });
  return doc ? doc._id : null;
};

/**
 * GET all focal point mappings
 */
export const getAllFocalPointMappings = async (req, res) => {
  try {
    const focalPointMappings = await FocalPointMapping.find()
      .populate('stakeholderType', 'name'); // Populate only name
    res.status(200).json(focalPointMappings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching focal point mappings', error: error.message });
  }
};

/**
 * GET focal point mapping by stakeholderType name
 */
export const getFocalPointMappingByStakeholderTypeName = async (req, res) => {
  try {
    const { stakeholderType } = req.params;

    const stakeholderTypeId = await findStakeholderTypeIdByName(stakeholderType);
    if (!stakeholderTypeId) {
      return res.status(404).json({ message: 'Stakeholder type not found' });
    }

    const mapping = await FocalPointMapping.findOne({ stakeholderType: stakeholderTypeId })
      .populate('stakeholderType', 'name');

    if (!mapping) {
      return res.status(404).json({ message: 'Focal point mapping not found for this stakeholder type' });
    }

    res.status(200).json(mapping);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching focal point mapping', error: error.message });
  }
};

/**
 * CREATE new focal point mapping
 */
export const createFocalPointMapping = async (req, res) => {
  try {
    const { stakeholderType, recommendedFocalpoint, backupSupportFocalpoint } = req.body;

    const stakeholderTypeId = await findStakeholderTypeIdByName(stakeholderType);
    if (!stakeholderTypeId) {
      return res.status(400).json({ message: 'Invalid stakeholder type' });
    }

    const existing = await FocalPointMapping.findOne({ stakeholderType: stakeholderTypeId });
    if (existing) {
      return res.status(400).json({ message: 'Focal point mapping for this stakeholder type already exists' });
    }

    const newMapping = new FocalPointMapping({
      stakeholderType: stakeholderTypeId,
      recommendedFocalpoint,
      backupSupportFocalpoint
    });

    const saved = await newMapping.save();
    const populated = await saved.populate('stakeholderType', 'name');

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: 'Error creating focal point mapping', error: error.message });
  }
};

/**
 * UPDATE focal point mapping
 */
export const updateFocalPointMapping = async (req, res) => {
  try {
    const { id } = req.params;
    const { stakeholderType, recommendedFocalpoint, backupSupportFocalpoint } = req.body;

    const stakeholderTypeId = await findStakeholderTypeIdByName(stakeholderType);
    if (!stakeholderTypeId) {
      return res.status(400).json({ message: 'Invalid stakeholder type' });
    }

    const updated = await FocalPointMapping.findByIdAndUpdate(
      id,
      {
        stakeholderType: stakeholderTypeId,
        recommendedFocalpoint,
        backupSupportFocalpoint
      },
      { new: true, runValidators: true }
    ).populate('stakeholderType', 'name');

    if (!updated) {
      return res.status(404).json({ message: 'Focal point mapping not found' });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Error updating focal point mapping', error: error.message });
  }
};

/**
 * DELETE focal point mapping
 */
export const deleteFocalPointMapping = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await FocalPointMapping.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Focal point mapping not found' });
    }

    res.status(200).json({ message: 'Focal point mapping deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting focal point mapping', error: error.message });
  }
};
