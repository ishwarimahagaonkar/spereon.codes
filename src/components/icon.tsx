import {
  BrainIcon,
  BracketsCurlyIcon,
  CalendarBlankIcon,
  ChartBarIcon,
  ChartLineIcon,
  CloudIcon,
  CodeIcon,
  CubeIcon,
  DeviceMobileIcon,
  FilmSlateIcon,
  FlowArrowIcon,
  GlobeIcon,
  HeadsetIcon,
  ImagesIcon,
  LifebuoyIcon,
  LightbulbIcon,
  LightningIcon,
  MegaphoneIcon,
  PenNibIcon,
  RocketIcon,
  ShieldCheckIcon,
  SparkleIcon,
  StackIcon,
  TargetIcon,
  TrayIcon,
  TrendUpIcon,
  UsersIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon as PhosphorIcon, IconWeight } from "@phosphor-icons/react";

// Keys are the names used across data files; values are Phosphor icons.
const iconMap: Record<string, PhosphorIcon> = {
  Rocket: RocketIcon,
  Code2: CodeIcon,
  CodeXml: CodeIcon,
  Megaphone: MegaphoneIcon,
  Layers: StackIcon,
  ChartColumn: ChartBarIcon,
  Globe: GlobeIcon,
  Smartphone: DeviceMobileIcon,
  Brain: BrainIcon,
  Users: UsersIcon,
  Boxes: CubeIcon,
  Cloud: CloudIcon,
  PenTool: PenNibIcon,
  Braces: BracketsCurlyIcon,
  Workflow: FlowArrowIcon,
  LifeBuoy: LifebuoyIcon,
  UsersRound: UsersThreeIcon,
  Sparkles: SparkleIcon,
  Zap: LightningIcon,
  ShieldCheck: ShieldCheckIcon,
  TrendingUp: TrendUpIcon,
  Headset: HeadsetIcon,
  CalendarDays: CalendarBlankIcon,
  ChartLine: ChartLineIcon,
  Clapperboard: FilmSlateIcon,
  Images: ImagesIcon,
  Inbox: TrayIcon,
  Lightbulb: LightbulbIcon,
  Target: TargetIcon,
};

export function Icon({
  name,
  size = 24,
  className,
  weight = "duotone",
}: {
  name: string;
  size?: number;
  className?: string;
  weight?: IconWeight;
}) {
  const Cmp = iconMap[name] ?? SparkleIcon;
  return <Cmp size={size} weight={weight} className={className} aria-hidden="true" />;
}
