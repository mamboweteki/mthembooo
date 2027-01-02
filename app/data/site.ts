export type Project = {
  id: number;
  ref: string;
  title: string;
  category: string;
  location: string;
  image: string;
  description: string;
  year: string;
  area: string;
  duration: string;
  scope: string[];
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    ref: "ME-R-2401",
    title: "Modern Family Home",
    category: "Residential",
    location: "Harare, Zimbabwe",
    image: "/media/IMG-20260522-WA0085.jpg",
    description:
      "A four-bedroom residence organised around a single open-plan living volume, with deep overhangs for shade and cross-ventilation. Cast in-situ structural frame with locally sourced masonry infill.",
    year: "2024",
    area: "310 m²",
    duration: "11 months",
    scope: ["Site preparation & foundations", "Structural frame", "Roofing & waterproofing", "MEP installations", "Interior finishes"],
  },
  {
    id: 2,
    ref: "ME-C-2302",
    title: "Commercial Complex",
    category: "Commercial",
    location: "Johannesburg, SA",
    image: "/media/IMG-20260522-WA0086.jpg",
    description:
      "Multi-storey office and retail building with a reinforced concrete podium, column-grid upper floors and dedicated service risers for flexible tenant fit-outs.",
    year: "2023",
    area: "4,200 m²",
    duration: "22 months",
    scope: ["Basement excavation", "RC frame & slabs", "Facade & glazing", "HVAC & electrical distribution", "Tenant fit-out"],
  },
  {
    id: 3,
    ref: "ME-R-2403",
    title: "Luxury Apartments",
    category: "Residential",
    location: "Harare, Zimbabwe",
    image: "/media/IMG-20260522-WA0087.jpg",
    description:
      "High-end apartment complex with premium finishes, secure access control, backup power and water reticulation designed for uninterrupted occupation.",
    year: "2024",
    area: "2,150 m²",
    duration: "18 months",
    scope: ["Piled foundations", "Transfer slab", "Masonry & partitions", "Lift installation", "External works"],
  },
  {
    id: 4,
    ref: "ME-I-2304",
    title: "Industrial Warehouse",
    category: "Industrial",
    location: "Bulawayo, Zimbabwe",
    image: "/media/IMG-20260522-WA0088.jpg",
    description:
      "Large-scale warehouse facility with a long-span steel portal frame, reinforced concrete hardstand, dock levellers and clear-height logistics circulation.",
    year: "2023",
    area: "3,800 m²",
    duration: "14 months",
    scope: ["Earthworks & compaction", "Steel portal frame", "Cladding & insulation", "Dock & yard works", "Fire protection"],
  },
  {
    id: 5,
    ref: "ME-R-2405",
    title: "Townhouse Development",
    category: "Residential",
    location: "Pretoria, SA",
    image: "/media/IMG-20260522-WA0090.jpg",
    description:
      "A cluster of contemporary townhouses set within shared landscaped courtyards, delivered with repeatable modular detailing to control cost and programme.",
    year: "2024",
    area: "1,680 m²",
    duration: "16 months",
    scope: ["Bulk earthworks", "Repeat RC shells", "Roof trusses", "Boundary & communal works", "Landscaping"],
  },
  {
    id: 6,
    ref: "ME-C-2306",
    title: "Retail Center",
    category: "Commercial",
    location: "Harare, Zimbabwe",
    image: "/media/IMG-20260522-WA0092.jpg",
    description:
      "Contemporary shopping centre with diverse retail and dining tenancies, covered parking, generator backup and a central circulation court.",
    year: "2023",
    area: "2,900 m²",
    duration: "19 months",
    scope: ["Site formation", "RC structural deck", "Shopfronts & signs", "Parking & access roads", "Services infrastructure"],
  },
  {
    id: 7,
    ref: "ME-R-2407",
    title: "Estate Development",
    category: "Residential",
    location: "Harare, Zimbabwe",
    image: "/media/IMG-20260522-WA0093.jpg",
    description:
      "Gated residential estate comprising luxury homes, clubhouse and recreational facilities, delivered in phased construction packages with shared civil infrastructure.",
    year: "2024",
    area: "12,000 m² site",
    duration: "30 months",
    scope: ["Bulk services & roads", "Perimeter & security", "Clubhouse structure", "Residential packages", "Landscape & amenities"],
  },
  {
    id: 8,
    ref: "ME-C-2208",
    title: "Office Tower",
    category: "Commercial",
    location: "Johannesburg, SA",
    image: "/media/project-crane2.jpg",
    description:
      "Premium office tower with state-of-the-art business facilities, post-tensioned floor plates and a full-height glazed curtain wall.",
    year: "2022",
    area: "6,400 m²",
    duration: "28 months",
    scope: ["Deep basement", "Post-tensioned slabs", "Curtain wall", "Vertical transportation", "Building management systems"],
  },
  {
    id: 9,
    ref: "ME-N-2309",
    title: "School Complex",
    category: "Institutional",
    location: "Harare, Zimbabwe",
    image: "/media/site-planning.jpg",
    description:
      "Modern educational facility with classrooms, science laboratories, administration block and sports facilities arranged around sheltered circulation.",
    year: "2023",
    area: "3,100 m²",
    duration: "17 months",
    scope: ["Classroom blocks", "Laboratory fit-out", "Sanitation & water", "Sports fields", "Perimeter works"],
  },
  {
    id: 10,
    ref: "ME-N-2410",
    title: "Healthcare Center",
    category: "Institutional",
    location: "Bulawayo, Zimbabwe",
    image: "/media/project-frame.jpg",
    description:
      "Medical centre built around clinical adjacency requirements, with reinforced radiation shielding, redundancy in power and cleanable surface finishes.",
    year: "2024",
    area: "1,950 m²",
    duration: "15 months",
    scope: ["Clinical planning", "Specialist services", "Medical gas reticulation", "Backup power", "Waste management"],
  },
  {
    id: 11,
    ref: "ME-H-2311",
    title: "Hotel Development",
    category: "Hospitality",
    location: "Victoria Falls, Zimbabwe",
    image: "/media/industrial-006.jpg",
    description:
      "Luxury hotel with views over the Falls, structured around a hospitality courtyard with guest suites, conference facilities and full back-of-house plant.",
    year: "2023",
    area: "4,600 m²",
    duration: "26 months",
    scope: ["Site & retaining works", "Guestroom wings", "Pool & terrace", "Commercial kitchen", "Water treatment"],
  },
  {
    id: 12,
    ref: "ME-I-2212",
    title: "Manufacturing Plant",
    category: "Industrial",
    location: "Johannesburg, SA",
    image: "/media/industrial-008.jpg",
    description:
      "Advanced manufacturing facility with automated production lines, heavy-duty floor slabs, overhead crane rails and dedicated utility substations.",
    year: "2022",
    area: "5,200 m²",
    duration: "21 months",
    scope: ["Ground improvement", "Heavy-duty slabs", "Crane runway beams", "Process services", "Loading & dispatch"],
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Residential",
  "Commercial",
  "Industrial",
  "Institutional",
  "Hospitality",
  "Brickwork & Plastering",
  "Roofing & Timberwork",
  "Renovations & Refurbishing",
  "Painting",
  "Plumbing",
];

