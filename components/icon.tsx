import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BarChart2,
  Bot,
  BotMessageSquare,
  BrainCircuit,
  ChevronDown,
  Code2,
  Cpu,
  MessageCircle,
  MessagesSquare,
  Palette,
  PlayCircle,
  Rocket,
  Search,
  Send,
  Sheet,
  Smartphone,
  Users,
  Workflow,
  Building2,
  HelpCircle,
  MapPin,
} from "lucide-react"

type IconProps = {
  icon: string
  className?: string
  width?: number | string
  height?: number | string
}

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  "lucide:cpu": Cpu,
  "lucide:message-circle": MessageCircle,
  "lucide:play-circle": PlayCircle,
  "lucide:workflow": Workflow,
  "lucide:activity": Activity,
  "lucide:bot": Bot,
  "lucide:users": Users,
  "lucide:arrow-up-right": ArrowUpRight,
  "lucide:arrow-down-right": ArrowDownRight,
  "lucide:brain-circuit": BrainCircuit,
  "lucide:send": Send,
  "lucide:bot-message-square": BotMessageSquare,
  "lucide:smartphone": Smartphone,
  "lucide:palette": Palette,
  "lucide:code-2": Code2,
  "lucide:arrow-right": ArrowRight,
  "lucide:search": Search,
  "lucide:rocket": Rocket,
  "lucide:bar-chart-2": BarChart2,
  "lucide:chevron-down": ChevronDown,
  "lucide:map-pin": MapPin,
  "logos:whatsapp-icon": MessageCircle,
  "logos:hubspot": Building2,
  "logos:google-sheets": Sheet,
  "simple-icons:n8n": Workflow,
  "logos:slack-icon": MessagesSquare,
}

export const Icon = ({ icon, className, width, height }: IconProps) => {
  const Component = iconMap[icon] ?? HelpCircle
  const sizeValue = Number(width ?? height ?? 16)
  return <Component className={className} size={Number.isNaN(sizeValue) ? 16 : sizeValue} />
}
