import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Users } from 'lucide-react';
import ConsultantCard from '../components/ConsultantCard';
import { Link } from 'react-router-dom';

export default function DepartmentPage() {
  const { slug } = useParams();
  const [department, setDepartment] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        setLoading(true);
        const { departmentsAPI } = await import('../services/api');
        const response = await departmentsAPI.getBySlug(slug || '');
        // Handle both direct object and nested data structure
        const data = response.data || response;
        setDepartment(data);
      } catch (error) {
        console.error('Error fetching department:', error);
        // Fallback to mock data if API fails
        const mockDepartments: any = {
          'web-development': {
            id: 1,
            name: 'استشارات البرمجة وتطوير الويب',
            slug: 'web-development',
            consultants: [
              {
                id: 1,
                name: 'أحمد محمد',
                email: 'ahmed@example.com',
                phone: null,
                profession: 'مطور Full Stack',
                experience: '5-7',
                bio: 'متخصص في تطوير تطبيقات الويب باستخدام React و Node.js مع خبرة واسعة في بناء أنظمة قابلة للتوسع',
                price: '25000-35000',
                completed_requests: 45,
                image: null,
                status: true,
              },
            ],
          },
          'cybersecurity': {
            id: 2,
            name: 'استشارات الأمن السيبراني',
            slug: 'cybersecurity',
            consultants: [],
          },
          'ai': {
            id: 3,
            name: 'استشارات الذكاء الاصطناعي',
            slug: 'ai',
            consultants: [],
          },
          'mobile-apps': {
            id: 4,
            name: 'استشارات تطوير التطبيقات',
            slug: 'mobile-apps',
            consultants: [],
          },
          'infrastructure': {
            id: 5,
            name: 'استشارات البنية التحتية',
            slug: 'infrastructure',
            consultants: [],
          },
          'databases': {
            id: 6,
            name: 'استشارات قواعد البيانات',
            slug: 'databases',
            consultants: [],
          },
        };
        setDepartment(mockDepartments[slug || ''] || null);
        console.info('Using fallback mock data - Backend API is not available');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchDepartment();
    }
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-12 bg-white rounded-lg mb-8 w-1/3" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 bg-white rounded-2xl" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!department) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4">القسم غير موجود</h2>
          <Link to="/" className="text-primary hover:underline">
            العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 py-20">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-muted-foreground mb-8"
        >
          <Link to="/" className="hover:text-primary transition-colors">
            الرئيسية
          </Link>
          <ArrowRight className="w-4 h-4" />
          <span className="text-foreground">{department.name}</span>
        </motion.div>

        {/* Department Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-8 md:p-12 mb-12 shadow-lg border border-primary/10 relative overflow-hidden"
        >
          <div className="absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1>{department.name}</h1>
                <p className="text-muted-foreground">
                  {department.consultants.length} استشاري متخصص
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Consultants Grid */}
        {department.consultants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {department.consultants.map((consultant: any, index: number) => (
              <ConsultantCard
                key={consultant.id}
                {...consultant}
                index={index}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-12 h-12 text-primary" />
            </div>
            <h3 className="mb-2">لا يوجد استشاريون حالياً</h3>
            <p className="text-muted-foreground mb-6">
              سيتم إضافة استشاريين متخصصين في هذا القسم قريباً
            </p>
            <Link
              to="/"
              className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:shadow-lg transition-all duration-300"
            >
              العودة للرئيسية
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