export type Service = {
  num: string;
  title: string;
  discipline: string;
  description: string;
  details: string[];
  deliverables: string;
};

export const SERVICES: Service[] = [
  {
    num: "01",
    title: "Residential Construction",
    discipline: "Buildings / Private",
    description:
      "Custom homes, duplexes and apartment complexes built to a disciplined specification — from ground conditions to final handover.",
    details: [
      "Custom home design and build",
      "Apartment complexes",
      "Duplex and townhouse developments",
      "Renovations and extensions",
      "Foundation work",
    ],
    deliverables: "Full design-and-build or construction-only packages",
  },
  {
    num: "02",
    title: "Commercial Construction",
    discipline: "Buildings / Workplace",
    description:
      "Office buildings, retail spaces and mixed-use developments engineered for commercial viability, serviceability and long-term maintenance.",
    details: [
      "Office buildings",
      "Retail centres and malls",
      "Warehouses and industrial facilities",
      "Mixed-use developments",
      "Fit-outs and renovations",
    ],
    deliverables: "Shell & core, fit-out and tenant construction",
  },
  {
    num: "03",
    title: "Infrastructure Projects",
    discipline: "Civil / Public Works",
    description:
      "Roads, bridges, drainage systems and public works that connect communities and withstand the regional climate.",
    details: [
      "Road construction and maintenance",
      "Bridge construction",
      "Drainage systems",
      "Water and sewage infrastructure",
      "Public facilities",
    ],
    deliverables: "Civil engineering design, construction and supervision",
  },
  {
    num: "04",
    title: "Earthmoving & Excavation",
    discipline: "Civil / Groundworks",
    description:
      "Own-fleet heavy machinery operations for site preparation, bulk earthworks, grading and formation — controlled to exact levels.",
    details: [
      "Site preparation",
      "Excavation and grading",
      "Land clearing",
      "Soil stabilisation",
      "Haulage services",
    ],
    deliverables: "In-house plant, operators and survey control",
  },
  {
    num: "05",
    title: "Plumbing & Electrical",
    discipline: "MEP / Building Services",
    description:
      "Complete plumbing, electrical and climate installations coordinated with the structure to avoid rework on site.",
    details: [
      "Plumbing installations",
      "Electrical wiring and fixtures",
      "HVAC systems",
      "Solar panel installation",
      "Maintenance and repairs",
    ],
    deliverables: "Design coordination, installation and commissioning",
  },
  {
    num: "06",
    title: "Renovation & Remodeling",
    discipline: "Buildings / Existing Stock",
    description:
      "Structural and architectural transformation of existing spaces, with careful assessment of what can be retained and what must be replaced.",
    details: [
      "Interior renovations",
      "Exterior upgrades",
      "Kitchen and bathroom remodeling",
      "Structural modifications",
      "Historic restoration",
    ],
    deliverables: "Condition survey, structural audit and phased works",
  },
  {
    num: "07",
    title: "Project Management",
    discipline: "Consultancy / Delivery",
    description:
      "End-to-end programme, cost and quality control. One point of accountability across consultants, trades and statutory approvals.",
    details: [
      "Project planning and scheduling",
      "Budget management",
      "Quality control",
      "Site supervision",
      "Stakeholder coordination",
    ],
    deliverables: "Programme, cost reports, site instructions and handover pack",
  },
  {
    num: "08",
    title: "Engineering Consultation",
    discipline: "Consultancy / Technical",
    description:
      "Structural, civil and geotechnical advice grounded in buildability — assessing ground, load paths and code compliance before concrete is poured.",
    details: [
      "Structural engineering",
      "Civil engineering",
      "Geotechnical analysis",
      "Feasibility studies",
      "Code compliance",
    ],
    deliverables: "Calculations, drawings, specifications and site reports",
  },
  {
    num: "09",
    title: "Brickwork & Plastering",
    discipline: "Masonry / Finishes",
    description:
      "Quality bricklaying and plastering work for structural walls, partitions and decorative finishes. Expertise in local materials and traditional techniques combined with modern standards.",
    details: [
      "Brickwall construction",
      "Partition walling",
      "Decorative plasterwork",
      "Rendering and smooth finishes",
      "Curing and protection",
    ],
    deliverables: "Structural walls, finished partitions and decorative mouldings",
  },
  {
    num: "10",
    title: "Roofing & Timberwork",
    discipline: "Roofing / Carpentry",
    description:
      "Roof construction, repair and refurbishment using timber frames and coverings. Expertise in truss design, roofing materials and waterproofing systems for tropical and coastal climates.",
    details: [
      "Roof truss construction",
      "Tile and sheet roofing",
      "Timber framing and repairs",
      "Waterproofing and insulation",
      "Roof maintenance and inspection",
    ],
    deliverables: "Roof structure, covering and waterproofing system",
  },
  {
    num: "11",
    title: "Painting",
    discipline: "Finishes / Coatings",
    description:
      "Interior and exterior painting services with proper surface preparation, colour consultation and durable coatings. Expertise in weather-resistant paints and decorative finishes.",
    details: [
      "Surface preparation and priming",
      "Interior painting",
      "Exterior painting",
      "Decorative finishes",
      "Coating systems",
    ],
    deliverables: "Painted surfaces with specified finish and durability",
  },
  {
    num: "12",
    title: "Plumbing",
    discipline: "MEP / Building Services",
    description:
      "Complete plumbing installations, repairs and maintenance for residential, commercial and industrial properties. Expertise in water supply, drainage and sanitation systems compliant with local codes.",
    details: [
      "Water supply installations",
      "Drainage and sewage systems",
      "Sanitary fittings and fixtures",
      "Gas piping",
      "Maintenance and repairs",
    ],
    deliverables: "Functional plumbing system compliant with codes",
  },
];

