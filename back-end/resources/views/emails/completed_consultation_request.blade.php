<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>تمت معالجة طلب الاستشارة</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f9fafb;
            color: #111827;
            margin: 0;
            padding: 0;
        }
        .container {
            max-width: 600px;
            margin: 40px auto;
            background-color: #ffffff;
            border-radius: 10px;
            padding: 30px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .header {
            font-size: 24px;
            font-weight: bold;
            color: #6366f1; /* بنفسجي Filament */
            margin-bottom: 20px;
        }
        .section {
            margin-bottom: 15px;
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
        .highlight {
            color: #10b981; /* أخضر Filament */
            font-weight: bold;
        }
    </style>
</head>
<body>
<div class="container">
    <div class="header">تمت معالجة طلب الاستشارة بنجاح ✅</div>

    <div class="section">
        <span class="label">عنوان الاستشارة:</span>
        <span class="value">{{ $data['request_title'] }}</span>
    </div>

    <div class="section">
        <span class="label">وصف الاستشارة:</span>
        <span class="value">{{ $data['request_description'] }}</span>
    </div>

    <div class="section">
        <span class="label">البريد الإلكتروني للمستشار:</span>
        <span class="value highlight">{{ $data['consultant_email'] }}</span>
    </div>

    <div class="footer">
        هذه الرسالة تم توليدها تلقائيًا من نظام إدارة الاستشارات.
    </div>
</div>
</body>
</html>
