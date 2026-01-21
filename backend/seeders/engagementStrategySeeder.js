import mongoose from "mongoose";
import EngagementStrategy from "../models/engagementStrategyModel.js"; // Corrected path

// Data for engagement strategies
const engagementStrategies = [
  "Manage legal/regulatory risk, align with national development priorities, maintain strategic alignment",
  "Co-design social and environmental impact mitigation measures with communities",
  "Build and maintain social license to operate through continuous dialogue",
  "Identify and address community grievances early via accessible mechanisms",
  "Facilitate community capacity building and skills development programs",
  "Collaborate with local governments on infrastructure and service improvements",
  "Promote transparency and trust through regular disclosure of project information",
  "Align stakeholder expectations with project capabilities and limitations",
  "Engage workers and labor representatives to promote workplace safety and fair labor practices",
  "Support local economic development by increasing local content and procurement",
  "Strengthen environmental stewardship through joint monitoring and reporting",
  "Address and mitigate human rights concerns proactively",
  "Engage Indigenous Peoples respectfully and recognize their rights and customs",
  "Foster partnerships with NGOs to co-deliver social and environmental programs",
  "Monitor evolving stakeholder perceptions and adapt engagement approaches accordingly",
  "Promote gender equality and inclusive participation in engagement processes",
  "Manage and reduce operational risks through stakeholder early-warning inputs",
  "Facilitate conflict resolution and mediate disputes between project and communities",
  "Encourage stakeholder participation in biodiversity conservation initiatives",
  "Support health and safety awareness campaigns in local communities",
  "Align stakeholder engagement with ESG reporting and corporate sustainability goals",
  "Collaborate with academic institutions for research and innovation partnerships",
  "Build resilience in local communities against environmental and economic shocks",
  "Enable stakeholder input into emergency preparedness and response planning",
  "Advocate for fair compensation and resettlement programs when needed",
  "Promote cultural heritage preservation in project areas",
  "Strengthen government relations to secure project approvals and permits",
  "Support local small and medium enterprises (SMEs) through capacity-building and contracts",
  "Share project benefits equitably across stakeholder groups",
  "Build awareness on environmental risks and promote responsible behaviors",
  "Facilitate access to information via digital platforms and community centers",
  "Align engagement timing with cultural and religious events to maximize participation",
  "Use stakeholder feedback to improve project design and operational practices",
  "Collaborate with media to ensure accurate and balanced information dissemination",
  "Develop joint initiatives to improve water, sanitation, and health services",
  "Promote corporate social responsibility projects aligned with community priorities",
  "Engage stakeholders in monitoring compliance with environmental standards",
  "Encourage ethical business practices among suppliers and contractors",
  "Support workforce diversity and inclusion through targeted engagement",
  "Build stakeholder resilience through climate adaptation initiatives",
  "Engage youth groups to foster future community leadership and awareness",
  "Facilitate multi-stakeholder forums for shared problem-solving and innovation",
  "Promote sustainable land use planning in collaboration with local authorities",
  "Encourage stakeholder participation in grievance mechanism design and review",
  "Monitor and respond to emerging social or environmental issues promptly",
  "Build trust with transparent reporting on environmental incidents and corrective actions",
  "Encourage dialogue on energy transition and sustainability challenges",
  "Facilitate cross-sector collaboration on regional development goals",
  "Support continuous improvement of stakeholder engagement processes through lessons learned and best practice sharing",
  "Ensure strict compliance with offshore and onshore safety and environmental standards",
  "Engage marine and fisheries communities affected by offshore operations",
  "Implement flare reduction and emissions monitoring programs with stakeholder input",
  "Collaborate with regulators on decommissioning and site rehabilitation planning",
  "Foster dialogue on pipeline safety and community preparedness along rights-of-way",
  "Address concerns about seismic surveys and underwater noise impacts on marine life",
  "Support alternative livelihood programs for communities affected by reduced fishing or farming access",
  "Engage stakeholders in monitoring water usage and contamination risks from drilling activities",
  "Promote transparency on oil spill prevention and response capabilities",
  "Work with local health agencies to manage risks related to chemical exposure and pollution",
  "Facilitate community-based environmental monitoring programs near drilling sites",
  "Collaborate with academic and technical institutions on innovation in clean energy transitions",
  "Engage local labor forces in skills training specific to the O&G industry’s technological needs",
  "Support women’s participation in technical and managerial roles within O&G projects",
  "Implement joint safety drills with community emergency responders and security forces",
  "Communicate clearly on project timelines and potential disruptions to local livelihoods",
  "Develop stakeholder-specific communication protocols for sensitive exploration activities",
  "Engage with artisanal mining communities potentially impacted by upstream operations",
  "Facilitate stakeholder input on social investment priorities such as education and healthcare",
  "Support multi-stakeholder initiatives to improve regional air and water quality"
];

// Connect to MongoDB and seed data
mongoose.connect("mongodb://127.0.0.1:27017/stakeholderDB_v3", { // Using stakeholderDB as per your example
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  console.log("MongoDB connected");
  // Clear existing engagement strategies
  await EngagementStrategy.deleteMany({});
  console.log("Existing engagement strategies cleared.");

  // Prepare data for insertion
  const strategiesToInsert = engagementStrategies.map(strategy => ({ strategy }));

  // Insert new engagement strategies
  await EngagementStrategy.insertMany(strategiesToInsert);
  console.log("Engagement strategies seeded successfully!");
  process.exit(); // Exit process on success
}).catch(err => {
  console.error("Seeding error:", err);
  process.exit(1); // Exit process with error
});