export const PROCESS = [
  {
    phase: "01",
    title: "Appraisal",
    note: "Site visit, ground conditions, brief and budget envelope.",
  },
  {
    phase: "02",
    title: "Design & Cost",
    note: "Engineering design, drawings, specification and quantified estimate.",
  },
  {
    phase: "03",
    title: "Mobilisation",
    note: "Approvals, programme, site establishment and plant allocation.",
  },
  {
    phase: "04",
    title: "Construction",
    note: "Supervised execution with staged quality and safety inspections.",
  },
  {
    phase: "05",
    title: "Handover",
    note: "Commissioning, snag closure, as-built drawings and maintenance manual.",
  },
];

export type Equipment = {
  id: number;
  code: string;
  name: string;
  type: string;
  image: string;
  description: string;
  specs: string[];
  available: boolean;
};

export const EQUIPMENT: Equipment[] = [
  {
    id: 1,
    code: "PL-001",
    name: "Caterpillar D6 Dozer",
    type: "Earthmoving",
    image: "/media/plant-dozer.jpg",
    description: "Heavy-duty bulldozer for bulk earthworks, excavation and grading.",
    specs: ["165 HP", "Operating Weight: 18,000 kg", "Blade Capacity: 3.5 m³"],
    available: true,
  },
  {
    id: 2,
    code: "PL-002",
    name: "Caterpillar 320 Excavator",
    type: "Excavation",
    image: "/media/plant-excavator.jpg",
    description: "Versatile excavator for digging, trenching, loading and lifting operations.",
    specs: ["162 HP", "Operating Weight: 20,000 kg", "Bucket Capacity: 1.2 m³"],
    available: true,
  },
  {
    id: 3,
    code: "PL-003",
    name: "Construction Truck Fleet",
    type: "Transport",
    image: "/media/plant-dump.jpg",
    description: "Heavy-duty dump trucks for material transport and site haulage.",
    specs: ["400 HP", "Payload Capacity: 25 tons", "6x6 Drive System"],
    available: true,
  },
  {
    id: 4,
    code: "PL-004",
    name: "Concrete Mixer",
    type: "Concrete",
    image: "/media/plant-mixer2.jpg",
    description: "Transit mixer for on-site concrete delivery and mixing.",
    specs: ["350 HP", "Mixing Capacity: 8 m³", "Chute Reach: 4 metres"],
    available: false,
  },
  {
    id: 5,
    code: "PL-005",
    name: "Crane 50 Ton",
    type: "Lifting",
    image: "/media/plant-crane.jpg",
    description: "Mobile crane for heavy lifting and precise material placement.",
    specs: ["50 Ton Capacity", "Max Boom Length: 40 metres", "360° Rotation"],
    available: true,
  },
  {
    id: 6,
    code: "PL-006",
    name: "Road Roller",
    type: "Compaction",
    image: "/media/plant-roller.jpg",
    description: "Vibratory roller for road compaction and formation preparation.",
    specs: ["120 HP", "Operating Weight: 12,000 kg", "Drum Width: 2.1 metres"],
    available: true,
  },
  {
    id: 7,
    code: "PL-007",
    name: "Skid Steer Loader",
    type: "Earthmoving",
    image: "/media/plant-loader.jpg",
    description: "Compact loader for tight access and interchangeable attachments.",
    specs: ["74 HP", "Operating Weight: 3,500 kg", "Rated Capacity: 900 kg"],
    available: true,
  },
  {
    id: 8,
    code: "PL-008",
    name: "Backhoe Loader",
    type: "Excavation",
    image: "/media/plant-excavator3.jpg",
    description: "Multi-purpose machine for digging, loading and backfilling.",
    specs: ["92 HP", "Operating Weight: 8,000 kg", "Dig Depth: 4.5 metres"],
    available: false,
  },
  {
    id: 9,
    code: "PL-009",
    name: "Telehandler",
    type: "Lifting",
    image: "/media/plant-grading.jpg",
    description: "Telescopic handler for material handling at height.",
    specs: ["140 HP", "Max Lift Height: 17 metres", "Lift Capacity: 4,000 kg"],
    available: true,
  },
  {
    id: 10,
    code: "PL-010",
    name: "Plate Compactor",
    type: "Compaction",
    image: "/media/plant-excavator2.jpg",
    description: "Walk-behind compactor for trench and foundation backfill.",
    specs: ["8 HP", "Plate Size: 60 × 45 cm", "Centrifugal Force: 15 kN"],
    available: true,
  },
  {
    id: 11,
    code: "PL-011",
    name: "Generator 500kVA",
    type: "Power",
    image: "/media/plant-generator.jpg",
    description: "Industrial generator for uninterrupted site power supply.",
    specs: ["500 kVA", "Fuel: Diesel", "3-Phase Output"],
    available: true,
  },
  {
    id: 12,
    code: "PL-012",
    name: "Water Pump",
    type: "Pumping",
    image: "/media/plant-pump.jpg",
    description: "High-capacity pump for dewatering and water transfer.",
    specs: ["50 HP", "Flow Rate: 500 m³/h", "Head: 30 metres"],
    available: true,
  },
];

