import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { User } from '../models/User.js';
import { College } from '../models/College.js';
import { Equipment } from '../models/Equipment.js';
import { RentalRequest } from '../models/RentalRequest.js';
import { Notification } from '../models/Notification.js';

dotenv.config();

// This reset deletes records. Never use the application's deployment URI here.
const connStr = 'mongodb://127.0.0.1:27017/edurent_demo';
const demoPassword = process.env.DEMO_PASSWORD;
if (process.env.NODE_ENV === 'production' || process.env.RESET_LOCAL_DEMO !== 'true' ||
    !demoPassword || demoPassword.length < 16 || Buffer.byteLength(demoPassword) > 72) {
  throw new Error('Local edurent_demo only. Set RESET_LOCAL_DEMO=true and DEMO_PASSWORD (16+ characters, at most 72 bytes).');
}

const seedDatabase = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(connStr, { serverSelectionTimeoutMS: 5000 });
    console.log('MongoDB Connected.');

    // Clear ALL existing collections
    await User.deleteMany({});
    await Equipment.deleteMany({});
    await RentalRequest.deleteMany({});
    await Notification.deleteMany({});
    await College.deleteMany({});
    console.log('Cleared all collections.');

    // ═══════════════════════════════════════════════
    // 1. SEED COLLEGES (6)
    // ═══════════════════════════════════════════════
    const colleges = await College.insertMany([
      {
        name: 'SRM Institute of Science and Technology',
        shortName: 'SRM IST',
        logo: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=200&q=80',
        city: 'Kattankulathur', state: 'Tamil Nadu',
        address: 'SRM Nagar, Kattankulathur, Chengalpattu District, 603203',
        contactEmail: 'labadmin@srmist.edu.in',
        partnerColleges: ['IIT Madras', 'Anna University', 'VIT Vellore', 'NIT Trichy']
      },
      {
        name: 'Vellore Institute of Technology',
        shortName: 'VIT Vellore',
        logo: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=200&q=80',
        city: 'Vellore', state: 'Tamil Nadu',
        address: 'Vellore Campus, Tiruvalam Rd, Katpadi, Vellore, 632014',
        contactEmail: 'labs@vit.ac.in',
        partnerColleges: ['SRM IST', 'IIT Madras', 'BITS Pilani']
      },
      {
        name: 'Indian Institute of Technology Madras',
        shortName: 'IIT Madras',
        logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=200&q=80',
        city: 'Chennai', state: 'Tamil Nadu',
        address: 'IIT P.O., Sardar Patel Road, Guindy, Chennai, 600036',
        contactEmail: 'research.labs@iitm.ac.in',
        partnerColleges: ['SRM IST', 'VIT Vellore', 'Anna University', 'NIT Trichy']
      },
      {
        name: 'Anna University College of Engineering',
        shortName: 'Anna University',
        logo: 'https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?auto=format&fit=crop&w=200&q=80',
        city: 'Chennai', state: 'Tamil Nadu',
        address: 'Sardar Patel Road, Guindy, Chennai, 600025',
        contactEmail: 'equipment@annauniv.edu',
        partnerColleges: ['IIT Madras', 'SRM IST', 'NIT Trichy']
      },
      {
        name: 'Birla Institute of Technology and Science',
        shortName: 'BITS Pilani',
        logo: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=200&q=80',
        city: 'Pilani', state: 'Rajasthan',
        address: 'Vidya Vihar Campus, Pilani, Rajasthan, 333031',
        contactEmail: 'central.lab@pilani.bits-pilani.ac.in',
        partnerColleges: ['VIT Vellore', 'IIT Madras']
      },
      {
        name: 'National Institute of Technology Tiruchirappalli',
        shortName: 'NIT Trichy',
        logo: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?auto=format&fit=crop&w=200&q=80',
        city: 'Tiruchirappalli', state: 'Tamil Nadu',
        address: 'Tanjore Main Road, Tiruchirappalli, Tamil Nadu 620015',
        contactEmail: 'labmanager@nitt.edu',
        partnerColleges: ['IIT Madras', 'Anna University', 'SRM IST']
      }
    ]);
    console.log(`Seeded ${colleges.length} colleges.`);

    // ═══════════════════════════════════════════════
    // 2. SEED USERS
    //    3 Students + 1 Admin per college (6) + 1 Super Admin
    // ═══════════════════════════════════════════════
    const pass = await bcrypt.hash(demoPassword, 10);

    await User.insertMany([
      // 3 STUDENTS
      {
        name: 'Aditya Verma',
        email: 'aditya.verma@student.srmist.edu.in',
        password: pass, role: 'STUDENT',
        college: 'SRM IST', department: 'Electronics & Communication Engineering',
        year: '3rd Year B.Tech', studentId: 'RA2111003010452', phone: '+91 98765 43210'
      },
      {
        name: 'Priya Sundaram',
        email: 'priya.sundaram@student.vit.ac.in',
        password: pass, role: 'STUDENT',
        college: 'VIT Vellore', department: 'Mechanical Engineering',
        year: '4th Year B.Tech', studentId: '21BME0312', phone: '+91 98765 43211'
      },
      {
        name: 'Rahul Kulkarni',
        email: 'rahul.kulkarni@student.iitm.ac.in',
        password: pass, role: 'STUDENT',
        college: 'IIT Madras', department: 'Computer Science & AI',
        year: '2nd Year M.Tech', studentId: 'CS22M014', phone: '+91 98765 43212'
      },
      // 6 COLLEGE ADMINS (one per college)
      {
        name: 'Dr. Meenakshi Ramanathan',
        email: 'admin@srmist.edu.in',
        password: pass, role: 'COLLEGE_ADMIN',
        college: 'SRM IST', department: 'Dean of Research & Infrastructure',
        year: 'Administrator', studentId: 'ADM-SRM-001', phone: '+91 98840 99887',
        designation: 'College Administrator', city: 'Kattankulathur', state: 'Tamil Nadu', country: 'India'
      },
      {
        name: 'Prof. K. R. Natesan',
        email: 'admin@vit.ac.in',
        password: pass, role: 'COLLEGE_ADMIN',
        college: 'VIT Vellore', department: 'Automotive & Robotics Center',
        year: 'Administrator', studentId: 'ADM-VIT-001', phone: '+91 94440 54321',
        designation: 'College Administrator', city: 'Vellore', state: 'Tamil Nadu', country: 'India'
      },
      {
        name: 'Prof. R. Subramaniam',
        email: 'admin@iitm.ac.in',
        password: pass, role: 'COLLEGE_ADMIN',
        college: 'IIT Madras', department: 'Dean of Infrastructure',
        year: 'Administrator', studentId: 'ADM-IITM-001', phone: '+91 94440 11234',
        designation: 'College Administrator', city: 'Chennai', state: 'Tamil Nadu', country: 'India'
      },
      {
        name: 'Dr. S. Annamalai',
        email: 'admin@annauniv.edu',
        password: pass, role: 'COLLEGE_ADMIN',
        college: 'Anna University', department: 'Engineering Infrastructure',
        year: 'Administrator', studentId: 'ADM-AU-001', phone: '+91 94440 22345',
        designation: 'College Administrator', city: 'Chennai', state: 'Tamil Nadu', country: 'India'
      },
      {
        name: 'Dr. Vikram Pillai',
        email: 'admin@pilani.bits-pilani.ac.in',
        password: pass, role: 'COLLEGE_ADMIN',
        college: 'BITS Pilani', department: 'Laboratory Infrastructure Division',
        year: 'Administrator', studentId: 'ADM-BITS-001', phone: '+91 94440 33456',
        designation: 'College Administrator', city: 'Pilani', state: 'Rajasthan', country: 'India'
      },
      {
        name: 'Prof. S. Balakrishnan',
        email: 'admin@nitt.edu',
        password: pass, role: 'COLLEGE_ADMIN',
        college: 'NIT Trichy', department: 'Central Laboratory Management',
        year: 'Administrator', studentId: 'ADM-NIT-001', phone: '+91 94440 44567',
        designation: 'College Administrator', city: 'Tiruchirappalli', state: 'Tamil Nadu', country: 'India'
      },
      // SUPER ADMIN
      {
        name: 'EduRent Super Admin',
        email: 'superadmin@edurent.edu',
        password: pass, role: 'SUPER_ADMIN',
        college: 'SRM IST', department: 'EduRent Network Operations',
        year: 'System Director', studentId: 'SUPER-001', phone: '+91 99999 00000'
      }
    ]);
    console.log('Seeded 3 students + 6 college admins + 1 super admin.');

    // ═══════════════════════════════════════════════
    // 3. SEED EQUIPMENT — 45 items, 9 categories, 6 colleges
    // ═══════════════════════════════════════════════
    const imgs = {
      lab:        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
      robotics:   'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
      fab:        'https://images.unsplash.com/photo-1631541909061-71e349d1f203?auto=format&fit=crop&w=600&q=80',
      science:    'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
      computing:  'https://images.unsplash.com/photo-1625296276703-3fbc924f07b5?auto=format&fit=crop&w=600&q=80',
      media:      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=600&q=80',
      env:        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
      electrical: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=600&q=80',
      mech:       'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=600&q=80'
    };

    const inserted = await Equipment.insertMany([
      // ── SRM IST (8 items) ────────────────────────────────────
      { name: 'Keysight InfiniiVision 500MHz Digital Oscilloscope', description: '4-channel 500 MHz oscilloscope with 5 GSa/s sampling rate, hardware serial bus decoding (I2C, SPI, UART) and built-in waveform generator.', category: 'Laboratory & Measurement', images: [imgs.lab], college: 'SRM IST', department: 'Electronics & Communication Engineering', lab: 'Signal Processing Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 450, securityDeposit: 2500, maxRentalDays: 7, location: 'Kattankulathur Campus', building: 'Tech Park Block', room: 'Room TP-604', quantity: 4, availableQuantity: 4 },
      { name: 'Rigol DG1062Z Function Generator', description: 'Dual-channel 60 MHz function generator with 200 MSa/s sampling, 16k points arbitrary waveforms and frequency sweep.', category: 'Laboratory & Measurement', images: [imgs.lab], college: 'SRM IST', department: 'Electrical Engineering', lab: 'VLSI & Circuits Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 280, securityDeposit: 1800, maxRentalDays: 5, location: 'Kattankulathur Campus', building: 'Tech Park Block', room: 'Room TP-602', quantity: 3, availableQuantity: 3 },
      { name: 'Arduino Mega 2560 Starter Kit', description: 'Complete kit with Arduino Mega 2560 R3, breadboard, 65+ components, sensors, motors and step-by-step learning guide.', category: 'Robotics & Electronics', images: [imgs.robotics], college: 'SRM IST', department: 'Robotics & Automation', lab: 'IoT Maker Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 150, securityDeposit: 800, maxRentalDays: 14, location: 'Kattankulathur Campus', building: 'Innovation Hub', room: 'Room IH-301', quantity: 10, availableQuantity: 8 },
      { name: 'Formlabs Form 3+ SLA 3D Printer', description: 'Low Force Stereolithography with 25-micron layer resolution. Ideal for engineering-grade parts and biomedical prototyping.', category: 'Fabrication & Prototyping', images: [imgs.fab], college: 'SRM IST', department: 'Mechanical & Mechatronics', lab: 'Additive Manufacturing Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'PARTNER_ONLY', allowedColleges: ['IIT Madras', 'Anna University', 'VIT Vellore'], rentalPrice: 650, securityDeposit: 4000, maxRentalDays: 5, location: 'Kattankulathur Campus', building: 'Basic Engineering Block', room: 'Room BE-102', quantity: 2, availableQuantity: 2 },
      { name: 'FLIR E8-XT Thermal Imaging Camera', description: '320x240 IR resolution thermal camera with MSX image enhancement. Used for PCB fault detection and thermal analysis.', category: 'Science & Research', images: [imgs.science], college: 'SRM IST', department: 'Aerospace & Thermal Engineering', lab: 'Heat Transfer Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 350, securityDeposit: 3000, maxRentalDays: 3, location: 'Kattankulathur Campus', building: 'Aero Hangar', room: 'Room AH-08', quantity: 2, availableQuantity: 2 },
      { name: 'NVIDIA GeForce RTX 4090 GPU Workstation', description: 'High-performance GPU workstation with RTX 4090 (24GB VRAM), 64GB DDR5 RAM, AMD Ryzen 9 7950X. For deep learning, 3D rendering and scientific computation.', category: 'Computing & AI', images: [imgs.computing], college: 'SRM IST', department: 'Computer Science & Engineering', lab: 'AI Research Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OWN_COLLEGE_ONLY', rentalPrice: 800, securityDeposit: 10000, maxRentalDays: 7, location: 'Kattankulathur Campus', building: 'CS Tower', room: 'Room CS-505', quantity: 3, availableQuantity: 2 },
      { name: 'Canon EOS R5 Mirrorless DSLR Kit', description: '45MP full-frame mirrorless camera with 8K RAW video, in-body image stabilisation and RF 24-105mm f/4L kit lens.', category: 'Media & Design', images: [imgs.media], college: 'SRM IST', department: 'Mass Communication & Media Arts', lab: 'Media Studio', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 500, securityDeposit: 5000, maxRentalDays: 3, location: 'Kattankulathur Campus', building: 'Arts Block', room: 'Room AB-201', quantity: 2, availableQuantity: 2 },
      { name: 'Yokogawa WT310E Digital Power Analyzer', description: 'Single-phase precision power analyzer measuring voltage, current, power, harmonics and efficiency for AC/DC analysis.', category: 'Electrical & Power', images: [imgs.electrical], college: 'SRM IST', department: 'Electrical Engineering', lab: 'Power Systems Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'PARTNER_ONLY', allowedColleges: ['VIT Vellore', 'Anna University'], rentalPrice: 400, securityDeposit: 3500, maxRentalDays: 5, location: 'Kattankulathur Campus', building: 'EEE Block', room: 'Room EEE-401', quantity: 2, availableQuantity: 2 },

      // ── VIT Vellore (7 items) ────────────────────────────────
      { name: 'NVIDIA Jetson Orin Nano Developer Kit (8GB)', description: '1024-core NVIDIA Ampere GPU, 64-bit ARM CPU delivering 40 TOPS. Ideal for edge AI, autonomous robotics and embedded computer vision.', category: 'Robotics & Electronics', images: [imgs.robotics], college: 'VIT Vellore', department: 'School of Computer Science', lab: 'Robotics & AI Hub', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 200, securityDeposit: 1500, maxRentalDays: 14, location: 'Vellore Campus', building: 'Technology Tower', room: 'Room TT-214', quantity: 5, availableQuantity: 5 },
      { name: 'Raspberry Pi 4 Model B (8GB) Kit', description: 'Full kit with Raspberry Pi 4 (8GB RAM), 32GB SD card, camera module, GPIO breakout board and starter components.', category: 'Robotics & Electronics', images: [imgs.robotics], college: 'VIT Vellore', department: 'Computer Applications & IoT', lab: 'IoT Innovation Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 120, securityDeposit: 700, maxRentalDays: 14, location: 'Vellore Campus', building: 'Technology Tower', room: 'Room TT-210', quantity: 8, availableQuantity: 7 },
      { name: 'Olympus BX53 Optical Research Microscope', description: 'Upright compound brightfield/darkfield/DIC microscope with 1000x magnification, trinocular head and integrated 20MP camera.', category: 'Science & Research', images: [imgs.science], college: 'VIT Vellore', department: 'Biotechnology & Nanotechnology', lab: 'Biotech Research Centre', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 300, securityDeposit: 3000, maxRentalDays: 3, location: 'Vellore Campus', building: 'Biotech Block', room: 'Room BT-105', quantity: 3, availableQuantity: 3 },
      { name: 'Creality Ender-3 Pro FDM 3D Printer', description: 'Open-source 220x220x250mm FDM 3D printer supporting PLA, ABS, PETG, TPU filaments for rapid prototyping.', category: 'Fabrication & Prototyping', images: [imgs.fab], college: 'VIT Vellore', department: 'Mechanical Engineering', lab: 'Prototyping Workshop', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 180, securityDeposit: 1000, maxRentalDays: 7, location: 'Vellore Campus', building: 'Mechanical Block', room: 'Room ME-303', quantity: 6, availableQuantity: 5 },
      { name: '40W CO2 Laser Cutter & Engraver', description: '40W CO2 laser cutter/engraver with 400x600mm working area. Cuts wood, acrylic, leather; engraves metals.', category: 'Fabrication & Prototyping', images: [imgs.fab], college: 'VIT Vellore', department: 'Product Design', lab: 'Fabrication Studio', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'PARTNER_ONLY', allowedColleges: ['SRM IST', 'Anna University'], rentalPrice: 400, securityDeposit: 3500, maxRentalDays: 3, location: 'Vellore Campus', building: 'Design Studio', room: 'Room DS-201', quantity: 2, availableQuantity: 2 },
      { name: 'Eppendorf 5424R Refrigerated Centrifuge', description: 'Benchtop centrifuge with 15,000 RPM max speed, temperature range -10 to +40C, rotor for 1.5/2.0 mL tubes.', category: 'Science & Research', images: [imgs.science], college: 'VIT Vellore', department: 'Biotechnology & Nanotechnology', lab: 'Molecular Biology Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OWN_COLLEGE_ONLY', rentalPrice: 250, securityDeposit: 2000, maxRentalDays: 3, location: 'Vellore Campus', building: 'Biotech Block', room: 'Room BT-208', quantity: 2, availableQuantity: 2 },
      { name: 'Davis Vantage Pro 2 Weather Station', description: 'Professional wireless weather station measuring temperature, humidity, pressure, rainfall, wind speed and UV index.', category: 'Environmental & Field', images: [imgs.env], college: 'VIT Vellore', department: 'Environmental Sciences', lab: 'Field Monitoring Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 200, securityDeposit: 1500, maxRentalDays: 7, location: 'Vellore Campus', building: 'Science Block', room: 'Room SC-102', quantity: 2, availableQuantity: 2 },

      // ── IIT Madras (7 items) ──────────────────────────────────
      { name: 'Bantam Tools Desktop PCB CNC Milling Machine', description: 'High-precision desktop CNC mill for PCB prototyping, aluminum milling, and engineering parts with 0.001 inch positional accuracy.', category: 'Fabrication & Prototyping', images: [imgs.fab], college: 'IIT Madras', department: 'Centre for Innovation (CFI)', lab: 'Product Design Workshop', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'PARTNER_ONLY', allowedColleges: ['SRM IST', 'VIT Vellore', 'Anna University'], rentalPrice: 500, securityDeposit: 3500, maxRentalDays: 7, location: 'Chennai Campus', building: 'CFI Building', room: 'Workshop 3', quantity: 2, availableQuantity: 2 },
      { name: 'Tektronix MDO3104 Mixed Domain Oscilloscope', description: '1 GHz, 4-channel oscilloscope with built-in spectrum analyzer, arbitrary waveform generator, logic analyzer and protocol decoding.', category: 'Laboratory & Measurement', images: [imgs.lab], college: 'IIT Madras', department: 'Electrical Engineering', lab: 'Advanced Instrumentation Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 700, securityDeposit: 5000, maxRentalDays: 5, location: 'Chennai Campus', building: 'EE Department', room: 'Room EE-301', quantity: 3, availableQuantity: 3 },
      { name: 'Meta Quest 3 VR Headset (Research Edition)', description: 'Mixed reality headset with 2064x2208 per eye resolution, inside-out 6DoF tracking. Used for simulation-based research and VR training.', category: 'Computing & AI', images: [imgs.computing], college: 'IIT Madras', department: 'Computer Science', lab: 'HCI & XR Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 400, securityDeposit: 5000, maxRentalDays: 5, location: 'Chennai Campus', building: 'CSE Block', room: 'Room CSE-401', quantity: 4, availableQuantity: 4 },
      { name: 'Hioki IM3536 LCR Meter', description: 'Precision LCR meter with 4Hz to 8MHz frequency range, four-terminal measurement, 0.05% basic accuracy for passive component characterisation.', category: 'Laboratory & Measurement', images: [imgs.lab], college: 'IIT Madras', department: 'Applied Mechanics & Materials', lab: 'Materials Characterization Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 350, securityDeposit: 2500, maxRentalDays: 5, location: 'Chennai Campus', building: 'Applied Mechanics Dept', room: 'Room AM-205', quantity: 3, availableQuantity: 3 },
      { name: 'AMETEK Sorensen XG 500W DC Power Supply', description: '0-600V / 0-1.7A programmable DC power supply with GPIB, RS-232, USB control for precision electronics testing.', category: 'Electrical & Power', images: [imgs.electrical], college: 'IIT Madras', department: 'Electrical Engineering', lab: 'Power Electronics Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 300, securityDeposit: 2000, maxRentalDays: 7, location: 'Chennai Campus', building: 'EE Department', room: 'Room EE-405', quantity: 5, availableQuantity: 5 },
      { name: 'Mitutoyo 150mm Digital Vernier Caliper Set', description: 'IP67 water-resistant digital calipers with 0.01mm resolution, absolute encoder and large LCD display. Set of 5 units.', category: 'Mechanical Engineering', images: [imgs.mech], college: 'IIT Madras', department: 'Mechanical Engineering', lab: 'Metrology Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 80, securityDeposit: 500, maxRentalDays: 7, location: 'Chennai Campus', building: 'ME Department', room: 'Room ME-101', quantity: 5, availableQuantity: 5 },
      { name: 'Agilent 8453 UV-Vis Spectrometer', description: 'Diode array UV-Vis spectrophotometer for chemical analysis, 190-1100nm wavelength range with 2 nm optical resolution.', category: 'Science & Research', images: [imgs.science], college: 'IIT Madras', department: 'Chemistry & Biotechnology Centre', lab: 'Analytical Research Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'PARTNER_ONLY', allowedColleges: ['Anna University', 'VIT Vellore'], rentalPrice: 450, securityDeposit: 4000, maxRentalDays: 3, location: 'Chennai Campus', building: 'Chemistry Block', room: 'Room CH-302', quantity: 2, availableQuantity: 1 },

      // ── Anna University (7 items) ─────────────────────────────
      { name: 'Tektronix TBS2104B Digital Storage Oscilloscope', description: '100 MHz 4-channel DSO with 1 GSa/s sampling, 10M record length, USB data logging and math functions.', category: 'Laboratory & Measurement', images: [imgs.lab], college: 'Anna University', department: 'Electronics & Communication', lab: 'ECE Signal Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 280, securityDeposit: 1500, maxRentalDays: 5, location: 'Guindy Campus', building: 'ECE Block', room: 'Room ECE-402', quantity: 5, availableQuantity: 5 },
      { name: 'ESP32 IoT Development Starter Pack', description: 'Dual-core 240MHz Xtensa LX6 MCU with WiFi + BLE. Kit includes ESP32, sensors (DHT22, PIR, ultrasonic), relay and display module.', category: 'Robotics & Electronics', images: [imgs.robotics], college: 'Anna University', department: 'Information Science', lab: 'Embedded Systems Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 100, securityDeposit: 600, maxRentalDays: 14, location: 'Guindy Campus', building: 'IT Block', room: 'Room IT-204', quantity: 12, availableQuantity: 10 },
      { name: 'Fluke 87V True RMS Digital Multimeter', description: 'Industrial-grade True RMS DMM with 0.05% DC accuracy, 1000V CAT III rating, temperature probe, diode test and capacitance.', category: 'Laboratory & Measurement', images: [imgs.lab], college: 'Anna University', department: 'Electrical Engineering', lab: 'Basic Circuits Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 120, securityDeposit: 800, maxRentalDays: 7, location: 'Guindy Campus', building: 'EEE Block', room: 'Room EEE-205', quantity: 8, availableQuantity: 8 },
      { name: 'Epilog Fusion Pro 130W Laser Cutter', description: '130W CO2 laser cutter/engraver with 812x508mm working area. High-speed galvo head for metal engraving and precision cuts.', category: 'Fabrication & Prototyping', images: [imgs.fab], college: 'Anna University', department: 'Manufacturing Engineering', lab: 'Fabrication Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'PARTNER_ONLY', allowedColleges: ['SRM IST', 'IIT Madras', 'NIT Trichy'], rentalPrice: 600, securityDeposit: 5000, maxRentalDays: 3, location: 'Guindy Campus', building: 'Manufacturing Block', room: 'Room MFG-301', quantity: 1, availableQuantity: 1 },
      { name: 'Sony PXW-Z190 Professional 4K Video Camera', description: '4K UHD camcorder with 1/3-inch 3-CMOS sensors, 25x optical zoom, dual memory card slots, ND filter and XLR audio.', category: 'Media & Design', images: [imgs.media], college: 'Anna University', department: 'Media & Communication', lab: 'Broadcasting Studio', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 450, securityDeposit: 4000, maxRentalDays: 3, location: 'Guindy Campus', building: 'Media Block', room: 'Room MB-102', quantity: 2, availableQuantity: 2 },
      { name: 'Sensirion SPS30 Air Quality Monitor Kit', description: 'PM1, PM2.5, PM4, PM10 particulate matter sensor with data logger for real-time air quality measurement. IoT-ready with UART/I2C output.', category: 'Environmental & Field', images: [imgs.env], college: 'Anna University', department: 'Environmental Engineering', lab: 'Air Quality Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 150, securityDeposit: 1000, maxRentalDays: 14, location: 'Guindy Campus', building: 'Civil Block', room: 'Room CV-310', quantity: 6, availableQuantity: 6 },
      { name: 'MTS 810 Universal Hydraulic Testing Machine', description: '100kN servo-hydraulic UTM for tension, compression and flexure testing of metals, composites and polymer materials.', category: 'Mechanical Engineering', images: [imgs.mech], college: 'Anna University', department: 'Mechanical Engineering', lab: 'Materials Testing Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'PARTNER_ONLY', allowedColleges: ['NIT Trichy', 'IIT Madras'], rentalPrice: 700, securityDeposit: 6000, maxRentalDays: 3, location: 'Guindy Campus', building: 'ME Block', room: 'Room ME-503', quantity: 1, availableQuantity: 1 },

      // ── BITS Pilani (8 items) ─────────────────────────────────
      { name: 'Xilinx Zynq UltraScale+ FPGA Development Board', description: 'MPSoC FPGA with quad-core ARM Cortex-A53, dual Cortex-R5 and 16nm FinFET FPGA fabric. Used for DSP and custom hardware accelerator design.', category: 'Robotics & Electronics', images: [imgs.robotics], college: 'BITS Pilani', department: 'Electrical & Electronics', lab: 'VLSI & Embedded Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 350, securityDeposit: 3000, maxRentalDays: 10, location: 'Pilani Campus', building: 'EEE Block', room: 'Room EEE-305', quantity: 3, availableQuantity: 3 },
      { name: 'HP ZBook Fury 16 Mobile GPU Workstation', description: 'Intel Core i9-13950HX, NVIDIA RTX 4000 Ada (12GB), 64GB RAM, 2TB NVMe. For ML training, simulation and compute-heavy research tasks.', category: 'Computing & AI', images: [imgs.computing], college: 'BITS Pilani', department: 'Computer Science Research Group', lab: 'Computational Research Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 600, securityDeposit: 8000, maxRentalDays: 7, location: 'Pilani Campus', building: 'CS Building', room: 'Room CS-201', quantity: 4, availableQuantity: 4 },
      { name: 'DJI Ronin 4D Professional Cinema Camera', description: '6K full-frame camera gimbal system with 4-axis stabilisation, integrated LiDAR, OLED touchscreen and wireless video transmission.', category: 'Media & Design', images: [imgs.media], college: 'BITS Pilani', department: 'Design & Digital Fabrication', lab: 'Digital Media Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 400, securityDeposit: 5000, maxRentalDays: 3, location: 'Pilani Campus', building: 'CPDM Block', room: 'Room CPD-104', quantity: 2, availableQuantity: 2 },
      { name: 'Kistler Piezoelectric Hydraulic Pressure Sensor Kit', description: 'High-frequency pressure transducer with 0.5-250 bar range, charge amplifier included, for combustion and hydraulic research.', category: 'Mechanical Engineering', images: [imgs.mech], college: 'BITS Pilani', department: 'Mechanical Engineering', lab: 'Fluid Mechanics Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 500, securityDeposit: 4000, maxRentalDays: 5, location: 'Pilani Campus', building: 'ME Block', room: 'Room ME-304', quantity: 2, availableQuantity: 2 },
      { name: 'Apogee EC-110 Soil Moisture Sensor Kit', description: 'Volumetric water content + electrical conductivity sensor with data logger. Used for precision agriculture and soil science research.', category: 'Environmental & Field', images: [imgs.env], college: 'BITS Pilani', department: 'Biological Sciences', lab: 'Agri-Bio Field Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 180, securityDeposit: 1200, maxRentalDays: 14, location: 'Pilani Campus', building: 'Bio Block', room: 'Field Station 2', quantity: 5, availableQuantity: 5 },
      { name: 'Chroma 63206A 2000W Electronic DC Load', description: 'Programmable DC electronic load with CC, CV, CR, CP operating modes. Tests power supplies, batteries and solar panels up to 2000W.', category: 'Electrical & Power', images: [imgs.electrical], college: 'BITS Pilani', department: 'Electrical & Electronics', lab: 'Power Electronics Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'PARTNER_ONLY', allowedColleges: ['IIT Madras', 'VIT Vellore'], rentalPrice: 450, securityDeposit: 3500, maxRentalDays: 5, location: 'Pilani Campus', building: 'EEE Block', room: 'Room EEE-402', quantity: 2, availableQuantity: 2 },
      { name: 'Sartorius Cubis II Analytical Balance (220g)', description: '0.0001g readability analytical balance with draft shield, internal calibration and GLP-compliant data output for precision lab research.', category: 'Science & Research', images: [imgs.science], college: 'BITS Pilani', department: 'Biological Sciences', lab: 'Biochemistry Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 200, securityDeposit: 2000, maxRentalDays: 5, location: 'Pilani Campus', building: 'Bio Block', room: 'Room BIO-205', quantity: 3, availableQuantity: 3 },
      { name: 'Torchmate 4x4 CNC Plasma Cutter', description: 'CNC plasma cutting table for 4x4 ft sheets, cuts steel, aluminium, brass up to 1.5 inches thick. Includes CAD/CAM software.', category: 'Mechanical Engineering', images: [imgs.mech], college: 'BITS Pilani', department: 'Mechanical Engineering', lab: 'Fabrication Workshop', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OWN_COLLEGE_ONLY', rentalPrice: 550, securityDeposit: 5000, maxRentalDays: 5, location: 'Pilani Campus', building: 'Workshop Block', room: 'Room WS-201', quantity: 1, availableQuantity: 1 },

      // ── NIT Trichy (8 items) ──────────────────────────────────
      { name: 'Agilent 34401A 6.5-Digit Digital Multimeter', description: 'Bench multimeter with 6.5-digit resolution, 300V CAT I safety rating, GPIB/RS-232 interfaces for automated test setups.', category: 'Laboratory & Measurement', images: [imgs.lab], college: 'NIT Trichy', department: 'Instrumentation & Control Engineering', lab: 'Process Control Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 200, securityDeposit: 1500, maxRentalDays: 7, location: 'Trichy Campus', building: 'ICE Block', room: 'Room ICE-302', quantity: 4, availableQuantity: 4 },
      { name: 'Saleae Logic Pro 16 Logic Analyzer', description: '16-channel logic analyzer with 500 MS/s digital capture, analog measurement, protocol decoding (SPI, I2C, UART, CAN, USB).', category: 'Laboratory & Measurement', images: [imgs.lab], college: 'NIT Trichy', department: 'ECE Department', lab: 'Digital Electronics Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 180, securityDeposit: 1200, maxRentalDays: 7, location: 'Trichy Campus', building: 'ECE Block', room: 'Room ECE-204', quantity: 5, availableQuantity: 5 },
      { name: 'Raspberry Pi Pico W IoT Starter Kit (10-pack)', description: 'Pack of 10 Pico W microcontrollers with WiFi, sensors, actuators, breadboards and components for IoT and embedded projects.', category: 'Robotics & Electronics', images: [imgs.robotics], college: 'NIT Trichy', department: 'ECE Department', lab: 'Embedded Systems Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 90, securityDeposit: 500, maxRentalDays: 14, location: 'Trichy Campus', building: 'ECE Block', room: 'Room ECE-301', quantity: 5, availableQuantity: 4 },
      { name: 'Hirox RH-2000 Digital Inspection Microscope', description: '3D measuring digital microscope with 20-2000x zoom, motorised Z-axis, polarized illumination and roughness analysis software.', category: 'Science & Research', images: [imgs.science], college: 'NIT Trichy', department: 'Metallurgical & Materials Engineering', lab: 'Materials Characterization Lab', condition: 'Excellent', availabilityStatus: 'AVAILABLE', accessPolicy: 'PARTNER_ONLY', allowedColleges: ['Anna University', 'IIT Madras'], rentalPrice: 400, securityDeposit: 4000, maxRentalDays: 3, location: 'Trichy Campus', building: 'Metallurgy Block', room: 'Room MT-205', quantity: 1, availableQuantity: 1 },
      { name: 'GeoMax Zenith35 Pro RTK GPS Device', description: 'RTK GNSS receiver with GPS, GLONASS, Galileo, BeiDou support — 1cm+1ppm RTK accuracy. For geodetic surveying and field work.', category: 'Environmental & Field', images: [imgs.env], college: 'NIT Trichy', department: 'Civil Engineering', lab: 'Geomatics Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 350, securityDeposit: 3000, maxRentalDays: 7, location: 'Trichy Campus', building: 'Civil Block', room: 'Room CV-201', quantity: 3, availableQuantity: 3 },
      { name: 'Bosch Professional SDS-Plus Rotary Hammer', description: 'Cordless SDS-Plus rotary hammer with 2J impact energy, 3-mode switching (drilling, chiselling, rotary), 5Ah battery.', category: 'Mechanical Engineering', images: [imgs.mech], college: 'NIT Trichy', department: 'Production Engineering', lab: 'Manufacturing Workshop', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OWN_COLLEGE_ONLY', rentalPrice: 120, securityDeposit: 800, maxRentalDays: 3, location: 'Trichy Campus', building: 'Workshop', room: 'Room WS-101', quantity: 4, availableQuantity: 4 },
      { name: 'Owon SPE3103 Triple-Output Bench DC Power Supply', description: '30V/3A triple-channel programmable DC power supply with OVP/OCP/OTP protection, USB control and 0.01V/1mA resolution.', category: 'Electrical & Power', images: [imgs.electrical], college: 'NIT Trichy', department: 'ECE Department', lab: 'Electronics Workshop', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'OPEN', rentalPrice: 150, securityDeposit: 1000, maxRentalDays: 7, location: 'Trichy Campus', building: 'ECE Block', room: 'Room ECE-404', quantity: 6, availableQuantity: 6 },
      { name: 'DJI Inspire 2 Drone (Research Edition)', description: 'Professional quadrotor with Zenmuse X7 camera, obstacle sensing, 87km/h max speed and 27-min flight time. For aerial surveying and remote sensing.', category: 'Environmental & Field', images: [imgs.env], college: 'NIT Trichy', department: 'Civil Engineering', lab: 'Remote Sensing Lab', condition: 'Good', availabilityStatus: 'AVAILABLE', accessPolicy: 'PARTNER_ONLY', allowedColleges: ['Anna University', 'VIT Vellore'], rentalPrice: 600, securityDeposit: 8000, maxRentalDays: 2, location: 'Trichy Campus', building: 'Civil Block', room: 'Room CV-208', quantity: 1, availableQuantity: 1 }
    ]);

    console.log(`Seeded ${inserted.length} equipment items across 9 categories.`);
    console.log('\n══════════════════════════════════════════════');
    console.log('  DATABASE SEEDING COMPLETE');
    console.log('  Colleges  : 6');
    console.log('  Equipment : ' + inserted.length + ' items | 9 categories');
    console.log('  Students  : 3');
    console.log('  Admins    : 6 college admins + 1 super admin');
    console.log('──────────────────────────────────────────────');
    console.log('  All account password: [use DEMO_PASSWORD]');
    console.log('  Students:');
    console.log('    aditya.verma@student.srmist.edu.in');
    console.log('    priya.sundaram@student.vit.ac.in');
    console.log('    rahul.kulkarni@student.iitm.ac.in');
    console.log('  College Admins:');
    console.log('    admin@srmist.edu.in');
    console.log('    admin@vit.ac.in');
    console.log('    admin@iitm.ac.in');
    console.log('    admin@annauniv.edu');
    console.log('    admin@pilani.bits-pilani.ac.in');
    console.log('    admin@nitt.edu');
    console.log('  Super Admin: superadmin@edurent.edu');
    console.log('══════════════════════════════════════════════');
    process.exit(0);
  } catch (error) {
    console.error('[SEED ERROR]', error.message);
    process.exit(1);
  }
};

seedDatabase();
