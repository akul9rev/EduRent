import { UserProfile } from '../types';

export const mockUsers: UserProfile[] = [
  {
    id: 'user-01',
    name: 'Rohan Sharma',
    email: 'rohan.sharma24@srmist.edu.in',
    studentId: 'RA2411003010482',
    collegeId: 'srm-ist',
    collegeName: 'SRM Institute of Science and Technology',
    department: 'Electronics & Communication Engineering',
    year: '3rd Year (Semester 5)',
    degree: 'B.Tech in Electronics & Communication',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    phone: '+91 98401 92834',
    savedEquipmentIds: ['eq-srm-01', 'eq-srm-04', 'eq-srm-02'],
    joinedDate: 'July 2024'
  },
  {
    id: 'user-02',
    name: 'Ananya Iyer',
    email: 'ananya.iyer2023@vitstudent.ac.in',
    studentId: '23BCE1092',
    collegeId: 'vit-university',
    collegeName: 'Vellore Institute of Technology',
    department: 'Computer Science & Engineering',
    year: '2nd Year (Semester 3)',
    degree: 'B.Tech in Computer Science',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    phone: '+91 97892 34120',
    savedEquipmentIds: ['eq-vit-01', 'eq-vit-03'],
    joinedDate: 'August 2023'
  },
  {
    id: 'user-03',
    name: 'Karthik Subramanian',
    email: 'ee21b045@smail.iitm.ac.in',
    studentId: 'EE21B045',
    collegeId: 'iit-madras',
    collegeName: 'Indian Institute of Technology Madras',
    department: 'Department of Electrical Engineering',
    year: '4th Year (Semester 7)',
    degree: 'Dual Degree (B.Tech + M.Tech)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    phone: '+91 94440 18293',
    savedEquipmentIds: ['eq-iitm-01', 'eq-iitm-02', 'eq-iitm-03'],
    joinedDate: 'August 2021'
  }
];

export const defaultUser = mockUsers[0];
