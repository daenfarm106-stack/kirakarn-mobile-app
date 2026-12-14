# ระบบติดตามงานซ่อมคอมพิวเตอร์ (Computer Repair Tracking System)
## Frontend Web Application (Mobile-first Responsive Prototype)
### 🎨 Design System: Subtle Glassmorphism + Kinetic Lines | โทนสี ขาว-น้ำเงิน-เหลือง-แดง | Smooth Amenities

ระบบติดตามงานซ่อมคอมพิวเตอร์ พัฒนาขึ้นด้วย **HTML5, CSS3 และ Vanilla JavaScript** ตามข้อกำหนดใน `Requirements.md` และโครงร่างหน้าจอใน `DESIGN.md` โดยได้รับการปรับปรุงดีไซน์เป็นสไตล์ **Subtle Glassmorphism + Kinetic Lines** ในโทนสีหลัก **ขาว - น้ำเงิน - เหลือง - แดง** พร้อมระบบ **Smooth Amenities (สิ่งอำนวยความสะดวกแบบลื่นไหลครบวงจร)** และรองรับอุปกรณ์หน้าจอคู่ (Dual-Screen / Foldable Layout) ตามข้อกำหนด NFR-01

---

## 1. จุดเด่นและแนวคิดการออกแบบ (Design & Core Features)

### 💎 1.1 Subtle Glassmorphism (ความโปร่งแสงล้ำสมัย สบายตา)
- พื้นผิวพาเนลและการ์ดโปร่งแสงเนื้อละเอียด (`backdrop-filter: blur(16px) saturate(180%)`)
- ขอบกระจกบางเฉียบพร้อมแสงสะท้อน Specular Inner Glow (`inset 0 1px 1px rgba(255, 255, 255, 0.95)`)
- ชั้นเงาแบบมัลติเลเยอร์ (Ambient Elevation Drop Shadows) ให้มิติความลึกที่สมจริง
- ความคมชัดของตัวอักษรสูง อ่านง่ายสบายตาบนพื้นผิวกระจกฝ้าสีขาวสว่าง

### ⚡ 1.2 Kinetic Lines (เส้นสายพลังงานและการเคลื่อนไหวที่แม่นยำ)
- **Kinetic Stream Bar:** แถบเส้นแสงพลังงานเคลื่อนไหวต่อเนื่อง (น้ำเงิน -> เหลือง -> แดง -> น้ำเงิน) ใต้ Header
- **Kinetic Edge Lines บนบัตรงาน:**
  - 🔴 **เส้นเลเซอร์สีแดง (Red Kinetic Pulse):** สำหรับงานด่วนมาก (SLA 4 ชม.) และสถานะฉุกเฉิน
  - 🟡 **เส้นแสงโซลาร์แอมเบอร์ (Yellow Kinetic Line):** สำหรับงานรออนุมัติราคา, งานรออะไหล่ และแจ้งเตือน SLA
  - 🔵 **เส้นแสงอิเล็กทริกบลู (Blue Kinetic Stream):** สำหรับงานกำลังตรวจเช็กและงานสถานะปกติ
- **Kinetic Tracks ใน Wizard และ Timeline:** เส้นเชื่อมต่อพลังงานแสงเชื่อมโยงขั้นตอนที่ 1 ถึง 3 และเส้นไทม์ไลน์ 5 ขั้นตอน
- **Kinetic Divider Hinge:** เส้นเชื่อมข้อมูลแบบ Kinetic บริเวณแกนพับของโหมดหน้าจอคู่ (Dual-Screen)

### 🎨 1.3 Color Palette (โทนสี ขาว - น้ำเงิน - เหลือง - แดง)
- **ขาว (White / Frosted Pearl):** พื้นผิวกระจกฝ้าหลัก, ไฮไลต์ขอบกระจก, การ์ดข้อมูลความคมชัดสูง
- **น้ำเงิน (Royal & Electric Tech Blue: `#2563EB`, `#1E40AF`, `#3B82F6`):** สีหลักของระบบ (Primary Brand), ปุ่มดำเนินการหลัก, แถบสถานะการตรวจเช็ก
- **เหลือง (Solar Amber / Golden Energy: `#F59E0B`, `#FBBF24`):** สีไฮไลต์ความสนใจ (Accent Energy), งานรออนุมัติราคา, ดาวประเมินความพึงพอใจ, การแจ้งเตือนก่อนเกินกำหนด SLA
- **แดง (Crimson Flame / Urgent Alert: `#EF4444`, `#DC2626`):** สีงานเร่งด่วนขั้นวิกฤต (High Priority), งานเกินกำหนด SLA, ปุ่มโทรฉุกเฉิน SOS, จุดบันทึก Live Video Call

---

## 2. ระบบ Smooth Amenities (สิ่งอำนวยความสะดวกแบบลื่นไหล)

แอปพลิเคชันมาพร้อมกับชุดเครื่องมือ **Smooth Amenities Suite** ที่เข้าถึงได้ทั้งจากแถบลอย (Floating Dock) และ Toolbar ประจำหน้าจอ:

