import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import DepartmentPage from './pages/DepartmentPage';
import ConsultantsPage from './pages/ConsultantsPage';
import ConsultationRequestPage from './pages/ConsultationRequestPage';
import RegisterConsultantPage from './pages/RegisterConsultantPage';
import AboutPage from './pages/AboutPage';
import ReportFormPage from './pages/ReportFormPage'; // <-- استيراد صفحة البلاغات

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/departments/:slug" element={<DepartmentPage />} />
            <Route path="/consultants" element={<ConsultantsPage />} />
            <Route path="/consultation-requests" element={<ConsultationRequestPage />} />
            <Route path="/register-consultant" element={<RegisterConsultantPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/reports/new" element={<ReportFormPage />} /> {/* <-- Route البلاغات */}
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}
