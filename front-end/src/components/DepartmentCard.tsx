import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Users } from 'lucide-react';

interface DepartmentCardProps {
  id: number;
  name: string;
  slug: string;
  consultantsCount?: number;
  index: number;
}

export default function DepartmentCard({ name, slug, consultantsCount = 0, index }: DepartmentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10 }}
      className="group"
    >
      <Link to={`/departments/${slug}`}>
        <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-primary/10">
          {/* 3D Background Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
          
          {/* Content */}
          <div className="relative z-10">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}
              className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6 shadow-lg"
            >
              <Users className="w-8 h-8 text-white" />
            </motion.div>
            
            <h3 className="mb-3 group-hover:text-primary transition-colors duration-300">
              {name}
            </h3>
            
            <p className="text-muted-foreground mb-4">
              {consultantsCount > 0 ? `${consultantsCount} استشاري متاح` : 'استشاريون متخصصون'}
            </p>
            
            <motion.div
              className="flex items-center gap-2 text-primary"
              whileHover={{ x: -5 }}
              transition={{ duration: 0.3 }}
            >
              <span>استكشف القسم</span>
              <ArrowLeft className="w-4 h-4" />
            </motion.div>
          </div>
          
          {/* 3D Border Effect */}
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/20 rounded-2xl transition-all duration-500" />
        </div>
      </Link>
    </motion.div>
  );
}
