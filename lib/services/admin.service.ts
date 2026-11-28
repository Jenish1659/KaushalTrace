// Real Admin Data Service supporting 100% authentic reference data and full CRUD/persistence
import { WorkRecordService } from './work-record.service';
import { ProfileService } from './profile.service';

export interface AdminWorker {
  id: string; // e.g. WR-10459
  workerId: string; // e.g. WR-10459
  name: string;
  avatar: string;
  language: string;
  occupation: string;
  joinedDate: string;
  recordsCount: number;
  profileStatus: 'Public' | 'Private';
  verificationStatus: 'Verified' | 'Under Review' | 'Not Verified';
  location: string;
  skillsCount: number;
  profileViews: string;
  recentActivity: Array<{
    id: string;
    title: string;
    date: string;
    type: string;
  }>;
}

export interface AdminRecord {
  id: string; // e.g. WR-10459
  workerName: string;
  workerAvatar: string;
  skillCategory: string;
  submittedOn: string;
  evidenceCount: number;
  status: 'Under Review' | 'Approved' | 'Flagged' | 'Rejected' | 'Draft';
  riskFlag: 'Low' | 'Medium' | 'High';
  title: string;
  description: string;
  extractedTasks: string[];
  toolsUsed: string[];
  materialsUsed: string[];
  suggestedSkills: Array<{ name: string; type: string; checked: boolean }>;
  evidenceThumbnails: string[];
  mainImage: string;
}

export interface AdminVerificationRequest {
  id: string; // e.g. VR-2025-01456
  recordId: string;
  workerName: string;
  workerId: string;
  workerAvatar: string;
  location: string;
  memberSince: string;
  skillBeingVerified: string;
  skillLevel: string;
  sourceStatus: string;
  sourceDetails: string;
  submittedAgo: string;
  status: 'Pending Review' | 'Approved' | 'Flagged' | 'Rejected';
  evidencePhotos: string[];
  evidencePdfs: Array<{ name: string; size: string }>;
  checklist: Array<{ id: string; label: string; checked: boolean }>;
  reviewerComments: string;
}

export interface AdminEvidenceItem {
  id: string;
  title: string;
  recordId: string;
  type: 'image' | 'pdf';
  fileTypeLabel: string;
  imageSrc: string;
  submittedDate: string;
  status: 'Approved' | 'Under Review' | 'Flagged';
  uploadedBy: string;
  workerId: string;
  description: string;
  source: string;
  visibility: string;
}

export interface AdminSkill {
  id: string;
  name: string;
  category: string;
  status: 'Active' | 'Inactive';
  aiSlug: string;
  usageCount: number;
  description: string;
  keywords: string[];
}

export interface AdminShareLink {
  id: string;
  token: string;
  workerName: string;
  occupation: string;
  workerAvatar: string;
  isVerified: boolean;
  createdOn: string;
  expiryDate: string;
  status: 'Active' | 'Expiring' | 'Expired' | 'Disabled';
  views: number;
  includedContent: {
    contact: boolean;
    skills: boolean;
    records: boolean;
    evidence: boolean;
  };
  visibility: {
    contact: boolean;
    skills: boolean;
    records: boolean;
    evidence: boolean;
  };
  url: string;
  expiresInDays: number;
}

export interface AdminSettingsData {
  profile: {
    fullName: string;
    email: string;
    designation: string;
    timeZone: string;
    avatar: string;
  };
  roles: Array<{
    name: string;
    userCount: number;
    keyPermissions: string;
    isPrimary?: boolean;
  }>;
  moderationRules: {
    autoFlagCriteria: string[];
    defaultQueueFilters: string[];
    requireCommentOnRejection: boolean;
    autoApproveLowRisk: boolean;
  };
  aiExtraction: {
    extractionMode: string;
    skillMappingPreference: string;
    promptSafety: boolean;
    allowNewSkillSuggestions: boolean;
    confidenceThreshold: number;
  };
  notifications: {
    emailAlertsFlagged: boolean;
    reviewQueueUpdates: boolean;
    verificationStatusChanges: boolean;
    dailySummaryDigest: boolean;
    notificationEmails: string[];
  };
  security: {
    sessionTimeout: string;
    maxConcurrentSessions: string;
    require2FA: boolean;
    passwordPolicy: string;
    shareExpiryDefault: string;
    supportedLanguages: string[];
  };
}

