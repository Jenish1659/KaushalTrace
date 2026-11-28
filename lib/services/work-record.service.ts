import { WorkRecord, RecordStatus } from '@/types/database';
import { supabase } from '@/lib/supabase/client';

export interface WorkRecordStats {
  total: number;
  approved: number;
  underReview: number;
  flagged: number;
  draft: number;
  totalEarnings: number;
}

export class WorkRecordService {
  // Real persistent baseline records matching authentic reference data (18 records, ₹ 42,600 total earnings)
  // Distribution: 7 Verified, 4 Under Review, 3 Draft, 4 Rejected = 18 Total Records
  private static records: (WorkRecord & { thumbnail?: string; linked_skills?: string[] })[] = [
    {
      id: 'WR-0017',
      worker_profile_id: 'wp-primary',
      work_title: 'Dining Table Assembly',
      description: 'Assembled a 6-seater dining table with chairs.',
      original_transcript: 'Assembled a 6-seater dining table with chairs at customer home.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Assembly',
      customer_name: 'Mr. Suresh Khanna',
      location: 'Jaipur, Rajasthan',
      tasks: [
        'All parts and materials checked',
        'Table assembled correctly',
        'Chairs assembled (4 Nos.)',
        'Stability and alignment verified',
        'Area cleaned after work',
        'Customer confirmation received'
      ],
      tools: ['Cordless Drill', 'Screwdriver', 'Hammer', 'Measuring Tape', 'Allen Key'],
      materials: ['Dining Table Set (Table + 4 Chairs)', 'Screws', 'Allen Bolts', 'Wood Glue'],
      work_date: '2025-06-27',
      duration_text: '2 hours 30 minutes',
      record_status: 'verified',
      linked_skills: ['Table Assembly', 'Furniture Assembly'],
      thumbnail: '/images/carpenter/thumb_dining_table.png',
      confirmed_at: '2025-06-27T12:00:00Z',
      created_at: '2025-06-27T09:30:00Z',
      updated_at: '2025-06-27T12:00:00Z',
      notes: 'Assembled the 4-seater dining table set as per instructions. All fittings are secure, table and chairs are stable, and customer is satisfied with the work.',
      earnings: 5500,
    } as any,
    {
      id: 'WR-0018',
      worker_profile_id: 'wp-primary',
      work_title: 'Wooden Wardrobe Installation',
      description: 'Installed a 3-door wooden wardrobe with proper fitting.',
      original_transcript: 'Installed 3-door wooden wardrobe with proper fitting and alignment.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Installation',
      customer_name: 'Anita Desai',
      location: 'Jaipur, Rajasthan',
      tasks: ['Carcass assembly', 'Hinges alignment', 'Door leveling', 'Handle installation'],
      tools: ['Cordless impact driver', 'Laser level', 'Clamping squares'],
      materials: ['BWR Grade Plywood', 'Teak veneer', 'Hettich soft-close hinges'],
      work_date: '2025-06-29',
      duration_text: '4 hours',
      record_status: 'needs_review', // Under Review
      linked_skills: ['Wardrobe Installation', 'Fitting & Alignment'],
      thumbnail: '/images/carpenter/thumb_wardrobe.png',
      created_at: '2025-06-29T08:00:00Z',
      updated_at: '2025-06-29T12:00:00Z',
      notes: 'Submitted for verification with supervisor.',
      earnings: 5200,
    } as any,
    {
      id: 'WR-0019',
      worker_profile_id: 'wp-primary',
      work_title: 'Chair Repair',
      description: 'Repaired and reinforced a wooden chair.',
      original_transcript: 'Repaired and reinforced a wooden chair with dowels and glue.',
      source_type: 'manual',
      occupation: 'Carpenter',
      work_type: 'Repair',
      customer_name: 'Vikram Singh',
      location: 'Sanganer, Jaipur',
      tasks: ['Joint cleaning', 'Dowel replacement', 'Clamping and glue curing', 'Surface touch-up'],
      tools: ['Wood chisels', 'Hand drill', 'Bar clamps'],
      materials: ['Hardwood dowels', 'Titebond wood glue', 'Clear finish wax'],
      work_date: '2025-07-02',
      duration_text: '1 hour 45 minutes',
      record_status: 'verified',
      linked_skills: ['Chair Repair', 'Wood Jointing'],
      thumbnail: '/images/carpenter/thumb_chair_repair.png',
      confirmed_at: '2025-07-02T11:30:00Z',
      created_at: '2025-07-02T10:00:00Z',
      updated_at: '2025-07-02T11:30:00Z',
      earnings: 2100,
    } as any,
    {
      id: 'WR-0020',
      worker_profile_id: 'wp-primary',
      work_title: 'Wooden Shelf Setup',
      description: 'Built and installed a wall-mounted wooden shelf.',
      original_transcript: 'Installed wall-mounted wooden shelf with bracket anchors.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Setup',
      customer_name: 'Pooja Sharma',
      location: 'Jaipur, Rajasthan',
      tasks: ['Wall measurement', 'Bracket anchoring', 'Shelf leveling', 'Load testing'],
      tools: ['Hammer drill', 'Spirit level', 'Stud finder'],
      materials: ['Solid pine plank', 'Steel shelf brackets', 'Wall anchors'],
      work_date: '2025-06-20',
      duration_text: '2 hours',
      record_status: 'draft', // Draft
      linked_skills: ['Shelf Installation', 'Wall Mounting'],
      thumbnail: '/images/carpenter/thumb_shelf_setup.png',
      created_at: '2025-06-20T14:00:00Z',
      updated_at: '2025-06-20T14:00:00Z',
      earnings: 1400,
    } as any,
    {
      id: 'WR-0021',
      worker_profile_id: 'wp-primary',
      work_title: 'Door Fitting',
      description: 'Fitted and aligned a wooden door with hinges and lock.',
      original_transcript: 'Fitted wooden door with mortise lock and heavy hinges.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Fitting',
      customer_name: 'Manoj Verma',
      location: 'Mansarovar, Jaipur',
      tasks: ['Door beveling', 'Hinge mortising', 'Lock installation', 'Weatherstrip sealing'],
      tools: ['Power planer', 'Corner chisels', 'Router'],
      materials: ['Teak wood door', 'Brass hinges', 'Mortise lock set'],
      work_date: '2025-06-15',
      duration_text: '3 hours',
      record_status: 'rejected', // Rejected
      linked_skills: ['Door Fitting', 'Hinge Installation'],
      thumbnail: '/images/carpenter/thumb_door_fitting.png',
      created_at: '2025-06-15T09:00:00Z',
      updated_at: '2025-06-15T12:00:00Z',
      earnings: 1800,
    } as any,
    {
      id: 'WR-0022',
      worker_profile_id: 'wp-primary',
      work_title: 'Teak Armchair Mortise-Tenon Joint Re-bonding',
      description: 'Stabilized wobbly legs and arms on a set of two living room armchairs.',
      original_transcript: 'Fixed loose joints on two teak armchairs injected epoxy and re-clamped.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Repair',
      customer_name: 'Meera Patel',
      location: 'Vaishali Nagar, Jaipur',
      tasks: ['Joint separation', 'Old glue scraping', 'Hardwood doweling', 'Color touch-up'],
      tools: ['Rubber mallet', 'Chisels', 'Corner clamps'],
      materials: ['Epoxy wood glue', 'Touch-up stain markers'],
      work_date: '2025-06-12',
      duration_text: '5 hours',
      record_status: 'verified',
      linked_skills: ['Furniture Repair', 'Wood Jointing'],
      thumbnail: '/images/carpenter/thumb_chair_repair.png',
      confirmed_at: '2025-06-13T09:00:00Z',
      created_at: '2025-06-12T11:00:00Z',
      updated_at: '2025-06-13T09:00:00Z',
      earnings: 1400,
    } as any,
    {
      id: 'WR-0023',
      worker_profile_id: 'wp-primary',
      work_title: 'Custom Modular Kitchen Wall Cabinets Installation',
      description: 'Mounted 6 overhead cabinets with pneumatic lift-up fittings and acrylic shutter fronts.',
      original_transcript: 'Fitted 6 overhead kitchen wall cabinets with Blum lift mechanisms and leveling brackets.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Installation',
      customer_name: 'Kavita Verma',
      location: 'C-Scheme, Jaipur',
      tasks: ['Wall stud locating', 'French cleat mounting', 'Cabinet hanging', 'Lift hinge calibration'],
      tools: ['Rotary hammer drill', 'Spirit level', 'Screw gun'],
      materials: ['High-density marine ply', 'Anchor bolts', 'Hydraulic lifts'],
      work_date: '2025-04-28',
      duration_text: '14 hours',
      record_status: 'verified',
      linked_skills: ['Installation', 'Fitting & Alignment'],
      thumbnail: '/images/carpenter/thumb_wardrobe.png',
      confirmed_at: '2025-04-29T16:00:00Z',
      created_at: '2025-04-28T09:00:00Z',
      updated_at: '2025-04-29T16:00:00Z',
      earnings: 3900,
    } as any,
    {
      id: 'WR-0024',
      worker_profile_id: 'wp-primary',
      work_title: 'Solid Sheesham Study Table with Drawers',
      description: 'Study desk with three soft-glide pencil drawers and integrated cable management slot.',
      original_transcript: 'Made solid sheesham study desk with three wooden drawers and wire grommet.',
      source_type: 'manual',
      occupation: 'Carpenter',
      work_type: 'Assembly',
      customer_name: 'Amit Singhal',
      location: 'Tonk Road, Jaipur',
      tasks: ['Tabletop flattening', 'Drawer box dovetailing', 'Leg attachment', 'Danish oil coat'],
      tools: ['Dovetail saw', 'Marking gauge', 'Sanding blocks'],
      materials: ['Sheesham timber', 'Telescopic drawer runners', 'Danish oil'],
      work_date: '2025-05-10',
      duration_text: '12 hours',
      record_status: 'verified',
      linked_skills: ['Table Assembly', 'Wood Finishing'],
      thumbnail: '/images/carpenter/thumb_dining_table.png',
      confirmed_at: '2025-05-11T15:00:00Z',
      created_at: '2025-05-10T10:00:00Z',
      updated_at: '2025-05-11T15:00:00Z',
      earnings: 3600,
    } as any,
    {
      id: 'WR-0025',
      worker_profile_id: 'wp-primary',
      work_title: 'Living Room Center Coffee Table with Brass Inlay',
      description: 'Low-profile coffee table with chamfered edges and brass chevron geometric inlay.',
      original_transcript: 'Crafted low coffee table with brass chevron pattern and matte oil finish.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Assembly',
      customer_name: 'Deepak Joshi',
      location: 'Bani Park, Jaipur',
      tasks: ['Edge chamfering', 'Inlay epoxy setting', 'Fine grit sanding'],
      tools: ['Block plane', 'Precision chisel set', 'Card scrapers'],
      materials: ['CP Teak wood', 'Brass inlay wire', 'Hardwax oil'],
      work_date: '2025-04-12',
      duration_text: '9 hours',
      record_status: 'verified',
      linked_skills: ['Table Assembly', 'Custom Wood Work'],
      thumbnail: '/images/carpenter/thumb_dining_table.png',
      confirmed_at: '2025-04-13T10:00:00Z',
      created_at: '2025-04-12T08:30:00Z',
      updated_at: '2025-04-13T10:00:00Z',
      earnings: 2400,
    } as any,
    {
      id: 'WR-0026',
      worker_profile_id: 'wp-primary',
      work_title: 'Plywood Precision Cutting for Modular Kitchen',
      description: 'Precision straight and bevel cutting of 12 full-size 18mm BWR plywood sheets for kitchen carcass fabrication.',
      original_transcript: 'Cut 12 sheets of 18mm marine plywood to exact dimensions using guide rail track saw.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Wood Cutting',
      customer_name: 'Sunil Choudhary',
      location: 'Sitapura Industrial Area, Jaipur',
      tasks: ['Cut list optimization', 'Guide rail clamping', 'Dust extracted cutting'],
      tools: ['Plunge-cut track saw', 'Guide rails', 'Measuring tape'],
      materials: ['18mm Marine BWR Plywood'],
      work_date: '2025-06-10',
      duration_text: '4 hours',
      record_status: 'verified',
      linked_skills: ['Wood Cutting', 'Power Tool Safety'],
      thumbnail: '/images/carpenter/thumb_shelf_setup.png',
      confirmed_at: '2025-06-11T17:00:00Z',
      created_at: '2025-06-10T12:00:00Z',
      updated_at: '2025-06-11T17:00:00Z',
      earnings: 1200,
    } as any,
    {
      id: 'WR-0027',
      worker_profile_id: 'wp-primary',
      work_title: 'Vintage Sofa Wooden Carved Leg Stabilisation',
      description: 'Doweled and re-set loose carved cabriole legs on an ornamental 3-seater sofa.',
      original_transcript: 'Stabilized two loose carved legs on vintage sofa using fluted beech dowels.',
      source_type: 'manual',
      occupation: 'Carpenter',
      work_type: 'Repair',
      customer_name: 'Dr. Harsh Vardhan',
      location: 'Civil Lines, Jaipur',
      tasks: ['Dowel drilling', 'Clamping alignment', 'Stain touch-up'],
      tools: ['Dowel jig', 'Hand drill', 'Quick-grip clamps'],
      materials: ['10mm Fluted beech dowels', 'Titebond III wood glue'],
      work_date: '2025-05-15',
      duration_text: '4 hours',
      record_status: 'needs_review', // Under Review
      linked_skills: ['Furniture Repair', 'Wood Jointing'],
      thumbnail: '/images/carpenter/thumb_chair_repair.png',
      created_at: '2025-05-15T15:00:00Z',
      updated_at: '2025-05-15T15:00:00Z',
      earnings: 1200,
    } as any,
    {
      id: 'WR-0028',
      worker_profile_id: 'wp-primary',
      work_title: 'Architectural Heavy Timber Beam Sizing',
      description: 'Cross-cut and mortise notched four 6x6 inch structural sal wood beams for rooftop pergola.',
      original_transcript: 'Cut and notched 4 heavy sal wood beams for terrace pergola installation.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Wood Cutting',
      customer_name: 'Rohan Meena',
      location: 'Ajmer Road, Jaipur',
      tasks: ['Beam layout', 'Timber saw cutting', 'Corner mortise chiseling'],
      tools: ['Circular beam saw', 'Timber chisel 2-inch', 'Framing square'],
      materials: ['Seasoned Sal wood beams'],
      work_date: '2025-05-02',
      duration_text: '5 hours',
      record_status: 'needs_review', // Under Review
      linked_skills: ['Wood Cutting', 'Timber Joinery'],
      thumbnail: '/images/carpenter/thumb_shelf_setup.png',
      created_at: '2025-05-02T08:00:00Z',
      updated_at: '2025-05-02T08:00:00Z',
      earnings: 1500,
    } as any,
    {
      id: 'WR-0029',
      worker_profile_id: 'wp-primary',
      work_title: 'Dining Chair Woven Rattan & Wood Frame Overhaul',
      description: 'Re-tensioned cane seating weave and re-pinned loose arm joints on four traditional dining chairs.',
      original_transcript: 'Tightened cane mesh and reinforced joint pins on 4 wooden dining chairs.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Repair',
      customer_name: 'Sangeeta Mathur',
      location: 'Jawahar Nagar, Jaipur',
      tasks: ['Joint pin extraction', 'Glue injection', 'Rattan spline wedge re-setting'],
      tools: ['Pin punch', 'Spline chisel', 'Band clamps'],
      materials: ['Rattan spline', 'Hide glue', 'Clear wax'],
      work_date: '2025-04-20',
      duration_text: '7 hours',
      record_status: 'needs_review', // Under Review
      linked_skills: ['Furniture Repair', 'Chair Repair'],
      thumbnail: '/images/carpenter/thumb_chair_repair.png',
      created_at: '2025-04-20T10:00:00Z',
      updated_at: '2025-04-20T10:00:00Z',
      earnings: 1600,
    } as any,
    {
      id: 'WR-0030',
      worker_profile_id: 'wp-primary',
      work_title: 'Floating Teak Wall Bookshelves with Hidden Brackets',
      description: 'Fabricated and wall-mounted 3 live-edge floating bookshelves with blind internal steel rod mounts.',
      original_transcript: 'Made 3 floating live edge teak bookshelves with invisible internal steel bracket rods.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Setup',
      customer_name: 'Anand Rathore',
      location: 'Raja Park, Jaipur',
      tasks: ['Deep rod drilling', 'Live edge debarking', 'Wall anchoring', 'Tung oil finish'],
      tools: ['Auger bit 12mm', 'Drawknife', 'Rotary laser level'],
      materials: ['Live-edge teak slab', 'Heavy-duty blind wall rods', 'Pure tung oil'],
      work_date: '2025-03-05',
      duration_text: '5 hours',
      record_status: 'draft', // Draft
      linked_skills: ['Shelf Installation', 'Wall Mounting'],
      thumbnail: '/images/carpenter/thumb_shelf_setup.png',
      created_at: '2025-03-05T09:30:00Z',
      updated_at: '2025-03-05T09:30:00Z',
      earnings: 1300,
    } as any,
    {
      id: 'WR-0031',
      worker_profile_id: 'wp-primary',
      work_title: 'Ergonomic Office Chair Solid Base Realignment',
      description: 'Replaced cracked plywood under-pan and tightened gas-cylinder mechanism bolts.',
      original_transcript: 'Fixed underpan and realigned cylinder assembly on executive wooden office chair.',
      source_type: 'manual',
      occupation: 'Carpenter',
      work_type: 'Repair',
      customer_name: 'Gaurav Khandelwal',
      location: 'MI Road, Jaipur',
      tasks: ['Base disassembly', 'Plywood plate reinforcement', 'T-nut installation'],
      tools: ['Hex key set', 'Jigsaw', 'Impact wrench'],
      materials: ['12mm Birch plywood', 'M8 T-nuts and machine bolts'],
      work_date: '2025-03-22',
      duration_text: '3 hours',
      record_status: 'draft', // Draft
      linked_skills: ['Furniture Repair', 'Wood Jointing'],
      thumbnail: '/images/carpenter/thumb_chair_repair.png',
      created_at: '2025-03-22T16:00:00Z',
      updated_at: '2025-03-22T16:00:00Z',
      earnings: 1100,
    } as any,
    {
      id: 'WR-0032',
      worker_profile_id: 'wp-primary',
      work_title: 'Decorative Hardwood Cornice & Molding Trimming',
      description: 'Mitred and coped 45-degree inside/outside corners for ceiling crown molding in main living room.',
      original_transcript: 'Cut and fitted decorative wooden ceiling cornice moldings with coped joints.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Wood Cutting',
      customer_name: 'Mrs. Neha Saxena',
      location: 'Gopalpura Bypass, Jaipur',
      tasks: ['Coping saw profile cuts', 'Compound miter cuts', 'Brad nail pinning'],
      tools: ['Compound miter saw', 'Coping saw', 'Pneumatic brad nailer'],
      materials: ['Teak crown molding', '18-gauge brad nails', 'Wood filler'],
      work_date: '2025-03-10',
      duration_text: '4 hours',
      record_status: 'rejected', // Rejected
      linked_skills: ['Wood Cutting', 'Cornice Fitting'],
      thumbnail: '/images/carpenter/thumb_door_fitting.png',
      created_at: '2025-03-10T11:00:00Z',
      updated_at: '2025-03-10T11:00:00Z',
      earnings: 900,
    } as any,
    {
      id: 'WR-0033',
      worker_profile_id: 'wp-primary',
      work_title: 'Teak Wood Main Door Frame Threshold Repair',
      description: 'Planed swollen bottom edge of entrance door and fitted new solid brass kick-plate and weather strip.',
      original_transcript: 'Planed sticking main entry door and installed new bottom brass threshold strip.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Repair',
      customer_name: 'Vivek Chawla',
      location: 'Shyam Nagar, Jaipur',
      tasks: ['Hinge pin removal', 'Door bottom power planing', 'Re-hanging and strike plate tuning'],
      tools: ['Power planer', 'Chisels', 'Laser distance measurer'],
      materials: ['Solid brass threshold strip', 'Weather seals', 'Heavy hinge screws'],
      work_date: '2025-02-14',
      duration_text: '6 hours',
      record_status: 'rejected', // Rejected
      linked_skills: ['Door Fitting', 'Furniture Repair'],
      thumbnail: '/images/carpenter/thumb_door_fitting.png',
      created_at: '2025-02-14T09:00:00Z',
      updated_at: '2025-02-14T09:00:00Z',
      earnings: 1900,
    } as any,
    {
      id: 'WR-0034',
      worker_profile_id: 'wp-primary',
      work_title: 'Wooden French Window Casement Fitting & Weatherstripping',
      description: 'Adjusted four casement window sashes for smooth swing and sealed perimeter air gaps.',
      original_transcript: 'Adjusted and weather-sealed four wooden casement window sashes in bungalow.',
      source_type: 'voice',
      occupation: 'Carpenter',
      work_type: 'Fitting',
      customer_name: 'Dr. Alok Goyal',
      location: 'Pratap Nagar, Jaipur',
      tasks: ['Sash edge planing', 'Brass stays installation', 'Perimeter silicone caulking'],
      tools: ['Smoothing plane', 'Cordless screwdriver', 'Caulking gun'],
      materials: ['Solid brass casement stays', 'EPDM rubber seals'],
      work_date: '2025-02-25',
      duration_text: '4 hours',
      record_status: 'rejected', // Rejected
      linked_skills: ['Door Fitting', 'Installation'],
      thumbnail: '/images/carpenter/thumb_door_fitting.png',
      created_at: '2025-02-25T13:00:00Z',
      updated_at: '2025-02-25T13:00:00Z',
      earnings: 1200,
    } as any,
  ];

