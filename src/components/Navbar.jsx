import { useTranslation } from 'react-i18next';

export default function Navbar({ setActiveTab, onLogout }) {
  const { t, i18n } = useTranslation();

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
  };

  const goToTab = (tabName) => {
    setActiveTab(tabName);
    document.getElementById('sobre-mi')?.scrollIntoView({ behavior: 'smooth' });
  };
  const goToProjects = () => {
    document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' });
  };
  const goToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-darkBg/90 backdrop-blur-sm border-b border-brandBlue/20 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* LOGO TRADUCIDO */}
        <div className="text-xl font-bold cursor-pointer">
          {t('navbar.logoPrefix')}<span className="text-brandBlue">{t('navbar.logoSuffix')}</span>
        </div>

        <ul className="flex items-center space-x-8 text-sm font-medium text-gray-300">
          <li className="relative group py-6">
            <button className="flex items-center gap-1 hover:text-brandBlue transition-colors cursor-pointer">
              {t('navbar.about')}
              <svg className="w-4 h-4 transform transition-transform duration-300 group-hover:rotate-90 group-hover:text-brandBlue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
            <ul className="absolute top-[60px] left-0 w-48 bg-darkCard border border-brandBlue/20 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden flex flex-col">
              <li onClick={() => goToTab('whoAmI')} className="px-4 py-3 hover:bg-brandBlue/10 hover:text-brandBlue cursor-pointer">{t('navbar.whoAmI')}</li>
              <li onClick={() => goToTab('skills')} className="px-4 py-3 hover:bg-brandBlue/10 hover:text-brandBlue cursor-pointer">{t('navbar.skills')}</li>
              <li onClick={() => goToTab('extras')} className="px-4 py-3 hover:bg-brandBlue/10 hover:text-brandBlue cursor-pointer">{t('navbar.extras')}</li>
              <li onClick={() => goToTab('project')} className="px-4 py-3 hover:bg-brandBlue/10 hover:text-brandBlue cursor-pointer">{t('navbar.futureProjects')}</li>
            </ul>
          </li>
          <li onClick={goToProjects} className="hover:text-brandBlue transition-colors cursor-pointer">{t('navbar.projects')}</li>
          <li onClick={goToContact} className="hover:text-brandBlue transition-colors cursor-pointer">{t('navbar.contact')}</li>
        </ul>

        <div className="flex items-center space-x-6">
          <div className="relative group py-6">
            <button className="flex items-center gap-1 hover:text-brandBlue transition-colors cursor-pointer text-sm font-medium text-gray-300">
              🌐 {i18n.language.toUpperCase()}
              <svg className="w-4 h-4 transform transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <ul className="absolute top-[60px] right-0 w-32 bg-darkCard border border-brandBlue/20 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden flex flex-col text-sm text-gray-300 z-50">
              <li onClick={() => handleLanguageChange('es')} className="px-4 py-3 hover:bg-brandBlue/10 hover:text-brandBlue cursor-pointer flex justify-between items-center">Español <span>🇪🇸</span></li>
              <li onClick={() => handleLanguageChange('en')} className="px-4 py-3 hover:bg-brandBlue/10 hover:text-brandBlue cursor-pointer flex justify-between items-center">English <span>🇺🇸</span></li>
              <li onClick={() => handleLanguageChange('it')} className="px-4 py-3 hover:bg-brandBlue/10 hover:text-brandBlue cursor-pointer flex justify-between items-center">Italiano <span>🇮🇹</span></li>
            </ul>
          </div>
          <button 
            onClick={onLogout} 
            className="border border-red-500/50 text-red-400 hover:bg-red-500/10 px-4 py-1.5 rounded-full text-sm font-semibold transition-colors cursor-pointer">
            {t('navbar.logout')}
          </button>
        </div>
      </div>
    </nav>
  );
}