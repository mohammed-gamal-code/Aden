import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Shield, Zap } from 'lucide-react';
import DepartmentCard from '../components/DepartmentCard';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [departments, setDepartments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        setLoading(true);
        const { departmentsAPI } = await import('../services/api');
        const response = await departmentsAPI.getAll();
        // Handle both array and object responses
        const data = Array.isArray(response) ? response : response.data || [];
        setDepartments(data);
      } catch (error) {
        console.error('Error fetching departments:', error);
        console.info('Using fallback mock data - Backend API is not available');
        // Fallback to mock data if API fails
        setDepartments([
          { id: 1, name: 'استشارات البرمجة وتطوير الويب', slug: 'web-development', status: 1, consultants: [] },
          { id: 2, name: 'استشارات الأمن السيبراني', slug: 'cybersecurity', status: 1, consultants: [] },
          { id: 3, name: 'استشارات الذكاء الاصطناعي', slug: 'ai', status: 1, consultants: [] },
          { id: 4, name: 'استشارات تطوير التطبيقات', slug: 'mobile-apps', status: 1, consultants: [] },
          { id: 5, name: 'استشارات البنية التحتية', slug: 'infrastructure', status: 1, consultants: [] },
          { id: 6, name: 'استشارات قواعد البيانات', slug: 'databases', status: 1, consultants: [] },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchDepartments();
  }, []);

  const features = [
    {
      icon: Shield,
      title: 'موثوق وآمن',
      description: 'جميع الاستشاريين معتمدون وذوو خبرة عالية',
    },
    {
      icon: Zap,
      title: 'سريع وفعال',
      description: 'احصل على استشارتك في وقت قياسي',
    },
    {
      icon: TrendingUp,
      title: 'جودة عالية',
      description: 'استشارات متخصصة تساعدك على النجاح',
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-secondary to-accent text-white py-20 md:py-32">
        {/* Animated Background Elements */}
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
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-white/5 rounded-full blur-3xl"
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
                <Sparkles className="w-10 h-10" />
              </div>
            </motion.div>

            <h1 className="mb-6 text-4xl md:text-6xl">
              منصة الاستشارات التقنية
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed">
              احصل على استشارات تقنية متخصصة من نخبة من الخبراء في مختلف المجالات التقنية
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <a
                href="#departments"
                className="px-8 py-4 bg-white text-primary rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                استكشف الأقسام
              </a>
              <a
                href="/consultants"
                className="px-8 py-4 bg-white/10 backdrop-blur-lg text-white border-2 border-white/30 rounded-xl hover:bg-white/20 hover:scale-105 transition-all duration-300"
              >
                جميع الاستشاريين
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 + 0.3 }}
              whileHover={{ y: -5 }}
              className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-primary/10"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg"
              >
                <feature.icon className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Departments Section */}
      <section id="departments" className="py-20 bg-gradient-to-br from-background to-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="mb-4">أقسام الاستشارات</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              اختر القسم المناسب لك واحصل على استشارة متخصصة من خبراء في المجال
            </p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-64 bg-white rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : departments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {departments.map((dept, index) => (
                <DepartmentCard
                  key={dept.id}
                  id={dept.id}
                  name={dept.name}
                  slug={dept.slug}
                  consultantsCount={dept.consultants?.length || 0}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-12 h-12 text-primary" />
              </div>
              <h3 className="mb-2">لا توجد أقسام متاحة حالياً</h3>
              <p className="text-muted-foreground">
                يرجى التحقق من اتصالك بالإنترنت أو المحاولة مرة أخرى لاحقاً
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-primary to-accent rounded-3xl p-12 md:p-16 text-white text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
            
            <div className="relative z-10">
              <h2 className="mb-4 text-3xl md:text-4xl">هل أنت استشاري تقني؟</h2>
              <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                انضم إلى منصتنا وشارك خبرتك مع الآلاف من العملاء الباحثين عن الاستشارات التقنية
              </p>
              <a
                href="/register-consultant"
                className="inline-block px-8 py-4 bg-white text-primary rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                سجل كاستشاري الآن
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
