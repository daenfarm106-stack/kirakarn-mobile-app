/**
 * mockData.js - ข้อมูลจำลองสำหรับระบบติดตามงานซ่อมคอมพิวเตอร์
 * หมายเหตุ: ข้อมูลนี้จัดเก็บและประมวลผลบนหน่วยความจำฝั่ง Client (In-Memory / LocalStorage)
 * ไม่มีการเชื่อมต่อกับ Backend หรือ Database จริงตามข้อกำหนด
 */

const STORAGE_KEY = 'kirakarn_repair_mock_data';

// ข้อมูลจำลองเริ่มต้น
const defaultMockData = {
  currentUser: {
    role: 'client', // 'client', 'technician', 'manager'
    name: 'สมชาย สายชล',
    email: 'somchai.s@company.co.th',
    phone: '081-234-5678',
    avatar: '👨‍💼',
    mfaVerified: false
  },
  roles: [
    { id: 'client', name: 'ผู้แจ้งซ่อม / ลูกค้า', desc: 'แจ้งซ่อม ตรวจสอบสถานะ อนุมัติราคา ประเมินผล' },
    { id: 'technician', name: 'ช่างเทคนิค / IT Support', desc: 'จัดการคิวงาน ตรวจเช็ก เสนอราคา อัปเดตสถานะ' },
    { id: 'manager', name: 'ผู้จัดการ / ผู้ดูแลระบบ', desc: 'ภาพรวม Dashboard มอบหมายงาน ติดตาม SLA ดูรายงาน' }
  ],
  technicians: [
    { id: 'TECH01', name: 'ช่างสมศักดิ์ ชำนาญการ', specialty: 'Hardware & Mainboard', phone: '082-111-2233', activeJobs: 3 },
    { id: 'TECH02', name: 'ช่างธนพล ซ่อมไว', specialty: 'Notebook & Ultrabook', phone: '083-444-5566', activeJobs: 2 },
    { id: 'TECH03', name: 'ช่างอนุชา ไอทีซัพพอร์ต', specialty: 'OS & Software / Network', phone: '084-777-8899', activeJobs: 1 }
  ],
  tickets: [
    {
      id: 'CR-2026-0001',
      clientName: 'สมชาย สายชล',
      phone: '081-234-5678',
      email: 'somchai.s@company.co.th',
      deviceType: 'Notebook',
      brandModel: 'Dell Latitude 5420',
      serialNumber: 'SN-DELL-98231',
      location: 'อาคาร A ชั้น 4 แผนกบัญชี',
      issue: 'เปิดเครื่องไม่ติด มีไฟกระพริบสีส้ม 3 ครั้งก่อนดับสนิท',
      priority: 'ด่วนมาก',
      status: 'กำลังตรวจเช็ก', // 'รับเรื่องแล้ว', 'กำลังตรวจเช็ก', 'รออนุมัติราคา', 'รออะไหล่', 'กำลังซ่อม', 'ซ่อมเสร็จสิ้น', 'พร้อมส่งมอบ', 'ปิดงาน'
      createdAt: '2026-11-08 09:30',
      assignedTechId: 'TECH01',
      technicianName: 'ช่างสมศักดิ์ ชำนาญการ',
      slaDeadline: '2026-11-16 17:00',
      slaStatus: 'warning', // 'normal', 'warning', 'violated'
      attachments: ['mb_burn_mark.jpg'],
      inspectionResult: 'ตรวจพบชุดภาคจ่ายไฟ 19V ช็อต และพัดลมระบายความร้อนฝุ่นเกาะแน่น',
      technicianNote: 'กำลังทำความสะอาดบอร์ดและเช็กตัวเก็บประจุ เตรียมออกใบเสนอราคาอะไหล่',
      quotation: {
        parts: [
          { name: 'IC Power Management (PWM)', cost: 850 },
          { name: 'Thermal Paste Arctic MX-4 + ค่าทำความสะอาด', cost: 250 }
        ],
        laborFee: 400,
        total: 1500,
        status: 'pending', // 'none', 'pending', 'approved', 'rejected'
        notes: 'รับประกันงานซ่อม 90 วัน อะไหล่แท้ตรงรุ่น Dell'
      },
      history: [
        { time: '2026-11-08 09:30', action: 'สร้าง Ticket แจ้งซ่อม', by: 'สมชาย สายชล', note: 'ส่งข้อมูลผ่านระบบมือถือ' },
        { time: '2026-11-08 10:00', action: 'ผู้จัดการรับเรื่องและมอบหมายงาน', by: 'ผู้จัดการ วิชัย', note: 'มอบหมายให้ ช่างสมศักดิ์ (SLA 4 ชม.)' },
        { time: '2026-11-08 11:15', action: 'เริ่มตรวจสอบเครื่อง', by: 'ช่างสมศักดิ์', note: 'พบภาคจ่ายไฟช็อต อยู่ระหว่างตรวจเช็กอะไหล่' }
      ],
      chatMessages: [
        { sender: 'tech', senderName: 'ช่างสมศักดิ์', text: 'สวัสดีครับ ได้รับเครื่องแล้วนะครับ ตอนนี้กำลังแกะเช็กเมนบอร์ดครับ', time: '10:30' },
        { sender: 'client', senderName: 'คุณสมชาย', text: 'ขอบคุณครับ พอดีมีไฟล์งานสำคัญในไดรฟ์ C รบกวนอย่าเพิ่งลงวินโดวส์ใหม่นะครับ', time: '10:35' },
        { sender: 'tech', senderName: 'ช่างสมศักดิ์', text: 'รับทราบครับ ตรวจสอบแล้ว SSD ยังสมบูรณ์ดี ข้อมูลปลอดภัย 100% ครับ', time: '10:40' }
      ],
      feedback: null
    },
    {
      id: 'CR-2026-0002',
      clientName: 'วิภาดา รักดี',
      phone: '089-987-6543',
      email: 'wiphada.r@company.co.th',
      deviceType: 'PC Desktop',
      brandModel: 'HP ProDesk 400 G7',
      serialNumber: 'SN-HP-44120',
      location: 'อาคาร B ชั้น 2 แผนกการตลาด',
      issue: 'เครื่องทำงานช้ามาก มีเสียงดังแกรกๆ จากฮาร์ดดิสก์',
      priority: 'ด่วน',
      status: 'รออนุมัติราคา',
      createdAt: '2026-11-09 13:45',
      assignedTechId: 'TECH02',
      technicianName: 'ช่างธนพล ซ่อมไว',
      slaDeadline: '2026-11-17 12:00',
      slaStatus: 'normal',
      attachments: [],
      inspectionResult: 'Harddisk เก่ามี Bad Sector จำเป็นต้องเปลี่ยนเป็น SSD เพื่อความเร็วและความปลอดภัยของข้อมูล',
      technicianNote: 'ทำใบเสนอราคาเปลี่ยน Kingston NV2 NVMe SSD 500GB พร้อมโคลนข้อมูลเดิม',
      quotation: {
        parts: [
          { name: 'Kingston NV2 NVMe SSD 500GB', cost: 1450 },
          { name: 'บริการโคลนและย้ายระบบปฏิบัติการเดิม', cost: 300 }
        ],
        laborFee: 300,
        total: 2050,
        status: 'pending',
        notes: 'รวมค่าบริการโคลนไฟล์งานเดิมให้ครบถ้วน รับประกัน SSD 3 ปี'
      },
      history: [
        { time: '2026-11-09 13:45', action: 'สร้าง Ticket แจ้งซ่อม', by: 'วิภาดา รักดี', note: 'แจ้งอาการเครื่องช้า' },
        { time: '2026-11-09 14:30', action: 'รับมอบหมายงาน', by: 'ช่างธนพล', note: 'ตรวจเช็กพบ Bad Sector' },
        { time: '2026-11-09 16:00', action: 'เสนอราคาอะไหล่', by: 'ช่างธนพล', note: 'รอผู้แจ้งซ่อมพิจารณาอนุมัติ' }
      ],
      chatMessages: [
        { sender: 'tech', senderName: 'ช่างธนพล', text: 'ตรวจพบฮาร์ดดิสก์เดิมเริ่มเสียครับ แนะนำเปลี่ยนเป็น SSD จะเร็วขึ้นมากครับ', time: '16:05' }
      ],
      feedback: null
    },
    {
      id: 'CR-2026-0003',
      clientName: 'กิตติพงษ์ สว่างจิต',
      phone: '085-555-1234',
      email: 'kittipong.s@company.co.th',
      deviceType: 'Notebook',
      brandModel: 'Lenovo ThinkPad E14 Gen 4',
      serialNumber: 'SN-LNV-77192',
      location: 'อาคาร A ชั้น 1 แผนกบริการลูกค้า',
      issue: 'แป้นพิมพ์กดไม่ติดบางปุ่ม (Enter, Spacebar และตัวเลข)',
      priority: 'ปกติ',
      status: 'รออะไหล่',
      createdAt: '2026-11-07 10:00',
      assignedTechId: 'TECH01',
      technicianName: 'ช่างสมศักดิ์ ชำนาญการ',
      slaDeadline: '2026-11-12 17:00',
      slaStatus: 'violated', // เกิน SLA แล้วสำหรับงานที่ต้องรออะไหล่
      attachments: ['keyboard_issue.png'],
      inspectionResult: 'แผงวงจรคีย์บอร์ดแถบ Membrane ด้านในเสื่อมสภาพจากการโดนของเหลว',
      technicianNote: 'สั่งซื้อคีย์บอร์ดแท้จากศูนย์ Lenovo อยู่ระหว่างจัดส่งจากคลัง',
      quotation: {
        parts: [
          { name: 'Lenovo ThinkPad Thai/Eng Keyboard Module', cost: 1600 }
        ],
        laborFee: 350,
        total: 1950,
        status: 'approved',
        notes: 'ลูกค้าอนุมัติการซ่อมแล้ว รอรับของ 2-3 วันทำการ'
      },
      history: [
        { time: '2026-11-07 10:00', action: 'สร้าง Ticket', by: 'กิตติพงษ์', note: 'แจ้งปัญหาคีย์บอร์ด' },
        { time: '2026-11-07 14:00', action: 'ตรวจเช็กและเสนอราคา', by: 'ช่างสมศักดิ์', note: 'เสนอเปลี่ยนคีย์บอร์ด' },
        { time: '2026-11-07 15:30', action: 'อนุมัติการซ่อม', by: 'กิตติพงษ์', note: 'กดอนุมัติราคา 1,950 บาท' },
        { time: '2026-11-08 09:00', action: 'ปรับสถานะเป็น รออะไหล่', by: 'ช่างสมศักดิ์', note: 'PO#LNV-9941 จัดส่ง' }
      ],
      chatMessages: [],
      feedback: null
    },
    {
      id: 'CR-2026-0004',
      clientName: 'นภัสสร รัตนพันธ์',
      phone: '087-654-3210',
      email: 'napassorn.r@company.co.th',
      deviceType: 'All-in-One PC',
      brandModel: 'Asus Vivo AiO V241',
      serialNumber: 'SN-ASUS-33291',
      location: 'อาคาร C ชั้น 3 แผนกบุคคล',
      issue: 'พัดลมส่งเสียงดังผิดปกติและมีกลิ่นไหม้จางๆ',
      priority: 'ด่วนมาก',
      status: 'ซ่อมเสร็จสิ้น',
      createdAt: '2026-11-06 08:30',
      assignedTechId: 'TECH02',
      technicianName: 'ช่างธนพล ซ่อมไว',
      slaDeadline: '2026-11-07 16:00',
      slaStatus: 'normal',
      attachments: [],
      inspectionResult: 'ลูกปืนพัดลม CPU แตก ทำให้ใบพัดติดขัดและเสียดสี',
      technicianNote: 'เปลี่ยนพัดลมระบายความร้อนใหม่และทาซิลิโคน MX-4 อุณหภูมิ Full Load ปกติที่ 62 องศา',
      quotation: {
        parts: [
          { name: 'พัดลมระบายความร้อน Asus Blower Fan', cost: 650 },
          { name: 'Thermal Paste Premium', cost: 200 }
        ],
        laborFee: 350,
        total: 1200,
        status: 'approved',
        notes: 'ทดสอบ Burn-in 4 ชั่วโมงผ่านฉลุย'
      },
      history: [
        { time: '2026-11-06 08:30', action: 'สร้าง Ticket', by: 'นภัสสร', note: 'แจ้งพัดลมมีกลิ่นไหม้' },
        { time: '2026-11-06 10:00', action: 'ตรวจเช็กและเปลี่ยนอะไหล่', by: 'ช่างธนพล', note: 'เปลี่ยนพัดลมใหม่' },
        { time: '2026-11-06 16:00', action: 'ทดสอบเครื่องผ่าน', by: 'ช่างธนพล', note: 'พร้อมส่งมอบงาน' }
      ],
      chatMessages: [],
      feedback: null
    },
    {
      id: 'CR-2026-0005',
      clientName: 'อภิสิทธิ์ ว่องไว',
      phone: '082-888-9900',
      email: 'aphisit.w@company.co.th',
      deviceType: 'Notebook',
      brandModel: 'MacBook Air M1 2020',
      serialNumber: 'SN-APL-M1-002',
      location: 'อาคาร A ชั้น 5 ฝ่ายออกแบบ',
      issue: 'Trackpad กดคลิกไม่ลงและแบตเตอรี่เริ่มบวมดันตัวเครื่อง',
      priority: 'ด่วน',
      status: 'ปิดงาน',
      createdAt: '2026-11-02 11:00',
      assignedTechId: 'TECH02',
      technicianName: 'ช่างธนพล ซ่อมไว',
      slaDeadline: '2026-11-04 17:00',
      slaStatus: 'normal',
      attachments: [],
      inspectionResult: 'แบตเตอรี่ Lithium-Polymer บวมดัน Trackpad จากด้านใน ต้องเปลี่ยนแบตเตอรี่แท้',
      technicianNote: 'เปลี่ยนแบตเตอรี่ใหม่ ล้างฝุ่นภายใน บันทึก Health 100% Cycle count 1',
      quotation: {
        parts: [
          { name: 'แบตเตอรี่แท้ MacBook Air M1 (A2389)', cost: 3800 }
        ],
        laborFee: 700,
        total: 4500,
        status: 'approved',
        notes: 'รับประกันแบตเตอรี่ 1 ปี'
      },
      history: [
        { time: '2026-11-02 11:00', action: 'แจ้งซ่อม', by: 'อภิสิทธิ์', note: 'Trackpad บวม' },
        { time: '2026-11-03 14:00', action: 'เปลี่ยนแบตเตอรี่และตรวจเช็ก', by: 'ช่างธนพล', note: 'ซ่อมเสร็จสมบูรณ์' },
        { time: '2026-11-04 10:00', action: 'ส่งมอบเครื่องและปิดงาน', by: 'ช่างธนพล', note: 'ผู้รับเครื่องทดสอบพอใจ' }
      ],
      chatMessages: [],
      feedback: {
        rating: 5,
        comment: 'บริการดีมาก ช่างให้คำแนะนำการถนอมแบตเตอรี่อย่างดี เครื่องกลับมาใช้งานได้สมบูรณ์',
        submittedAt: '2026-11-04 11:30'
      }
    }
  ],
  notifications: [
    {
      id: 'NOTIF-01',
      title: 'งานซ่อม CR-2026-0001 อัปเดตสถานะ',
      desc: 'ช่างได้อัปเดตเป็น "กำลังตรวจเช็ก" ตรวจพบภาคจ่ายไฟช็อต',
      ticketId: 'CR-2026-0001',
      time: '11:15 น. วันนี้',
      type: 'status',
      read: false
    },
    {
      id: 'NOTIF-02',
      title: 'มีการเสนอราคาใหม่ CR-2026-0002',
      desc: 'เสนอเปลี่ยน Kingston NVMe SSD 500GB รวม 2,050 บาท โปรดพิจารณาอนุมัติ',
      ticketId: 'CR-2026-0002',
      time: '16:00 น. วันนี้',
      type: 'quotation',
      read: false
    },
    {
      id: 'NOTIF-03',
      title: 'แจ้งเตือน SLA เกินกำหนด (Red Flag)',
      desc: 'งาน CR-2026-0003 แป้นพิมพ์ Lenovo ThinkPad เกินกำหนดเวลาซ่อม 4 วัน',
      ticketId: 'CR-2026-0003',
      time: '09:00 น. เมื่อวาน',
      type: 'sla',
      read: true
    }
  ],
  analytics: {
    summary: {
      totalTickets: 60,
      pendingTickets: 18,
      closedTickets: 42,
      mttrHours: 3.5,
      slaViolated: 2,
      csatScore: 4.8
    },
    issuesBreakdown: [
      { name: 'เปิดไม่ติด / ไฟไม่เข้า (Power/MB)', percentage: 38, count: 23 },
      { name: 'เครื่องช้า / จอฟ้า BSOD / OS Crash', percentage: 25, count: 15 },
      { name: 'จอแตก / ภาพลาย / จอดับ', percentage: 18, count: 11 },
      { name: 'คีย์บอร์ด / พอร์ตชาร์จ / Trackpad', percentage: 12, count: 7 },
      { name: 'อื่นๆ / ซอฟต์แวร์ / ไวรัส', percentage: 7, count: 4 }
    ],
    devicesBreakdown: [
      { name: 'Dell Latitude / Inspiron Notebook', percentage: 42, count: 25 },
      { name: 'HP ProDesk / EliteDesk Desktop', percentage: 30, count: 18 },
      { name: 'Lenovo ThinkPad / ThinkCentre', percentage: 18, count: 11 },
      { name: 'All-in-One PC & Apple Mac', percentage: 10, count: 6 }
    ],
    monthlyTrend: [
      { month: 'ก.ค.', total: 45, resolved: 43 },
      { month: 'ส.ค.', total: 52, resolved: 50 },
      { month: 'ก.ย.', total: 48, resolved: 45 },
      { month: 'ต.ค.', total: 55, resolved: 52 },
      { month: 'พ.ย.', total: 60, resolved: 42 }
    ]
  }
};

