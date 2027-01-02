<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>لوحة المدير العام - مجمع الإمام البخاري القرآني بأبها</title>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary: #0369a1;
            --secondary: #0284c7;
            --accent: #e0f2fe;
            --sky-tint: #f0f9ff;
            --success: #15803d;
            --danger: #e63946;
            --warning: #b45309;
            --dark: #1e293b;
            --gray: #64748b;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Cairo', sans-serif; }
        html, body { width: 100%; max-width: 100%; overflow-x: hidden; }
        body {
            background: linear-gradient(135deg, #bae6fd 0%, #e0f2fe 55%, #f0f9ff 100%);
            color: var(--dark);
            min-height: 100vh;
            padding: 18px;
            position: relative;
        }
        body::before {
            content: "";
            position: fixed;
            inset: 0;
            background-image: url('لوقو البخاري.jpeg');
            background-repeat: no-repeat;
            background-position: center;
            background-size: min(460px, 75vw);
            opacity: 0.08;
            pointer-events: none;
            z-index: 0;
        }

        .container { width: 100%; max-width: 1180px; margin: 0 auto; position: relative; z-index: 1; }

        .header {
            background: #ffffff; border: 1px solid #bae6fd; border-radius: 20px;
            padding: 16px 20px; box-shadow: 0 12px 30px rgba(3, 105, 161, 0.12);
            display: flex; justify-content: space-between; align-items: center;
            gap: 12px; flex-wrap: wrap; margin-bottom: 18px;
        }
        .brand { display: flex; align-items: center; gap: 12px; min-width: 0; }
        .brand img {
            width: 60px; height: 60px; border-radius: 15px;
            object-fit: cover; border: 2px solid var(--accent); background: #fff; flex-shrink: 0;
        }
        .brand h1 { font-size: clamp(1.05rem, 2.5vw, 1.35rem); font-weight: 900; color: var(--primary); }
        .brand p { font-size: 0.85rem; color: var(--gray); font-weight: 600; }

        .btn {
            background: var(--primary); color: #fff; border: none;
            padding: 9px 14px; border-radius: 10px; font-weight: 700; font-size: 0.88rem;
            cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
            text-decoration: none; transition: 0.2s; white-space: nowrap; max-width: 100%;
        }
        .btn:hover:not(:disabled) { background: var(--secondary); }
        .btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .btn-outline { background: var(--sky-tint); color: var(--primary); border: 1.5px solid #bae6fd; }
        .btn-outline:hover:not(:disabled) { background: var(--accent); }
        .btn-success { background: var(--success); }
        .btn-danger { background: var(--danger); }
        .btn-warning { background: var(--warning); color: #fff; }
        .btn-info { background: #0284c7; color: #fff; }
        .btn-sm { padding: 5px 10px; font-size: 0.78rem; }

        .stats-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
            gap: 12px; margin-bottom: 18px;
        }
        .stat-card {
            background: #fff; border: 1px solid #bae6fd; border-radius: 16px;
            padding: 16px; box-shadow: 0 8px 20px rgba(3, 105, 161, 0.08);
        }
        .stat-card .label { font-size: 0.85rem; color: var(--gray); font-weight: 700; }
        .stat-card .value { font-size: 1.65rem; font-weight: 900; color: var(--primary); margin-top: 4px; }

        .mini-stats {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
            gap: 10px; margin-bottom: 14px;
        }
        .mini-stat {
            background: var(--sky-tint); border: 1px solid #bae6fd; border-radius: 12px;
            padding: 12px; text-align: center;
        }
        .mini-stat .k { font-size: 0.82rem; color: var(--gray); font-weight: 700; }
        .mini-stat .v { font-size: 1.35rem; font-weight: 900; color: var(--primary); margin-top: 2px; }

        .status-banner {
            background: #fff; border: 1px solid #bae6fd; border-radius: 12px;
            padding: 10px 14px; margin-bottom: 16px; font-size: 0.9rem; font-weight: 700;
            color: var(--primary); display: none;
        }
        .status-banner.show { display: block; }
        .status-banner.error { color: var(--danger); border-color: #fecaca; background: #fef2f2; }
        .status-banner.success { color: var(--success); border-color: #bbf7d0; background: #f0fdf4; }

        .accordion-item {
            background: #fff; border: 1px solid #bae6fd; border-radius: 18px;
            box-shadow: 0 10px 24px rgba(3, 105, 161, 0.09);
            margin-bottom: 14px; overflow: hidden;
        }
        .accordion-header {
            width: 100%; background: #fff; border: none; padding: 16px 20px;
            display: flex; justify-content: space-between; align-items: center;
            cursor: pointer; text-align: right; font-size: 1.05rem;
            font-weight: 800; color: var(--primary); transition: 0.2s;
        }
        .accordion-header:hover { background: var(--sky-tint); }
        .accordion-title { display: flex; align-items: center; gap: 10px; }
        .accordion-arrow { transition: transform 0.25s ease; color: var(--secondary); }
        .accordion-item.open .accordion-arrow { transform: rotate(180deg); }
        .accordion-body { display: none; padding: 0 20px 20px; border-top: 1px solid var(--accent); animation: fadeIn 0.25s ease; }
        .accordion-item.open .accordion-body { display: block; padding-top: 18px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }

        .form-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
        .form-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
        .form-group { margin-bottom: 12px; min-width: 0; }
        .form-group.full-page-field { grid-column: 1 / -1; width: 100%; }
        .form-group label { display: block; margin-bottom: 5px; font-weight: 700; font-size: 0.88rem; }
        .form-control {
            width: 100%; max-width: 100%; padding: 10px 12px; border: 2px solid #cbd5e1;
            border-radius: 10px; background: var(--sky-tint); font-size: 0.92rem;
        }
        .form-control:focus { outline: none; border-color: var(--secondary); background: #fff; }
        .hidden { display: none !important; }

        .table-wrap { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; border-radius: 12px; border: 1px solid #e2e8f0; }
        table { width: 100%; border-collapse: collapse; min-width: 780px; }
        th, td {
            padding: 11px 10px; border-bottom: 1px solid #e2e8f0;
            text-align: right; font-size: 0.88rem; vertical-align: middle;
        }
        th { background: var(--sky-tint); color: var(--primary); font-weight: 800; white-space: nowrap; }

        .badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; white-space: nowrap; }
        .badge-pending { background: #fef3c7; color: var(--warning); }
        .badge-approved { background: #dcfce7; color: var(--success); }
        .badge-rejected { background: #fee2e2; color: var(--danger); }
        .badge-not-started { background: var(--accent); color: var(--primary); }
        .badge-gray { background: #e2e8f0; color: var(--dark); }

        .holiday-box {
            background: var(--sky-tint); border: 1.5px solid #bae6fd;
            border-radius: 14px; padding: 16px; margin-bottom: 14px;
        }
        .holiday-box h3 { font-size: 1rem; color: var(--primary); margin-bottom: 10px; }
        .calendar-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; gap: 8px; }
        .calendar-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; text-align: center; }
        .cal-day-name { font-size: 0.78rem; font-weight: 800; color: var(--primary); padding: 6px 2px; }
        .cal-day-name.weekend-name { opacity: 0.45; }
        .cal-cell {
            padding: 8px 4px; border-radius: 9px; font-size: 0.85rem; font-weight: 700;
            background: #fff; border: 1px solid #cbd5e1; cursor: pointer; transition: 0.15s; user-select: none;
        }
        .cal-cell:hover:not(.empty) { border-color: var(--secondary); background: var(--accent); }
        .cal-cell.empty { background: transparent; border-color: transparent; cursor: default; }
        .cal-cell.weekend-transparent { opacity: 0.35; background: #f8fafc; }
        .cal-cell.selected { background: var(--primary) !important; color: #fff !important; opacity: 1 !important; border-color: var(--primary); }
        .cal-cell.in-range { background: #bae6fd !important; color: var(--primary) !important; opacity: 1 !important; }

        .toolbar { display: flex; gap: 10px; flex-wrap: wrap; align-items: flex-end; margin-bottom: 14px; }
        .inline-msg { margin-top: 8px; font-size: 0.88rem; font-weight: 700; color: var(--primary); }
        .inline-msg.success { color: var(--success); }
        .inline-msg.error { color: var(--danger); }

        .modal-backdrop {
            position: fixed; inset: 0; background: rgba(15, 23, 42, 0.45);
            display: none; align-items: center; justify-content: center; padding: 16px; z-index: 50;
        }
        .modal-backdrop.open { display: flex; }
        .modal-card {
            width: 100%; max-width: 460px; background: #fff; border-radius: 18px;
            border: 1px solid #bae6fd; padding: 20px; box-shadow: 0 20px 45px rgba(3, 105, 161, 0.25);
        }
        .modal-card h3 { color: var(--primary); font-size: 1.1rem; margin-bottom: 12px; }

        @media (max-width: 700px) {
            body { padding: 12px; }
            .form-grid-2, .form-grid-3 { grid-template-columns: 1fr; }
            .header { padding: 14px; }
            .accordion-header { padding: 14px 16px; font-size: 0.98rem; }
            .accordion-body { padding: 0 14px 16px; }
            .accordion-item.open .accordion-body { padding-top: 14px; }
        }
    </style>

    <!-- إيقاف سجل الأخطاء نهائياً -->
    <script>
        (function () {
            const noop = function () {};
            if (window.console) {
                console.log = noop; console.info = noop; console.warn = noop;
                console.error = noop; console.debug = noop;
            }
            window.onerror = function () { return true; };
            window.addEventListener('unhandledrejection', function (e) {
                if (e && typeof e.preventDefault === 'function') e.preventDefault();
            });
        })();
    </script>

    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script src="config.js"></script>
    <script src="storage.js"></script>
</head>
<body>
    <div class="container">
        <header class="header">
            <div class="brand">
                <img src="لوقو البخاري.jpeg" alt="لوقو مجمع الإمام البخاري">
                <div>
                    <h1>لوحة المدير العام — مجمع الإمام البخاري القرآني بأبها</h1>
                    <p id="manager-subtitle">الإدارة العامة للنظام</p>
                </div>
            </div>
            <button type="button" class="btn btn-danger" onclick="logoutManager()">
                <i class="fa-solid fa-right-from-bracket"></i> خروج
            </button>
        </header>

        <div id="global-status" class="status-banner"></div>

        <!-- الإحصاءات (بدون المدير العام والأدمن في حضور/غياب الموظفين) -->
        <section class="stats-grid">
            <div class="stat-card">
                <div class="label">حضور الموظفين اليوم</div>
                <div class="value" id="stat-staff-present">0</div>
            </div>
            <div class="stat-card">
                <div class="label">غياب / لم يبدأ الدوام</div>
                <div class="value" id="stat-staff-absent">0</div>
            </div>
            <div class="stat-card">
                <div class="label">إجمالي الطلاب</div>
                <div class="value" id="stat-students-count">0</div>
            </div>
            <div class="stat-card">
                <div class="label">طلبات التسجيل الجديدة</div>
                <div class="value" id="stat-pending-requests">0</div>
            </div>
        </section>

        <!-- قسم معالجة التنبيهات واستعادة كلمة المرور (إضافة جديدة) -->
        <section id="auth-notify-panel" style="margin: 20px 0; padding: 16px; border: 1px solid #ddd; border-radius: 10px; background: #fff;">
            <h3 style="margin-top: 0;">أدوات التنبيهات واستعادة كلمة المرور</h3>

            <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 12px;">
                <button type="button" onclick="handleRunNotifications(true)">معاينة طابور التنبيهات (تجريبي)</button>
                <button type="button" onclick="handleRunNotifications(false)">تشغيل وإرسال طابور التنبيهات</button>
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center;">
                <input type="email" id="resetTargetEmail" placeholder="البريد الإلكتروني للمستهدف" style="padding: 8px; min-width: 240px;" />
                <select id="resetTargetType" style="padding: 8px;">
                    <option value="staff">موظف (staff)</option>
                    <option value="guardian">ولي أمر (guardian)</option>
                </select>
                <button type="button" onclick="handleCreateResetRequest()">إنشاء طلب استعادة كلمة مرور</button>
            </div>

            <pre id="authNotifyResult" style="margin-top: 12px; padding: 10px; background: #f7f7f7; border-radius: 6px; overflow: auto; display: none;"></pre>
        </section>

        <!-- 1) سجل البحث عن بيانات طالب + التصدير -->
        <section class="accordion-item" id="sec-search">
            <button type="button" class="accordion-header" onclick="toggleAccordion('sec-search')">
                <span class="accordion-title"><i class="fa-solid fa-magnifying-glass"></i> سجل البحث عن بيانات طالب وتصدير البيانات (Google Sheets)</span>
                <i class="fa-solid fa-chevron-down accordion-arrow"></i>
            </button>
            <div class="accordion-body">
                <div class="toolbar">
                    <div style="flex: 2; min-width: 190px;">
                        <label style="display:block;font-size:0.85rem;font-weight:700;margin-bottom:5px;">بحث بالاسم أو الهوية أو الجوال</label>
                        <input type="text" id="search-student-input" class="form-control" oninput="filterStudentsTable()">
                    </div>
                    <div style="flex: 1; min-width: 180px;">
                        <label style="display:block;font-size:0.85rem;font-weight:700;margin-bottom:5px;">اختر الحلقة</label>
                        <select id="search-circle-select" class="form-control" onchange="filterStudentsTable()">
                            <option value="all">اختر الحلقة (الكل)</option>
                        </select>
                    </div>
                    <button type="button" class="btn btn-success" onclick="exportStudentsToSheet('circle')">
                        <i class="fa-solid fa-file-excel"></i> تصدير الحلقة
                    </button>
                    <button type="button" class="btn" onclick="exportStudentsToSheet('all')">
                        <i class="fa-solid fa-table"></i> تصدير كل المجمع
                    </button>
                </div>
                <div class="form-group full-page-field">
                    <label for="search-student-password">كلمة المرور</label>
                    <input type="password" id="search-student-password" class="form-control" style="width:100%;">
                </div>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>اسم الطالب</th>
                                <th>الهوية / الإقامة</th>
                                <th>جوال ولي الأمر</th>
                                <th>الحلقة</th>
                                <th>الجنسية</th>
                                <th>الحالة النفسية</th>
                                <th>الحالة الصحية</th>
                            </tr>
                        </thead>
                        <tbody id="students-search-tbody">
                            <tr><td colspan="7" style="text-align:center;">لا توجد بيانات معروضة حالياً.</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- 2) إضافة طالب جديد -->
        <section class="accordion-item" id="sec-add-student">
            <button type="button" class="accordion-header" onclick="toggleAccordion('sec-add-student')">
                <span class="accordion-title"><i class="fa-solid fa-user-plus"></i> إضافة طالب جديد</span>
                <i class="fa-solid fa-chevron-down accordion-arrow"></i>
            </button>
            <div class="accordion-body">
                <form id="manager-add-student-form" onsubmit="handleManagerAddStudent(event)">
                    <div class="form-grid-3">
                        <div class="form-group">
                            <label for="ms-full-name">اسم الطالب</label>
                            <input type="text" id="ms-full-name" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label for="ms-id-number">رقم الهوية / الإقامة</label>
                            <input type="text" id="ms-id-number" class="form-control" inputmode="numeric" maxlength="10" required>
                        </div>
                        <div class="form-group">
                            <label for="ms-guardian-phone">رقم ولي أمر الطالب</label>
                            <input type="tel" id="ms-guardian-phone" class="form-control" inputmode="tel" maxlength="15" required>
                        </div>
                        <div class="form-group">
                            <label for="ms-nationality">الجنسية</label>
                            <input type="text" id="ms-nationality" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label for="ms-grade">المرحلة الدراسية</label>
                            <input type="text" id="ms-grade" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label for="ms-birth-date">تاريخ الميلاد</label>
                            <input type="date" id="ms-birth-date" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label for="ms-circle-select">الحلقة المنضم إليها الطالب</label>
                            <select id="ms-circle-select" class="form-control" required>
                                <option value="">اختر الحلقة...</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="ms-family-status">حالة الطالب الأسرية</label>
                            <input type="text" id="ms-family-status" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label for="ms-email">البريد الإلكتروني</label>
                            <input type="email" id="ms-email" class="form-control" required>
                        </div>
                        <div class="form-group full-page-field">
                            <label for="ms-password">كلمة المرور</label>
                            <input type="password" id="ms-password" class="form-control" style="width:100%;">
                        </div>
                    </div>
                    <div class="form-grid-2">
                        <div class="form-group">
                            <label for="ms-psych-status">حالة الطالب النفسية</label>
                            <select id="ms-psych-status" class="form-control" onchange="toggleOther('psych')" required>
                                <option value="">اختر...</option>
                                <option value="سليم">سليم</option>
                                <option value="أخرى">أخرى</option>
                            </select>
                            <input type="text" id="ms-psych-other" class="form-control hidden" style="margin-top:8px;">
                        </div>
                        <div class="form-group">
                            <label for="ms-health-status">حالة الطالب الصحية</label>
                            <select id="ms-health-status" class="form-control" onchange="toggleOther('health')" required>
                                <option value="">اختر...</option>
                                <option value="سليم">سليم</option>
                                <option value="أخرى">أخرى</option>
                            </select>
                            <input type="text" id="ms-health-other" class="form-control hidden" style="margin-top:8px;">
                        </div>
                    </div>
                    <button type="submit" class="btn"><i class="fa-solid fa-plus"></i> حفظ وإضافة الطالب</button>
                    <div id="ms-status" class="inline-msg"></div>
                </form>
            </div>
        </section>

        <!-- 3) إدارة الموظفين والمعلمين (إضافة وتعديل) -->
        <section class="accordion-item" id="sec-staff">
            <button type="button" class="accordion-header" onclick="toggleAccordion('sec-staff')">
                <span class="accordion-title"><i class="fa-solid fa-users-gear"></i> إدارة الموظفين والمعلمين (إضافة وتعديل)</span>
                <i class="fa-solid fa-chevron-down accordion-arrow"></i>
            </button>
            <div class="accordion-body">
                <div class="form-grid-3">
                    <div class="form-group">
                        <label for="emp-fullname">الاسم الشخصي للموظف / المعلم</label>
                        <input type="text" id="emp-fullname" class="form-control">
                    </div>
                    <div class="form-group">
                        <label for="emp-username">اسم المستخدم / المعرف الوظيفي (للدخول)</label>
                        <input type="text" id="emp-username" class="form-control">
                    </div>
                    <div class="form-group">
                        <label for="emp-email">البريد الإلكتروني</label>
                        <input type="email" id="emp-email" class="form-control" placeholder="example@bukhari.edu.sa">
                    </div>
                </div>
                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="emp-password">كلمة المرور</label>
                        <input type="password" id="emp-password" class="form-control">
                    </div>
                    <div class="form-group">
                        <label for="emp-role">الصلاحية / الدور</label>
                        <select id="emp-role" class="form-control">
                            <option value="معلم">معلم</option>
                            <option value="إداري">إداري</option>
                            <option value="مشرف حلقة">مشرف حلقة</option>
                            <option value="مدير عام">مدير عام</option>
                        </select>
                    </div>
                </div>
                <button type="button" class="btn" onclick="addNewEmployee()">
                    <i class="fa-solid fa-user-plus"></i> حفظ وإتاحة الدخول للموظف
                </button>
                <div id="staff-status" class="inline-msg"></div>

                <hr style="margin: 18px 0; border: 0; border-top: 1px solid #e2e8f0;">

                <h4 style="color: var(--primary); margin-bottom: 10px; font-size: 0.98rem;">قائمة الموظفين المسجلين في النظام:</h4>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>الاسم الشخصي</th>
                                <th>اسم المستخدم</th>
                                <th>البريد الإلكتروني</th>
                                <th>كلمة المرور</th>
                                <th>الحالة / الدور</th>
                                <th>الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody id="employees-table-body">
                            <tr><td colspan="6" style="text-align:center;">جاري التحميل...</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- 4) إدارة حلقات المجمع (إضافة وتعديل وربط بالشيخ) -->
        <section class="accordion-item" id="sec-circles">
            <button type="button" class="accordion-header" onclick="toggleAccordion('sec-circles')">
                <span class="accordion-title"><i class="fa-solid fa-building-columns"></i> إدارة حلقات المجمع (إضافة وتعديل وربط بالشيخ)</span>
                <i class="fa-solid fa-chevron-down accordion-arrow"></i>
            </button>
            <div class="accordion-body">
                <div class="form-grid-2">
                    <div class="form-group">
                        <label for="ring-name-input">اسم الحلقة الجديدة</label>
                        <input type="text" id="ring-name-input" class="form-control">
                    </div>
                    <div class="form-group">
                        <label for="ring-teacher-input">الشيخ / المعلم المسؤول (اختر معلم أو اكتب معرّفه الوظيفي)</label>
                        <input type="text" id="ring-teacher-input" list="teachers-datalist" class="form-control">
                        <datalist id="teachers-datalist"></datalist>
                    </div>
                </div>
                <button type="button" class="btn" onclick="addNewRing()">
                    <i class="fa-solid fa-plus"></i> إضافة الحلقة وربطها بالشيخ
                </button>
                <div id="circle-status" class="inline-msg"></div>

                <hr style="margin: 18px 0; border: 0; border-top: 1px solid #e2e8f0;">

                <h4 style="color: var(--primary); margin-bottom: 10px; font-size: 0.98rem;">قائمة الحلقات في المجمع:</h4>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>اسم الحلقة</th>
                                <th>المعلم المسؤول</th>
                                <th>الخيارات والإجراءات</th>
                            </tr>
                        </thead>
                        <tbody id="rings-table-body">
                            <tr><td colspan="3" style="text-align:center;">جاري التحميل...</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- 5) الإجازة -->
        <section class="accordion-item" id="sec-holidays">
            <button type="button" class="accordion-header" onclick="toggleAccordion('sec-holidays')">
                <span class="accordion-title"><i class="fa-solid fa-calendar-xmark"></i> الإجازة</span>
                <i class="fa-solid fa-chevron-down accordion-arrow"></i>
            </button>
            <div class="accordion-body">
                <div class="holiday-box">
                    <h3><i class="fa-solid fa-sun"></i> إجازة يومية للكل</h3>
                    <button type="button" class="btn btn-warning" onclick="setDailyHolidayToday()">
                        <i class="fa-solid fa-calendar-check"></i> اليوم إجازة (<span id="today-date-label"></span>)
                    </button>
                    <div id="daily-holiday-msg" class="inline-msg"></div>
                </div>

                <div class="holiday-box">
                    <h3><i class="fa-solid fa-calendar-days"></i> إجازة مطولة (تبدأ وتنتهي)</h3>
                    <div class="form-grid-2" style="margin-bottom:12px;">
                        <div class="form-group">
                            <label>تاريخ البداية</label>
                            <input type="date" id="long-holiday-start" class="form-control" onchange="renderHolidayCalendar()">
                        </div>
                        <div class="form-group">
                            <label>تاريخ النهاية</label>
                            <input type="date" id="long-holiday-end" class="form-control" onchange="renderHolidayCalendar()">
                        </div>
                    </div>
                    <div class="calendar-header">
                        <button type="button" class="btn btn-outline btn-sm" onclick="changeCalMonth(-1)">الشهر السابق</button>
                        <strong id="cal-month-title" style="color:var(--primary);"></strong>
                        <button type="button" class="btn btn-outline btn-sm" onclick="changeCalMonth(1)">الشهر التالي</button>
                    </div>
                    <div class="calendar-grid" id="holiday-calendar-grid"></div>
                    <div style="margin-top:12px;">
                        <button type="button" class="btn" onclick="saveLongHoliday()">
                            <i class="fa-solid fa-floppy-disk"></i> اعتماد الإجازة المطولة
                        </button>
                    </div>
                    <div id="long-holiday-msg" class="inline-msg"></div>
                </div>
            </div>
        </section>

        <!-- 6) حضور وغياب الموظفين -->
        <section class="accordion-item" id="sec-staff-attendance">
            <button type="button" class="accordion-header" onclick="toggleAccordion('sec-staff-attendance')">
                <span class="accordion-title"><i class="fa-solid fa-clipboard-user"></i> حضور وغياب الموظفين</span>
                <i class="fa-solid fa-chevron-down accordion-arrow"></i>
            </button>
            <div class="accordion-body">
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>الاسم</th>
                                <th>الدور</th>
                                <th>وقت الحضور</th>
                                <th>الحالة</th>
                            </tr>
                        </thead>
                        <tbody id="staff-attendance-tbody">
                            <tr><td colspan="4" style="text-align:center;">جاري التحميل...</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- 7) الطلاب المسجلين لاختبار المرحلية -->
        <section class="accordion-item" id="sec-stages">
            <button type="button" class="accordion-header" onclick="toggleAccordion('sec-stages')">
                <span class="accordion-title"><i class="fa-solid fa-graduation-cap"></i> الطلاب المسجلين لاختبار المرحلية</span>
                <i class="fa-solid fa-chevron-down accordion-arrow"></i>
            </button>
            <div class="accordion-body">
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>اسم الطالب</th>
                                <th>الهوية / الإقامة</th>
                                <th>الحلقة</th>
                                <th>المرحلة</th>
                                <th>الحالة</th>
                            </tr>
                        </thead>
                        <tbody id="stages-tbody">
                            <tr><td colspan="5" style="text-align:center;">جاري التحميل...</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- 8) عدد حضور وغياب الطلاب لليوم -->
        <section class="accordion-item" id="sec-students-attendance">
            <button type="button" class="accordion-header" onclick="toggleAccordion('sec-students-attendance')">
                <span class="accordion-title"><i class="fa-solid fa-user-check"></i> عدد حضور وغياب الطلاب لليوم</span>
                <i class="fa-solid fa-chevron-down accordion-arrow"></i>
            </button>
            <div class="accordion-body">
                <div class="mini-stats">
                    <div class="mini-stat">
                        <div class="k">عدد الحضور اليوم</div>
                        <div class="v" id="st-att-present-count" style="color:var(--success);">0</div>
                    </div>
                    <div class="mini-stat">
                        <div class="k">عدد الغياب اليوم</div>
                        <div class="v" id="st-att-absent-count" style="color:var(--danger);">0</div>
                    </div>
                    <div class="mini-stat">
                        <div class="k">نسبة الحضور اليوم</div>
                        <div class="v" id="st-att-rate">0%</div>
                    </div>
                </div>
                <div class="toolbar">
                    <div style="flex:1;min-width:180px;">
                        <label style="display:block;font-size:0.85rem;font-weight:700;margin-bottom:5px;">تصفية حسب الحلقة</label>
                        <select id="st-att-circle-filter" class="form-control" onchange="renderStudentsAttendanceSection()">
                            <option value="all">كل الحلقات</option>
                        </select>
                    </div>
                    <div style="flex:1;min-width:180px;">
                        <label style="display:block;font-size:0.85rem;font-weight:700;margin-bottom:5px;">تصفية حسب الحالة</label>
                        <select id="st-att-status-filter" class="form-control" onchange="renderStudentsAttendanceSection()">
                            <option value="all">الكل</option>
                            <option value="present">حاضر</option>
                            <option value="absent">غائب</option>
                        </select>
                    </div>
                </div>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>اسم الطالب</th>
                                <th>الحلقة</th>
                                <th>التاريخ</th>
                                <th>الحالة</th>
                            </tr>
                        </thead>
                        <tbody id="students-attendance-tbody">
                            <tr><td colspan="4" style="text-align:center;">جاري التحميل...</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- 9) السداد: عدد الطلاب المسددين وغير المسددين -->
        <section class="accordion-item" id="sec-payments">
            <button type="button" class="accordion-header" onclick="toggleAccordion('sec-payments')">
                <span class="accordion-title"><i class="fa-solid fa-money-check-dollar"></i> السداد — عدد الطلاب المسددين وغير المسددين</span>
                <i class="fa-solid fa-chevron-down accordion-arrow"></i>
            </button>
            <div class="accordion-body">
                <div class="mini-stats">
                    <div class="mini-stat">
                        <div class="k">عدد الطلاب المسددين</div>
                        <div class="v" id="pay-paid-count" style="color:var(--success);">0</div>
                    </div>
                    <div class="mini-stat">
                        <div class="k">عدد الطلاب غير المسددين</div>
                        <div class="v" id="pay-unpaid-count" style="color:var(--danger);">0</div>
                    </div>
                    <div class="mini-stat">
                        <div class="k">نسبة السداد</div>
                        <div class="v" id="pay-rate">0%</div>
                    </div>
                </div>
                <div class="toolbar">
                    <div style="flex:1;min-width:180px;">
                        <label style="display:block;font-size:0.85rem;font-weight:700;margin-bottom:5px;">تصفية حسب حالة السداد</label>
                        <select id="pay-status-filter" class="form-control" onchange="renderPaymentsSection()">
                            <option value="all">الكل</option>
                            <option value="paid">مسدد</option>
                            <option value="unpaid">غير مسدد</option>
                        </select>
                    </div>
                </div>
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>اسم الطالب</th>
                                <th>الهوية / الإقامة</th>
                                <th>الحلقة</th>
                                <th>حالة السداد</th>
                                <th>الإجراء</th>
                            </tr>
                        </thead>
                        <tbody id="payments-tbody">
                            <tr><td colspan="5" style="text-align:center;">جاري التحميل...</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- 10) طلبات تسجيل الطلاب الجدد -->
        <section class="accordion-item" id="sec-requests">
            <button type="button" class="accordion-header" onclick="toggleAccordion('sec-requests')">
                <span class="accordion-title"><i class="fa-solid fa-inbox"></i> طلبات تسجيل الطلاب الجدد</span>
                <i class="fa-solid fa-chevron-down accordion-arrow"></i>
            </button>
            <div class="accordion-body">
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>اسم الطالب</th>
                                <th>الهوية / الإقامة</th>
                                <th>جوال ولي الأمر</th>
                                <th>الحالة</th>
                                <th>الإجراء</th>
                            </tr>
                        </thead>
                        <tbody id="requests-tbody">
                            <tr><td colspan="5" style="text-align:center;">جاري التحميل...</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- 11) رسائل أولياء الأمور -->
        <section class="accordion-item" id="sec-parent-messages">
            <button type="button" class="accordion-header" onclick="toggleAccordion('sec-parent-messages')">
                <span class="accordion-title"><i class="fa-solid fa-envelope"></i> رسائل أولياء الأمور</span>
                <i class="fa-solid fa-chevron-down accordion-arrow"></i>
            </button>
            <div class="accordion-body">
                <div class="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>ولي الأمر / الطالب</th>
                                <th>الرسالة</th>
                                <th>الرد</th>
                                <th>الإجراء</th>
                            </tr>
                        </thead>
                        <tbody id="parent-messages-tbody">
                            <tr><td colspan="4" style="text-align:center;">جاري التحميل...</td></tr>
                        </tbody>
                    </table>
                </div>
                <div id="parent-messages-msg" class="inline-msg"></div>
            </div>
        </section>
    </div>

    <!-- نافذة قبول الطلب وإسناد الحلقة -->
    <div id="approve-modal" class="modal-backdrop">
        <div class="modal-card">
            <h3>قبول الطلب وإسناد الحلقة</h3>
            <p id="approve-student-name" style="font-size:0.92rem;font-weight:700;margin-bottom:10px;"></p>
            <div class="form-group">
                <label for="approve-circle-select">اختر الحلقة المنضم إليها الطالب</label>
                <select id="approve-circle-select" class="form-control"></select>
            </div>
            <div style="display:flex;gap:8px;justify-content:flex-end;">
                <button type="button" class="btn btn-success" onclick="confirmApproveRequest()">تأكيد القبول</button>
                <button type="button" class="btn btn-outline" onclick="closeApproveModal()">إلغاء</button>
            </div>
        </div>
    </div>

    <!-- نافذة تعديل بيانات الموظف -->
    <div id="edit-emp-modal" class="modal-backdrop">
        <div class="modal-card">
            <h3>تعديل بيانات الموظف / المعلم</h3>
            <div class="form-group">
                <label for="edit-emp-fullname">الاسم الشخصي</label>
                <input type="text" id="edit-emp-fullname" class="form-control">
            </div>
            <div class="form-group">
                <label for="edit-emp-username">اسم المستخدم / المعرف الوظيفي</label>
                <input type="text" id="edit-emp-username" class="form-control">
            </div>
            <div class="form-group">
                <label for="edit-emp-email">البريد الإلكتروني</label>
                <input type="email" id="edit-emp-email" class="form-control" placeholder="example@bukhari.edu.sa">
            </div>
            <div class="form-group">
                <label for="edit-emp-role">الصلاحية / الدور</label>
                <select id="edit-emp-role" class="form-control">
                    <option value="معلم">معلم</option>
                    <option value="إداري">إداري</option>
                    <option value="مشرف حلقة">مشرف حلقة</option>
                    <option value="مدير عام">مدير عام</option>
                </select>
            </div>
            <div style="display:flex;gap:8px;justify-content:flex-end;">
                <button type="button" class="btn btn-success" onclick="saveEditEmployeeModal()">حفظ التعديل</button>
                <button type="button" class="btn btn-outline" onclick="closeEditEmpModal()">إلغاء</button>
            </div>
        </div>
    </div>

    <script>
        (function () {
            'use strict';

            let sbClient = null;
            let cloudStorage = null;
            let allCircles = [];
            let allStudents = [];
            let allStaff = [];
            let allRequests = [];
            let allParentMessages = [];
            let stageStudents = [];
            let todayStudentAttendance = [];
            let pendingApproveId = null;
            let editingEmpIndex = null;
            let calDate = new Date();
            let selectingStart = true;

            function getSupabaseClient() {
                if (sbClient) return sbClient;
                if (window.bukhariSupabase) { sbClient = window.bukhariSupabase; return sbClient; }
                const cfg = window.BUKHARI_SUPABASE_CONFIG || {};
                if (cfg.url && cfg.anonKey && window.supabase && typeof window.supabase.createClient === 'function') {
                    sbClient = window.supabase.createClient(cfg.url, cfg.anonKey);
                    window.bukhariSupabase = sbClient;
                    return sbClient;
                }
                return null;
            }

            function initCloudStorage() {
                if (cloudStorage) return cloudStorage;
                const sb = getSupabaseClient();
                if (sb && typeof createBukhariStorage === 'function') {
                    try { cloudStorage = createBukhariStorage(sb); return cloudStorage; } catch {}
                }
                return null;
            }

            function arRoleToDbRole(arRole) {
                const r = String(arRole || '').trim().toLowerCase();
                if (['admin', 'general_manager', 'gm', 'مدير عام', 'manager', 'أدمن'].includes(r)) return 'admin';
                if (['supervisor', 'إداري'].includes(r)) return 'supervisor';
                if (['monitor', 'مشرف حلقة', 'مشرف'].includes(r)) return 'monitor';
                return 'teacher';
            }

            function dbRoleToArRole(dbRole) {
                const r = String(dbRole || '').trim().toLowerCase();
                if (r === 'admin' || r === 'general_manager' || r === 'gm' || r === 'مدير عام') return 'مدير عام';
                if (r === 'supervisor' || r === 'إداري') return 'إداري';
                if (r === 'monitor' || r === 'مشرف حلقة' || r === 'مشرف') return 'مشرف حلقة';
                if (r === 'teacher' || r === 'معلم') return 'معلم';
                return dbRole || 'معلم';
            }

            function getTodayIso() {
                const d = new Date();
                return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            }

            function escapeHtml(v) {
                const d = document.createElement('div');
                d.textContent = String(v ?? '');
                return d.innerHTML;
            }

            function setGlobalStatus(msg, type) {
                const el = document.getElementById('global-status');
                if (!el) return;
                el.textContent = msg || '';
                el.className = 'status-banner' + (msg ? ` show ${type || ''}` : '');
            }

            function setInlineMsg(id, msg, type) {
                const el = document.getElementById(id);
                if (!el) return;
                el.textContent = msg || '';
                el.className = `inline-msg ${type || ''}`;
            }

            window.toggleAccordion = function (id) {
                const el = document.getElementById(id);
                if (el) el.classList.toggle('open');
            };

            window.toggleOther = function (kind) {
                const sel = document.getElementById(`ms-${kind}-status`);
                const inp = document.getElementById(`ms-${kind}-other`);
                const show = sel.value === 'أخرى';
                inp.classList.toggle('hidden', !show);
                inp.required = show;
                if (!show) inp.value = '';
            };

            async function guardManagerAccess() {
                const sb = getSupabaseClient();
                if (!sb || !sb.auth) { window.location.replace('index.html'); return false; }
                try {
                    const { data } = await sb.auth.getSession();
                    if (!data || !data.session) { window.location.replace('index.html'); return false; }
                    const storage = initCloudStorage();
                    if (storage) {
                        try {
                            const profile = await storage.getCurrentStaffProfile();
                            const role = String(profile?.role || '').toLowerCase();
                            if (profile?.full_name) {
                                document.getElementById('manager-subtitle').textContent = `${profile.full_name} — المدير العام`;
                            }
                            if (role && !['admin', 'general_manager', 'gm'].includes(role)) {
                                window.location.replace('index.html');
                                return false;
                            }
                        } catch {}
                    }
                    return true;
                } catch {
                    window.location.replace('index.html');
                    return false;
                }
            }

            function populateTeachersDatalist() {
                const dl = document.getElementById('teachers-datalist');
                if (!dl) return;
                const teachers = allStaff.filter(e => dbRoleToArRole(e.role) === 'معلم');
                dl.innerHTML = teachers.map(e =>
                    `<option value="${escapeHtml(e.staff_id || e.username || '')}">${escapeHtml(e.full_name || '')}</option>`
                ).join('');
            }

            function renderCircleSelects() {
                const options = allCircles.map((c) => {
                    const name = c.name || c.circle_name || '';
                    return `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`;
                }).join('');

                document.getElementById('search-circle-select').innerHTML =
                    '<option value="all">اختر الحلقة (الكل)</option>' + options;
                document.getElementById('st-att-circle-filter').innerHTML =
                    '<option value="all">كل الحلقات</option>' + options;
                document.getElementById('ms-circle-select').innerHTML =
                    '<option value="">اختر الحلقة...</option>' + options;
                document.getElementById('approve-circle-select').innerHTML =
                    '<option value="">اختر الحلقة...</option>' + options;
            }

            function renderRingsTable() {
                const tbody = document.getElementById('rings-table-body');
                if (!allCircles.length) {
                    tbody.innerHTML = '<tr><td colspan="3" style="text-align:center;">لا توجد حلقات مضافة حتى الآن.</td></tr>';
                    return;
                }
                tbody.innerHTML = allCircles.map((ring, idx) => {
                    const name = ring.name || ring.circle_name || '—';
                    const teacher = ring.teacher_label || ring.teacher || ring.teacher_staff_id || 'غير محدد';
                    return `
                        <tr>
                            <td><strong>${escapeHtml(name)}</strong></td>
                            <td>${escapeHtml(teacher)}</td>
                            <td style="white-space:nowrap;display:flex;gap:6px;flex-wrap:wrap;">
                                <button type="button" class="btn btn-sm" onclick="editRing(${idx})"><i class="fa-solid fa-pen-to-square"></i> تعديل</button>
                                <button type="button" class="btn btn-info btn-sm" onclick="showRingDetails(${idx})"><i class="fa-solid fa-circle-info"></i> بيانات الحلقة</button>
                                <button type="button" class="btn btn-danger btn-sm" onclick="deleteRing(${idx})"><i class="fa-solid fa-trash"></i> حذف</button>
                                <button type="button" class="btn btn-success btn-sm" onclick="exportStudentsToSheet('circle')"><i class="fa-solid fa-file-excel"></i> تصدير لجوجل شيت</button>
                            </td>
                        </tr>
                    `;
                }).join('');
            }

            window.addNewRing = async function () {
                const name = document.getElementById('ring-name-input').value.trim();
                const teacher = document.getElementById('ring-teacher-input').value.trim();
                if (!name || !teacher) {
                    setInlineMsg('circle-status', 'يرجى إدخال اسم الحلقة والمعلم المسؤول.', 'error');
                    return;
                }
                const sb = getSupabaseClient();
                const storage = initCloudStorage();
                try {
                    if (storage && typeof storage.adminCreateHalaqa === 'function') {
                        await storage.adminCreateHalaqa({ name, teacherStaffId: teacher });
                    } else if (sb) {
                        await sb.from('circles').insert({ name, teacher_staff_id: teacher, capacity: 25 });
                    }
                    document.getElementById('ring-name-input').value = '';
                    document.getElementById('ring-teacher-input').value = '';
                    setInlineMsg('circle-status', 'تمت إضافة الحلقة وربطها بالشيخ بنجاح.', 'success');
                    await loadAllData();
                } catch {
                    setInlineMsg('circle-status', 'تعذر إضافة الحلقة.', 'error');
                }
            };

            window.editRing = async function (idx) {
                const ring = allCircles[idx];
                if (!ring) return;
                const currentName = ring.name || ring.circle_name || '';
                const currentTeacher = ring.teacher_staff_id || ring.teacher || '';
                const newName = prompt('تعديل اسم الحلقة:', currentName);
                if (newName === null) return;
                const newTeacher = prompt('تعديل الشيخ / المعلم المسؤول:', currentTeacher);
                if (newTeacher === null) return;

                const sb = getSupabaseClient();
                const storage = initCloudStorage();
                try {
                    if (storage && typeof storage.adminUpdateHalaqa === 'function' && ring.id) {
                        await storage.adminUpdateHalaqa(ring.id, {
                            name: newName.trim() || currentName,
                            teacherStaffId: newTeacher.trim() || currentTeacher
                        });
                    } else if (sb && ring.id) {
                        await sb.from('circles').update({
                            name: newName.trim() || currentName,
                            teacher_staff_id: newTeacher.trim() || currentTeacher
                        }).eq('id', ring.id);
                    }
                    setInlineMsg('circle-status', 'تم تعديل بيانات الحلقة بنجاح.', 'success');
                    await loadAllData();
                } catch {
                    setInlineMsg('circle-status', 'تعذر تعديل الحلقة.', 'error');
                }
            };

            window.showRingDetails = function (idx) {
                const ring = allCircles[idx];
                if (!ring) return;
                const name = ring.name || ring.circle_name || '—';
                const count = allStudents.filter(s => String(s.circle_name || '') === String(name)).length;
                const teacher = ring.teacher_label || ring.teacher || ring.teacher_staff_id || 'غير محدد';
                setGlobalStatus(`بيانات (${name}) — المعلم المسؤول: ${teacher} — عدد الطلاب: ${count}`, 'success');
            };

            window.deleteRing = async function (idx) {
                const ring = allCircles[idx];
                if (!ring) return;
                const name = ring.name || ring.circle_name || '';
                if (!confirm(`هل أنت متأكد من حذف الحلقة (${name})؟`)) return;
                const sb = getSupabaseClient();
                const storage = initCloudStorage();
                try {
                    if (storage && typeof storage.adminDeleteHalaqa === 'function' && ring.id) {
                        await storage.adminDeleteHalaqa(ring.id);
                    } else if (sb && ring.id) {
                        await sb.from('circles').delete().eq('id', ring.id);
                    }
                    setInlineMsg('circle-status', 'تم حذف الحلقة بنجاح.', 'success');
                    await loadAllData();
                } catch {
                    setInlineMsg('circle-status', 'تعذر حذف الحلقة.', 'error');
                }
            };

            function renderEmployeesTable() {
                const tbody = document.getElementById('employees-table-body');
                if (!allStaff.length) {
                    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">لا يوجد موظفون مضافون حتى الآن.</td></tr>';
                    return;
                }
                tbody.innerHTML = allStaff.map((emp, idx) => {
                    const roleAr = dbRoleToArRole(emp.role);
                    const isActive = emp.is_active !== false && emp.status !== 'مجمد';
                    const statusBadge = isActive
                        ? '<span class="badge badge-approved">نشط</span>'
                        : '<span class="badge badge-gray">مجمد</span>';
                    const username = emp.staff_id || emp.username || '—';
                    const email = emp.email || '—';
                    return `
                        <tr>
                            <td><strong>${escapeHtml(emp.full_name || emp.fullname || '—')}</strong></td>
                            <td>${escapeHtml(username)}</td>
                            <td>${escapeHtml(email)}</td>
                            <td>
                                <span id="emp-pass-${idx}">••••••</span>
                                <button type="button" class="btn btn-outline btn-sm" style="margin-right:6px;" onclick="toggleEmpPass(${idx})">
                                    <i class="fa-solid fa-eye"></i>
                                </button>
                            </td>
                            <td><span class="badge badge-pending">${escapeHtml(roleAr)}</span> ${statusBadge}</td>
                            <td style="white-space:nowrap;display:flex;gap:6px;flex-wrap:wrap;">
                                <button type="button" class="btn btn-sm" onclick="openEditEmpModal(${idx})"><i class="fa-solid fa-pen-to-square"></i> تعديل</button>
                                <button type="button" class="btn btn-warning btn-sm" onclick="toggleFreezeEmp(${idx})">${isActive ? 'تجميد' : 'تنشيط'}</button>
                                <button type="button" class="btn btn-danger btn-sm" onclick="deleteEmp(${idx})">حذف</button>
                            </td>
                        </tr>
                    `;
                }).join('');
            }

            window.toggleEmpPass = function (idx) {
                const emp = allStaff[idx];
                const el = document.getElementById(`emp-pass-${idx}`);
                if (!emp || !el) return;
                el.textContent = el.textContent === '••••••' ? (emp.user_id ? 'محمي في السحابة' : (emp.password || '—')) : '••••••';
            };

            window.addNewEmployee = async function () {
                const fullname = document.getElementById('emp-fullname').value.trim();
                const username = document.getElementById('emp-username').value.trim();
                const email = document.getElementById('emp-email').value.trim();
                const password = document.getElementById('emp-password').value.trim();
                const roleAr = document.getElementById('emp-role').value;

                if (!fullname || !username || !password) {
                    setInlineMsg('staff-status', 'يرجى تعبئة جميع حقول الموظف.', 'error');
                    return;
                }
                const sb = getSupabaseClient();
                const storage = initCloudStorage();
                try {
                    if (storage && typeof storage.adminCreateStaff === 'function') {
                        await storage.adminCreateStaff({
                            staffId: username,
                            fullName: fullname,
                            email: email || undefined,
                            role: arRoleToDbRole(roleAr),
                            password
                        });
                    } else if (sb) {
                        await sb.from('staff_profiles').insert({
                            staff_id: username,
                            full_name: fullname,
                            email: email || null,
                            role: arRoleToDbRole(roleAr),
                            is_active: true
                        });
                    }
                    document.getElementById('emp-fullname').value = '';
                    document.getElementById('emp-username').value = '';
                    document.getElementById('emp-email').value = '';
                    document.getElementById('emp-password').value = '';
                    setInlineMsg('staff-status', 'تمت إضافة الموظف بنجاح.', 'success');
                    await loadAllData();
                } catch {
                    setInlineMsg('staff-status', 'تعذر إضافة الموظف.', 'error');
                }
            };

            window.openEditEmpModal = function (idx) {
                const emp = allStaff[idx];
                if (!emp) return;
                editingEmpIndex = idx;
                document.getElementById('edit-emp-fullname').value = emp.full_name || emp.fullname || '';
                document.getElementById('edit-emp-username').value = emp.staff_id || emp.username || '';
                document.getElementById('edit-emp-email').value = emp.email || '';
                document.getElementById('edit-emp-role').value = dbRoleToArRole(emp.role);
                document.getElementById('edit-emp-modal').classList.add('open');
            };

            window.closeEditEmpModal = function () {
                editingEmpIndex = null;
                document.getElementById('edit-emp-modal').classList.remove('open');
            };

            window.saveEditEmployeeModal = async function () {
                if (editingEmpIndex === null) return;
                const emp = allStaff[editingEmpIndex];
                if (!emp) return;

                const newFullname = document.getElementById('edit-emp-fullname').value.trim() || emp.full_name;
                const newUsername = document.getElementById('edit-emp-username').value.trim() || emp.staff_id;
                const newEmail = document.getElementById('edit-emp-email').value.trim();
                const newRoleAr = document.getElementById('edit-emp-role').value;
                const newRoleDb = arRoleToDbRole(newRoleAr);

                const sb = getSupabaseClient();
                const storage = initCloudStorage();

                try {
                    if (storage && emp.user_id) {
                        if (typeof storage.adminUpdateStaffProfile === 'function') {
                            await storage.adminUpdateStaffProfile(emp.user_id, {
                                fullName: newFullname,
                                email: newEmail || null,
                                role: newRoleDb
                            });
                        } else if (typeof storage.adminUpdateStaff === 'function') {
                            await storage.adminUpdateStaff(emp.user_id, {
                                full_name: newFullname,
                                email: newEmail || null,
                                role: newRoleDb
                            });
                        }
                    } else if (sb && (emp.user_id || emp.id)) {
                        const targetId = emp.user_id || emp.id;
                        const col = emp.user_id ? 'user_id' : 'id';
                        await sb.from('staff_profiles').update({
                            full_name: newFullname,
                            staff_id: newUsername,
                            email: newEmail || null,
                            role: newRoleDb
                        }).eq(col, targetId);
                    }
                    closeEditEmpModal();
                    setInlineMsg('staff-status', 'تم تعديل بيانات الموظف بنجاح.', 'success');
                    await loadAllData();
                } catch {
                    setInlineMsg('staff-status', 'تعذر تعديل بيانات الموظف.', 'error');
                }
            };

            window.toggleFreezeEmp = async function (idx) {
                const emp = allStaff[idx];
                if (!emp) return;
                const nextActive = !(emp.is_active !== false && emp.status !== 'مجمد');
                const sb = getSupabaseClient();
                const storage = initCloudStorage();
                try {
                    if (storage && emp.user_id && typeof storage.adminToggleStaffFreeze === 'function') {
                        await storage.adminToggleStaffFreeze(emp.user_id, !nextActive);
                    } else if (sb && (emp.user_id || emp.id)) {
                        const col = emp.user_id ? 'user_id' : 'id';
                        await sb.from('staff_profiles').update({ is_active: nextActive }).eq(col, emp.user_id || emp.id);
                    }
                    await loadAllData();
                } catch {
                    setInlineMsg('staff-status', 'تعذر تحديث الحالة.', 'error');
                }
            };

            window.deleteEmp = async function (idx) {
                const emp = allStaff[idx];
                if (!emp) return;
                const name = emp.full_name || emp.fullname || '';
                if (!confirm(`هل أنت متأكد من حذف الموظف (${name})؟`)) return;
                const sb = getSupabaseClient();
                const storage = initCloudStorage();
                try {
                    if (storage && emp.user_id && typeof storage.adminDeleteStaff === 'function') {
                        await storage.adminDeleteStaff(emp.user_id);
                    } else if (sb && (emp.user_id || emp.id)) {
                        const col = emp.user_id ? 'user_id' : 'id';
                        await sb.from('staff_profiles').delete().eq(col, emp.user_id || emp.id);
                    }
                    await loadAllData();
                } catch {
                    setInlineMsg('staff-status', 'تعذر حذف الموظف.', 'error');
                }
            };

            window.filterStudentsTable = function () {
                const q = document.getElementById('search-student-input').value.trim().toLowerCase();
                const circle = document.getElementById('search-circle-select').value;
                const filtered = allStudents.filter((s) => {
                    const matchCircle = circle === 'all' || String(s.circle_name || '') === circle;
                    const txt = `${s.full_name || ''} ${s.id_number || ''} ${s.guardian_phone || ''}`.toLowerCase();
                    return matchCircle && (!q || txt.includes(q));
                });
                const passInput = document.getElementById('search-student-password');
                if (passInput && document.activeElement !== passInput) {
                    passInput.value = filtered.length === 1 ? (filtered[0].password || '') : '';
                }
                const tbody = document.getElementById('students-search-tbody');
                if (!filtered.length) {
                    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">لا توجد بيانات طلاب مطابقة.</td></tr>';
                    return;
                }
                tbody.innerHTML = filtered.map((s) => `
                    <tr>
                        <td><strong>${escapeHtml(s.full_name)}</strong></td>
                        <td>${escapeHtml(s.id_number)}</td>
                        <td>${escapeHtml(s.guardian_phone)}</td>
                        <td>${escapeHtml(s.circle_name || '—')}</td>
                        <td>${escapeHtml(s.nationality || '—')}</td>
                        <td>${escapeHtml(s.psychological_status || '—')}</td>
                        <td>${escapeHtml(s.health_status || '—')}</td>
                    </tr>
                `).join('');
            };

            window.renderStudentsAttendanceSection = function () {
                const circleFilter = document.getElementById('st-att-circle-filter').value;
                const statusFilter = document.getElementById('st-att-status-filter').value;
                const today = getTodayIso();

                const byId = {};
                allStudents.forEach(s => {
                    if (s.id !== undefined) byId[String(s.id)] = s;
                    if (s.id_number) byId[String(s.id_number)] = s;
                });

                const rows = todayStudentAttendance.map(rec => {
                    const st = byId[String(rec.student_id || rec.person_id || '')] || {};
                    const isAbsent = ['absent', 'غائب', 'غياب'].includes(String(rec.status || '').toLowerCase());
                    return {
                        name: st.full_name || rec.student_name || rec.person_id || 'طالب',
                        circle: st.circle_name || rec.circle_name || '—',
                        date: rec.record_date || today,
                        isAbsent
                    };
                });

                const scoped = rows.filter(r => circleFilter === 'all' || String(r.circle) === circleFilter);
                const presentCount = scoped.filter(r => !r.isAbsent).length;
                const absentCount = scoped.filter(r => r.isAbsent).length;
                const total = presentCount + absentCount;
                const rate = total > 0 ? Math.round((presentCount / total) * 100) : 0;

                document.getElementById('st-att-present-count').textContent = String(presentCount);
                document.getElementById('st-att-absent-count').textContent = String(absentCount);
                document.getElementById('st-att-rate').textContent = `${rate}%`;

                const filtered = scoped.filter(r => {
                    if (statusFilter === 'present') return !r.isAbsent;
                    if (statusFilter === 'absent') return r.isAbsent;
                    return true;
                });

                const tbody = document.getElementById('students-attendance-tbody');
                if (!filtered.length) {
                    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">لا توجد سجلات حضور أو غياب للطلاب اليوم.</td></tr>';
                    return;
                }
                tbody.innerHTML = filtered.map(r => `
                    <tr>
                        <td><strong>${escapeHtml(r.name)}</strong></td>
                        <td>${escapeHtml(r.circle)}</td>
                        <td>${escapeHtml(r.date)}</td>
                        <td><span class="badge ${r.isAbsent ? 'badge-rejected' : 'badge-approved'}">${r.isAbsent ? 'غائب' : 'حاضر'}</span></td>
                    </tr>
                `).join('');
            };

            function isStudentPaid(s) {
                const v = String(s.payment_status ?? s.is_paid ?? '').toLowerCase();
                return v === 'paid' || v === 'true' || v === 'مسدد' || s.is_paid === true;
            }

            window.renderPaymentsSection = function () {
                const filter = document.getElementById('pay-status-filter').value;
                const paidCount = allStudents.filter(isStudentPaid).length;
                const unpaidCount = Math.max(0, allStudents.length - paidCount);
                const rate = allStudents.length > 0 ? Math.round((paidCount / allStudents.length) * 100) : 0;

                document.getElementById('pay-paid-count').textContent = String(paidCount);
                document.getElementById('pay-unpaid-count').textContent = String(unpaidCount);
                document.getElementById('pay-rate').textContent = `${rate}%`;

                const filtered = allStudents.filter(s => {
                    const paid = isStudentPaid(s);
                    if (filter === 'paid') return paid;
                    if (filter === 'unpaid') return !paid;
                    return true;
                });

                const tbody = document.getElementById('payments-tbody');
                if (!filtered.length) {
                    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">لا توجد بيانات طلاب لعرض حالة السداد.</td></tr>';
                    return;
                }
                tbody.innerHTML = filtered.map((s, idx) => {
                    const paid = isStudentPaid(s);
                    return `
                        <tr>
                            <td><strong>${escapeHtml(s.full_name)}</strong></td>
                            <td>${escapeHtml(s.id_number || '—')}</td>
                            <td>${escapeHtml(s.circle_name || '—')}</td>
                            <td><span class="badge ${paid ? 'badge-approved' : 'badge-rejected'}">${paid ? 'مسدد' : 'غير مسدد'}</span></td>
                            <td>
                                <button type="button" class="btn ${paid ? 'btn-outline' : 'btn-success'} btn-sm" onclick="toggleStudentPayment(${idx})">
                                    ${paid ? 'تعيين غير مسدد' : 'تعيين مسدد'}
                                </button>
                            </td>
                        </tr>
                    `;
                }).join('');
            };

            window.toggleStudentPayment = async function (idx) {
                const s = allStudents[idx];
                if (!s) return;
                const nextPaid = !isStudentPaid(s);
                const sb = getSupabaseClient();
                try {
                    if (sb && s.id) {
                        await sb.from('students').update({
                            payment_status: nextPaid ? 'paid' : 'unpaid'
                        }).eq('id', s.id);
                    }
                    s.payment_status = nextPaid ? 'paid' : 'unpaid';
                    renderPaymentsSection();
                    setGlobalStatus(`تم تحديث حالة السداد للطالب (${s.full_name}) إلى: ${nextPaid ? 'مسدد' : 'غير مسدد'}.`, 'success');
                } catch {
                    setGlobalStatus('تعذر تحديث حالة السداد.', 'error');
                }
            };

            function downloadCsv(filename, headers, rows) {
                const lines = [headers.join(',')];
                rows.forEach((r) => lines.push(r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')));
                const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = filename;
                document.body.appendChild(a); a.click(); document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }

            window.exportStudentsToSheet = function (scope) {
                const circle = document.getElementById('search-circle-select').value;
                const list = scope === 'circle' && circle !== 'all'
                    ? allStudents.filter((s) => String(s.circle_name || '') === circle)
                    : allStudents;
                if (!list.length) { setGlobalStatus('لا توجد بيانات للتصدير.', 'error'); return; }
                const headers = ['اسم الطالب', 'الهوية/الإقامة', 'جوال ولي الأمر', 'الحلقة', 'المرحلة', 'الجنسية', 'تاريخ الميلاد', 'الحالة النفسية', 'الحالة الأسرية', 'الحالة الصحية', 'البريد الإلكتروني'];
                const rows = list.map((s) => [s.full_name, s.id_number, s.guardian_phone, s.circle_name, s.grade, s.nationality, s.birth_date, s.psychological_status, s.family_status, s.health_status, s.email]);
                downloadCsv(scope === 'circle' && circle !== 'all' ? `حلقة_${circle}.csv` : 'طلاب_المجمع.csv', headers, rows);
                setGlobalStatus('تم تصدير البيانات بصيغة CSV لـ Google Sheets.', 'success');
            };

            window.exportSingleRequest = function (id) {
                const r = allRequests.find((x) => String(x.id) === String(id));
                if (!r) return;
                const headers = ['اسم الطالب', 'الهوية/الإقامة', 'جوال ولي الأمر', 'الجنسية', 'المرحلة', 'تاريخ الميلاد', 'الحالة النفسية', 'الحالة الأسرية', 'الحالة الصحية', 'البريد الإلكتروني'];
                const rows = [[r.full_name, r.id_number, r.guardian_phone, r.nationality, r.grade, r.birth_date, r.psychological_status, r.family_status, r.health_status, r.email]];
                downloadCsv(`طلب_${r.full_name || id}.csv`, headers, rows);
                setGlobalStatus('تم تصدير بيانات الطلب لـ Google Sheets.', 'success');
            };

            window.openApproveModal = function (id) {
                const r = allRequests.find((x) => String(x.id) === String(id));
                if (!r) return;
                pendingApproveId = id;
                document.getElementById('approve-student-name').textContent = `الطالب: ${r.full_name || ''}`;
                document.getElementById('approve-modal').classList.add('open');
            };

            window.closeApproveModal = function () {
                pendingApproveId = null;
                document.getElementById('approve-modal').classList.remove('open');
            };

            window.confirmApproveRequest = async function () {
                const circleName = document.getElementById('approve-circle-select').value;
                if (!pendingApproveId || !circleName) return;
                const circleObj = allCircles.find((c) => String(c.name || c.circle_name || '') === circleName);
                const countInCircle = allStudents.filter((s) => String(s.circle_name || '') === circleName).length;
                const cap = Number(circleObj?.capacity || 25);
                if (countInCircle >= cap) {
                    if (confirm('اكتمل العدد في هذه الحلقة. هل تريد حذف الطلب؟')) {
                        const sb = getSupabaseClient();
                        if (sb) await sb.from('student_registration_requests').delete().eq('id', pendingApproveId);
                        await loadAllData();
                    }
                    closeApproveModal();
                    return;
                }
                const r = allRequests.find((x) => String(x.id) === String(pendingApproveId));
                const sb = getSupabaseClient();
                try {
                    if (sb && r) {
                        await sb.from('students').insert({
                            full_name: r.full_name, id_number: r.id_number, guardian_phone: r.guardian_phone,
                            nationality: r.nationality, grade: r.grade, birth_date: r.birth_date,
                            circle_name: circleName, psychological_status: r.psychological_status,
                            family_status: r.family_status, health_status: r.health_status, email: r.email
                        });
                        await sb.from('student_registration_requests')
                            .update({ status: 'approved', reviewed_at: new Date().toISOString() })
                            .eq('id', pendingApproveId);
                    }
                    closeApproveModal();
                    await loadAllData();
                    setGlobalStatus(`تم قبول الطالب وإضافته إلى حلقة: ${circleName}`, 'success');
                } catch { setGlobalStatus('تعذر إتمام القبول.', 'error'); }
            };

            function renderStaffAttendance(isHolidayToday) {
                const nonAdmins = allStaff.filter((m) => !['admin', 'general_manager', 'gm', 'مدير عام'].includes(String(m.role || '').toLowerCase()));
                const nowHour = new Date().getHours();
                let present = 0;
                let absentOrNotStarted = 0;
                const tbody = document.getElementById('staff-attendance-tbody');
                if (!nonAdmins.length) {
                    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">لا يوجد موظفون.</td></tr>';
                } else {
                    tbody.innerHTML = nonAdmins.map((m) => {
                        const checkIn = m.today_check_in || null;
                        let badge = '';
                        if (isHolidayToday) { badge = '<span class="badge badge-not-started">إجازة</span>'; }
                        else if (checkIn) { present++; badge = '<span class="badge badge-approved">حاضر</span>'; }
                        else if (nowHour < 18) { absentOrNotStarted++; badge = '<span class="badge badge-not-started">لم يبدا دوام حتى الان</span>'; }
                        else { absentOrNotStarted++; badge = '<span class="badge badge-rejected">غائب</span>'; }
                        return `<tr><td><strong>${escapeHtml(m.full_name || m.fullname)}</strong></td><td>${escapeHtml(dbRoleToArRole(m.role))}</td><td>${escapeHtml(checkIn || '—')}</td><td>${badge}</td></tr>`;
                    }).join('');
                }
                document.getElementById('stat-staff-present').textContent = String(present);
                document.getElementById('stat-staff-absent').textContent = String(absentOrNotStarted);
            }

            function renderStages() {
                const tbody = document.getElementById('stages-tbody');
                if (!stageStudents.length) {
                    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">لا يوجد طلاب مسجلون لاختبار المرحلية حالياً.</td></tr>';
                    return;
                }
                tbody.innerHTML = stageStudents.map((s) => `
                    <tr>
                        <td><strong>${escapeHtml(s.full_name)}</strong></td>
                        <td>${escapeHtml(s.id_number)}</td>
                        <td>${escapeHtml(s.circle_name || '—')}</td>
                        <td>${escapeHtml(s.grade || '—')}</td>
                        <td><span class="badge badge-pending">${escapeHtml(s.status || 'مسجل')}</span></td>
                    </tr>
                `).join('');
            }

            function renderRequests() {
                const pending = allRequests.filter((r) => r.status === 'pending').length;
                document.getElementById('stat-pending-requests').textContent = String(pending);
                const tbody = document.getElementById('requests-tbody');
                if (!allRequests.length) {
                    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">لا توجد طلبات تسجيل حالياً.</td></tr>';
                    return;
                }
                tbody.innerHTML = allRequests.map((r) => {
                    const st = String(r.status || 'pending');
                    const bc = st === 'approved' ? 'badge-approved' : st === 'rejected' ? 'badge-rejected' : 'badge-pending';
                    const bt = st === 'approved' ? 'مقبول' : st === 'rejected' ? 'مرفوض' : 'بانتظار المراجعة';
                    return `
                        <tr>
                            <td><strong>${escapeHtml(r.full_name)}</strong></td>
                            <td>${escapeHtml(r.id_number)}</td>
                            <td>${escapeHtml(r.guardian_phone)}</td>
                            <td><span class="badge ${bc}">${bt}</span></td>
                            <td style="white-space:nowrap;display:flex;gap:6px;">
                                <button type="button" class="btn btn-success btn-sm" onclick="openApproveModal('${escapeHtml(r.id)}')">قبول الطلب</button>
                                <button type="button" class="btn btn-outline btn-sm" onclick="exportSingleRequest('${escapeHtml(r.id)}')">تصدير الطلب لجوجل شيت</button>
                            </td>
                        </tr>
                    `;
                }).join('');
            }

            function renderParentMessages() {
                const tbody = document.getElementById('parent-messages-tbody');
                if (!allParentMessages.length) {
                    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">لا توجد رسائل من أولياء الأمور حالياً.</td></tr>';
                    return;
                }
                tbody.innerHTML = allParentMessages.map((msg, idx) => {
                    const sender = msg.parent_name || msg.guardian_name || msg.student_name || 'ولي أمر';
                    const body = msg.message || msg.content || msg.body || '';
                    const reply = msg.reply || msg.admin_reply || '';
                    return `
                        <tr>
                            <td><strong>${escapeHtml(sender)}</strong></td>
                            <td>${escapeHtml(body)}</td>
                            <td>
                                <input type="text" id="parent-reply-${idx}" class="form-control" value="${escapeHtml(reply)}">
                            </td>
                            <td style="white-space:nowrap;display:flex;gap:6px;">
                                <button type="button" class="btn btn-success btn-sm" onclick="replyParentMessage(${idx})">رد</button>
                                <button type="button" class="btn btn-danger btn-sm" onclick="deleteParentMessage(${idx})">حذف</button>
                            </td>
                        </tr>
                    `;
                }).join('');
            }

            window.replyParentMessage = async function (idx) {
                const msg = allParentMessages[idx];
                if (!msg) return;
                const replyInput = document.getElementById(`parent-reply-${idx}`);
                const replyText = replyInput ? replyInput.value.trim() : '';
                const sb = getSupabaseClient();
                try {
                    if (sb && msg.id) {
                        const { error } = await sb.from('parent_messages').update({ reply: replyText }).eq('id', msg.id);
                        if (error) {
                            await sb.from('parent_messages').update({ admin_reply: replyText }).eq('id', msg.id);
                        }
                    }
                    msg.reply = replyText;
                    setInlineMsg('parent-messages-msg', 'تم حفظ الرد بنجاح.', 'success');
                } catch {
                    setInlineMsg('parent-messages-msg', 'تعذر حفظ الرد.', 'error');
                }
            };

            window.deleteParentMessage = async function (idx) {
                const msg = allParentMessages[idx];
                if (!msg) return;
                const sb = getSupabaseClient();
                try {
                    if (sb && msg.id) {
                        await sb.from('parent_messages').delete().eq('id', msg.id);
                    }
                    allParentMessages.splice(idx, 1);
                    renderParentMessages();
                    setInlineMsg('parent-messages-msg', 'تم حذف الرسالة بنجاح.', 'success');
                } catch {
                    setInlineMsg('parent-messages-msg', 'تعذر حذف الرسالة.', 'error');
                }
            };

            window.handleManagerAddStudent = async function (e) {
                e.preventDefault();
                const sb = getSupabaseClient();
                const psychSel = document.getElementById('ms-psych-status').value;
                const healthSel = document.getElementById('ms-health-status').value;
                const passwordVal = document.getElementById('ms-password').value;
                const payload = {
                    full_name: document.getElementById('ms-full-name').value.trim(),
                    id_number: document.getElementById('ms-id-number').value.trim(),
                    guardian_phone: document.getElementById('ms-guardian-phone').value.trim(),
                    nationality: document.getElementById('ms-nationality').value.trim(),
                    grade: document.getElementById('ms-grade').value.trim(),
                    birth_date: document.getElementById('ms-birth-date').value,
                    circle_name: document.getElementById('ms-circle-select').value,
                    family_status: document.getElementById('ms-family-status').value.trim(),
                    psychological_status: psychSel === 'أخرى' ? document.getElementById('ms-psych-other').value.trim() : psychSel,
                    health_status: healthSel === 'أخرى' ? document.getElementById('ms-health-other').value.trim() : healthSel,
                    email: document.getElementById('ms-email').value.trim(),
                    password: passwordVal || null
                };
                try {
                    if (sb) {
                        const { error } = await sb.from('students').insert(payload);
                        if (error) {
                            delete payload.password;
                            await sb.from('students').insert(payload);
                        }
                    }
                    document.getElementById('manager-add-student-form').reset();
                    toggleOther('psych'); toggleOther('health');
                    setInlineMsg('ms-status', 'تمت إضافة الطالب بنجاح.', 'success');
                    await loadAllData();
                } catch { setInlineMsg('ms-status', 'تعذر الإضافة.', 'error'); }
            };

            window.setDailyHolidayToday = async function () {
                const sb = getSupabaseClient();
                const today = getTodayIso();
                try {
                    if (sb) await sb.from('holidays').insert({ holiday_type: 'daily', start_date: today, end_date: today });
                    setInlineMsg('daily-holiday-msg', `تم اعتماد اليوم (${today}) إجازة للجميع.`, 'success');
                    renderStaffAttendance(true);
                } catch { setInlineMsg('daily-holiday-msg', 'تعذر الحفظ.', 'error'); }
            };

            window.changeCalMonth = function (delta) {
                calDate = new Date(calDate.getFullYear(), calDate.getMonth() + delta, 1);
                renderHolidayCalendar();
            };

            window.renderHolidayCalendar = function () {
                const grid = document.getElementById('holiday-calendar-grid');
                const title = document.getElementById('cal-month-title');
                const year = calDate.getFullYear();
                const month = calDate.getMonth();
                title.textContent = calDate.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long' });
                const startVal = document.getElementById('long-holiday-start').value;
                const endVal = document.getElementById('long-holiday-end').value;
                const dayNames = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
                let html = dayNames.map((n, i) => `<div class="cal-day-name ${(i===4||i===5||i===6)?'weekend-name':''}">${n}</div>`).join('');
                const firstDay = new Date(year, month, 1).getDay();
                const daysInMonth = new Date(year, month + 1, 0).getDate();
                for (let i = 0; i < firstDay; i++) html += '<div class="cal-cell empty"></div>';
                for (let d = 1; d <= daysInMonth; d++) {
                    const dow = new Date(year, month, d).getDay();
                    const isWk = dow === 4 || dow === 5 || dow === 6;
                    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                    const isSel = iso === startVal || iso === endVal;
                    const inRange = startVal && endVal && iso > startVal && iso < endVal;
                    html += `<div class="cal-cell ${isWk?'weekend-transparent':''} ${isSel?'selected':''} ${inRange?'in-range':''}" onclick="pickCalendarDate('${iso}')">${d}</div>`;
                }
                grid.innerHTML = html;
            };

            window.pickCalendarDate = function (iso) {
                const s = document.getElementById('long-holiday-start');
                const e = document.getElementById('long-holiday-end');
                if (selectingStart || !s.value) { s.value = iso; e.value = ''; selectingStart = false; }
                else {
                    if (iso < s.value) { e.value = s.value; s.value = iso; } else { e.value = iso; }
                    selectingStart = true;
                }
                renderHolidayCalendar();
            };

            window.saveLongHoliday = async function () {
                const s = document.getElementById('long-holiday-start').value;
                const e = document.getElementById('long-holiday-end').value;
                if (!s || !e) { setInlineMsg('long-holiday-msg', 'يرجى تحديد البداية والنهاية.', 'error'); return; }
                try {
                    const sb = getSupabaseClient();
                    if (sb) await sb.from('holidays').insert({ holiday_type: 'extended', start_date: s, end_date: e });
                    setInlineMsg('long-holiday-msg', `تم اعتماد الإجازة من ${s} إلى ${e}.`, 'success');
                } catch { setInlineMsg('long-holiday-msg', 'تعذر الحفظ.', 'error'); }
            };

            async function loadAllData() {
                const sb = getSupabaseClient();
                const storage = initCloudStorage();
                const today = getTodayIso();

                try {
                    if (storage && typeof storage.adminListHalaqat === 'function') {
                        allCircles = (await storage.adminListHalaqat()) || [];
                    } else if (sb) {
                        const { data } = await sb.from('circles').select('*').order('name');
                        allCircles = data || [];
                    }
                } catch { allCircles = []; }

                try {
                    if (storage && typeof storage.adminListStaff === 'function') {
                        allStaff = (await storage.adminListStaff()) || [];
                    } else if (sb) {
                        const { data } = await sb.from('staff_profiles').select('*');
                        allStaff = data || [];
                    }
                } catch { allStaff = []; }

                try {
                    if (sb) {
                        const { data } = await sb.from('students').select('*').order('full_name');
                        allStudents = data || [];
                    }
                } catch { allStudents = []; }

                try {
                    if (sb) {
                        const { data } = await sb.from('attendance').select('*').eq('person_type', 'student').eq('record_date', today);
                        todayStudentAttendance = data || [];
                    }
                } catch { todayStudentAttendance = []; }

                try {
                    if (sb) {
                        const { data } = await sb.from('student_registration_requests').select('*').order('created_at', { ascending: false });
                        allRequests = data || [];
                    }
                } catch { allRequests = []; }

                try {
                    if (sb) {
                        const { data } = await sb.from('parent_messages').select('*').order('created_at', { ascending: false });
                        allParentMessages = data || [];
                    }
                } catch { allParentMessages = []; }

                try {
                    if (sb) {
                        const { data } = await sb.from('stage_exam_registrations').select('*');
                        stageStudents = data || [];
                    }
                } catch { stageStudents = []; }

                let isHolidayToday = false;
                try {
                    if (sb) {
                        const { data } = await sb.from('holidays').select('*').lte('start_date', today).gte('end_date', today);
                        isHolidayToday = Array.isArray(data) && data.length > 0;
                    }
                } catch {}

                document.getElementById('stat-students-count').textContent = String(allStudents.length);
                populateTeachersDatalist();
                renderCircleSelects();
                renderRingsTable();
                renderEmployeesTable();
                filterStudentsTable();
                renderStaffAttendance(isHolidayToday);
                renderStages();
                renderStudentsAttendanceSection();
                renderPaymentsSection();
                renderRequests();
                renderParentMessages();
            }

            window.logoutManager = async function () {
                const sb = getSupabaseClient();
                try { if (sb && sb.auth) await sb.auth.signOut(); } catch {}
                window.location.replace('index.html');
            };

            window.handleRunNotifications = async function (dryRun) {
                const out = document.getElementById('authNotifyResult');
                if (out) { out.style.display = 'block'; out.textContent = 'جاري التنفيذ...'; }
                try {
                    const storage = window.bukhariStorage || initCloudStorage() || createBukhariStorage(getSupabaseClient());
                    const res = await storage.runNotificationsQueue({ dryRun, limit: 10 });
                    if (out) out.textContent = JSON.stringify(res, null, 2);
                } catch (err) {
                    if (out) out.textContent = 'خطأ: ' + (err.message || err);
                }
            };

            window.handleCreateResetRequest = async function () {
                const out = document.getElementById('authNotifyResult');
                const emailEl = document.getElementById('resetTargetEmail');
                const typeEl = document.getElementById('resetTargetType');
                const targetEmail = (emailEl?.value || '').trim();
                if (!targetEmail) {
                    alert('الرجاء إدخال البريد الإلكتروني أولاً.');
                    return;
                }
                if (out) { out.style.display = 'block'; out.textContent = 'جاري إنشاء الطلب...'; }
                try {
                    const storage = window.bukhariStorage || initCloudStorage() || createBukhariStorage(getSupabaseClient());
                    const res = await storage.createPasswordResetRequest({
                        targetType: typeEl?.value || 'staff',
                        targetEmail,
                        expiresMinutes: 60,
                        enqueueNotification: true,
                    });
                    if (out) out.textContent = JSON.stringify(res, null, 2);
                } catch (err) {
                    if (out) out.textContent = 'خطأ: ' + (err.message || err);
                }
            };

            window.addEventListener('DOMContentLoaded', async () => {
                document.getElementById('today-date-label').textContent = getTodayIso();
                renderHolidayCalendar();
                const ok = await guardManagerAccess();
                if (ok) await loadAllData();
            });
        })();
    </script>
</body>
</html>
