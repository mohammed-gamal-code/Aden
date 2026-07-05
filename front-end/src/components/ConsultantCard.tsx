// ConsultantCard.tsx

import { motion } from 'motion/react';
import { Mail, Award, Briefcase, DollarSign, User } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link } from 'react-router-dom';

interface ConsultantCardProps {
  id: number; // يجب أن يكون موجوداً
  name: string;
  email: string;
  profession: string;
  experience: string;
  bio: string;
  price: string;
  completed_requests: number;
  image?: string | null;
  department?: string;
  index: number;
}

export default function ConsultantCard({
  id, // <--- تم استقبال الـ ID هنا
  name,
  email,
  profession,
  experience,
  bio,
  price,
  completed_requests,
  image,
  department,
  index,
}: ConsultantCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      className="group"
    >
      <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-primary/10">
        {/* 3D Background Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Decorative Circle */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
        
        {/* Image Section */}
        <div className="relative h-48 bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
          {image ? (
            <ImageWithFallback
              src={image}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
            </div>
          )}
          
          {/* Stats Badge */}
          <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" />
              <span className="text-sm">{completed_requests} استشارة مكتملة</span>
            </div>
          </div>
        </div>
        
        {/* Content Section */}
        <div className="relative z-10 p-6">
          <h3 className="mb-2 group-hover:text-primary transition-colors duration-300">
            {name}
          </h3>
          
          <div className="flex items-center gap-2 text-muted-foreground mb-3">
            <Briefcase className="w-4 h-4" />
            <span className="text-sm">{profession}</span>
          </div>
          
          {department && (
            <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm mb-3">
              {department}
            </div>
          )}
          
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {bio}
          </p>
          
          <div className="flex items-center justify-between mb-4 text-sm">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Award className="w-4 h-4" />
              <span>الخبرة: {experience} سنوات</span>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <DollarSign className="w-4 h-4" />
              <span>{price} ريال</span>
            </div>
          </div>
          
          <div className="flex gap-2">
            {/* التعديل الرئيسي: تمرير الـ ID عبر state */}
            <Link 
                to="/consultation-requests" 
                state={{ consultantId: id }} // <--- هنا يتم تخزين الـ ID
                className="flex-1"
            >
              <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-all duration-300">
                طلب استشارة
              </Button>
            </Link>
            <Button variant="outline" size="icon" className="border-primary/20 hover:bg-primary/5">
              <Mail className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}