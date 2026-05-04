export interface Project {
  id: string;
  title: { en: string; th: string };
  description: { en: string; th: string };
  role: string[];
  stack: string[];
  type: 'team' | 'pair' | 'solo';
  status: 'live' | 'archived' | 'in-progress';
  github?: string;
  demo?: string;
  year: number;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: '9tours',
    title: {
      en: '9Tours',
      th: '9Tours',
    },
    description: {
      en: 'A full-stack tour booking platform with real-time seat availability, PromptPay payment verification, admin analytics dashboard, and Google OAuth.',
      th: 'แพลตฟอร์มจองทัวร์แบบ full-stack พร้อมระบบตรวจสอบที่นั่งแบบเรียลไทม์ การยืนยันการชำระเงินด้วย PromptPay แดชบอร์ดวิเคราะห์สำหรับแอดมิน และ Google OAuth',
    },
    role: ['Project Manager', 'Frontend Developer', 'UI/UX Designer'],
    stack: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    type: 'team',
    status: 'live',
    github: 'https://github.com/psu6810110229',
    year: 2025,
    featured: true,
  },
  {
    id: 'gear-rental',
    title: {
      en: 'PSU Gear Rental',
      th: 'PSU Gear Rental',
    },
    description: {
      en: 'An equipment rental management system for a photo club. Handles rental requests, admin approval workflows, inventory tracking, and audit logs.',
      th: 'ระบบจัดการเช่าอุปกรณ์สำหรับชมรมถ่ายภาพ รองรับการส่งคำขอเช่า ขั้นตอนการอนุมัติของแอดมิน การติดตามสินค้าคงคลัง และบันทึกการใช้งาน',
    },
    role: ['Project Manager', 'Frontend Developer', 'UI/UX Designer'],
    stack: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Tailwind CSS'],
    type: 'pair',
    status: 'archived',
    github: 'https://github.com/psu6810110229/mini_project',
    year: 2025,
    featured: true,
  },
  {
    id: 'minesweeper',
    title: {
      en: 'Minesweeper Fix',
      th: 'แก้ไข Minesweeper',
    },
    description: {
      en: 'Debugged and fixed a Minesweeper game implementation using Python and the Kivy framework. Course project for Algorithm subject (240-123).',
      th: 'แก้บัคและปรับปรุงเกม Minesweeper ด้วย Python และ Kivy framework งานในวิชา Algorithm (240-123)',
    },
    role: ['Developer'],
    stack: ['Python', 'Kivy'],
    type: 'solo',
    status: 'archived',
    year: 2024,
    featured: false,
  },
];