export const EQUIPMENT_TYPES = [
  "All",
  "Earthmoving",
  "Excavation",
  "Transport",
  "Concrete",
  "Lifting",
  "Compaction",
  "Power",
  "Pumping",
];

export type HousePlan = {
  id: number;
  sheet: string;
  name: string;
  type: string;
  size: string;
  bedrooms: number;
  bathrooms: number;
  image: string;
  description: string;
  features: string[];
};

export const HOUSE_PLANS: HousePlan[] = [
  {
    id: 1,
    sheet: "A—101",
    name: "Modern 3-Bedroom",
    type: "Residential",
    size: "180 m²",
    bedrooms: 3,
    bathrooms: 2,
    image: "/houseplan1.jpg",
    description: "Contemporary design with open-plan living and modern amenities.",
    features: ["Open-plan kitchen", "Master ensuite", "Double garage", "Covered patio"],
  },
  {
    id: 2,
    sheet: "A—102",
    name: "Luxury 4-Bedroom",
    type: "Residential",
    size: "250 m²",
    bedrooms: 4,
    bathrooms: 3,
    image: "/houseplan2.jpg",
    description: "Spacious family home with premium finishes and multiple living areas.",
    features: ["Home office", "Walk-in closet", "Entertainment area", "Swimming pool"],
  },
  {
    id: 3,
    sheet: "A—103",
    name: "Compact 2-Bedroom",
    type: "Residential",
    size: "120 m²",
    bedrooms: 2,
    bathrooms: 1,
    image: "/houseplan3.jpg",
    description: "Efficient design suited to small families or first-time buyers.",
    features: ["Low maintenance", "Energy efficient", "Single storey", "Private garden"],
  },
  {
    id: 4,
    sheet: "A—104",
    name: "Executive 5-Bedroom",
    type: "Luxury",
    size: "350 m²",
    bedrooms: 5,
    bathrooms: 4,
    image: "/houseplan4.jpg",
    description: "Premium residence with luxury features and expansive living spaces.",
    features: ["Guest wing", "Home theatre", "Wine cellar", "Smart home integration"],
  },
  {
    id: 5,
    sheet: "A—105",
    name: "Duplex Design",
    type: "Multi-unit",
    size: "160 m² per unit",
    bedrooms: 3,
    bathrooms: 2,
    image: "/media/plan-sheet-5.jpg",
    description: "Modern duplex design ideal for investment or extended family living.",
    features: ["Separate entrances", "Shared wall", "Individual gardens", "Parking for 2"],
  },
  {
    id: 6,
    sheet: "A—106",
    name: "Townhouse Cluster",
    type: "Multi-unit",
    size: "140 m²",
    bedrooms: 3,
    bathrooms: 2,
    image: "/media/plan-sheet-6.jpg",
    description: "Stylish townhouse designed for secure estate developments.",
    features: ["Secure complex", "Communal facilities", "Low maintenance", "Modern design"],
  },
];