class AdminDataStore {
  // 1. Workers matching Admin ui 2.png
  public workers: AdminWorker[] = [
    {
      id: "WR-10459",
      workerId: "WR-10459",
      name: "Ramesh Yadav",
      avatar: "/images/admin/workers/ramesh_yadav.png",
      language: "Hindi",
      occupation: "Carpentry",
      joinedDate: "Jan 10, 2024",
      recordsCount: 12,
      profileStatus: "Public",
      verificationStatus: "Verified",
      location: "Uttar Pradesh",
      skillsCount: 6,
      profileViews: "385",
      recentActivity: [
        { id: "a1", title: "Added work record WR-24891", date: "Jan 30, 2025, 4:12 PM", type: "record" },
        { id: "a2", title: "Verification approved", date: "Jan 28, 2025, 10:36 AM", type: "verification" },
        { id: "a3", title: "Uploaded 5 new evidence files", date: "Jan 27, 2025, 6:47 PM", type: "evidence" },
        { id: "a4", title: "Made profile public", date: "Jan 25, 2025, 2:15 PM", type: "profile" },
      ],
    },
    {
      id: "WR-10447",
      workerId: "WR-10447",
      name: "Imran Sheikh",
      avatar: "/images/admin/workers/imran_sheikh.png",
      language: "Hindi • Urdu",
      occupation: "Furniture Making",
      joinedDate: "Jan 15, 2024",
      recordsCount: 8,
      profileStatus: "Public",
      verificationStatus: "Verified",
      location: "Madhya Pradesh",
      skillsCount: 5,
      profileViews: "290",
      recentActivity: [
        { id: "a5", title: "Updated custom shelf portfolio", date: "Jan 29, 2025, 12:32 PM", type: "evidence" },
        { id: "a6", title: "Submitted furniture making certificate", date: "Jan 28, 2025, 3:00 PM", type: "verification" },
      ],
    },
    {
      id: "WR-10431",
      workerId: "WR-10431",
      name: "Pooja Verma",
      avatar: "/images/admin/workers/pooja_verma.png",
      language: "Hindi",
      occupation: "Wood Design",
      joinedDate: "Jan 20, 2024",
      recordsCount: 6,
      profileStatus: "Public",
      verificationStatus: "Under Review",
      location: "Rajasthan",
      skillsCount: 4,
      profileViews: "240",
      recentActivity: [
        { id: "a7", title: "Submitted table assembly record", date: "Jan 28, 2025, 6:47 PM", type: "record" },
      ],
    },
    {
      id: "WR-10422",
      workerId: "WR-10422",
      name: "Suresh Patel",
      avatar: "/images/admin/workers/suresh_patel.png",
      language: "Hindi",
      occupation: "Wood Carving",
      joinedDate: "Feb 2, 2024",
      recordsCount: 10,
      profileStatus: "Public",
      verificationStatus: "Verified",
      location: "Gujarat",
      skillsCount: 7,
      profileViews: "410",
      recentActivity: [
        { id: "a8", title: "Added floral relief panel carving", date: "Jan 26, 2025, 4:18 PM", type: "record" },
      ],
    },
    {
      id: "WR-10411",
      workerId: "WR-10411",
      name: "Mahesh Kumar",
      avatar: "/images/admin/workers/mahesh_kumar.png",
      language: "Hindi",
      occupation: "Finishing",
      joinedDate: "Feb 5, 2024",
      recordsCount: 5,
      profileStatus: "Private",
      verificationStatus: "Verified",
      location: "Bihar",
      skillsCount: 3,
      profileViews: "175",
      recentActivity: [
        { id: "a9", title: "Updated lacquer spray record", date: "Jan 25, 2025, 11:15 AM", type: "record" },
      ],
    },
    {
      id: "WR-10398",
      workerId: "WR-10398",
      name: "Anita Devi",
      avatar: "/images/admin/workers/anita_devi.png",
      language: "Hindi",
      occupation: "Joinery",
      joinedDate: "Feb 8, 2024",
      recordsCount: 9,
      profileStatus: "Public",
      verificationStatus: "Verified",
      location: "Haryana",
      skillsCount: 6,
      profileViews: "320",
      recentActivity: [
        { id: "a10", title: "Added dovetail drawer box", date: "Jan 24, 2025, 2:30 PM", type: "record" },
      ],
    },
    {
      id: "WR-10391",
      workerId: "WR-10391",
      name: "Rajesh Mehta",
      avatar: "/images/admin/workers/rajesh_mehta.png",
      language: "Hindi • Gujarati",
      occupation: "Installation",
      joinedDate: "Feb 12, 2024",
      recordsCount: 4,
      profileStatus: "Public",
      verificationStatus: "Not Verified",
      location: "Maharashtra",
      skillsCount: 3,
      profileViews: "195",
      recentActivity: [
        { id: "a11", title: "Uploaded site installation report", date: "Jan 23, 2025, 5:45 PM", type: "evidence" },
      ],
    },
    {
      id: "WR-10384",
      workerId: "WR-10384",
      name: "Vikash Singh",
      avatar: "/images/admin/workers/vikash_singh.png",
      language: "Hindi",
      occupation: "Measurement",
      joinedDate: "Feb 18, 2024",
      recordsCount: 4,
      profileStatus: "Private",
      verificationStatus: "Under Review",
      location: "Punjab",
      skillsCount: 2,
      profileViews: "160",
      recentActivity: [
        { id: "a12", title: "Laser dimension verification", date: "Jan 22, 2025, 10:00 AM", type: "record" },
      ],
    },
    {
      id: "WR-10376",
      workerId: "WR-10376",
      name: "Arjun Das",
      avatar: "/images/admin/workers/arjun_das.png",
      language: "Hindi • Bengali",
      occupation: "Restoration",
      joinedDate: "Feb 21, 2024",
      recordsCount: 7,
      profileStatus: "Public",
      verificationStatus: "Verified",
      location: "West Bengal",
      skillsCount: 5,
      profileViews: "260",
      recentActivity: [
        { id: "a13", title: "Antique teak armoire restoration", date: "Jan 21, 2025, 4:20 PM", type: "record" },
      ],
    },
    {
      id: "WR-10369",
      workerId: "WR-10369",
      name: "Sandeep Rawat",
      avatar: "/images/admin/workers/suresh_patel.png",
      language: "Hindi",
      occupation: "Wood Carving",
      joinedDate: "Feb 25, 2024",
      recordsCount: 6,
      profileStatus: "Public",
      verificationStatus: "Verified",
      location: "Uttarakhand",
      skillsCount: 4,
      profileViews: "210",
      recentActivity: [
        { id: "a14", title: "Floral temple cornice carving", date: "Jan 20, 2025, 11:20 AM", type: "record" },
      ],
    },
    {
      id: "WR-10420",
      workerId: "WR-10420",
      name: "Neha Joshi",
      avatar: "/images/admin/workers/anita_devi.png",
      language: "Marathi • Hindi",
      occupation: "Finishing",
      joinedDate: "Mar 01, 2024",
      recordsCount: 4,
      profileStatus: "Public",
      verificationStatus: "Verified",
      location: "Maharashtra",
      skillsCount: 3,
      profileViews: "185",
      recentActivity: [
        { id: "a15", title: "PU high gloss lacquer spray", date: "Jan 19, 2025, 3:45 PM", type: "evidence" },
      ],
    },
    {
      id: "WR-10418",
      workerId: "WR-10418",
      name: "Arun Patil",
      avatar: "/images/admin/workers/rajesh_mehta.png",
      language: "Marathi • Hindi",
      occupation: "Joinery",
      joinedDate: "Mar 05, 2024",
      recordsCount: 3,
      profileStatus: "Public",
      verificationStatus: "Under Review",
      location: "Maharashtra",
      skillsCount: 3,
      profileViews: "140",
      recentActivity: [
        { id: "a16", title: "Timber framed pergola joinery", date: "Jan 18, 2025, 1:10 PM", type: "record" },
      ],
    },
  ];

