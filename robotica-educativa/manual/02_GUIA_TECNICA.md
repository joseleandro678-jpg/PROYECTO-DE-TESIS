# Guía técnica

**Recurso Educativo Interactivo Aplicando Sistemas de Inteligencia Embebida — “Arcade Quiz”**  
UTN – FRT · Licenciatura en Tecnología Educativa · Robótica Educativa · Prof. Juárez José Leandro

> Para el uso en el aula ver el [Manual del docente](01_MANUAL_DOCENTE.md).

Esta parte es para quien instala, repara o actualiza el sistema. Explica cómo cargar el programa en la consola y cómo conectarla a una red WiFi nueva.


## 1. Qué hay en el repositorio

| Carpeta / archivo | Contenido |
|---|---|
| `firmware/firmware_tesisLicSIE_V1/src/main.cpp` | Programa de la consola, escrito en **C++**. |
| `firmware/firmware_tesisLicSIE_V1/data/` | Página web: `index.html` (estructura), `style.css` (diseño) y `script.js` (lógica). |
| `firmware/firmware_tesisLicSIE_V1/platformio.ini` | Configuración del proyecto: placa ESP32 y librerías. |
| `disenio3D/` | Archivos 3D de la carcasa (.stl) y ejemplo de preguntas. |
| `robotica-educativa/` | Material de la materia: este manual, el informe y plantillas. |


## 2. Qué se necesita

- Computadora con **Windows** (también funciona en Mac o Linux).
- **Visual Studio Code** con la extensión **PlatformIO IDE**.
- **Cable USB de datos** (no uno que solo carga).
- Si Windows no reconoce la placa: driver **CP210x** (Silicon Labs) o **CH340**, según el chip USB del ESP32.


## 3. Cargar el sistema en la consola

1. Descargar el repositorio y abrir en VS Code la carpeta `firmware/firmware_tesisLicSIE_V1` (**File → Open Folder**).
2. Conectar la consola por USB. En el **Administrador de dispositivos** de Windows debe aparecer en **Puertos (COM y LPT)**, por ejemplo **COM5**.
3. Abrir la terminal de PlatformIO (ícono de la hormiga → **New Terminal**) y ejecutar, uno por vez, los comandos de la tabla.
4. Cada comando debe terminar con **[SUCCESS]**. Si se queda en “Connecting…”, mantener presionado el botón **BOOT** de la placa hasta que empiece a cargar.

| Comando | Qué hace |
|---|---|
| `pio run -t erase` | Borra toda la memoria de la consola: programa, página, WiFi y datos. Solo para empezar de cero. |
| `pio run -t upload` | Compila y carga el **programa en C++** en la memoria de la consola. |
| `pio run -t uploadfs` | Carga la **página web** (HTML, CSS y JS) en la zona de archivos LittleFS. |
| `pio device monitor` | Abre el **monitor serie**: muestra mensajes de la consola. Se cierra con Ctrl + C. |

> **IMPORTANTE:** Antes de usar `upload` o `uploadfs`, cerrar el monitor serie (Ctrl + C): si está abierto, ocupa el puerto USB. **`uploadfs` reescribe toda la zona de archivos**: además de la página, **borra las preguntas, los resultados y la contraseña** guardados en la consola (la red WiFi se conserva). Antes de usarlo, descargar el Excel de resultados.


## 4. Conectar la consola a una red WiFi

Cuando la consola no conoce ninguna red (primera vez, después de un `erase` o después de un reinicio de WiFi), crea su propia red para configurarla:

1. Encender el hotspot del celular (2,4 GHz, con internet).
2. Desde la **computadora**, conectarse a la red WiFi **ARCADE-QUIZxxxx** (no tiene contraseña). No hacerlo desde el celular que comparte internet, porque ese celular no puede conectarse a otra red al mismo tiempo.
3. Abrir el navegador en **http://192.168.4.1**.
4. Presionar **Configure WiFi**, elegir el hotspot, escribir su contraseña y presionar **Save**.
5. La consola se conecta y muestra el mensaje de la Figura 13. Volver a conectar la computadora al hotspot.

<p align="center"><img src="img/13_portal_guardado.png" width="437" alt="Figura 13. Portal WiFi de la consola: credenciales guardadas."><br><em>Figura 13. Portal WiFi de la consola: credenciales guardadas.</em></p>