### ✨ แถบลอย Smooth Amenities Dock & Drawer
แถบลอยด้านล่างพร้อมปุ่ม **`✨ สิ่งอำนวยความสะดวก`** เปิด **Smooth Amenities Drawer** ที่เลื่อนขึ้นมาด้วยแอนิเมชัน Liquid Spring (`cubic-bezier(0.16, 1, 0.3, 1)`) ประกอบด้วย 5 แท็บ:
1. **🔍 ตรวจสอบสถานะด่วน (Quick Status Tracker):**
   - พิมพ์รหัส Ticket หรือแตะชิปคำสั่งลัด (`CR-2026-0001`, `CR-2026-0002` ฯลฯ) เพื่อดูการ์ดสรุปสถานะแบบสดทันที พร้อมปุ่มเปิดแชตหรือดูรายละเอียด
2. **⚡ สายด่วนช่างไอที WFH (Emergency SOS Helpline):**
   - แสดงสถานะช่างเวรแบบเรียลไทม์ (ช่างสมศักดิ์, ช่างธนพล)
   - ปุ่มจำลองการโทรด่วน IT Hotline 02-999-8888 (ต่อ 109)
   - ปุ่มเริ่มวิดีโอคอลฉุกเฉิน (Remote Diagnostics) ได้ทันที
3. **📋 เครื่องมือประเมินอาการเบื้องต้น (Smart Self-Diagnosis Accordion):**
   - วิเคราะห์ 3 กลุ่มปัญหาหลัก (เปิดไม่ติด/ไฟไม่เข้า, จอฟ้า BSOD, เครื่องร้อนจัด/พัดลมดัง)
   - แสดงการวิเคราะห์สาเหตุ, เวลาประมาณการ SLA, ค่าใช้จ่ายโดยประมาณ
   - ปุ่ม **"นำอาการนี้ไปแจ้งซ่อมทันที"** ที่ดึงข้อมูลเข้าสู่ฟอร์ม Wizard ให้อัตโนมัติ
4. **🪪 บัตรรับเครื่องดิจิทัล (Digital Repair Pass & Slip):**
   - บัตรรับเครื่องกระจกฝ้า Holographic พร้อม QR Code, รหัสบาร์โค้ด และชื่ออุปกรณ์
   - ปุ่มคัดลอกรหัสบัตร และปุ่มจำลองการพิมพ์/ส่งออกสลิป PDF
5. **⚙️ ควบคุมความสมูทและ Kinetic Lines (Smooth & Motion Controller):**
   - เปิด/ปิดเส้นแสง Kinetic Lines
   - ปรับระดับความใสกระจก Subtle Glassmorphism (Subtle / Vivid / Minimal)
   - เปิด/ปิดระบบสัมผัส Smooth Haptic Feedback

### 🚀 In-Page Dashboard Amenities Ribbon & Filter
- **Amenities Ribbon:** ปุ่มทางลัด 4 ปุ่มบนหน้าหลัก (แจ้งซ่อมทันที, ค้นหาด่วน, สายด่วน WFH, บัตรดิจิทัล)
- **Filter Pills Bar:** แถบตัวกรองสถานะงานซ่อมแบบพิลล์ลื่นไหล (`[ทั้งหมด]`, `[🔴 ด่วนมาก]`, `[🟡 รออนุมัติราคา]`, `[🔵 กำลังตรวจ/ซ่อม]`, `[🟢 เสร็จสิ้น]`) กรองข้อมูลแบบ Reactive ทันทีโดยไม่ต้องโหลดหน้าซ้ำ

---

## 3. โครงสร้างไฟล์ (File Structure)

```
mobile_app_67_Ks/
├── index.html                  # ไฟล์หลักหน้าเว็บ (Single Page Application, Modals, Amenities Dock & Drawer)
├── process_ticket.php          # ตัวจัดการรับข้อมูลแบบฟอร์มแจ้งซ่อมฝั่ง Server (Vanilla PHP + Validation, ยังไม่เชื่อมฐานข้อมูล)
├── README.md                   # เอกสารประกอบการใช้งานและการออกแบบ
├── docs/
│   ├── kirakarn-Requirements.md # เอกสารข้อกำหนดระบบต้นฉบับ
│   └── kirakarn-Design.md       # เอกสารการออกแบบ UI/UX และ Wireframe
├── css/
│   ├── style.css               # สไตล์หลัก, Subtle Glassmorphism & Kinetic Line Tokens, Floating Dock
│   ├── components.css          # การ์ดกระจกฝ้า, Kinetic Edge Lines, Wizard, Timeline, Amenities Drawer
│   └── responsive.css          # Mobile Breakpoints และโหมดหน้าจอคู่ (Dual-Screen พร้อม Kinetic Hinge)
└── js/
    ├── mockData.js             # ข้อมูลจำลอง (Tickets, ช่าง, SLA, ข้อมูลสถิติ, เมธอด In-Memory)
    ├── validation.js           # ตรวจสอบฟอร์ม (เบอร์โทรไทย, ขนาดไฟล์ < 10MB, กฎการกรอกข้อมูล)
    ├── uiRenderer.js           # ตัวเรนเดอร์หน้าจอตาม Wireframe 5.1 - 5.15 ด้วยสไตล์ Subtle Glass
    └── app.js                  # ตัวควบคุมหลัก (Routing, Amenities Handlers, Haptic, Filter, Dual-Screen)
```

