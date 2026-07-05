import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Users } from 'lucide-react';
import ConsultantCard from '../components/ConsultantCard';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

export default function ConsultantsPage() {
  const [consultants, setConsultants] = useState<any[]>([]);
  const [filteredConsultants, setFilteredConsultants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  useEffect(() => {
    const fetchConsultants = async () => {
      try {
        setLoading(true);
        const { consultantsAPI } = await import('../services/api');
        const response = await consultantsAPI.getAll();
        // Handle both array and object responses
        const data = Array.isArray(response) ? response : response.data || [];
        setConsultants(data);
        setFilteredConsultants(data);
      } catch (error) {
        console.error('Error fetching consultants:', error);
        // Fallback to mock data if API fails
        const mockConsultants = [
          {
            id: 1,
            name: 'أحمد محمد',
            email: 'ahmed@example.com',
            phone: null,
            profession: 'مطور Full Stack',
            experience: '5-7',
            department: 'استشارات البرمجة وتطوير الويب',
            bio: 'متخصص في تطوير تطبيقات الويب باستخدام React و Node.js',
            price: '25000-35000',
            status: true,
            completed_requests: 45,
            image: null,
          },
          {
            id: 2,
            name: 'فاطمة علي',
            email: 'fatima@example.com',
            phone: null,
            profession: 'مطورة Frontend',
            experience: '3-5',
            department: 'استشارات البرمجة وتطوير الويب',
            bio: 'خبيرة في تصميم وتطوير واجهات المستخدم',
            price: '20000-30000',
            status: true,
            completed_requests: 32,
            image: null,
          },
        ];
        setConsultants(mockConsultants);
        setFilteredConsultants(mockConsultants);
        console.info('Using fallback mock data - Backend API is not available');
      } finally {
        setLoading(false);
      }
    };

    fetchConsultants();
  }, []);

  useEffect(() => {
    let filtered = consultants;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.profession.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.department.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by department
    if (selectedDepartment !== 'all') {
      filtered = filtered.filter((c) => c.department === selectedDepartment);
    }

    setFilteredConsultants(filtered);
  }, [searchTerm, selectedDepartment, consultants]);

  const departments = ['all', ...new Set(consultants.map((c) => c.department))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-block mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto shadow-lg">
              <Users className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="mb-4">جميع الاستشاريين</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            تصفح قائمة الاستشاريين المتخصصين واختر الأنسب لاحتياجاتك
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 mb-12 shadow-lg border border-primary/10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="ابحث بالاسم، التخصص، أو القسم..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-12 bg-input-background border-primary/20"
              />
            </div>

            {/* Department Filter */}
            <div className="relative">
              <Filter className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10 pointer-events-none" />
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="pr-12 bg-input-background border-primary/20">
                  <SelectValue placeholder="جميع الأقسام" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الأقسام</SelectItem>
                  {departments
                    .filter((d) => d !== 'all')
                    .map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-muted-foreground">
            عرض {filteredConsultants.length} من {consultants.length} استشاري
          </div>
        </motion.div>

        {/* Consultants Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-96 bg-white rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : filteredConsultants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredConsultants.map((consultant, index) => (
              <ConsultantCard key={consultant.id} {...consultant} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-12 h-12 text-primary" />
            </div>
            <h3 className="mb-2">لم يتم ا��عثور على نتائج</h3>
            <p className="text-muted-foreground">
              جرب تغيير معايير البحث أو الفلتر
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
