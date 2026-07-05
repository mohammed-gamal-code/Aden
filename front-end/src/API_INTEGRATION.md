# دليل ربط الموقع بـ API

## نظرة عامة

تم تصميم الموقع للعمل مع API الخاص بك على `http://127.0.0.1:8000/api`. جميع البيانات يتم جلبها من API عبر ملف الخدمات `/services/api.ts`.

## تكوين API

### 1. عنوان الـ API الأساسي

في ملف `/services/api.ts`، يمكنك تغيير عنوان الـ API:

```typescript
const API_BASE_URL = 'http://127.0.0.1:8000/api';
```

للإنتاج، قم بتغييره إلى:

```typescript
const API_BASE_URL = 'https://yourdomain.com/api';
```

## نقاط النهاية (Endpoints) المطلوبة

### 1. الأقسام (Departments)

#### GET `/api/departments`
**الاستجابة المتوقعة:**
```json
[
  {
    "id": 1,
    "name": "قسم 1",
    "slug": "qsm-1",
    "status": 1,
    "consultants": [] // اختياري
  }
]
```

أو:

```json
{
  "status": true,
  "data": [...]
}
```

#### GET `/api/departments/{slug}`
**الاستجابة المتوقعة:**
```json
{
  "status": true,
  "data": {
    "id": 5,
    "name": "نمكتخمتىهمن",
    "slug": "nmktkhmthmn",
    "consultants": [
      {
        "id": 1,
        "name": "تن",
        "email": "asaam4292@gmail.com",
        "phone": null,
        "profession": "تنمت",
        "experience": "1-2",
        "bio": "اتن",
        "price": "20000-30000",
        "completed_requests": 0,
        "image": "http://127.0.0.1:8000/storage/46/01K818XEGHKDMQ6J38EBX7NY8V.png"
      }
    ]
  }
}
```

### 2. الاستشاريون (Consultants)

#### GET `/api/consultants`
**الاستجابة المتوقعة:**
```json
{
  "status": true,
  "data": [
    {
      "id": 1,
      "name": "تن",
      "phone": null,
      "email": "asaam4292@gmail.com",
      "profession": "تنمت",
      "experience": "1-2",
      "department": "نمكتخمتىهمن",
      "bio": "اتن",
      "price": "20000-30000",
      "status": true,
      "completed_requests": 6,
      "image": "http://127.0.0.1:8000/storage/46/01K818XEGHKDMQ6J38EBX7NY8V.png"
    }
  ]
}
```

#### POST `/api/consultants`
**البيانات المرسلة:**
```json
{
  "name": "أحمد علي",
  "email": "x555@example.com",
  "password": "12345678",
  "phone": "4654456",
  "profession": "طبيب نفسي",
  "experience": "4-6",
  "department_id": 2,
  "bio": "أهتم بالصحة النفسية للأطفال والمراهقين",
  "price": "20000-30000",
  "completed_requests": 0
}
```

**الاستجابة المتوقعة:**
```json
{
  "status": true,
  "message": "تم التسجيل بنجاح",
  "data": {...}
}
```

### 3. طلبات الاستشارة (Consultation Requests)

#### POST `/api/consultation-requests`
**البيانات المرسلة:**
```json
{
  "title": "استشارة نفسية للأطفال",
  "phone": "4545421",
  "description": "أحتاج إلى نصائح حول التعامل مع طفل قلق ومتوتر في المدرسة.",
  "consultation_date": "2025-10-25",
  "consultant_id": 1
}
```

**الاستجابة المتوقعة:**
```json
{
  "status": true,
  "message": "تم إرسال الطلب بنجاح",
  "data": {...}
}
```

## معالجة الأخطاء

الموقع يتعامل مع الأخطاء بالطرق التالية:

1. **أخطاء الشبكة**: يعرض رسالة خطأ للمستخدم
2. **البيانات الفارغة**: يعرض رسالة "لا توجد بيانات"
3. **حالات التحميل**: يعرض Skeleton loading أثناء جلب البيانات

## CORS Configuration

تأكد من تكوين CORS في الـ Backend للسماح بالطلبات من:

```
http://localhost:5173
http://localhost:3000
```

في Laravel، أضف في `config/cors.php`:

```php
'allowed_origins' => [
    'http://localhost:5173',
    'http://localhost:3000',
],
```

## اختبار الـ API

للتأكد من أن الـ API يعمل بشكل صحيح:

1. افتح Developer Tools في المتصفح
2. انتقل إلى تبويب Network
3. تصفح الموقع وشاهد الطلبات المرسلة
4. تحقق من الاستجابات والأخطاء

## ملاحظات مهمة

1. **reCAPTCHA**: استبدل المفتاح التجريبي بمفتاحك الحقيقي في:
   - `/pages/ConsultationRequestPage.tsx`
   - `/pages/RegisterConsultantPage.tsx`

2. **الصور**: تأكد من أن روابط الصور تعمل بشكل صحيح من API

3. **التحقق من البيانات**: الـ Backend يجب أن يتحقق من صحة البيانات

## استكشاف الأخطاء

إذا لم يتم جلب البيانات:

1. تحقق من أن الـ API يعمل: `http://127.0.0.1:8000/api/departments`
2. تحقق من إعدادات CORS
3. افحص Console في المتصفح للأخطاء
4. تأكد من تطابق هيكل الاستجابة مع المتوقع
