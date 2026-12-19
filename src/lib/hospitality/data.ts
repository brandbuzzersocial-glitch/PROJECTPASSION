/*
 * SAMPLE DATA for Variation 2 features. Every hotel, group, person, supplier,
 * employer, event and place here is fictional. Contact addresses use the
 * reserved example.com domain. Replace via Supabase in Phase 2.
 */
import type { Appointment, HospitalityEvent, HotelOpening, JobListing, MagazineIssue, Supplier } from "./types";

const id = (prefix: string, n: number) => `${prefix}-0000-4000-8000-${String(n).padStart(12, "0")}`;

export const openings: HotelOpening[] = [
  { hotel_name: "Northlight Port Elden", group_name: "Northlight Hotels", location: "Port Elden", rooms: 140, segment: "Lifestyle", project_type: "Conversion", status: "Opened", expected_opening: "December 2026", article_slug: "northlight-opens-first-hotel-port-elden" },
  { hotel_name: "Meridia Larkhaven Waterfront", group_name: "Meridia Hotels & Resorts", location: "Larkhaven", rooms: 210, segment: "Upscale", project_type: "Renovation", status: "Announced", expected_opening: "Q4 2027", article_slug: "meridia-signs-management-deal-larkhaven" },
  { hotel_name: "Aurelian Cindral Bay", group_name: "Aurelian Resorts", location: "Cindral Bay", rooms: 96, segment: "Resort", project_type: "New build", status: "Under construction", expected_opening: "2028", article_slug: "aurelian-cindral-bay-resort-construction-begins" },
  { hotel_name: "Cobalt & Pine Customs House", group_name: "Cobalt & Pine", location: "Marrowick", rooms: 48, segment: "Lifestyle", project_type: "Conversion", status: "Opened", expected_opening: "November 2026", article_slug: "cobalt-pine-customs-house-renovation" },
  { hotel_name: "Halcyon Valcourt Riverside", group_name: "Halcyon Collection", location: "Valcourt", rooms: 180, segment: "Upper upscale", project_type: "New build", status: "Opening soon", expected_opening: "Q1 2027", article_slug: null },
  { hotel_name: "Saltmarsh Inn Ashby Fen", group_name: "Saltmarsh Inns", location: "Ashby Fen", rooms: 24, segment: "Midscale", project_type: "Renovation", status: "Opening soon", expected_opening: "Q2 2027", article_slug: null },
  { hotel_name: "Tidewater Kestrel Point", group_name: "Tidewater Hospitality Group", location: "Kestrel Point", rooms: 120, segment: "Resort", project_type: "New build", status: "Under construction", expected_opening: "Q3 2027", article_slug: null },
  { hotel_name: "The Oremont Exchange", group_name: "Meridia Hotels & Resorts", location: "Oremont", rooms: 230, segment: "Luxury", project_type: "Conversion", status: "Under construction", expected_opening: "Q4 2027", article_slug: "office-to-hotel-adaptive-reuse-conversions" },
  { hotel_name: "Northlight Verasca", group_name: "Northlight Hotels", location: "Verasca", rooms: 160, segment: "Lifestyle", project_type: "New build", status: "Announced", expected_opening: "2028", article_slug: null },
  { hotel_name: "Halcyon Skerra Lodge", group_name: "Halcyon Collection", location: "Skerra", rooms: 32, segment: "Luxury", project_type: "Renovation", status: "Opening soon", expected_opening: "Q2 2027", article_slug: null },
  { hotel_name: "Aurelian Larkhaven Spa Hotel", group_name: "Aurelian Resorts", location: "Larkhaven", rooms: 110, segment: "Upper upscale", project_type: "New build", status: "Announced", expected_opening: "2029", article_slug: null },
  { hotel_name: "Cobalt & Pine Valcourt Arcade", group_name: "Cobalt & Pine", location: "Valcourt", rooms: 64, segment: "Lifestyle", project_type: "Conversion", status: "Under construction", expected_opening: "Q1 2028", article_slug: null },
].map((o, i) => ({ id: id("f1000000", i + 1), ...o }) as HotelOpening);

