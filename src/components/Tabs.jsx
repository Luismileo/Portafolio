import { useTranslation } from 'react-i18next';

export default function Tabs({ activeTab, setActiveTab }) {
  const { t } = useTranslation();

  const skills = [
    { name: 'C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
    { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
    { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
    { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
    { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
    { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
    { name: 'Git & GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg', invert:true },
    { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
    { name: 'IntelliJ', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/intellij/intellij-original.svg' }
  ];

  return (
    <div className="max-w-4xl mx-auto w-full mt-12 bg-darkCard border border-brandBlue/20 rounded-2xl overflow-hidden shadow-xl">
      <div className="flex flex-wrap border-b border-gray-800 bg-[#121212]">
        {['whoAmI', 'skills', 'extras', 'project'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-4 px-6 text-sm font-semibold transition-all duration-300 ${
              activeTab === tab 
                ? 'text-brandBlue border-b-2 border-brandBlue bg-brandBlue/5' 
                : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
            }`}
          >
            {t(`aboutSection.tabs.${tab}`)}
          </button>
        ))}
      </div>

      <div className="p-8 min-h-[300px]">
        {activeTab === 'whoAmI' && (
          <div className="animate-fade-in text-gray-300 space-y-4 leading-relaxed">
            <p className="text-base text-gray-300 font-medium">
              {t('aboutSection.whoAmI.intro')}
            </p>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="animate-fade-in space-y-8">
            <div>
              <h3 className="text-white font-semibold mb-4">{t('aboutSection.skills.toolsTitle')}</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {skills.map((skill, index) => (
                  <div key={index} className="flex flex-col items-center p-4 bg-[#121212] rounded-xl border border-gray-800 hover:border-brandBlue/50 transition-colors">
                    <img src={skill.icon} alt={skill.name} className={`w-10 h-10 mb-3 ${skill.invert ? 'invert' : ''}`} />
                    <span className="text-xs text-gray-400 text-center">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#121212] p-5 rounded-xl border border-gray-800">
                <h4 className="text-brandBlue mb-2 font-medium">{t('aboutSection.skills.languagesTitle')}</h4>
                <p className="text-sm text-gray-300">{t('aboutSection.skills.lang1')}</p>
                <p className="text-sm text-gray-300">{t('aboutSection.skills.lang2')}</p>
              </div>
              <div className="bg-[#121212] p-5 rounded-xl border border-gray-800">
                <h4 className="text-brandBlue mb-2 font-medium">{t('aboutSection.skills.aiTitle')}</h4>
                <p className="text-sm text-gray-300">{t('aboutSection.skills.aiList')}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'extras' && (
          <div className="animate-fade-in text-gray-300 grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-white font-semibold mb-4 text-lg border-b border-gray-800 pb-2">
                {t('aboutSection.extras.coursesTitle')}
              </h3>
              <ul className="space-y-3 list-disc list-inside marker:text-brandBlue text-sm">
                {t('aboutSection.extras.courses', { returnObjects: true }).map((course, index) => (
                  <li key={index}>{course}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4 text-lg border-b border-gray-800 pb-2">
                {t('aboutSection.extras.otherTitle')}
              </h3>
              <ul className="space-y-3 list-disc list-inside marker:text-brandBlue text-sm">
                {t('aboutSection.extras.other', { returnObjects: true }).map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'project' && (
          <div className="animate-fade-in">
            <div className="bg-brandBlue/5 border border-brandBlue/20 p-6 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-brandBlue"></div>
              <h3 className="text-white text-xl font-bold mb-4">{t('aboutSection.project.title')}</h3>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                {t('aboutSection.project.description')}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}