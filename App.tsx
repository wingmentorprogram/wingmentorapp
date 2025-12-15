

import React, { useState, useEffect } from 'react';
import { LoadingStage } from './types';
import { LoadingScreen } from './components/LoadingScreen';
import { Navigation } from './components/Navigation';
import { LandingPage } from './components/LandingPage';
import { Hub } from './components/Hub';
import { ProgramDetailPage } from './components/ProgramDetailPage';
import { EnrollmentPage } from './components/EnrollmentPage';
import { ShopPage } from './components/ShopPage'; 
import { LowTimerGapPage } from './components/LowTimerGapPage';
import { BlackBoxPage } from './components/BlackBoxPage'; 
import { LatestNewsPage } from './components/LatestNewsPage'; 
import { ImageEditorPage } from './components/ImageEditorPage'; // Import Editor
import { OperatingHandbookPage } from './components/OperatingHandbookPage'; // Import OperatingHandbookPage
import { WingMentorTeamPage } from './components/WingMentorTeamPage'; // NEW: Import WingMentorTeamPage
import { ExaminationTerminalPage } from './components/ExaminationTerminalPage'; // NEW: Import ExaminationTerminalPage
import { CutScene } from './components/CutScene'; // NEW: Import CutScene
import { ConfigProvider, useConfig } from './context/ConfigContext';
import { ThemeProvider } from './context/ThemeContext';

