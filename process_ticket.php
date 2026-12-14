<?php
/**
 * process_ticket.php - ตัวจัดการรับข้อมูลแบบฟอร์มแจ้งซ่อมคอมพิวเตอร์ (Vanilla PHP)
 *
 * หน้าที่ของไฟล์นี้:
 * 1. รับข้อมูลจากแบบฟอร์มด้วยวิธี HTTP POST
 * 2. ตรวจสอบความถูกต้องของข้อมูลฝั่ง Server (Server-side Validation)
 * 3. แสดงผลข้อมูลที่ผู้ใช้ส่งมาอย่างปลอดภัยด้วย htmlspecialchars()
 *
 * หมายเหตุ: ไฟล์นี้ใช้สำหรับการรับและตรวจสอบข้อมูลเท่านั้น
 * ยังไม่มีการเชื่อมต่อฐานข้อมูล (MySQL) และไม่ได้บันทึกข้อมูลลงระบบจริง
 */

declare(strict_types=1);

// ตรวจสอบว่าเป็นการส่งข้อมูลแบบ POST หรือไม่
$isPost = ($_SERVER['REQUEST_METHOD'] === 'POST');

// ฟังก์ชันช่วยป้องกัน XSS เมื่อนำข้อความของผู้ใช้มาแสดงใน HTML
function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

// ฟังก์ชันช่วยทำความสะอาดช่องว่างหัว-ท้าย
function cleanInput(string $key): string
{
    return isset($_POST[$key]) ? trim((string) $_POST[$key]) : '';
}

$errors = [];
$data = [
    'clientName'   => '',
    'phone'        => '',
    'email'        => '',
    'deviceType'   => '',
    'brandModel'   => '',
    'serialNumber' => '',
    'location'     => '',
    'issue'        => '',
    'priority'     => '',
    'fileName'     => '',
    'fileSize'     => 0,
];

// รายการค่าที่อนุญาต (Whitelist) เพื่อป้องกันการปลอมแปลงค่าจากฝั่ง Client
$allowedDeviceTypes = [
    'Notebook',
    'PC Desktop',
    'All-in-One PC',
    'MacBook / Mac',
    'อุปกรณ์ต่อพ่วง',
];

$allowedPriorities = ['ปกติ', 'ด่วน', 'ด่วนมาก'];

if ($isPost) {
    // 1. รับค่าจาก $_POST
    $data['clientName']   = cleanInput('clientName');
    $data['phone']        = cleanInput('phone');
    $data['email']        = cleanInput('email');
    $data['deviceType']   = cleanInput('deviceType');
    $data['brandModel']   = cleanInput('brandModel');
    $data['serialNumber'] = cleanInput('serialNumber');
    $data['location']     = cleanInput('location');
    $data['issue']        = cleanInput('issue');
    $data['priority']     = cleanInput('priority');
    $data['fileName']     = cleanInput('fileName');
    $data['fileSize']     = isset($_POST['fileSize']) ? (int) $_POST['fileSize'] : 0;

    // 2. ตรวจสอบความถูกต้องฝั่ง Server (Server-side Validation)

    // ชื่อผู้แจ้งซ่อม: ต้องไม่ว่าง และยาวอย่างน้อย 2 ตัวอักษร
    if ($data['clientName'] === '' || mb_strlen($data['clientName'], 'UTF-8') < 2) {
        $errors['clientName'] = 'กรุณากรอกชื่อ-นามสกุลของผู้แจ้งซ่อม (อย่างน้อย 2 ตัวอักษร)';
    }

    // เบอร์โทรศัพท์ไทย: ลบช่องว่างและขีดกลาง แล้วต้องขึ้นต้นด้วย 0 และมี 9-10 หลัก
    $cleanPhone = preg_replace('/[\s-]+/', '', $data['phone']);
    if ($cleanPhone === '' || !preg_match('/^0\d{8,9}$/', $cleanPhone)) {
        $errors['phone'] = 'กรุณากรอกเบอร์โทรศัพท์ที่ติดต่อได้ (ตัวเลข 9-10 หลัก เช่น 0812345678)';
    }

    // อีเมล: ไม่บังคับกรอก แต่ถ้ากรอกต้องมีรูปแบบอีเมลที่ถูกต้อง
    if ($data['email'] !== '' && filter_var($data['email'], FILTER_VALIDATE_EMAIL) === false) {
        $errors['email'] = 'รูปแบบอีเมลไม่ถูกต้อง (เช่น user@company.co.th)';
    }

    // ประเภทอุปกรณ์: ต้องอยู่ในรายการที่กำหนด
    if ($data['deviceType'] === '' || !in_array($data['deviceType'], $allowedDeviceTypes, true)) {
        $errors['deviceType'] = 'กรุณาเลือกประเภทอุปกรณ์คอมพิวเตอร์ให้ถูกต้อง';
    }

    // Serial Number: ต้องไม่ว่าง และยาวอย่างน้อย 3 ตัวอักษร
    if ($data['serialNumber'] === '' || mb_strlen($data['serialNumber'], 'UTF-8') < 3) {
        $errors['serialNumber'] = 'กรุณาระบุ Serial Number หรือ Service Tag ของอุปกรณ์ (อย่างน้อย 3 ตัวอักษร)';
    }

    // สถานที่ตั้งอุปกรณ์: ต้องไม่ว่าง และยาวอย่างน้อย 3 ตัวอักษร
    if ($data['location'] === '' || mb_strlen($data['location'], 'UTF-8') < 3) {
        $errors['location'] = 'กรุณาระบุสถานที่ตั้งอุปกรณ์ (อย่างน้อย 3 ตัวอักษร)';
    }

    // รายละเอียดอาการเสีย: ต้องไม่ว่าง และยาวอย่างน้อย 8 ตัวอักษร
    if ($data['issue'] === '' || mb_strlen($data['issue'], 'UTF-8') < 8) {
        $errors['issue'] = 'กรุณาระบุอาการเสียอย่างชัดเจน (อย่างน้อย 8 ตัวอักษร)';
    }

    // ระดับความสำคัญ: ต้องอยู่ในรายการที่กำหนด
    if ($data['priority'] === '' || !in_array($data['priority'], $allowedPriorities, true)) {
        $errors['priority'] = 'กรุณาเลือกระดับความสำคัญของงานซ่อมให้ถูกต้อง';
    }

    // ตรวจสอบขนาดไฟล์แนบ (ถ้ามีส่งชื่อไฟล์มา ต้องไม่เกิน 10 MB)
    $maxFileBytes = 10 * 1024 * 1024;
    if ($data['fileSize'] < 0 || $data['fileSize'] > $maxFileBytes) {
        $errors['fileSize'] = 'ขนาดไฟล์แนบต้องไม่เกิน 10 MB';
    }
}