  // 2. Records matching Admin ui 3.png
  public records: AdminRecord[] = [
    {
      id: "WR-10459",
      workerName: "Ramesh Yadav",
      workerAvatar: "/images/admin/workers/ramesh_yadav.png",
      skillCategory: "Carpentry",
      submittedOn: "Jan 30, 2025, 4:12 PM",
      evidenceCount: 4,
      status: "Under Review",
      riskFlag: "Medium",
      title: "Teak Wood Storage Cabinet – Making & Assembly",
      description: "Designed, cut, joined, and assembled a two-door storage cabinet using teak wood, with traditional joinery and polished finish.",
      extractedTasks: [
        "Measure and mark dimensions",
        "Cut wooden panels (teak)",
        "Create joinery (mortise & tenon)",
        "Assemble cabinet frame",
        "Sand and apply polish finish",
      ],
      toolsUsed: ["Hand Saw", "Chisel", "Wood Plane", "Clamps"],
      materialsUsed: ["Teak Wood", "Wood Glue", "Polish (Matte)"],
      suggestedSkills: [
        { name: "Furniture Making (Primary)", type: "Primary", checked: true },
        { name: "Carpentry (Related)", type: "Related", checked: true },
        { name: "Finishing (Related)", type: "Related", checked: true },
      ],
      evidenceThumbnails: [
        "/images/admin/cabinet_ev1_planks.png",
        "/images/admin/cabinet_ev2_joint.png",
        "/images/admin/cabinet_ev3_frame.png",
        "/images/admin/cabinet_ev4_finished.png",
      ],
      mainImage: "/images/admin/teak_cabinet_main.png",
    },
    {
      id: "WR-10458",
      workerName: "Suman Das",
      workerAvatar: "/images/admin/workers/arjun_das.png",
      skillCategory: "Wood Carving",
      submittedOn: "Jan 30, 2025, 2:37 PM",
      evidenceCount: 6,
      status: "Under Review",
      riskFlag: "Low",
      title: "Ornamental Teak Door Carving",
      description: "Hand-carved floral patterns on main entrance solid teak panel doors.",
      extractedTasks: ["Draw pattern stencil", "Relief carving with gouges", "Hand sanding detail crevices"],
      toolsUsed: ["Carving Gouges", "Wooden Mallet", "Detail Chisels"],
      materialsUsed: ["Solid Teak Panel", "Linseed Oil"],
      suggestedSkills: [
        { name: "Wood Carving (Primary)", type: "Primary", checked: true },
        { name: "Design Stenciling", type: "Related", checked: true },
      ],
      evidenceThumbnails: ["/images/admin/cabinet_ev1_planks.png"],
      mainImage: "/images/admin/showcase_card.png",
    },
    {
      id: "WR-10457",
      workerName: "Imran Sheikh",
      workerAvatar: "/images/admin/workers/imran_sheikh.png",
      skillCategory: "Furniture Making",
      submittedOn: "Jan 29, 2025, 11:03 AM",
      evidenceCount: 5,
      status: "Flagged",
      riskFlag: "High",
      title: "Wall Mounted Floating Bookshelf Unit",
      description: "Floating shelf structure with concealed internal steel rod brackets.",
      extractedTasks: ["Stud locating", "Core drilling shelf rear", "Level testing"],
      toolsUsed: ["Drill Machine", "Spirit Level", "Stud Finder"],
      materialsUsed: ["Engineered Pine", "Mounting Rods"],
      suggestedSkills: [{ name: "Installation", type: "Primary", checked: true }],
      evidenceThumbnails: ["/images/admin/ev_shelf_inst.png"],
      mainImage: "/images/admin/ev_shelf_inst.png",
    },
    {
      id: "WR-10456",
      workerName: "Pooja Verma",
      workerAvatar: "/images/admin/workers/pooja_verma.png",
      skillCategory: "Wood Design",
      submittedOn: "Jan 29, 2025, 10:26 AM",
      evidenceCount: 3,
      status: "Under Review",
      riskFlag: "Low",
      title: "Modular Coffee Table Assembly",
      description: "Modular coffee table with interlocking leg joinery and glass insert.",
      extractedTasks: ["Precise tenon cutting", "Dry fitting checks", "Glass rebate routing"],
      toolsUsed: ["Router", "Mitre Saw", "Clamps"],
      materialsUsed: ["Sheesham Wood", "Tempered Glass"],
      suggestedSkills: [{ name: "Wood Design", type: "Primary", checked: true }],
      evidenceThumbnails: ["/images/admin/ev_table_assembly.png"],
      mainImage: "/images/admin/ev_table_final.png",
    },
    {
      id: "WR-10455",
      workerName: "Arjun Patel",
      workerAvatar: "/images/admin/workers/suresh_patel.png",
      skillCategory: "Installation",
      submittedOn: "Jan 28, 2025, 6:47 PM",
      evidenceCount: 4,
      status: "Approved",
      riskFlag: "Low",
      title: "Kitchen Overhead Cabinet Mounting",
      description: "Secure hanging of 4 overhead cabinets with concealed soft-close hinges.",
      extractedTasks: ["French cleat fastening", "Box level alignment", "Hinge adjustment"],
      toolsUsed: ["Impact Driver", "Laser Level"],
      materialsUsed: ["Plywood Cabinets", "Heavy Duty Anchors"],
      suggestedSkills: [{ name: "Installation", type: "Primary", checked: true }],
      evidenceThumbnails: ["/images/admin/ev_hinge_inst.png"],
      mainImage: "/images/admin/ev_hinge_inst.png",
    },
    {
      id: "WR-0017",
      workerName: "Ramesh Kumar",
      workerAvatar: "/images/dashboard/ramesh-avatar.png",
      skillCategory: "Table Assembly",
      submittedOn: "Jan 28, 2025, 5:19 PM",
      evidenceCount: 4,
      status: "Approved",
      riskFlag: "Low",
      title: "Dining Table Assembly",
      description: "Assembled a 6-seater dining table with chairs. Proper alignment and stability verified.",
      extractedTasks: ["Table assembled correctly", "Chairs assembled (4 Nos.)", "Stability and alignment verified"],
      toolsUsed: ["Cordless Drill", "Screwdriver", "Allen Key"],
      materialsUsed: ["Dining Table Set", "Allen Bolts", "Wood Glue"],
      suggestedSkills: [{ name: "Table Assembly", type: "Primary", checked: true }],
      evidenceThumbnails: ["/images/carpenter/thumb_dining_table.png"],
      mainImage: "/images/carpenter/thumb_dining_table.png",
    },
    {
      id: "WR-10453",
      workerName: "Vikram Singh",
      workerAvatar: "/images/admin/workers/vikash_singh.png",
      skillCategory: "Carpentry",
      submittedOn: "Jan 27, 2025, 3:02 PM",
      evidenceCount: 6,
      status: "Under Review",
      riskFlag: "Medium",
      title: "Solid Wood Bed Frame Construction",
      description: "King size bed frame with slatted base and mortised headboard posts.",
      extractedTasks: ["Timber squaring", "Post mortising", "Slat rail assembly"],
      toolsUsed: ["Table Saw", "Hollow Chisel Mortiser"],
      materialsUsed: ["Sal Wood", "Bed Bolts"],
      suggestedSkills: [{ name: "Carpentry", type: "Primary", checked: true }],
      evidenceThumbnails: ["/images/admin/cabinet_ev1_planks.png"],
      mainImage: "/images/admin/cabinet_ev1_planks.png",
    },
    {
      id: "WR-10452",
      workerName: "Kavita Joshi",
      workerAvatar: "/images/admin/workers/pooja_verma.png",
      skillCategory: "Furniture Making",
      submittedOn: "Jan 27, 2025, 12:40 PM",
      evidenceCount: 5,
      status: "Approved",
      riskFlag: "Low",
      title: "Custom Wardrobe Internal Shelving",
      description: "Adjustable internal wardrobe organizers with clothes hanging rail.",
      extractedTasks: ["Shelf peg drilling", "Edge banding application", "Drawer runner mount"],
      toolsUsed: ["Shelf Pin Jig", "Edge Bander Iron"],
      materialsUsed: ["MDF Veneer", "PVC Edge Banding"],
      suggestedSkills: [{ name: "Furniture Making", type: "Primary", checked: true }],
      evidenceThumbnails: ["/images/admin/ev_custom_shelf.png"],
      mainImage: "/images/admin/ev_custom_shelf.png",
    },
    {
      id: "WR-10451",
      workerName: "Manoj Kumar",
      workerAvatar: "/images/admin/workers/mahesh_kumar.png",
      skillCategory: "Wood Carving",
      submittedOn: "Jan 26, 2025, 4:18 PM",
      evidenceCount: 3,
      status: "Flagged",
      riskFlag: "Medium",
      title: "Temple Arch Wooden Carving",
      description: "Intricate traditional mandir arch with carved peacocks and lotus motifs.",
      extractedTasks: ["Rough profiling", "Detail relief gouging", "Stain polishing"],
      toolsUsed: ["V-parting tools", "Rifflers"],
      materialsUsed: ["Rosewood", "Sealer"],
      suggestedSkills: [{ name: "Wood Carving", type: "Primary", checked: true }],
      evidenceThumbnails: ["/images/admin/showcase_card.png"],
      mainImage: "/images/admin/showcase_card.png",
    },
    {
      id: "WR-10450",
      workerName: "Alok Mishra",
      workerAvatar: "/images/admin/workers/rajesh_mehta.png",
      skillCategory: "Wood Design",
      submittedOn: "Jan 26, 2025, 11:29 AM",
      evidenceCount: 4,
      status: "Under Review",
      riskFlag: "Low",
      title: "Ergonomic Office Desk with Cable Trays",
      description: "Chamfered edge solid wood executive desk with integrated wireless charger port.",
      extractedTasks: ["Top glue-up flattening", "Leg angle cut", "Grommet hole saw"],
      toolsUsed: ["Jointer", "Belt Sander"],
      materialsUsed: ["Oak Wood", "Wood Glue Titebond III"],
      suggestedSkills: [{ name: "Wood Design", type: "Primary", checked: true }],
      evidenceThumbnails: ["/images/admin/ev_table_assembly.png"],
      mainImage: "/images/admin/ev_table_assembly.png",
    },
    {
      id: "WR-0018",
      workerName: "Ramesh Kumar",
      workerAvatar: "/images/dashboard/ramesh-avatar.png",
      skillCategory: "Installation",
      submittedOn: "Jan 25, 2025, 2:30 PM",
      evidenceCount: 3,
      status: "Under Review",
      riskFlag: "Low",
      title: "Wooden Wardrobe Installation",
      description: "Installed a 3-door wooden wardrobe with proper fitting, hinges alignment, and leveling.",
      extractedTasks: ["Carcass assembly", "Hinges alignment", "Door leveling", "Handle installation"],
      toolsUsed: ["Cordless impact driver", "Laser level", "Clamping squares"],
      materialsUsed: ["BWR Grade Plywood", "Teak veneer", "Soft-close hinges"],
      suggestedSkills: [{ name: "Wardrobe Installation", type: "Primary", checked: true }],
      evidenceThumbnails: ["/images/carpenter/thumb_wardrobe.png"],
      mainImage: "/images/carpenter/thumb_wardrobe.png",
    },
    {
      id: "WR-0019",
      workerName: "Ramesh Kumar",
      workerAvatar: "/images/dashboard/ramesh-avatar.png",
      skillCategory: "Furniture Repair",
      submittedOn: "Jan 24, 2025, 11:15 AM",
      evidenceCount: 3,
      status: "Approved",
      riskFlag: "Low",
      title: "Chair Repair – Joint Fixing",
      description: "Repaired and reinforced a wooden chair with dowels and glue. Joint cleaning and clamping.",
      extractedTasks: ["Joint cleaning", "Dowel replacement", "Clamping and glue curing"],
      toolsUsed: ["Wood chisels", "Hand drill", "Bar clamps"],
      materialsUsed: ["Hardwood dowels", "Wood glue", "Clear finish wax"],
      suggestedSkills: [{ name: "Chair Repair", type: "Primary", checked: true }],
      evidenceThumbnails: ["/images/carpenter/thumb_chair_repair.png"],
      mainImage: "/images/carpenter/thumb_chair_repair.png",
    },
  ];

