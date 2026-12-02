# Manual del docente

**Recurso Educativo Interactivo Aplicando Sistemas de Inteligencia Embebida — “Arcade Quiz”**  
UTN – FRT · Licenciatura en Tecnología Educativa · Robótica Educativa · Prof. Juárez José Leandro

> Versión en Word (con portada e índice): [Manual_de_Usuario_Arcade_Quiz.docx](Manual_de_Usuario_Arcade_Quiz.docx) · Guía técnica: [02_GUIA_TECNICA.md](02_GUIA_TECNICA.md)

Esta parte explica, paso a paso, cómo usar el recurso en el aula. No hace falta saber de electrónica ni de programación: alcanza con saber usar una computadora y un navegador de internet.


## 1. ¿Qué es Arcade Quiz?

Arcade Quiz es una **consola con botones tipo arcade** que se conecta por WiFi a una **página web** donde se muestran preguntas de opción múltiple. El alumno responde presionando botones de colores, el sistema corrige al instante, emite un sonido y, al final, muestra la nota. El docente carga sus propias preguntas y descarga los resultados en una planilla de Excel.

**Con Arcade Quiz se puede:**

- Tomar cuestionarios interactivos en la red local del aula.
- Abrir el sistema desde una computadora, un celular o una tablet.
- Cargar y cambiar las preguntas cuando se quiera (sistema de preguntas editable).
- Responder con botones físicos y recibir una señal sonora de correcto o incorrecto.
- Guardar los resultados aunque se desconecte la consola (almacenamiento persistente).
- Proteger la configuración con usuario y contraseña (modo docente).
- Exportar los resultados a Excel.


## 2. Conocer la consola

<p align="center"><img src="img/00_consola.jpg" width="265" alt="Figura 1. La consola Arcade Quiz."><br><em>Figura 1. La consola Arcade Quiz.</em></p>

| Botón | Ubicación | Para qué sirve |
|---|---|---|
| Rojo | Tapa | Elegir la opción **A** |
| Verde | Tapa | Elegir la opción **B** |
| Blanco | Tapa | Elegir la opción **C** |
| Blanco | Tapa | Elegir la opción **D** |
| Azul | Tapa | Elegir la opción **E** |
| Blanco grande (figura de persona) | Tapa | **START**: iniciar el cuestionario de un alumno |
| Verde | Costado | **ACEPTAR**: confirmar la opción elegida |
| Rojo | Costado | **CANCELAR**: anular la opción elegida para elegir otra |

Además, la consola tiene un **cable USB** (energía de 5 V) y un pequeño **parlante (buzzer)** interno que suena con cada respuesta. El punto de luz roja que se ve en la base indica que está encendida.

> **CONSEJO:** Si el botón ACEPTAR no responde, la respuesta se confirma **presionando dos veces el mismo botón de color**.


## 3. Conocer la pantalla

<p align="center"><img src="img/01_inicio.png" width="690" alt="Figura 2. Pantalla principal de Arcade Quiz."><br><em>Figura 2. Pantalla principal de Arcade Quiz.</em></p>

| Elemento | Para qué sirve |
|---|---|
| **Cronómetro** | Muestra el tiempo del alumno (hacia adelante o en cuenta regresiva). |
| **Start** | Inicia el cuestionario (hace lo mismo que el botón START de la consola). La primera vez abre la configuración. |
| **Resultados** | Muestra la tabla de notas y permite descargar el Excel o borrar los resultados. |
| **✏️ (lápiz)** | Abre la configuración del docente (pide usuario y contraseña). |
| **Tema** | Cambia entre fondo claro y oscuro. |
| **Botones A–E** | Opciones de respuesta. Tienen los mismos colores que los botones de la consola y también se pueden presionar con el mouse. |
| **Reiniciar cronómetro** | Vuelve a poner en cero el tiempo del alumno que está respondiendo. |


## 4. Qué se necesita antes de la clase

- La **consola** y su **cable USB**.
- Una **computadora con navegador** (Chrome, Edge o Firefox) y, si se quiere, un **proyector**.
- Un **celular con datos móviles** para compartir internet (zona WiFi o hotspot). Debe ser **el mismo celular, con el mismo nombre de red y la misma contraseña** con que se configuró la consola.
- El **archivo de preguntas** en formato de texto (.txt), preparado como se explica en el punto 5.

> **IMPORTANTE:** El hotspot del celular debe estar en **2,4 GHz** (en iPhone: activar “Maximizar compatibilidad”). La consola no reconoce redes de 5 GHz. Además, el hotspot tiene que tener **internet**: la página descarga de internet dos complementos (las ventanas y el Excel).


## 5. Preparar el archivo de preguntas