$isValidSubmission = ($isPost && empty($errors));
$receivedAt = date('Y-m-d H:i:s');
?>
<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>ผลการรับข้อมูลแจ้งซ่อม (PHP) | Computer Repair Tracking System</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Prompt:wght@400;500;600;700;800&family=Sarabun:wght@400;500;600;700&display=swap" rel="stylesheet">

  <!-- ใช้ CSS เดิมของโปรเจกต์เพื่อให้หน้าตาเหมือนเดิม -->
  <link rel="stylesheet" href="css/style.css" />
  <link rel="stylesheet" href="css/components.css" />
  <link rel="stylesheet" href="css/responsive.css" />
</head>
<body>

  <header class="simulation-disclaimer-banner">
    <div class="sim-banner-left">
      <span class="sim-tag">PHP Server Handler</span>
      <span>รับและตรวจสอบข้อมูลฝั่ง Server (ยังไม่มี Database)</span>
    </div>
  </header>

  <div class="kinetic-stream-bar"></div>

  <div class="device-wrapper">
    <div class="glass-ambient-orbs" aria-hidden="true">
      <div class="glass-orb glass-orb-blue"></div>
      <div class="glass-orb glass-orb-yellow"></div>
      <div class="glass-orb glass-orb-red"></div>
      <div class="glass-orb glass-orb-cyan"></div>
    </div>

    <header class="app-header">
      <div class="header-left">
        <a href="index.html" class="header-btn" title="กลับหน้าหลัก" style="text-decoration: none;">⬅️</a>
        <div class="header-title-wrapper">
          <h1 class="header-title">ระบบรับข้อมูลแจ้งซ่อม (PHP)</h1>
          <span class="header-role-sub">Server-Side Validation &amp; Preview</span>
        </div>
      </div>
    </header>

    <main class="app-content">
      <?php if (!$isPost): ?>
        <div class="card" style="text-align: center; padding: 28px 20px;">
          <div style="font-size: 44px; margin-bottom: 8px;">ℹ️</div>
          <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 8px;">
            ยังไม่มีข้อมูลที่ส่งมาจากแบบฟอร์ม
          </h2>
          <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 18px;">
            กรุณากรอกข้อมูลผ่านแบบฟอร์มแจ้งซ่อมในหน้าหลัก แล้วกดปุ่มยืนยันการแจ้งซ่อม
          </p>
          <a href="index.html" class="btn btn-primary btn-block" style="text-decoration: none;">
            🏠 กลับไปยังหน้าแบบฟอร์ม
          </a>
        </div>

      <?php elseif (!empty($errors)): ?>
        <div class="card">
          <div style="text-align: center; margin-bottom: 14px;">
            <div style="font-size: 42px; margin-bottom: 6px;">⚠️</div>
            <h2 style="font-size: 18px; font-weight: 800; color: var(--danger-color);">
              พบข้อมูลไม่ถูกต้องฝั่ง Server
            </h2>
            <p style="font-size: 13px; color: var(--text-secondary);">
              กรุณาตรวจสอบและแก้ไขข้อมูลต่อไปนี้ก่อนส่งอีกครั้ง
            </p>
          </div>

          <div class="card" style="background: rgba(254, 242, 242, 0.85); border-color: rgba(239, 68, 68, 0.35);">
            <ul style="margin: 0; padding-left: 20px; font-size: 13px; color: #b91c1c; line-height: 1.7;">
              <?php foreach ($errors as $errorMsg): ?>
                <li><?= e($errorMsg) ?></li>
              <?php endforeach; ?>
            </ul>
          </div>

          <div class="btn-group" style="margin-top: 16px;">
            <button type="button" class="btn btn-secondary" onclick="history.back()">
              ⬅️ ย้อนกลับไปแก้ไข
            </button>
            <a href="index.html" class="btn btn-primary" style="text-decoration: none;">
              🏠 กลับหน้าหลัก
            </a>
          </div>
        </div>

      <?php else: ?>
        <div class="card" style="padding: 24px 18px;">
          <div style="text-align: center; margin-bottom: 16px;">
            <div style="font-size: 48px; margin-bottom: 8px;">✅</div>
            <h2 style="font-size: 19px; font-weight: 800; color: var(--primary-dark); margin-bottom: 4px;">
              PHP ได้รับและตรวจสอบข้อมูลเรียบร้อยแล้ว
            </h2>
            <p style="font-size: 12.5px; color: var(--text-secondary);">
              โหมดทดสอบการทำงานฝั่ง Server (ข้อมูลนี้ยังไม่ได้บันทึกลงฐานข้อมูล)
            </p>
          </div>

          <div style="background: rgba(255, 255, 255, 0.7); padding: 14px; border-radius: var(--radius-md); font-size: 13px; line-height: 1.75; border: 1.5px solid rgba(255, 255, 255, 0.9);">
            <div><strong>เวลาที่ Server รับข้อมูล:</strong> <?= e($receivedAt) ?></div>
            <div><strong>ผู้แจ้งซ่อม:</strong> <?= e($data['clientName']) ?></div>
            <div><strong>เบอร์โทรศัพท์:</strong> <?= e($data['phone']) ?></div>
            <div><strong>อีเมล:</strong> <?= $data['email'] !== '' ? e($data['email']) : '-' ?></div>
            <div><strong>ประเภทอุปกรณ์:</strong> <?= e($data['deviceType']) ?></div>
            <div><strong>ยี่ห้อ / รุ่น:</strong> <?= $data['brandModel'] !== '' ? e($data['brandModel']) : '-' ?></div>
            <div><strong>Serial Number:</strong> <code><?= e($data['serialNumber']) ?></code></div>
            <div><strong>สถานที่ตั้งอุปกรณ์:</strong> <?= e($data['location']) ?></div>
            <div style="margin-top: 6px; padding-top: 6px; border-top: 1px dashed rgba(203, 213, 225, 0.8);">
              <strong>อาการเสีย:</strong>
              <div style="color: var(--text-secondary); margin-top: 2px;"><?= nl2br(e($data['issue'])) ?></div>
            </div>
            <div style="margin-top: 6px;"><strong>ระดับความสำคัญ:</strong> <?= e($data['priority']) ?></div>
            <?php if ($data['fileName'] !== ''): ?>
              <div>
                <strong>ไฟล์แนบ (ชื่อไฟล์ที่ส่งมา):</strong>
                📎 <?= e($data['fileName']) ?> (<?= number_format($data['fileSize'] / 1024, 0) ?> KB)
              </div>
            <?php endif; ?>
          </div>

          <div class="btn-group" style="margin-top: 18px;">
            <a href="index.html" class="btn btn-primary btn-block" style="text-decoration: none;">
              🏠 กลับไปยังหน้าหลัก
            </a>
          </div>
        </div>
      <?php endif; ?>
    </main>
  </div>

</body>
</html>
