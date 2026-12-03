import {
  Armchair, Award, Baby, Bell, Book, BookHeart, BookOpen, Briefcase, Building2, CalendarDays, Clock, Compass, Droplets, Fan, Flower2, Footprints, Gamepad2, Gift, Hand,
  HandCoins, HandHeart, Heart, HeartHandshake, House, Info, Landmark, Layers, Library, Mail, Megaphone, MessageCircle, Moon, Newspaper, Puzzle, Brain, ShieldCheck, Smartphone,
  Sparkles, Star, Sun, Target, Trash2, Trophy, User, Users, Video, Search, ListChecks, Settings, Download, HelpCircle, Shirt, Lightbulb, type LucideIcon
} from 'lucide-react';

const MAP: Record<string, LucideIcon> = {
  armchair: Armchair, award: Award, baby: Baby, bell: Bell, book: Book, 'book-heart': BookHeart, 'book-open': BookOpen, briefcase: Briefcase, building: Building2,
  calendar: CalendarDays, clock: Clock, compass: Compass, droplets: Droplets, fan: Fan, 'flower-2': Flower2, footprints: Footprints, gamepad: Gamepad2, gift: Gift,
  hand: Hand, 'hand-coins': HandCoins, 'hand-heart': HandHeart, heart: Heart, 'heart-handshake': HeartHandshake, home: House, info: Info, landmark: Landmark,
  layers: Layers, library: Library, mail: Mail, megaphone: Megaphone, message: MessageCircle, moon: Moon, newspaper: Newspaper, puzzle: Puzzle, brain: Brain,
  'shield-check': ShieldCheck, phone: Smartphone, sparkles: Sparkles, star: Star, sun: Sun, target: Target, trash: Trash2, trophy: Trophy, user: User, users: Users,
  video: Video, search: Search, list: ListChecks, settings: Settings, download: Download, help: HelpCircle, shirt: Shirt, lightbulb: Lightbulb
};

export function Icon({ name, className, size = 22, strokeWidth = 2.2 }: { name: string; className?: string; size?: number; strokeWidth?: number }) {
  const C = MAP[name] || Star;
  return <C className={className} size={size} strokeWidth={strokeWidth} aria-hidden />;
}
