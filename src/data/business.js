export const BUSINESS = {
  name: 'ElectroFix EV Care',
  tagline: "Jaipur's Trusted Electric Two-Wheeler Repair & Service Center",
  rating: '5.0',
  reviewCount: 8,
  address:
    'ElectroFix EV Care, Vijay Singh Pathik Nagar, Plot No 4, Jan Path, Vikas Nagar, Pratik Nagar, Jhotwara, Jaipur, Jaipur Nagar Nigam Area, Rajasthan 302012',
  shortAddress: 'Plot No 4, Jan Path, Jhotwara, Jaipur, Jaipur Nagar Nigam Area',
  timings: 'Open Daily • Closes 7:00 PM',
  primaryPhoneDisplay: '+91 95299 48612',
  primaryPhoneShort: '95299 48612',
  primaryPhoneTel: 'tel:+919529948612',
  whatsappNumber: '919529948612',
  secondaryPhones: [
    { display: '+91 73000 72777', tel: 'tel:+917300072777' },
    { display: '+91 63759 20306', tel: 'tel:+916375920306' },
  ],
  instagramUrl:
    'https://www.instagram.com/electrofix_ev_care?bqrl=NXlmN3Q0cHduZGx1&utm_source=qr',
  instagramHandle: '@electrofix_ev_care',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=ElectroFix+EV+Care,+Vijay+Singh+Pathik+Nagar,+Plot+No+4,+Jan+Path,+Vikas+Nagar,+Pratik+Nagar,+Jhotwara,+Jaipur,+Jaipur+Nagar+Nigam+Area,+Rajasthan+302012&output=embed',
  mapsLinkUrl:
    'https://www.google.com/maps/search/?api=1&query=ElectroFix+EV+Care,+Vijay+Singh+Pathik+Nagar,+Plot+No+4,+Jan+Path,+Vikas+Nagar,+Pratik+Nagar,+Jhotwara,+Jaipur,+Jaipur+Nagar+Nigam+Area,+Rajasthan+302012',
};

export const SERVICES = [
  {
    id: 'general-service',
    title: 'Complete EV General Service & Checkup',
    shortTitle: 'General Service',
    description:
      'End-to-end 30-point inspection covering drivetrain, fasteners, bearings, throttle calibration, lighting, and cleaning to keep your daily ride smooth.',
    accent: 'blue',
    badge: 'Most Popular',
    highlights: ['30-point health check', 'Throttle & switch tune', 'Same-day delivery'],
  },
  {
    id: 'battery-bms',
    title: 'Battery Health Check & BMS Diagnostics',
    shortTitle: 'Battery & BMS',
    description:
      'Accurate cell-balancing, load testing, range-drop troubleshooting, and Battery Management System (BMS) error resolution for lithium-ion packs.',
    accent: 'orange',
    badge: 'Specialist Care',
    highlights: ['Cell voltage testing', 'BMS fault decoding', 'Thermal safety check'],
  },
  {
    id: 'motor-controller',
    title: 'Motor, Controller & Wiring Repair',
    shortTitle: 'Motor & Controller',
    description:
      'Precision repair for BLDC hub motors, phase wires, hall sensors, MOSFET controllers, and burnt connectors with proper waterproofing.',
    accent: 'blue',
    badge: 'Core Expertise',
    highlights: ['Hall sensor & phase fix', 'Controller diagnostics', 'Sealed wiring harness'],
  },
  {
    id: 'charger-repair',
    title: 'Charger Repair & Replacement',
    shortTitle: 'Charger Repair',
    description:
      'Fast troubleshooting for slow charging, cut-off failures, blinking error LEDs, power cord damage, and compatible genuine charger replacements.',
    accent: 'orange',
    badge: 'Quick Turnaround',
    highlights: ['Output calibration', 'Port & plug repair', 'Surge protection check'],
  },
  {
    id: 'brakes-tyres',
    title: 'Brake, Tyre & Suspension Work',
    shortTitle: 'Brakes & Suspension',
    description:
      'Disc pad replacement, drum adjustments, fork oil & shock servicing, tubeless tyre punctures, and wheel alignment for confident city braking.',
    accent: 'blue',
    badge: 'Safety First',
    highlights: ['Disc & drum overhaul', 'Shock absorber service', 'Tubeless tyre care'],
  },
  {
    id: 'software-sensors',
    title: 'Software/Dashboard & Sensor Fixing',
    shortTitle: 'Dashboard & Sensors',
    description:
      'Resolution of blank or glitching clusters, side-stand/brake cutoff sensors, speedometer errors, error codes, and controller pairing issues.',
    accent: 'orange',
    badge: 'Smart Diagnostics',
    highlights: ['Error code clearing', 'Cutoff sensor fix', 'Display & harness repair'],
  },
];

export const EV_BRANDS = [
  'Ola S1 / S1 Pro',
  'Ather 450X / Rizta',
  'TVS iQube',
  'Bajaj Chetak',
  'Hero Vida V1',
  'Okinawa / Ampere',
  'Revolt / Pure EV',
];

export const REVIEWS = [
  {
    id: 'r1',
    name: 'Verified Google Reviewer',
    scooter: 'Google Maps Review',
    rating: 5,
    quote: 'Excellent service thanku electro.. 😇',
    source: 'Google Review',
    isHighlighted: true,
  },
  {
    id: 'r2',
    name: 'Verified Google Reviewer',
    scooter: 'Google Maps Review',
    rating: 5,
    quote:
      'You are doing a very good job, everyone should know how good the work is.',
    source: 'Google Review',
    isHighlighted: true,
  },
  {
    id: 'r3',
    name: 'Rahul Sharma',
    scooter: 'Ola S1 Pro • Jhotwara',
    rating: 5,
    quote:
      'Got my scooter checked for sudden range drop and brake noise. Clear explanation of the BMS report, fair pricing, and ready the same evening.',
    source: 'Jaipur EV Owner',
    isHighlighted: false,
  },
  {
    id: 'r4',
    name: 'Neha Agarwal',
    scooter: 'TVS iQube • Vaishali Nagar',
    rating: 5,
    quote:
      'Charger stopped working out of nowhere and they diagnosed and fixed it quickly without pushing unnecessary replacements. Very polite team.',
    source: 'Jaipur EV Owner',
    isHighlighted: false,
  },
];

export const WHY_US_FEATURES = [
  {
    title: 'EV-Only Specialist Technicians',
    description:
      'Dedicated high-voltage & low-voltage electric scooter expertise—not a petrol garage guessing at controllers and BMS boards.',
    icon: 'cpu',
  },
  {
    title: 'Transparent Estimates First',
    description:
      'We inspect thoroughly, show you the exact fault, and share a clear cost estimate on WhatsApp before starting any paid repair.',
    icon: 'fileCheck',
  },
  {
    title: 'Same-Day Service Support',
    description:
      'Most general services, brake jobs, sensor fixes, and charger checks are completed and delivered the same day before 7:00 PM.',
    icon: 'clock',
  },
  {
    title: 'Genuine & Tested Spare Parts',
    description:
      'Reliable, warranty-backed connectors, brake pads, chargers, controllers, and sensors sourced for long-term Jaipur road durability.',
    icon: 'shieldCheck',
  },
];
