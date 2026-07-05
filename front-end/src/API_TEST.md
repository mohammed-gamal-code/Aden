# اختبار الاتصال بـ API

## الوضع الحالي

الموقع يعمل حالياً في وضع **Fallback Mode** مما يعني:
- إذا كان الـ Backend API متوفراً، سيتم استخدامه
- إذا لم يكن متوفراً، سيتم عرض بيانات تجريبية (Mock Data)

## رسائل الأخطاء الحالية

الأخطاء التي تظهر في Console طبيعية وتشير إلى:
1. **HTTP 404** - Backend API غير مشغل أو غير متوفر على `http://127.0.0.1:8000`
2. **Timeout** - انتهت مهلة الانتظار (10 ثواني)
3. البيانات التجريبية يتم عرضها تلقائياً

## لتشغيل Backend API

1. تأكد من تشغيل Laravel/Backend على المنفذ 8000:
   ```bash
   php artisan serve
   ```

2. تأكد من تشغيل المسارات (Routes) التالية:
   - `GET /api/departments`
   - `GET /api/departments/{slug}`
   - `GET /api/consultants`
   - `POST /api/consultants`
   - `POST /api/consultation-requests`

3. تأكد من تفعيل CORS في Backend:
   ```php
   // في config/cors.php
   'allowed_origins' => ['*'],
   'allowed_methods' => ['*'],
   ```

## صيغة البيانات المتوقعة

### 1. Departments (GET /api/departments)
```json
[
  {
    "id": 1,
    "name": "استشارات البرمجة وتطوير الويب",
    "slug": "web-development",
    "status": 1,
    "consultants": []
  }
]
```

### 2. Department Details (GET /api/departments/{slug})
```json
{
  "id": 1,
  "name": "استشارات البرمجة وتطوير الويب",
  "slug": "web-development",
  "consultants": [
    {
      "id": 1,
      "name": "أحمد محمد",
      "email": "ahmed@example.com",
      "phone": null,
      "profession": "مطور Full Stack",
      "experience": "5-7",
      "bio": "متخصص في تطوير تطبيقات الويب",
      "price": "25000-35000",
      "completed_requests": 45,
      "image": null,
      "status": true
    }
  ]
}
```

### 3. Consultants (GET /api/consultants)
```json
[
  {
    "id": 1,
    "name": "أحمد محمد",
    "email": "ahmed@example.com",
    "phone": "0501234567",
    "profession": "مطور Full Stack",
    "experience": "5-7",
    "department": "استشارات البرمجة وتطوير الويب",
    "bio": "متخصص في تطوير تطبيقات الويب",
    "price": "25000-35000",
    "status": true,
    "completed_requests": 45,
    "image": null
  }
]
```

### 4. Create Consultation Request (POST /api/consultation-requests)
**Request:**
```json
{
  "title": "استشارة حول تطوير موقع",
  "phone": "0501234567",
  "description": "أحتاج استشارة...",
  "consultation_date": "2025-01-15",
  "consultant_id": 1
}
```

**Response:**
```json
{
  "success": true,
  "message": "تم إنشاء الطلب بنجاح",
  "data": {
    "id": 1,
    "title": "استشارة حول تطوير موقع",
    "status": "pending"
  }
}
```

### 5. Register Consultant (POST /api/consultants)
**Request:**
```json
{
  "name": "أحمد محمد",
  "email": "ahmed@example.com",
  "password": "password123",
  "phone": "0501234567",
  "profession": "مطور Full Stack",
  "experience": "5-7",
  "department_id": 1,
  "bio": "متخصص في تطوير تطبيقات الويب",
  "price": "25000-35000"
}
```

**Response:**
```json
{
  "success": true,
  "message": "تم التسجيل بنجاح",
  "data": {
    "id": 1,
    "name": "أحمد محمد",
    "email": "ahmed@example.com"
  }
}
```

## التحقق من عمل API

افتح Console في المتصفح:
1. إذا رأيت رسائل **"تعذر الاتصال بالخادم"** → Backend غير مشغل (بيانات تجريبية تعمل)
2. إذا لم تظهر رسائل خطأ → Backend يعمل بنجاح! ✅

## ملاحظات

- الموقع يعمل بشكل كامل حتى بدون Backend
- جميع النماذج والصفحات تعمل مع بيانات تجريبية
- عند تشغيل Backend، سيتم استبدال البيانات التجريبية تلقائياً
- Timeout للـ API محدد بـ 10 ثواني
