import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { UserPlus, Shield, Upload } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { toast } from 'sonner@2.0.3';
import ReCAPTCHA from 'react-google-recaptcha';

export default function RegisterConsultantPage() {
  const [loading, setLoading] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [departments, setDepartments] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    profession: '',
    experience: '',
    department_id: '',
    bio: '',
    price: '',
  });

  const [errors, setErrors] = useState<any>({});

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const { departmentsAPI } = await import('../services/api');
        const response = await departmentsAPI.getAll();
        const data = Array.isArray(response) ? response : response.data || [];
        setDepartments(data);
      } catch (error) {
        console.error('Error fetching departments:', error);
        setDepartments([]);
      }
    };

    fetchDepartments();
  }, []);

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.name.trim()) {
      newErrors.name = 'الاسم مطلوب';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'البريد الإلكتروني مطلوب';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }

    if (!formData.password) {
      newErrors.password = 'كلمة المرور مطلوبة';
    } else if (formData.password.length < 8) {
      newErrors.password = 'كلمة المرور يجب أن تكون 8 أحرف على الأقل';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الهاتف مطلوب';
    } else if (!/^[0-9]{9}$/.test(formData.phone)) {
      newErrors.phone = 'رقم الهاتف غير صحيح (9 أرقام)';
    }

    if (!formData.profession.trim()) {
      newErrors.profession = 'التخصص مطلوب';
    }

    if (!formData.experience) {
      newErrors.experience = 'سنوات الخبرة مطلوبة';
    }

    if (!formData.department_id) {
      newErrors.department_id = 'القسم مطلوب';
    }

    if (!formData.bio.trim()) {
      newErrors.bio = 'السيرة الذاتية مطلوبة';
    } else if (formData.bio.length < 20) {
      newErrors.bio = 'السيرة الذاتية يجب أن تكون 20 حرف على الأقل';
    }

    if (!formData.price) {
      newErrors.price = 'السعر المتوقع مطلوب';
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
      const { consultantsAPI } = await import('../services/api');
      const registrationData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        profession: formData.profession,
        experience: formData.experience,
        department_id: Number(formData.department_id),
        bio: formData.bio,
        price: formData.price,
        image: null,
      };
      
      await consultantsAPI.register(registrationData);
      toast.success('تم التسجيل بنجاح! سيتم مراجعة طلبك والتواصل معك قريباً.');
      setFormData({
        name: '',
        email: '',
        password: '',
        phone: '',
        profession: '',
        experience: '',
        department_id: '',
        bio: '',
        price: '',
      });
      setCaptchaVerified(false);
      setErrors({});
    } catch (error) {
      console.error('Error registering consultant:', error);
      toast.error('حدث خطأ أثناء التسجيل. يرجى التحقق من البيانات والمحاولة مرة أخرى.');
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

  const experienceOptions = [
    { value: '1-2', label: 'من 1 إلى 2 سنة' },
    { value: '2-4', label: 'من 2 إلى 4 سنوات' },
    { value: '4-6', label: 'من 4 إلى 6 سنوات' },
    { value: '7+', label: '7 سنوات وأكثر' },
  ];
   
  const priceOptions = [
    { value: '20000', label: '20,000 ريال' },
    { value: '20000-30000', label: '20,000 - 30,000 ريال' },
    { value: '30000-40000', label: '30,000 - 40,000 ريال' },
    { value: '50000+', label: 'أكثر من 50,000 ريال' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-block mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                <UserPlus className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="mb-4">التسجيل كاستشاري تقني</h1>
            <p className="text-muted-foreground">
              انضم إلى منصتنا وشارك خبرتك مع الآلاف من العملاء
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
              {/* Name and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name">الاسم الكامل *</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="أحمد محمد"
                    className={`mt-2 bg-input-background border-primary/20 ${
                      errors.name ? 'border-destructive' : ''
                    }`}
                  />
                  {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <Label htmlFor="email">البريد الإلكتروني *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@domain.com"
                    className={`mt-2 bg-input-background border-primary/20 ${
                      errors.email ? 'border-destructive' : ''
                    }`}
                    dir="ltr"
                  />
                  {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Password and Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="password">كلمة المرور *</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className={`mt-2 bg-input-background border-primary/20 ${
                      errors.password ? 'border-destructive' : ''
                    }`}
                  />
                  {errors.password && (
                    <p className="text-destructive text-sm mt-1">{errors.password}</p>
                  )}
                </div>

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
                  {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
                </div>
              </div>

              {/* Profession */}
              <div>
                <Label htmlFor="profession">التخصص *</Label>
                <Input
                  id="profession"
                  name="profession"
                  type="text"
                  value={formData.profession}
                  onChange={handleChange}
                  placeholder="مثال: مطور Full Stack"
                  className={`mt-2 bg-input-background border-primary/20 ${
                    errors.profession ? 'border-destructive' : ''
                  }`}
                />
                {errors.profession && (
                  <p className="text-destructive text-sm mt-1">{errors.profession}</p>
                )}
              </div>

              {/* Experience and Department */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="experience">سنوات الخبرة *</Label>
                  <Select
                    value={formData.experience}
                    onValueChange={(value) => {
                      setFormData({ ...formData, experience: value });
                      if (errors.experience) {
                        setErrors({ ...errors, experience: '' });
                      }
                    }}
                  >
                    <SelectTrigger
                      className={`mt-2 bg-input-background border-primary/20 ${
                        errors.experience ? 'border-destructive' : ''
                      }`}
                    >
                      <SelectValue placeholder="اختر سنوات الخبرة" />
                    </SelectTrigger>
                    <SelectContent>
                      {experienceOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.experience && (
                    <p className="text-destructive text-sm mt-1">{errors.experience}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="department_id">القسم *</Label>
                  <Select
                    value={formData.department_id}
                    onValueChange={(value) => {
                      setFormData({ ...formData, department_id: value });
                      if (errors.department_id) {
                        setErrors({ ...errors, department_id: '' });
                      }
                    }}
                  >
                    <SelectTrigger
                      className={`mt-2 bg-input-background border-primary/20 ${
                        errors.department_id ? 'border-destructive' : ''
                      }`}
                    >
                      <SelectValue placeholder="اختر القسم" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept.id} value={dept.id.toString()}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.department_id && (
                    <p className="text-destructive text-sm mt-1">{errors.department_id}</p>
                  )}
                </div>
              </div>

              {/* Price */}
              <div>
                <Label htmlFor="price">السعر المتوقع *</Label>
                <Select
                  value={formData.price}
                  onValueChange={(value) => {
                    setFormData({ ...formData, price: value });
                    if (errors.price) {
                      setErrors({ ...errors, price: '' });
                    }
                  }}
                >
                  <SelectTrigger
                    className={`mt-2 bg-input-background border-primary/20 ${
                      errors.price ? 'border-destructive' : ''
                    }`}
                  >
                    <SelectValue placeholder="اختر النطاق السعري" />
                  </SelectTrigger>
                  <SelectContent>
                    {priceOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.price && <p className="text-destructive text-sm mt-1">{errors.price}</p>}
              </div>

              {/* Bio */}
              <div>
                <Label htmlFor="bio">السيرة الذاتية *</Label>
                <Textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="اكتب نبذة مختصرة عن خبراتك ومهاراتك..."
                  rows={6}
                  className={`mt-2 bg-input-background border-primary/20 resize-none ${
                    errors.bio ? 'border-destructive' : ''
                  }`}
                />
                <div className="flex justify-between items-center mt-1">
                  {errors.bio ? (
                    <p className="text-destructive text-sm">{errors.bio}</p>
                  ) : (
                    <p className="text-muted-foreground text-sm">
                      {formData.bio.length} / 1000 حرف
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
                    جاري التسجيل...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <UserPlus className="w-5 h-5" />
                    إنشاء حساب
                  </span>
                )}
              </Button>

              {/* Security Note */}
              <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-lg border border-primary/10">
                <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  جميع البيانات محمية ومشفرة. سيتم مراجعة طلبك من قبل فريقنا قبل الموافقة.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
