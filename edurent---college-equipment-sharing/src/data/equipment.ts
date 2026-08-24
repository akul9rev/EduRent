import { Equipment } from '../types';

export const mockEquipment: Equipment[] = [
  {
    id: 'eq-srm-01',
    collegeId: 'srm-ist',
    name: 'Keysight DSOX1204G 4-Channel Digital Oscilloscope',
    tagline: '70 MHz to 200 MHz Bandwidth with integrated WaveGen function generator',
    description: 'Professional benchtop digital storage oscilloscope featuring 4 analog channels, 1 GSa/s sample rate, and built-in 20 MHz arbitrary waveform generator. Ideal for circuit debugging, signal integrity validation, and RF waveform analysis in undergraduate and research projects.',
    category: 'Electronics & Measurement',
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'OPEN',
    location: 'Electronics & Communication Block 3',
    building: 'Tech Park Block 3',
    room: 'Room 304 (Signal Processing Lab)',
    department: 'Electronics & Communication',
    specifications: {
      'Bandwidth': '100 MHz (Upgradable to 200 MHz)',
      'Channels': '4 Analog Channels',
      'Sample Rate': '2 GSa/s half-channel, 1 GSa/s each',
      'Memory Depth': '2 Mpts per channel',
      'Waveform Update Rate': '50,000 wfms/sec',
      'Input Impedance': '1 MΩ ± 1%',
      'Display': '7-inch WVGA TFT Color LCD',
      'Connectivity': 'USB 2.0 Host & Device, LAN (LXI)'
    },
    rentalPrice: 100, // ₹100/day
    securityDeposit: 500,
    maxRentalDays: 4,
    provider: {
      name: 'Dr. K. Ravichandran',
      role: 'Lab Director & Senior Professor',
      department: 'ECE Department',
      labName: 'Advanced Instrumentation & Signal Lab',
      email: 'ravichandran.k@srmist.edu.in',
      phone: '+91 44 2741 7000'
    },
    lastInspection: 'August 14, 2026',
    createdAt: '2026-05-10',
    totalUnits: 6,
    availableUnits: 4,
    instructions: [
      'Always ground the probe reference lead before probing high voltage circuits.',
      'Do not exceed maximum input voltage of 300 V RMS CAT I.',
      'Return with all 4 x10/x1 passive probes and the calibration cable in the safety foam case.'
    ],
    includedItems: [
      'Keysight DSOX1204G Main Unit',
      '4x 100 MHz Passive Probes (N2140A)',
      'AC Power Cable & Ground Strap',
      'BNC-to-Alligator Clip Adapter Cable',
      'Padded Hard Shell Carrying Case'
    ],
    safetyGuidelines: [
      'Use electrostatic discharge (ESD) wrist strap provided with the kit.',
      'Ensure device is turned off before disconnecting probe ground clips.',
      'Keep away from conductive liquids and magnets.'
    ],
    rating: 4.9,
    reviewCount: 38,
    popular: true
  },
  {
    id: 'eq-srm-02',
    collegeId: 'srm-ist',
    name: 'Formlabs Form 3+ Stereolithography (SLA) 3D Printer',
    tagline: 'High-precision industrial SLA 3D printer for micro-details and functional prototyping',
    description: 'Industrial-grade desktop SLA 3D printer with Low Force Stereolithography (LFS) technology. Perfect for rapid prototyping of mechanical enclosures, biomedical fixtures, microfluidics, and architectural scale models with 25-micron layer resolution.',
    category: '3D Fabrication & CNC',
    images: [
      'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'LIMITED',
    accessPolicy: 'PARTNER_ONLY',
    location: 'Innovation Fabrication Hub',
    building: 'Mechanical Sciences Block',
    room: 'Lab M-108 (Additive Manufacturing Studio)',
    department: 'Mechanical Engineering',
    specifications: {
      'Print Technology': 'Low Force Stereolithography (LFS)',
      'Build Volume': '145 × 145 × 185 mm',
      'XY Resolution': '25 Microns',
      'Laser Spot Size': '85 Microns (250 mW 405nm Violet Laser)',
      'Layer Thickness': '25 – 300 Microns',
      'Resin Compatibility': 'Clear, Tough 2000, Rigid 4000, Flexible 80A',
      'Connectivity': 'Wi-Fi, Ethernet, USB Cable'
    },
    rentalPrice: 250,
    securityDeposit: 1500,
    maxRentalDays: 2,
    provider: {
      name: 'Er. S. Aravind',
      role: 'Fab Lab Manager',
      department: 'Mechanical Engineering',
      labName: 'Center for Additive Manufacturing',
      email: 'aravind.s@srmist.edu.in'
    },
    lastInspection: 'August 18, 2026',
    createdAt: '2026-06-01',
    totalUnits: 2,
    availableUnits: 1,
    instructions: [
      'Submit sliced .FORM file via PreForm for staff pre-check.',
      'Wear nitrile gloves when handling the build plate and resin tank.',
      'Clean all prints in Form Wash isopropyl alcohol station before pickup.'
    ],
    includedItems: [
      'Formlabs Form 3+ Machine',
      'Build Platform 2 with Quick Release',
      'Resin Tank V2.1',
      'Form Wash & Cure Station Access Badge',
      'Finishing Kit (Scraper, Flush Cutters, Wash Tank)'
    ],
    safetyGuidelines: [
      'Never touch liquid photopolymer resin with bare skin.',
      'Operate exclusively within ventilated fume hood zone.'
    ],
    rating: 4.8,
    reviewCount: 42,
    popular: true
  },
  {
    id: 'eq-srm-03',
    collegeId: 'srm-ist',
    name: 'FLIR E8-XT Infrared Thermal Imaging Camera',
    tagline: '320 × 240 IR resolution with MSX thermal image enhancement',
    description: 'Handheld thermographic camera for non-contact temperature measurement. Ideal for identifying thermal hotspots in PCB power rails, HVAC efficiency auditing, heat sink design validation, and solar PV cell defect inspection.',
    category: 'Testing & Measurement',
    images: [
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'OPEN',
    location: 'Electrical Machines Lab',
    building: 'Main Electrical Block',
    room: 'Room E-205',
    department: 'Electrical Engineering',
    specifications: {
      'Thermal Resolution': '320 × 240 (76,800 pixels)',
      'Temperature Range': '-20°C to 550°C (-4°F to 1022°F)',
      'Thermal Sensitivity': '< 0.05°C (50 mK)',
      'Image Modes': 'Thermal MSX, Thermal, Picture-in-Picture, Digital Camera',
      'Field of View': '45° × 34°',
      'Battery Life': 'Approx. 4 hours lithium-ion'
    },
    rentalPrice: 150,
    securityDeposit: 800,
    maxRentalDays: 3,
    provider: {
      name: 'Dr. M. Deepa',
      role: 'Lab In-Charge',
      department: 'Electrical Engineering',
      labName: 'Power Electronics & Drives Lab',
      email: 'deepa.m@srmist.edu.in'
    },
    lastInspection: 'August 02, 2026',
    createdAt: '2026-04-12',
    totalUnits: 3,
    availableUnits: 3,
    instructions: [
      'Charge camera only with the provided FLIR original power adapter.',
      'Do not point the infrared lens directly at high-power lasers or the direct sun.'
    ],
    includedItems: [
      'FLIR E8-XT Camera',
      'Hard Transport Case',
      '2x Rechargeable Li-Ion Batteries',
      'Charging Dock & USB Cable',
      'Calibration Certificate'
    ],
    safetyGuidelines: [
      'Avoid high humidity and damp conditions.'
    ],
    rating: 4.9,
    reviewCount: 19
  },
  {
    id: 'eq-srm-04',
    collegeId: 'srm-ist',
    name: 'NVIDIA Jetson Orin Nano Developer Kit (8GB)',
    tagline: 'Up to 40 TOPS AI compute for robotics and edge computer vision projects',
    description: 'Compact yet powerful AI edge computer featuring NVIDIA Ampere GPU architecture with 1024 CUDA cores and 32 Tensor cores. Built for deep learning inference, autonomous drone navigation, multi-camera object detection, and ROS2 development.',
    category: 'Computing & AI Hardware',
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'OPEN',
    location: 'Computing Science Complex',
    building: 'Ubiquitous AI Block',
    room: 'Room AI-401',
    department: 'Computer Science & Engineering',
    specifications: {
      'AI Performance': '40 TOPS (INT8)',
      'GPU': '1024-core NVIDIA Ampere with 32 Tensor Cores',
      'CPU': '6-core Arm Cortex-A78AE v8.2 64-bit',
      'Memory': '8GB 128-bit LPDDR5 68 GB/s',
      'Storage': 'M.2 Key M NVMe SSD 512GB preloaded with JetPack 6.0',
      'Camera Ports': '2x MIPI CSI-2 22-pin camera connectors'
    },
    rentalPrice: 80,
    securityDeposit: 400,
    maxRentalDays: 7,
    provider: {
      name: 'Prof. Ananya Sen',
      role: 'Research Coordinator',
      department: 'CSE Research',
      labName: 'Edge AI & Robotics Testbed',
      email: 'ananya.s@srmist.edu.in'
    },
    lastInspection: 'August 19, 2026',
    createdAt: '2026-06-20',
    totalUnits: 8,
    availableUnits: 5,
    instructions: [
      'Use the provided 19V/45W barrel jack power supply; do not power via 5V USB-C.',
      'Backup your project files from NVMe before returning the developer kit.'
    ],
    includedItems: [
      'Jetson Orin Nano Carrier Board & Module',
      'Pre-installed Aluminum Heatsink & PWM Fan',
      '512GB NVMe SSD with Ubuntu 22.04 + JetPack',
      '19V Power Supply & Intel Wi-Fi 6 Module'
    ],
    safetyGuidelines: [
      'Never short header pins while powered on.'
    ],
    rating: 5.0,
    reviewCount: 27,
    popular: true
  },
  {
    id: 'eq-srm-05',
    collegeId: 'srm-ist',
    name: 'Weller WT1010N Professional Soldering & Rework Station',
    tagline: '90W digital temperature-controlled station with WTP90 iron and brass cleaner',
    description: 'Precision digital soldering station with rapid thermal recovery and digital LCD display. Suitable for fine-pitch SMT assembly, through-hole wiring, and lead-free alloy soldering for senior capstone and electronics projects.',
    category: 'Electronics & Measurement',
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Good',
    availability: 'AVAILABLE',
    accessPolicy: 'OWN_COLLEGE_ONLY',
    location: 'Electronics & Communication Block 3',
    building: 'Tech Park Block 3',
    room: 'Room 202 (Hardware Prototyping Workshop)',
    department: 'Electronics & Communication',
    specifications: {
      'Power Rating': '90 Watts',
      'Temperature Range': '50°C to 450°C (150°F to 850°F)',
      'Temperature Accuracy': '±9°C (±17°F)',
      'Heat-Up Time': '~7 seconds from ambient to 350°C',
      'ESD Safe': 'Yes (Class 0 certified)',
      'Tip Series': 'Weller XNT series'
    },
    rentalPrice: 50,
    securityDeposit: 200,
    maxRentalDays: 5,
    provider: {
      name: 'Mr. Ramesh Babu',
      role: 'Lab Technician Specialist',
      department: 'ECE Department',
      labName: 'Electronics Workshop',
      email: 'ramesh.b@srmist.edu.in'
    },
    lastInspection: 'August 10, 2026',
    createdAt: '2026-03-15',
    totalUnits: 12,
    availableUnits: 9,
    instructions: [
      'Tin the soldering iron tip with fresh solder before switching off.',
      'Never leave the hot iron unattended on workspace surfaces.'
    ],
    includedItems: [
      'Weller WT 1 Power Unit',
      'WTP 90 Micro-soldering Iron (90W)',
      'Safety Rest Stand with Brass Wire Cleaner and Sponge',
      'Assorted XNT Tips (Conical, Chisel, Bevel)',
      'Heat-Resistant Silicone Mat'
    ],
    safetyGuidelines: [
      'Wear safety glasses and work in a ventilated soldering booth.'
    ],
    rating: 4.7,
    reviewCount: 31
  },
  {
    id: 'eq-srm-06',
    collegeId: 'srm-ist',
    name: 'Fluke 87V Industrial True-RMS Digital Multimeter',
    tagline: 'High-precision industrial DMM with temperature measurement and low-pass filter',
    description: 'The industry-standard precision multimeter providing accurate True-RMS voltage, current, resistance, capacitance, frequency, and diode measurements. Engineered to handle noisy electrical signals on motor drives and complex circuit boards.',
    category: 'Electronics & Measurement',
    images: [
      'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'OPEN',
    location: 'Electronics & Communication Block 3',
    building: 'Tech Park Block 3',
    room: 'Room 304 (Signal Processing Lab)',
    department: 'Electronics & Communication',
    specifications: {
      'DC Voltage': '0.1 mV to 1000 V (0.05% Accuracy)',
      'AC Voltage': '0.1 mV to 1000 V (True-RMS)',
      'Current Measurement': '0.1 µA to 10 A (20 A for 30 sec)',
      'Capacitance': '0.01 nF to 9,999 µF',
      'Frequency': '0.5 Hz to 200 kHz',
      'Safety Category': 'CAT IV 600V / CAT III 1000V'
    },
    rentalPrice: 40,
    securityDeposit: 300,
    maxRentalDays: 5,
    provider: {
      name: 'Dr. K. Ravichandran',
      role: 'Lab Director',
      department: 'ECE Department',
      labName: 'Advanced Instrumentation & Signal Lab',
      email: 'ravichandran.k@srmist.edu.in'
    },
    lastInspection: 'August 12, 2026',
    createdAt: '2026-05-18',
    totalUnits: 15,
    availableUnits: 11,
    instructions: [
      'Ensure test leads are plugged into the correct current or voltage terminals before measuring.',
      'Do not attempt to measure voltage with test leads inserted into 10A terminal.'
    ],
    includedItems: [
      'Fluke 87V Multimeter with Holster',
      'TL75 Hard Point Test Lead Set',
      'AC175 Alligator Clips',
      '80BK-A DMM Type K Temperature Probe',
      'Protective Carrying Pouch'
    ],
    safetyGuidelines: [
      'Inspect test leads for damaged insulation prior to use.'
    ],
    rating: 4.9,
    reviewCount: 45
  },
  {
    id: 'eq-vit-01',
    collegeId: 'vit-university',
    name: 'Xilinx Zynq UltraScale+ MPSoC ZCU104 Evaluation Kit',
    tagline: 'High-performance FPGA + Quad-core ARM Cortex-A53 for video and embedded vision',
    description: 'Advanced heterogeneous FPGA development platform combining programmable logic with quad-core 64-bit ARM processing system. Tailored for computer vision, video processing, neural network acceleration, and real-time DSP systems.',
    category: 'Embedded Systems & IoT',
    images: [
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'OPEN',
    location: 'Technology Tower TT-502',
    building: 'Technology Tower',
    room: 'Room TT-502 (Embedded Systems Core Lab)',
    department: 'Electronics & Instrumentation',
    specifications: {
      'FPGA Device': 'Xilinx XCZU7EV-2FFVC1156 MPSoC',
      'Application Processor': 'Quad-Core ARM Cortex-A53 up to 1.3GHz',
      'Real-Time Processor': 'Dual-Core ARM Cortex-R5F',
      'Logic Cells': '504K System Logic Cells',
      'Memory': '2GB 64-bit DDR4 for Processing System + 2GB 64-bit DDR4 for FPGA',
      'Video I/O': 'HDMI 2.0 Input/Output, DisplayPort, MIPI CSI-2'
    },
    rentalPrice: 180,
    securityDeposit: 1200,
    maxRentalDays: 6,
    provider: {
      name: 'Dr. V. Saravanan',
      role: 'Professor & Lab In-Charge',
      department: 'School of Electronics Engineering',
      labName: 'VLSI & Embedded Systems Design Center',
      email: 'saravanan.v@vit.ac.in',
      phone: '+91 416 220 2000'
    },
    lastInspection: 'August 15, 2026',
    createdAt: '2026-05-22',
    totalUnits: 4,
    availableUnits: 2,
    instructions: [
      'Power sequence must follow Vivado reference flow.',
      'Handle solely within ESD-protected workspace.'
    ],
    includedItems: [
      'ZCU104 Evaluation Board',
      '12V Power Supply & US/EU/UK Adapters',
      'Micro-USB to USB-A JTAG/UART Cables',
      'MicroSD Card with PetaLinux Reference Image',
      'Anti-Static Shielding Case'
    ],
    safetyGuidelines: [
      'Do not hot-swap FMC connectors while board is powered.'
    ],
    rating: 4.8,
    reviewCount: 22,
    popular: true
  },
  {
    id: 'eq-vit-02',
    collegeId: 'vit-university',
    name: 'Nikon Eclipse E200 Optical Biological Microscope',
    tagline: 'CFI60 infinity optical system with LED illumination and 100x oil immersion',
    description: 'High-grade laboratory biological microscope engineered for ergonomic viewing and crystal-clear clarity in histology, bacteriology, and cell biology studies. Features anti-mold objective lenses and precision coaxial focus mechanisms.',
    category: 'Optical & Microscopy',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'PARTNER_ONLY',
    location: 'Biotechnology Research Complex',
    building: 'Silver Jubilee Tower',
    room: 'Room SJT-312 (Microbiology Lab)',
    department: 'Biotechnology & Nanotechnology',
    specifications: {
      'Optical System': 'CFI60 Infinity Optical System',
      'Objectives': 'CFI E Plan Achromat 4X, 10X, 40X, 100X Oil',
      'Eyepieces': 'CFI 10X (Field of View 20 mm)',
      'Illumination': 'High-luminescent White LED with Fly-Eye Lens',
      'Stage': 'Rectangular Mechanical Stage with Dual Slide Holder',
      'Focusing': 'Coaxial Coarse/Fine Focus with Refocusing Stage'
    },
    rentalPrice: 120,
    securityDeposit: 600,
    maxRentalDays: 3,
    provider: {
      name: 'Dr. Priya Balakrishnan',
      role: 'Associate Professor',
      department: 'School of Bio-Sciences',
      labName: 'Cell Biology Research Lab',
      email: 'priya.b@vit.ac.in'
    },
    lastInspection: 'August 08, 2026',
    createdAt: '2026-04-30',
    totalUnits: 8,
    availableUnits: 6,
    instructions: [
      'Clean oil immersion lens exclusively with lens cleaning paper and lens solution.',
      'Always start focusing with lowest magnification (4X).'
    ],
    includedItems: [
      'Nikon E200 Binocular Microscope',
      'Immersion Oil Bottle (8ml)',
      'Vinyl Dust Cover',
      'Lens Cleaning Tissues Kit',
      'Power Cable'
    ],
    safetyGuidelines: [
      'Carry with both hands using the built-in arm grip and base.'
    ],
    rating: 4.9,
    reviewCount: 35
  },
  {
    id: 'eq-vit-03',
    collegeId: 'vit-university',
    name: 'Arduino Mega & IoT Sensor Master Development Kit',
    tagline: 'Comprehensive IoT kit with 45+ sensor modules, ESP32, relays, and OLED displays',
    description: 'All-inclusive student IoT and automation development kit. Contains genuine Arduino Mega 2560 R3, ESP32 Wi-Fi/BLE module, temperature/humidity, ultrasonic, PIR, gas, RFID, stepper motors, and servo actuators for capstone projects.',
    category: 'Embedded Systems & IoT',
    images: [
      'https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'OPEN',
    location: 'School of Mechanical Engineering',
    building: 'Technology Tower',
    room: 'Room TT-218 (Robotics Makerspace)',
    department: 'School of Mechanical Engineering',
    specifications: {
      'Microcontroller': 'ATmega2560 (16 MHz, 256KB Flash)',
      'Wireless Module': 'ESP32 NodeMCU (Dual-Core 240 MHz Wi-Fi + BLE)',
      'Sensor Count': '45+ Modules (DHT22, HC-SR04, MQ-2, MPU6050, BMP280, etc.)',
      'Actuators': 'NEMA 17 Stepper, SG90 Servos, 4-Channel 5V Relay Board',
      'Displays': '0.96" I2C OLED, 16x2 I2C LCD, 8x8 LED Matrix',
      'Breadboards': '2x 830-Point Solderless Breadboards + 140 Jumper Wires'
    },
    rentalPrice: 30,
    securityDeposit: 150,
    maxRentalDays: 7,
    provider: {
      name: 'Prof. Rajesh K.',
      role: 'Assistant Professor',
      department: 'Robotics Club Coordinator',
      labName: 'Makerspace Lab',
      email: 'rajesh.k@vit.ac.in'
    },
    lastInspection: 'August 20, 2026',
    createdAt: '2026-07-01',
    totalUnits: 20,
    availableUnits: 16,
    instructions: [
      'Organize components back into designated component organizer grid before return.',
      'Check logic voltage compatibility (3.3V vs 5V) before connecting ESP32 to 5V sensors.'
    ],
    includedItems: [
      'Arduino Mega 2560 R3 Board + Acrylic Base',
      'ESP32 NodeMCU Dev Board',
      'Full 45-Sensor Assortment Toolbox',
      'Breadboards & Premium Breadboard Jumper Wires',
      'USB Cables & 9V Power Adapter'
    ],
    safetyGuidelines: [
      'Do not apply direct mains voltage to relay module without lab instructor supervision.'
    ],
    rating: 4.8,
    reviewCount: 54,
    popular: true
  },
  {
    id: 'eq-iitm-01',
    collegeId: 'iit-madras',
    name: 'Bantam Tools Desktop CNC PCB Milling Machine',
    tagline: 'Sub-mil precision rapid PCB isolation milling and aluminum prototype machining',
    description: 'Precision desktop CNC milling machine optimized for double-sided PCB prototyping, custom RF antennas, precision brass gears, and custom aluminum enclosures. Features real-time alignment camera and auto-tool touch-off.',
    category: '3D Fabrication & CNC',
    images: [
      'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'LIMITED',
    accessPolicy: 'OWN_COLLEGE_ONLY',
    location: 'Centre for Innovation (CFI)',
    building: 'Sudha & Shankar Innovation Hub',
    room: 'CFI Hardware Workshop (Bay 4)',
    department: 'Centre for Innovation (CFI)',
    specifications: {
      'Spindle Speed': '10,000 – 28,000 RPM (Software Controlled)',
      'Work Area': '140 × 114 × 40 mm (5.5 × 4.5 × 1.6 in)',
      'Positional Repeatability': '±0.01 mm (±0.0004 in)',
      'Compatible Materials': 'FR-1 PCB blanks, Aluminum 6061, Brass, Delrin, Machinable Wax',
      'Tool Shank': '1/8-inch (ER-11 Collet)',
      'Trace/Space Minimum': '6 mil (0.15 mm)'
    },
    rentalPrice: 200,
    securityDeposit: 1000,
    maxRentalDays: 3,
    provider: {
      name: 'Dr. Anand T.',
      role: 'Faculty Advisor, CFI',
      department: 'Applied Mechanics',
      labName: 'Center for Innovation Machine Shop',
      email: 'anand.t@iitm.ac.in',
      phone: '+91 44 2257 8000'
    },
    lastInspection: 'August 16, 2026',
    createdAt: '2026-05-05',
    totalUnits: 2,
    availableUnits: 1,
    instructions: [
      'Use only FR-1 non-fiberglass PCB blanks for isolation routing to protect spindle life.',
      'Always vacuum dust vacuum port during and following milling cycle.'
    ],
    includedItems: [
      'Bantam Tools Desktop CNC Machine',
      '1/8" ER-11 Collet & Precision Wrenches',
      'Starter End Mill & PCB Engraving Bit Pack (10 pcs)',
      'High-Adhesion Double Sided Tape Roll',
      'USB Controller Cable'
    ],
    safetyGuidelines: [
      'Keep safety enclosure closed during spindle operation.',
      'Wear safety glasses at all times.'
    ],
    rating: 5.0,
    reviewCount: 41,
    popular: true
  },
  {
    id: 'eq-iitm-02',
    collegeId: 'iit-madras',
    name: 'Rigol RSA5065-TG 6.5 GHz Real-Time Spectrum Analyzer',
    tagline: 'Ultra-Real real-time spectrum analysis with built-in tracking generator',
    description: 'Flagship 6.5 GHz real-time spectrum analyzer with 40 MHz real-time bandwidth and tracking generator. Essential for wireless IoT design, EMI/EMC pre-compliance testing, antenna tuning, and drone RF communications testing.',
    category: 'Electronics & Measurement',
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'PARTNER_ONLY',
    location: 'Electrical Engineering Department',
    building: 'ESB Building',
    room: 'Room ESB-214 (Microwave & RF Lab)',
    department: 'Department of Electrical Engineering',
    specifications: {
      'Frequency Range': '9 kHz to 6.5 GHz',
      'Real-Time Bandwidth': '40 MHz (Seamless Density Display)',
      'Displayed Average Noise (DANL)': '< -165 dBm / Hz with Preamp',
      'Phase Noise': '< -108 dBc/Hz @ 10 kHz offset (1 GHz)',
      'Tracking Generator': '100 kHz to 6.5 GHz Included',
      'Display': '10.1-inch High-Definition Capacitive Multi-Touch Screen'
    },
    rentalPrice: 220,
    securityDeposit: 1500,
    maxRentalDays: 3,
    provider: {
      name: 'Prof. Radhakrishnan N.',
      role: 'Professor of RF Engineering',
      department: 'Department of Electrical Engineering',
      labName: 'Microwave & Wireless Communications Lab',
      email: 'radhakrishnan@ee.iitm.ac.in'
    },
    lastInspection: 'August 11, 2026',
    createdAt: '2026-04-18',
    totalUnits: 3,
    availableUnits: 2,
    instructions: [
      'Never inject RF signal greater than +30 dBm (1 Watt) into the RF input port without attenuator.',
      'Use torque wrench for N-type and SMA connector tightening.'
    ],
    includedItems: [
      'Rigol RSA5065-TG Unit',
      'N-to-SMA RF Precision Cable Pair',
      '20 dB 10W Coaxial Attenuator',
      'Calibrated Near-Field Probe Set (NFP-3)',
      'Power Cable & Rugged Flight Case'
    ],
    safetyGuidelines: [
      'Observe static dissipation procedures before connecting antennas.'
    ],
    rating: 5.0,
    reviewCount: 29,
    popular: true
  },
  {
    id: 'eq-iitm-03',
    collegeId: 'iit-madras',
    name: 'DJI Matrice 300 RTK Aerial Survey & LiDAR Research Drone',
    tagline: 'Industrial research UAV with 55-min flight time and Zenmuse L1 LiDAR module',
    description: 'Enterprise survey and aerial mapping drone platform. Equipped with centimeter-accuracy RTK positioning and high-resolution LiDAR + RGB sensor for terrain topography, infrastructure structural health analysis, and autonomous robotics research.',
    category: 'Robotics & Drones',
    images: [
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'LIMITED',
    accessPolicy: 'OWN_COLLEGE_ONLY',
    location: 'Aerospace Engineering Dept',
    building: 'Aero Labs Complex',
    room: 'Hangar Bay A-2',
    department: 'Department of Aerospace Engineering',
    specifications: {
      'Max Flight Time': '55 Minutes (Dual TB60 Batteries)',
      'Payload Capacity': 'Up to 2.7 kg (Triple Gimbal Support)',
      'Positioning Accuracy': 'RTK 1 cm + 1 ppm (Horizontal), 1.5 cm + 1 ppm (Vertical)',
      'Obstacle Sensing': '6 Directional Dual-Vision & ToF Sensors',
      'LiDAR Point Rate': '240,000 pts/s (Zenmuse L1)',
      'Transmission Range': '15 km (OcuSync Enterprise)'
    },
    rentalPrice: 400,
    securityDeposit: 3000,
    maxRentalDays: 2,
    provider: {
      name: 'Dr. Vigneshwar C.',
      role: 'UAV Lab Coordinator & Senior Scientist',
      department: 'Department of Aerospace Engineering',
      labName: 'Autonomous Flight & Aerial Robotics Lab',
      email: 'vigneshwar@ae.iitm.ac.in'
    },
    lastInspection: 'August 17, 2026',
    createdAt: '2026-06-11',
    totalUnits: 1,
    availableUnits: 1,
    instructions: [
      'Requires DGCA / Campus Airfield Clearance approval prior to flight authorization.',
      'Pilot must have completed CFI Drone Safety Simulation certification.'
    ],
    includedItems: [
      'DJI Matrice 300 RTK Aircraft Body',
      'DJI Smart Controller Enterprise',
      '4x TB60 Intelligent Flight Batteries + BS60 Battery Station',
      'Zenmuse L1 LiDAR / RGB Camera Gimbal',
      'D-RTK 2 High-Precision GNSS Mobile Base Station & Tripod'
    ],
    safetyGuidelines: [
      'Maintain 50m minimum safe distance from high-voltage power lines.',
      'Flights strictly prohibited in rainy or 12+ m/s wind conditions.'
    ],
    rating: 4.9,
    reviewCount: 15
  },
  {
    id: 'eq-anna-01',
    collegeId: 'anna-university',
    name: 'Raspberry Pi 5 (8GB) AI & Computer Vision Starter Bundle',
    tagline: 'Quad-core 2.4GHz 64-bit Arm processor with Raspberry Pi AI Camera Module',
    description: 'Complete high-performance single-board computer developer kit with official active cooler, 12.3 MP Sony IMX500 AI vision camera with on-sensor neural network inference, and 128GB high-speed microSD preloaded with Raspberry Pi OS 64-bit.',
    category: 'Embedded Systems & IoT',
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'OPEN',
    location: 'College of Engineering Guindy (CEG)',
    building: 'Red Building, Dept of ECE',
    room: 'Room R-105 (Microprocessor Lab)',
    department: 'Department of ECE',
    specifications: {
      'SoC': 'Broadcom BCM2712 Quad-core Cortex-A76 @ 2.4GHz',
      'RAM': '8GB LPDDR4X-4267 SDRAM',
      'GPU': 'VideoCore VII, supporting OpenGL ES 3.1, Vulkan 1.2',
      'Camera': 'Raspberry Pi AI Camera (12.3MP IMX500 with built-in MobileNet SSD)',
      'PCIe Interface': 'PCIe 2.0 x1 interface for fast M.2 NVMe SSDs',
      'Display Out': 'Dual 4Kp60 HDMI display outputs'
    },
    rentalPrice: 45,
    securityDeposit: 250,
    maxRentalDays: 7,
    provider: {
      name: 'Dr. Geetha S.',
      role: 'Associate Professor',
      department: 'ECE Department',
      labName: 'Embedded Microcontroller Lab',
      email: 'geetha.s@annauniv.edu',
      phone: '+91 44 2235 7000'
    },
    lastInspection: 'August 19, 2026',
    createdAt: '2026-06-15',
    totalUnits: 14,
    availableUnits: 10,
    instructions: [
      'Always shut down via sudo poweroff before removing the 27W USB-C PD power adapter.',
      'Avoid pressing on camera flex ribbon cable near edge connectors.'
    ],
    includedItems: [
      'Raspberry Pi 5 8GB Board in Clear Acrylic Enclosure',
      'Official Active Cooling Fan and Heatsink',
      'Raspberry Pi AI Camera Module & Flexible Ribbon Cable',
      'Official 27W USB-C Power Supply',
      '128GB SanDisk Extreme MicroSD & Micro-HDMI to HDMI Cable'
    ],
    safetyGuidelines: [
      'Handle by the PCB edges away from GPIO pin headers.'
    ],
    rating: 4.9,
    reviewCount: 48,
    popular: true
  },
  {
    id: 'eq-anna-02',
    collegeId: 'anna-university',
    name: 'Instron 34SC-5 Single Column Universal Materials Testing Rig',
    tagline: '5 kN capacity tensile, compression, flexure and peel testing system',
    description: 'Precision mechanical material characterization system for evaluating tensile strength, yield stress, Young\'s modulus, and elongation on polymers, biomaterials, textiles, thin films, and 3D printed specimens.',
    category: 'Testing & Measurement',
    images: [
      'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Good',
    availability: 'AVAILABLE',
    accessPolicy: 'PARTNER_ONLY',
    location: 'Dept of Manufacturing Engineering',
    building: 'CEG Mechanical Block',
    room: 'Room MFG-102 (Materials Testing Bay)',
    department: 'Department of Manufacturing Engg',
    specifications: {
      'Load Capacity': '5 kN (1,125 lbf)',
      'Crosshead Speed Range': '0.05 to 1016 mm/min (0.002 to 40 in/min)',
      'Vertical Test Space': '1054 mm (41.5 in)',
      'Load Measurement Accuracy': '±0.5% of reading down to 1/250 of load cell capacity',
      'Grips Included': 'Wedge Action Grips, 3-Point Flexure Fixture',
      'Software': 'Bluehill Universal Materials Testing Suite'
    },
    rentalPrice: 200,
    securityDeposit: 1000,
    maxRentalDays: 2,
    provider: {
      name: 'Prof. Balasubramanian M.',
      role: 'Head of Department',
      department: 'Department of Manufacturing Engineering',
      labName: 'Advanced Materials Characterization Lab',
      email: 'bala.m@annauniv.edu'
    },
    lastInspection: 'August 06, 2026',
    createdAt: '2026-05-12',
    totalUnits: 1,
    availableUnits: 1,
    instructions: [
      'Machine must be operated under the supervision of qualified student lab fellows.',
      'Prepare test specimens according to ASTM D638 / ASTM D790 standards.'
    ],
    includedItems: [
      'Instron 34SC-5 Main Test Frame',
      '5 kN Precision Load Cell',
      'Set of Serrated & Flat Jaw Faces',
      'Calibrated Video Extensometer',
      'Dedicated Bluehill Operator Workstation'
    ],
    safetyGuidelines: [
      'Ensure interlock safety shield is closed during fracture testing.'
    ],
    rating: 4.7,
    reviewCount: 16
  },
  {
    id: 'eq-bits-01',
    collegeId: 'bits-pilani',
    name: 'Meta Quest Pro Mixed Reality Development Headset',
    tagline: 'High-resolution color passthrough and eye/face tracking for spatial computing',
    description: 'High-end mixed reality development headset tailored for Unity, Unreal Engine 5, and WebXR applications. Features pancake optics, full color stereoscopic passthrough, sub-millimeter self-tracking Touch Pro controllers, and real-time facial expression capture.',
    category: 'Computing & AI Hardware',
    images: [
      'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1622979135225-d2ba269bc1df?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'OPEN',
    location: 'Sandbox Innovation Lab',
    building: 'New Academic Block (NAB)',
    room: 'Room NAB-204 (XR & Spatial Computing Lab)',
    department: 'Sandbox Innovation Lab',
    specifications: {
      'Optics': 'Pancake Lenses with 1800 × 1920 pixels per eye',
      'Field of View': '106° Horizontal × 96° Vertical',
      'Sensors': '10 High-Resolution VR/MR Sensors (Internal & External Tracking)',
      'Processors': 'Qualcomm Snapdragon XR2+ Gen 1 with 12GB RAM',
      'Storage': '256GB High-Speed Flash',
      'Tracking': 'Self-Tracking Meta Quest Touch Pro Controllers'
    },
    rentalPrice: 160,
    securityDeposit: 1200,
    maxRentalDays: 4,
    provider: {
      name: 'Dr. Abhishek Roy',
      role: 'Associate Dean & Sandbox Lead',
      department: 'Sandbox Innovation Lab',
      labName: 'Spatial Computing & XR Studio',
      email: 'abhishek.roy@pilani.bits-pilani.ac.in',
      phone: '+91 1596 245 073'
    },
    lastInspection: 'August 14, 2026',
    createdAt: '2026-06-08',
    totalUnits: 5,
    availableUnits: 3,
    instructions: [
      'Clean optical pancake lenses strictly with the micro-fiber cloth; do not use alcohol wipes on lenses.',
      'Store in the magnetic charging cradle when not in active test sessions.'
    ],
    includedItems: [
      'Meta Quest Pro Headset',
      '2x Meta Quest Touch Pro Controllers + Charging Dock',
      'Magnetic Light Blockers (Side and Full Cover)',
      '45W Rapid USB-C Power Adapter & 2m Link Cable',
      'Hard Protective Travel Case'
    ],
    safetyGuidelines: [
      'Define a clear 2m × 2m guardian boundary free of physical obstacles.'
    ],
    rating: 4.9,
    reviewCount: 33,
    popular: true
  },
  {
    id: 'eq-bits-02',
    collegeId: 'bits-pilani',
    name: 'Shimadzu UV-1900i Double-Beam UV-Vis Spectrophotometer',
    tagline: 'Ultra-fast wavelength scanning and 1 nm spectral bandwidth for analytical chemistry',
    description: 'High-performance research-grade UV-Vis spectrophotometer. Engineered for absorption spectroscopy, enzyme kinetics, chemical purity validation, nanoparticle optical bandgap determination, and organic synthesis analysis.',
    category: 'Chemistry & Bio-Tech',
    images: [
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'PARTNER_ONLY',
    location: 'Biological Sciences & Chemistry Block',
    building: 'Science Block B',
    room: 'Room SC-118 (Instrumental Analysis Lab)',
    department: 'Biological Sciences',
    specifications: {
      'Wavelength Range': '190 to 1100 nm',
      'Spectral Bandwidth': '1.0 nm (LO-RAY-LIGH diffraction grating)',
      'Photometric Accuracy': '±0.002 Abs at 0.5 Abs',
      'Wavelength Scan Speed': 'Up to 29,000 nm/min',
      'Stray Light': 'Less than 0.05% (220 nm NaI, 340 nm NaNO2)',
      'Display / Interface': 'Color Touchscreen + LabSolutions UV-Vis Software'
    },
    rentalPrice: 150,
    securityDeposit: 900,
    maxRentalDays: 3,
    provider: {
      name: 'Prof. Meenakshi S.',
      role: 'Professor of Chemistry',
      department: 'Department of Chemistry',
      labName: 'Spectroscopy & Molecular Analysis Center',
      email: 'meenakshi@pilani.bits-pilani.ac.in'
    },
    lastInspection: 'August 04, 2026',
    createdAt: '2026-05-19',
    totalUnits: 2,
    availableUnits: 2,
    instructions: [
      'Handle quartz cuvettes exclusively by frosted sides.',
      'Allow deuterium and tungsten lamps to warm up for 15 minutes before starting baseline calibration.'
    ],
    includedItems: [
      'Shimadzu UV-1900i Spectrophotometer',
      'Matched Pair of 10mm Optical Quartz Cuvettes (Hellma)',
      'LabSolutions Software License Dongle',
      'USB Data Transfer Cable',
      'Dust Cover & Calibration Standard Filters'
    ],
    safetyGuidelines: [
      'Avoid direct eye exposure to UV deuterium lamp beam.'
    ],
    rating: 4.8,
    reviewCount: 20
  },
  {
    id: 'eq-nit-01',
    collegeId: 'nit-trichy',
    name: 'Keysight 33500B Series 30 MHz Trueform Waveform Generator',
    tagline: 'Dual-channel arbitrary function generator with ultra-low jitter and harmonic distortion',
    description: 'Precision dual-channel Trueform function generator capable of producing standard sine, square, ramp, pulse, triangle, Gaussian noise, and user-defined arbitrary waveforms. Essential for sensor simulation, filter characterization, and acoustic transducer testing.',
    category: 'Electronics & Measurement',
    images: [
      'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'OPEN',
    location: 'ICE Department Block',
    building: 'Instrumentation & Control Block',
    room: 'Room IC-204 (Process Instrumentation Lab)',
    department: 'Instrumentation & Control Engineering',
    specifications: {
      'Max Frequency': '30 MHz Sine/Square',
      'Channels': '2 Independent Isolated Output Channels',
      'Sample Rate': '250 MSa/s Point-by-Point Arbitrary',
      'Voltage Output': '1 mVpp to 10 Vpp into 50 Ω',
      'Harmonic Distortion': '< 0.04% (Total Harmonic Distortion)',
      'Jitter': '< 40 ps (10x better than standard DDS generators)'
    },
    rentalPrice: 90,
    securityDeposit: 450,
    maxRentalDays: 4,
    provider: {
      name: 'Dr. G. Uma',
      role: 'Professor & Lab Head',
      department: 'ICE Department',
      labName: 'Sensors & Transducers Test Facility',
      email: 'guma@nitt.edu',
      phone: '+91 431 250 3000'
    },
    lastInspection: 'August 13, 2026',
    createdAt: '2026-04-25',
    totalUnits: 5,
    availableUnits: 4,
    instructions: [
      'Select proper 50 Ohm vs High-Z load termination setting on front panel to prevent voltage amplitude discrepancies.',
      'Do not apply external DC voltage into the output BNC terminals.'
    ],
    includedItems: [
      'Keysight 33500B Main Unit',
      '2x 50 Ohm Coaxial BNC Cables with Alligator Clips',
      'BNC T-Connector and 50 Ohm Feedthrough Terminator',
      'AC Power Cord & USB Host Interface Cable'
    ],
    safetyGuidelines: [
      'Ground chassis properly before connecting to sensitive micro-controllers.'
    ],
    rating: 4.9,
    reviewCount: 26
  },
  {
    id: 'eq-srm-07',
    collegeId: 'srm-ist',
    name: 'Epilog Zing 24 Laser Cutter & Precision Engraver (40W)',
    tagline: 'High-speed CO2 laser system for cutting acrylic, wood, fabric, and anodized aluminum',
    description: 'Entry-to-pro laser cutting and engraving system with 24" × 12" work area. Enables precise vector cutting of architectural models, robotics chassis plates, drone arms, and rapid physical enclosure fabrication from DXF/SVG vector art.',
    category: '3D Fabrication & CNC',
    images: [
      'https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'OWN_COLLEGE_ONLY',
    location: 'Innovation Fabrication Hub',
    building: 'Mechanical Sciences Block',
    room: 'Lab M-110 (Digital Fabrication Bay)',
    department: 'Mechanical Engineering',
    specifications: {
      'Laser Tube': '40W Waveguide CO2 Laser Tube',
      'Work Area': '610 × 305 mm (24" × 12")',
      'Max Material Thickness': '146 mm (5.75")',
      'Resolution': 'User-Controlled from 75 to 1200 DPI',
      'Air Assist': 'Built-In Compressor Air Assist for flame suppression',
      'Ventilation': 'Industrial Exhaust Fume Extraction System'
    },
    rentalPrice: 220,
    securityDeposit: 1200,
    maxRentalDays: 2,
    provider: {
      name: 'Er. S. Aravind',
      role: 'Fab Lab Manager',
      department: 'Mechanical Engineering',
      labName: 'Center for Additive Manufacturing',
      email: 'aravind.s@srmist.edu.in'
    },
    lastInspection: 'August 15, 2026',
    createdAt: '2026-05-30',
    totalUnits: 2,
    availableUnits: 2,
    instructions: [
      'STRICTLY FORBIDDEN: PVC, Vinyl, Lexan, or chlorine-emitting materials.',
      'Check vector artwork stroke width is set to 0.001 pt for vector cutting.'
    ],
    includedItems: [
      'Epilog Zing 24 System Access Card',
      'Honeycomb Vector Cutting Table Insert',
      'Focus Gauge & Lens Cleaning Solution',
      'Air Assist Pump Unit'
    ],
    safetyGuidelines: [
      'Never leave laser cutter unattended while cutting or engraving.'
    ],
    rating: 4.9,
    reviewCount: 39,
    popular: true
  },
  {
    id: 'eq-srm-08',
    collegeId: 'srm-ist',
    name: 'Saleae Logic Pro 16 High-Speed USB Logic Analyzer',
    tagline: '16-channel 500 MS/s digital and analog logic analyzer with protocol decoders',
    description: 'Pocket-sized powerhouse logic analyzer for capturing, recording, and debugging SPI, I2C, UART, CAN, USB 1.1, and custom high-speed digital buses. Cross-platform Logic 2 software provides effortless protocol decoding and timing analysis.',
    category: 'Electronics & Measurement',
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'OPEN',
    location: 'Electronics & Communication Block 3',
    building: 'Tech Park Block 3',
    room: 'Room 304 (Signal Processing Lab)',
    department: 'Electronics & Communication',
    specifications: {
      'Channels': '16 Channels (Digital + Analog Concurrent)',
      'Digital Sample Rate': '500 MS/s max across up to 4 channels, 100 MS/s across 16',
      'Analog Sample Rate': '50 MS/s max at 12-bit ADC resolution',
      'Input Voltage Range': '-10.0 V to +10.0 V',
      'Logic Thresholds': 'Selectable 1.2V, 1.8V, 2.5V, 3.3V, 5.0V',
      'Interface': 'USB 3.0 SuperSpeed'
    },
    rentalPrice: 60,
    securityDeposit: 350,
    maxRentalDays: 6,
    provider: {
      name: 'Dr. K. Ravichandran',
      role: 'Lab Director',
      department: 'ECE Department',
      labName: 'Advanced Instrumentation & Signal Lab',
      email: 'ravichandran.k@srmist.edu.in'
    },
    lastInspection: 'August 16, 2026',
    createdAt: '2026-06-25',
    totalUnits: 7,
    availableUnits: 5,
    instructions: [
      'Connect ground leads to device-under-test ground before attaching logic probes.',
      'Download free Saleae Logic 2 software before connecting to your workstation.'
    ],
    includedItems: [
      'Saleae Logic Pro 16 Analyzer (Anodized Aluminum Body)',
      '2x 8-Channel Wire Harnesses with Micro-Gripper Probes',
      'Custom USB 3.0 High-Speed Cable',
      'Protective Zipper Neoprene Carrying Case'
    ],
    safetyGuidelines: [
      'Do not probe signals above +10V or below -10V.'
    ],
    rating: 5.0,
    reviewCount: 47,
    popular: true
  },
  {
    id: 'eq-vit-04',
    collegeId: 'vit-university',
    name: 'Kuka youBot Mobile Manipulator Omni-Directional Robot',
    tagline: '5-DOF robot arm on 4-Mecanum wheel omnidirectional mobile platform with ROS2',
    description: 'Educational mobile robot manipulator designed for research in autonomous mobile manipulation, SLAM mapping, forward/inverse kinematics, and computer-vision guided pick-and-place algorithms in industrial IoT setups.',
    category: 'Robotics & Drones',
    images: [
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Good',
    availability: 'LIMITED',
    accessPolicy: 'PARTNER_ONLY',
    location: 'School of Mechanical Engineering',
    building: 'Technology Tower',
    room: 'Room TT-108 (Autonomous Robotics Arena)',
    department: 'School of Mechanical Engineering',
    specifications: {
      'Payload (Arm)': '0.5 kg (1.1 lbs)',
      'Arm Degrees of Freedom': '5-DOF with Two-Finger Parallel Gripper',
      'Base Drive': '4 Mecanum Wheels for Omni-Directional Mobility',
      'Base Payload': '20 kg (44 lbs)',
      'Onboard PC': 'Intel Core i5 Embedded SBC with ROS2 Humble',
      'Battery Runtime': 'Approx. 90 mins active manipulation'
    },
    rentalPrice: 350,
    securityDeposit: 2500,
    maxRentalDays: 2,
    provider: {
      name: 'Dr. S. K. Muthukumar',
      role: 'Director of Robotics',
      department: 'School of Mechanical Engineering',
      labName: 'Center for Advanced Robotics & Mechatronics',
      email: 'muthukumar.sk@vit.ac.in'
    },
    lastInspection: 'August 09, 2026',
    createdAt: '2026-05-14',
    totalUnits: 2,
    availableUnits: 1,
    instructions: [
      'Operate solely inside the marked indoor robotics testing arena on ground floor.',
      'Emergency Stop button must remain within immediate reach during autonomous navigation tests.'
    ],
    includedItems: [
      'Kuka youBot Mobile Manipulator',
      '2x 24V Sealed Rechargeable Battery Packs',
      'High-Power Quick Charging Station',
      'Wireless Joystick Controller & ROS2 Workspace USB'
    ],
    safetyGuidelines: [
      'Keep clear of robot arm trajectory when initiating inverse kinematic routines.'
    ],
    rating: 4.8,
    reviewCount: 14
  },
  {
    id: 'eq-iitm-04',
    collegeId: 'iit-madras',
    name: 'Sartorius Quintix 224-1S Analytical Laboratory Balance',
    tagline: '0.1 mg (0.0001 g) precision balance with isoCAL internal automatic calibration',
    description: 'High-precision micro-analytical laboratory balance for critical chemical formulation, nanotech sample compounding, and gravimetric measurement. Features touch screen glass draft shield and automatic motorized internal temperature calibration.',
    category: 'Chemistry & Bio-Tech',
    images: [
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80'
    ],
    condition: 'Excellent',
    availability: 'AVAILABLE',
    accessPolicy: 'OPEN',
    location: 'Biotechnology Centre',
    building: 'Bhupat & Jyoti Mehta School of Biosciences',
    room: 'Room BT-201 (Bioprocess Analytics)',
    department: 'Biotechnology Centre',
    specifications: {
      'Weighing Capacity': '220 g',
      'Readability': '0.1 mg (0.0001 g)',
      'Repeatability (Std Deviation)': '0.1 mg',
      'Linearity Deviation': '0.2 mg',
      'Pan Diameter': '90 mm Stainless Steel',
      'Calibration': 'isoCAL fully automatic internal temperature and time-controlled calibration'
    },
    rentalPrice: 80,
    securityDeposit: 500,
    maxRentalDays: 3,
    provider: {
      name: 'Dr. Kavitha Raman',
      role: 'Senior Scientist',
      department: 'Biotechnology Centre',
      labName: 'Central Instrumentation Facility',
      email: 'kavitha.r@iitm.ac.in'
    },
    lastInspection: 'August 18, 2026',
    createdAt: '2026-05-02',
    totalUnits: 4,
    availableUnits: 3,
    instructions: [
      'Level the balance using the front leveling feet and bubble indicator before tare.',
      'Close glass draft shield doors before recording final mass measurements.'
    ],
    includedItems: [
      'Sartorius Quintix 224-1S Balance',
      'Glass Draft Shield Assembly',
      'AC Adapter with Global Connectors',
      'Anti-Static Weighing Spatula Set & Camel Hair Brush'
    ],
    safetyGuidelines: [
      'Do not move balance without re-leveling bubble.'
    ],
    rating: 4.9,
    reviewCount: 23
  }
];

export const getEquipmentById = (id: string): Equipment | undefined => {
  return mockEquipment.find((e) => e.id === id);
};

export const getEquipmentByCollege = (collegeId: string): Equipment[] => {
  return mockEquipment.filter((e) => e.collegeId === collegeId);
};

export const getAllCategories = (): string[] => {
  const categories = new Set(mockEquipment.map((e) => e.category));
  return Array.from(categories);
};