/** High-resolution architectural reference photography paired with each drawing sheet. */
export const PLAN_ELEVATIONS: Record<number, string> = {
  1: "/media/house-modern.jpg",
  2: "/media/house-executive.jpg",
  3: "/media/house-two-storey.jpg",
  4: "/media/house-residence.jpg",
  5: "/media/house-timber.jpg",
  6: "/media/house-interior.jpg",
};

export const PLAN_TYPES = ["All", "Residential", "Luxury", "Multi-unit"];

export type TeamMember = {
  id: number;
  index: string;
  name: string;
  role: string;
  image: string;
  portrait: boolean;
  bio: string;
  expertise: string[];
};

export const TEAM: TeamMember[] = [
  {
    id: 1,
    index: "01",
    name: "Christopher Dube",
    role: "Founder & CEO",
    image: "/team-manager.jpg",
    portrait: true,
    bio: "Visionary leader with over 15 years of experience in construction and engineering across Africa.",
    expertise: ["Strategic Planning", "Project Management", "Business Development"],
  },
  {
    id: 2,
    index: "02",
    name: "Chief Engineer",
    role: "Chief Engineer",
    image: "/team-1.jpg",
    portrait: true,
    bio: "Licensed civil engineer specialising in structural design and infrastructure projects.",
    expertise: ["Structural Engineering", "Quality Control", "Technical Design"],
  },
  {
    id: 3,
    index: "03",
    name: "Operations Manager",
    role: "Operations Manager",
    image: "/team-2.jpg",
    portrait: true,
    bio: "Expert in site operations, equipment management and workforce coordination.",
    expertise: ["Site Operations", "Equipment Management", "Safety Compliance"],
  },
  {
    id: 4,
    index: "04",
    name: "Architect",
    role: "Architect",
    image: "/team-3.jpg",
    portrait: true,
    bio: "Architect with a focus on sustainable, climate-responsive residential design.",
    expertise: ["Architectural Design", "3D Modelling", "Sustainable Design"],
  },
  {
    id: 5,
    index: "05",
    name: "Project Manager",
    role: "Project Manager",
    image: "/media/site-steel.jpg",
    portrait: false,
    bio: "Experienced project manager ensuring programme certainty and client satisfaction.",
    expertise: ["Project Planning", "Client Relations", "Budget Management"],
  },
  {
    id: 6,
    index: "06",
    name: "Financial Controller",
    role: "Financial Controller",
    image: "/media/blueprint-desk.jpg",
    portrait: false,
    bio: "Financial lead managing project budgets, cash flow and commercial risk.",
    expertise: ["Financial Planning", "Budget Control", "Risk Management"],
  },
];

