import React, { useState } from 'react'
import assets from '../assets/assets'
import SwitchthemeBtn from './SwitchthemeBtn'
import {Link} from 'react-router-dom'
import { useTranslation } from 'react-i18next';
import {useAuth} from '../context/AuthorProvider.jsx'


const Navbar = ({ theme, setTheme }) => {

  const {user, Logout, Login} = useAuth();


  const {t, i18n} = useTranslation();

  const ChangeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const [sidebarOpen, setSidebarOpen] = useState(false) 

  const LandingPage = () =>{
      const homeSection = document.getElementById('home')
      const aboutSection = document.getElementById('about')
      const servicesSection = document.getElementById('services')
      const contactSection = document.getElementById('contact')
      const CommentsSection = document.getElementById('comments')
  }

  return (
    <>
   
      <nav className="mx-auto flex w-[95%] max-w-7xl items-center justify-between sticky top-4 z-50 rounded-full border border-slate-200/80 bg-white/70 px-4 py-3 shadow-lg shadow-slate-200/25 ring-1 ring-black/5 backdrop-blur-xl transition-all duration-300 hover:border-slate-300 hover:shadow-xl dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/20 dark:ring-white/5 dark:hover:border-white/20 dark:hover:shadow-black/35 sm:px-8 lg:px-10 animate-fade-in-down animate-on-load">
        <Link to="/" href="#home" aria-label="Homepage" className="transition-transform duration-300 hover:scale-105 hover:opacity-90">
          <img src={theme === 'dark' ? assets.marketing_icon : assets.logo_dark} className="w-28 sm:w-32 drop-shadow-sm" alt="Logo" />
        </Link>

        <div className="hidden sm:flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#home" className="rounded-full px-4 py-2 transition-all duration-300 hover:bg-slate-100/80 hover:text-primary dark:hover:bg-slate-800/60 dark:hover:text-white">{t('nav.home')}</a>
          <a href="#about" className="rounded-full px-4 py-2 transition-all duration-300 hover:bg-slate-100/80 hover:text-primary dark:hover:bg-slate-800/60 dark:hover:text-white">{t('nav.about')}</a>
          <a href="#services" className="rounded-full px-4 py-2 transition-all duration-300 hover:bg-slate-100/80 hover:text-primary dark:hover:bg-slate-800/60 dark:hover:text-white">{t('nav.services')}</a>
          <a href="#team" className="rounded-full px-4 py-2 transition-all duration-300 hover:bg-slate-100/80 hover:text-primary dark:hover:bg-slate-800/60 dark:hover:text-white">{t('nav.team')}</a>
          <a href="#contact" className="rounded-full px-4 py-2 transition-all duration-300 hover:bg-slate-100/80 hover:text-primary dark:hover:bg-slate-800/60 dark:hover:text-white">{t('nav.contact')}</a>
          <a href="#comments" className="rounded-full px-4 py-2 transition-all duration-300 hover:bg-slate-100/80 hover:text-primary dark:hover:bg-slate-800/60 dark:hover:text-white">{t('nav.reviews')}</a>
        </div>

        <div className='flex items-center gap-2 sm:gap-3'>
          <div className="flex items-center gap-0.5 rounded-full border border-slate-200/80 bg-slate-100/80 p-0.5 dark:border-white/10 dark:bg-slate-800/60">
            {['en', 'ru', 'ro'].map((lng) => {
              const isActive = (i18n.resolvedLanguage || i18n.language || 'en').startsWith(lng);
              return (
                <button
                  key={lng}
                  type="button"
                  onClick={() => ChangeLanguage(lng)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold uppercase transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-white shadow-sm shadow-primary/30'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {lng}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white/60 p-1.5 transition-all duration-200 hover:border-primary/50 hover:bg-white dark:border-white/10 dark:bg-slate-800/60 dark:hover:border-primary/50 dark:hover:bg-slate-800 sm:hidden"
          >
            <img src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon} alt="Menu" className="size-5 object-contain" />
          </button>

          <SwitchthemeBtn theme={theme} setTheme={setTheme}/>

          <a href="#contact" className="group hidden items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/40 active:translate-y-0 sm:flex">
            {t('nav.contactUs')} <img className="w-4 transition-transform duration-300 group-hover:translate-x-1" src={assets.arrow_icon} alt="" />
          </a>

      {user ? (
    <button
    type="button"
    onClick={Logout}
    aria-label="Logout"
    className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white/60 p-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-red-400/60 hover:bg-red-50 hover:shadow-sm active:translate-y-0 dark:border-white/10 dark:bg-slate-800/60 dark:hover:border-red-400/50 dark:hover:bg-red-500/10"
    >
    <img src={theme === 'dark' ? assets.logout_dark : assets.logout_light} alt="Logout" className="size-5 object-contain" />
    </button>
      ) : (
    <Link
    to="/login"
    aria-label="Login"
    className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white/60 p-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-white hover:shadow-sm active:translate-y-0 dark:border-white/10 dark:bg-slate-800/60 dark:hover:border-primary/50 dark:hover:bg-slate-800"
    >
    <img src={theme === 'dark' ? assets.register_dark : assets.register_light} alt="Login" className="size-5 object-contain" />
    </Link>
      )}
      </div>
      </nav>  

      {/* Mobile Menu Backdrop */}
      <div className={`fixed inset-0 z-[60] bg-slate-950/50 backdrop-blur-sm transition-opacity duration-300 sm:hidden ${sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={() => setSidebarOpen(false)}></div>

      {/* Mobile Menu Sidebar */}
      <div className={`fixed top-0 right-0 bottom-0 z-[70] w-72 border-l border-white/15 bg-gradient-to-b from-slate-900/95 via-indigo-950/95 to-slate-900/95 text-white shadow-2xl shadow-indigo-950/50 backdrop-blur-2xl transition-transform duration-300 sm:hidden flex flex-col pt-20 px-6 gap-2 text-base font-medium ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close menu"
          className="absolute right-5 top-5 flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 transition-all duration-200 hover:bg-white/20"
        >
          <img src={assets.close_icon} alt='Close-icon' className='w-4 invert brightness-0' />
        </button>
        <a href="#home" onClick={() => setSidebarOpen(false)} className="rounded-xl px-4 py-2.5 text-slate-200 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-white">{t('nav.home')}</a>
        <a href="#about" onClick={() => setSidebarOpen(false)} className="rounded-xl px-4 py-2.5 text-slate-200 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-white">{t('nav.about')}</a>
        <a href="#services" onClick={() => setSidebarOpen(false)} className="rounded-xl px-4 py-2.5 text-slate-200 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-white">{t('nav.services')}</a>
        <a href="#team" onClick={() => setSidebarOpen(false)} className="rounded-xl px-4 py-2.5 text-slate-200 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-white">{t('nav.team')}</a>
        <a href="#contact" onClick={() => setSidebarOpen(false)} className="rounded-xl px-4 py-2.5 text-slate-200 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-white">{t('nav.contact')}</a>
        <a href="#comments" onClick={() => setSidebarOpen(false)} className="rounded-xl px-4 py-2.5 text-slate-200 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-white">{t('nav.reviews')}</a>
      </div>
    </>
  )
}

export default Navbar
