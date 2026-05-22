# Clase 02 — tmux: terminal persistente

## Por qué existe tmux

Cuando cerrás SSH, el server mata todos los procesos de esa sesión. Sin tmux, el bot muere. Con tmux, el bot corre en una sesión que **vive en el server**, no en tu conexión.

```
Tu Fedora ──SSH──► server
                     └── tmux session (sobrevive si cerrás SSH)
                           └── bot corriendo
```

---

## Los 3 conceptos clave

```
Session          ← proceso que sobrevive al cierre de SSH
  └── Window     ← pestaña (la que ya conocés como Win:0)
        └── Pane ← división dentro de una ventana
```

---

## Comandos esenciales

Todo en tmux empieza con el prefijo **`Ctrl+B`**, soltás, y después la tecla.

**Sesiones:**
```bash
tmux                        # nueva sesión sin nombre
tmux new -s bot             # nueva sesión con nombre "bot"
tmux ls                     # listar sesiones activas
tmux attach -t bot          # reconectarse a la sesión "bot"
tmux attach                 # reconectarse si hay una sola sesión
```

**Dentro de tmux — prefijo Ctrl+B:**
```
Ctrl+B  d          → detach (ya lo sabés)
Ctrl+B  s          → listar y cambiar sesiones
Ctrl+B  $          → renombrar sesión actual
```

**Ventanas (windows):**
```
Ctrl+B  c          → crear nueva ventana
Ctrl+B  ,          → renombrar ventana actual
Ctrl+B  n          → siguiente ventana
Ctrl+B  p          → ventana anterior
Ctrl+B  0..9       → ir a ventana por número
Ctrl+B  w          → listar ventanas y elegir
```

**Paneles (panes) — dividir la ventana:**
```
Ctrl+B  %          → dividir verticalmente (izq | der)
Ctrl+B  "          → dividir horizontalmente (arr / abj)
Ctrl+B  flechas    → moverse entre paneles
Ctrl+B  x          → cerrar panel actual
Ctrl+B  z          → zoom: maximizar/minimizar panel
```

---

## Flujo real con el bot

```bash
# En el server, crear sesión nombrada
tmux new -s bot

# Dentro: ventana 0 para el bot
python bot.py

# Ctrl+B c → nueva ventana para monitoreo
htop

# Ctrl+B c → nueva ventana para logs
journalctl -f

# Ctrl+B , → renombrar esta ventana "logs"

# Ctrl+B d → detach, cerrás SSH, el bot sigue
```

Para volver:
```bash
ssh server
tmux attach -t bot
```

---

## `.tmux.conf` — config básica

Archivo en `~` del server: `~/.tmux.conf`

```bash
nano ~/.tmux.conf
```

Contenido recomendado:
```bash
# numeración desde 1 (más natural en teclado)
set -g base-index 1

# renumerar ventanas al cerrar una
set -g renumber-windows on

# más historial de scrollback
set -g history-limit 10000

# barra de estado con info útil
set -g status-right '%H:%M %d-%b'
```

Aplicar sin reiniciar tmux:
```bash
tmux source ~/.tmux.conf
# o dentro de tmux: Ctrl+B :source ~/.tmux.conf
```

---

## Resumen de comandos

| Acción | Comando |
|--------|---------|
| Nueva sesión nombrada | `tmux new -s bot` |
| Reconectarse | `tmux attach -t bot` |
| Listar sesiones | `tmux ls` |
| Detach | `Ctrl+B d` |
| Nueva ventana | `Ctrl+B c` |
| Renombrar ventana | `Ctrl+B ,` |
| Ir a ventana N | `Ctrl+B N` |
| Dividir vertical | `Ctrl+B %` |
| Dividir horizontal | `Ctrl+B "` |
| Moverse entre paneles | `Ctrl+B flechas` |
| Zoom a panel | `Ctrl+B z` |
