import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import pongImg from '../assets/pong.jpg';
import udsImg from '../assets/UDS.png';
import contactosImg from '../assets/Contactos.png';
import relojesImg from '../assets/Relojes.png';

import 'swiper/css';
import 'swiper/css/navigation';

const ProjectCard = ({ githubUser, repoName, title, description, year, imageUrl }) => {
  const { t } = useTranslation();
  const [languages, setLanguages] = useState([]);

  useEffect(() => {
    fetch(`https://api.github.com/repos/${githubUser}/${repoName}/languages`)
      .then(res => res.json())
      .then(data => {
        if (data.message) {
          console.error("Error de API:", data.message);
          return;
        }
        const totalBytes = Object.values(data).reduce((acc, bytes) => acc + bytes, 0);
        const langsWithPercentages = Object.entries(data).map(([lang, bytes]) => ({
          name: lang,
          percentage: ((bytes / totalBytes) * 100).toFixed(1)
        }));
        setLanguages(langsWithPercentages);
      })
      .catch(err => console.error("Error cargando lenguajes:", err));
  }, [githubUser, repoName]);

  return (
    <div className="w-full bg-[#1a1a1a] border border-gray-800 rounded-2xl p-4 h-full flex flex-col hover:border-brandBlue/30 transition-all">
      <div className="w-full h-48 bg-gray-800 rounded-xl mb-6 overflow-hidden relative group shrink-0">
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm bg-[#121212]">
            {t('projectsSection.noImage')}
          </div>
        )}
      </div>

      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <span className="text-gray-500 text-xs">{year}</span>
      </div>
      <p className="text-gray-400 text-sm flex-grow mb-6">{description}</p>

      <div className="flex flex-wrap gap-2 mb-6 min-h-[28px]">
        {languages.length > 0 ? (
          languages.map((lang, index) => (
            <span key={index} className="text-xs font-semibold px-2 py-1 rounded-md bg-gray-800 border border-gray-700 text-brandBlue">
              {lang.name} {lang.percentage}%
            </span>
          ))
        ) : (
          <span className="text-xs text-gray-600 animate-pulse">{t('projectsSection.loading')}</span>
        )}
      </div>

      <a 
        href={`https://github.com/${githubUser}/${repoName}`} 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-sm text-gray-300 hover:text-brandBlue border-b border-gray-500 hover:border-brandBlue pb-1 w-max transition-all mt-auto"
      >
        {t('projectsSection.viewDetails')}
      </a>
    </div>
  );
};

export default function Carousel() {
  const { t } = useTranslation();
  const [totalRepos, setTotalRepos] = useState(0);
  
  const MI_USUARIO_GITHUB = "Luismileo"; 

  const misProyectos = [
    {
      repoName: "PongPOO",
      jsonKey: "pong",
      year: "2024",
      imageUrl: pongImg 
    },  
    {
      repoName: "ProjectUDS",
      jsonKey: "uds",
      year: "2024",
      imageUrl: udsImg 
    },
    {
      repoName: "ContactosFrameWorks",
      jsonKey: "contactos",
      year: "2024",
      imageUrl: contactosImg 
    },
    {
      repoName: "visualizador-tiempo",
      jsonKey: "relojes",
      year: "2025",
      imageUrl: relojesImg 
    }
  ];

  useEffect(() => {
    fetch(`https://api.github.com/users/${MI_USUARIO_GITHUB}`)
      .then(res => res.json())
      .then(data => {
        if (data.public_repos) setTotalRepos(data.public_repos);
      })
      .catch(err => console.error("Error cargando perfil:", err));
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-12">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between border-b border-gray-800 pb-4 gap-4">
        <h2 className="text-3xl font-bold text-white">{t('projectsSection.title')}</h2>
        
        <div className="flex items-center gap-2 bg-brandBlue/10 px-4 py-2 rounded-full border border-brandBlue/20">
          <svg className="w-5 h-5 text-brandBlue" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          <span className="text-sm font-medium text-gray-300">
            {t('projectsSection.totalRepos')} <strong className="text-brandBlue">{totalRepos}</strong>
          </span>
        </div>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        navigation={true}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 }, 
        }}
        className="pb-12"
      >
        {misProyectos.map((proyecto, index) => (
          <SwiperSlide key={index} className="!h-auto flex">
            <ProjectCard 
              githubUser={MI_USUARIO_GITHUB}
              repoName={proyecto.repoName}
              title={t(`projectsSection.items.${proyecto.jsonKey}.title`)}
              description={t(`projectsSection.items.${proyecto.jsonKey}.description`)}
              year={proyecto.year}
              imageUrl={proyecto.imageUrl}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}