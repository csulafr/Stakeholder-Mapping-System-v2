// import mongoose from "mongoose";
// import Stakeholder from "../models/stakeholderModel.js";
// import { calculateCompleteEngagementAnalysis } from "../services/engagementCalculationService.js";
// import { getFocalPointsForStakeholderType } from "../services/focalPointService.js"; // Pastikan path benar

// import Role from "../models/roleModel.js";
// import StakeholderType from "../models/stakeholderTypeModel.js";
// import EngagementFrequency from "../models/engagementFrequencyModel.js";
// import EngagementStrategy from "../models/engagementStrategyModel.js";
// import Location from "../models/locationModel.js";

// async function findIdByName(Model, name, label) {
//   const doc = await Model.findOne({ name });
//   if (!doc) {
//     throw new Error(`${label} not found: ${name}`);
//   }
//   return doc._id;
// }

// // Data stakeholder dengan assessment levels yang akan dihitung
// const stakeholderData = [
//   {
//     name: "H. Muzakkir Manaf",
//     roleName: "Governor",
//     stakeholderTypeName: "Government-Provincial Executive",
//     engagementCategory: "Primary",
//     location: {
//       provinceName: "Aceh",
//       city: "Banda Aceh",
//       district: null,
//     },
//     influence: "high",
//     interest: "high",
//     riskLevel: "high",
//     opportunity: "high",
//     benefit: "high",
//     engagementRelevance: "high",
//     engagementFrequencyName: "High Frequency",
//     engagementStrategyName: "Key Player",
//     createdBy: "system",
//     updatedBy: "system",
//   },
//   {
//     name: "Irjen Pol Achmad Kartiko",
//     roleName: "Police Chief",
//     stakeholderTypeName: "Government-Security Forces",
//     engagementCategory: "Primary",
//     location: {
//       provinceName: "Aceh",
//       city: "Banda Aceh",
//       district: null,
//     },
//     influence: "high",
//     interest: "high",
//     riskLevel: "high",
//     opportunity: "high",
//     benefit: "high",
//     engagementRelevance: "high",
//     engagementFrequencyName: "Medium Frequency",
//     engagementStrategyName: "Key Player",
//     createdBy: "system",
//     updatedBy: "system",
//   }
// ];

// const seedStakeholders = async () => {
//   try {
//     console.log("MongoDB Connected");

//     // Bersihkan data lama (opsional)
//     await Stakeholder.deleteMany();
//     console.log("Existing stakeholders deleted");

//     const processedStakeholders = [];

//     for (const stakeholderInfo of stakeholderData) {
//       // 1. Hitung engagement analysis menggunakan service
//       const assessmentLevels = {
//         influence: stakeholderInfo.influence,
//         interest: stakeholderInfo.interest,
//         riskLevel: stakeholderInfo.riskLevel,
//         opportunity: stakeholderInfo.opportunity,
//         benefit: stakeholderInfo.benefit,
//       };

//       const engagementAnalysis =
//         calculateCompleteEngagementAnalysis(assessmentLevels);

//       // 2. Dapatkan focal points berdasarkan stakeholder type
//       let focalPointMappingDocument = null; // Ganti nama variabel agar lebih jelas
//       try {
//         focalPointMappingDocument = await getFocalPointsForStakeholderType(
//           stakeholderInfo.stakeholderTypeName
//         );
//         // focalPointMappingDocument sekarang adalah dokumen Mongoose atau null
//       } catch (error) {
//         console.warn(
//           `Focal point service error for ${stakeholderInfo.stakeholderTypeName}:`,
//           error.message
//         );
//       }

//       // Tentukan focalPointId yang akan disimpan di dokumen Stakeholder
//       const focalPointIdToSave = focalPointMappingDocument ? focalPointMappingDocument._id : null;

