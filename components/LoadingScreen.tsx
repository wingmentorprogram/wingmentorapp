import React, { useEffect, useState } from 'react';
import { WING_NOTES } from '../constants';
import { useConfig } from '../context/ConfigContext'; // Import useConfig
import { EpauletBars } from './EpauletBars';
import { useTheme } from '../context/ThemeContext'; 

interface LoadingScreenProps {
  stage: number; // 0 or 1
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ stage, onComplete }) => {
  const [randomNote, setRandomNote] = useState(WING_NOTES[0]);
  const [opacity, setOpacity] = useState(0);
  const { isDarkMode } = useTheme(); 
  const { config } = useConfig();
  const { images } = config;

  useEffect(() => {
    // Fade in effect
    setTimeout(() => setOpacity(1), 100);

    // Pick random note on mount
    const randomIndex = Math.floor(Math.random() * WING_NOTES.length);
    setRandomNote(WING_NOTES[randomIndex]);
  }, []);

  const logoStyle = {}; 

  if (stage === 0) {
    return (
      <div 
        className="fixed inset-0 bg-black z-50 flex items-center justify-center transition-opacity duration-1000"
        style={{ opacity: opacity }}
      >
        <img 
            src={images.LOGO} 
            alt="WingMentor Logo" 
            className="w-64 h-64 object-contain animate-pulse" 
            style={logoStyle} 
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center py-12 transition-opacity duration-1000 animate-in fade-in">
      
      <div className="flex flex-col items-center justify-center w-full px-8 space-y-12">
        
        <div className="animate-in fade-in zoom-in duration-1000">
            <img 
                src={images.LOGO} 
                alt="WingMentor Emblem" 
                className="w-32 md:w-40 h-auto object-contain"
                style={logoStyle}
            />
        </div>
        
        <div className="flex justify-center">
            <EpauletBars count={4} size="xl" orientation="vertical" animated={true} />
        </div>

        <div className="max-w-md text-center">
            <p className="text-zinc-400 italic text-sm md:text-base font-medium leading-relaxed tracking-wide">
                a wing notes : {randomNote.text.toLowerCase()}
            </p>
        </div>

      </div>

    </div>
  );
};