export const appointments: Appointment[] = [
  { person_name: "Marguerite Lindell", new_role: "Chief Operating Officer", company: "Meridia Hotels & Resorts", previous_role: "Regional Vice President, Operations", location: "Larkhaven", announced_at: "2026-12-08" },
  { person_name: "Samuel Okoro", new_role: "General Manager, Northlight Port Elden", company: "Northlight Hotels", previous_role: "Hotel Manager, Northlight Verasca pre-opening", location: "Port Elden", announced_at: "2026-12-05" },
  { person_name: "Ines Carvalho", new_role: "Director of Revenue", company: "Tidewater Hospitality Group", previous_role: "Cluster Revenue Manager", location: "Kestrel Point", announced_at: "2026-12-03" },
  { person_name: "Arjun Sethi", new_role: "Executive Chef", company: "Cobalt & Pine Customs House", previous_role: "Head Chef, independent restaurant", location: "Marrowick", announced_at: "2026-11-30" },
  { person_name: "Freya Holmqvist", new_role: "Head of Sustainability", company: "Saltmarsh Inns", previous_role: "Energy Manager", location: "Ashby Fen", announced_at: "2026-11-27" },
  { person_name: "Leon Achterberg", new_role: "Vice President, Development", company: "Aurelian Resorts", previous_role: "Director of Acquisitions", location: "Cindral Bay", announced_at: "2026-11-24" },
  { person_name: "Priscilla Nakamura", new_role: "Director of Sales & Marketing", company: "Halcyon Collection", previous_role: "Director of Group Sales", location: "Valcourt", announced_at: "2026-11-20" },
  { person_name: "Tomasz Wierzbicki", new_role: "Director of Engineering", company: "The Oremont Exchange", previous_role: "Chief Engineer", location: "Oremont", announced_at: "2026-11-16" },
].map((a, i) => ({ id: id("f2000000", i + 1), ...a }));

const supplier = (n: number, name: string, category: Supplier["category"], summary: string, services: string[], headquarters: string, featured = false): Supplier => {
  const slug = name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return { id: id("f3000000", n), name, slug, category, summary, services, headquarters, contact_email: `hello@${slug}.example.com`, is_featured: featured };
};

export const suppliers: Supplier[] = [
  supplier(1, "Keystay Systems", "Technology & PMS", "Cloud property management and mobile check-in for independent and small-group hotels.", ["Cloud PMS", "Mobile keys", "Channel manager"], "Valcourt", true),
  supplier(2, "Brightroom Controls", "Technology & PMS", "Smart guestroom controls for heating, cooling and lighting.", ["Occupancy sensors", "Thermostats", "Energy dashboards"], "Oremont"),
  supplier(3, "Oakline Furniture Works", "Furniture & FF&E", "Custom hotel furniture made to order, from guestroom casegoods to lobby seating.", ["Casegoods", "Upholstery", "Contract manufacturing"], "Ashby Fen", true),
  supplier(4, "Linnet Linen Co.", "Linen & Textiles", "Hotel bedding, towels and textiles with a rental and laundry service.", ["Bed linen", "Towels", "Linen rental"], "Port Elden"),
  supplier(5, "Ember & Steel Kitchens", "F&B Equipment", "Commercial kitchen design, installation and maintenance.", ["Kitchen design", "Cooking equipment", "Maintenance"], "Larkhaven"),
  supplier(6, "Copperleaf Coffee Systems", "F&B Equipment", "Espresso machines, training and service contracts for hotel cafés and bars.", ["Espresso machines", "Barista training", "Service plans"], "Marrowick"),
  supplier(7, "Greenwell Energy", "Energy & Sustainability", "Heat pumps, solar and energy audits for hotels.", ["Energy audits", "Heat pumps", "Solar PV"], "Kestrel Point", true),
  supplier(8, "Clearflow Water", "Energy & Sustainability", "Water-saving fittings, leak detection and monitoring.", ["Aerators", "Leak detection", "Monitoring"], "Verasca"),
  supplier(9, "Harbour & Hearth Amenities", "Guest Amenities", "Refillable bathroom amenities and dispensers for hotels.", ["Refillable dispensers", "Toiletries", "Custom scents"], "Cindral Bay"),
  supplier(10, "Petal & Stone Studio", "Design & Architecture", "Interior design for boutique hotels, restaurants and spas.", ["Interior design", "FF&E specification", "Brand environments"], "Valcourt", true),
  supplier(11, "Northgate Architects", "Design & Architecture", "Architects specialising in hotel conversions and adaptive reuse.", ["Feasibility studies", "Conversions", "Planning"], "Oremont"),
  supplier(12, "Ledgerline Advisory", "Consulting & Services", "Hotel asset management, feasibility and revenue consulting.", ["Feasibility", "Asset management", "Revenue strategy"], "Larkhaven"),
  supplier(13, "Wayfinder Training", "Consulting & Services", "Service and leadership training for hotel teams.", ["Service training", "Leadership", "Onboarding"], "Skerra"),
  supplier(14, "Quiethour Acoustics", "Design & Architecture", "Acoustic design and soundproofing for guestrooms and public spaces.", ["Acoustic surveys", "Soundproofing", "Panels"], "Port Elden"),
];

