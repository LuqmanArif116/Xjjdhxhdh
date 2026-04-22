import { Platform } from '../types';

export const platforms: Platform[] = ['Facebook', 'Instagram', 'TikTok', 'YouTube'];

export const platformColors: Record<Platform, { bg: string; text: string; glow: string }> = {
  Facebook: { bg: 'bg-blue-600', text: 'text-blue-400', glow: 'shadow-blue-500/30' },
  Instagram: { bg: 'bg-pink-600', text: 'text-pink-400', glow: 'shadow-pink-500/30' },
  TikTok: { bg: 'bg-cyan-600', text: 'text-cyan-400', glow: 'shadow-cyan-500/30' },
  YouTube: { bg: 'bg-red-600', text: 'text-red-400', glow: 'shadow-red-500/30' }
};

export const platformIcons: Record<Platform, string> = {
  Facebook: '📘',
  Instagram: '📸',
  TikTok: '🎵',
  YouTube: '▶️'
};

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date));
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function isValidPlatform(platform: string): platform is Platform {
  return platforms.includes(platform as Platform);
}