// Inner component to access config context for preloading
const AppContent: React.FC = () => {
  const [stage, setStage] = useState<LoadingStage>(LoadingStage.LOGO);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isVideoWarm, setIsVideoWarm] = useState(false);
  const [scrollToSection, setScrollToSection] = useState<string | null>(null);
  const [isMobileView, setIsMobileView] = useState(false); 
  const { config } = useConfig();

  useEffect(() => {
    // Stage 0: Logo Splash (2 seconds)
    if (stage === LoadingStage.LOGO) {
      const timer = setTimeout(() => {
        setStage(LoadingStage.WING_NOTES);
      }, 2000);
      return () => clearTimeout(timer);
    }

    // Stage 1: Wing Notes (Reading time - 4 seconds) -> Goes to CUT_SCENE now
    if (stage === LoadingStage.WING_NOTES) {
      const timer = setTimeout(() => {
        setStage(LoadingStage.CUT_SCENE);
      }, 4000); 
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const handleToggleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const goToLanding = () => {
    setStage(LoadingStage.LANDING);
  };

  const goToHub = () => {
    setStage(LoadingStage.HUB);
  };

  const goToProgramDetail = () => {
    setStage(LoadingStage.PROGRAM_DETAIL);
  };

  const goToEnrollment = () => {
    setStage(LoadingStage.ENROLLMENT);
  };

  const goToShop = () => { 
    setStage(LoadingStage.SHOP);
  };
  
  const goToGapPage = () => {
    setStage(LoadingStage.LOW_TIMER_GAP);
  };

  const goToBlackBox = () => { 
    setStage(LoadingStage.BLACK_BOX);
  };

  const goToLatestNews = () => { 
    setStage(LoadingStage.LATEST_NEWS);
  };

  const goToDeveloperEditor = () => { // New function
    setStage(LoadingStage.DEVELOPER_EDITOR);
  };

  const goToOperatingHandbook = () => { // Function to navigate to OperatingHandbookPage
    setStage(LoadingStage.OPERATING_HANDBOOK);
  };

  const goToTeamPage = () => { // NEW: Function to navigate to Team Page
    setStage(LoadingStage.TEAM_PAGE);
  };

  const goToExaminationTerminal = () => { // NEW: Function to navigate to Examination Terminal
    setStage(LoadingStage.EXAMINATION_TERMINAL);
  };

  const goToLandingAndScroll = (sectionId: string) => {
    setStage(LoadingStage.LANDING);
    setScrollToSection(sectionId);
  };

  const handleHubNavigation = (destination: string) => {
    if (destination === 'LANDING') {
      goToLanding();
    } else if (destination === 'PROGRAM') {
      goToProgramDetail();
    } else if (destination === 'EXAMINATION') {
      goToExaminationTerminal();
    } else if (destination === 'SHOP') {
      goToShop();
    } else if (destination === 'GAP') {
      goToGapPage();
    } else if (destination === 'BLACK_BOX') { 
      goToBlackBox();
    } else if (destination === 'LATEST_NEWS') { 
      goToLatestNews();
    } else if (destination === 'DEVELOPER') { 
      goToDeveloperEditor();
    } else if (destination === 'PASSPORT') {
      goToOperatingHandbook(); // Direct to handbook for passport info
    } else if (destination === 'LOGS') {
      goToOperatingHandbook(); // Direct to handbook for logs info
    } else {
      if (destination === 'TOOLS') {
         goToLanding();
      }
    }
  };

  const toggleMobileView = () => {
    setIsMobileView(prev => !prev);
  };

  const renderAppContent = () => (
    <>
      {(stage !== LoadingStage.HUB && stage !== LoadingStage.CUT_SCENE && stage !== LoadingStage.DEVELOPER_EDITOR && stage !== LoadingStage.EXAMINATION_TERMINAL) && (
        <Navigation 
          isLoggedIn={isLoggedIn} 
          toggleLogin={handleToggleLogin} 
          onGoToLanding={goToLanding}
          onGoToHub={goToHub}
          onGoToProgramDetail={goToProgramDetail}
          onGoToShop={goToShop}
          onGoToGapPage={goToGapPage}
          onGoToBlackBox={goToBlackBox} 
          onGoToLatestNews={goToLatestNews} 
          onGoToLandingAndScroll={goToLandingAndScroll}
          onGoToOperatingHandbook={goToOperatingHandbook}
          onGoToTeamPage={goToTeamPage} // NEW: Pass to Navigation
          isMobileView={isMobileView} 
          onToggleMobileView={toggleMobileView} 
        />
      )}

      {stage === LoadingStage.LANDING && (
        <LandingPage 
          isVideoWarm={isVideoWarm} 
          setIsVideoWarm={setIsVideoWarm}
          onGoToProgramDetail={goToProgramDetail}
          onGoToGapPage={goToGapPage}
          onGoToOperatingHandbook={goToOperatingHandbook}
          onGoToBlackBox={goToBlackBox}
          onGoToExaminationTerminal={goToExaminationTerminal}
          scrollToSection={scrollToSection}
          onScrollComplete={() => setScrollToSection(null)}
        />
      )}
      {stage === LoadingStage.HUB && (
        <Hub onNavigate={handleHubNavigation} />
      )}
      {stage === LoadingStage.PROGRAM_DETAIL && (
        <ProgramDetailPage 
          onBackToLanding={goToLanding}
          onGoToEnrollment={goToEnrollment}
        />
      )}
      {stage === LoadingStage.ENROLLMENT && (
        <EnrollmentPage
          onBackToProgramDetail={goToProgramDetail}
          isLoggedIn={isLoggedIn}
          onLogin={handleToggleLogin}
        />
      )}
      {stage === LoadingStage.SHOP && (
        <ShopPage onBackToHub={goToHub} />
      )}
      {stage === LoadingStage.LOW_TIMER_GAP && (
        <LowTimerGapPage
          onBackToLanding={goToLanding}
          onGoToProgram={goToProgramDetail}
          isLoggedIn={isLoggedIn}
        />
      )}
      {stage === LoadingStage.BLACK_BOX && ( 
        <BlackBoxPage 
          onBackToLanding={goToLanding}
          isLoggedIn={isLoggedIn} 
          onLogin={handleToggleLogin} 
        />
      )}
      {stage === LoadingStage.LATEST_NEWS && ( 
        <LatestNewsPage
          onBackToLanding={goToLanding}
        />
      )}
      {stage === LoadingStage.DEVELOPER_EDITOR && ( // Render Editor
        <ImageEditorPage
          onBackToHub={goToHub}
        />
      )}
      {stage === LoadingStage.OPERATING_HANDBOOK && ( // Render OperatingHandbookPage
        <OperatingHandbookPage
          onBackToLanding={goToLanding}
          onGoToEnrollment={goToEnrollment}
          onGoToDeveloper={goToDeveloperEditor}
        />
      )}
      {stage === LoadingStage.TEAM_PAGE && ( // NEW: Render Team Page
        <WingMentorTeamPage
          onBackToLanding={goToLanding}
        />
      )}
      {stage === LoadingStage.EXAMINATION_TERMINAL && ( // NEW: Render Examination Terminal Page
        <ExaminationTerminalPage
          onNavigate={(destination) => {
            if (destination === 'PROGRAM') {
              goToProgramDetail();
            } else if (destination === 'HUB') {
              goToHub();
            }
          }}
          onBackToHub={goToHub}
        />
      )}
    </>
  );

  return (
    <div className="min-h-screen overflow-x-hidden font-['Raleway'] transition-colors duration-300
                    dark:bg-black dark:text-white
                    light:bg-white light:text-black">
      
      <div className="hidden">
        <video 
            src={config.heroVideoUrl} 
            preload="auto" 
            muted 
            playsInline
            width="0" 
            height="0"
        />
      </div>

      {(stage === LoadingStage.LOGO || stage === LoadingStage.WING_NOTES) && (
        <LoadingScreen 
            stage={stage} 
            onComplete={goToHub} 
        />
      )}

      {stage === LoadingStage.CUT_SCENE && (
        <CutScene onComplete={goToHub} />
      )}

      {(stage === LoadingStage.HUB || stage === LoadingStage.LANDING || stage === LoadingStage.PROGRAM_DETAIL || stage === LoadingStage.ENROLLMENT || stage === LoadingStage.SHOP || stage === LoadingStage.LOW_TIMER_GAP || stage === LoadingStage.BLACK_BOX || stage === LoadingStage.LATEST_NEWS || stage === LoadingStage.DEVELOPER_EDITOR || stage === LoadingStage.OPERATING_HANDBOOK || stage === LoadingStage.TEAM_PAGE || stage === LoadingStage.EXAMINATION_TERMINAL) && ( 
        isMobileView ? (
          <div className="fixed inset-0 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm z-50">
            <div className="relative w-full h-full max-w-[420px] max-h-[800px] bg-black rounded-[3rem] shadow-2xl overflow-hidden border-8 border-zinc-800">
              <div className="relative w-full h-full overflow-y-auto custom-scrollbar"> 
                {renderAppContent()}
              </div>
            </div>
          </div>
        ) : (
          renderAppContent()
        )
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <ConfigProvider>
        <AppContent />
      </ConfigProvider>
    </ThemeProvider>
  );
};

export default App;