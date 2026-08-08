# LiveMonitor

## Descripción

Sistema de dos páginas web que se comunican en tiempo real a través de un servidor local en Python (Flask).

- **Página de Registro**: un formulario simple donde se escribe un nombre de usuario y se envía.
- **Página de Monitor**: una lista que se va actualizando sola, mostrando cada nombre que se registra desde la otra página, sin necesidad de recargar.

## Cómo se conectan

El servidor Flask actúa de puente. Recibe el nombre desde Registro (vía POST) y lo empuja en tiempo real hacia Monitor (vía SSE, una conexión que queda abierta escuchando).

## Cómo se ejecuta

1. Abrir una terminal en la carpeta del proyecto.
2. Activar el entorno virtual.
3. Correr `python server.py`.
4. El servidor queda escuchando en algo como `http://localhost:5000`.
5. Abrir dos pestañas del navegador:
   - `http://localhost:5000/registro`
   - `http://localhost:5000/monitor`
6. Escribir un nombre en Registro, enviarlo, y debería aparecer solo en Monitor sin recargar la página.

## Entorno virtual (venv)

Carpeta aislada con su propia instalación de Python y paquetes, para no ensuciar la instalación global.

**1. Crear el entorno** (parado en la carpeta del proyecto):
```bash
python -m venv venv
```

**2. Activarlo:**

- Windows (cmd):
  ```bash
  venv\Scripts\activate
  ```
- Windows (PowerShell):
  ```bash
  venv\Scripts\Activate.ps1
  ```
- Mac/Linux:
  ```bash
  source venv/bin/activate
  ```

Cuando está activo, la terminal muestra `(venv)` al principio de la línea.

**3. Instalar Flask** (con el entorno ya activado):
```bash
pip install flask
```

**4. Desactivar** el entorno cuando se termina de trabajar:
```bash
deactivate
```

> Cada vez que se abra una terminal nueva para trabajar en el proyecto, hay que activar el venv de nuevo antes de correr `python server.py` o instalar algo con pip.