class MockDataManager {
  constructor() {
    this.data = this.loadData();
  }

  loadData() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('LocalStorage error or unavailable, using in-memory mock data', e);
    }
    return JSON.parse(JSON.stringify(defaultMockData));
  }

  saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }

  resetData() {
    this.data = JSON.parse(JSON.stringify(defaultMockData));
    this.saveData();
  }

  // --- User & Role Management ---
  getCurrentUser() {
    return this.data.currentUser;
  }

  setCurrentRole(roleId) {
    if (['client', 'technician', 'manager'].includes(roleId)) {
      this.data.currentUser.role = roleId;
      if (roleId === 'client') {
        this.data.currentUser.name = 'สมชาย สายชล';
        this.data.currentUser.avatar = '👨‍💼';
      } else if (roleId === 'technician') {
        this.data.currentUser.name = 'ช่างสมศักดิ์ ชำนาญการ';
        this.data.currentUser.avatar = '🔧';
      } else if (roleId === 'manager') {
        this.data.currentUser.name = 'ผู้จัดการ วิชัย มั่นคง';
        this.data.currentUser.avatar = '👔';
      }
      this.saveData();
      return { success: true, role: roleId, isSimulation: true };
    }
    return { success: false, error: 'บทบาทไม่ถูกต้อง' };
  }

  verifyMfa(code) {
    // โหมดจำลอง: ตรวจสอบรหัส 6 หลัก
    if (code && code.length === 6) {
      this.data.currentUser.mfaVerified = true;
      this.saveData();
      return {
        success: true,
        isSimulation: true,
        message: 'ยืนยันรหัส MFA สำเร็จ (จำลองการทำงาน)'
      };
    }
    return {
      success: false,
      error: 'รหัส OTP ไม่ถูกต้อง กรุณากรอกตัวเลข 6 หลัก'
    };
  }

  // --- Ticket Management ---
  getTickets() {
    return this.data.tickets;
  }

  getTicketById(id) {
    return this.data.tickets.find(t => t.id === id) || null;
  }

  // จำลองการสร้าง Ticket ใหม่ (Frontend Simulation)
  createTicket(ticketInput) {
    const nextNum = this.data.tickets.length + 1;
    const ticketId = `CR-2026-${String(nextNum).padStart(4, '0')}`;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newTicket = {
      id: ticketId,
      clientName: ticketInput.clientName || 'ผู้แจ้งไม่ระบุชื่อ',
      phone: ticketInput.phone || '',
      email: ticketInput.email || '',
      deviceType: ticketInput.deviceType || 'Computer',
      brandModel: ticketInput.brandModel || 'ไม่ระบุรุ่น',
      serialNumber: ticketInput.serialNumber || 'SN-UNKNOWN',
      location: ticketInput.location || 'อาคารสำนักงาน',
      issue: ticketInput.issue || '',
      priority: ticketInput.priority || 'ปกติ',
      status: 'รับเรื่องแล้ว',
      createdAt: formattedDate,
      assignedTechId: null,
      technicianName: 'รอการมอบหมาย',
      slaDeadline: 'รอการกำหนด SLA',
      slaStatus: 'normal',
      attachments: ticketInput.attachments || [],
      inspectionResult: 'รอช่างเทคนิคตรวจเช็ก',
      technicianNote: '-',
      quotation: {
        parts: [],
        laborFee: 0,
        total: 0,
        status: 'none',
        notes: ''
      },
      history: [
        {
          time: formattedDate,
          action: 'สร้าง Ticket แจ้งซ่อม',
          by: ticketInput.clientName,
          note: 'ส่งแบบฟอร์มแจ้งซ่อมผ่าน Mobile Web'
        }
      ],
      chatMessages: [],
      feedback: null
    };

    // บันทึกใน mock data ชั่วคราว
    this.data.tickets.unshift(newTicket);
    this.saveData();

    return {
      success: true,
      isSimulation: true,
      ticket: newTicket,
      message: 'จำลองการสร้าง Ticket สำเร็จใน Memory (ยังไม่มี Backend เชื่อมต่อ)'
    };
  }

  // จำลองการอัปเดตงานช่าง (Technician Update)
  updateTechnicianWork(ticketId, updateData) {
    const ticket = this.getTicketById(ticketId);
    if (!ticket) {
      return { success: false, error: 'ไม่พบ Ticket ที่ระบุ' };
    }

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    if (updateData.status) ticket.status = updateData.status;
    if (updateData.inspectionResult) ticket.inspectionResult = updateData.inspectionResult;
    if (updateData.technicianNote) ticket.technicianNote = updateData.technicianNote;

    // ถ้ามีการเสนอราคาเพิ่ม
    if (updateData.quotation) {
      ticket.quotation = {
        ...ticket.quotation,
        ...updateData.quotation
      };
    }

    ticket.history.push({
      time: `${now.toISOString().split('T')[0]} ${timeStr}`,
      action: `อัปเดตงาน: ${ticket.status}`,
      by: this.data.currentUser.name,
      note: updateData.technicianNote || 'อัปเดตสถานะและข้อมูลการซ่อม'
    });

    this.saveData();

    return {
      success: true,
      isSimulation: true,
      ticket: ticket,
      message: 'จำลองการอัปเดตข้อมูลช่างเรียบร้อย (In-Memory Simulation)'
    };
  }

  // จำลองการมอบหมายงาน (Manager Assign)
  assignTicket(ticketId, techId, slaDeadline, notes) {
    const ticket = this.getTicketById(ticketId);
    const tech = this.data.technicians.find(t => t.id === techId);
    if (!ticket || !tech) {
      return { success: false, error: 'ข้อมูลไม่ถูกต้อง' };
    }

    ticket.assignedTechId = tech.id;
    ticket.technicianName = tech.name;
    ticket.slaDeadline = slaDeadline || 'ภายใน 24 ชม.';
    ticket.status = 'กำลังตรวจเช็ก';

    const now = new Date();
    ticket.history.push({
      time: `${now.toISOString().split('T')[0]} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      action: 'มอบหมายช่างผู้รับผิดชอบ',
      by: this.data.currentUser.name,
      note: `มอบหมายให้ ${tech.name} (SLA: ${ticket.slaDeadline}) ${notes ? 'หมายเหตุ: ' + notes : ''}`
    });

    this.saveData();

    return {
      success: true,
      isSimulation: true,
      ticket: ticket,
      message: `จำลองการมอบหมายงานให้ ${tech.name} เรียบร้อย (In-Memory Simulation)`
    };
  }

  // จำลองการอนุมัติ / ปฏิเสธราคา (Client Quotation Decision)
  decideQuotation(ticketId, decision, reason = '') {
    const ticket = this.getTicketById(ticketId);
    if (!ticket) return { success: false, error: 'ไม่พบ Ticket' };

    const isApproved = decision === 'approve';
    ticket.quotation.status = isApproved ? 'approved' : 'rejected';
    ticket.status = isApproved ? 'กำลังซ่อม' : 'รอการติดต่อกลับ';

    const now = new Date();
    ticket.history.push({
      time: `${now.toISOString().split('T')[0]} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      action: isApproved ? 'อนุมัติการเสนอราคา' : 'ปฏิเสธการเสนอราคา',
      by: ticket.clientName,
      note: isApproved ? `ลูกค้าอนุมัติค่าซ่อม ${ticket.quotation.total.toLocaleString()} บาท` : `ลูกค้าปฏิเสธราคา: ${reason || 'ไม่ระบุเหตุผล'}`
    });

    this.saveData();

    return {
      success: true,
      isSimulation: true,
      decision: isApproved ? 'อนุมัติ' : 'ปฏิเสธ',
      ticket: ticket,
      message: `จำลองการบันทึกการ${isApproved ? 'อนุมัติ' : 'ปฏิเสธ'}ราคาในระบบชั่วคราว`
    };
  }

  // ส่งแบบประเมินความพึงพอใจ (Client Feedback)
  submitFeedback(ticketId, rating, comment) {
    const ticket = this.getTicketById(ticketId);
    if (!ticket) return { success: false, error: 'ไม่พบ Ticket' };

    ticket.feedback = {
      rating: Number(rating),
      comment: comment || '',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    this.saveData();

    return {
      success: true,
      isSimulation: true,
      ticket: ticket,
      message: 'จำลองการบันทึกคะแนนความพึงพอใจสำเร็จ (In-Memory Simulation)'
    };
  }

  // ส่งข้อความแชตจำลอง (Chat Message Simulation)
  sendChatMessage(ticketId, sender, senderName, text) {
    const ticket = this.getTicketById(ticketId);
    if (!ticket) return { success: false, error: 'ไม่พบ Ticket' };

    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const msg = { sender, senderName, text, time };

    if (!ticket.chatMessages) ticket.chatMessages = [];
    ticket.chatMessages.push(msg);

    this.saveData();
    return { success: true, isSimulation: true, message: msg };
  }

  // ค้นหา Ticket (FR-04 Search)
  searchTickets(query) {
    if (!query || !query.trim()) return this.data.tickets;
    const q = query.trim().toLowerCase();
    return this.data.tickets.filter(t => 
      t.id.toLowerCase().includes(q) ||
      (t.serialNumber && t.serialNumber.toLowerCase().includes(q)) ||
      (t.clientName && t.clientName.toLowerCase().includes(q)) ||
      (t.phone && t.phone.includes(q)) ||
      (t.brandModel && t.brandModel.toLowerCase().includes(q)) ||
      (t.issue && t.issue.toLowerCase().includes(q))
    );
  }

  getNotifications() {
    return this.data.notifications;
  }

  getAnalytics() {
    return this.data.analytics;
  }
}

// สร้าง Instance กลางสำหรับใช้งานใน Frontend
const mockDataManager = new MockDataManager();
