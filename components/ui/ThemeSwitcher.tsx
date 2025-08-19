
import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { SunIcon, MoonIcon } from '../icons/InterfaceIcons';
import Button from './Button'; // Using Button for consistent styling

const ThemeSwitcher: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      onClick={toggleTheme}
      variant="ghost"
      size="sm" // Make it compact
      className="p-2 !rounded-full text-brand-teal-dark dark:text-brand-teal-light hover:bg-brand-teal-extralight dark:hover:bg-brand-dark-border"
      aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
    >
      {theme === 'light' ? (
        <MoonIcon size={20} />
      ) : (
        <SunIcon size={20} />
      )}
    </Button>
  );
};

export default ThemeSwitcher;
