import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className="max-w-5xl mx-auto w-full bg-[#121212] border border-brandBlue/20 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-12 shadow-xl">
      
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white mb-4">
            {t('contactSection.title')}
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
            {t('contactSection.subtitle')}
          </p>
        </div>

        <div className="mt-12 bg-[#0a0a0a] border border-gray-800 rounded-xl p-4 w-max">
          <p className="text-xs text-gray-500 font-semibold tracking-widest mb-1 uppercase">
            {t('contactSection.emailLabel')}
          </p>
          <p className="text-gray-300 text-sm">{t('footer.email')}</p>
        </div>
      </div>

      <div className="flex-1">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs text-gray-500 font-semibold tracking-widest uppercase">
                {t('contactSection.form.name')}
              </label>
              <input 
                type="text" 
                placeholder={t('contactSection.form.namePlaceholder')} 
                className="w-full bg-[#0a0a0a] border border-gray-800 rounded-lg px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-brandBlue focus:ring-1 focus:ring-brandBlue transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-gray-500 font-semibold tracking-widest uppercase">
                {t('contactSection.form.email')}
              </label>
              <input 
                type="email" 
                placeholder={t('contactSection.form.emailPlaceholder')} 
                className="w-full bg-[#0a0a0a] border border-gray-800 rounded-lg px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-brandBlue focus:ring-1 focus:ring-brandBlue transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-gray-500 font-semibold tracking-widest uppercase">
              {t('contactSection.form.reason')}
            </label>
            <input 
              type="text" 
              placeholder={t('contactSection.form.reasonPlaceholder')} 
              className="w-full bg-[#0a0a0a] border border-gray-800 rounded-lg px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-brandBlue focus:ring-1 focus:ring-brandBlue transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs text-gray-500 font-semibold tracking-widest uppercase">
              {t('contactSection.form.message')}
            </label>
            <textarea 
              rows="4"
              placeholder={t('contactSection.form.messagePlaceholder')} 
              className="w-full bg-[#0a0a0a] border border-gray-800 rounded-lg px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-brandBlue focus:ring-1 focus:ring-brandBlue transition-all resize-none"
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="w-full md:w-auto px-8 py-3 bg-brandBlue hover:bg-brandBlueHover text-[#0a0a0a] font-bold rounded-lg transition-colors"
          >
            {t('contactSection.form.submit')}
          </button>
        </form>
      </div>
    </div>
  );
}