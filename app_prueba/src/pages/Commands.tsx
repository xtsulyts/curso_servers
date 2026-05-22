import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'

// All commands organized by category
interface Command {
  cmd: string
  desc: string
  used: boolean
}

interface CommandCategory {
  name: string
  icon: string
  color: string
  commands: Command[]
}

const defaultCategories: CommandCategory[] = [
  {
    name: 'SSH', icon: '🔑', color: '#6366f1',
    commands: [
      { cmd: 'ssh xtsulyts@192.168.0.9', desc: 'Conectarse al server', used: true },
      { cmd: 'ssh server', desc: 'Conectarse con alias (SSH config)', used: true },
      { cmd: 'ssh-keygen -t ed25519', desc: 'Generar par de claves SSH', used: false },
      { cmd: 'ssh-copy-id server', desc: 'Copiar clave pública al server', used: false },
      { cmd: 'exit', desc: 'Cerrar sesión SSH', used: true },
      { cmd: 'nano ~/.ssh/config', desc: 'Editar configuración SSH', used: true },
    ],
  },
  {
    name: 'tmux', icon: '🪟', color: '#06b6d4',
    commands: [
      { cmd: 'tmux new -s bot', desc: 'Nueva sesión nombrada', used: true },
      { cmd: 'tmux attach -t bot', desc: 'Reconectarse a sesión', used: true },
      { cmd: 'tmux ls', desc: 'Listar sesiones activas', used: true },
      { cmd: 'Ctrl+B d', desc: 'Detach de la sesión', used: true },
      { cmd: 'Ctrl+B c', desc: 'Nueva ventana', used: true },
      { cmd: 'Ctrl+B ,', desc: 'Renombrar ventana actual', used: true },
      { cmd: 'Ctrl+B %', desc: 'Dividir panel vertical', used: true },
      { cmd: 'Ctrl+B "', desc: 'Dividir panel horizontal', used: true },
      { cmd: 'Ctrl+B z', desc: 'Zoom al panel actual', used: true },
      { cmd: 'Ctrl+B s', desc: 'Listar y cambiar sesiones', used: false },
      { cmd: 'tmux source ~/.tmux.conf', desc: 'Recargar config sin reiniciar', used: true },
    ],
  },
  {
    name: 'Terminal', icon: '💻', color: '#f59e0b',
    commands: [
      { cmd: 'ls -la', desc: 'Listar archivos con ocultos y permisos', used: true },
      { cmd: 'cd ~', desc: 'Ir a home', used: true },
      { cmd: 'cd -', desc: 'Volver al directorio anterior', used: true },
      { cmd: 'pwd', desc: 'Mostrar directorio actual', used: true },
      { cmd: 'nano ~/.bashrc', desc: 'Editar aliases y variables', used: true },
      { cmd: 'source ~/.bashrc', desc: 'Aplicar cambios en bashrc', used: true },
      { cmd: 'tail /var/log/auth.log', desc: 'Ver últimas conexiones SSH', used: true },
    ],
  },
  {
    name: 'Sistema', icon: '⚙️', color: '#22c55e',
    commands: [
      { cmd: 'htop', desc: 'Monitor de recursos en tiempo real', used: false },
      { cmd: 'df -h', desc: 'Espacio en disco legible', used: false },
      { cmd: 'du -sh ~/bot_arbitraje', desc: 'Tamaño total de un directorio', used: false },
      { cmd: 'ss -tlnp', desc: 'Puertos TCP en escucha', used: false },
      { cmd: 'ip a', desc: 'Direcciones IP del sistema', used: false },
      { cmd: 'ping 8.8.8.8', desc: 'Probar conectividad a internet', used: false },
      { cmd: 'curl ifconfig.me', desc: 'Ver IP pública', used: false },
    ],
  },
  {
    name: 'systemd', icon: '🔧', color: '#ef4444',
    commands: [
      { cmd: 'systemctl start bot', desc: 'Iniciar servicio', used: false },
      { cmd: 'systemctl enable bot', desc: 'Habilitar servicio al inicio', used: false },
      { cmd: 'systemctl status bot', desc: 'Ver estado del servicio', used: false },
      { cmd: 'journalctl -u bot -f', desc: 'Ver logs del servicio en vivo', used: false },
      { cmd: 'journalctl --since yesterday', desc: 'Logs desde ayer', used: false },
      { cmd: 'systemctl list-timers', desc: 'Listar timers activos', used: false },
    ],
  },
  {
    name: 'Paquetes', icon: '📦', color: '#a855f7',
    commands: [
      { cmd: 'apt update && apt upgrade', desc: 'Actualizar paquetes del sistema', used: false },
      { cmd: 'apt install python3-venv', desc: 'Instalar virtualenv de Python', used: true },
      { cmd: 'python3 -m venv venv', desc: 'Crear entorno virtual', used: true },
      { cmd: 'pip install -r requirements.txt', desc: 'Instalar dependencias Python', used: true },
    ],
  },
  {
    name: 'Seguridad', icon: '🛡️', color: '#f97316',
    commands: [
      { cmd: 'ufw enable', desc: 'Activar firewall', used: false },
      { cmd: 'ufw allow 22', desc: 'Permitir puerto SSH', used: false },
      { cmd: 'chmod 600 .env', desc: 'Restringir permisos de secretos', used: false },
      { cmd: 'chmod 755 script.py', desc: 'Hacer script ejecutable', used: false },
      { cmd: 'sudo visudo', desc: 'Editar sudoers de forma segura', used: false },
      { cmd: 'openssl rand -base64 32', desc: 'Generar secreto aleatorio', used: false },
    ],
  },
  {
    name: 'Git', icon: '🔀', color: '#84cc16',
    commands: [
      { cmd: 'git pull origin main', desc: 'Traer últimos cambios', used: false },
      { cmd: 'git remote add origin <url>', desc: 'Conectar repositorio remoto', used: true },
    ],
  },
]

