<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>تفعيل حساب المستشار</title>
    <style>
        body {
            direction: rtl;
            font-family: 'Tajawal', sans-serif;
            background-color: #f9fafb;
            color: #111827;
            margin: 0;
            padding: 0;
            text-align: right;
        }
        .container {
            max-width: 600px;
            margin: 40px auto;
            background-color: #ffffff;
            border-radius: 10px;
            padding: 30px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }
        .header {
            font-size: 22px;
            font-weight: bold;
            color: #009688;
            margin-bottom: 20px;
            text-align: center;
        }
        .section {
            margin-bottom: 15px;
            font-size: 15px;
        }
        .label {
            font-weight: bold;
            color: #4b5563;
        }
        .value {
            color: #111827;
        }
        .footer {
            margin-top: 30px;
            font-size: 12px;
            color: #9ca3af;
            text-align: center;
        }
        .button {
            display: inline-block;
            background-color: #009688;
            color: #ffffff !important;
            text-decoration: none;
            padding: 12px 25px;
            font-size: 16px;
            border-radius: 6px;
            margin-top: 20px;
        }
        .button:hover {
            background-color: #00796b;
        }
        .highlight {
            color: #10b981;
            font-weight: bold;
        }
    </style>
</head>
<body>

<div class="container">
    <div class="header">🎉 تم تفعيل حسابك كمستشار</div>

    <div class="section">
        <span class="label">مرحباً:</span>
        <span class="value"><?php echo e($data['consultant_name']); ?></span>
    </div>

    <?php if(!empty($data['activated_by_name'])): ?>
        <div class="section">
            <span class="label">تم التفعيل من قبل:</span>
            <span class="value highlight"><?php echo e($data['activated_by_name']); ?></span>
        </div>
    <?php endif; ?>

    <div class="section">
        أصبح بإمكانك الآن الدخول إلى لوحة التحكم والبدء في تقديم الاستشارات.
    </div>

    <div style="text-align: center; margin-top: 25px;">
        <a href="<?php echo e(url('/consultant')); ?>" class="button">
            الانتقال إلى لوحة التحكم
        </a>
    </div>

    <div class="footer">
        هذه الرسالة تم توليدها تلقائياً من نظام منصة الاستشارات.
    </div>
</div>

</body>
</html>
<?php /**PATH C:\Users\mhmda\Documents\Aden-freelance-main\back-end\resources\views/emails/consultant_activated.blade.php ENDPATH**/ ?>