export const TIMELINE = [
  {
    year: "2015",
    title: "The Foundation",
    description:
      "Mthembo Engineers & Projects is founded in Harare with a clear intention: build legacies, not just structures.",
  },
  {
    year: "2018",
    title: "Cross-Border Growth",
    description:
      "Operations expand into South Africa with our first major commercial development in Johannesburg.",
  },
  {
    year: "2021",
    title: "Engineering Excellence",
    description:
      "Recognised for delivering complex infrastructure projects on time and on budget across the region.",
  },
  {
    year: "2024",
    title: "Regional Reach",
    description:
      "Surpass a decade of disciplined delivery across residential, commercial, infrastructure and industrial sectors.",
  },
  {
    year: "2026",
    title: "The Next Decade",
    description:
      "Investing in sustainable engineering, smarter construction methods and the next generation of African builders.",
  },
];

export const VALUES = [
  {
    num: "01",
    title: "Safety First",
    description: "Zero-compromise approach to workplace safety and structural integrity.",
    standard: "Site HSE protocols & supervision",
  },
  {
    num: "02",
    title: "Quality Excellence",
    description: "Every project meets international standards and exceeds client expectations.",
    standard: "Staged inspection & materials testing",
  },
  {
    num: "03",
    title: "Client Partnership",
    description: "We build relationships as strong as the structures we create.",
    standard: "Open cost & programme reporting",
  },
  {
    num: "04",
    title: "Innovation",
    description: "Embracing modern technology and sustainable building practices.",
    standard: "Climate-responsive detailing",
  },
];

export const STATS = [
  { value: "100+", label: "Projects Delivered", code: "A" },
  { value: "15+", label: "Years in Practice", code: "B" },
  { value: "50+", label: "People & Specialists", code: "C" },
  { value: "02", label: "Countries Served", code: "D" },
];
