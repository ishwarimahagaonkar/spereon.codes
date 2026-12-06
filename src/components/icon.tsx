import {
  Boxes,
  Braces,
  Brain,
  ChartColumn,
  Cloud,
  CodeXml,
  Globe,
  Headset,
  Layers,
  LifeBuoy,
  Megaphone,
  PenTool,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  UsersRound,
  Workflow,
  Zap,
  CalendarDays,
  ChartLine,
  Clapperboard,
  Images,
  Inbox,
  Lightbulb,
  Target,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Rocket,
  Code2: CodeXml,
  CodeXml,
  Megaphone,
  Layers,
  ChartColumn,
  Globe,
  Smartphone,
  Brain,
  Users,
  Boxes,
  Cloud,
  PenTool,
  Braces,
  Workflow,
  LifeBuoy,
  UsersRound,
  Sparkles,
  Zap,
  ShieldCheck,
  TrendingUp,
  Headset,
  CalendarDays,
  ChartLine,
  Clapperboard,
  Images,
  Inbox,
  Lightbulb,
  Target,
};

export function Icon({
  name,
  size = 24,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const Cmp = iconMap[name] ?? Sparkles;
  return <Cmp size={size} className={className} aria-hidden="true" />;
}
