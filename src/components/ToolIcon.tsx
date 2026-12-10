import React from 'react';
import {
  AlignLeft,
  AtSign,
  BarChart3,
  Calendar,
  CalendarDays,
  ClipboardList,
  Clock,
  FileText,
  Hash,
  Image,
  Instagram,
  Lightbulb,
  Link2,
  Megaphone,
  MessageSquareQuote,
  Percent,
  ScanSearch,
  Share2,
  Sparkles,
  Tags,
  TrendingUp,
  Type,
  UserSquare2,
  Youtube,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  UserSquare2,
  MessageSquareQuote,
  Hash,
  AtSign,
  Lightbulb,
  CalendarDays,
  Clock,
  Image,
  AlignLeft,
  Percent,
  TrendingUp,
  Youtube,
  FileText,
  Tags,
  ScanSearch,
  Type,
  Link2,
  ClipboardList,
  Instagram,
  Share2,
  Sparkles,
  BarChart3,
  Calendar,
  Megaphone,
};

interface ToolIconProps {
  name: string;
  className?: string;
}

export const ToolIcon: React.FC<ToolIconProps> = ({ name, className = 'w-5 h-5' }) => {
  const Component = ICON_MAP[name] || Sparkles;
  return <Component className={className} aria-hidden="true" />;
};
