/**
 * app.js - Main Controller สำหรับระบบติดตามงานซ่อมคอมพิวเตอร์
 * Style: Subtle Glassmorphism + Kinetic Lines
 * Palette: ขาว (White) - น้ำเงิน (Blue) - เหลือง (Yellow) - แดง (Red)
 * พร้อมระบบ Smooth Amenities (สิ่งอำนวยความสะดวกแบบลื่นไหล)
 */

const App = {
  state: {
    currentView: 'user-home',
    selectedTicketId: 'CR-2026-0001',
    isDualScreen: false,
    activeFilter: 'all',
    isKineticEnabled: true,
    glassLevel: 'subtle',
    isHapticEnabled: true,
    wizard: {
      step: 1,
      formData: {
        clientName: 'สมชาย สายชล',
        phone: '081-234-5678',
        email: 'somchai.s@company.co.th',
        deviceType: 'Notebook',
        brandModel: 'Dell Latitude 5420',
        serialNumber: 'SN-DELL-98231',
        location: 'อาคาร A ชั้น 4 แผนกบัญชี',
        issue: '',
        priority: 'ปกติ',
        fileObj: null,
        fileName: '',
        fileSize: 0
      },
      validationErrors: {}
    }
  },

  // เริ่มต้นระบบเมื่อโหลดหน้าเว็บ
  init() {
    this.setupEventListeners();
    const user = mockDataManager.getCurrentUser();
    
    // ตั้งค่าตามบทบาทปัจจุบัน
    if (user.role === 'technician') {
      this.navigateTo('technician-dashboard');
    } else if (user.role === 'manager') {
      this.navigateTo('manager-dashboard');
    } else {
      this.navigateTo('user-home');
    }

    this.updateHeaderAndNav();
    console.log('Computer Repair Tracking System Frontend Initialized (Subtle Glass + Kinetic Lines + Smooth Amenities)');
  },

  setupEventListeners() {
    // ดักการกด Back ของเบราว์เซอร์
    window.addEventListener('popstate', (e) => {
      if (e.state && e.state.view) {
        this.navigateTo(e.state.view, e.state.params, false);
      }
    });

    // ดักปุ่ม Escape เพื่อปิด Amenities Drawer
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeAmenitiesModal();
        this.closeMfaModal();
        this.closeVideoCallModal();
      }
    });
  },

  // อัปเดต Header และเมนูด้านล่างให้สอดคล้องกับ Role
  updateHeaderAndNav() {
    const user = mockDataManager.getCurrentUser();
    const headerTitleEl = document.getElementById('header-title');
    const headerRoleSubEl = document.getElementById('header-role-sub');
    const roleSelector = document.getElementById('global-role-select');
    const bottomNav = document.getElementById('bottom-nav');

    if (roleSelector) roleSelector.value = user.role;

    if (headerRoleSubEl) {
      if (user.role === 'client') headerRoleSubEl.textContent = '👤 ผู้แจ้งซ่อม / ลูกค้า';
      else if (user.role === 'technician') headerRoleSubEl.textContent = '🔧 ช่างเทคนิคไอที (WFH / Remote)';
      else if (user.role === 'manager') headerRoleSubEl.textContent = '👔 ผู้จัดการฝ่ายไอที';
    }

    // กำหนดเมนูด้านล่างตามสิทธิ์ (Sitemap 3.1 & 3.2)
    if (bottomNav) {
      if (user.role === 'client') {
        bottomNav.innerHTML = `
          <button class="bottom-nav-item ${this.state.currentView === 'user-home' ? 'active' : ''}" onclick="App.navigateTo('user-home')">
            <span class="nav-icon">🏠</span>
            <span>หน้าหลัก</span>
          </button>
          <button class="bottom-nav-item ${this.state.currentView === 'create-ticket' ? 'active' : ''}" onclick="App.navigateTo('create-ticket')">
            <span class="nav-icon">➕</span>
            <span>แจ้งซ่อม</span>
          </button>
          <button class="bottom-nav-item ${this.state.currentView === 'history-search' ? 'active' : ''}" onclick="App.navigateTo('history-search')">
            <span class="nav-icon">🔍</span>
            <span>ค้นหา/ประวัติ</span>
          </button>
          <button class="bottom-nav-item ${this.state.currentView === 'notifications' ? 'active' : ''}" onclick="App.navigateTo('notifications')">
            <span class="nav-icon">🔔</span>
            <span>แจ้งเตือน</span>
          </button>
        `;
      } else if (user.role === 'technician') {
        bottomNav.innerHTML = `
          <button class="bottom-nav-item ${this.state.currentView === 'technician-dashboard' ? 'active' : ''}" onclick="App.navigateTo('technician-dashboard')">
            <span class="nav-icon">📋</span>
            <span>คิวงานช่าง</span>
          </button>
          <button class="bottom-nav-item ${this.state.isDualScreen ? 'active' : ''}" onclick="App.toggleDualScreen()">
            <span class="nav-icon">📱</span>
            <span>จอคู่ Dual-View</span>
          </button>
          <button class="bottom-nav-item ${this.state.currentView === 'history-search' ? 'active' : ''}" onclick="App.navigateTo('history-search')">
            <span class="nav-icon">🔍</span>
            <span>ค้นหาอุปกรณ์</span>
          </button>
          <button class="bottom-nav-item ${this.state.currentView === 'notifications' ? 'active' : ''}" onclick="App.navigateTo('notifications')">
            <span class="nav-icon">🔔</span>
            <span>แจ้งเตือน</span>
          </button>
        `;
      } else if (user.role === 'manager') {
        bottomNav.innerHTML = `
          <button class="bottom-nav-item ${this.state.currentView === 'manager-dashboard' ? 'active' : ''}" onclick="App.navigateTo('manager-dashboard')">
            <span class="nav-icon">📊</span>
            <span>ภาพรวม</span>
          </button>
          <button class="bottom-nav-item ${this.state.currentView === 'analytics-report' ? 'active' : ''}" onclick="App.navigateTo('analytics-report')">
            <span class="nav-icon">📈</span>
            <span>รายงานสถิติ</span>
          </button>
          <button class="bottom-nav-item ${this.state.currentView === 'history-search' ? 'active' : ''}" onclick="App.navigateTo('history-search')">
            <span class="nav-icon">🔍</span>
            <span>ค้นหา Ticket</span>
          </button>
          <button class="bottom-nav-item ${this.state.currentView === 'notifications' ? 'active' : ''}" onclick="App.navigateTo('notifications')">
            <span class="nav-icon">🔔</span>
            <span>SLA เตือน</span>
          </button>
        `;
      }
    }
  },

  // สลับบทบาทผู้ใช้งาน (Role Switcher)
  switchRole(roleId) {
    this.playHapticPulse();
    mockDataManager.setCurrentRole(roleId);
    this.updateHeaderAndNav();

    if (roleId === 'client') {
      this.navigateTo('user-home');
      this.showToast('สลับบทบาทเป็น: ผู้แจ้งซ่อม / ลูกค้า', 'info');
    } else if (roleId === 'technician') {
      this.navigateTo('technician-dashboard');
      this.showToast('สลับบทบาทเป็น: ช่างเทคนิค (WFH/Remote)', 'info');
    } else if (roleId === 'manager') {
      this.navigateTo('manager-dashboard');
      this.showToast('สลับบทบาทเป็น: ผู้จัดการฝ่ายไอที', 'info');
    }
  },

  // การเปลี่ยนหน้าจอ (Navigation & Router)
  navigateTo(viewName, params = {}, pushState = true) {
    this.playHapticPulse();
    this.state.currentView = viewName;
    const contentEl = document.getElementById('main-content');
    const headerTitleEl = document.getElementById('header-title');

    // ถ้าเปิดโหมด Dual-Screen และผู้ใช้สั่ง navigate ให้ปิดโหมด Dual-Screen ชั่วคราว เว้นแต่เข้า Dual-Screen โดยตรง
    if (viewName !== 'dual-screen' && this.state.isDualScreen) {
      this.state.isDualScreen = false;
      document.getElementById('device-wrapper').classList.remove('dual-screen-active');
    }

    let renderedHtml = '';
    let title = 'ระบบติดตามงานซ่อม';

    switch (viewName) {
      case 'login':
        title = 'เข้าสู่ระบบ';
        renderedHtml = UIRenderer.renderLoginView();
        break;
      case 'user-home':
        title = 'หน้าหลักผู้แจ้งซ่อม';
        renderedHtml = UIRenderer.renderUserHomeView();
        break;
      case 'create-ticket':
        title = 'แจ้งซ่อมใหม่ (3 ขั้นตอน)';
        renderedHtml = UIRenderer.renderCreateTicketView(this.state.wizard.step, this.state.wizard.formData, this.state.wizard.validationErrors);
        break;
      case 'ticket-confirmed':
        title = 'แจ้งซ่อมสำเร็จ';
        const confirmedTicket = mockDataManager.getTicketById(params.ticketId || this.state.selectedTicketId);
        renderedHtml = UIRenderer.renderTicketConfirmedView(confirmedTicket);
        break;
      case 'ticket-detail':
        const ticket = mockDataManager.getTicketById(params.ticketId || this.state.selectedTicketId);
        title = ticket ? `งานซ่อม ${ticket.id}` : 'รายละเอียดงาน';
        renderedHtml = UIRenderer.renderTicketDetailView(ticket);
        break;
      case 'quotation':
        const qTicket = mockDataManager.getTicketById(params.ticketId || this.state.selectedTicketId);
        title = 'เสนอราคา & อนุมัติการซ่อม';
        renderedHtml = UIRenderer.renderQuotationView(qTicket);
        break;
      case 'history-search':
        title = 'ค้นหาประวัติงานซ่อม';
        renderedHtml = UIRenderer.renderHistorySearchView(params.query || '');
        break;
      case 'technician-dashboard':
        title = 'Dashboard ช่างเทคนิค';
        renderedHtml = UIRenderer.renderTechnicianDashboardView();
        break;
      case 'technician-detail':
        const tTicket = mockDataManager.getTicketById(params.ticketId || this.state.selectedTicketId);
        title = tTicket ? `บันทึกงาน ${tTicket.id}` : 'รายละเอียดงาน';
        renderedHtml = UIRenderer.renderTechnicianDetailView(tTicket);
        break;
      case 'manager-dashboard':
        title = 'Dashboard ผู้จัดการ';
        renderedHtml = UIRenderer.renderManagerDashboardView();
        break;
      case 'assign-ticket':
        const aTicket = mockDataManager.getTicketById(params.ticketId || this.state.selectedTicketId);
        title = 'มอบหมายงานให้ช่าง';
        renderedHtml = UIRenderer.renderAssignTicketView(aTicket);
        break;
      case 'analytics-report':
        title = 'รายงาน & การวิเคราะห์';
        renderedHtml = UIRenderer.renderAnalyticsReportView();
        break;
      case 'feedback':
        const fTicket = mockDataManager.getTicketById(params.ticketId || this.state.selectedTicketId);
        title = 'ประเมินความพึงพอใจ';
        renderedHtml = UIRenderer.renderFeedbackView(fTicket);
        break;
      case 'chat':
        const cTicket = mockDataManager.getTicketById(params.ticketId || this.state.selectedTicketId);
        title = cTicket ? `ติดต่อช่าง ${cTicket.id}` : 'แชตติดต่อช่าง';
        renderedHtml = UIRenderer.renderChatView(cTicket);
        break;
      case 'notifications':
        title = 'การแจ้งเตือน';
        renderedHtml = UIRenderer.renderNotificationsView();
        break;
      case 'dual-screen':
        title = 'โหมดหน้าจอคู่ (Dual-View)';
        renderedHtml = UIRenderer.renderDualScreenView(this.state.selectedTicketId);
        break;
      default:
        title = 'หน้าหลัก';
        renderedHtml = UIRenderer.renderUserHomeView();
    }

    if (headerTitleEl) headerTitleEl.textContent = title;
    if (contentEl) {
      contentEl.innerHTML = renderedHtml;
      contentEl.scrollTop = 0;
    }

    this.updateHeaderAndNav();
  },

  // กรองงานซ่อมบนหน้าหลักผู้แจ้งซ่อมแบบ Smooth Filter
  filterUserTickets(filterType) {
    this.playHapticPulse();
    this.state.activeFilter = filterType;
    if (this.state.currentView === 'user-home') {
      const contentEl = document.getElementById('main-content');
      if (contentEl) contentEl.innerHTML = UIRenderer.renderUserHomeView();
    }
  },

  // เข้าสู่ระบบ (จำลอง)
  handleLogin(e) {
    e.preventDefault();
    this.playHapticPulse();
    const role = document.getElementById('login-role')?.value || 'client';
    this.switchRole(role);
    this.showToast('เข้าสู่ระบบสำเร็จ (โหมดจำลอง)', 'success');
  },

  // ดูกิจกรรมและรายละเอียด Ticket
  viewTicketDetail(ticketId) {
    this.state.selectedTicketId = ticketId;
    this.navigateTo('ticket-detail', { ticketId });
  },

  viewQuotation(ticketId) {
    this.state.selectedTicketId = ticketId;
    this.navigateTo('quotation', { ticketId });
  },

  openTechnicianDetail(ticketId) {
    this.state.selectedTicketId = ticketId;
    this.navigateTo('technician-detail', { ticketId });
  },

  openAssignModal(ticketId) {
    this.state.selectedTicketId = ticketId;
    this.navigateTo('assign-ticket', { ticketId });
  },

  openChat(ticketId) {
    this.state.selectedTicketId = ticketId;
    this.navigateTo('chat', { ticketId });
  },

  openFeedback(ticketId) {
    this.state.selectedTicketId = ticketId;
    this.navigateTo('feedback', { ticketId });
  },

  // ==========================================
  // Form Wizard & Validation (FR-01, NFR-02)
  // ==========================================

  setWizardStep(step) {
    this.playHapticPulse();
    this.state.wizard.step = step;
    this.state.wizard.validationErrors = {};
    this.navigateTo('create-ticket');
  },

  handleWizardStep1(e) {
    e.preventDefault();
    this.playHapticPulse();
    const name = document.getElementById('intake-name').value;
    const phone = document.getElementById('intake-phone').value;
    const email = document.getElementById('intake-email').value;
    const deviceType = document.getElementById('intake-device-type').value;
    const brandModel = document.getElementById('intake-model').value;
    const serialNumber = document.getElementById('intake-serial').value;
    const location = document.getElementById('intake-location').value;

    const data = {
      ...this.state.wizard.formData,
      clientName: name,
      phone,
      email,
      deviceType,
      brandModel,
      serialNumber,
      location
    };

    const validation = FormValidator.validateStep1(data);
    if (!validation.isValid) {
      this.state.wizard.validationErrors = validation.errors;
      this.state.wizard.formData = data;
      this.navigateTo('create-ticket');
      this.showToast('กรุณากรอกข้อมูลขั้นตอนที่ 1 ให้ถูกต้องและครบถ้วน', 'warning');
      return;
    }

    this.state.wizard.formData = data;
    this.state.wizard.validationErrors = {};
    this.state.wizard.step = 2;
    this.navigateTo('create-ticket');
  },

  handleWizardStep2(e) {
    e.preventDefault();
    this.playHapticPulse();
    const issue = document.getElementById('intake-issue').value;
    const priority = document.querySelector('input[name="intake-priority"]:checked')?.value || 'ปกติ';

    const data = {
      ...this.state.wizard.formData,
      issue,
      priority
    };

    const validation = FormValidator.validateStep2(data, this.state.wizard.formData.fileObj);
    if (!validation.isValid) {
      this.state.wizard.validationErrors = validation.errors;
      this.state.wizard.formData = data;
      this.navigateTo('create-ticket');
      this.showToast('กรุณาระบุอาการเสียและตรวจสอบขนาดไฟล์แนบ', 'warning');
      return;
    }

    this.state.wizard.formData = data;
    this.state.wizard.validationErrors = {};
    this.state.wizard.step = 3;
    this.navigateTo('create-ticket');
  },

  handleFileSelected(input) {
    if (input.files && input.files[0]) {
      const file = input.files[0];
      if (!FormValidator.isFileSizeValid(file, 10)) {
        this.showToast(`ไฟล์มีขนาด ${(file.size / (1024 * 1024)).toFixed(1)} MB ซึ่งเกินขีดจำกัด 10 MB`, 'warning');
        input.value = '';
        return;
      }

      this.state.wizard.formData.fileObj = file;
      this.state.wizard.formData.fileName = file.name;
      this.state.wizard.formData.fileSize = file.size;
      this.navigateTo('create-ticket');
      this.showToast(`แนบไฟล์: ${file.name} เรียบร้อย`, 'info');
    }
  },

  removeFile() {
    this.state.wizard.formData.fileObj = null;
    this.state.wizard.formData.fileName = '';
    this.state.wizard.formData.fileSize = 0;
    this.navigateTo('create-ticket');
  },

  // ส่งแบบฟอร์มสร้าง Ticket (จำลอง - ไม่มี Database ตามข้อกำหนด)
  submitCreateTicket() {
    this.playHapticPulse();
    const formData = this.state.wizard.formData;
    const result = mockDataManager.createTicket(formData);

    if (result.success) {
      this.state.selectedTicketId = result.ticket.id;
      // ล้างข้อมูลฟอร์ม
      this.state.wizard.step = 1;
      this.state.wizard.formData = {
        clientName: 'สมชาย สายชล',
        phone: '081-234-5678',
        email: 'somchai.s@company.co.th',
        deviceType: 'Notebook',
        brandModel: '',
        serialNumber: '',
        location: 'อาคาร A ชั้น 4 แผนกบัญชี',
        issue: '',
        priority: 'ปกติ',
        fileObj: null,
        fileName: '',
        fileSize: 0
      };

      this.showToast('⚠️ [โหมดจำลอง Frontend] จำลองการสร้าง Ticket ใน Memory ชั่วคราว (ยังไม่มี Backend)', 'info');
      this.navigateTo('ticket-confirmed', { ticketId: result.ticket.id });
    }
  },

  // ==========================================
  // Technician & Manager Handlers
  // ==========================================

  handleTechnicianUpdate(e, ticketId) {
    e.preventDefault();
    this.playHapticPulse();
    const inspection = document.getElementById('tech-inspection').value;
    const note = document.getElementById('tech-note').value;
    const status = document.getElementById('tech-status-select').value;

    const validation = FormValidator.validateTechnicianUpdate(status, inspection);
    if (!validation.isValid) {
      this.showToast(validation.errors.inspectionResult || validation.errors.status, 'warning');
      return;
    }

    const result = mockDataManager.updateTechnicianWork(ticketId, {
      status,
      inspectionResult: inspection,
      technicianNote: note
    });

    if (result.success) {
      this.showToast('⚠️ [โหมดจำลอง Frontend] จำลองการอัปเดตงานช่างในหน่วยความจำเรียบร้อย', 'info');
      if (this.state.isDualScreen) {
        this.selectDualScreenTicket(ticketId);
      } else {
        this.navigateTo('technician-dashboard');
      }
    }
  },

  handleAssignSubmit(e, ticketId) {
    e.preventDefault();
    this.playHapticPulse();
    const techId = document.getElementById('assign-tech').value;
    const sla = document.getElementById('assign-sla').value;
    const note = document.getElementById('assign-note').value;

    const validation = FormValidator.validateAssign(techId, sla);
    if (!validation.isValid) {
      this.showToast(validation.errors.techId || validation.errors.slaDeadline, 'warning');
      return;
    }

    const result = mockDataManager.assignTicket(ticketId, techId, sla, note);
    if (result.success) {
      this.showToast('⚠️ [โหมดจำลอง Frontend] จำลองการมอบหมายงานสำเร็จใน Memory', 'info');
      this.navigateTo('manager-dashboard');
    }
  },

  handleQuotationDecision(ticketId, decision) {
    this.playHapticPulse();
    const reason = decision === 'reject' ? prompt('โปรดระบุเหตุผลในการปฏิเสธการเสนอราคาซ่อม (ถ้ามี):') : '';
    const result = mockDataManager.decideQuotation(ticketId, decision, reason);

    if (result.success) {
      this.showToast(`⚠️ [โหมดจำลอง Frontend] บันทึกการ${result.decision}ราคาชั่วคราวใน Memory`, 'info');
      this.navigateTo('ticket-detail', { ticketId });
    }
  },

  handleFeedbackSubmit(ticketId) {
    this.playHapticPulse();
    const star = document.getElementById('selected-star')?.value || 5;
    const comment = document.getElementById('feedback-comment')?.value || '';

    const result = mockDataManager.submitFeedback(ticketId, star, comment);
    if (result.success) {
      this.showToast('⚠️ [โหมดจำลอง Frontend] บันทึกผลประเมินความพึงพอใจในหน่วยความจำเรียบร้อย', 'info');
      this.navigateTo('user-home');
    }
  },

  setStarRating(star) {
    this.playHapticPulse();
    const starBox = document.getElementById('star-box');
    const input = document.getElementById('selected-star');
    if (input) input.value = star;

    if (starBox) {
      const buttons = starBox.querySelectorAll('.star-btn');
      buttons.forEach((btn, idx) => {
        if (idx < star) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    }
  },

  handleSearch() {
    this.playHapticPulse();
    const query = document.getElementById('search-input')?.value || '';
    this.navigateTo('history-search', { query });
  },

  handleSendChatMessage(ticketId) {
    const input = document.getElementById('chat-input-text');
    if (!input || !input.value.trim()) return;

    this.playHapticPulse();
    const user = mockDataManager.getCurrentUser();
    const sender = user.role === 'technician' ? 'tech' : 'client';
    mockDataManager.sendChatMessage(ticketId, sender, user.name, input.value.trim());

    input.value = '';
    // Re-render chat history
    const ticket = mockDataManager.getTicketById(ticketId);
    const historyBox = document.getElementById('chat-history-box');
    if (historyBox && ticket) {
      historyBox.innerHTML = ticket.chatMessages.map(m => `
        <div class="chat-bubble ${m.sender}">
          <div style="font-size: 10px; font-weight: 700; margin-bottom: 2px;">${m.senderName}</div>
          <div>${m.text}</div>
          <div class="chat-meta">${m.time}</div>
        </div>
      `).join('');
      historyBox.scrollTop = historyBox.scrollHeight;
    }
  },

  // ==========================================
  // DUAL-SCREEN / FOLDABLE SUPPORT (NFR-01)
  // ==========================================

  toggleDualScreen() {
    this.playHapticPulse();
    this.state.isDualScreen = !this.state.isDualScreen;
    const wrapper = document.getElementById('device-wrapper');

    if (this.state.isDualScreen) {
      wrapper.classList.add('dual-screen-active');
      this.navigateTo('dual-screen');
      this.showToast('📱 เปิดโหมดหน้าจอคู่ (Dual-Screen Split View)', 'info');
    } else {
      wrapper.classList.remove('dual-screen-active');
      const user = mockDataManager.getCurrentUser();
      if (user.role === 'technician') this.navigateTo('technician-dashboard');
      else if (user.role === 'manager') this.navigateTo('manager-dashboard');
      else this.navigateTo('user-home');
      this.showToast('สลับกลับสู่โหมดหน้าจอมือถือมาตรฐาน', 'info');
    }
  },

  selectDualScreenTicket(ticketId) {
    this.playHapticPulse();
    this.state.selectedTicketId = ticketId;
    const ticket = mockDataManager.getTicketById(ticketId);
    const rightPane = document.getElementById('dual-pane-right-content');
    if (rightPane && ticket) {
      rightPane.innerHTML = UIRenderer.renderDualPaneRightContent(ticket);
    }
  },

  // ==========================================
  // SMOOTH AMENITIES METHODS (สิ่งอำนวยความสะดวกที่ smooth)
  // ==========================================

  openAmenitiesModal(tab = 'tracker') {
    this.playHapticPulse();
    const modal = document.getElementById('amenities-modal');
    if (modal) {
      modal.classList.add('active');
      this.switchAmenitiesTab(tab);
    }
  },

  closeAmenitiesModal() {
    this.playHapticPulse();
    const modal = document.getElementById('amenities-modal');
    if (modal) modal.classList.remove('active');
  },

  handleAmenitiesBackdropClick(e) {
    if (e.target.id === 'amenities-modal') {
      this.closeAmenitiesModal();
    }
  },

  switchAmenitiesTab(tabName) {
    this.playHapticPulse();
    const tabs = ['tracker', 'sos', 'diagnosis', 'pass', 'settings'];
    tabs.forEach(t => {
      const btn = document.getElementById(`amenity-tab-${t}`);
      const content = document.getElementById(`amenity-content-${t}`);
      if (btn) btn.classList.toggle('active', t === tabName);
      if (content) content.style.display = (t === tabName) ? 'block' : 'none';
    });
  },

  handleQuickTrackSearch() {
    const input = document.getElementById('quick-track-input');
    const query = input ? input.value.trim().toUpperCase() : '';
    if (!query) {
      this.showToast('กรุณากรอก Ticket ID เช่น CR-2026-0001', 'warning');
      return;
    }
    this.quickTrackSelect(query);
  },

  quickTrackSelect(ticketId) {
    this.playHapticPulse();
    const ticket = mockDataManager.getTicketById(ticketId);
    const previewBox = document.getElementById('quick-track-preview');
    if (!ticket) {
      this.showToast(`ไม่พบงานซ่อมรหัส ${ticketId}`, 'warning');
      return;
    }

    if (previewBox) {
      previewBox.style.display = 'block';
      previewBox.innerHTML = `
        <div class="card" style="padding: 14px; margin-top: 10px; background: rgba(255, 255, 255, 0.95); border: 1.5px solid var(--primary-electric);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <span class="ticket-id">${ticket.id}</span>
            ${UIRenderer.renderStatusBadge(ticket.status)}
          </div>
          <div style="font-weight: 700; font-size: 14px; color: var(--text-main);">${ticket.deviceType}: ${ticket.brandModel}</div>
          <div style="font-size: 12px; color: var(--text-secondary); margin: 4px 0 10px 0;">อาการ: ${ticket.issue}</div>
          <div style="display: flex; justify-content: space-between; font-size: 11.5px; color: var(--text-muted); margin-bottom: 12px;">
            <span>ช่าง: ${ticket.technicianName}</span>
            <span>${UIRenderer.renderPriorityBadge(ticket.priority)}</span>
          </div>
          <div class="btn-group">
            <button class="btn btn-secondary btn-sm" onclick="App.openChat('${ticket.id}'); App.closeAmenitiesModal();">
              💬 แชตช่าง
            </button>
            <button class="btn btn-primary btn-sm" onclick="App.viewTicketDetail('${ticket.id}'); App.closeAmenitiesModal();">
              🔍 ดูสถานะเต็ม
            </button>
          </div>
        </div>
      `;
    }
  },

  triggerEmergencyHotline() {
    this.playHapticPulse();
    alert('📞 กำลังจำลองการต่อสายด่วน IT Hotline 02-999-8888 (ต่อ 109)... ระบบได้แจ้งเตือนช่างเวรฉุกเฉินแล้ว');
    this.showToast('🚨 ส่งสัญญาณแจ้งเตือนช่างเวรฉุกเฉินเรียบร้อย', 'info');
    this.closeAmenitiesModal();
  },

  toggleDiagnosisAccordion(index) {
    this.playHapticPulse();
    const item = document.getElementById(`diag-item-${index}`);
    if (item) {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.amenity-accordion-item').forEach(el => el.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    }
  },

  applyDiagnosisToTicket(issueText) {
    this.playHapticPulse();
    this.state.wizard.formData.issue = issueText;
    this.state.wizard.step = 1;
    this.closeAmenitiesModal();
    this.navigateTo('create-ticket');
    this.showToast('นำข้อมูลอาการเสียใส่ในแบบฟอร์มแจ้งซ่อมเรียบร้อย', 'info');
  },

  copyPassToken(ticketId) {
    this.playHapticPulse();
    const token = `PASS-REP-${ticketId}-AUTH77`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(token);
    }
    this.showToast(`คัดลอกรหัสบัตรรับเครื่องแล้ว: ${token}`, 'success');
  },

  simulatePrintPass(ticketId) {
    this.playHapticPulse();
    this.showToast(`🖨️ [โหมดจำลอง] กำลังสร้างและส่งออกไฟล์ PDF สลิปบัตรรับเครื่องสำหรับ ${ticketId}`, 'info');
  },

  toggleKineticLines(enabled) {
    this.playHapticPulse();
    this.state.isKineticEnabled = enabled;
    const body = document.body;
    if (enabled) {
      body.classList.remove('disable-kinetic');
      this.showToast('เปิดการแสดงผลเส้นพลังงาน Kinetic Lines แล้ว', 'info');
    } else {
      body.classList.add('disable-kinetic');
      this.showToast('ปิดการแสดงผลเส้นพลังงาน Kinetic Lines แล้ว', 'info');
    }
  },

  changeGlassmorphismBlur(level) {
    this.playHapticPulse();
    this.state.glassLevel = level;
    const root = document.documentElement;
    if (level === 'subtle') {
      root.style.setProperty('--glass-blur', 'blur(16px) saturate(180%)');
    } else if (level === 'vivid') {
      root.style.setProperty('--glass-blur', 'blur(28px) saturate(220%)');
    } else if (level === 'minimal') {
      root.style.setProperty('--glass-blur', 'blur(6px)');
    }
    this.showToast(`ปรับระดับ Glassmorphism เป็น: ${level}`, 'info');
  },

  toggleHapticFeedback(enabled) {
    this.state.isHapticEnabled = enabled;
    this.showToast(`จำลอง Smooth Haptic Feedback: ${enabled ? 'เปิด' : 'ปิด'}`, 'info');
  },

  playHapticPulse() {
    if (this.state.isHapticEnabled && typeof navigator !== 'undefined' && navigator.vibrate) {
      try {
        navigator.vibrate(10);
      } catch (e) {}
    }
  },

  // ==========================================
  // Dialogs & Modals (MFA, Video Call, Export)
  // ==========================================

  openMfaModal() {
    this.playHapticPulse();
    const modal = document.getElementById('mfa-modal');
    if (modal) modal.classList.add('active');
  },

  closeMfaModal() {
    this.playHapticPulse();
    const modal = document.getElementById('mfa-modal');
    if (modal) modal.classList.remove('active');
  },

  verifyMfaInput() {
    this.playHapticPulse();
    const code = document.getElementById('mfa-otp-input')?.value;
    const validation = FormValidator.validateMfaCode(code);

    if (!validation.isValid) {
      this.showToast(validation.error, 'warning');
      return;
    }

    const result = mockDataManager.verifyMfa(code);
    if (result.success) {
      this.closeMfaModal();
      this.showToast('🔒 [โหมดจำลอง] ยืนยันตัวตน MFA ผ่านเรียบร้อย (NFR-03)', 'info');
      this.navigateTo('technician-dashboard');
    }
  },

  openVideoCallModal(ticketId) {
    this.playHapticPulse();
    const ticket = mockDataManager.getTicketById(ticketId);
    const modal = document.getElementById('video-call-modal');
    const titleEl = document.getElementById('video-call-ticket');
    if (titleEl && ticket) titleEl.textContent = `${ticket.id} (${ticket.deviceType})`;
    if (modal) modal.classList.add('active');
  },

  closeVideoCallModal() {
    this.playHapticPulse();
    const modal = document.getElementById('video-call-modal');
    if (modal) modal.classList.remove('active');
  },

  simulateExport(type) {
    this.playHapticPulse();
    this.showToast(`📊 [โหมดจำลอง] จำลองการสร้างและส่งออกไฟล์รายงาน ${type} (ยังไม่มี Backend API)`, 'info');
  },

  handleFilterPeriod(val) {
    this.playHapticPulse();
    this.showToast(`เปลี่ยนช่วงเวลาการวิเคราะห์เป็น: ${val}`, 'info');
  },

  // ==========================================
  // Toast Notification System
  // ==========================================

  showToast(message, type = 'info', duration = 3500) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type === 'warning' ? 'toast-warning' : (type === 'success' ? 'toast-success' : '')}`;
    toast.innerHTML = `
      <span>${message}</span>
      <button style="background:none; border:none; color:white; margin-left:8px; cursor:pointer;" onclick="this.parentElement.remove()">✕</button>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      if (toast.parentElement) toast.remove();
    }, duration);
  }
};

// เริ่มต้นแอพพลิเคชันเมื่อ DOM โหลดสมบูรณ์
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
