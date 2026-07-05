import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Shield, Calendar } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';
import ReCAPTCHA from 'react-google-recaptcha';
import { reportsAPI } from '../services/api';

export default function ReportForm() {
  const [loading, setLoading] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    request_title: '',
    description: '',
    request_date: '',
    consultant_name: '',
    consultant_phone: '',
    request_number: '',
  });
  const [errors, setErrors] = useState<any>({});

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.title.trim()) newErrors.title = 'العنوان مطلوب';
    if (!formData.request_title.trim()) newErrors.request_title = 'عنوان الطلب مطلوب';
    if (!formData.description.trim()) newErrors.description = 'الوصف مطلوب';
    if (!formData.request_date.trim()) newErrors.request_date = 'تاريخ الطلب مطلوب';
    if (!formData.consultant_name.trim()) newErrors.consultant_name = 'اسم المستشار مطلوب';
    if (!formData.consultant_phone.trim()) newErrors.consultant_phone = 'رقم الهاتف مطلوب';
    if (!formData.request_number.trim()) newErrors.request_number = 'رقم الطلب مطلوب';
    if (!captchaVerified) newErrors.captcha = 'يرجى التحقق من أنك لست روبوت';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('يرجى تصحيح الأخطاء في النموذج');
      return;
    }

    setLoading(true);
    try {
      await reportsAPI.create(formData);
      toast.success('تم إرسال التقرير بنجاح!');
      setFormData({
        title: '',
        request_title: '',
        description: '',
        request_date: '',
        consultant_name: '',
        consultant_phone: '',
        request_number: '',
      });
      setCaptchaVerified(false);
      setErrors({});
    } catch (error) {
      console.error('Error submitting report:', error);
      toast.error('حدث خطأ أثناء إرسال التقرير. حاول مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <div className="inline-block mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                <Send className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="mb-4">إرسال تقرير</h1>
            <p className="text-muted-foreground">يمكنك إرسال أي مشكلة أو طلب صيانة من هنا</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-primary/10 relative overflow-hidden">
            <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
              <div>
                <Label htmlFor="title">العنوان *</Label>
                <Input id="title" name="title" value={formData.title} onChange={handleChange} placeholder="مثال: انقطاع الإنترنت" className={`mt-2 bg-input-background border-primary/20 ${errors.title ? 'border-destructive' : ''}`} />
                {errors.title && <p className="text-destructive text-sm mt-1">{errors.title}</p>}
              </div>

              <div>
                <Label htmlFor="request_title">عنوان الطلب *</Label>
                <Input id="request_title" name="request_title" value={formData.request_title} onChange={handleChange} placeholder="طلب صيانة عاجل" className={`mt-2 bg-input-background border-primary/20 ${errors.request_title ? 'border-destructive' : ''}`} />
                {errors.request_title && <p className="text-destructive text-sm mt-1">{errors.request_title}</p>}
              </div>

              <div>
                <Label htmlFor="description">الوصف *</Label>
                <Textarea id="description" name="description" value={formData.description} onChange={handleChange} placeholder="اكتب وصف المشكلة..." rows={5} className={`mt-2 bg-input-background border-primary/20 ${errors.description ? 'border-destructive' : ''}`} />
                {errors.description && <p className="text-destructive text-sm mt-1">{errors.description}</p>}
              </div>

              <div>
                <Label htmlFor="request_date">تاريخ الطلب *</Label>
                <Input id="request_date" name="request_date" type="date" value={formData.request_date} onChange={handleChange} className={`mt-2 bg-input-background border-primary/20 ${errors.request_date ? 'border-destructive' : ''}`} />
                {errors.request_date && <p className="text-destructive text-sm mt-1">{errors.request_date}</p>}
              </div>

              <div>
                <Label htmlFor="consultant_name">اسم المستشار *</Label>
                <Input id="consultant_name" name="consultant_name" value={formData.consultant_name} onChange={handleChange} placeholder="أحمد علي" className={`mt-2 bg-input-background border-primary/20 ${errors.consultant_name ? 'border-destructive' : ''}`} />
                {errors.consultant_name && <p className="text-destructive text-sm mt-1">{errors.consultant_name}</p>}
              </div>

              <div>
                <Label htmlFor="consultant_phone">رقم الهاتف *</Label>
                <Input id="consultant_phone" name="consultant_phone" value={formData.consultant_phone} onChange={handleChange} placeholder="777123456" className={`mt-2 bg-input-background border-primary/20 ${errors.consultant_phone ? 'border-destructive' : ''}`} />
                {errors.consultant_phone && <p className="text-destructive text-sm mt-1">{errors.consultant_phone}</p>}
              </div>

              <div>
                <Label htmlFor="request_number">رقم المرسل *</Label>
                <Input id="request_number" name="request_number" value={formData.request_number} onChange={handleChange} placeholder="111" className={`mt-2 bg-input-background border-primary/20 ${errors.request_number ? 'border-destructive' : ''}`} />
                {errors.request_number && <p className="text-destructive text-sm mt-1">{errors.request_number}</p>}
              </div>

              <div className="flex flex-col items-center">
                <div className="transform scale-90 md:scale-100 origin-center">
                  <ReCAPTCHA sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI" onChange={(value) => setCaptchaVerified(!!value)} hl="ar" />
                </div>
                {errors.captcha && <p className="text-destructive text-sm mt-2">{errors.captcha}</p>}
              </div>

              <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-xl transition-all duration-300">
                {loading ? 'جاري الإرسال...' : 'إرسال التقرير'}
              </Button>

              <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-lg border border-primary/10">
                <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">جميع البيانات محمية ومشفرة. سيتم مراجعة طلبك من قبل فريقنا قبل الموافقة.</p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