export const events: HospitalityEvent[] = [
  { title: "Revenue Management Masterclass for Independent Hotels", slug: "revenue-masterclass-independents", type: "Webinar", starts_at: "2027-01-14T10:00:00.000Z", ends_at: "2027-01-14T11:00:00.000Z", location: "Online", summary: "A practical one-hour session on pricing, channels and forecasting for independent hoteliers.", topics: ["Revenue", "Independent hotels"] },
  { title: "Project Passion Hospitality Design Forum", slug: "hospitality-design-forum-2027", type: "Conference", starts_at: "2027-02-10T08:30:00.000Z", ends_at: "2027-02-11T17:00:00.000Z", location: "The Customs House, Marrowick", summary: "Two days of talks and site visits on lobbies, guestrooms, conversions and materials.", topics: ["Design", "Conversions"] },
  { title: "Sustainability in Practice: Energy and Water", slug: "sustainability-in-practice-energy-water", type: "Webinar", starts_at: "2027-02-25T14:00:00.000Z", ends_at: "2027-02-25T15:00:00.000Z", location: "Online", summary: "Operators share the measures that cut energy and water use without affecting guests.", topics: ["Sustainability", "Operations"] },
  { title: "General Managers' Roundtable", slug: "general-managers-roundtable-spring", type: "Roundtable", starts_at: "2027-03-18T12:00:00.000Z", ends_at: "2027-03-18T15:00:00.000Z", location: "Halcyon Valcourt Riverside, Valcourt", summary: "An invitation-only lunch discussion on staffing, retention and leadership.", topics: ["Leadership", "Staffing"] },
  { title: "Project Passion Hospitality Awards 2027", slug: "hospitality-awards-2027", type: "Awards", starts_at: "2027-05-20T18:30:00.000Z", ends_at: "2027-05-20T23:00:00.000Z", location: "Larkhaven Waterfront", summary: "Celebrating the hotels, teams and people setting new standards in hospitality.", topics: ["Awards"] },
  { title: "Hotel Technology Briefing: Cloud PMS", slug: "hotel-technology-briefing-cloud-pms", type: "Webinar", starts_at: "2026-11-19T10:00:00.000Z", ends_at: "2026-11-19T11:00:00.000Z", location: "Online", summary: "What to plan for before, during and after a property management system migration.", topics: ["Technology"] },
  { title: "Food & Beverage Leaders' Breakfast", slug: "fb-leaders-breakfast-autumn", type: "Roundtable", starts_at: "2026-10-22T07:30:00.000Z", ends_at: "2026-10-22T09:30:00.000Z", location: "Northlight Port Elden", summary: "A morning conversation on local sourcing, breakfast waste and hotel restaurants.", topics: ["Food & Beverage"] },
].map((e, i) => ({ id: id("f4000000", i + 1), ...e }) as HospitalityEvent);

const issue = (n: number, slug: string, label: string, theme: string, published_at: string, editor_letter: string, contents: MagazineIssue["contents"]): MagazineIssue => ({
  id: id("f5000000", n), slug, label, theme, cover_image: `/images/magazine/${slug}.webp`, published_at, editor_letter, contents,
});

