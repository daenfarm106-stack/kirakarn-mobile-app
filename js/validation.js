/**
 * validation.js - การตรวจสอบความถูกต้องของแบบฟอร์ม (Form Validation)
 * ครอบคลุมการแจ้งเตือนตาม NFR-02 และเงื่อนไขขนาดไฟล์ไม่เกิน 10 MB ตาม User Stories
 */

const FormValidator = {
  // กฎการตรวจสอบเบอร์โทรศัพท์ไทย (มือถือ 10 หลัก หรือเบอร์โต๊ะ 9-10 หลัก)
  isThaiPhone(phone) {
    if (!phone) return false;
    const clean = phone.replace(/[\s-]/g, '');
    return /^0\d{8,9}$/.test(clean);
  },

  // กฎการตรวจสอบอีเมล
  isValidEmail(email) {
    if (!email) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  // กฎการตรวจสอบขนาดไฟล์ (ไม่เกิน 10 MB ตาม FR-01 / Design.md)
  isFileSizeValid(file, maxSizeMB = 10) {
    if (!file) return true;
    const maxBytes = maxSizeMB * 1024 * 1024;
    return file.size <= maxBytes;
  },

  // กฎการตรวจสอบประเภทไฟล์ที่รองรับ (รูปภาพและวิดีโอ)
  isFileTypeAllowed(file) {
    if (!file) return true;
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/quicktime'];
    return allowedTypes.includes(file.type);
  },

  // แสดงข้อความ Error ใต้ Input
  showError(inputEl, message) {
    if (!inputEl) return;
    this.clearError(inputEl);

    inputEl.classList.add('input-error');
    const errorSpan = document.createElement('div');
    errorSpan.className = 'error-message';
    errorSpan.setAttribute('role', 'alert');
    errorSpan.innerHTML = `<span class="error-icon">⚠️</span> ${message}`;
    
    // ใส่ไว้หลัง element หรือ wrapper
    const parent = inputEl.closest('.form-group') || inputEl.parentElement;
    parent.appendChild(errorSpan);
  },

  // ลบข้อความ Error
  clearError(inputEl) {
    if (!inputEl) return;
    inputEl.classList.remove('input-error');
    const parent = inputEl.closest('.form-group') || inputEl.parentElement;
    const existing = parent.querySelectorAll('.error-message');
    existing.forEach(el => el.remove());
  },

  // ล้างข้อผิดพลาดทั้งหมดใน Container
  clearAllErrors(container) {
    if (!container) return;
    container.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
    container.querySelectorAll('.error-message').forEach(el => el.remove());
  },

  // ตรวจสอบแบบฟอร์มแจ้งซ่อม ขั้นตอนที่ 1 (ข้อมูลผู้แจ้งและอุปกรณ์)
  validateStep1(formData) {
    const errors = {};

    if (!formData.clientName || formData.clientName.trim().length < 2) {
      errors.clientName = 'กรุณากรอกชื่อ-นามสกุลของผู้แจ้งซ่อม (อย่างน้อย 2 ตัวอักษร)';
    }

    if (!formData.phone || !this.isThaiPhone(formData.phone)) {
      errors.phone = 'กรุณากรอกเบอร์โทรศัพท์ที่ติดต่อได้ (ตัวเลข 9-10 หลัก เช่น 0812345678)';
    }

    if (formData.email && !this.isValidEmail(formData.email)) {
      errors.email = 'รูปแบบอีเมลไม่ถูกต้อง (เช่น user@company.co.th)';
    }

    if (!formData.deviceType) {
      errors.deviceType = 'กรุณาเลือกประเภทอุปกรณ์คอมพิวเตอร์';
    }

    if (!formData.serialNumber || formData.serialNumber.trim().length < 3) {
      errors.serialNumber = 'กรุณาระบุ Serial Number หรือ Service Tag ของอุปกรณ์';
    }

    if (!formData.location || formData.location.trim().length < 3) {
      errors.location = 'กรุณาระบุสถานที่ตั้งอุปกรณ์ (เช่น อาคาร A ชั้น 4 แผนกบัญชี)';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // ตรวจสอบแบบฟอร์มแจ้งซ่อม ขั้นตอนที่ 2 (รายละเอียดอาการเสียและไฟล์แนบ)
  validateStep2(formData, fileObj) {
    const errors = {};

    if (!formData.issue || formData.issue.trim().length < 8) {
      errors.issue = 'กรุณาระบุอาการเสียอย่างชัดเจน (อย่างน้อย 8 ตัวอักษร เพื่อให้ช่างวินิจฉัยได้ถูกต้อง)';
    }

    if (!formData.priority) {
      errors.priority = 'กรุณาเลือกระดับความสำคัญของงานซ่อม (ปกติ / ด่วน / ด่วนมาก)';
    }

    if (fileObj) {
      if (!this.isFileTypeAllowed(fileObj)) {
        errors.file = 'ประเภทไฟล์ไม่รองรับ (รองรับเฉพาะไฟล์ภาพ JPG, PNG, WEBP หรือวิดีโอ MP4)';
      } else if (!this.isFileSizeValid(fileObj, 10)) {
        errors.file = `ขนาดไฟล์เกินกำหนด (${(fileObj.size / (1024 * 1024)).toFixed(1)} MB) ระบบรองรับไฟล์ไม่เกิน 10 MB`;
      }
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // ตรวจสอบการมอบหมายงาน (Assign Ticket Validation)
  validateAssign(techId, slaDeadline) {
    const errors = {};
    if (!techId) {
      errors.techId = 'กรุณาเลือกช่างเทคนิคผู้รับผิดชอบงาน';
    }
    if (!slaDeadline) {
      errors.slaDeadline = 'กรุณาระบุวัน-เวลาเป้าหมาย SLA ให้ชัดเจน';
    }
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // ตรวจสอบการอัปเดตงานช่าง (Technician Update Validation)
  validateTechnicianUpdate(status, inspectionResult) {
    const errors = {};
    if (!status) {
      errors.status = 'กรุณาเลือกสถานะงานซ่อม';
    }
    if (['รออนุมัติราคา', 'รออะไหล่', 'กำลังซ่อม', 'ซ่อมเสร็จสิ้น'].includes(status)) {
      if (!inspectionResult || inspectionResult.trim().length < 5) {
        errors.inspectionResult = 'กรุณาระบุผลการตรวจเช็กหรือสาเหตุเบื้องต้นก่อนเปลี่ยนสถานะ';
      }
    }
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // ตรวจสอบรหัส MFA 6 หลัก
  validateMfaCode(code) {
    if (!code || !/^\d{6}$/.test(code)) {
      return {
        isValid: false,
        error: 'กรุณากรอกรหัส OTP เป็นตัวเลข 6 หลักให้ครบถ้วน'
      };
    }
    return { isValid: true };
  }
};
