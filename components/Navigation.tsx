import React, { useState } from 'react';
import { GENERAL_MENU } from '../constants';
import { useConfig } from '../context/ConfigContext'; // Import useConfig
import { PilotLevel } from '../types';
import { MasterSwitch } from './MasterSwitch';
import { Sidebar } from './Sidebar';
import { EpauletBars } from './EpauletBars';
import { useTheme } from '../context/ThemeContext';

interface NavigationProps {
  isLoggedIn: boolean;
  toggleLogin: () => void;
  onGoToLanding: () => void;
  onGoToHub: () => void;
  onGoToProgramDetail: () => void;
  onGoToShop: () => void;
  onGoToGapPage: () => void;
  onGoToBlackBox: () => void;
  onGoToLatestNews: () => void;
  onGoToLandingAndScroll: (sectionId: string) => void;
  onGoToOperatingHandbook: () => void; // NEW: Prop for Operating Handbook
  onGoToTeamPage: () => void; // NEW: Prop for Team Page
  isMobileView: boolean;
  onToggleMobileView: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ isLoggedIn, toggleLogin, onGoToLanding, onGoToHub, onGoToProgramDetail, onGoToShop, onGoToGapPage, onGoToBlackBox, onGoToLatestNews, onGoToLandingAndScroll, onGoToOperatingHandbook, onGoToTeamPage, isMobileView, onToggleMobileView }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const userLevel = isLoggedIn ? PilotLevel.MENTOR : PilotLevel.STUDENT;
  const { isDarkMode, toggleTheme } = useTheme();
  const { config } = useConfig();
  const { images } = config;

  const handleGeneralMenuItemClick = (itemTarget?: string, itemName?: string) => {
    if (itemTarget === 'gap-page') {
      onGoToGapPage();
    } else if (itemTarget === 'black-box-page') { 
      onGoToBlackBox();
    } else if (itemTarget === 'operating-handbook-page') { // NEW: Handle Operating Handbook navigation
      onGoToOperatingHandbook();
    } else if (itemTarget === 'team-page') { // NEW: Handle Team Page navigation
      onGoToTeamPage();
    } else if (itemTarget && ['program-section', 'about-us-section', 'contact-us-section', 'how-we-fill-gap-section'].includes(itemTarget)) {
      onGoToLandingAndScroll(itemTarget);
    } else if (itemName === 'Shop') {
      onGoToShop();
    } else if (itemName === 'Latest News') { 
      onGoToLatestNews();
    } else {
      onGoToLanding();
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full h-24 md:h-32 z-40 flex items-center justify-between px-6 lg:px-10 transition-all duration-300
                      ${isDarkMode ? 'bg-gradient-to-b from-black via-black/90 to-transparent' : 'bg-gradient-to-b from-white via-white/90 to-transparent'}`}>
        
        <div className="flex items-center space-x-6">
            <button 
                onClick={() => setSidebarOpen(true)}
                className={`transition-colors p-2 ${isDarkMode ? 'text-white hover:text-yellow-400' : 'text-black hover:text-blue-600'}`}
            >
                <i className="fas fa-bars text-xl md:text-2xl"></i>
            </button>
            
            <button onClick={onGoToLanding} className="flex items-center space-x-4 group">
                 <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                    <img src={images.HERO_ALT} alt="Mini Logo" className="w-full h-full object-contain" />
                 </div>
                 <span className={`text-sm md:text-lg font-bold tracking-[0.2em] uppercase transition-colors hidden sm:block
                                  ${isDarkMode ? 'text-white group-hover:text-yellow-400' : 'text-zinc-900 group-hover:text-blue-600'}`}>
                    WING MENTOR
                 </span>
            </button>

            <button 
              onClick={onGoToHub} 
              className={`ml-6 text-[11px] font-medium uppercase tracking-widest transition-colors
                         ${isDarkMode ? 'text-white hover:text-yellow-400' : 'text-black hover:text-blue-600'}`}
              aria-label="Go to Wing Mentor Airport"
            >
                Wing Mentor Airport
            </button>
        </div>

        <div className="flex items-center space-x-4 md:space-x-8">
            
            <div className="flex items-center space-x-4 lg:space-x-6">
                {GENERAL_MENU.map((item) => (
                    <button
                        key={item.name}
                        onClick={() => handleGeneralMenuItemClick(item.target, item.name)}
                        className={`transition-colors text-[11px] font-medium uppercase tracking-widest text-center flex items-center space-x-2
                                   ${isDarkMode ? 'text-white hover:text-yellow-400' : 'text-black hover:text-blue-600'}`}
                        aria-label={item.name}
                        title={item.name}
                    >
                        <span>{item.name}</span>
                    </button>
                ))}
            </div>

            <div className={`hidden lg:block w-px h-8 ${isDarkMode ? 'bg-zinc-800' : 'bg-zinc-300'}`}></div>

            <div className="flex items-center space-x-4 md:space-x-6">
                
                <div className="hidden lg:flex items-center">
                    <EpauletBars count={userLevel} size="small" />
                </div>

                <div className={`hidden md:flex items-center 
                                ${isDarkMode ? 'text-white' : 'text-black'}`}>
                     <i className="far fa-user text-sm"></i>
                </div>

                <div className="scale-75 md:scale-90 origin-right">
                    <MasterSwitch isLoggedIn={isLoggedIn} onToggle={toggleLogin} />
                </div>
            </div>

            <button
              onClick={toggleTheme}
              className={`ml-4 flex items-center space-x-2 p-2 rounded-full backdrop-blur-md border transition-all
                          ${isDarkMode 
                            ? 'bg-zinc-800/60 hover:bg-zinc-700/80 border-zinc-700 text-white hover:text-yellow-400' 
                            : 'bg-zinc-200/80 hover:bg-300/80 border-zinc-300 text-black hover:text-blue-600'}`}
              aria-label="Toggle Dark/Light Mode"
            >
              <i className={`fas ${isDarkMode ? 'fa-moon' : 'fa-sun'} text-sm`}></i>
            </button>

            <button
              onClick={onToggleMobileView}
              className={`ml-2 flex items-center space-x-2 p-2 rounded-full backdrop-blur-md border transition-all
                          ${isDarkMode 
                            ? 'bg-zinc-800/60 hover:bg-zinc-700/80 border-zinc-700 text-white hover:text-yellow-400' 
                            : 'bg-zinc-200/80 hover:bg-300/80 border-zinc-300 text-black hover:text-blue-600'}`}
              aria-label="Toggle Mobile/Desktop View"
            >
              <i className={`fas ${isMobileView ? 'fa-desktop' : 'fa-mobile-alt'} text-sm`}></i>
            </button>
        </div>
      </nav>

      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        userLevel={userLevel}
        onGoToProgramDetail={onGoToProgramDetail}
        onGoToShop={onGoToShop} 
        onGoToBlackBox={onGoToBlackBox} 
        onGoToLatestNews={onGoToLatestNews} 
        onGoToLandingAndScroll={onGoToLandingAndScroll} 
        onGoToOperatingHandbook={onGoToOperatingHandbook}
        onGoToTeamPage={onGoToTeamPage} // NEW: Pass the new prop
      />
    </>
  );
};