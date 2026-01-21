// services/focalPointService.js
import FocalPointMapping from '../models/focalPointMappingModel.js';
import StakeholderType from '../models/stakeholderTypeModel.js';

/**
 * Mengambil FocalPointMapping berdasarkan nama StakeholderType
 * @param {string} stakeholderTypeName - Nama StakeholderType
 * @returns {Promise<Object|null>} - Dokumen FocalPointMapping atau null jika tidak ditemukan
 */
export const getFocalPointsForStakeholderType = async (stakeholderTypeName) => {
  try {
    if (!stakeholderTypeName || stakeholderTypeName.trim() === "") {
      console.warn("StakeholderType name kosong");
      return null;
    }

    // Cari StakeholderType berdasarkan nama
    const stakeholderTypeDoc = await StakeholderType.findOne({ name: stakeholderTypeName.trim() });

    if (!stakeholderTypeDoc) {
      console.warn(`StakeholderType dengan nama "${stakeholderTypeName}" tidak ditemukan.`);
      return null;
    }

    // Cari FocalPointMapping berdasarkan ObjectId dari StakeholderType
    const mapping = await FocalPointMapping.findOne({ stakeholderType: stakeholderTypeDoc._id });

    if (!mapping) {
      console.warn(`Tidak ada Focal Point Mapping ditemukan untuk StakeholderType "${stakeholderTypeName}" (ID: ${stakeholderTypeDoc._id}).`);
      return null;
    }

    // Kembalikan dokumen lengkap (ObjectId tetap)
    return mapping;

  } catch (error) {
    console.error(`Error di getFocalPointsForStakeholderType untuk "${stakeholderTypeName}":`, error);
    return null; // Jangan lempar error lagi, cukup return null supaya seeder/frontend tetap jalan
  }
};