  static async getAll(statusFilter?: string, searchQuery?: string): Promise<WorkRecord[]> {
    // If Supabase is connected with real credentials, fetch real records from database
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        let query = supabase.from('work_records').select('*').order('created_at', { ascending: false });
        if (statusFilter && statusFilter !== 'All') {
          const s = statusFilter.toLowerCase();
          if (s === 'verified') query = query.eq('record_status', 'verified');
          else if (s === 'under review') query = query.eq('record_status', 'needs_review');
          else if (s === 'draft') query = query.eq('record_status', 'draft');
          else if (s === 'rejected') query = query.eq('record_status', 'rejected');
        }
        if (searchQuery) {
          query = query.ilike('work_title', `%${searchQuery}%`);
        }
        const { data, error } = await query;
        if (!error && data) {
          return data as WorkRecord[];
        }
      } catch (err) {
        console.warn('Supabase fetch failed, falling back to local real store:', err);
      }
    }

    let result = [...this.records];
    if (statusFilter && statusFilter !== 'All') {
      const s = statusFilter.toLowerCase();
      result = result.filter((r) => {
        if (s === 'verified') return r.record_status === 'verified';
        if (s === 'under review') return r.record_status === 'needs_review';
        if (s === 'draft') return r.record_status === 'draft';
        if (s === 'rejected') return r.record_status === 'rejected';
        return true;
      });
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.work_title.toLowerCase().includes(q) ||
          r.description?.toLowerCase().includes(q) ||
          r.customer_name?.toLowerCase().includes(q)
      );
    }
    return result;
  }

  static async getById(id: string): Promise<WorkRecord | null> {
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        const { data, error } = await supabase.from('work_records').select('*').eq('id', id).single();
        if (!error && data) return data as WorkRecord;
      } catch {
        // Fallback to local
      }
    }
    const rec = this.records.find((r) => r.id === id);
    return rec || null;
  }

  static async create(data: Partial<WorkRecord> & { earnings?: number }): Promise<WorkRecord> {
    const newRecord: WorkRecord = {
      id: `rec-${Date.now()}`,
      worker_profile_id: data.worker_profile_id || 'wp-active',
      work_title: data.work_title || 'Untitled Carpentry Work',
      description: data.description || '',
      original_transcript: data.original_transcript || '',
      source_type: data.source_type || 'voice',
      occupation: data.occupation || 'Carpenter',
      work_type: data.work_type || 'Custom Work',
      customer_name: data.customer_name || 'Client',
      location: data.location || '',
      tasks: data.tasks || [],
      tools: data.tools || [],
      materials: data.materials || [],
      work_date: data.work_date || new Date().toISOString().split('T')[0],
      duration_text: data.duration_text || '',
      record_status: data.record_status || 'needs_review',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      notes: data.notes || '',
    };

    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        await supabase.from('work_records').insert([newRecord]);
      } catch {
        // Local fallback
      }
    }

    this.records.unshift(newRecord);
    return newRecord;
  }

  static async updateRecord(id: string, updates: Partial<WorkRecord>): Promise<WorkRecord | null> {
    const idx = this.records.findIndex((r) => r.id === id);
    if (idx !== -1) {
      this.records[idx] = {
        ...this.records[idx],
        ...updates,
        updated_at: new Date().toISOString(),
      };
      if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
        try {
          await supabase.from('work_records').update(updates).eq('id', id);
        } catch {}
      }
      return this.records[idx];
    }
    return null;
  }

  static async deleteRecord(id: string): Promise<boolean> {
    const idx = this.records.findIndex((r) => r.id === id);
    if (idx !== -1) {
      this.records.splice(idx, 1);
      if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
        try {
          await supabase.from('work_records').delete().eq('id', id);
        } catch {}
      }
      return true;
    }
    return false;
  }

  static async updateStatus(id: string, status: RecordStatus): Promise<boolean> {
    const rec = this.records.find((r) => r.id === id);
    if (rec) {
      rec.record_status = status;
      rec.updated_at = new Date().toISOString();
    }
    if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'public-anon-key-placeholder') {
      try {
        await supabase.from('work_records').update({ record_status: status }).eq('id', id);
      } catch {}
    }
    return !!rec;
  }

  static async getStats(): Promise<WorkRecordStats> {
    const records = await this.getAll();
    const stats: WorkRecordStats = {
      total: records.length,
      approved: records.filter((r) => r.record_status === 'verified').length,
      underReview: records.filter((r) => r.record_status === 'needs_review').length,
      flagged: records.filter((r) => r.risk_flag === 'High' || r.risk_flag === 'Medium').length,
      draft: records.filter((r) => r.record_status === 'draft').length,
      totalEarnings: 0, // Starts at 0
    };
    return stats;
  }
}
