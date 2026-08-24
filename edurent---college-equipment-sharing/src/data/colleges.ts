import { College } from '../types';

export const mockColleges: College[] = [
  {
    id: 'srm-ist',
    name: 'SRM Institute of Science and Technology',
    shortName: 'SRM IST',
    city: 'Kattankulathur, Chennai',
    state: 'Tamil Nadu',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=200&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
    equipmentCount: 42,
    availableEquipmentCount: 36,
    departments: [
      'Electronics & Communication',
      'Computer Science & Engineering',
      'Mechanical Engineering',
      'Biomedical Engineering',
      'Robotics & Automation',
      'Physics & Materials Lab'
    ],
    status: 'partner',
    address: 'SRM Nagar, Potheri, Kattankulathur, Tamil Nadu 603203',
    verifiedLabsCount: 14,
    nearbyCollegeIds: ['iit-madras', 'anna-university', 'vit-university']
  },
  {
    id: 'vit-university',
    name: 'Vellore Institute of Technology',
    shortName: 'VIT Vellore',
    city: 'Vellore',
    state: 'Tamil Nadu',
    logo: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=200&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80',
    equipmentCount: 38,
    availableEquipmentCount: 31,
    departments: [
      'Electronics & Instrumentation',
      'School of Mechanical Engineering',
      'Computer Applications & IoT',
      'Biotechnology & Nanotechnology',
      'Electrical Engineering'
    ],
    status: 'partner',
    address: 'Vidyapeeth Rd, Katpadi, Vellore, Tamil Nadu 632014',
    verifiedLabsCount: 12,
    nearbyCollegeIds: ['srm-ist', 'anna-university', 'iit-madras']
  },
  {
    id: 'iit-madras',
    name: 'Indian Institute of Technology Madras',
    shortName: 'IIT Madras',
    city: 'Chennai',
    state: 'Tamil Nadu',
    logo: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=200&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80',
    equipmentCount: 65,
    availableEquipmentCount: 52,
    departments: [
      'Department of Electrical Engineering',
      'Centre for Innovation (CFI)',
      'Department of Mechanical Engineering',
      'Department of Aerospace Engineering',
      'Applied Mechanics & Materials',
      'Biotechnology Centre'
    ],
    status: 'partner',
    address: 'Sardar Patel Road, Guindy, Chennai, Tamil Nadu 600036',
    verifiedLabsCount: 22,
    nearbyCollegeIds: ['anna-university', 'srm-ist', 'vit-university']
  },
  {
    id: 'anna-university',
    name: 'Anna University (CEG Campus)',
    shortName: 'Anna University',
    city: 'Chennai',
    state: 'Tamil Nadu',
    logo: 'https://images.unsplash.com/photo-1590012314607-cda9d9b699ae?auto=format&fit=crop&w=200&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    equipmentCount: 29,
    availableEquipmentCount: 24,
    departments: [
      'College of Engineering Guindy (CEG)',
      'Department of Information Science',
      'Department of Manufacturing Engg',
      'Department of ECE'
    ],
    status: 'active',
    address: '12, Sardar Patel Rd, Guindy, Chennai, Tamil Nadu 600025',
    verifiedLabsCount: 9,
    nearbyCollegeIds: ['iit-madras', 'srm-ist', 'vit-university']
  },
  {
    id: 'bits-pilani',
    name: 'Birla Institute of Technology and Science, Pilani',
    shortName: 'BITS Pilani',
    city: 'Pilani',
    state: 'Rajasthan',
    logo: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=200&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1200&q=80',
    equipmentCount: 45,
    availableEquipmentCount: 39,
    departments: [
      'Electrical & Electronics Dept',
      'Sandbox Innovation Lab',
      'Mechanical Engineering Lab',
      'Computer Science Research Group',
      'Biological Sciences'
    ],
    status: 'partner',
    address: 'Vidya Vihar, Pilani, Rajasthan 333031',
    verifiedLabsCount: 16,
    nearbyCollegeIds: ['iit-madras', 'srm-ist', 'nit-trichy']
  },
  {
    id: 'nit-trichy',
    name: 'National Institute of Technology Tiruchirappalli',
    shortName: 'NIT Trichy',
    city: 'Tiruchirappalli',
    state: 'Tamil Nadu',
    logo: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?auto=format&fit=crop&w=200&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1525921429624-479b6a26d84d?auto=format&fit=crop&w=1200&q=80',
    equipmentCount: 33,
    availableEquipmentCount: 27,
    departments: [
      'Instrumentation & Control Engineering',
      'ECE Department',
      'Metallurgical & Materials Engineering',
      'Production Engineering'
    ],
    status: 'active',
    address: 'Tanjore Main Road, National Highway 67, Tiruchirappalli, Tamil Nadu 620015',
    verifiedLabsCount: 11,
    nearbyCollegeIds: ['anna-university', 'srm-ist', 'vit-university']
  }
];

export const getCollegeById = (id: string): College | undefined => {
  return mockColleges.find((c) => c.id === id);
};
