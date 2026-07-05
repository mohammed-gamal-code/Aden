import { Sparkles, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-primary via-secondary to-accent text-white mt-20 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />
      
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm">منصة الاستشارات</div>
                <div className="text-xs text-white/70">التقنية المتخصصة</div>
              </div>
            </div>
            <p className="text-white/80 leading-relaxed text-sm">
              منصة رائدة في تقديم الاستشارات التقنية المتخصصة من نخبة من الخبراء في مختلف المجالات التقنية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-white/80 hover:text-white transition-colors inline-flex items-center gap-1 hover:gap-2">
                  <span>الرئيسية</span>
                </Link>
              </li>
              <li>
                <Link to="/consultants" className="text-white/80 hover:text-white transition-colors inline-flex items-center gap-1 hover:gap-2">
                  <span>الاستشاريون</span>
                </Link>
              </li>
              <li>
                <Link to="/consultation-requests" className="text-white/80 hover:text-white transition-colors inline-flex items-center gap-1 hover:gap-2">
                  <span>طلب استشارة</span>
                </Link>
              </li>
              <li>
                <Link to="/register-consultant" className="text-white/80 hover:text-white transition-colors inline-flex items-center gap-1 hover:gap-2">
                  <span>التسجيل كاستشاري</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/80 hover:text-white transition-colors inline-flex items-center gap-1 hover:gap-2">
                  <span>من نحن</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm">تواصل معنا</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:info@AdenConsultingPlatform.com">info@AdenConsultingPlatform.com</a>
              </li>
              <li className="flex items-center gap-2 text-white/80 hover:text-white transition-colors">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+967780657288">+967 780 657 288</a>
              </li>
              <li className="flex items-center gap-2 text-white/80">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>اليمن - عدن</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center">
          <p className="text-white/70 text-sm">
            © {currentYear} منصة الاستشارات التقنية. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