Las preguntas se escriben en un archivo de texto simple, con el **Bloc de notas** de Windows. Cada pregunta tiene siempre **7 líneas**: la pregunta, las cinco opciones y la respuesta correcta. Entre una pregunta y la siguiente se deja **una línea en blanco**.

```text
1. ¿Qué es un servicio?
A) Un objeto físico
B) Un bien natural
C) Una actividad que satisface necesidades
D) Un bien libre
E) Un impuesto
ANSWER: C

2. ¿Cuál de los siguientes es un bien económico?
A) Aire
B) Luz solar
C) Agua potable distribuida
D) Viento
E) Lluvia
ANSWER: C
```

**Pasos:**

1. Abrir el **Bloc de notas**.
2. Escribir las preguntas con el formato del ejemplo.
3. Ir a **Archivo → Guardar como**. Elegir un nombre (por ejemplo, `preguntas_3A_economia.txt`) y, en **Codificación**, elegir **UTF-8**.
4. Guardar el archivo en un lugar fácil de encontrar (por ejemplo, el Escritorio).

**Reglas que hay que respetar:**

- La **primera línea** de cada bloque es la pregunta. Puede llevar número o no.
- Las opciones empiezan con la letra y un paréntesis: `A)`, `B)`, `C)`, `D)`, `E)`. **Son obligatorias las cinco.**
- La respuesta correcta se indica con `ANSWER:` seguido de la letra (por ejemplo, `ANSWER: B`).
- Escribir la respuesta correcta según el orden del archivo: el sistema mezcla las opciones en pantalla y sigue sabiendo cuál es la correcta.
- Conviene cargar **más preguntas** de las que se van a mostrar: así cada alumno recibe un cuestionario distinto.

> **CONSEJO:** En la ventana de configuración hay un botón **“Descargar ejemplo TXT (10 preguntas)”**. Se puede descargar, abrir con el Bloc de notas y reemplazar las preguntas por las propias.


## 6. Encender y conectar (en cada clase)

1. Activar el **hotspot del celular** (zona WiFi portátil).
2. Conectar la **computadora** a esa red WiFi.
3. Enchufar la **consola** con el cable USB a la computadora o a un cargador de celular. Esperar unos **15 segundos**: se conecta sola al hotspot.
4. Abrir el navegador y escribir en la barra de direcciones: **http://arcadequiz.local**
5. Si esa dirección no abre, usar la **dirección IP** de la consola (por ejemplo, `http://10.117.198.31`). Se puede ver en el celular, en la lista de “dispositivos conectados” del hotspot (aparece como **arcadequiz** o **esp32**).
6. Solo la **primera vez** en cada navegador aparece una ventana que pide el **modo de trabajo**: escribir **3** (Ambos) y presionar **Aceptar**.

> **IMPORTANTE:** Elegir siempre el **modo 3 (Ambos)**. El modo 1 (Solo ESP32) no permite descargar el Excel y el modo 2 (Solo navegador) no escucha los botones de la consola. Si se eligió otro por error, ver el punto 14 (“Problemas frecuentes”).


## 7. Configurar el evaluativo (la primera vez)

La primera vez que se presiona **Start** se abre directamente la ventana **“Configurar evaluativo”**, porque todavía no hay preguntas cargadas.

<p align="center"><img src="img/02_configurar.png" width="345" alt="Figura 3. Ventana de configuración del evaluativo."><br><em>Figura 3. Ventana de configuración del evaluativo.</em></p>

| Campo | Qué completar |
|---|---|
| Nombre y Apellido del docente | Datos de quien toma el evaluativo (obligatorios). |
| Curso y División | Por ejemplo, 3° y A (obligatorios). Se guardan junto a la nota de cada alumno. |
| Cantidad de preguntas a mostrar | Cuántas preguntas responde cada alumno. Si se deja vacío, se muestran todas. |
| Modo de cronómetro | **Incremental**: cuenta el tiempo que tarda el alumno, sin límite. **Decremental**: cuenta regresiva; al llegar a cero el cuestionario termina solo. |
| Minutos para cronómetro decreciente | Tiempo máximo cuando se elige Decremental (por ejemplo, 10). |
| Archivo TXT de preguntas | Presionar **“Elegir archivo”** y seleccionar el archivo preparado en el punto 5. |
| Usuario y contraseña de administrador | Datos para entrar luego a la configuración. Por defecto: usuario **admin**, contraseña **admin0381**. Se recomienda cambiarlos. |

Al terminar, presionar **“Guardar configuración”**. Si falta algún dato o el archivo tiene errores, aparece un mensaje en rojo indicando qué corregir.


## 8. Cambiar la configuración más adelante

1. Presionar el **lápiz ✏️** de la barra superior.
2. Escribir el **usuario** y la **contraseña** y presionar **Ingresar**. El ícono del ojo 👁️ muestra la contraseña escrita.
3. Modificar lo necesario y presionar **“Guardar configuración”**.