---

## 4. วิธีเปิดทดสอบบนเบราว์เซอร์ (How to Test in Browser)

### วิธีที่ 1: ดับเบิลคลิกไฟล์ `index.html` โดยตรง (สะดวกและรวดเร็วที่สุด)
สามารถดับเบิลคลิกเปิดไฟล์ `index.html` ด้วย **Google Chrome, Microsoft Edge, Safari หรือ Firefox** ได้ทันทีโดยไม่ต้องติดตั้ง Server หรือโปรแกรมเพิ่มเติม

### วิธีที่ 2: เปิดผ่าน Local Web Server
เปิด Terminal หรือ PowerShell ที่โฟลเดอร์โปรเจกต์ แล้วรันคำสั่ง:
```bash
python -m http.server 8085
```
จากนั้นเปิดเบราว์เซอร์ไปที่:
👉 **`http://localhost:8085`**

### วิธีที่ 3: เปิดผ่าน XAMPP / PHP Server (สำหรับทดสอบ `process_ticket.php`)
วางโฟลเดอร์ไว้ใน `htdocs` (เช่น `c:\xampp\htdocs\mobile_app_67_Ks`) และเปิด **Apache** ใน XAMPP Control Panel จากนั้นเปิดเบราว์เซอร์ไปที่:
👉 **`http://localhost/mobile_app_67_Ks/`**
หรือรันด้วย PHP built-in server:
```bash
php -S localhost:8085
```

---

## 5. แนะนำขั้นตอนการทดสอบฟังก์ชันสำคัญ (Test Walkthrough)

1. **ทดสอบสไตล์ Subtle Glassmorphism + Kinetic Lines:**
   - สังเกตแถบแสง Kinetic Stream หลากสีวิ่งอย่างต่อเนื่องใต้ Banner ด้านบน
   - สังเกตการ์ดงานซ่อมที่มีพื้นผิวกระจกฝ้า (Frosted Glass) และเส้น Kinetic Line สีแดง (ด่วนมาก) และสีเหลือง (รออนุมัติราคา) ที่ขอบซ้าย
2. **ทดสอบระบบ Smooth Amenities:**
   - แตะที่ปุ่ม **`✨ สิ่งอำนวยความสะดวก`** ที่แถบลอยด้านล่าง
   - ทดสอบแท็บ **"เช็กสถานะ"** แล้วแตะชิปงาน `CR-2026-0001` เพื่อดูพรีวิวสด
   - ทดสอบแท็บ **"สายด่วน WFH"** กดเริ่มวิดีโอคอลฉุกเฉิน
   - ทดสอบแท็บ **"เช็กอาการ"** คลี่ Accordion ดูสาเหตุและราคาประเมิน จากนั้นกด "นำอาการนี้ไปแจ้งซ่อมทันที"
   - ทดสอบแท็บ **"บัตรดิจิทัล"** ดู QR Pass และกดจำลองการพิมพ์สลิป
   - ทดสอบแท็บ **"โหมดสมูท"** ลองสลับระดับ Glass หรือเปิด/ปิด Kinetic Lines
3. **ทดสอบ Filter Pills บนหน้าหลัก:**
   - แตะปุ่ม `🔴 ด่วนมาก` หรือ `🟡 รออนุมัติราคา` เพื่อกรองรายการงานซ่อมแบบสมูท
4. **ทดสอบแจ้งซ่อม (3-Step Wizard) และ Validation:**
   - กดปุ่ม **"➕ แจ้งซ่อมคอมพิวเตอร์ใหม่"**
   - ลองกดปุ่มถัดไปโดยยังไม่กรอกข้อมูล ระบบจะแสดง Error สีแดง
   - กรอกข้อมูลให้ครบถ้วน ทดสอบแนบไฟล์ แล้วกดยืนยันเพื่อดูหน้าสรุปพร้อม QR Code
5. **ทดสอบอนุมัติราคาซ่อม (Quotation):**
   - แตะที่บัตรงาน `CR-2026-0002` หรือกรองหมวดรออนุมัติราคา
   - กดปุ่ม **"💰 ดูรายละเอียดราคาและอนุมัติการซ่อม"**
   - ทดสอบกด **"อนุมัติการซ่อม"** หรือ **"ปฏิเสธการซ่อม"**
6. **ทดสอบโหมดหน้าจอคู่ (Dual-Screen Mode - NFR-01):**
   - กดปุ่มสีน้ำเงิน **"📱 สลับโหมดหน้าจอคู่"** ที่มุมขวาบน
   - หน้าจอจะกางออกเป็น 2 จอ มีแกนพับ Hinge พร้อมเส้นพลังงาน Kinetic ตรงกลาง
   - คลิกเลือกงานซ่อมในจอซ้าย (จอ 1) รายละเอียดจะแสดงในจอขวา (จอ 2) ทันที