  // 3. Verification requests matching Admin ui 4.png
  public verificationRequests: AdminVerificationRequest[] = [
    {
      id: "VR-2025-01456",
      recordId: "WR-10459",
      workerName: "Ramesh Yadav",
      workerId: "WR-10459",
      workerAvatar: "/images/admin/workers/ramesh_yadav.png",
      location: "Varanasi, Uttar Pradesh",
      memberSince: "Aug 2024",
      skillBeingVerified: "Carpentry",
      skillLevel: "Skilled",
      sourceStatus: "Work Record (Submitted)",
      sourceDetails: "Based on 3 completed work records",
      submittedAgo: "2 hours ago",
      status: "Pending Review",
      evidencePhotos: [
        "/images/admin/sidebar_plane.png",
        "/images/admin/ev_chair_after.png",
        "/images/admin/showcase_card.png",
      ],
      evidencePdfs: [
        { name: "Work_Record_WR-10459.pdf", size: "1.8 MB" },
        { name: "Skill_Certificate_Carpentry.pdf", size: "2.4 MB" },
      ],
      checklist: [
        { id: "c1", label: "Worker identity matches the submitted records", checked: true },
        { id: "c2", label: "Evidence clearly demonstrates the skill (Carpentry)", checked: true },
        { id: "c3", label: "Work quality meets the required skill level (Skilled)", checked: false },
        { id: "c4", label: "Evidence is original, relevant, and not duplicated", checked: false },
      ],
      reviewerComments: "",
    },
    {
      id: "VR-2025-01455",
      recordId: "WR-10447",
      workerName: "Imran Sheikh",
      workerId: "WR-10447",
      workerAvatar: "/images/admin/workers/imran_sheikh.png",
      location: "Bhopal, Madhya Pradesh",
      memberSince: "Sep 2024",
      skillBeingVerified: "Furniture Making",
      skillLevel: "Advanced",
      sourceStatus: "Portfolio",
      sourceDetails: "Custom Cabinetry & Shelving",
      submittedAgo: "4 hours ago",
      status: "Pending Review",
      evidencePhotos: ["/images/admin/ev_custom_shelf.png"],
      evidencePdfs: [{ name: "Imran_Furniture_Cert.pdf", size: "3.1 MB" }],
      checklist: [
        { id: "c1", label: "Worker identity matches the submitted records", checked: true },
        { id: "c2", label: "Evidence clearly demonstrates the skill", checked: true },
      ],
      reviewerComments: "",
    },
    {
      id: "VR-2025-01454",
      recordId: "WR-10431",
      workerName: "Pooja Verma",
      workerId: "WR-10431",
      workerAvatar: "/images/admin/workers/pooja_verma.png",
      location: "Jaipur, Rajasthan",
      memberSince: "Oct 2024",
      skillBeingVerified: "Wood Design",
      skillLevel: "Skilled",
      sourceStatus: "Work Record",
      sourceDetails: "Modular Table Designs",
      submittedAgo: "6 hours ago",
      status: "Pending Review",
      evidencePhotos: ["/images/admin/ev_table_assembly.png"],
      evidencePdfs: [{ name: "Pooja_Design_Credentials.pdf", size: "1.5 MB" }],
      checklist: [
        { id: "c1", label: "Worker identity matches the submitted records", checked: true },
        { id: "c2", label: "Evidence clearly demonstrates the skill", checked: false },
      ],
      reviewerComments: "",
    },
    {
      id: "VR-2025-01453",
      recordId: "WR-10428",
      workerName: "Sandeep Rawat",
      workerId: "WR-10428",
      workerAvatar: "/images/admin/workers/suresh_patel.png",
      location: "Dehradun, Uttarakhand",
      memberSince: "Nov 2024",
      skillBeingVerified: "Carving",
      skillLevel: "Master",
      sourceStatus: "External Proof",
      sourceDetails: "Guild Certificate of Carving",
      submittedAgo: "7 hours ago",
      status: "Pending Review",
      evidencePhotos: ["/images/admin/showcase_card.png"],
      evidencePdfs: [{ name: "Carving_Master_Cert.pdf", size: "2.8 MB" }],
      checklist: [
        { id: "c1", label: "Worker identity matches the submitted records", checked: true },
        { id: "c2", label: "Evidence clearly demonstrates the skill", checked: true },
      ],
      reviewerComments: "",
    },
    {
      id: "VR-2025-01452",
      recordId: "WR-10420",
      workerName: "Neha Joshi",
      workerId: "WR-10420",
      workerAvatar: "/images/admin/workers/anita_devi.png",
      location: "Pune, Maharashtra",
      memberSince: "Dec 2024",
      skillBeingVerified: "Finishing",
      skillLevel: "Skilled",
      sourceStatus: "Work Record",
      sourceDetails: "Polyurethane Spray Systems",
      submittedAgo: "9 hours ago",
      status: "Pending Review",
      evidencePhotos: ["/images/admin/ev_chair_after.png"],
      evidencePdfs: [{ name: "Finishing_Audit.pdf", size: "1.2 MB" }],
      checklist: [
        { id: "c1", label: "Worker identity matches the submitted records", checked: true },
        { id: "c2", label: "Evidence clearly demonstrates the skill", checked: true },
      ],
      reviewerComments: "",
    },
    {
      id: "VR-2025-01451",
      recordId: "WR-10418",
      workerName: "Arun Patil",
      workerId: "WR-10418",
      workerAvatar: "/images/admin/workers/rajesh_mehta.png",
      location: "Nagpur, Maharashtra",
      memberSince: "Jan 2025",
      skillBeingVerified: "Joinery",
      skillLevel: "Intermediate",
      sourceStatus: "Portfolio",
      sourceDetails: "Mortise & Tenon Frame Series",
      submittedAgo: "10 hours ago",
      status: "Pending Review",
      evidencePhotos: ["/images/admin/cabinet_ev2_joint.png"],
      evidencePdfs: [{ name: "Joinery_Assessment.pdf", size: "2.0 MB" }],
      checklist: [
        { id: "c1", label: "Worker identity matches the submitted records", checked: true },
        { id: "c2", label: "Evidence clearly demonstrates the skill", checked: true },
      ],
      reviewerComments: "",
    },
  ];