<p align="center"><img src="img/09_login_docente.png" width="345" alt="Figura 4. Acceso a la configuración del docente."><br><em>Figura 4. Acceso a la configuración del docente.</em></p>

> **CONSEJO:** Para **cambiar las preguntas**, elegir un archivo nuevo en “Archivo TXT de preguntas”. Si no se elige ninguno, se conservan las preguntas que ya estaban cargadas.


## 9. Tomar la evaluación, paso a paso

**9.1. Iniciar.** El alumno pasa al frente y presiona **START** (en la consola o en pantalla). Aparece la ventana **“Datos del alumno”**: se escriben su nombre y apellido con el teclado de la computadora y se presiona **“Comenzar test”**.

<p align="center"><img src="img/03_datos_alumno.png" width="345" alt="Figura 5. Datos del alumno."><br><em>Figura 5. Datos del alumno.</em></p>

**9.2. Responder.** Aparece la primera pregunta con cinco opciones. Cada opción tiene el **mismo color que su botón** en la consola. Abajo se ve el número de pregunta y el tiempo. El alumno presiona el botón de la opción que elige.

<p align="center"><img src="img/04_pregunta.png" width="690" alt="Figura 6. Pregunta en pantalla."><br><em>Figura 6. Pregunta en pantalla.</em></p>

**9.3. Confirmar.** Aparece **“Confirmar respuesta”**. Para confirmar, presionar **otra vez el mismo botón de color** o el botón **ACEPTAR**. Para elegir otra opción, presionar **CANCELAR**. Esto evita errores por presionar sin querer.

<p align="center"><img src="img/05_confirmar.png" width="345" alt="Figura 7. Confirmación de la respuesta."><br><em>Figura 7. Confirmación de la respuesta.</em></p>

**9.4. Ver si acertó.** El sistema corrige al instante: muestra **“Respuesta correcta”** con un sonido agudo, o **“Respuesta incorrecta”** con un sonido grave, indicando cuál era la correcta. Para seguir, presionar **“Continuar”** (con el mouse o la tecla **Enter**).

<p align="center"><img src="img/06_correcta.png" width="265"> <img src="img/07_incorrecta.png" width="265"><br><em>Figura 8. Respuesta correcta e incorrecta.</em></p>

**9.5. Resultado final.** Al responder la última pregunta aparece la **nota (de 0 a 10)** y el tiempo total. Con **6 o más** el alumno aprueba y suena una melodía.

<p align="center"><img src="img/08_resultado_final.png" width="345" alt="Figura 9. Resultado final del alumno."><br><em>Figura 9. Resultado final del alumno.</em></p>

| Nota | Estrellas | Resultado |
|---|---|---|
| 9 o 10 | ★★★★★ | Aprobado |
| 8 | ★★★★ | Aprobado |
| 7 | ★★★ | Aprobado |
| 6 | ★★ | Aprobado |
| 4 o 5 | ★ | Desaprobado |
| 0 a 3 | (sin estrellas) | Desaprobado |

- Si el alumno **desaprueba** (y no se agotó el tiempo), el sistema ofrece **“Rehacer”**: puede intentarlo hasta **3 veces en total**, con preguntas y orden nuevos. **Cada intento queda registrado** como una fila en los resultados.
- Con cronómetro **decremental**, si el tiempo se agota el cuestionario termina solo y se corrige con las respuestas dadas hasta ese momento.

**9.6. Siguiente alumno.** Presionar **START** otra vez. Cada alumno recibe preguntas al azar y con las opciones en otro orden.


## 10. Ver los resultados y descargar el Excel

Presionar **Resultados** en la barra superior. Se abre una tabla con todos los alumnos, **ordenada de mayor a menor nota** (si empatan, primero quien tardó menos).

<p align="center"><img src="img/10_resultados.png" width="541" alt="Figura 10. Tabla de resultados."><br><em>Figura 10. Tabla de resultados.</em></p>

1. Presionar **“Descargar Excel”**.
2. El navegador guarda el archivo **resultados_evaluativo.xlsx** en la carpeta **Descargas** de la computadora.
3. Abrirlo con Excel (o con Google Sheets / LibreOffice).
4. Se recomienda **cambiarle el nombre** con el curso y la fecha (por ejemplo, `resultados_3A_2026-12-02.xlsx`), porque cada descarga se llama igual.

<p align="center"><img src="img/11_excel.png" width="713" alt="Figura 11. Planilla de Excel con los resultados."><br><em>Figura 11. Planilla de Excel con los resultados.</em></p>

