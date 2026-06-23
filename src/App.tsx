import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomeContent from './components/HomeContent';
import AboutContent from './components/AboutContent';
import ProgramHub from './components/ProgramHub';
import ProgramContent from './components/ProgramContent';
import AcademyContent from './components/AcademyContent';
import BookingContent from './components/BookingContent';
import ContactContent from './components/ContactContent';
import Footer from './components/Footer';
import PrivacyContent from './components/PrivacyContent';
import TermsContent from './components/TermsContent';
import UpdatesContent from './components/UpdatesContent';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>
        {currentPage === 'home' && <HomeContent setCurrentPage={setCurrentPage} />}
        {currentPage === 'about' && <AboutContent />}
        {currentPage === 'program-hub' && <ProgramHub setCurrentPage={setCurrentPage} />}
        {currentPage === 'programs-live' && <ProgramContent setCurrentPage={setCurrentPage} />}
        {currentPage === 'academy' && <AcademyContent />}
        {currentPage === 'contact' && <ContactContent />}
        {currentPage === 'booking' && <BookingContent />}
        {currentPage === 'privacy' && <PrivacyContent />}
        {currentPage === 'terms' && <TermsContent />}
        {currentPage === 'updates' && <UpdatesContent />}
        {currentPage === 'admin' && <AdminDashboard />}
      </main>
      <Footer setCurrentPage={setCurrentPage} />
    </>
  );
}

export default App;
