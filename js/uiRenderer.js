/**
 * uiRenderer.js - ตัวเรนเดอร์หน้าจอตามเอกสาร Design.md (ข้อ 5.1 - 5.15)
 * Style: Subtle Glassmorphism + Kinetic Lines
 * Palette: ขาว (White) - น้ำเงิน (Blue) - เหลือง (Yellow) - แดง (Red)
 * พร้อมระบบ Smooth Amenities (สิ่งอำนวยความสะดวกแบบลื่นไหล)
 */

const UIRenderer = {
  // แปลงอักขระพิเศษให้ปลอดภัยสำหรับ attribute HTML (เช่น value="...")
  escapeAttr(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  },

  // แปลงสถานะเป็น Badge HTML แบบ Subtle Glass
  renderStatusBadge(status) {
    let cls = 'badge-received';
    if (status === 'กำลังตรวจเช็ก') cls = 'badge-inspecting';
    else if (status === 'รออะไหล่') cls = 'badge-waiting-parts';
    else if (status === 'รออนุมัติราคา') cls = 'badge-waiting-quote';
    else if (status === 'กำลังซ่อม') cls = 'badge-repairing';
    else if (status === 'ซ่อมเสร็จสิ้น' || status === 'พร้อมส่งมอบ') cls = 'badge-completed';
    else if (status === 'ปิดงาน') cls = 'badge-closed';

    return `<span class="badge ${cls}">${status}</span>`;
  },

  // แปลงระดับความสำคัญเป็น Badge (ขาว - น้ำเงิน - เหลือง - แดง)
  renderPriorityBadge(priority) {
    if (priority === 'ด่วนมาก') return `<span class="badge badge-priority-high">🔥 ด่วนมาก</span>`;
    if (priority === 'ด่วน') return `<span class="badge badge-priority-medium">⚡ ด่วน</span>`;
    return `<span class="badge badge-priority-normal">⏱️ ปกติ</span>`;
  },

  // 1. หน้าจอเข้าสู่ระบบ (Login) & MFA (5.1)
  renderLoginView() {
    const user = mockDataManager.getCurrentUser();
    return `
      <div class="card" style="text-align: center; padding: 32px 20px;">
        <div style="font-size: 52px; margin-bottom: 10px; animation: kineticFloatSmooth 3s infinite;">💻</div>
        <h2 style="font-size: 21px; font-weight: 800; color: var(--primary-dark); margin-bottom: 4px; letter-spacing: -0.3px;">
          ระบบติดตามงานซ่อมคอมพิวเตอร์
        </h2>
        <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 20px;">
          Computer Repair Tracking System
        </p>

        <div class="simulation-notice" style="text-align: left;">
          <div>
            <strong>โหมดจำลองการทำงาน (Frontend Simulation)</strong>
            สไตล์ Subtle Glassmorphism + Kinetic Lines (โทนขาว-น้ำเงิน-เหลือง-แดง) พร้อมสิ่งอำนวยความสะดวกที่ smooth
          </div>
        </div>

        <form id="login-form" onsubmit="App.handleLogin(event)">
          <div class="form-group" style="text-align: left;">
            <label class="form-label">สลับบทบาทผู้ใช้สำหรับทดสอบ <span class="req">*</span></label>
            <select id="login-role" class="form-select" onchange="App.switchRole(this.value)">
              <option value="client" ${user.role === 'client' ? 'selected' : ''}>👨‍💼 ผู้แจ้งซ่อม / ลูกค้า (User/Client)</option>
              <option value="technician" ${user.role === 'technician' ? 'selected' : ''}>🔧 ช่างเทคนิคไอที (IT Technician)</option>
              <option value="manager" ${user.role === 'manager' ? 'selected' : ''}>👔 ผู้จัดการ / ผู้ดูแลระบบ (IT Manager)</option>
            </select>
          </div>

          <div class="form-group" style="text-align: left;">
            <label class="form-label">อีเมล / รหัสพนักงาน</label>
            <input type="text" id="login-email" class="form-control" value="${user.email}" placeholder="เช่น somchai@company.co.th" />
          </div>

          <div class="form-group" style="text-align: left;">
            <label class="form-label">รหัสผ่าน</label>
            <input type="password" id="login-password" class="form-control" value="••••••••" />
          </div>

          <div style="margin-top: 24px;">
            <button type="submit" class="btn btn-primary btn-block">
              เข้าสู่ระบบ (จำลอง)
            </button>
          </div>
        </form>

        <div style="margin-top: 22px; padding-top: 16px; border-top: 1px solid rgba(226, 232, 240, 0.8); font-size: 12px; color: var(--text-muted);">
          🔒 รองรับการยืนยันตัวตน MFA สำหรับ Remote / WFH (NFR-03)
          <br>
          <a href="javascript:void(0)" onclick="App.openMfaModal()" style="color: var(--primary-electric); font-weight: 600; text-decoration: underline; display: inline-block; margin-top: 6px;">
            ทดสอบหน้าจอยืนยัน MFA (OTP 6 หลัก)
          </a>
        </div>
      </div>
    `;
  },

  // 2. หน้าหลักผู้แจ้งซ่อม (User Dashboard) (5.2) พร้อม Smooth Amenities Ribbon & Filter
  renderUserHomeView() {
    const tickets = mockDataManager.getTickets();
    const currentUser = mockDataManager.getCurrentUser();
    const activeFilter = App.state.activeFilter || 'all';

    // รายการงานของผู้ใช้นี้
    let myTickets = tickets.filter(t => t.clientName.includes('สมชาย') || tickets.indexOf(t) < 4);

    // กรองตาม Filter Pill
    if (activeFilter === 'urgent') {
      myTickets = myTickets.filter(t => t.priority === 'ด่วนมาก');
    } else if (activeFilter === 'quote') {
      myTickets = myTickets.filter(t => t.status === 'รออนุมัติราคา' || (t.quotation && t.quotation.status === 'pending'));
    } else if (activeFilter === 'repairing') {
      myTickets = myTickets.filter(t => t.status === 'กำลังตรวจเช็ก' || t.status === 'กำลังซ่อม' || t.status === 'รออะไหล่');
    } else if (activeFilter === 'completed') {
      myTickets = myTickets.filter(t => ['ซ่อมเสร็จสิ้น', 'พร้อมส่งมอบ', 'ปิดงาน'].includes(t.status));
    }

    return `
      <div>
        <!-- Welcome Card (Deep Tech Royal Blue Frosted Glass + Kinetic Lines) -->
        <div class="card" style="background: linear-gradient(135deg, rgba(30, 64, 175, 0.82) 0%, rgba(30, 58, 138, 0.88) 100%); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); color: white; border: 1.5px solid rgba(255, 255, 255, 0.4); box-shadow: 0 16px 40px rgba(37, 99, 235, 0.38), inset 0 1.5px 1.5px rgba(255, 255, 255, 0.7);">
          <div style="display: flex; justify-content: space-between; align-items: center; position: relative; z-index: 2;">
            <div>
              <div style="font-size: 12px; opacity: 0.9; letter-spacing: 0.3px;">ยินดีต้อนรับสู่ระบบติดตามงานซ่อม</div>
              <h2 style="font-size: 19px; font-weight: 800; margin-top: 2px;">สวัสดี, คุณ${currentUser.name}</h2>
              <div style="font-size: 11.5px; opacity: 0.92; margin-top: 4px;">แผนกบัญชีและการเงิน | อาคาร A ชั้น 4</div>
            </div>
            <div style="font-size: 44px; filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.25));">${currentUser.avatar}</div>
          </div>
        </div>

        <!-- Smooth Amenities Ribbon (สิ่งอำนวยความสะดวกด่วน 4 เมนู) -->
        <div class="amenities-ribbon">
          <div class="amenity-ribbon-btn" onclick="App.navigateTo('create-ticket')">
            <span class="amenity-ribbon-icon">🚀</span>
            <span class="amenity-ribbon-label">แจ้งซ่อมใหม่</span>
          </div>
          <div class="amenity-ribbon-btn" onclick="App.openAmenitiesModal('tracker')">
            <span class="amenity-ribbon-icon">🔍</span>
            <span class="amenity-ribbon-label">ค้นหาด่วน</span>
          </div>
          <div class="amenity-ribbon-btn" onclick="App.openAmenitiesModal('sos')">
            <span class="amenity-ribbon-icon" style="color: var(--danger-color);">⚡</span>
            <span class="amenity-ribbon-label">สายด่วน WFH</span>
          </div>
          <div class="amenity-ribbon-btn" onclick="App.openAmenitiesModal('pass')">
            <span class="amenity-ribbon-icon">🪪</span>
            <span class="amenity-ribbon-label">บัตรดิจิทัล</span>
          </div>
        </div>

        <!-- Simulation Notice -->
        <div class="simulation-notice">
          <div>
            <strong>โหมดจำลอง Frontend (ไม่มี Database เชื่อมต่อ)</strong>
            แตะที่การ์ดงานซ่อมเพื่อติดตามความคืบหน้า 5 ขั้นตอน หรืออนุมัติใบเสนอราคาอะไหล่
          </div>
        </div>

        <!-- Filter Pills Bar (Smooth Filter Switching) -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <h3 style="font-size: 15px; font-weight: 700; color: var(--text-main);">
            งานซ่อมของฉัน (${myTickets.length})
          </h3>
          <button class="btn btn-outline btn-sm" onclick="App.navigateTo('history-search')" style="padding: 4px 10px; font-size: 12px;">
            🔍 ค้นหาประวัติ
          </button>
        </div>

        <div class="filter-pills-bar">
          <button class="filter-pill ${activeFilter === 'all' ? 'active' : ''}" onclick="App.filterUserTickets('all')">
            ทั้งหมด
          </button>
          <button class="filter-pill ${activeFilter === 'urgent' ? 'active' : ''}" onclick="App.filterUserTickets('urgent')">
            <span style="color: var(--danger-color);">🔴</span> ด่วนมาก
          </button>
          <button class="filter-pill ${activeFilter === 'quote' ? 'active' : ''}" onclick="App.filterUserTickets('quote')">
            <span style="color: var(--yellow-color);">🟡</span> รออนุมัติราคา
          </button>
          <button class="filter-pill ${activeFilter === 'repairing' ? 'active' : ''}" onclick="App.filterUserTickets('repairing')">
            <span style="color: var(--primary-color);">🔵</span> กำลังตรวจ/ซ่อม
          </button>
          <button class="filter-pill ${activeFilter === 'completed' ? 'active' : ''}" onclick="App.filterUserTickets('completed')">
            <span style="color: #10B981;">🟢</span> เสร็จสิ้น
          </button>
        </div>

        <!-- Ticket Cards Container with Subtle Glassmorphism -->
        <div class="ticket-list-container">
          ${myTickets.length > 0 ? myTickets.map(ticket => this.renderTicketCard(ticket, 'client')).join('') : `
            <div class="card" style="text-align: center; padding: 30px; color: var(--text-muted);">
              <div style="font-size: 36px; margin-bottom: 6px;">📂</div>
              <div>ไม่พบงานซ่อมในหมวดหมู่นี้</div>
            </div>
          `}
        </div>
      </div>
    `;
  },

  // เรนเดอร์การ์ดรายการงานซ่อม (Ticket Card Component with Kinetic Leading Line)
  renderTicketCard(ticket, currentRole = 'client') {
    let priorityClass = '';
    if (ticket.priority === 'ด่วนมาก') priorityClass = 'priority-high';
    else if (ticket.priority === 'ด่วน' || ticket.status === 'รออนุมัติราคา') priorityClass = 'priority-medium';

    return `
      <div class="card ticket-card ${priorityClass}" onclick="App.viewTicketDetail('${ticket.id}')">
        <div class="ticket-card-header">
          <span class="ticket-id">${ticket.id}</span>
          ${this.renderStatusBadge(ticket.status)}
        </div>
        
        <div class="ticket-device">${ticket.deviceType}: ${ticket.brandModel}</div>
        <div class="ticket-issue"><strong>อาการ:</strong> ${ticket.issue}</div>

        <div class="ticket-meta-row">
          <span>ผู้แจ้ง: ${ticket.clientName}</span>
          <span>${this.renderPriorityBadge(ticket.priority)}</span>
        </div>

        ${ticket.quotation && ticket.quotation.status === 'pending' ? `
          <div style="margin-top: 10px; padding: 8px 12px; background: rgba(254, 243, 199, 0.7); backdrop-filter: blur(12px); border: 1.5px solid rgba(245, 158, 11, 0.5); border-radius: var(--radius-sm); font-size: 12.5px; color: #92400E; font-weight: 700; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 4px 12px rgba(245, 158, 11, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.9);">
            <span>💰 เสนอราคาอะไหล่: ${ticket.quotation.total.toLocaleString()} บาท</span>
            <span style="text-decoration: underline; color: #B45309;">อนุมัติทันที →</span>
          </div>
        ` : ''}
      </div>
    `;
  },

  // 3. หน้าแจ้งซ่อม 3 ขั้นตอน (Create Repair Ticket Wizard) (5.3)
  renderCreateTicketView(currentStep = 1, formData = {}, validationErrors = {}) {
    return `
      <div>
        <!-- Wizard Progress Bar Header with Kinetic Flow Line -->
        <div class="wizard-header">
          <div class="wizard-steps">
            <div class="wizard-step-node ${currentStep >= 1 ? 'completed' : ''} ${currentStep === 1 ? 'active' : ''}">1</div>
            <div class="wizard-step-node ${currentStep >= 2 ? 'completed' : ''} ${currentStep === 2 ? 'active' : ''}">2</div>
            <div class="wizard-step-node ${currentStep >= 3 ? 'completed' : ''} ${currentStep === 3 ? 'active' : ''}">3</div>
          </div>
          <div class="wizard-step-title">
            ${currentStep === 1 ? 'ขั้นตอนที่ 1 จาก 3: ข้อมูลผู้แจ้งและอุปกรณ์' : ''}
            ${currentStep === 2 ? 'ขั้นตอนที่ 2 จาก 3: รายละเอียดอาการเสียและไฟล์แนบ' : ''}
            ${currentStep === 3 ? 'ขั้นตอนที่ 3 จาก 3: ตรวจสอบข้อมูลก่อนส่งเรื่อง' : ''}
          </div>
        </div>

        <div class="simulation-notice">
          <div>
            <strong>การตรวจสอบข้อมูล (Validation)</strong>
            ฟอร์มนี้ตรวจสอบความครบถ้วนของข้อมูล และจำกัดไฟล์แนบไม่เกิน 10 MB ตาม NFR-02 และ User Stories
          </div>
        </div>

        <div class="card">
          <!-- Step 1: User & Device Info -->
          ${currentStep === 1 ? `
            <form id="step1-form" onsubmit="App.handleWizardStep1(event)">
              <div class="form-group">
                <label class="form-label">ชื่อผู้แจ้งซ่อม <span class="req">*</span></label>
                <input type="text" id="intake-name" class="form-control ${validationErrors.clientName ? 'input-error' : ''}" 
                  value="${formData.clientName || 'สมชาย สายชล'}" placeholder="ชื่อและนามสกุล" />
                ${validationErrors.clientName ? `<div class="error-message">⚠️ ${validationErrors.clientName}</div>` : ''}
              </div>

              <div class="form-group">
                <label class="form-label">เบอร์โทรศัพท์ที่ติดต่อได้ <span class="req">*</span></label>
                <input type="tel" id="intake-phone" class="form-control ${validationErrors.phone ? 'input-error' : ''}" 
                  value="${formData.phone || '081-234-5678'}" placeholder="เช่น 081-234-5678" />
                ${validationErrors.phone ? `<div class="error-message">⚠️ ${validationErrors.phone}</div>` : ''}
              </div>

              <div class="form-group">
                <label class="form-label">อีเมลสำหรับรับการแจ้งเตือน</label>
                <input type="email" id="intake-email" class="form-control ${validationErrors.email ? 'input-error' : ''}" 
                  value="${formData.email || 'somchai.s@company.co.th'}" placeholder="user@company.co.th" />
                ${validationErrors.email ? `<div class="error-message">⚠️ ${validationErrors.email}</div>` : ''}
              </div>

              <div class="form-group">
                <label class="form-label">ประเภทอุปกรณ์ <span class="req">*</span></label>
                <select id="intake-device-type" class="form-select ${validationErrors.deviceType ? 'input-error' : ''}">
                  <option value="">-- เลือกประเภทอุปกรณ์ --</option>
                  <option value="Notebook" ${formData.deviceType === 'Notebook' ? 'selected' : ''}>Notebook / Laptop พกพา</option>
                  <option value="PC Desktop" ${formData.deviceType === 'PC Desktop' ? 'selected' : ''}>PC Desktop คอมพิวเตอร์ตั้งโต๊ะ</option>
                  <option value="All-in-One PC" ${formData.deviceType === 'All-in-One PC' ? 'selected' : ''}>All-in-One PC</option>
                  <option value="MacBook / Mac" ${formData.deviceType === 'MacBook / Mac' ? 'selected' : ''}>Apple MacBook / iMac</option>
                  <option value="อุปกรณ์ต่อพ่วง" ${formData.deviceType === 'อุปกรณ์ต่อพ่วง' ? 'selected' : ''}>อุปกรณ์ต่อพ่วง / จอภาพ / ปริ้นเตอร์</option>
                </select>
                ${validationErrors.deviceType ? `<div class="error-message">⚠️ ${validationErrors.deviceType}</div>` : ''}
              </div>

              <div class="form-group">
                <label class="form-label">ยี่ห้อ / รุ่นของอุปกรณ์</label>
                <input type="text" id="intake-model" class="form-control" 
                  value="${formData.brandModel || 'Dell Latitude 5420'}" placeholder="เช่น Dell Latitude 5420 หรือ Lenovo ThinkPad" />
              </div>

              <div class="form-group">
                <label class="form-label">Serial Number / Service Tag <span class="req">*</span></label>
                <input type="text" id="intake-serial" class="form-control ${validationErrors.serialNumber ? 'input-error' : ''}" 
                  value="${formData.serialNumber || 'SN-DELL-98231'}" placeholder="ดูที่สติกเกอร์ใต้เครื่องหรือหลังเคส" />
                ${validationErrors.serialNumber ? `<div class="error-message">⚠️ ${validationErrors.serialNumber}</div>` : ''}
                <div class="form-hint">ระบุ Serial Number เพื่อตรวจสอบประวัติการซ่อมเดิมของเครื่องนี้ (FR-04)</div>
              </div>

              <div class="form-group">
                <label class="form-label">สถานที่ตั้งอุปกรณ์ / แผนก <span class="req">*</span></label>
                <input type="text" id="intake-location" class="form-control ${validationErrors.location ? 'input-error' : ''}" 
                  value="${formData.location || 'อาคาร A ชั้น 4 แผนกบัญชี'}" placeholder="เช่น อาคาร B ชั้น 3 โต๊ะ IT-05" />
                ${validationErrors.location ? `<div class="error-message">⚠️ ${validationErrors.location}</div>` : ''}
              </div>

              <div style="margin-top: 20px;">
                <button type="submit" class="btn btn-primary btn-block">
                  ขั้นตอนถัดไป: ระบุอาการเสีย ➡️
                </button>
              </div>
            </form>
          ` : ''}

          <!-- Step 2: Issue Description & File Attachments -->
          ${currentStep === 2 ? `
            <form id="step2-form" onsubmit="App.handleWizardStep2(event)">
              <div class="form-group">
                <label class="form-label">รายละเอียดอาการเสีย <span class="req">*</span></label>
                <textarea id="intake-issue" class="form-textarea ${validationErrors.issue ? 'input-error' : ''}" 
                  placeholder="อธิบายอาการเสียที่พบ เช่น เปิดไม่ติด มีเสียงดัง จอดับ หรือโปรแกรมค้าง">${formData.issue || ''}</textarea>
                ${validationErrors.issue ? `<div class="error-message">⚠️ ${validationErrors.issue}</div>` : ''}
              </div>

              <div class="form-group">
                <label class="form-label">ระดับความสำคัญของงาน <span class="req">*</span></label>
                <div class="priority-selector">
                  <label class="priority-option">
                    <input type="radio" name="intake-priority" value="ปกติ" ${formData.priority === 'ปกติ' || !formData.priority ? 'checked' : ''} />
                    <div class="priority-card">
                      <span>⏱️ ปกติ</span>
                      <small style="font-weight: 400; font-size: 10px; color: var(--text-muted);">SLA 24 ชม.</small>
                    </div>
                  </label>
                  <label class="priority-option">
                    <input type="radio" name="intake-priority" value="ด่วน" ${formData.priority === 'ด่วน' ? 'checked' : ''} />
                    <div class="priority-card">
                      <span>⚡ ด่วน</span>
                      <small style="font-weight: 400; font-size: 10px; color: var(--text-muted);">SLA 8 ชม.</small>
                    </div>
                  </label>
                  <label class="priority-option urgent-high">
                    <input type="radio" name="intake-priority" value="ด่วนมาก" ${formData.priority === 'ด่วนมาก' ? 'checked' : ''} />
                    <div class="priority-card">
                      <span>🔥 ด่วนมาก</span>
                      <small style="font-weight: 400; font-size: 10px; color: var(--text-muted);">SLA 4 ชม.</small>
                    </div>
                  </label>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">แนบรูปภาพหรือวิดีโออาการเสีย (ไม่เกิน 10 MB)</label>
                <div class="file-upload-box" onclick="document.getElementById('intake-file').click()">
                  <div class="file-upload-icon">📷</div>
                  <div style="font-weight: 600; font-size: 13px;">แตะเพื่อถ่ายภาพหรือเลือกไฟล์</div>
                  <div class="form-hint">รองรับไฟล์ JPG, PNG, WEBP, MP4 (สูงสุด 10 MB)</div>
                  <input type="file" id="intake-file" style="display: none;" accept="image/*,video/mp4" onchange="App.handleFileSelected(this)" />
                </div>

                ${formData.fileName ? `
                  <div class="file-preview-pill">
                    <span>📎 ${formData.fileName} (${(formData.fileSize / 1024).toFixed(0)} KB)</span>
                    <button type="button" onclick="App.removeFile()" style="background: none; border: none; color: var(--danger-color); cursor: pointer; font-weight: bold;">✕</button>
                  </div>
                ` : ''}
              </div>

              <div class="btn-group" style="margin-top: 20px;">
                <button type="button" class="btn btn-secondary" onclick="App.setWizardStep(1)">
                  ⬅️ ย้อนกลับ
                </button>
                <button type="submit" class="btn btn-primary">
                  ขั้นตอนถัดไป: สรุปข้อมูล ➡️
                </button>
              </div>
            </form>
          ` : ''}

          <!-- Step 3: Review & Summary -->
          ${currentStep === 3 ? `
            <div>
              <h4 style="font-size: 15px; font-weight: 700; margin-bottom: 12px; color: var(--primary-dark);">
                สรุปข้อมูลการแจ้งซ่อมคอมพิวเตอร์
              </h4>

              <div style="background: rgba(255, 255, 255, 0.65); backdrop-filter: blur(16px); padding: 14px; border-radius: var(--radius-md); font-size: 13px; line-height: 1.6; border: 1.5px solid rgba(255, 255, 255, 0.85); box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.95);">
                <div><strong>ผู้แจ้ง:</strong> ${formData.clientName} (${formData.phone})</div>
                <div><strong>อีเมล:</strong> ${formData.email || '-'}</div>
                <div><strong>ประเภทอุปกรณ์:</strong> ${formData.deviceType}</div>
                <div><strong>รุ่น:</strong> ${formData.brandModel || '-'}</div>
                <div><strong>Serial Number:</strong> <code>${formData.serialNumber}</code></div>
                <div><strong>สถานที่:</strong> ${formData.location}</div>
                <div style="margin-top: 6px; padding-top: 6px; border-top: 1px dashed rgba(203, 213, 225, 0.8);">
                  <strong>อาการเสีย:</strong>
                  <div style="color: var(--text-secondary); margin-top: 2px;">${formData.issue}</div>
                </div>
                <div style="margin-top: 6px;"><strong>ระดับความสำคัญ:</strong> ${this.renderPriorityBadge(formData.priority)}</div>
                ${formData.fileName ? `<div><strong>ไฟล์แนบ:</strong> 📎 ${formData.fileName}</div>` : ''}
              </div>

              <form id="step3-php-form" action="process_ticket.php" method="POST">
                <input type="hidden" name="clientName" value="${this.escapeAttr(formData.clientName)}" />
                <input type="hidden" name="phone" value="${this.escapeAttr(formData.phone)}" />
                <input type="hidden" name="email" value="${this.escapeAttr(formData.email)}" />
                <input type="hidden" name="deviceType" value="${this.escapeAttr(formData.deviceType)}" />
                <input type="hidden" name="brandModel" value="${this.escapeAttr(formData.brandModel)}" />
                <input type="hidden" name="serialNumber" value="${this.escapeAttr(formData.serialNumber)}" />
                <input type="hidden" name="location" value="${this.escapeAttr(formData.location)}" />
                <input type="hidden" name="issue" value="${this.escapeAttr(formData.issue)}" />
                <input type="hidden" name="priority" value="${this.escapeAttr(formData.priority)}" />
                <input type="hidden" name="fileName" value="${this.escapeAttr(formData.fileName)}" />
                <input type="hidden" name="fileSize" value="${this.escapeAttr(formData.fileSize || 0)}" />

                <div class="btn-group" style="margin-top: 20px;">
                  <button type="button" class="btn btn-secondary" onclick="App.setWizardStep(2)">
                    ⬅️ แก้ไขข้อมูล
                  </button>
                  <button type="submit" class="btn btn-primary">
                    🚀 ยืนยันการแจ้งซ่อม
                  </button>
                </div>
              </form>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  },

  // 4. หน้ายืนยันการแจ้งซ่อม พร้อม QR Code จำลอง (5.4)
  renderTicketConfirmedView(ticket) {
    if (!ticket) return `<div class="card">ไม่พบข้อมูล Ticket</div>`;

    return `
      <div style="text-align: center;">
        <div class="card" style="padding: 28px 20px;">
          <div style="font-size: 52px; margin-bottom: 8px;">🎉</div>
          <h2 style="font-size: 20px; font-weight: 800; color: var(--primary-dark); margin-bottom: 4px;">
            สร้าง Ticket แจ้งซ่อมสำเร็จ!
          </h2>
          <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 16px;">
            ระบบได้บันทึกข้อมูลเข้าสู่คิวงานเรียบร้อยแล้ว
          </p>

          <div style="background: rgba(239, 246, 255, 0.65); backdrop-filter: blur(16px); border: 1.5px solid rgba(147, 197, 253, 0.7); padding: 12px; border-radius: var(--radius-md); margin-bottom: 16px; box-shadow: 0 4px 15px rgba(37, 99, 235, 0.12), inset 0 1px 1px rgba(255, 255, 255, 0.9);">
            <div style="font-size: 12px; color: var(--text-secondary);">หมายเลข Ticket ID สำหรับติดตามงาน:</div>
            <div style="font-size: 22px; font-weight: 900; font-family: monospace; color: var(--primary-color); margin-top: 2px;">
              ${ticket.id}
            </div>
          </div>

          <!-- QR Code Simulator Component (FR-01) -->
          <div style="margin-bottom: 16px;">
            <div class="qr-code-box">
              <div class="mock-qr-pattern"></div>
            </div>
            <div style="font-size: 11.5px; color: var(--text-muted);">
              สแกน QR Code นี้เพื่อติดตามสถานะงาน หรือแสดงต่อเจ้าหน้าที่
            </div>
          </div>

          <div class="btn-group">
            <button class="btn btn-secondary" onclick="App.navigateTo('user-home')">
              🏠 กลับหน้าหลัก
            </button>
            <button class="btn btn-primary" onclick="App.viewTicketDetail('${ticket.id}')">
              📋 ดูสถานะงานซ่อม
            </button>
          </div>
        </div>
      </div>
    `;
  },

  // 5. หน้ารายละเอียดและติดตามสถานะงานซ่อม (Progress Bar 5 ขั้นตอน) (5.5)
  renderTicketDetailView(ticket) {
    if (!ticket) return `<div class="card">ไม่พบข้อมูลงานซ่อม</div>`;

    // ลำดับขั้นตอน Progress Bar ตาม Wireframe 5.5
    const steps = [
      { name: 'รับเรื่องแล้ว', desc: 'ข้อมูลถูกส่งเข้าคิวงาน' },
      { name: 'กำลังตรวจเช็ก', desc: 'ช่างเทคนิคกำลังวินิจฉัย' },
      { name: 'รออะไหล่ / เสนอราคา', desc: 'อยู่ระหว่างจัดหาอะไหล่หรือรออนุมัติ' },
      { name: 'กำลังซ่อม', desc: 'ดำเนินการซ่อมและเปลี่ยนอุปกรณ์' },
      { name: 'ซ่อมเสร็จสิ้น / พร้อมส่งมอบ', desc: 'ผ่านการทดสอบ พร้อมส่งมอบ' }
    ];

    let currentIndex = 0;
    if (ticket.status === 'กำลังตรวจเช็ก') currentIndex = 1;
    else if (ticket.status === 'รออนุมัติราคา' || ticket.status === 'รออะไหล่') currentIndex = 2;
    else if (ticket.status === 'กำลังซ่อม') currentIndex = 3;
    else if (['ซ่อมเสร็จสิ้น', 'พร้อมส่งมอบ', 'ปิดงาน'].includes(ticket.status)) currentIndex = 4;

    return `
      <div>
        <!-- Top Summary Card with Subtle Glass -->
        <div class="card">
          <div class="card-header">
            <div>
              <span class="ticket-id">${ticket.id}</span>
              <div style="font-size: 16px; font-weight: 700; margin-top: 4px;">${ticket.deviceType}: ${ticket.brandModel}</div>
            </div>
            ${this.renderStatusBadge(ticket.status)}
          </div>

          <div style="font-size: 12.5px; color: var(--text-secondary); line-height: 1.6;">
            <div><strong>Serial Number:</strong> <code>${ticket.serialNumber}</code></div>
            <div><strong>สถานที่ตั้ง:</strong> ${ticket.location}</div>
            <div><strong>ผู้แจ้ง:</strong> ${ticket.clientName} (${ticket.phone})</div>
            <div><strong>วันที่แจ้ง:</strong> ${ticket.createdAt}</div>
            <div><strong>ระดับความสำคัญ:</strong> ${this.renderPriorityBadge(ticket.priority)}</div>
          </div>
        </div>

        <!-- Quick Action Amenities Row for This Ticket -->
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 14px;">
          <button class="btn btn-secondary btn-sm" onclick="App.openChat('${ticket.id}')" style="flex-direction: column; padding: 8px 4px; font-size: 11px;">
            <span style="font-size: 16px;">💬</span> แชตสด
          </button>
          <button class="btn btn-secondary btn-sm" onclick="App.openVideoCallModal('${ticket.id}')" style="flex-direction: column; padding: 8px 4px; font-size: 11px;">
            <span style="font-size: 16px;">📹</span> วิดีโอคอล
          </button>
          <button class="btn btn-secondary btn-sm" onclick="App.openAmenitiesModal('pass')" style="flex-direction: column; padding: 8px 4px; font-size: 11px;">
            <span style="font-size: 16px;">🪪</span> บัตรดิจิทัล
          </button>
          <button class="btn btn-secondary btn-sm" onclick="App.viewQuotation('${ticket.id}')" style="flex-direction: column; padding: 8px 4px; font-size: 11px;">
            <span style="font-size: 16px;">💰</span> ใบราคา
          </button>
        </div>

        <!-- 5-Step Timeline Tracking with Kinetic Stream Connector -->
        <div class="card">
          <h3 style="font-size: 15px; font-weight: 700; margin-bottom: 12px; color: var(--primary-dark);">
            ความคืบหน้าการซ่อม (FR-02)
          </h3>

          <div class="status-timeline">
            ${steps.map((st, idx) => {
              const isDone = idx < currentIndex;
              const isActive = idx === currentIndex;
              const stateClass = isDone ? 'done' : (isActive ? 'active' : '');
              return `
                <div class="timeline-step ${stateClass}">
                  <div class="timeline-indicator">${isDone ? '✓' : idx + 1}</div>
                  <div class="timeline-content">
                    <h4>${st.name}</h4>
                    <p>${st.desc}</p>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div style="margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(226, 232, 240, 0.85); font-size: 13px;">
            <div><strong>ช่างผู้รับผิดชอบ:</strong> ${ticket.technicianName}</div>
            <div><strong>ผลตรวจเช็กล่าสุด:</strong> ${ticket.inspectionResult || 'กำลังดำเนินการ'}</div>
            ${ticket.technicianNote ? `<div><strong>บันทึกช่าง:</strong> ${ticket.technicianNote}</div>` : ''}
          </div>
        </div>

        <!-- Action Buttons according to Flow -->
        <div class="card" style="display: flex; flex-direction: column; gap: 8px;">
          ${ticket.quotation && ticket.quotation.status === 'pending' ? `
            <button class="btn btn-primary btn-block" onclick="App.viewQuotation('${ticket.id}')">
              💰 ดูรายละเอียดราคาและอนุมัติการซ่อม (${ticket.quotation.total.toLocaleString()} บาท)
            </button>
          ` : ''}

          ${['ซ่อมเสร็จสิ้น', 'พร้อมส่งมอบ', 'ปิดงาน'].includes(ticket.status) && !ticket.feedback ? `
            <button class="btn btn-success btn-block" onclick="App.openFeedback('${ticket.id}')">
              ⭐ ให้คะแนนประเมินความพึงพอใจ
            </button>
          ` : ''}

          <button class="btn btn-secondary btn-block" onclick="App.navigateTo('user-home')">
            ⬅️ กลับหน้ารายการ
          </button>
        </div>
      </div>
    `;
  },

  // 6. หน้าเสนอราคาและอนุมัติการซ่อม (Quotation Approval) (5.6)
  renderQuotationView(ticket) {
    if (!ticket || !ticket.quotation) return `<div class="card">ไม่มีข้อมูลใบเสนอราคา</div>`;
    const q = ticket.quotation;

    return `
      <div>
        <div class="card">
          <div class="card-header">
            <div>
              <span class="ticket-id">${ticket.id}</span>
              <h2 style="font-size: 18px; font-weight: 800; color: var(--primary-dark); margin-top: 4px;">
                ใบเสนอราคาและอนุมัติการซ่อม
              </h2>
            </div>
            ${this.renderStatusBadge(ticket.status)}
          </div>

          <div style="font-size: 12.5px; color: var(--text-secondary); margin-bottom: 14px;">
            <div><strong>อุปกรณ์:</strong> ${ticket.deviceType} - ${ticket.brandModel}</div>
            <div><strong>ช่างประเมิน:</strong> ${ticket.technicianName}</div>
            <div><strong>สาเหตุที่พบ:</strong> ${ticket.inspectionResult || '-'}</div>
          </div>

          <div class="simulation-notice">
            <div>
              <strong>การพิจารณาอนุมัติ (Quotation Decision)</strong>
              ท่านสามารถตรวจสอบรายการอะไหล่ ค่าแรง และกดอนุมัติหรือปฏิเสธการซ่อมได้ทันที
            </div>
          </div>

          <!-- Quotation Breakdown Table with Frosted Glass -->
          <table class="quotation-table">
            <thead>
              <tr>
                <th>รายการอะไหล่ / บริการ</th>
                <th style="text-align: right;">ราคา (บาท)</th>
              </tr>
            </thead>
            <tbody>
              ${q.parts.map(p => `
                <tr>
                  <td>${p.name}</td>
                  <td style="text-align: right; font-weight: 600;">${p.cost.toLocaleString()}</td>
                </tr>
              `).join('')}
              <tr>
                <td>ค่าแรงช่างเทคนิค (Labor Fee)</td>
                <td style="text-align: right; font-weight: 600;">${q.laborFee.toLocaleString()}</td>
              </tr>
              <tr class="quotation-total-row">
                <td>รวมราคาทั้งสิ้น (สุทธิ)</td>
                <td style="text-align: right; color: var(--primary-dark);">${q.total.toLocaleString()} บาท</td>
              </tr>
            </tbody>
          </table>

          <div style="font-size: 12px; color: var(--text-muted); margin: 12px 0;">
            📝 <strong>เงื่อนไขการรับประกัน:</strong> ${q.notes}
          </div>

          <!-- Action Buttons -->
          ${q.status === 'pending' ? `
            <div class="btn-group" style="margin-top: 18px;">
              <button class="btn btn-danger" onclick="App.handleQuotationDecision('${ticket.id}', 'reject')">
                ✕ ปฏิเสธราคา
              </button>
              <button class="btn btn-primary" onclick="App.handleQuotationDecision('${ticket.id}', 'approve')">
                ✓ อนุมัติการซ่อม
              </button>
            </div>
          ` : `
            <div style="margin-top: 16px; padding: 12px; border-radius: var(--radius-md); text-align: center; font-weight: 700; ${q.status === 'approved' ? 'background: rgba(209, 250, 229, 0.9); color: #065F46;' : 'background: rgba(254, 226, 226, 0.9); color: #991B1B;'}">
              ${q.status === 'approved' ? '✅ อนุมัติการซ่อมแล้ว - ช่างกำลังเริ่มดำเนินงาน' : '❌ ปฏิเสธการซ่อมแล้ว'}
            </div>
          `}

          <div style="margin-top: 12px;">
            <button class="btn btn-secondary btn-block" onclick="App.viewTicketDetail('${ticket.id}')">
              ⬅️ ย้อนกลับหน้ารายละเอียด
            </button>
          </div>
        </div>
      </div>
    `;
  },

  // 7. หน้าประวัติและค้นหางานซ่อม (History & Search) (5.7)
  renderHistorySearchView(searchQuery = '') {
    const results = mockDataManager.searchTickets(searchQuery);

    return `
      <div>
        <div class="card">
          <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 12px; color: var(--primary-dark);">
            ค้นหาประวัติและสถานะงานซ่อม (FR-04)
          </h3>

          <div style="display: flex; gap: 8px; margin-bottom: 16px;">
            <input type="text" id="search-input" class="form-control" 
              placeholder="ค้นหาด้วย Ticket ID, Serial Number หรือ ชื่อผู้แจ้ง" 
              value="${searchQuery}" 
              onkeyup="if(event.key === 'Enter') App.handleSearch()" />
            <button class="btn btn-primary" onclick="App.handleSearch()" style="min-width: 80px;">
              ค้นหา
            </button>
          </div>

          <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">
            ผลการค้นหา: พบ <strong>${results.length}</strong> รายการ
          </div>
        </div>

        <div class="search-results-list">
          ${results.length === 0 ? `
            <div class="card" style="text-align: center; padding: 30px; color: var(--text-muted);">
              <div style="font-size: 40px; margin-bottom: 8px;">🔍</div>
              <div>ไม่พบประวัติงานซ่อมที่ตรงกับคำค้นหา</div>
            </div>
          ` : results.map(t => this.renderTicketCard(t)).join('')}
        </div>
      </div>
    `;
  },

  // 8. หน้า Dashboard ช่างเทคนิค (Technician Queue) (5.8)
  renderTechnicianDashboardView() {
    const tickets = mockDataManager.getTickets();
    const techJobs = tickets.filter(t => t.assignedTechId === 'TECH01' || !t.assignedTechId);
    const newJobs = techJobs.filter(t => t.status === 'รับเรื่องแล้ว' || t.status === 'กำลังตรวจเช็ก');
    const inProgressJobs = techJobs.filter(t => ['รออะไหล่', 'รออนุมัติราคา', 'กำลังซ่อม'].includes(t.status));

    return `
      <div>
        <!-- Stats Summary for Tech with Kinetic Top Accents -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-title">งานใหม่ / รอตรวจ</div>
            <div class="stat-value" style="color: var(--primary-color);">${String(newJobs.length).padStart(2, '0')}</div>
            <div class="stat-desc">ต้องเข้าดำเนินการ</div>
          </div>
          <div class="stat-card">
            <div class="stat-title">กำลังดำเนินงาน</div>
            <div class="stat-value" style="color: var(--yellow-color);">${String(inProgressJobs.length).padStart(2, '0')}</div>
            <div class="stat-desc">รออะไหล่/กำลังซ่อม</div>
          </div>
        </div>

        <div class="simulation-notice">
          <div>
            <strong>ช่างเทคนิคปฏิบัติงานแบบ WFH / Remote (FR-07)</strong>
            แตะที่รายการงานเพื่อบันทึกผลตรวจเช็ก เสนอราคา หรือเปิดโหมดหน้าจอคู่ (Dual-Screen)
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <h3 style="font-size: 15px; font-weight: 700; color: var(--text-main);">คิวงานของฉัน (${techJobs.length})</h3>
          <button class="btn btn-outline btn-sm" onclick="App.toggleDualScreen()">📱 สลับหน้าจอคู่</button>
        </div>

        <div class="tech-job-list">
          ${techJobs.map(ticket => `
            <div class="card ticket-card" onclick="App.openTechnicianDetail('${ticket.id}')">
              <div class="ticket-card-header">
                <span class="ticket-id">${ticket.id}</span>
                ${this.renderStatusBadge(ticket.status)}
              </div>
              <div class="ticket-device">${ticket.deviceType}: ${ticket.brandModel}</div>
              <div class="ticket-issue"><strong>อาการ:</strong> ${ticket.issue}</div>
              <div class="ticket-meta-row">
                <span>สถานที่: ${ticket.location}</span>
                <span>${this.renderPriorityBadge(ticket.priority)}</span>
              </div>
              <div style="margin-top: 10px;">
                <button class="btn btn-primary btn-sm btn-block" onclick="event.stopPropagation(); App.openTechnicianDetail('${ticket.id}')">
                  🔧 เปิดบันทึกงาน / อัปเดตสถานะ
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  // 9. หน้ารายละเอียดงานและอัปเดตการซ่อมของช่าง (Technician Work Detail) (5.9)
  renderTechnicianDetailView(ticket) {
    if (!ticket) return `<div class="card">ไม่พบข้อมูลงาน</div>`;

    return `
      <div>
        <div class="card">
          <div class="card-header">
            <div>
              <span class="ticket-id">${ticket.id}</span>
              <h2 style="font-size: 16px; font-weight: 700; margin-top: 4px;">รายละเอียดงานซ่อม</h2>
            </div>
            ${this.renderStatusBadge(ticket.status)}
          </div>

          <div style="background: rgba(248, 250, 252, 0.9); padding: 12px; border-radius: var(--radius-md); font-size: 13px; margin-bottom: 14px; border: 1px solid rgba(226, 232, 240, 0.8);">
            <div><strong>ผู้แจ้ง:</strong> ${ticket.clientName} | โทร: <a href="tel:${ticket.phone}">${ticket.phone}</a></div>
            <div><strong>สถานที่ตั้ง:</strong> ${ticket.location}</div>
            <div><strong>รุ่น:</strong> ${ticket.brandModel}</div>
            <div><strong>Serial Number:</strong> <code>${ticket.serialNumber}</code></div>
            <div><strong>อาการเสียที่แจ้ง:</strong> ${ticket.issue}</div>
          </div>

          <form id="tech-update-form" onsubmit="App.handleTechnicianUpdate(event, '${ticket.id}')">
            <div class="form-group">
              <label class="form-label">ผลการตรวจเช็กและวินิจฉัย <span class="req">*</span></label>
              <textarea id="tech-inspection" class="form-textarea" placeholder="ระบุสาเหตุปัญหา เช่น ภาคจ่ายไฟช็อต หรือพบ Bad sector">${ticket.inspectionResult || ''}</textarea>
            </div>

            <div class="form-group">
              <label class="form-label">บันทึกช่าง (Technician Note)</label>
              <textarea id="tech-note" class="form-textarea" placeholder="บันทึกข้อความสำหรับส่งต่อหรือสรุปผล">${ticket.technicianNote || ''}</textarea>
            </div>

            <div class="form-group">
              <label class="form-label">เปลี่ยนสถานะงานซ่อม <span class="req">*</span></label>
              <select id="tech-status-select" class="form-select">
                <option value="กำลังตรวจเช็ก" ${ticket.status === 'กำลังตรวจเช็ก' ? 'selected' : ''}>🔍 กำลังตรวจเช็ก</option>
                <option value="รออนุมัติราคา" ${ticket.status === 'รออนุมัติราคา' ? 'selected' : ''}>💰 รออนุมัติราคา</option>
                <option value="รออะไหล่" ${ticket.status === 'รออะไหล่' ? 'selected' : ''}>📦 รออะไหล่</option>
                <option value="กำลังซ่อม" ${ticket.status === 'กำลังซ่อม' ? 'selected' : ''}>⚙️ กำลังซ่อม</option>
                <option value="ซ่อมเสร็จสิ้น" ${ticket.status === 'ซ่อมเสร็จสิ้น' ? 'selected' : ''}>✅ ซ่อมเสร็จสิ้น</option>
                <option value="พร้อมส่งมอบ" ${ticket.status === 'พร้อมส่งมอบ' ? 'selected' : ''}>🚚 พร้อมส่งมอบ</option>
                <option value="ปิดงาน" ${ticket.status === 'ปิดงาน' ? 'selected' : ''}>🏁 ปิดงาน</option>
              </select>
            </div>

            <div class="btn-group" style="margin-top: 18px;">
              <button type="button" class="btn btn-secondary" onclick="App.navigateTo('technician-dashboard')">
                ย้อนกลับ
              </button>
              <button type="submit" class="btn btn-primary">
                💾 บันทึกผลงาน
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  // 10. หน้า Dashboard ผู้จัดการฝ่ายไอที (Manager Overview) (5.10)
  renderManagerDashboardView() {
    const analytics = mockDataManager.getAnalytics();
    const tickets = mockDataManager.getTickets();
    const pendingTickets = tickets.filter(t => t.status !== 'ปิดงาน');

    return `
      <div>
        <!-- Summary Stat Cards -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-title">งานคงค้างทั้งหมด</div>
            <div class="stat-value" style="color: var(--primary-color);">${analytics.summary.pendingTickets}</div>
            <div class="stat-desc">อยู่ในกระบวนการซ่อม</div>
          </div>
          <div class="stat-card">
            <div class="stat-title">ปิดงานสำเร็จแล้ว</div>
            <div class="stat-value" style="color: #10B981;">${analytics.summary.closedTickets}</div>
            <div class="stat-desc">งานสมบูรณ์</div>
          </div>
          <div class="stat-card">
            <div class="stat-title">เวลาเฉลี่ยซ่อม (MTTR)</div>
            <div class="stat-value" style="color: var(--yellow-color);">${analytics.summary.mttrHours} ชม.</div>
            <div class="stat-desc">ตามเป้าหมาย SLA</div>
          </div>
          <div class="stat-card">
            <div class="stat-title">เกินกำหนด SLA</div>
            <div class="stat-value" style="color: var(--danger-color);">${analytics.summary.slaViolated}</div>
            <div class="stat-desc">🚩 ต้องเร่งรัดด่วน</div>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <h3 style="font-size: 15px; font-weight: 700; color: var(--text-main);">งานที่ต้องดำเนินการ / มอบหมาย</h3>
          <button class="btn btn-outline btn-sm" onclick="App.navigateTo('analytics-report')">📊 สถิติ & กราฟ</button>
        </div>

        <!-- Manager Ticket Queue -->
        <div class="manager-ticket-list">
          ${pendingTickets.map(t => `
            <div class="card" style="padding: 14px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <span class="ticket-id">${t.id}</span>
                ${this.renderPriorityBadge(t.priority)}
              </div>
              <div style="font-weight: 700; font-size: 14px;">${t.deviceType}: ${t.brandModel}</div>
              <div style="font-size: 12px; color: var(--text-secondary); margin-bottom: 8px;">ผู้แจ้ง: ${t.clientName} | ช่าง: ${t.technicianName}</div>
              <div style="display: flex; gap: 8px;">
                <button class="btn btn-primary btn-sm" style="flex: 1;" onclick="App.openAssignModal('${t.id}')">
                  👨‍🔧 มอบหมายช่าง
                </button>
                <button class="btn btn-outline btn-sm" style="flex: 1;" onclick="App.viewTicketDetail('${t.id}')">
                  📋 ติดตามงาน
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  // 11. หน้าจอ / Modal มอบหมายงาน (Assign Ticket) (5.11)
  renderAssignTicketView(ticket) {
    if (!ticket) return '';
    const techs = mockDataManager.data.technicians;

    return `
      <div>
        <div class="card">
          <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 12px; color: var(--primary-dark);">
            มอบหมายงานซ่อม (FR-03)
          </h3>

          <div style="background: rgba(248, 250, 252, 0.9); padding: 12px; border-radius: var(--radius-md); font-size: 13px; margin-bottom: 14px; border: 1px solid rgba(226, 232, 240, 0.8);">
            <div><strong>Ticket:</strong> ${ticket.id} (${this.renderPriorityBadge(ticket.priority)})</div>
            <div><strong>อุปกรณ์:</strong> ${ticket.deviceType} - ${ticket.brandModel}</div>
            <div><strong>อาการ:</strong> ${ticket.issue}</div>
          </div>

          <form id="assign-form" onsubmit="App.handleAssignSubmit(event, '${ticket.id}')">
            <div class="form-group">
              <label class="form-label">เลือกช่างเทคนิคผู้รับผิดชอบ <span class="req">*</span></label>
              <select id="assign-tech" class="form-select">
                ${techs.map(tech => `
                  <option value="${tech.id}" ${ticket.assignedTechId === tech.id ? 'selected' : ''}>
                    ${tech.name} (${tech.specialty}) - คิวงาน: ${tech.activeJobs}
                  </option>
                `).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">กำหนดเวลาเสร็จสิ้นตาม SLA <span class="req">*</span></label>
              <input type="text" id="assign-sla" class="form-control" value="2026-11-20 17:00" placeholder="YYYY-MM-DD HH:mm" />
              <div class="form-hint">กำหนดตามระดับความสำคัญ (ด่วนมาก: 4 ชม. / ด่วน: 8 ชม. / ปกติ: 24 ชม.)</div>
            </div>

            <div class="form-group">
              <label class="form-label">คำสั่งการ / บันทึกเพิ่มเติม</label>
              <textarea id="assign-note" class="form-textarea" placeholder="เช่น ตรวจสอบข้อมูลสำรองก่อนลงระบบใหม่"></textarea>
            </div>

            <div class="btn-group" style="margin-top: 18px;">
              <button type="button" class="btn btn-secondary" onclick="App.navigateTo('manager-dashboard')">
                ยกเลิก
              </button>
              <button type="submit" class="btn btn-primary">
                มอบหมายงาน
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  },

  // 12. หน้ารายงานและวิเคราะห์ข้อมูล (MTTR, CSAT, กราฟ) (5.12)
  renderAnalyticsReportView() {
    const analytics = mockDataManager.getAnalytics();

    return `
      <div>
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
            <h3 style="font-size: 16px; font-weight: 700; color: var(--primary-dark);">
              รายงานและสถิติ (FR-05)
            </h3>
            <select class="form-select" style="width: auto; min-height: 34px; padding: 4px 8px; font-size: 12px;" onchange="App.handleFilterPeriod(this.value)">
              <option value="month">รายเดือน (พ.ย. 2026)</option>
              <option value="day">รายวัน</option>
              <option value="year">รายปี (2026)</option>
            </select>
          </div>

          <!-- Key Metrics -->
          <div style="display: flex; justify-content: space-around; background: rgba(248, 250, 252, 0.9); padding: 14px; border-radius: var(--radius-md); text-align: center; margin-bottom: 16px; border: 1px solid rgba(226, 232, 240, 0.8);">
            <div>
              <div style="font-size: 11px; color: var(--text-secondary);">คะแนนความพึงพอใจ</div>
              <div style="font-size: 20px; font-weight: 800; color: var(--yellow-color);">⭐ ${analytics.summary.csatScore} / 5.0</div>
            </div>
            <div style="border-left: 1px solid rgba(203, 213, 225, 0.8); padding-left: 14px;">
              <div style="font-size: 11px; color: var(--text-secondary);">MTTR ซ่อมเฉลี่ย</div>
              <div style="font-size: 20px; font-weight: 800; color: var(--primary-color);">${analytics.summary.mttrHours} ชม.</div>
            </div>
          </div>

          <!-- Common Issues Chart (Visual Bar with Kinetic Style) -->
          <div style="margin-bottom: 18px;">
            <h4 style="font-size: 13px; font-weight: 700; margin-bottom: 8px;">ประเภทอาการเสียที่พบบ่อย</h4>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              ${analytics.issuesBreakdown.map(item => `
                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 3px;">
                    <span>${item.name}</span>
                    <span style="font-weight: 700;">${item.percentage}% (${item.count} เครื่อง)</span>
                  </div>
                  <div style="width: 100%; height: 8px; background: rgba(226, 232, 240, 0.8); border-radius: 4px; overflow: hidden;">
                    <div style="width: ${item.percentage}%; height: 100%; background: var(--primary-electric);"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Common Devices Chart -->
          <div style="margin-bottom: 18px;">
            <h4 style="font-size: 13px; font-weight: 700; margin-bottom: 8px;">อุปกรณ์ที่ส่งซ่อมบ่อยที่สุด</h4>
            <div style="display: flex; flex-direction: column; gap: 8px;">
              ${analytics.devicesBreakdown.map(item => `
                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 3px;">
                    <span>${item.name}</span>
                    <span style="font-weight: 700;">${item.percentage}%</span>
                  </div>
                  <div style="width: 100%; height: 8px; background: rgba(226, 232, 240, 0.8); border-radius: 4px; overflow: hidden;">
                    <div style="width: ${item.percentage}%; height: 100%; background: var(--yellow-color);"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Export Buttons Simulator -->
          <div class="btn-group">
            <button class="btn btn-outline" onclick="App.simulateExport('Excel')">
              📥 ส่งออก Excel (จำลอง)
            </button>
            <button class="btn btn-outline" onclick="App.simulateExport('PDF')">
              📄 ส่งออก PDF (จำลอง)
            </button>
          </div>
        </div>
      </div>
    `;
  },

  // 13. หน้าแบบประเมินความพึงพอใจ 1-5 ดาว (Feedback & Rating) (5.13)
  renderFeedbackView(ticket) {
    if (!ticket) return '';

    return `
      <div>
        <div class="card" style="text-align: center; padding: 24px 18px;">
          <div style="font-size: 44px; margin-bottom: 6px;">⭐</div>
          <h2 style="font-size: 18px; font-weight: 800; color: var(--primary-dark); margin-bottom: 4px;">
            ประเมินความพึงพอใจงานซ่อม (FR-06)
          </h2>
          <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 16px;">
            Ticket: ${ticket.id} (${ticket.deviceType})
          </p>

          <div style="font-size: 13px; font-weight: 600; margin-bottom: 8px;">
            กรุณาให้คะแนนความพึงพอใจในการให้บริการของช่าง:
          </div>

          <!-- Interactive Star Rating with Amber Glow -->
          <div class="star-rating-box" id="star-box">
            <button type="button" class="star-btn active" onclick="App.setStarRating(1)">★</button>
            <button type="button" class="star-btn active" onclick="App.setStarRating(2)">★</button>
            <button type="button" class="star-btn active" onclick="App.setStarRating(3)">★</button>
            <button type="button" class="star-btn active" onclick="App.setStarRating(4)">★</button>
            <button type="button" class="star-btn active" onclick="App.setStarRating(5)">★</button>
          </div>
          <input type="hidden" id="selected-star" value="5" />

          <div class="form-group" style="text-align: left; margin-top: 14px;">
            <label class="form-label">ข้อเสนอแนะเพิ่มเติมเพื่อการปรับปรุง</label>
            <textarea id="feedback-comment" class="form-textarea" placeholder="เช่น ช่างซ่อมรวดเร็ว สุภาพเรียบร้อย"></textarea>
          </div>

          <div class="btn-group" style="margin-top: 18px;">
            <button class="btn btn-secondary" onclick="App.navigateTo('user-home')">
              ข้ามไปก่อน
            </button>
            <button class="btn btn-primary" onclick="App.handleFeedbackSubmit('${ticket.id}')">
              ส่งแบบประเมิน
            </button>
          </div>
        </div>
      </div>
    `;
  },

  // 14. หน้าแชตติดต่อช่าง (Chat & Communication) (5.14)
  renderChatView(ticket) {
    if (!ticket) return '';

    return `
      <div>
        <div class="card" style="padding: 12px 16px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 11px; color: var(--text-muted);">ติดต่อช่างเทคนิคสำหรับงาน:</div>
            <div style="font-weight: 700; font-size: 14px;">${ticket.id} (${ticket.deviceType})</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="App.openVideoCallModal('${ticket.id}')">
            📹 วิดีโอคอล WFH
          </button>
        </div>

        <!-- Chat Container with Subtle Glassmorphism -->
        <div class="chat-container">
          <div class="chat-history" id="chat-history-box">
            ${ticket.chatMessages.map(m => `
              <div class="chat-bubble ${m.sender}">
                <div style="font-size: 10px; font-weight: 700; margin-bottom: 2px;">${m.senderName}</div>
                <div>${m.text}</div>
                <div class="chat-meta">${m.time}</div>
              </div>
            `).join('')}
          </div>

          <div class="chat-input-bar">
            <input type="text" id="chat-input-text" class="form-control" style="min-height: 40px; font-size: 13px;" 
              placeholder="พิมพ์ข้อความสอบถามช่าง..." 
              onkeyup="if(event.key === 'Enter') App.handleSendChatMessage('${ticket.id}')" />
            <button class="btn btn-primary" style="min-height: 40px; padding: 0 16px;" onclick="App.handleSendChatMessage('${ticket.id}')">
              ส่ง
            </button>
          </div>
        </div>
      </div>
    `;
  },

  // 15. หน้าการแจ้งเตือนงานซ่อมและเตือน SLA (5.15)
  renderNotificationsView() {
    const notifs = mockDataManager.getNotifications();

    return `
      <div>
        <div class="card">
          <h3 style="font-size: 16px; font-weight: 700; margin-bottom: 12px; color: var(--primary-dark);">
            การแจ้งเตือนระบบ (Notifications)
          </h3>

          <div style="display: flex; flex-direction: column; gap: 10px;">
            ${notifs.map(n => `
              <div class="card" style="padding: 12px; margin-bottom: 0; cursor: pointer; border-left: 4px solid ${n.type === 'sla' ? 'var(--danger-color)' : (n.type === 'quotation' ? 'var(--yellow-color)' : 'var(--primary-electric)')};"
                onclick="App.viewTicketDetail('${n.ticketId}')">
                <div style="display: flex; justify-content: space-between; font-size: 11px; color: var(--text-muted); margin-bottom: 4px;">
                  <span>Ticket: ${n.ticketId}</span>
                  <span>${n.time}</span>
                </div>
                <div style="font-weight: 700; font-size: 13px; color: var(--text-main); margin-bottom: 2px;">
                  ${n.title}
                </div>
                <div style="font-size: 12px; color: var(--text-secondary);">
                  ${n.desc}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  // 16. DUAL-SCREEN / FOLDABLE VIEW (NFR-01)
  renderDualScreenView(selectedTicketId = null) {
    const tickets = mockDataManager.getTickets();
    const currentTicket = selectedTicketId ? mockDataManager.getTicketById(selectedTicketId) : tickets[0];

    return `
      <div class="dual-screen-container">
        <!-- Screen A (Left Pane): Ticket Queue & List -->
        <div class="dual-pane-left">
          <div class="dual-pane-title">
            <span>📱 จอที่ 1: รายการคิวงานซ่อม</span>
            <span class="badge badge-received">${tickets.length} งาน</span>
          </div>

          <div class="simulation-notice" style="font-size: 11px; padding: 6px 10px;">
            <div>กางหน้าจอคู่ (Dual-Screen / Foldable): คลิกงานด้านซ้ายเพื่อดูรายละเอียดด้านขวาทันที</div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 8px;">
            ${tickets.map(t => `
              <div class="card ticket-card" style="margin-bottom: 0; padding: 10px; ${currentTicket && currentTicket.id === t.id ? 'border: 2px solid var(--primary-electric); background: rgba(239, 246, 255, 0.95);' : ''}"
                onclick="App.selectDualScreenTicket('${t.id}')">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                  <span class="ticket-id" style="font-size: 11px;">${t.id}</span>
                  ${this.renderStatusBadge(t.status)}
                </div>
                <div style="font-weight: 600; font-size: 13px;">${t.deviceType}: ${t.brandModel}</div>
                <div style="font-size: 11px; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  ${t.issue}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Physical Hinge Simulator with Kinetic Flow Line -->
        <div class="dual-hinge-bar">
          <div class="dual-hinge-indicator"></div>
        </div>

        <!-- Screen B (Right Pane): Live Detail & Update Form -->
        <div class="dual-pane-right" id="dual-pane-right-content">
          ${currentTicket ? this.renderDualPaneRightContent(currentTicket) : `
            <div class="dual-empty-state">
              <div class="dual-empty-icon">👈</div>
              <p>เลือกงานจากจอซ้ายมือเพื่อแสดงรายละเอียดและแบบฟอร์มอัปเดต</p>
            </div>
          `}
        </div>
      </div>
    `;
  },

  renderDualPaneRightContent(ticket) {
    return `
      <div class="dual-pane-title">
        <span>📖 จอที่ 2: รายละเอียด & ประวัติอุปกรณ์</span>
        <button class="btn btn-outline btn-sm" onclick="App.toggleDualScreen()">ปิดโหมดจอคู่</button>
      </div>

      <div style="margin-bottom: 12px;">
        ${this.renderTicketDetailView(ticket)}
      </div>

      <div style="margin-top: 16px;">
        ${this.renderTechnicianDetailView(ticket)}
      </div>
    `;
  }
};