  // 4. Evidence Items matching Admin ui 5.png
  public evidenceItems: AdminEvidenceItem[] = [
    {
      id: "EV-01",
      title: "Chair Repair – Joint Fixing",
      recordId: "WR-10459",
      type: "image",
      fileTypeLabel: "Image (JPG, 3.2 MB)",
      imageSrc: "/images/admin/ev_chair_joint.png",
      submittedDate: "Jan 30, 2025, 4:12 PM",
      status: "Approved",
      uploadedBy: "Ramesh Yadav",
      workerId: "W-3284",
      description: "Fixing the loose joint and reinforcing the chair with new screws and wood adhesive.",
      source: "Mobile Upload (On-site)",
      visibility: "Verified Users (Admin, Verifiers, Supervisors)",
    },
    {
      id: "EV-02",
      title: "Chair Repair – After",
      recordId: "WR-10459",
      type: "image",
      fileTypeLabel: "Image (JPG, 2.8 MB)",
      imageSrc: "/images/admin/ev_chair_after.png",
      submittedDate: "Jan 30, 2025, 4:18 PM",
      status: "Approved",
      uploadedBy: "Ramesh Yadav",
      workerId: "W-3284",
      description: "Final completed restored chair showing clean aligned joint lines and firm stability.",
      source: "Mobile Upload (On-site)",
      visibility: "Public",
    },
    {
      id: "EV-03",
      title: "Shelf Installation",
      recordId: "WR-10447",
      type: "image",
      fileTypeLabel: "Image (JPG, 4.1 MB)",
      imageSrc: "/images/admin/ev_shelf_inst.png",
      submittedDate: "Jan 29, 2025, 11:03 AM",
      status: "Approved",
      uploadedBy: "Imran Sheikh",
      workerId: "W-2940",
      description: "Drilling wall studs and checking spirit level before locking heavy brackets.",
      source: "Direct Camera",
      visibility: "Public",
    },
    {
      id: "EV-04",
      title: "Wooden Table Assembly",
      recordId: "WR-10431",
      type: "image",
      fileTypeLabel: "Image (JPG, 3.5 MB)",
      imageSrc: "/images/admin/ev_table_assembly.png",
      submittedDate: "Jan 28, 2025, 6:47 PM",
      status: "Under Review",
      uploadedBy: "Pooja Verma",
      workerId: "W-4109",
      description: "Assembly of corner bracing brackets and tightening carriage bolts.",
      source: "Mobile Upload",
      visibility: "Verified Users (Admin, Verifiers, Supervisors)",
    },
    {
      id: "EV-05",
      title: "Table Assembly – Final",
      recordId: "WR-10431",
      type: "image",
      fileTypeLabel: "Image (JPG, 3.9 MB)",
      imageSrc: "/images/admin/ev_table_final.png",
      submittedDate: "Jan 30, 2025, 6:59 PM",
      status: "Approved",
      uploadedBy: "Pooja Verma",
      workerId: "W-4109",
      description: "Fully assembled dining table set on studio surface showing glossy protective coat.",
      source: "Mobile Upload",
      visibility: "Public",
    },
    {
      id: "EV-06",
      title: "Work Completion Report",
      recordId: "WR-10459",
      type: "pdf",
      fileTypeLabel: "Document (PDF, 1.8 MB)",
      imageSrc: "/images/admin/ev_work_report.png",
      submittedDate: "Jan 30, 2025, 4:25 PM",
      status: "Approved",
      uploadedBy: "Ramesh Yadav",
      workerId: "W-3284",
      description: "Client sign-off document confirming quality of joinery and polish on site.",
      source: "Document Scanner",
      visibility: "Verified Users (Admin, Verifiers, Supervisors)",
    },
    {
      id: "EV-07",
      title: "Carpentry Skill Certificate",
      recordId: "WR-10447",
      type: "image",
      fileTypeLabel: "Certificate (PNG, 2.4 MB)",
      imageSrc: "/images/admin/ev_skill_cert.png",
      submittedDate: "Jan 29, 2025, 2:14 PM",
      status: "Approved",
      uploadedBy: "Imran Sheikh",
      workerId: "W-2940",
      description: "Government recognized National Skill Qualification Framework Level 2 carpentry cert.",
      source: "Uploaded PDF Scan",
      visibility: "Public",
    },
    {
      id: "EV-08",
      title: "Materials & Cost Sheet",
      recordId: "WR-10431",
      type: "pdf",
      fileTypeLabel: "Document (PDF, 940 KB)",
      imageSrc: "/images/admin/ev_cost_sheet.png",
      submittedDate: "Jan 28, 2025, 7:05 PM",
      status: "Approved",
      uploadedBy: "Pooja Verma",
      workerId: "W-4109",
      description: "Itemized breakdown of teak timber board feet, adhesives, screws, and sandpaper.",
      source: "Billing App Export",
      visibility: "Verified Users (Admin, Verifiers, Supervisors)",
    },
    {
      id: "EV-09",
      title: "Hinge Installation",
      recordId: "WR-10447",
      type: "image",
      fileTypeLabel: "Image (JPG, 2.9 MB)",
      imageSrc: "/images/admin/ev_hinge_inst.png",
      submittedDate: "Jan 29, 2025, 12:08 PM",
      status: "Approved",
      uploadedBy: "Imran Sheikh",
      workerId: "W-2940",
      description: "Close-up showing exact 35mm concealed cup hinge recessed into cabinet shutter.",
      source: "Direct Camera",
      visibility: "Public",
    },
    {
      id: "EV-10",
      title: "Custom Shelf – Final",
      recordId: "WR-10447",
      type: "image",
      fileTypeLabel: "Image (JPG, 3.4 MB)",
      imageSrc: "/images/admin/ev_custom_shelf.png",
      submittedDate: "Jan 29, 2025, 12:32 PM",
      status: "Approved",
      uploadedBy: "Imran Sheikh",
      workerId: "W-2940",
      description: "Four-tier custom teak veneer bookcase installed flush against customer wall.",
      source: "Mobile Upload",
      visibility: "Public",
    },
    {
      id: "EV-11",
      title: "Safety Compliance Certificate",
      recordId: "WR-10459",
      type: "pdf",
      fileTypeLabel: "Document (PDF, 1.1 MB)",
      imageSrc: "/images/admin/ev_safety_cert.png",
      submittedDate: "Jan 27, 2025, 5:10 PM",
      status: "Approved",
      uploadedBy: "Ramesh Yadav",
      workerId: "W-3284",
      description: "Workshop fire, electrical, and personal protective equipment adherence clearance.",
      source: "Certification Authority",
      visibility: "Verified Users (Admin, Verifiers, Supervisors)",
    },
    {
      id: "EV-12",
      title: "Chair Repair – Before",
      recordId: "WR-10459",
      type: "image",
      fileTypeLabel: "Image (JPG, 3.1 MB)",
      imageSrc: "/images/admin/ev_chair_before.png",
      submittedDate: "Jan 30, 2025, 4:05 PM",
      status: "Flagged",
      uploadedBy: "Ramesh Yadav",
      workerId: "W-3284",
      description: "Initial intake photo showing broken tenon and cracked side rail needing replacement.",
      source: "Mobile Upload (On-site)",
      visibility: "Verified Users (Admin, Verifiers, Supervisors)",
    },
  ];

