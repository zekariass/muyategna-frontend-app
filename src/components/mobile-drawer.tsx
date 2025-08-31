"use client"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/auth/use-auth"
import { useLogout } from "@/hooks/auth/use-logout"
import { X, Menu, Home, Briefcase, FileText, Users, Star, Settings, LogOut, User, UserPlus } from "lucide-react"

interface MobileDrawerProps {
  isOpen: boolean
  onClose: () => void
}

type MenuItem = {
  icon: React.FC<React.SVGProps<SVGSVGElement>>
  label: string
  href: string
  onClick?: () => void
}

// type PartialMenuItem = Partial<MenuItem>;

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {

  const { data, isLoading } = useAuth();
  const logout = useLogout();

  const loogedInUserMenuItems: MenuItem[] = [
    { icon: Home, label: "Home", href: "#" },
    { icon: Briefcase, label: "Post a Job", href: "#" },
    { icon: FileText, label: "My Jobs", href: "#" },
    { icon: Users, label: "Browse Providers", href: "#" },
    { icon: Star, label: "Reviews", href: "#" },
    { icon: Settings, label: "Settings", href: "#" },
    { icon: LogOut, label: "Logout", href: "#", onClick: logout },
  ]

  const guestUserMenuItems: MenuItem[] = [
    { icon: Home, label: "Home", href: "#" },
    { icon: Briefcase, label: "Post a Job", href: "#" },
    { icon: UserPlus, label: "Register as a Pro", href: "#" },
    { icon: Users, label: "Browse Providers", href: "#" },
    { icon: Star, label: "Reviews", href: "#" },
  ]

  const menuItems = data?.loggedIn ? loogedInUserMenuItems : guestUserMenuItems;

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-[70%] max-w-sm bg-background shadow-xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${isOpen ? "translate-x-0" : "-translate-x-full"
          } rounded-r-lg`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold text-primary">AfriMuya</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Navigation Items */}
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors text-foreground hover:text-primary"
                    onClick={() => {
                      if (item?.onClick) item?.onClick()
                      onClose()
                    }}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </>
  )
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onClick}
      className="lg:hidden"
    >
      <Menu className="h-5 w-5" />
    </Button>
  )
}
