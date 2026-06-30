import { NAV_ITEMS } from '@/lib/data'
import { cn } from '@/lib/utils'
import { LayoutDashboard, Calculator, Target, Trophy, Settings } from 'lucide-react'

export function AppLayout({ children }) {
  return (
    <div className="flex h-screen">
      <nav className="flex flex-col w-64 bg-gray-100 p-4">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                className={cn('flex items-center py-2 px-4 hover:bg-gray-200', {
                  'bg-gray-200': item.href === '/dashboard',
                })}
                href={item.href}
              >
                {item.icon === 'LayoutDashboard' && <LayoutDashboard size={20} />}
                {item.icon === 'Calculator' && <Calculator size={20} />}
                {item.icon === 'Target' && <Target size={20} />}
                {item.icon === 'Trophy' && <Trophy size={20} />}
                {item.icon === 'Settings' && <Settings size={20} />}
                <span className="ml-2">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <main className="flex-1 p-4">{children}</main>
    </div>
  )
}