**Cambiar a otra red:** desenchufar la consola, mantener presionado **CANCELAR** (rojo del costado) y enchufarla sin soltar el botón durante unos **3 segundos**. Suenan dos tonos: la consola olvidó la red anterior y vuelve a crear **ARCADE-QUIZxxxx**.


## 5. Ver la dirección IP y probar los botones

Con la consola conectada a la computadora, ejecutar `pio device monitor`. Cada 10 segundos aparece la dirección para abrir el sistema, y cada botón presionado muestra su número de pin:

<p align="center"><img src="img/14_monitor_serie.png" width="598" alt="Figura 14. Monitor serie: conexión al WiFi y dirección IP."><br><em>Figura 14. Monitor serie: conexión al WiFi y dirección IP.</em></p>

| Mensaje | Significado |
|---|---|
| `[WiFi] Conectado. IP: …` | Se conectó al hotspot; muestra su dirección IP. |
| `[INFO] Abrir: http://arcadequiz.local/ o http://…` | Direcciones para abrir el sistema. |
| `[INFO] Sin WiFi. …` | La consola no está conectada al WiFi (ver punto 4). |
| `[BTN] GPIO 25 -> A` | Se presionó el botón del pin 25 (opción A). Sirve para probar cada botón. |
| `[SCAN] GPIO … cambio a LOW` | Hay algo conectado a un pin que el programa no usa (diagnóstico). |


## 6. Mapa de conexiones

| Botón / componente | Pin del ESP32 | Otra patita |
|---|---|---|
| A – rojo | GPIO 25 | GND |
| B – verde | GPIO 26 | GND |
| C – blanco | GPIO 27 | GND |
| D – blanco | GPIO 33 | GND |
| E – azul | GPIO 32 | GND |
| START – blanco grande | GPIO 14 | GND |
| CANCELAR – rojo lateral | GPIO 16 | GND |
| ACEPTAR – verde lateral | GPIO 17 | GND |
| Buzzer pasivo (+) | GPIO 4 | GND (–) |

Los botones no llevan resistencias: el programa activa las resistencias internas **pull-up** del ESP32. Con el botón suelto el pin lee HIGH; al presionarlo se une a GND y lee LOW.


## 7. Especificaciones técnicas

| Característica | Valor |
|---|---|
| Controlador | ESP32 DevKit V1 (doble núcleo, 240 MHz, WiFi) |
| Memoria | 4 MB flash: programa + sistema de archivos LittleFS |
| Alimentación | 5 V por USB (computadora o cargador de celular) |
| Red | WiFi 2,4 GHz · nombre en la red: arcadequiz.local (mDNS) |
| Lenguajes | C++ (consola) · HTML5, CSS3 y JavaScript (página web) |
| Librerías de la consola | WiFiManager, WebServer, ESPmDNS, LittleFS, ArduinoJson |
| Librerías de la página | SweetAlert2 (ventanas) y XLSX.js (Excel), descargadas de internet |
| Entorno de programación | Visual Studio Code + PlatformIO (Arduino Framework) |


## 8. Recuperar la contraseña o restablecer el sistema

**Recuperar la contraseña:** con la computadora conectada al mismo hotspot, abrir en el navegador `http://arcadequiz.local/api/state`. Aparecen los datos guardados; dentro de **adminCreds** figuran el usuario (**user**) y la contraseña (**pass**). Como cualquiera puede ver esta dirección, la contraseña protege la configuración de cambios accidentales, pero no es una seguridad fuerte.

**Restablecer de fábrica:** si el sistema quedó mal configurado, ejecutar en orden `pio run -t erase`, `pio run -t upload` y `pio run -t uploadfs`, y volver a configurar el WiFi (punto 4).

> **ATENCIÓN:** Restablecer borra **preguntas, resultados, contraseña y red WiFi**. Antes, descargar el Excel de resultados (Parte 1, punto 10).


## Glosario

| Término | Significado |
|---|---|
| Hotspot | Función del celular que comparte su internet como una red WiFi. |
| Navegador | Programa para ver páginas web: Chrome, Edge, Firefox. |
| Dirección IP | Número que identifica a la consola dentro de la red (por ejemplo, 10.117.198.31). |
| ESP32 | Pequeña computadora (microcontrolador) con WiFi que funciona como “cerebro” de la consola. |
| Buzzer | Pequeño parlante que emite los sonidos. |
| Archivo TXT | Archivo de texto simple, como los del Bloc de notas. |
| Firmware | Programa que vive dentro de la consola. |
| Monitor serie | Ventana de la computadora que muestra los mensajes que envía la consola por el cable USB. |

