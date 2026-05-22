import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'

// Server stats cards
const serverStats = [
  {
    label: 'Uptime',
    value: '14d 7h 32m',
    change: 'Since last reboot',
    icon: '⬆',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    label: 'SSH Sessions',
    value: '3',
    change: '2 active, 1 idle',
    icon: '🔑',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    label: 'Disk Usage',
    value: '64%',
    change: '128 GB / 200 GB',
    icon: '💾',
    color: 'from-amber-500 to-orange-500',
  },
  {
    label: 'Services Running',
    value: '7',
    change: 'Bot, SSH, tmux + 4 more',
    icon: '⚡',
    color: 'from-cyan-500 to-blue-500',
  },
]

// Course progress stats
const courseStats = [
  { label: 'Clases Completadas', value: '2 / 18', percent: 11, color: 'from-emerald-500 to-teal-500' },
  { label: 'Fases Completadas', value: '1 / 6', percent: 16, color: 'from-indigo-500 to-purple-500' },
  { label: 'Comandos Aprendidos', value: '24', percent: 0, color: 'from-amber-500 to-orange-500' },
  { label: 'Racha Actual', value: '2 clases', percent: 0, color: 'from-cyan-500 to-blue-500' },
]

// CPU / Memory simulated data
const sysResources = [
  { time: '00:00', cpu: 23, memory: 41 },
  { time: '04:00', cpu: 18, memory: 38 },
  { time: '08:00', cpu: 45, memory: 55 },
  { time: '10:00', cpu: 62, memory: 61 },
  { time: '12:00', cpu: 71, memory: 68 },
  { time: '14:00', cpu: 68, memory: 65 },
  { time: '16:00', cpu: 52, memory: 58 },
  { time: '18:00', cpu: 48, memory: 52 },
  { time: '20:00', cpu: 35, memory: 46 },
  { time: '22:00', cpu: 28, memory: 42 },
  { time: '23:59', cpu: 22, memory: 39 },
]

// Recent activity — mix of server events and course progress
const recentActivity = [
  { action: 'Clase', subject: 'tmux', status: 'success', time: 'hoy', desc: 'Completaste la Clase 02 — tmux' },
  { action: 'Comando', subject: 'tmux new -s', status: 'success', time: 'hoy', desc: 'Aprendiste a crear sesiones nombradas' },
  { action: 'Conexión', subject: 'SSH', status: 'info', time: '2h ago', desc: 'Conexión SSH desde Fedora (192.168.0.x)' },
  { action: 'Servicio', subject: 'Bot', status: 'success', time: '5h ago', desc: 'Bot de arbitraje corriendo en tmux session' },
  { action: 'Clase', subject: 'Terminal', status: 'success', time: 'ayer', desc: 'Completaste la Clase 01 — Terminal y SSH' },
  { action: 'Sistema', subject: 'Backup', status: 'info', time: 'ayer', desc: 'Logs rotados automáticamente por logrotate' },
]

const statusColors: Record<string, string> = {
  success: 'bg-emerald-400',
  warning: 'bg-amber-400',
  info: 'bg-blue-400',
  error: 'bg-red-400',
}

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard</h1>
        <p className="text-slate-400 mt-1">Estado del servidor y progreso del curso</p>
      </div>

      {/* Server Stats */}
      <div>
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
          <span className="w-1 h-4 rounded-full bg-emerald-500" />
          Servidor
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {serverStats.map((stat, i) => (
            <div
              key={stat.label}
              className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-5 backdrop-blur-sm hover:border-white/10 transition-all duration-300 group animate-fade-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-400 font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <span className="text-xl opacity-60 group-hover:opacity-100 transition-opacity">{stat.icon}</span>
              </div>
              <div className="mt-2">
                <span className="text-xs text-slate-500">{stat.change}</span>
              </div>
              <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${stat.color} opacity-50`} />
            </div>
          ))}
        </div>
      </div>

      {/* Course Progress */}
      <div>
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
          <span className="w-1 h-4 rounded-full bg-indigo-500" />
          Progreso del Curso
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {courseStats.map((stat, i) => (
            <div
              key={stat.label}
              className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-5 backdrop-blur-sm hover:border-white/10 transition-all duration-300 group animate-fade-in"
              style={{ animationDelay: `${(i + 4) * 80}ms` }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-400 font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
              </div>
              {stat.percent > 0 && (
                <div className="mt-3 w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${stat.color} transition-all duration-1000`}
                    style={{ width: `${stat.percent}%` }}
                  />
                </div>
              )}
              <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${stat.color} opacity-30`} />
            </div>
          ))}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CPU / Memory Chart */}
        <div className="lg:col-span-2 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-white">Recursos del Sistema</h2>
              <p className="text-sm text-slate-400">CPU & Memoria (últimas 24h)</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-indigo-500" />
                <span className="text-xs text-slate-400">CPU</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-cyan-500" />
                <span className="text-xs text-slate-400">Memoria</span>
              </div>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sysResources}>
                <defs>
                  <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="memGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 12 }} />
                <YAxis stroke="#475569" tick={{ fontSize: 12 }} unit="%" />
                <Tooltip
                  contentStyle={{
                    background: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#f1f5f9',
                  }}
                />
                <Area type="monotone" dataKey="cpu" stroke="#6366f1" strokeWidth={2} fill="url(#cpuGradient)" />
                <Area type="monotone" dataKey="memory" stroke="#06b6d4" strokeWidth={2} fill="url(#memGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Overview */}
        <div className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-6 backdrop-blur-sm">
          <h2 className="text-lg font-semibold text-white mb-4">Resumen Rápido</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
              <div className="flex items-center gap-2">
                <span className="text-sm">🖥️</span>
                <span className="text-sm text-slate-400">Sistema</span>
              </div>
              <span className="text-sm font-semibold text-emerald-400">Ubuntu 22.04</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
              <div className="flex items-center gap-2">
                <span className="text-sm">🐍</span>
                <span className="text-sm text-slate-400">Python</span>
              </div>
              <span className="text-sm font-semibold text-cyan-400">3.10.12</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
              <div className="flex items-center gap-2">
                <span className="text-sm">📦</span>
                <span className="text-sm text-slate-400">Node</span>
              </div>
              <span className="text-sm font-semibold text-white">v20.11.0</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
              <div className="flex items-center gap-2">
                <span className="text-sm">🔒</span>
                <span className="text-sm text-slate-400">Puertos Abiertos</span>
              </div>
              <span className="text-sm font-semibold text-amber-400">22, 80, 443</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
              <div className="flex items-center gap-2">
                <span className="text-sm">📡</span>
                <span className="text-sm text-slate-400">Tailscale</span>
              </div>
              <span className="text-sm font-semibold text-emerald-400">Conectado</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
              <div className="flex items-center gap-2">
                <span className="text-sm">⏱️</span>
                <span className="text-sm text-slate-400">Load Average</span>
              </div>
              <span className="text-sm font-semibold text-white">0.42, 0.38, 0.25</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-6 backdrop-blur-sm">
        <h2 className="text-lg font-semibold text-white mb-4">Actividad Reciente</h2>
        <div className="space-y-1">
          {recentActivity.map((activity, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors"
            >
              <span className={`w-2 h-2 rounded-full ${statusColors[activity.status]} shrink-0`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-slate-300 bg-white/5 px-2 py-0.5 rounded">
                    {activity.action}
                  </span>
                  <span className="text-sm font-medium text-white truncate">{activity.subject}</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{activity.desc}</p>
              </div>
              <span className="text-xs text-slate-500 shrink-0">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