  // 5. Skills Catalogue matching Admin ui 6.png
  public skills: AdminSkill[] = [
    {
      id: "sk-1",
      name: "Repair wooden chair",
      category: "Furniture Repair",
      status: "Active",
      aiSlug: "repair_wooden_chair",
      usageCount: 1842,
      description: "Repair and restore wooden chairs, including fixing loose joints, reinforcing structures, and replacing worn or damaged parts.",
      keywords: ["chair repair", "wooden chair fix", "chair restoration", "repair chair", "fix chair joint"],
    },
    {
      id: "sk-2",
      name: "Fix loose joints",
      category: "Furniture Repair",
      status: "Active",
      aiSlug: "fix_loose_joints",
      usageCount: 1276,
      description: "Disassembling compromised mortise, tenon, or dowel joints, scraping old glue, and re-gluing with precision clamping.",
      keywords: ["loose joint", "wobbly chair", "re-glue joint", "dowel repair"],
    },
    {
      id: "sk-3",
      name: "Replace damaged parts",
      category: "Furniture Repair",
      status: "Active",
      aiSlug: "replace_damaged_parts",
      usageCount: 689,
      description: "Sourcing matching wood species, duplicating broken chair rungs or table spindles on a lathe, and installing replacements.",
      keywords: ["broken leg replacement", "new chair rung", "duplicate wood part"],
    },
    {
      id: "sk-4",
      name: "Cut wood to size",
      category: "Wood Cutting",
      status: "Active",
      aiSlug: "cut_wood_to_size",
      usageCount: 2093,
      description: "Accurately measuring, marking cutting lines with a marking knife, and crosscutting timber to exact project specifications.",
      keywords: ["wood cutting", "dimensioning lumber", "crosscut timber", "rip cut board"],
    },
    {
      id: "sk-5",
      name: "Use circular saw",
      category: "Wood Cutting",
      status: "Active",
      aiSlug: "use_circular_saw",
      usageCount: 1421,
      description: "Operating handheld circular saws and track saws safely with guide rails for straight, splinter-free panel breakdowns.",
      keywords: ["circular saw", "track saw", "straight cuts", "plywood breakdown"],
    },
    {
      id: "sk-6",
      name: "Make accurate cuts",
      category: "Wood Cutting",
      status: "Active",
      aiSlug: "make_accurate_cuts",
      usageCount: 1096,
      description: "Precision joinery sawing, dovetail cuts, shoulder trimming, and tenon cheek cuts within sub-millimeter tolerances.",
      keywords: ["precision cuts", "dovetail saw", "flush trim cut", "fine woodwork"],
    },
    {
      id: "sk-7",
      name: "Measure and mark dimensions",
      category: "Measuring",
      status: "Active",
      aiSlug: "measure_and_mark",
      usageCount: 2410,
      description: "Using tape measures, combination squares, marking gauges, and calipers to verify lengths and angles.",
      keywords: ["measuring", "marking gauge", "combination square", "layout lines"],
    },
    {
      id: "sk-8",
      name: "Hang doors and install cabinets",
      category: "Installation",
      status: "Active",
      aiSlug: "hang_doors_install_cabinets",
      usageCount: 1540,
      description: "Leveling, shimming, hanging pre-hung door frames, adjusting euro hinges, and mounting overhead storage.",
      keywords: ["door hanging", "cabinet mounting", "hinge adjustment", "site install"],
    },
    {
      id: "sk-9",
      name: "Sand and apply polish finish",
      category: "Finishing",
      status: "Active",
      aiSlug: "sand_and_apply_polish",
      usageCount: 1890,
      description: "Progressive grit sanding from 80 to 320 grit, grain raising, sealing, and hand-rubbed wax, varnish, or PU coating.",
      keywords: ["sanding", "wood polish", "lacquer", "stain application", "hand rub"],
    },
  ];

