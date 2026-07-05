import { motion } from 'motion/react';
import { Target, Eye, Heart, Users, Shield, Zap, Award, TrendingUp } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: 'الثقة والأمان',
      description: 'نضمن لك تجربة آمنة وموثوقة مع استشاريين معتمدين',
    },
    {
      icon: Zap,
      title: 'السرعة والكفاءة',
      description: 'نوفر لك الاستشارات في وقت قياسي دون التأثير على الجودة',
    },
    {
      icon: Award,
      title: 'الجودة العالية',
      description: 'جميع استشارينا من ذوي الخبرة العالية والمهارات المتقدمة',
    },
    {
      icon: TrendingUp,
      title: 'التطور المستمر',
      description: 'نواكب أحدث التقنيات والاتجاهات في المجال التقني',
    },
  ];

  const stats = [
    { number: '500+', label: 'استشاري معتمد' },
    { number: '2000+', label: 'استشارة مكتملة' },
    { number: '95%', label: 'نسبة الرضا' },
    { number: '24/7', label: 'دعم متواصل' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-secondary to-accent text-white py-20 md:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute -top-1/2 -right-1/2 w-full h-full bg-white/5 rounded-full blur-3xl"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-block mb-6"
            >
              <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mx-auto shadow-2xl">
                <Users className="w-10 h-10" />
              </div>
            </motion.div>

            <h1 className="mb-6 text-4xl md:text-6xl">من نحن</h1>

            <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
              منصة رائدة في تقديم الاستشارات التقنية المتخصصة
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-br from-background to-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6 shadow-lg">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="mb-6">رسالتنا</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                نسعى لتوفير منصة موثوقة تجمع بين الخبراء التقنيين والعملاء الباحثين عن
                الاستشارات المتخصصة في مختلف المجالات التقنية.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                نؤمن بأن المعرفة التقنية يجب أن تكون متاحة للجميع، ونعمل على تسهيل
                الوصول إلى الخبراء المتخصصين بطريقة سهلة وآمنة.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-primary/10 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl" />

                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6 shadow-lg">
                    <Eye className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="mb-4">رؤيتنا</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    أن نكون المنصة الأولى في العالم العربي للاستشارات التقنية، ونساهم
                    في تطوير المجتمع التقني من خلال ربط الخبرات والكفاءات بمن يحتاجها.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6 shadow-lg mx-auto">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h2 className="mb-4">قيمنا</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              نلتزم بمجموعة من القيم الأساسية التي توجه عملنا وتضمن تقديم أفضل خدمة
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="text-center p-8 rounded-2xl bg-gradient-to-br from-background to-primary/5 hover:shadow-xl transition-all duration-300 border border-primary/10"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                >
                  <value.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-background to-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4">فريق العمل</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              نحن فريق متحمس من المحترفين التقنيين الذين يؤمنون بقوة المعرفة المشتركة
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-white rounded-3xl p-12 text-center overflow-hidden shadow-xl border border-primary/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />

            <div className="relative z-10">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="mb-4">انضم إلى عائلتنا</h3>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                نحن دائماً نبحث عن مواهب جديدة للانضمام إلى فريقنا. سواء كنت استشارياً
                متخصصاً أو تريد العمل معنا، نحن نرحب بك!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="/register-consultant"
                  className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  سجل كاستشاري
                </a>
                <a
                  href="mailto:info@consultation.com"
                  className="px-8 py-4 bg-white border-2 border-primary/20 text-primary rounded-xl hover:bg-primary/5 hover:scale-105 transition-all duration-300"
                >
                  تواصل معنا
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