//       // 3. Siapkan data stakeholder final sesuai schema baru
//       const processedStakeholder = {
//         name: stakeholderInfo.name,
//         role: stakeholderInfo.role,
//         stakeholderType: stakeholderInfo.stakeholderType,
//         engagementCategory: stakeholderInfo.engagementCategory,
//         location: stakeholderInfo.location,
//         contact: stakeholderInfo.contact,
//         // Assessment levels - sekarang field terpisah
//         influence: stakeholderInfo.influence,
//         interest: stakeholderInfo.interest,
//         riskLevel: stakeholderInfo.riskLevel,
//         opportunity: stakeholderInfo.opportunity,
//         benefit: stakeholderInfo.benefit,
//         // Hasil perhitungan dari service - akan di-set otomatis oleh pre-save middleware
//         // engagementPriority: engagementAnalysis.engagementPriority.result,
//         engagementRelevance: stakeholderInfo.engagementRelevance,
//         engagementFrequency: stakeholderInfo.engagementFrequency,
//         engagementStrategy: stakeholderInfo.engagementStrategy,
//         // Focal points - sekarang reference ke collection
//         focalPoints: focalPointIdToSave, // Gunakan ID yang benar di sini
//         // Re-engagement triggers - status dan reasons akan di-calculate otomatis
//         reengagementTriggers: {
//           flags: stakeholderInfo.reengagementTriggers.flags,
//           // status dan reasons akan di-set otomatis oleh method calculateReengagementTriggers
//         },
//         status: stakeholderInfo.status || "Approved",
//         createdBy: stakeholderInfo.createdBy,
//         updatedBy: stakeholderInfo.updatedBy,
//       };

//       processedStakeholders.push(processedStakeholder);

//       console.log(`Processed stakeholder: ${stakeholderInfo.name}`);
//       console.log(
//         `- Assessment: I:${stakeholderInfo.influence} Int:${stakeholderInfo.interest} R:${stakeholderInfo.riskLevel} O:${stakeholderInfo.opportunity} B:${stakeholderInfo.benefit}`
//       );
//       console.log(
//         `- Engagement Priority (calculated): ${engagementAnalysis.engagementPriority.result}`
//       );
//       console.log(
//         `- Engagement Strategy: ${engagementAnalysis.engagementStrategy.result}`
//       );
//       console.log(
//         `- Engagement Intensity: ${engagementAnalysis.engagementIntensity.result}`
//       );
//       console.log(`- Focal Point ID (to save): ${focalPointIdToSave || "Not found"}`); // Log ID yang akan disimpan
//       console.log("---");
//     }

//     // 4. Insert ke database - pre-save middleware akan calculate otomatis
//     const savedStakeholders = [];
//     for (const stakeholderData of processedStakeholders) {
//       const stakeholder = new Stakeholder(stakeholderData);
//       const savedStakeholder = await stakeholder.save();
//       savedStakeholders.push(savedStakeholder);

//       console.log(`✓ Saved: ${stakeholder.name}`);
//       console.log(`  - Calculated Priority: ${stakeholder.engagementPriority}`);
//       console.log(
//         `  - Re-engagement Status: ${stakeholder.reengagementTriggers.status}`
//       );
//       console.log(
//         `  - Re-engagement Reasons: ${stakeholder.reengagementTriggers.reasons.substring(
//           0,
//           50
//         )}...`
//       );
//       console.log(`  - Saved Focal Point ID: ${savedStakeholder.focalPoints || "N/A"}`); // Konfirmasi ID yang tersimpan
//     }

//     console.log("\n✅ Stakeholders seeding completed successfully!");

//     // Log hasil akhir
//     console.log("\n=== SEEDING SUMMARY ===");
//     savedStakeholders.forEach((stakeholder, index) => {
//       console.log(`${index + 1}. ${stakeholder.name}`);
//       console.log(`   Priority: ${stakeholder.engagementPriority}`);
//       console.log(
//         `   Re-engagement: ${stakeholder.reengagementTriggers.status}`
//       );
//       console.log(`   Status: ${stakeholder.status}`);
//       console.log(`   Focal Points ID: ${stakeholder.focalPoints || "N/A"}`);
//     });

//     return savedStakeholders;
//   } catch (error) {
//     console.error("❌ Seeding error:", error);
//     throw error;
//   }
// };