export const issues: MagazineIssue[] = [
  issue(1, "december-2026", "December 2026", "The Design Issue", "2026-12-01", "This month we look at how lobbies, guestrooms and conversions are reshaping what a hotel can be.", [
    { title: "The lobby is the new living room", section: "Cover story", page: 18, article_slug: "the-lobby-is-the-new-living-room" },
    { title: "From offices to suites", section: "Development", page: 28, article_slug: "office-to-hotel-adaptive-reuse-conversions" },
    { title: "Inside a customs house renovation", section: "Design", page: 36, article_slug: "cobalt-pine-customs-house-renovation" },
    { title: "One on one: running an island resort", section: "Leadership", page: 44, article_slug: "one-on-one-gm-island-resort-ferry" },
    { title: "Biophilic guestrooms, practically", section: "Design guide", page: 52, article_slug: "practical-guide-biophilic-guestrooms" },
  ]),
  issue(2, "november-2026", "November 2026", "The Operations Issue", "2026-11-01", "Revenue, housekeeping and reviews: the everyday disciplines that make or break a hotel.", [
    { title: "Revenue management, where to start", section: "Cover story", page: 16, article_slug: "revenue-management-independent-hotels-where-to-start" },
    { title: "Rethinking housekeeping schedules", section: "Operations", page: 26, article_slug: "rethinking-housekeeping-schedules" },
    { title: "Answering guest reviews", section: "Guest experience", page: 34, article_slug: "guest-review-response-playbook" },
    { title: "Cutting breakfast waste", section: "Food & Beverage", page: 42, article_slug: "cutting-breakfast-buffet-food-waste" },
  ]),
  issue(3, "october-2026", "October 2026", "The Technology Issue", "2026-10-01", "From cloud systems to smart rooms, technology that gives staff more time for guests.", [
    { title: "The cloud PMS checklist", section: "Cover story", page: 18, article_slug: null },
    { title: "Mobile keys, human welcomes", section: "Guest tech", page: 30, article_slug: null },
    { title: "Data every GM should watch", section: "Operations", page: 38, article_slug: null },
  ]),
  issue(4, "september-2026", "September 2026", "The Sustainability Issue", "2026-09-01", "Practical steps towards lower-impact hotels, from boilers to bathrooms.", [
    { title: "The heat pump question", section: "Cover story", page: 16, article_slug: null },
    { title: "Water you won't miss", section: "Operations", page: 28, article_slug: null },
    { title: "Amenities without the plastic", section: "Guest experience", page: 36, article_slug: null },
  ]),
  issue(5, "august-2026", "August 2026", "The Food & Beverage Issue", "2026-08-01", "Why the best hotel restaurants are cooking for their neighbourhoods.", [
    { title: "Local-first dining", section: "Cover story", page: 18, article_slug: null },
    { title: "The rooftop economy", section: "Bars", page: 30, article_slug: null },
  ]),
  issue(6, "july-2026", "July 2026", "The Resorts Issue", "2026-07-01", "Island logistics, dune-friendly design and the future of the resort.", [
    { title: "Designing with the dunes", section: "Cover story", page: 16, article_slug: null },
    { title: "Season-stretching ideas", section: "Revenue", page: 28, article_slug: null },
  ]),
];

const job = (n: number, j: Omit<JobListing, "id" | "apply_email">): JobListing => ({ id: id("f6000000", n), apply_email: "careers@example.com", ...j });

export const jobs: JobListing[] = [
  job(1, { title: "Front Office Manager", employer: "Northlight Port Elden", location: "Port Elden", department: "Front Office", contract: "Full-time", posted_at: "2026-12-08", summary: "Lead a friendly front office team in a new lifestyle hotel. Experience with cloud PMS an advantage." }),
  job(2, { title: "Sous Chef", employer: "Cobalt & Pine Customs House", location: "Marrowick", department: "Food & Beverage", contract: "Full-time", posted_at: "2026-12-07", summary: "Support our executive chef in a local-first courtyard restaurant." }),
  job(3, { title: "Revenue Analyst", employer: "Tidewater Hospitality Group", location: "Kestrel Point (hybrid)", department: "Revenue", contract: "Full-time", posted_at: "2026-12-06", summary: "Forecasting, pricing and reporting across a coastal hotel portfolio." }),
  job(4, { title: "Housekeeping Supervisor", employer: "Halcyon Valcourt Riverside", location: "Valcourt", department: "Housekeeping", contract: "Full-time", posted_at: "2026-12-04", summary: "Pre-opening role leading a team in a new upper-upscale hotel." }),
  job(5, { title: "Seasonal Guest Experience Host", employer: "Halcyon Skerra Lodge", location: "Skerra", department: "Front Office", contract: "Seasonal", posted_at: "2026-12-03", summary: "Spring–autumn role on a small island; staff accommodation provided." }),
  job(6, { title: "Director of Sales", employer: "Meridia Larkhaven Waterfront", location: "Larkhaven", department: "Sales & Marketing", contract: "Full-time", posted_at: "2026-12-01", summary: "Build the meetings and events business ahead of the hotel's relaunch." }),
  job(7, { title: "Maintenance Technician", employer: "Saltmarsh Inns", location: "Ashby Fen", department: "Engineering", contract: "Full-time", posted_at: "2026-11-29", summary: "Hands-on role across three inns, including heat pump and energy projects." }),
  job(8, { title: "Bar Supervisor", employer: "Northlight Port Elden", location: "Port Elden", department: "Food & Beverage", contract: "Part-time", posted_at: "2026-11-27", summary: "Run our cocktail bar three evenings a week." }),
  job(9, { title: "Hotel Manager", employer: "Cobalt & Pine Valcourt Arcade", location: "Valcourt", department: "Management", contract: "Full-time", posted_at: "2026-11-25", summary: "Pre-opening hotel manager for a 64-room conversion opening in 2028." }),
];
