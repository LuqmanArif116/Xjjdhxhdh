import { platforms, platformColors, platformIcons } from '../utils/helpers';
import { Platform } from '../types';

interface CategoryFilterProps {
  selectedPlatform: string;
  onPlatformChange: (platform: string) => void;
}

export function CategoryFilter({ selectedPlatform, onPlatformChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button
        onClick={() => onPlatformChange('All')}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium whitespace-nowrap transition-all duration-300 ${
          selectedPlatform === 'All'
            ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/30'
            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
        }`}
      >
        <span>🌐</span>
        <span>All</span>
      </button>
      {platforms.map(platform => {
        const colors = platformColors[platform];
        return (
          <button
            key={platform}
            onClick={() => onPlatformChange(platform)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium whitespace-nowrap transition-all duration-300 ${
              selectedPlatform === platform
                ? `${colors.bg} text-white shadow-lg ${colors.glow}`
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <span>{platformIcons[platform]}</span>
            <span>{platform}</span>
          </button>
        );
      })}
    </div>
  );
}