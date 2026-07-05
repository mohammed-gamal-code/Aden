<!DOCTYPE html>
<html lang="ar" dir="rtl" data-bs-theme="light">
<head>
  <meta charset="UTF-8">
  <title>عن منصة الاستشارات</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

  
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet">

  
  <link href="https://unpkg.com/aos@2.3.4/dist/aos.css" rel="stylesheet" />

  <style>
    body {
      font-family: 'Segoe UI', sans-serif;
      transition: background-color 0.3s, color 0.3s;
      padding-top: 60px;
      height: 100%;
    }

    .section-title {
      font-size: 2rem;
      font-weight: 700;
    }

    .feature-icon {
      font-size: 1.8rem;
      color: #0d6efd;
    }

    .card {
      border: none;
      border-radius: 1rem;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.05);
      transition: all 0.3s ease;
    }

    .card:hover {
      transform: translateY(-6px);
    }

    [data-bs-theme="dark"] {
      background-color: #121212;
      color: #f1f1f1;
    }

    [data-bs-theme="dark"] .card {
      background-color: #1f1f1f;
      color: #fff;
    }

    .switch-icon {
      font-size: 1.3rem;
    }
  </style>
</head>
<body>

<div class="container">

  
  <div class="d-flex justify-content-between align-items-center mb-4">
    <a href="<?php echo e(route('filament.admin.pages.dashboard')); ?>" class="btn btn-outline-primary">
      <i class="bi bi-speedometer2 me-1"></i> لوحة التحكم
    </a>

    <button id="themeToggle" class="btn btn-outline-secondary">
      <i class="bi bi-moon switch-icon"></i>
    </button>
  </div>

  
  <div class="text-center mb-5" data-aos="fade-up">
    <h1 class="section-title">منصة الاستشارات الذكية</h1>
    <p class="lead">نظام حديث يسهّل تقديم الاستشارات ويدعم التواصل الفعّال بين المستشارين والعملاء.</p>
  </div>

  
  <div class="row g-4">
    <?php
    $features = [
      ['icon' => 'bi-chat-dots-fill', 'title' => 'طلب استشارات بسهولة', 'desc' => 'يمكن للعملاء إرسال طلباتهم مباشرة للمستشارين بشكل منظم وواضح.'],
      ['icon' => 'bi-person-badge-fill', 'title' => 'ملفات تعريف المستشارين', 'desc' => 'عرض الخبرات والمجالات والتقييمات لسهولة اختيار المستشار المناسب.'],
      ['icon' => 'bi-ui-checks-grid', 'title' => 'لوحة تحكم احترافية', 'desc' => 'إدارة الطلبات، الردود، والحالة مع إمكانية تحديث المعلومات.'],
      ['icon' => 'bi-bell-fill', 'title' => 'تنبيهات فورية', 'desc' => 'إشعارات بأي طلب جديد أو تحديث على الطلبات الحالية.'],
      ['icon' => 'bi-envelope-paper-fill', 'title' => 'مراسلات آمنة', 'desc' => 'نظام رسائل يحافظ على خصوصية جميع البيانات.'],
      ['icon' => 'bi-file-earmark-lock-fill', 'title' => 'حماية وخصوصية', 'desc' => 'تشفير البيانات وحفظها وفق معايير عالية لضمان الأمان.'],
      ['icon' => 'bi-calendar-check-fill', 'title' => 'تنظيم المواعيد', 'desc' => 'جدولة الاستشارات عبر مواعيد مسبقة ومتابعتها.'],
      ['icon' => 'bi-cloud-check-fill', 'title' => 'تشغيل عبر الويب', 'desc' => 'لا تحتاج إلى تثبيت برامج ويمكن الوصول من أي مكان.'],
      ['icon' => 'bi-bar-chart-line-fill', 'title' => 'تحليلات وتقارير', 'desc' => 'رؤية كاملة حول النشاط والتقدم وجودة الاستشارات.'],
      ['icon' => 'bi-people-fill', 'title' => 'تعدد المستخدمين', 'desc' => 'فصل الحسابات بين العميل والمستشار مع صلاحيات مستقلة.'],
    ];
    ?>

    <?php $__currentLoopData = $features; $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $index => $feature): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
      <div class="col-md-4" data-aos="fade-up" data-aos-delay="<?php echo e(100 + ($index * 50)); ?>">
        <div class="card p-4 h-100">
          <div class="mb-3">
            <i class="bi <?php echo e($feature['icon']); ?> feature-icon"></i>
          </div>
          <h5><?php echo e($feature['title']); ?></h5>
          <p><?php echo e($feature['desc']); ?></p>
        </div>
      </div>
    <?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>
  </div>

</div>

<div class="py-5"></div>


<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://unpkg.com/aos@2.3.4/dist/aos.js"></script>
<script>
  AOS.init({ once: true, duration: 800 });

  const toggle = document.getElementById('themeToggle');
  const icon = toggle.querySelector('i');
  const html = document.documentElement;

  toggle.addEventListener('click', () => {
    const isDark = html.getAttribute('data-bs-theme') === 'dark';
    html.setAttribute('data-bs-theme', isDark ? 'light' : 'dark');
    icon.className = isDark ? 'bi bi-moon switch-icon' : 'bi bi-sun switch-icon';
  });

  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.setAttribute('data-bs-theme', 'dark');
    icon.className = 'bi bi-sun switch-icon';
  }
</script>

</body>
</html>
<?php /**PATH C:\Users\mhmda\Documents\Aden-freelance-main\back-end\resources\views/welcome.blade.php ENDPATH**/ ?>