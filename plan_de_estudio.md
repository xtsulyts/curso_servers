# Plan de Estudio: Administración de Servidores Linux

**Perfil del alumno:** Full stack dev (Python/TS), Docker, blockchain. Sin experiencia previa en servers.
**Objetivo principal:** Correr el bot de arbitraje 24/7, deployar apps, acceso remoto seguro.

---

## FASE 1 — Fundamentos (Clases 1-3)

### Clase 01 — Terminal y SSH
- Estructura de directorios Linux (`/home`, `/etc`, `/var`, `/tmp`)
- Archivos ocultos y permisos básicos
- SSH: conectarse, usuario, IP, contraseña
- SSH config (`~/.ssh/config`) para no tipear IP cada vez

### Clase 02 — tmux: terminal persistente
- Sesiones, ventanas y paneles
- Comandos esenciales: nueva ventana, detach/attach, navegar
- Por qué el bot muere sin tmux cuando cerrás SSH
- Archivo de configuración `.tmux.conf`

### Clase 03 — Permisos y usuarios
- Leer permisos: `rwxr-xr-x`, `chmod`, `chown`
- Por qué el bot NO debe correr como root
- Crear usuario dedicado para el bot
- `sudo`: cuándo y cómo usarlo

---

## FASE 2 — Operación diaria (Clases 4-6)

### Clase 04 — Gestión de paquetes y Python en el server
- `apt`, `apt-get`: instalar, actualizar, limpiar
- Python y venv en el server (lo que ya hiciste)
- `pip`, `requirements.txt`

### Clase 05 — systemd: el bot como servicio
- Qué es systemd y por qué reemplaza a tmux para producción
- Crear un archivo `.service` para el bot
- `systemctl start/stop/restart/status`
- Auto-restart si el bot crashea
- Ver logs con `journalctl`

### Clase 06 — Git en el server
- Flujo: Fedora → GitHub → Server con `git pull`
- Deploy keys (clave SSH dedicada para el server, no la personal)
- Manejar `.env` y secretos fuera del repo

---

## FASE 3 — Red y acceso remoto (Clases 7-9)

### Clase 07 — Networking básico
- IP local vs pública, LAN vs internet
- Puertos: qué son, cuáles usa el bot
- Comandos: `ss`, `ip a`, `ping`, `curl`
- DNS básico

### Clase 08 — Firewall con ufw
- Qué es un firewall y para qué sirve
- Reglas básicas: permitir SSH, bloquear el resto
- `ufw enable/disable/status`
- Buenas prácticas para el server del bot

### Clase 09 — Tailscale: acceso remoto sin abrir puertos
- Cómo funciona Tailscale (mesh VPN)
- Instalación en el server Ubuntu y en Fedora
- Acceder al server desde cualquier red
- Migrar el server al trabajo sin perder acceso

---

## FASE 4 — Monitoreo y mantenimiento (Clases 10-12)

### Clase 10 — Monitoreo del sistema
- `htop`, `top`: CPU y memoria en tiempo real
- `df`, `du`: espacio en disco
- `journalctl -f`: logs en vivo del bot
- Load average: qué significa

### Clase 11 — Logs y rotación
- Cómo funciona el logging en Linux
- `journalctl`: filtrar por fecha, servicio, nivel
- `logrotate`: evitar que los logs llenen el disco
- Leer logs del bot para diagnosticar problemas

### Clase 12 — Backups automáticos
- Qué hacer backup: `.env`, `trades.csv`, `bot_state.json`
- `rsync` para copiar al Fedora u otro destino
- Cron jobs y systemd timers para automatizar
- Probar que el backup funciona (restore)

---

## FASE 5 — Seguridad (Clases 13-15)

### Clase 13 — Hardening SSH
- Deshabilitar login como root
- Autenticación por clave pública (sin contraseña)
- Generar par de claves Ed25519
- `fail2ban`: bloquear ataques de fuerza bruta

### Clase 14 — Seguridad del sistema
- Actualizaciones automáticas de seguridad
- Deshabilitar servicios innecesarios
- Revisar puertos expuestos
- Principio de mínimo privilegio

### Clase 15 — Seguridad de la aplicación
- Nunca hardcodear claves privadas ni API keys
- `.env` con permisos correctos (`chmod 600`)
- Rotar secretos
- Revisar dependencias (`pip audit`)

---

## FASE 6 — Avanzado (Clases 16-18)

### Clase 16 — Docker en producción
- Dockerizar el bot (imagen reproducible)
- Docker + systemd: mejor que docker-compose para un server
- Límites de recursos: CPU y memoria
- Volúmenes para persistencia de datos

### Clase 17 — systemd avanzado
- Timers como reemplazo de cron
- Sandboxing de servicios (`PrivateTmp`, `NoNewPrivileges`)
- Dependencias entre servicios
- Watchdog timers

### Clase 18 — Migración del server
- Planificar la migración al trabajo
- Transferir datos con `rsync`
- Tailscale para transición sin downtime
- Checklist antes y después de mover el server

---

## Progreso

| Clase | Tema | Estado |
|-------|------|--------|
| 01 | Terminal y SSH | ✓ Completa |
| 02 | tmux | ✓ Completa |
| 03 | Permisos y usuarios | Pendiente |
| 04 | Paquetes y Python | Pendiente |
| 05 | systemd | Pendiente |
| 06 | Git en el server | Pendiente |
| 07 | Networking | Pendiente |
| 08 | Firewall ufw | Pendiente |
| 09 | Tailscale | Pendiente |
| 10 | Monitoreo | Pendiente |
| 11 | Logs | Pendiente |
| 12 | Backups | Pendiente |
| 13 | Hardening SSH | Pendiente |
| 14 | Seguridad sistema | Pendiente |
| 15 | Seguridad app | Pendiente |
| 16 | Docker producción | Pendiente |
| 17 | systemd avanzado | Pendiente |
| 18 | Migración server | Pendiente |
