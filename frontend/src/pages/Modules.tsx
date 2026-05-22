import { useState } from 'react'

// Course data from plan_de_estudio
interface Class {
  id: number
  title: string
  topic: string
  status: 'completed' | 'in-progress' | 'pending'
  description: string
  commands: string[]
}

interface Phase {
  id: number
  name: string
  title: string
  color: string
  classes: Class[]
}

const phasesBase: Phase[] = [
  {
    id: 1, name: 'FASE 1', title: 'Fundamentos', color: 'from-emerald-500 to-teal-500',
    classes: [
      { id: 1, title: 'Terminal y SSH', topic: 'Estructura de directorios, SSH, bashrc', status: 'completed' as const, description: 'Estructura de directorios Linux, navegación esencial, conexión SSH, configuración de ~/.ssh/config, archivos ocultos, .bashrc y aliases, logs del sistema.', commands: ['ssh xtsulyts@192.168.0.9', 'ssh server', 'ls -la', 'cd /etc', 'source ~/.bashrc', 'tail /var/log/auth.log'] },
      { id: 2, title: 'tmux', topic: 'Sesiones, ventanas, paneles', status: 'completed' as const, description: 'Terminal persistente, sesiones que sobreviven al cierre de SSH, ventanas y paneles, comandos esenciales, .tmux.conf.', commands: ['tmux new -s bot', 'tmux attach -t bot', 'tmux ls', 'Ctrl+B d', 'Ctrl+B c', 'Ctrl+B %'] },
      { id: 3, title: 'Permisos y usuarios', topic: 'chmod, chown, sudo', status: 'pending' as const, description: 'Permisos rwx, chmod, chown, crear usuario dedicado para el bot, sudo, por qué el bot no debe correr como root.', commands: ['chmod 755', 'chown user:group', 'sudo adduser bot', 'sudo visudo'] },
    ],
  },
  {
    id: 2, name: 'FASE 2', title: 'Operación diaria', color: 'from-indigo-500 to-purple-500',
    classes: [
      { id: 4, title: 'Paquetes y Python', topic: 'apt, venv, pip', status: 'pending' as const, description: 'Gestión de paquetes con apt, Python y venv en el server, pip, requirements.txt.', commands: ['apt update && apt upgrade', 'apt install python3-venv', 'python3 -m venv venv', 'pip install -r requirements.txt'] },
      { id: 5, title: 'systemd', topic: 'Servicios, systemctl, journalctl', status: 'pending' as const, description: 'Crear un archivo .service para el bot, systemctl start/stop/restart/status, auto-restart, logs con journalctl.', commands: ['systemctl start bot', 'systemctl enable bot', 'journalctl -u bot -f', 'systemctl status bot'] },
      { id: 6, title: 'Git en el server', topic: 'Git pull, deploy keys, .env', status: 'pending' as const, description: 'Flujo Fedora → GitHub → Server, deploy keys, manejar .env y secretos fuera del repo.', commands: ['git pull origin main', 'ssh-keygen -t ed25519', 'git remote add origin <url>'] },
    ],
  },
  {
    id: 3, name: 'FASE 3', title: 'Red y acceso remoto', color: 'from-amber-500 to-orange-500',
    classes: [
      { id: 7, title: 'Networking básico', topic: 'IP, puertos, DNS', status: 'pending' as const, description: 'IP local vs pública, LAN vs internet, puertos, comandos ss, ip a, ping, curl, DNS básico.', commands: ['ss -tlnp', 'ip a', 'ping 8.8.8.8', 'curl ifconfig.me'] },
      { id: 8, title: 'Firewall con ufw', topic: 'ufw, reglas, seguridad', status: 'pending' as const, description: 'Firewall, reglas básicas, permitir SSH, bloquear el resto, buenas prácticas.', commands: ['ufw enable', 'ufw allow 22', 'ufw status verbose', 'ufw deny 22'] },
      { id: 9, title: 'Tailscale', topic: 'VPN mesh, acceso remoto', status: 'pending' as const, description: 'Tailscale VPN mesh, instalación en server y Fedora, acceso desde cualquier red, migración del server.', commands: ['curl -fsSL https://tailscale.com/install.sh | sh', 'tailscale up', 'tailscale status'] },
    ],
  },
  {
    id: 4, name: 'FASE 4', title: 'Monitoreo y mantenimiento', color: 'from-cyan-500 to-blue-500',
    classes: [
      { id: 10, title: 'Monitoreo del sistema', topic: 'htop, df, du, journalctl', status: 'pending' as const, description: 'htop/top para CPU y memoria, df/du para disco, journalctl -f para logs en vivo, load average.', commands: ['htop', 'df -h', 'du -sh ~/bot_arbitraje', 'journalctl -f'] },
      { id: 11, title: 'Logs y rotación', topic: 'journalctl, logrotate', status: 'pending' as const, description: 'Logging en Linux, journalctl filtrar por fecha/servicio/nivel, logrotate para evitar discos llenos.', commands: ['journalctl --since yesterday', 'journalctl -u bot -p err', 'logrotate -f /etc/logrotate.conf'] },
      { id: 12, title: 'Backups automáticos', topic: 'rsync, cron, systemd timers', status: 'pending' as const, description: 'Qué respaldar (.env, trades.csv, bot_state.json), rsync, cron jobs y systemd timers, probar restore.', commands: ['rsync -avz ~/bot_arbitraje user@fedora:~/backups', 'crontab -e', 'systemctl edit backup.timer'] },
    ],
  },
  {
    id: 5, name: 'FASE 5', title: 'Seguridad', color: 'from-red-500 to-rose-500',
    classes: [
      { id: 13, title: 'Hardening SSH', topic: 'Claves, fail2ban, root login', status: 'pending' as const, description: 'Deshabilitar login root, autenticación por clave pública, claves Ed25519, fail2ban contra fuerza bruta.', commands: ['ssh-keygen -t ed25519', 'ssh-copy-id server', 'sudo fail2ban-client status sshd'] },
      { id: 14, title: 'Seguridad del sistema', topic: 'Actualizaciones, servicios, puertos', status: 'pending' as const, description: 'Actualizaciones automáticas de seguridad, deshabilitar servicios innecesarios, revisar puertos, mínimo privilegio.', commands: ['apt install unattended-upgrades', 'systemctl disable snapd', 'ss -tlnp'] },
      { id: 15, title: 'Seguridad de la aplicación', topic: '.env, secretos, dependencias', status: 'pending' as const, description: 'Nunca hardcodear claves, .env con chmod 600, rotar secretos, pip audit.', commands: ['chmod 600 .env', 'pip audit', 'openssl rand -base64 32'] },
    ],
  },
  {
    id: 6, name: 'FASE 6', title: 'Avanzado', color: 'from-fuchsia-500 to-pink-500',
    classes: [
      { id: 16, title: 'Docker en producción', topic: 'Dockerizar, systemd, límites', status: 'pending' as const, description: 'Dockerizar el bot, Docker + systemd, límites de CPU y memoria, volúmenes para persistencia.', commands: ['docker build -t bot .', 'docker run -d --memory=512m bot', 'systemctl start docker-bot'] },
      { id: 17, title: 'systemd avanzado', topic: 'Timers, sandboxing, dependencias', status: 'pending' as const, description: 'Timers como reemplazo de cron, sandboxing (PrivateTmp, NoNewPrivileges), dependencias, watchdog.', commands: ['systemd-analyze verify bot.service', 'systemctl list-timers'] },
      { id: 18, title: 'Migración del server', topic: 'rsync, Tailscale, checklist', status: 'pending' as const, description: 'Planificar migración, transferir datos con rsync, Tailscale para transición sin downtime, checklist.', commands: ['rsync -avz --delete server:/home/bot/ ~/backups/', 'tailscale ping new-server'] },
    ],
  },
]

