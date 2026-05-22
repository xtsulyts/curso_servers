# Clase 01 — Terminal y SSH

## Estructura de directorios Linux

Todo cuelga de la raíz `/`. No hay letras de disco como en Windows.

```
/
├── home/        ← carpetas personales de usuarios
│   └── xtsulyts/
├── etc/         ← configuración del sistema y servicios
├── var/         ← datos variables: logs, bases de datos, cache
├── tmp/         ← archivos temporales (se borra al reiniciar)
├── usr/         ← programas instalados
├── bin/         ← comandos básicos del sistema
└── root/        ← home del superusuario root
```

| Directorio | Uso frecuente |
|------------|--------------|
| `~` o `/home/xtsulyts` | Home personal, vive el bot |
| `/etc` | Configs del sistema y SSH |
| `/var/log` | Logs del sistema |
| `/tmp` | Scratch pad, nada importante |

---

## Navegación esencial

```bash
pwd              # mostrar directorio actual
ls               # listar archivos
ls -la           # listar con ocultos y permisos
cd /etc          # ir a un directorio
cd ~             # ir a home
cd -             # volver al directorio anterior
```

> Los archivos ocultos empiezan con `.` — solo visibles con `ls -la`

---

## SSH

Conexión cifrada entre tu Fedora y el server por el puerto 22.

```bash
# conectarse
ssh xtsulyts@192.168.0.9

# cerrar sesión
exit    # o Ctrl+D
```

---

## SSH config (en Fedora, no en el server)

Archivo: `~/.ssh/config`

```bash
nano ~/.ssh/config
```

Contenido:
```
Host server
    HostName 192.168.0.9
    User xtsulyts
    Port 22
```

Luego conectarse simplemente con:
```bash
ssh server
```

---

## Archivos ocultos importantes en home

```bash
ls -la ~    # para verlos todos
```

| Archivo | Qué es |
|---------|--------|
| `.bashrc` | Se ejecuta al abrir terminal. Aliases y variables de entorno |
| `.profile` | Se ejecuta al hacer login |
| `.ssh/` | Carpeta con claves SSH y authorized_keys. Permisos drwx------ (solo vos) |
| `.bash_history` | Historial de comandos |

---

## .bashrc — agregar aliases

Editar:
```bash
nano ~/.bashrc
```

Agregar al final:
```bash
# Mis aliases
alias bot='cd ~/bot_arbitraje'
```

Aplicar cambios sin reiniciar:
```bash
source ~/.bashrc
```

---

## /var/log — logs del sistema

| Log | Qué registra |
|-----|-------------|
| `auth.log` | Intentos de login, SSH, sudo |
| `syslog` | Log general del sistema |
| `kern.log` | Mensajes del kernel |
| `journal/` | Logs de systemd (los del bot van acá) |

```bash
tail /var/log/auth.log    # ver últimas líneas — muestra tus conexiones SSH
```

---

## /tmp — archivos temporales

- Se borra al reiniciar
- Permisos `drwxrwxrwt` — la `t` es sticky bit: cualquiera crea archivos, solo el dueño puede borrar los suyos
- tmux guarda su socket acá: `/tmp/tmux-1000/`

---

## Comandos de la clase (resumen rápido)

```bash
pwd                        # directorio actual
ls -la                     # listar con ocultos y permisos
ll                         # alias de ls -la (viene en .bashrc por defecto)
cd ~                       # ir a home
cd -                       # directorio anterior
ssh xtsulyts@192.168.0.9   # conectarse al server
ssh server                 # conectarse con alias (luego de configurar ~/.ssh/config)
exit                       # cerrar sesión SSH
nano ~/.ssh/config         # crear config SSH en Fedora
nano ~/.bashrc             # editar aliases y variables de entorno
source ~/.bashrc           # aplicar cambios del .bashrc sin reiniciar
tail /var/log/auth.log     # ver últimas conexiones SSH
```
# Estado de carga de bateria
ssh usuario@192.168.0.9 "cat /sys/class/power_supply/BAT0/capacit
