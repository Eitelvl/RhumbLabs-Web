import { useEffect } from 'react';
import { captaDeletionCopy, CaptaDeletionContent } from '../components/CaptaDeletionContent';
import Footer from '../components/Footer';
import TopBar from '../components/TopBar';
import { useLanguage } from '../context/LanguageContext';

export default function CaptaDeleteAccountPage() {
  const { language } = useLanguage();

  useEffect(() => {
    document.title = `${captaDeletionCopy[language].title} | Rhumb Labs`;
  }, [language]);

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      <TopBar />
      <main className="flex-1 pt-32 pb-32">
        <CaptaDeletionContent language={language} />
      </main>
      <Footer />
    </div>
  );
}