| Columna del Excel | Qué contiene |
|---|---|
| DocenteNombre / DocenteApellido | Docente de la configuración actual. |
| CursoDocente / DivisionDocente | Curso y división de la configuración actual. |
| AlumnoNombre / AlumnoApellido | Datos que se escribieron al iniciar. |
| CursoAlumno / DivisionAlumno | Curso y división configurados cuando el alumno respondió. |
| Nota | Nota de 0 a 10. |
| TiempoSegundos / TiempoMMSS | Tiempo que tardó, en segundos y en minutos:segundos. |
| RankingEstrellas | Estrellas obtenidas (de ★ a ★★★★★). |

**Borrar resultados:** en la misma ventana, el botón **“Borrar resultados”** elimina **todos** los resultados guardados, después de pedir confirmación. **No se puede deshacer.**

> **RECOMENDACIÓN:** Al terminar cada curso: **1)** descargar el Excel, **2)** renombrarlo, **3)** borrar los resultados. Así cada planilla queda con los datos de un solo curso y del docente correcto.


## 11. ¿Dónde se guardan los datos?

Las preguntas, la configuración y los resultados se guardan **dentro de la consola**, en su memoria interna (un archivo llamado `state.json`), y además una copia en el navegador. Por eso:

- **No se pierden** al desenchufar la consola ni al cerrar el navegador.
- Cualquier computadora, celular o tablet que abra la página ve **los mismos datos**.
- Solo se borran con el botón “Borrar resultados” o si el técnico reinstala el sistema (Parte 2).


## 12. Otras funciones

- **Usar desde un celular o tablet:** conectarlo al mismo hotspot y abrir la misma dirección. Sirve, por ejemplo, para que el docente vea los resultados desde su lugar.
- **Tema claro u oscuro:** con el interruptor **Tema** de la barra superior (útil con proyectores de poco brillo).
- **Practicar sin la consola:** en otra computadora se puede elegir el modo 2 (Solo navegador) y responder con el mouse. En ese modo no hay sonido y los datos quedan solo en ese navegador.

<p align="center"><img src="img/12_tema_oscuro.png" width="690" alt="Figura 12. Tema oscuro."><br><em>Figura 12. Tema oscuro.</em></p>


## 13. Ideas para usarlo en clase

- **Individual:** cada alumno pasa al frente y responde su cuestionario.
- **Por equipos:** el grupo debate cada pregunta y un representante presiona el botón.
- **Repaso colectivo:** ante una respuesta incorrecta, el docente detiene la dinámica y el curso analiza por qué.
- **Autoevaluación:** el alumno repite el cuestionario para ver su progreso (las preguntas y el orden cambian).


## 14. Problemas frecuentes y soluciones

| Problema | Qué hacer |
|---|---|
| No abre **arcadequiz.local** | Usar la dirección IP (punto 6, paso 5). Verificar que la computadora esté conectada al mismo hotspot que la consola. |
| La página no carga con ninguna dirección | Revisar que el hotspot esté encendido, en 2,4 GHz y con el mismo nombre y contraseña de siempre. Desenchufar y volver a enchufar la consola y esperar 15 segundos. Si se cambió de celular o de red, ver la Parte 2, punto 4. |
| Los botones de la consola no hacen nada en pantalla | Recargar la página (tecla F5). Verificar que se abrió desde arcadequiz.local o la IP. Si se eligió el modo 2, cambiarlo (ver “Cambiar el modo de trabajo” más abajo). |
| El botón ACEPTAR no responde | Confirmar presionando dos veces el mismo botón de color. |
| “No se pudieron leer preguntas válidas del TXT” | Revisar el formato: 5 opciones por pregunta, línea ANSWER y una línea en blanco entre preguntas. |
| Se cargaron menos preguntas de las escritas | A alguna pregunta le falta una opción (A–E) o no tiene una línea en blanco que la separe de la siguiente. |
| Aparecen símbolos raros en lugar de tildes (Ã©) | Guardar el archivo con codificación **UTF-8** (punto 5, paso 3) y volver a cargarlo. |
| Las ventanas no aparecen o el Excel da error | Falta internet: verificar que el celular tenga datos móviles activos. Confirmar que el modo de trabajo sea 3. |
| No suena la consola | Comprobar que la página se abrió desde la consola (no en modo 2). Si sigue sin sonar, consultar al técnico. |
| Se olvidó la contraseña | Si nunca se cambió, es admin / admin0381. Si se cambió, el técnico puede recuperarla o restablecer el sistema (Parte 2, punto 8). |

**Cambiar el modo de trabajo:** el modo elegido queda guardado en el navegador. Para que vuelva a preguntarlo: hacer clic en el ícono que está a la izquierda de la dirección (candado o “i”) → **Configuración del sitio** → **Borrar datos**, y recargar la página. Los datos de la consola no se borran.

