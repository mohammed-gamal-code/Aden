# دليل البدء السريع

## ✅ الموقع جاهز للعمل!

الموقع يعمل حالياً بشكل كامل مع **بيانات تجريبية**. لا حاجة لـ Backend API للتجربة.

## 🎯 المميزات المتوفرة

### 1. الصفحات
- ✅ الصفحة الرئيسية - عرض الأقسام
- ✅ صفحة القسم - عرض الاستشاريين في كل قسم
- ✅ صفحة جميع الاستشاريين - مع بحث وفلترة
- ✅ صفحة طلب استشارة - نموذج كامل مع validation
- ✅ صفحة التسجيل كاستشاري - نموذج كامل
- ✅ صفحة من نحن

### 2. المكونات
- ✅ هيدر محسّن مع active states
- ✅ فوتر احترافي
- ✅ بطاقات ثلاثية الأبعاد
- ✅ تأثيرات حركية متقدمة
- ✅ تصميم متجاوب 100%

### 3. الوظائف
- ✅ بحث وفلترة الاستشاريين
- ✅ نماذج مع validation كامل
- ✅ حماية reCAPTCHA (مفتاح تجريبي)
- ✅ رسائل toast للإشعارات
- ✅ دعم RTL كامل

## 🔌 ربط Backend API (اختياري)

إذا كنت تريد ربط الموقع مع Backend حقيقي:

### 1. تشغيل Laravel Backend
```bash
cd /path/to/backend
php artisan serve
```

### 2. التأكد من عمل الـ Endpoints
- `GET http://127.0.0.1:8000/api/departments`
- `GET http://127.0.0.1:8000/api/departments/{slug}`
- `GET http://127.0.0.1:8000/api/consultants`
- `POST http://127.0.0.1:8000/api/consultants`
- `POST http://127.0.0.1:8000/api/consultation-requests`

### 3. تفعيل CORS في Backend
```php
// config/cors.php
'paths' => ['api/*'],
'allowed_origins' => ['*'],
'allowed_methods' => ['*'],
```

### 4. إعادة تحميل الموقع
سيكتشف الموقع تلقائياً توفر Backend ويستخدمه!

## 📝 ملاحظات مهمة

### رسائل Console
إذا رأيت في Console:
```
API Error: Error: HTTP error! status: 404
Error fetching departments: ...
```

**هذا طبيعي!** يعني أن Backend غير متوفر، والموقع يستخدم بيانات تجريبية.

### اختبار بدون Backend
الموقع يعمل بالكامل بدون Backend:
- ✅ جميع الصفحات تعمل
- ✅ النماذج تعمل (لن ترسل للخادم فقط)
- ✅ البيانات التجريبية تظهر بشكل طبيعي

## 🔧 تخصيص reCAPTCHA

المفتاح الحالي هو مفتاح تجريبي من Google.

للحصول على مفتاحك الخاص:
1. اذهب إلى: https://www.google.com/recaptcha/admin
2. سجّل موقعك
3. احصل على Site Key
4. استبدل المفتاح في:
   - `/pages/ConsultationRequestPage.tsx`
   - `/pages/RegisterConsultantPage.tsx`

ابحث عن: `6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI`

## 🎨 التخصيص

### الألوان
الألوان الأساسية في `/styles/globals.css`:
- `--primary`: اللون الأساسي (أزرق)
- `--secondary`: لون ثانوي
- `--accent`: لون تمييز

### الخط
الخط الحالي: **Tajawal** (من Google Fonts)

لتغييره، عدّل في `/styles/globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');

body {
  font-family: 'YourFont', sans-serif;
}
```

## 🚀 النشر

الموقع جاهز للنشر على:
- Vercel
- Netlify
- GitHub Pages
- أي خدمة استضافة static

لا حاجة لإعدادات خاصة!

## 📚 الملفات المرجعية

- `README.md` - توثيق شامل
- `API_INTEGRATION.md` - دليل ربط API
- `API_TEST.md` - اختبار الاتصال بـ API
- `QUICK_START.md` - هذا الملف

## ❓ الأسئلة الشائعة

**س: هل الموقع يعمل بدون Backend؟**  
ج: نعم! تماماً. يعمل مع بيانات تجريبية.

**س: متى أحتاج Backend؟**  
ج: عندما تريد حفظ البيانات الحقيقية (الطلبات، الاستشاريين، إلخ).

**س: كيف أعرف أن Backend يعمل؟**  
ج: لن ترى رسائل خطأ في Console، والبيانات ستكون من الخادم.

**س: هل يمكن تغيير اللغة للإنجليزية؟**  
ج: نعم، لكن يحتاج تعديل جميع النصوص يدوياً.

## 🎉 استمتع!

الموقع جاهز وكامل. ابدأ باستخدامه مباشرة!
