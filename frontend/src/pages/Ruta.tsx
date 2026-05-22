import { Link } from 'react-router-dom'

interface ClassNode {
  id: number
  title: string
  status: 'completed' | 'in-progress' | 'pending'
}

interface PhaseNode {
  id: number
  name: string
  title: string
  color: string
  classes: ClassNode[]
}

const STORAGE_KEY_STATUS = 'servidorpro_class_status'
const STORAGE_KEY_CMDS = 'servidorpro_commands'

const phases: PhaseNode[] = [
  {
    id: 1, name: 'FASE 1', title: 'Fundamentos', color: 'from-emerald-500 to-teal-500',
    classes: [
      { id: 1, title: 'Terminal y SSH', status: 'completed' },
      { id: 2, title: 'tmux', status: 'completed' },
      { id: 3, title: 'Permisos y usuarios', status: 'pending' },
    ],
  },
  {
    id: 2, name: 'FASE 2', title: 'Operación diaria', color: 'from-indigo-500 to-purple-500',
    classes: [
      { id: 4, title: 'Paquetes y Python', status: 'pending' },
      { id: 5, title: 'systemd', status: 'pending' },
      { id: 6, title: 'Git en el server', status: 'pending' },
    ],
  },
  {
    id: 3, name: 'FASE 3', title: 'Red y acceso remoto', color: 'from-amber-500 to-orange-500',
    classes: [
      { id: 7, title: 'Networking básico', status: 'pending' },
      { id: 8, title: 'Firewall con ufw', status: 'pending' },
      { id: 9, title: 'Tailscale', status: 'pending' },
    ],
  },
  {
    id: 4, name: 'FASE 4', title: 'Monitoreo y mantenimiento', color: 'from-cyan-500 to-blue-500',
    classes: [
      { id: 10, title: 'Monitoreo del sistema', status: 'pending' },
      { id: 11, title: 'Logs y rotación', status: 'pending' },
      { id: 12, title: 'Backups automáticos', status: 'pending' },
    ],
  },
  {
    id: 5, name: 'FASE 5', title: 'Seguridad', color: 'from-red-500 to-rose-500',
    classes: [
      { id: 13, title: 'Hardening SSH', status: 'pending' },
      { id: 14, title: 'Seguridad del sistema', status: 'pending' },
      { id: 15, title: 'Seguridad de la aplicación', status: 'pending' },
    ],
  },
  {
    id: 6, name: 'FASE 6', title: 'Avanzado', color: 'from-fuchsia-500 to-pink-500',
    classes: [
      { id: 16, title: 'Docker en producción', status: 'pending' },
      { id: 17, title: 'systemd avanzado', status: 'pending' },
      { id: 18, title: 'Migración del server', status: 'pending' },
    ],
  },
]

function loadDynamicPhases(): PhaseNode[] {
  try {
    const savedStatuses = localStorage.getItem(STORAGE_KEY_STATUS)
    const statuses = savedStatuses ? JSON.parse(savedStatuses) : {}

    return phases.map(phase => ({
      ...phase,
      classes: phase.classes.map(cls => ({
        ...cls,
        status: statuses[cls.id] ?? cls.status,
      })),
    }))
  } catch {
    return phases
  }
}

function getCommandCountForPhase(phaseId: number): { learned: number; total: number } {
  try {
    const savedCmds = localStorage.getItem(STORAGE_KEY_CMDS)
    const cmds = savedCmds ? JSON.parse(savedCmds) : {}
    const cmdCounts: Record<number, string[]> = {
      1: ['ssh xtsulyts@192.168.0.9', 'ssh server', 'ls -la', 'cd /etc', 'source ~/.bashrc', 'tail /var/log/auth.log',
          'tmux new -s bot', 'tmux attach -t bot', 'tmux ls', 'Ctrl+B d', 'Ctrl+B c', 'Ctrl+B %',
          'chmod 755', 'chown user:group', 'sudo adduser bot', 'sudo visudo'],
      2: ['apt update && apt upgrade', 'apt install python3-venv', 'python3 -m venv venv', 'pip install -r requirements.txt',
          'systemctl start bot', 'systemctl enable bot', 'journalctl -u bot -f', 'systemctl status bot',
          'git pull origin main', 'ssh-keygen -t ed25519', 'git remote add origin <url>'],
      3: ['ss -tlnp', 'ip a', 'ping 8.8.8.8', 'curl ifconfig.me',
          'ufw enable', 'ufw allow 22', 'ufw status verbose', 'ufw deny 22',
          'curl -fsSL https://tailscale.com/install.sh | sh', 'tailscale up', 'tailscale status'],
      4: ['htop', 'df -h', 'du -sh ~/bot_arbitraje', 'journalctl -f',
          'journalctl --since yesterday', 'journalctl -u bot -p err', 'logrotate -f /etc/logrotate.conf',
          'rsync -avz ~/bot_arbitraje user@fedora:~/backups', 'crontab -e', 'systemctl edit backup.timer'],
      5: ['ssh-keygen -t ed25519', 'ssh-copy-id server', 'sudo fail2ban-client status sshd',
          'apt install unattended-upgrades', 'systemctl disable snapd',
          'chmod 600 .env', 'pip audit', 'openssl rand -base64 32'],
      6: ['docker build -t bot .', 'docker run -d --memory=512m bot', 'systemctl start docker-bot',
          'systemd-analyze verify bot.service', 'systemctl list-timers',
          'rsync -avz --delete server:/home/bot/ ~/backups/', 'tailscale ping new-server'],
    }
    const cmdsList = cmdCounts[phaseId] ?? []
    const learned = cmdsList.filter(c => cmds[c]).length
    return { learned, total: cmdsList.length }
  } catch {
    return { learned: 0, total: 0 }
  }
}

