import {
  ArrowRight,
  BriefcaseBusiness,
  House,
  Layers3,
  Mail,
  MessageCircle,
  MessageSquareText,
  type LucideIcon,
} from "lucide-react";

const actionIcons: Record<string, LucideIcon> = {
  works: BriefcaseBusiness,
  contact: MessageCircle,
  brief: MessageSquareText,
  services: Layers3,
  email: Mail,
  whatsapp: MessageCircle,
  home: House,
};

export interface ActionIconProps {
  id: string;
}

export function ActionIcon({ id }: ActionIconProps) {
  const Icon = actionIcons[id] ?? ArrowRight;

  return <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />;
}