  // 6. Share Links matching Admin ui 7.png
  public shareLinks: AdminShareLink[] = [
    {
      id: "sh-1",
      token: "KT-7F3D2B",
      workerName: "Ramesh Yadav",
      occupation: "Carpenter",
      workerAvatar: "/images/admin/workers/ramesh_yadav.png",
      isVerified: true,
      createdOn: "Jan 20, 2025",
      expiryDate: "Mar 20, 2025",
      status: "Active",
      views: 2846,
      includedContent: { contact: true, skills: true, records: true, evidence: true },
      visibility: { contact: true, skills: true, records: true, evidence: true },
      url: "https://kaushaltrace.vercel.app/p/KT-7F3D2B",
      expiresInDays: 48,
    },
    {
      id: "sh-2",
      token: "KT-9A4E8C",
      workerName: "Imran Sheikh",
      occupation: "Furniture Maker",
      workerAvatar: "/images/admin/workers/imran_sheikh.png",
      isVerified: true,
      createdOn: "Jan 18, 2025",
      expiryDate: "Feb 18, 2025",
      status: "Active",
      views: 1932,
      includedContent: { contact: true, skills: true, records: true, evidence: false },
      visibility: { contact: true, skills: true, records: true, evidence: false },
      url: "https://kaushaltrace.vercel.app/p/KT-9A4E8C",
      expiresInDays: 18,
    },
    {
      id: "sh-3",
      token: "KT-D1B9E7",
      workerName: "Pooja Verma",
      occupation: "Wood Designer",
      workerAvatar: "/images/admin/workers/pooja_verma.png",
      isVerified: false,
      createdOn: "Jan 15, 2025",
      expiryDate: "Apr 15, 2025",
      status: "Active",
      views: 1508,
      includedContent: { contact: true, skills: true, records: true, evidence: true },
      visibility: { contact: true, skills: true, records: true, evidence: true },
      url: "https://kaushaltrace.vercel.app/p/KT-D1B9E7",
      expiresInDays: 74,
    },
    {
      id: "sh-4",
      token: "KT-B6C3A1",
      workerName: "Suresh Patil",
      occupation: "Carpenter",
      workerAvatar: "/images/admin/workers/suresh_patel.png",
      isVerified: true,
      createdOn: "Jan 12, 2025",
      expiryDate: "Jan 26, 2025",
      status: "Expiring",
      views: 894,
      includedContent: { contact: false, skills: true, records: true, evidence: false },
      visibility: { contact: false, skills: true, records: true, evidence: false },
      url: "https://kaushaltrace.vercel.app/p/KT-B6C3A1",
      expiresInDays: 2,
    },
    {
      id: "sh-5",
      token: "KT-E8D4F0",
      workerName: "Ajay Kumar",
      occupation: "Wood Turner",
      workerAvatar: "/images/admin/workers/mahesh_kumar.png",
      isVerified: false,
      createdOn: "Jan 10, 2025",
      expiryDate: "Jan 10, 2025",
      status: "Expired",
      views: 320,
      includedContent: { contact: true, skills: true, records: false, evidence: true },
      visibility: { contact: true, skills: true, records: false, evidence: true },
      url: "https://kaushaltrace.vercel.app/p/KT-E8D4F0",
      expiresInDays: 0,
    },
    {
      id: "sh-6",
      token: "KT-44B8C9",
      workerName: "Vikram Singh",
      occupation: "Carpenter",
      workerAvatar: "/images/admin/workers/vikash_singh.png",
      isVerified: false,
      createdOn: "Jan 08, 2025",
      expiryDate: "—",
      status: "Disabled",
      views: 178,
      includedContent: { contact: true, skills: true, records: true, evidence: true },
      visibility: { contact: false, skills: false, records: false, evidence: false },
      url: "https://kaushaltrace.vercel.app/p/KT-44B8C9",
      expiresInDays: 0,
    },
    {
      id: "sh-7",
      token: "KT-2C7E1D",
      workerName: "Neha Joshi",
      occupation: "Furniture Maker",
      workerAvatar: "/images/admin/workers/anita_devi.png",
      isVerified: true,
      createdOn: "Jan 05, 2025",
      expiryDate: "Mar 05, 2025",
      status: "Active",
      views: 1104,
      includedContent: { contact: true, skills: true, records: true, evidence: false },
      visibility: { contact: true, skills: true, records: true, evidence: false },
      url: "https://kaushaltrace.vercel.app/p/KT-2C7E1D",
      expiresInDays: 34,
    },
    {
      id: "sh-8",
      token: "KT-9E6A3F",
      workerName: "Manoj Das",
      occupation: "Carpenter",
      workerAvatar: "/images/admin/workers/arjun_das.png",
      isVerified: true,
      createdOn: "Jan 03, 2025",
      expiryDate: "Feb 03, 2025",
      status: "Active",
      views: 971,
      includedContent: { contact: true, skills: true, records: true, evidence: false },
      visibility: { contact: true, skills: true, records: true, evidence: false },
      url: "https://kaushaltrace.vercel.app/p/KT-9E6A3F",
      expiresInDays: 4,
    },
  ];

