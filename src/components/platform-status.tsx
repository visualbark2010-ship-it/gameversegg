import { useEffect, useState } from "react"
import {
  Globe,
  Lock,
  Gamepad2,
  Bot,
  Users,
  Music,
  Activity,
  Check,
  AlertTriangle,
  Settings,
  Clock,
} from "lucide-react"
import { supabase } from "@/lib/supabase"

interface ServiceStatus {
  service_name: string
  display_name: string
  status: "online" | "testing" | "preview" | "beta" | "maintenance" | "offline"
  description: string
  icon_name: string
}

type StatusType = ServiceStatus["status"]

const ICON_MAP: Record<string, typeof Globe> = {
  Globe,
  Lock,
  Gamepad2,
  Bot,
  Users,
  Music,
}

const STATUS_CONFIG: Record<StatusType, { color: string; label: string; icon: typeof Check; bg: string; border: string }> = {
  online: {
    color: "oklch(0.72 0.18 155)",
    label: "Online",
    icon: Check,
    bg: "oklch(0.72 0.18 155 / 12%)",
    border: "oklch(0.72 0.18 155 / 25%)",
  },
  testing: {
    color: "oklch(0.78 0.18 65)",
    label: "Testing",
    icon: Settings,
    bg: "oklch(0.78 0.18 65 / 12%)",
    border: "oklch(0.78 0.18 65 / 25%)",
  },
  preview: {
    color: "oklch(0.69 0.15 210)",
    label: "Preview",
    icon: Clock,
    bg: "oklch(0.69 0.15 210 / 12%)",
    border: "oklch(0.69 0.15 210 / 25%)",
  },
  beta: {
    color: "oklch(0.52 0.28 295)",
    label: "Beta",
    icon: Activity,
    bg: "oklch(0.52 0.28 295 / 12%)",
    border: "oklch(0.52 0.28 295 / 25%)",
  },
  maintenance: {
    color: "oklch(0.78 0.18 65)",
    label: "Maintenance",
    icon: AlertTriangle,
    bg: "oklch(0.78 0.18 65 / 12%)",
    border: "oklch(0.78 0.18 65 / 25%)",
  },
  offline: {
    color: "oklch(0.62 0.22 25)",
    label: "Offline",
    icon: AlertTriangle,
    bg: "oklch(0.62 0.22 25 / 12%)",
    border: "oklch(0.62 0.22 25 / 25%)",
  },
}

export function PlatformStatusSection() {
  const [services, setServices] = useState<ServiceStatus[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStatus() {
      const { data } = await supabase
        .from("platform_status")
        .select("*")
        .order("sort_order", { ascending: true })

      if (data) {
        setServices(data as ServiceStatus[])
      }
      setLoading(false)
    }
    fetchStatus()
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-20 rounded-xl animate-pulse"
            style={{ background: "var(--glass-surface)" }}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {services.map((service) => {
        const Icon = ICON_MAP[service.icon_name] || Globe
        const config = STATUS_CONFIG[service.status]
        const StatusIcon = config.icon

        return (
          <div
            key={service.service_name}
            className="rounded-xl p-4 flex flex-col items-center text-center card-zoom cursor-pointer group"
            style={{
              background: "var(--glass-surface)",
              border: "1px solid var(--glass-border-color)",
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-2 group-hover:scale-110 transition-transform"
              style={{
                background: `${config.color.replace(")", " / 15%)")}`,
                border: `1px solid ${config.border}`,
              }}
            >
              <Icon className="size-5" style={{ color: config.color }} />
            </div>
            <p className="text-xs font-semibold text-foreground mb-1">{service.display_name}</p>
            <div
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold"
              style={{
                background: config.bg,
                border: `1px solid ${config.border}`,
                color: config.color,
              }}
            >
              <StatusIcon className="size-2.5" />
              {config.label}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function PlatformStatusWidget() {
  const [services, setServices] = useState<ServiceStatus[]>([])

  useEffect(() => {
    async function fetchStatus() {
      const { data } = await supabase
        .from("platform_status")
        .select("*")
        .order("sort_order", { ascending: true })
      if (data) setServices(data as ServiceStatus[])
    }
    fetchStatus()
  }, [])

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {services.slice(0, 4).map((service) => {
        const config = STATUS_CONFIG[service.status]
        return (
          <div
            key={service.service_name}
            className="flex items-center gap-1.5 px-2 py-1 rounded-full"
            style={{
              background: config.bg,
              border: `1px solid ${config.border}`,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: config.color }}
            />
            <span className="text-[10px] font-semibold" style={{ color: config.color }}>
              {config.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