const STORAGE_KEY = 'servidorpro_class_status'

function loadClassStatuses(): Record<number, 'completed' | 'in-progress' | 'pending'> {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {}
  // Initialize with defaults
  const defaults: Record<number, 'completed' | 'in-progress' | 'pending'> = {}
  phasesBase.forEach(phase => {
    phase.classes.forEach(cls => {
      defaults[cls.id] = cls.status
    })
  })
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults))
  return defaults
}

function saveClassStatuses(states: Record<number, 'completed' | 'in-progress' | 'pending'>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(states))
}

const statusConfig: Record<string, { label: string; color: string; bg: string; next: 'completed' | 'in-progress' | 'pending' }> = {
  completed: { label: 'Completada', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20', next: 'pending' },
  'in-progress': { label: 'En curso', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20', next: 'completed' },
  pending: { label: 'Pendiente', color: 'text-slate-500', bg: 'bg-slate-500/10 border-slate-500/20', next: 'in-progress' },
}

export default function Modules() {
  const [expandedClass, setExpandedClass] = useState<number | null>(null)
  const [classStatuses, setClassStatuses] = useState<Record<number, 'completed' | 'in-progress' | 'pending'>>(loadClassStatuses)

  // Merge base data with dynamic statuses
  const phases = phasesBase.map(phase => ({
    ...phase,
    classes: phase.classes.map(cls => ({
      ...cls,
      status: classStatuses[cls.id] ?? cls.status,
    })),
  }))

  const toggleExpand = (id: number) => {
    setExpandedClass(expandedClass === id ? null : id)
  }

  const cycleStatus = (e: React.MouseEvent, id: number) => {
    e.stopPropagation()
    setClassStatuses(prev => {
      const current = prev[id] ?? 'pending'
      const next = statusConfig[current].next
      const updated = { ...prev, [id]: next }
      saveClassStatuses(updated)
      return updated
    })
  }

  const allClasses = phases.flatMap(p => p.classes)
  const completedCount = allClasses.filter(c => c.status === 'completed').length
  const inProgressCount = allClasses.filter(c => c.status === 'in-progress').length
  const totalCount = allClasses.length
  const progressPercent = Math.round((completedCount / totalCount) * 100)

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-white tracking-tight">Módulos del Curso</h1>
        <p className="text-slate-400 mt-1">Plan de estudio: Administración de Servidores Linux</p>
      </div>

      {/* Progress Bar */}
      <div className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-6 backdrop-blur-sm animate-fade-in">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400">Progreso total</span>
            <span className="text-sm font-semibold text-white">{completedCount} / {totalCount} clases</span>
            {inProgressCount > 0 && (
              <span className="text-xs text-amber-400">({inProgressCount} en curso)</span>
            )}
          </div>
          <span className="text-sm font-bold text-indigo-400">{progressPercent}%</span>
        </div>
        <div className="w-full bg-white/5 rounded-full h-2.5 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 transition-all duration-1000"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-xs text-slate-500 mt-2">💡 Haz clic en el badge de estado para cambiarlo: Pendiente → En curso → Completada</p>
      </div>

      {/* Phases */}
      {phases.map((phase) => {
        const phaseCompleted = phase.classes.filter(c => c.status === 'completed').length
        const phaseTotal = phase.classes.length
        return (
          <div key={phase.id} className="space-y-3">
            {/* Phase Header */}
            <div className="flex items-center gap-3 animate-fade-in">
              <div className={`w-1 h-6 rounded-full bg-gradient-to-b ${phase.color}`} />
              <div className="flex-1">
                <span className="text-xs font-semibold text-slate-500 tracking-wider">{phase.name}</span>
                <h2 className="text-lg font-bold text-white">{phase.title}</h2>
              </div>
              <span className="text-xs text-slate-500">
                {phaseCompleted}/{phaseTotal}
              </span>
            </div>

            {/* Classes */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {phase.classes.map((cls) => {
                const cfg = statusConfig[cls.status]
                const isExpanded = expandedClass === cls.id

                return (
                  <div
                    key={cls.id}
                    className={`group rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 overflow-hidden backdrop-blur-sm hover:border-white/10 transition-all duration-300 animate-fade-in ${
                      isExpanded ? 'md:col-span-2 lg:col-span-3' : ''
                    } ${cls.status === 'completed' ? 'border-emerald-500/10' : ''}`}
                    style={{ animationDelay: `${(cls.id % 3) * 80}ms` }}
                  >
                    <div
                      className="p-5 cursor-pointer"
                      onClick={() => toggleExpand(cls.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold text-slate-500">Clase {cls.id.toString().padStart(2, '0')}</span>
                            <button
                              type="button"
                              onClick={(e) => cycleStatus(e, cls.id)}
                              className={`px-2 py-0.5 rounded-full text-xs font-medium border ${cfg.bg} ${cfg.color} cursor-pointer hover:opacity-80 transition-opacity`}
                              title={`Click para cambiar a ${statusConfig[cfg.next].label.toLowerCase()}`}
                            >
                              {cfg.label} ↻
                            </button>
                          </div>
                          <h3 className="text-white font-semibold text-base">{cls.title}</h3>
                          <p className="text-sm text-slate-400 mt-0.5">{cls.topic}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                            {isExpanded ? 'Cerrar' : 'Detalle'}
                          </span>
                          <span className={`text-slate-500 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
                            ▼
                          </span>
                        </div>
                      </div>

                      {/* Expanded detail */}
                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-white/5">
                          <p className="text-sm text-slate-300 leading-relaxed">{cls.description}</p>

                          {cls.commands.length > 0 && (
                            <div className="mt-4">
                              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Comandos asociados</p>
                              <div className="flex flex-wrap gap-2">
                                {cls.commands.map((cmd) => (
                                  <code
                                    key={cmd}
                                    className="px-2.5 py-1 rounded-md bg-white/5 text-xs font-mono text-cyan-300 border border-white/5"
                                  >
                                    {cmd}
                                  </code>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
