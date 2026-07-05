// ConsultationRequestPage.tsx

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, Shield, Calendar } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner'; // تأكد من إصلاح الاستيراد إلى 'sonner'
import ReCAPTCHA from 'react-google-recaptcha';
import { useLocation } from 'react-router-dom'; // <--- الاستيراد الجديد

export default function ConsultationRequestPage() {
  const location = useLocation(); // <--- استخدام useLocation
  const passedState = location.state as { consultantId: number } | null;

  // استخراج الـ id إذا كان موجوداً وتحويله إلى string ليتوافق مع الـ state
  const initialConsultantId = passedState?.consultantId ? String(passedState.consultantId) : '';

  const [loading, setLoading] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [consultants, setConsultants] = useState<any[]>([]);
  
  const [formData, setFormData] = useState({
    title: '',
    phone: '',
    description: '',
    consultation_date: '',
    consultant_id: initialConsultantId, // <--- تعيين الـ ID الممرر كقيمة ابتدائية
  });

  const [errors, setErrors] = useState<any>({});

  useEffect(() => {
    const fetchConsultants = async () => {
      try {
        const { consultantsAPI } = await import('../services/api');
        const response = await consultantsAPI.getAll();
        const data = Array.isArray(response) ? response : response.data || [];
        setConsultants(data);
      } catch (error) {
        console.error('Error fetching consultants:', error);
      }
    };

    fetchConsultants();
    // Dependency array is empty, so it runs only once on mount.
  }, []);

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.title.trim()) {
      newErrors.title = 'عنوان الاستشارة مطلوب';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الهاتف مطلوب';
    } else if (!/^[0-9]{9}$/.test(formData.phone)) {
      newErrors.phone = 'رقم الهاتف غير صحيح (9 أرقام)';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'وصف الاستشارة مطلوب';
    } else if (formData.description.length < 20) {
      newErrors.description = 'الوصف يجب أن يكون 20 حرف على الأقل';
    }

    if (!formData.consultation_date) {
      newErrors.consultation_date = 'تاريخ الاستشارة مطلوب';
    }

    if (!captchaVerified) {
      newErrors.captcha = 'يرجى التحقق من أنك لست روبوت';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('يرجى تصحيح الأخطاء في النموذج');
      return;
    }

    setLoading(true);

    try {
      const { consultationRequestsAPI } = await import('../services/api');
      const requestData = {
        title: formData.title,
        phone: formData.phone,
        description: formData.description,
        consultation_date: formData.consultation_date,
        // تحويل الـ id إلى رقمي أو undefined إذا كان فارغاً
        consultant_id: formData.consultant_id ? Number(formData.consultant_id) : undefined, 
      };
      
      await consultationRequestsAPI.create(requestData);
      toast.success('تم إرسال طلب الاستشارة بنجاح! سنتواصل معك قريباً.');
      setFormData({ title: '', phone: '', description: '', consultation_date: '', consultant_id: initialConsultantId }); // إعادة تعيين مع الحفاظ على الـ ID الممرر
      setCaptchaVerified(false);
      setErrors({});
    } catch (error) {
      console.error('Error submitting consultation request:', error);
      toast.error('حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const selectedConsultantName = consultants.find(c => c.id.toString() === formData.consultant_id)?.name;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-block mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                <Send className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="mb-4">طلب استشارة تقنية</h1>
            <p className="text-muted-foreground">
              املأ النموذج أدناه وسنتواصل معك في أقرب وقت ممكن
            </p>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-primary/10 relative overflow-hidden"
          >
            {/* Decorative Elements */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-full blur-3xl" />

            <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
              {/* Title */}
              <div>
                <Label htmlFor="title">عنوان الاستشارة *</Label>
                <Input
                  id="title"
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="مثال: استشارة حول تطوير موقع إلكتروني"
                  className={`mt-2 bg-input-background border-primary/20 ${
                    errors.title ? 'border-destructive' : ''
                  }`}
                />
                {errors.title && (
                  <p className="text-destructive text-sm mt-1">{errors.title}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <Label htmlFor="phone">رقم الهاتف *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="05xxxxxxxx"
                  className={`mt-2 bg-input-background border-primary/20 ${
                    errors.phone ? 'border-destructive' : ''
                  }`}
                  dir="ltr"
                />
                {errors.phone && (
                  <p className="text-destructive text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Consultant Selection (Optional) / Display selected consultant */}
              {initialConsultantId && selectedConsultantName ? (
                // <--- إذا تم تمرير الـ ID بنجاح، اعرض اسم الاستشاري وأخفِ حقل الاختيار
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/10 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-primary">الاستشاري المختار:</p>
                        <p className="text-lg font-bold">{selectedConsultantName}</p>
                    </div>
                    {/* حقل مخفي لإرسال الـ ID مع الطلب */}
                    <input 
                        type="hidden" 
                        name="consultant_id" 
                        value={formData.consultant_id} 
                    />
                </div>
              ) : (
                // <--- إذا لم يتم تمرير ID، اعرض حقل اختيار الاستشاري التقليدي
                consultants.length > 0 && (
                  <div>
                    <Label htmlFor="consultant_id">اختر استشاري (اختياري)</Label>
                    <Select
                      value={formData.consultant_id || 'none'}
                      onValueChange={(value) => {
                        setFormData({ ...formData, consultant_id: value === 'none' ? '' : value });
                      }}
                    >
                      <SelectTrigger className="mt-2 bg-input-background border-primary/20">
                        <SelectValue placeholder="اختر استشاري أو اترك فارغاً" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">بدون تحديد</SelectItem>
                        {consultants.map((consultant) => (
                          <SelectItem key={consultant.id} value={consultant.id.toString()}>
                            {consultant.name} - {consultant.profession}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )
              )}

              {/* Consultation Date */}
              <div>
                <Label htmlFor="consultation_date">التاريخ المفضل للاستشارة *</Label>
                <div className="relative mt-2">
                  <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                  <Input
                    id="consultation_date"
                    name="consultation_date"
                    type="date"
                    value={formData.consultation_date}
                    onChange={handleChange}
                    className={`pr-12 bg-input-background border-primary/20 ${
                      errors.consultation_date ? 'border-destructive' : ''
                    }`}
                  />
                </div>
                {errors.consultation_date && (
                  <p className="text-destructive text-sm mt-1">{errors.consultation_date}</p>
                )}
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">وصف الاستشارة *</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="اشرح بالتفصيل ما تحتاجه من الاستشارة..."
                  rows={6}
                  className={`mt-2 bg-input-background border-primary/20 resize-none ${
                    errors.description ? 'border-destructive' : ''
                  }`}
                />
                <div className="flex justify-between items-center mt-1">
                  {errors.description ? (
                    <p className="text-destructive text-sm">{errors.description}</p>
                  ) : (
                    <p className="text-muted-foreground text-sm">
                      {formData.description.length} / 500 حرف
                    </p>
                  )}
                </div>
              </div>

              {/* reCAPTCHA */}
              <div className="flex flex-col items-center">
                <div className="transform scale-90 md:scale-100 origin-center">
                  <ReCAPTCHA
                    sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" // Test key - Replace with your actual site key
                    onChange={(value) => {
                      setCaptchaVerified(!!value);
                      if (errors.captcha) {
                        setErrors({ ...errors, captcha: '' });
                      }
                    }}
                    hl="ar"
                  />
                </div>
                {errors.captcha && (
                  <p className="text-destructive text-sm mt-2">{errors.captcha}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-xl transition-all duration-300"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    جاري الإرسال...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-5 h-5" />
                    إرسال الطلب
                  </span>
                )}
              </Button>

              {/* Security Note */}
              <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-lg border border-primary/10">
                <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  جميع البيانات محمية ومشفرة. لن نشارك معلوماتك مع أي طرف ثالث.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}