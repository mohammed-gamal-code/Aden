<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>طلب استشارة جديد</title>
</head>
<body style="font-family: Arial, sans-serif; background-color:#f5f5f5; padding:20px">
  <div style="max-width:600px; margin:auto; background:#fff; border-radius:8px; padding:25px; box-shadow:0 4px 12px rgba(0,0,0,0.1)">

    <h2 style="color:#0d6efd; margin-bottom:20px;">🆕 تم استلام طلب استشارة جديد</h2>

    <div style="margin-bottom:15px;">
      <strong>عنوان الطلب:</strong>
      <p style="margin:5px 0 0 0;"><?php echo e($data['request_title']); ?></p>
    </div>

    <div style="margin-bottom:20px;">
      <strong>تفاصيل الطلب:</strong>
      <p style="margin:5px 0 0 0;"><?php echo e($data['request_description']); ?></p>
    </div>

    <div style="text-align:center; margin:30px 0;">
      <a href="<?php echo e(route('filament.consultant.pages.dashboard')); ?>"
         style="display:inline-block; color:#fff; background:#0d6efd; padding:12px 25px; border-radius:5px; text-decoration:none; font-weight:bold;">
         الدخول إلى لوحة التحكم
      </a>
    </div>

    <p style="margin-top:25px; color:#555; font-size:14px; text-align:center;">
      تم إرسال هذه الرسالة تلقائياً من نظام إدارة الاستشارات.
    </p>

  </div>
</body>
</html>
<?php /**PATH C:\Users\mhmda\Documents\Aden-freelance-main\back-end\resources\views/emails/consultations/new.blade.php ENDPATH**/ ?>