// // Helper function untuk testing individual calculations
// const testCalculations = async () => {
//   try {
//     console.log("\n=== TESTING CALCULATIONS ===");

//     // Test engagement calculation
//     const testAssessment = {
//       influence: "high",
//       interest: "high",
//       riskLevel: "high",
//       opportunity: "high",
//       benefit: "high",
//     };

//     const result = calculateCompleteEngagementAnalysis(testAssessment);
//     console.log("Test Engagement Analysis:");
//     console.log("- Priority:", result.engagementPriority.result);
//     console.log("- Strategy:", result.engagementStrategy.result);
//     console.log("- Intensity:", result.engagementIntensity.result);

//     // Test re-engagement calculation
//     const testStakeholder = new Stakeholder({
//       name: "Test Stakeholder",
//       role: new mongoose.Types.ObjectId(),
//       stakeholderType: new mongoose.Types.ObjectId(),
//       engagementCategory: "Primary",
//       location: {
//         province: new mongoose.Types.ObjectId(),
//         city: null, // Bisa null
//         district: null, // Bisa null
//       },
//       influence: "high",
//       interest: "high",
//       riskLevel: "high",
//       opportunity: "high",
//       benefit: "high",
//       engagementRelevance: "high",
//       engagementFrequency: new mongoose.Types.ObjectId(),
//       engagementStrategy: new mongoose.Types.ObjectId(),
//       reengagementTriggers: {
//         flags: {
//           issueEscalation: true,
//           projectMilestoneImpact: true,
//           stakeholderRequest: false,
//           regulatoryChangeAlert: true,
//           mediaCoverageAlert: false,
//           communityFeedbackReceived: true,
//         },
//       },
//       createdBy: "test",
//       updatedBy: "test",
//     });

//     testStakeholder.calculateReengagementTriggers();
//     console.log("\nTest Re-engagement Analysis:");
//     console.log("- Status:", testStakeholder.reengagementTriggers.status);
//     console.log(
//       "- Reasons:",
//       testStakeholder.reengagementTriggers.reasons.substring(0, 80) + "..."
//     );
//   } catch (error) {
//     console.error("❌ Testing error:", error);
//   }
// };

// // Jalankan seeding
// const runSeeder = async () => {
//   try {
//     await mongoose.connect("mongodb://127.0.0.1:27017/stakeholderDB_v3");
//     console.log("🔗 Connected to MongoDB");

//     // Run tests first
//     await testCalculations();

//     // Then run seeding
//     await seedStakeholders();

//     console.log("🎉 All operations completed successfully!");
//     process.exit(0);
//   } catch (err) {
//     console.error("❌ Error:", err);
//     process.exit(1);
//   }
// };

// runSeeder();

// // Export function jika ingin digunakan di tempat lain
// export { seedStakeholders, testCalculations };

import mongoose from "mongoose";
import Stakeholder from "../models/stakeholderModel.js";
import { calculateCompleteEngagementAnalysis } from "../services/engagementCalculationService.js";
import { getFocalPointsForStakeholderType } from "../services/focalPointService.js";

import Role from "../models/roleModel.js";
import StakeholderType from "../models/stakeholderTypeModel.js";
import EngagementFrequency from "../models/engagementFrequencyModel.js";
import EngagementStrategy from "../models/engagementStrategyModel.js";
import Location from "../models/locationModel.js";

/* ======================================================
   HELPER: FIND ID BY NAME
====================================================== */
async function findIdByName(Model, name, label) {
  const doc = await Model.findOne({ name });
  if (!doc) {
    throw new Error(`${label} not found: ${name}`);
  }
  return doc._id;
}

/* ======================================================
   HELPER: FIND ID BY ARBITRARY FIELD
====================================================== */
async function findIdByField(Model, fieldName, value, label) {
  const query = {};
  query[fieldName] = value;
  const doc = await Model.findOne(query);
  if (!doc) {
    throw new Error(`${label} not found: ${value}`);
  }
  return doc._id;
}