const phaseIcons = ['🖥️', '⚡', '🌐', '📊', '🛡️', '🚀']

export default function Ruta() {
  const dynamicPhases = loadDynamicPhases()

  const allClasses = dynamicPhases.flatMap(p => p.classes)
  const completedCount = allClasses.filter(c => c.status === 'completed').length
  const inProgressCount = allClasses.filter(c => c.status === 'in-progress').length
  const totalCount = allClasses.length
  const progressPercent = Math.round((completedCount / totalCount) * 100)

  return (
    <div className="space-y-8 pb-16">
      {/* Page Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-white tracking-tight">Ruta de Aprendizaje</h1>
        <p className="text-slate-400 mt-1">Tu camino desde cero hasta administrar servidores como un profesional</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 animate-fade-in">
        <div className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-5 backdrop-blur-sm">
          <p className="text-sm text-slate-400">Progreso</p>
          <p className="text-2xl font-bold text-white mt-1">{progressPercent}%</p>
          <div className="mt-2 w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 transition-all" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-5 backdrop-blur-sm">
          <p className="text-sm text-slate-400">Completadas</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{completedCount}</p>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-5 backdrop-blur-sm">
          <p className="text-sm text-slate-400">En curso</p>
          <p className="text-2xl font-bold text-amber-400 mt-1">{inProgressCount}</p>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-5 backdrop-blur-sm">
          <p className="text-sm text-slate-400">Pendientes</p>
          <p className="text-2xl font-bold text-slate-500 mt-1">{totalCount - completedCount - inProgressCount}</p>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical connecting line */}
        <div className="absolute left-[23px] top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/50 via-indigo-500/50 via-amber-500/50 via-cyan-500/50 via-red-500/50 to-fuchsia-500/50" />

        <div className="space-y-12">
          {dynamicPhases.map((phase, phaseIdx) => {
            const phaseCompleted = phase.classes.filter(c => c.status === 'completed').length
            const phaseTotal = phase.classes.length
            const cmdInfo = getCommandCountForPhase(phase.id)

            return (
              <div key={phase.id} className="relative animate-fade-in" style={{ animationDelay: `${phaseIdx * 150}ms` }}>
                {/* Phase marker dot */}
                <div className={`absolute left-[14px] top-1 w-[19px] h-[19px] rounded-full border-2 border-slate-700 bg-[#0a0f1e] flex items-center justify-center z-10 ${
                  phaseCompleted === phaseTotal ? 'border-emerald-500' : phaseCompleted > 0 ? 'border-amber-500' : ''
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    phaseCompleted === phaseTotal ? 'bg-emerald-500' : phaseCompleted > 0 ? 'bg-amber-500' : 'bg-slate-600'
                  }`} />
                </div>

                {/* Phase card */}
                <div className="ml-12">
                  <div className="rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 p-6 backdrop-blur-sm hover:border-white/10 transition-all duration-300">
                    {/* Phase header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{phaseIcons[phaseIdx]}</span>
                        <div>
                          <span className="text-xs font-semibold text-slate-500 tracking-wider">{phase.name}</span>
                          <h2 className="text-xl font-bold text-white">{phase.title}</h2>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-semibold text-white">{phaseCompleted}/{phaseTotal}</span>
                        <p className="text-xs text-slate-500">clases</p>
                      </div>
                    </div>

                    {/* Phase progress */}
                    <div className="w-full bg-white/5 rounded-full h-1.5 mb-4">
                      <div className={`h-full rounded-full bg-gradient-to-r ${phase.color} transition-all`} style={{ width: `${(phaseCompleted / phaseTotal) * 100}%` }} />
                    </div>

                    {/* Classes in this phase */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {phase.classes.map((cls) => {
                        const statusColors: Record<string, string> = {
                          completed: 'border-emerald-500/50 bg-emerald-500/10',
                          'in-progress': 'border-amber-500/50 bg-amber-500/10',
                          pending: 'border-slate-700 bg-slate-800/50',
                        }
                        const textColors: Record<string, string> = {
                          completed: 'text-emerald-400',
                          'in-progress': 'text-amber-400',
                          pending: 'text-slate-500',
                        }
                        const stepColors: Record<string, string> = {
                          completed: 'bg-emerald-500',
                          'in-progress': 'bg-amber-500',
                          pending: 'bg-slate-600',
                        }

                        return (
                          <Link
                            key={cls.id}
                            to="/modulos"
                            className={`flex items-center gap-3 p-3 rounded-lg border ${statusColors[cls.status]} transition-all hover:brightness-125`}
                          >
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${stepColors[cls.status]} text-white shrink-0`}>
                              {cls.status === 'completed' ? '✓' : cls.id}
                            </span>
                            <div className="min-w-0">
                              <p className={`text-sm font-medium truncate ${textColors[cls.status]}`}>{cls.title}</p>
                              <p className="text-xs text-slate-600">{cls.status === 'completed' ? 'Completada' : cls.status === 'in-progress' ? 'En curso' : 'Pendiente'}</p>
                            </div>
                          </Link>
                        )
                      })}
                    </div>

                    {/* Commands learned in this phase */}
                    {cmdInfo.total > 0 && (
                      <div className="mt-3 flex items-center gap-2 text-xs text-slate-600">
                        <span>📝</span>
                        <span>{cmdInfo.learned}/{cmdInfo.total} comandos aprendidos en esta fase</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Final goal badge */}
      <div className="text-center animate-fade-in">
        <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/5 backdrop-blur-sm">
          <span className="text-2xl">🎯</span>
          <div className="text-left">
            <p className="text-sm font-semibold text-white">Meta final</p>
            <p className="text-xs text-slate-400">Administrar servidores como un profesional</p>
          </div>
        </div>
      </div>
    </div>
  )
}