const STORAGE_KEY = 'servidorpro_commands'

function loadCommandStates(): Record<string, boolean> {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {}
  // Initialize defaults
  const defaults: Record<string, boolean> = {}
  defaultCategories.forEach(cat => {
    cat.commands.forEach(cmd => {
      defaults[cmd.cmd] = cmd.used
    })
  })
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults))
  return defaults
}

function saveCommandStates(states: Record<string, boolean>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(states))
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1e293b] border border-[#334155] rounded-lg p-3 text-sm">
        <p className="text-slate-300 font-medium mb-1">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color }} className="text-xs">
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function Commands() {
  const [commandStates, setCommandStates] = useState<Record<string, boolean>>(loadCommandStates)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterUsed, setFilterUsed] = useState<'all' | 'learned' | 'pending'>('all')

  // Merge default categories with dynamic states
  const categories = defaultCategories.map(cat => ({
    ...cat,
    commands: cat.commands.map(cmd => ({
      ...cmd,
      used: commandStates[cmd.cmd] ?? cmd.used,
    })),
  }))

  const toggleCommand = (cmdKey: string) => {
    setCommandStates(prev => {
      const next = { ...prev, [cmdKey]: !prev[cmdKey] }
      saveCommandStates(next)
      return next
    })
  }

  const allCommands = categories.flatMap(c => c.commands)
  const learnedCount = allCommands.filter(c => c.used).length
  const pendingCount = allCommands.filter(c => !c.used).length
  const totalCount = allCommands.length

  // Charts derive from dynamic state
  const categoryData = categories.map(c => ({
    name: c.name,
    learned: c.commands.filter(cmd => cmd.used).length,
    pending: c.commands.filter(cmd => !cmd.used).length,
    color: c.color,
  }))

  const distributionData = categories.map(c => ({
    name: c.name,
    value: c.commands.length,
    color: c.color,
  }))

  const filtered = categories
    .map(cat => ({
      ...cat,
      commands: cat.commands.filter(cmd => {
        const matchesSearch = cmd.cmd.toLowerCase().includes(searchTerm.toLowerCase()) ||
          cmd.desc.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesFilter = filterUsed === 'all' ||
          (filterUsed === 'learned' && cmd.used) ||
          (filterUsed === 'pending' && !cmd.used)
        return matchesSearch && matchesFilter
      }),
    }))
    .filter(cat => cat.commands.length > 0)

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-white tracking-tight">Comandos</h1>
        <p className="text-slate-400 mt-1">Guía de referencia rápida — haz clic en el estado para marcar como aprendido ✨</p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in">
        <div className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-5 backdrop-blur-sm">
          <p className="text-sm text-slate-400">Comandos totales</p>
          <p className="text-2xl font-bold text-white mt-1">{totalCount}</p>
        </div>
        <div
          className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-5 backdrop-blur-sm cursor-pointer hover:border-emerald-500/30 transition-all"
          onClick={() => setFilterUsed(filterUsed === 'learned' ? 'all' : 'learned')}
          title="Click para filtrar solo aprendidos"
        >
          <p className="text-sm text-slate-400">Aprendidos</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{learnedCount}</p>
          <div className="mt-2 w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-500"
              style={{ width: `${totalCount > 0 ? (learnedCount / totalCount) * 100 : 0}%` }}
            />
          </div>
        </div>
        <div
          className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-5 backdrop-blur-sm cursor-pointer hover:border-slate-500/30 transition-all"
          onClick={() => setFilterUsed(filterUsed === 'pending' ? 'all' : 'pending')}
          title="Click para filtrar solo pendientes"
        >
          <p className="text-sm text-slate-400">Pendientes</p>
          <p className="text-2xl font-bold text-slate-500 mt-1">{pendingCount}</p>
          <div className="mt-2 w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-slate-600 transition-all duration-500"
              style={{ width: `${totalCount > 0 ? (pendingCount / totalCount) * 100 : 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-6 backdrop-blur-sm">
          <h2 className="text-lg font-semibold text-white mb-6">Comandos por Categoría</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#475569" tick={{ fontSize: 11 }} />
                <YAxis stroke="#475569" tick={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="learned" stackId="a" fill="#22c55e" radius={[4, 4, 0, 0]} name="Aprendidos" />
                <Bar dataKey="pending" stackId="a" fill="#334155" radius={[0, 0, 4, 4]} name="Pendientes" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-6 backdrop-blur-sm">
          <h2 className="text-lg font-semibold text-white mb-2">Distribución por Tema</h2>
          <p className="text-sm text-slate-400 mb-4">Cantidad de comandos por categoría</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%" cy="50%"
                  innerRadius={60} outerRadius={100}
                  paddingAngle={3} dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-4">
            {distributionData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-slate-400">{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Buscar comandos..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-slate-800/50 border border-white/5 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all"
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'learned', 'pending'] as const).map(f => (
            <button
              type="button"
              key={f}
              onClick={() => setFilterUsed(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filterUsed === f
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  : 'bg-slate-800/50 text-slate-400 border border-white/5 hover:border-white/10'
              }`}
            >
              {f === 'all' ? 'Todos' : f === 'learned' ? 'Aprendidos' : 'Pendientes'}
            </button>
          ))}
        </div>
      </div>

      {/* Commands by Category */}
      {filtered.map((category) => (
        <div key={category.name} className="space-y-3">
          <div className="flex items-center gap-2 animate-fade-in">
            <span className="text-lg">{category.icon}</span>
            <h2 className="text-lg font-semibold text-white">{category.name}</h2>
            <span className="text-xs text-slate-500">
              ({category.commands.filter(c => c.used).length}/{category.commands.length} aprendidos)
            </span>
          </div>

          <div className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 overflow-hidden backdrop-blur-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-slate-500 font-medium pb-3 px-5 pt-3">Comando</th>
                  <th className="text-left text-slate-500 font-medium pb-3 pr-4 pt-3">Descripción</th>
                  <th className="text-right text-slate-500 font-medium pb-3 pr-5 pt-3">Estado</th>
                </tr>
              </thead>
              <tbody>
                {category.commands.map((cmd) => (
                  <tr
                    key={cmd.cmd}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors"
                  >
                    <td className="py-3 px-5">
                      <code className="text-xs font-mono text-cyan-300 bg-white/5 px-2 py-1 rounded">
                        {cmd.cmd}
                      </code>
                    </td>
                    <td className="py-3 pr-4 text-slate-300 text-xs">{cmd.desc}</td>
                    <td className="py-3 pr-5 text-right">
                      <button
                        type="button"
                        onClick={() => toggleCommand(cmd.cmd)}
                        className={`text-xs font-medium px-3 py-1 rounded-full border transition-all cursor-pointer ${
                          cmd.used
                            ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 hover:bg-emerald-500/20'
                            : 'text-slate-500 bg-slate-500/5 border-slate-500/20 hover:bg-slate-500/15 hover:text-slate-300'
                        }`}
                      >
                        {cmd.used ? '✓ Aprendido' : '○ Marcar'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-500">No se encontraron comandos con ese filtro.</p>
        </div>
      )}
    </div>
  )
}