/* ======================================================
   RAW SEED DATA (HUMAN READABLE)
====================================================== */
const stakeholderData = [
  {
    name: "H. Muzakkir Manaf",
    roleName: "Governor of Aceh",
    stakeholderTypeName: "Government-Provincial Executive",
    engagementCategory: "Primary",
    location: {
      provinceName: "Aceh (NAD)",
      city: "Banda Aceh",
      district: null,
    },
    influence: "high",
    interest: "high",
    riskLevel: "high",
    opportunity: "high",
    benefit: "high",
    engagementRelevance: "high",
    engagementFrequencyName: "Monthly",
    engagementStrategyName:
      "Manage legal/regulatory risk, align with national development priorities, maintain strategic alignment",
    createdBy: "system",
    updatedBy: "system",
  },
];

/* ======================================================
   MAIN SEEDER
====================================================== */
const seedStakeholders = async () => {
  try {
    console.log("🔗 MongoDB Connected");

    await Stakeholder.deleteMany();
    console.log("🗑 Existing stakeholders deleted");

    for (const data of stakeholderData) {
      /* ---------- LOOKUP IDS ---------- */
      const roleId = await findIdByName(Role, data.roleName, "Role");
      const stakeholderTypeId = await findIdByName(
        StakeholderType,
        data.stakeholderTypeName,
        "StakeholderType",
      );
      const engagementFrequencyId = await findIdByName(
        EngagementFrequency,
        data.engagementFrequencyName,
        "EngagementFrequency",
      );
      const engagementStrategyId = await findIdByField(
        EngagementStrategy,
        "strategy",
        data.engagementStrategyName,
        "EngagementStrategy",
      );
      const provinceId = await findIdByName(
        Location,
        data.location.provinceName,
        "Location",
      );

      /* ---------- CALCULATE ENGAGEMENT ---------- */
      const engagementAnalysis = calculateCompleteEngagementAnalysis({
        influence: data.influence,
        interest: data.interest,
        riskLevel: data.riskLevel,
        opportunity: data.opportunity,
        benefit: data.benefit,
      });

      /* ---------- FOCAL POINT ---------- */
      let focalPointId = null;
      try {
        const fp = await getFocalPointsForStakeholderType(
          data.stakeholderTypeName,
        );
        focalPointId = fp ? fp._id : null;
      } catch (err) {
        console.warn(
          `⚠️ Focal point not found for ${data.stakeholderTypeName}`,
        );
      }

      /* ---------- FINAL DOCUMENT ---------- */
      const stakeholder = new Stakeholder({
        name: data.name,
        role: roleId,
        stakeholderType: stakeholderTypeId,
        engagementCategory: data.engagementCategory,

        location: {
          province: provinceId,
          city: data.location.city,
          district: data.location.district,
        },

        influence: data.influence,
        interest: data.interest,
        riskLevel: data.riskLevel,
        opportunity: data.opportunity,
        benefit: data.benefit,

        engagementRelevance: data.engagementRelevance,
        engagementFrequency: engagementFrequencyId,
        engagementStrategy: engagementStrategyId,

        focalPoints: focalPointId,

        reengagementTriggers: {
          flags: {},
        },

        status: "Approved",
        createdBy: data.createdBy,
        updatedBy: data.updatedBy,
      });

      await stakeholder.save();

      console.log(`✅ Saved: ${stakeholder.name}`);
      console.log(`   Priority: ${stakeholder.engagementPriority}`);
      console.log(
        `   Re-engagement: ${stakeholder.reengagementTriggers.status}`,
      );
      console.log("---");
    }

    console.log("🎉 Stakeholder seeding completed!");
  } catch (error) {
    console.error("❌ Seeder error:", error.message);
    throw error;
  }
};

/* ======================================================
   RUNNER
====================================================== */
const runSeeder = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/stakeholderDB_v3");
    await seedStakeholders();
    process.exit(0);
  } catch (err) {
    console.error("❌ Fatal:", err);
    process.exit(1);
  }
};

runSeeder();