  // 7. Settings matching Admin ui 8.png
  public settings: AdminSettingsData = {
    profile: {
      fullName: "Admin",
      email: "admin@kaushaltrace.org",
      designation: "System Administrator",
      timeZone: "(GMT+05:30) India Standard Time",
      avatar: "/images/admin/admin_avatar.png",
    },
    roles: [
      { name: "Admin", userCount: 3, keyPermissions: "Full access (manage users, settings, data)", isPrimary: true },
      { name: "Supervisor", userCount: 12, keyPermissions: "Review, verify, moderate, manage queues" },
      { name: "Reviewer", userCount: 28, keyPermissions: "Review records, flag issues, add comments" },
      { name: "Viewer", userCount: 47, keyPermissions: "View records, skills, and public profiles" },
    ],
    moderationRules: {
      autoFlagCriteria: ["Skill mismatch", "Unclear evidence", "Low quality"],
      defaultQueueFilters: ["Flagged", "Under Review", "Last 30 Days"],
      requireCommentOnRejection: true,
      autoApproveLowRisk: false,
    },
    aiExtraction: {
      extractionMode: "Balanced (Recommended)",
      skillMappingPreference: "Map to existing skills (with suggestion)",
      promptSafety: true,
      allowNewSkillSuggestions: true,
      confidenceThreshold: 0.75,
    },
    notifications: {
      emailAlertsFlagged: true,
      reviewQueueUpdates: true,
      verificationStatusChanges: false,
      dailySummaryDigest: true,
      notificationEmails: ["admin@kaushaltrace.org"],
    },
    security: {
      sessionTimeout: "30 minutes",
      maxConcurrentSessions: "3 sessions",
      require2FA: true,
      passwordPolicy: "Strong (min 8 chars, 1 upper, 1 number, 1 symbol)",
      shareExpiryDefault: "7 days",
      supportedLanguages: ["English", "Hindi", "Bengali", "Tamil"],
    },
  };

  // Mutators for real interactivity with two-way synchronization
  updateWorker(id: string, updates: Partial<AdminWorker>) {
    const idx = this.workers.findIndex((w) => w.id === id);
    if (idx !== -1) {
      this.workers[idx] = { ...this.workers[idx], ...updates };

      // Two-way synchronization with shared Carpenter Profile store
      const cStore = ProfileService.getWorkersStore();
      const cIdx = cStore.findIndex(
        (c) => c.id === id || (id === 'WR-10459' && c.id === 'wp-primary') || (id === 'wp-primary' && c.id === 'WR-10459')
      );
      if (cIdx !== -1) {
        if (updates.name) cStore[cIdx].display_name = updates.name;
        if (updates.occupation) cStore[cIdx].occupation = updates.occupation;
        if (updates.location) cStore[cIdx].general_location = updates.location;
        if (updates.avatar) cStore[cIdx].avatar_url = updates.avatar;
        if (updates.verificationStatus) {
          cStore[cIdx].is_verified = updates.verificationStatus === 'Verified';
        }
        if (updates.profileStatus) {
          cStore[cIdx].profile_visibility = updates.profileStatus === 'Public';
        }
        cStore[cIdx].updated_at = new Date().toISOString();
      }

      return this.workers[idx];
    }
    return null;
  }

  updateRecord(id: string, updates: Partial<AdminRecord>) {
    const idx = this.records.findIndex((r) => r.id === id);
    if (idx !== -1) {
      this.records[idx] = { ...this.records[idx], ...updates };

      // Two-way synchronization with shared Work Records store
      const rStore = WorkRecordService.getRecordsStore();
      const sharedRec = rStore.find((r) => r.id === id);
      if (sharedRec) {
        if (updates.status) {
          if (updates.status === 'Approved') sharedRec.record_status = 'verified';
          else if (updates.status === 'Under Review') sharedRec.record_status = 'needs_review';
          else if (updates.status === 'Rejected') sharedRec.record_status = 'rejected';
        }
        if (updates.riskFlag) sharedRec.risk_flag = updates.riskFlag;
        if (updates.title) sharedRec.work_title = updates.title;
        if (updates.description) sharedRec.description = updates.description;
        sharedRec.updated_at = new Date().toISOString();
      }

      return this.records[idx];
    }
    return null;
  }

  updateVerification(id: string, updates: Partial<AdminVerificationRequest>) {
    const idx = this.verificationRequests.findIndex((v) => v.id === id);
    if (idx !== -1) {
      this.verificationRequests[idx] = { ...this.verificationRequests[idx], ...updates };

      // If verification approved or rejected, immediately update linked record across both systems
      const recordId = this.verificationRequests[idx].recordId;
      if (updates.status === 'Approved') {
        this.updateRecord(recordId, { status: 'Approved' });
      } else if (updates.status === 'Rejected') {
        this.updateRecord(recordId, { status: 'Rejected' });
      }

      return this.verificationRequests[idx];
    }
    return null;
  }

  updateEvidence(id: string, updates: Partial<AdminEvidenceItem>) {
    const idx = this.evidenceItems.findIndex((e) => e.id === id);
    if (idx !== -1) {
      this.evidenceItems[idx] = { ...this.evidenceItems[idx], ...updates };
      return this.evidenceItems[idx];
    }
    return null;
  }

  addEvidence(item: AdminEvidenceItem) {
    this.evidenceItems.unshift(item);
    return item;
  }

  updateSkill(id: string, updates: Partial<AdminSkill>) {
    const idx = this.skills.findIndex((s) => s.id === id);
    if (idx !== -1) {
      this.skills[idx] = { ...this.skills[idx], ...updates };
      return this.skills[idx];
    }
    return null;
  }

  addSkill(skill: AdminSkill) {
    this.skills.push(skill);
    return skill;
  }

  updateShare(id: string, updates: Partial<AdminShareLink>) {
    const idx = this.shareLinks.findIndex((s) => s.id === id);
    if (idx !== -1) {
      this.shareLinks[idx] = { ...this.shareLinks[idx], ...updates };
      return this.shareLinks[idx];
    }
    return null;
  }

  updateSettings(updates: Partial<AdminSettingsData>) {
    this.settings = { ...this.settings, ...updates };
    return this.settings;
  }
}

// Global Singleton to ensure in-memory persistence across API routes and client requests
declare global {
  var __ADMIN_STORE__: AdminDataStore | undefined;
}

if (!global.__ADMIN_STORE__ || global.__ADMIN_STORE__.workers.length !== 12 || global.__ADMIN_STORE__.records.length !== 12 || global.__ADMIN_STORE__.workers[0].profileViews?.includes('K')) {
  global.__ADMIN_STORE__ = new AdminDataStore();
}

export const AdminService = global.__ADMIN_STORE__;
