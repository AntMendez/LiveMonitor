# LiveMonitor

## Descripción

Sistema de dos páginas web que se comunican en tiempo real a través de un servidor local en Python (Flask).

- **Página de Registro**: un formulario simple donde se escribe un nombre de usuario y se envía.
- **Página de Monitor**: una lista que se va actualizando sola, mostrando cada nombre que se registra desde la otra página, sin necesidad de recargar.

## Cómo se conectan

El servidor Flask actúa de puente. Recibe el nombre desde Registro (vía POST) y lo envia en tiempo real hacia Monitor (vía SSE, una conexión que queda abierta escuchando).

## Estructura del proyecto

```
LiveMonitor/
│
├── server.py              ← backend Flask, corre con "python server.py"
├── venv/                  ← entorno virtual
│
├── static/
│   ├── styles.css
│   ├── script.js
│
└── templates/
    ├── monitor.html
    └── registro.html
```

- **`server.py`**: define las rutas (`/monitor`, `/registro`, `/registrar`, `/eventos`) y la lógica del puente entre ambas páginas.
- **`templates/`**: carpeta donde Flask busca los archivos HTML por defecto.
- **`static/`**: carpeta donde Flask busca CSS y JS por defecto. 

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
python3 -m venv venv
```

**2. Activarlo:**

- Windows (cmd):
  ```bash
  venv\Scripts\activate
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

## Correr en local y que se pueda acceder desde otro dispositivo en la red.
```bash
flask --app server run --host=0.0.0.0
```
 * Running on all addresses (0.0.0.0)
 * Running on http://127.0.0.1:5000
 * Running on http://192.xxx.x.xx:5000 <-