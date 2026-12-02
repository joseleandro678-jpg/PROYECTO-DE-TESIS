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
- Ver un ranking con promedio y porcentaje de aprobados, y exportar los resultados a Excel.


## 2. Conocer la consola

<p align="center"><img src="img/00_consola.jpg" width="265" alt="Figura 1. La consola Arcade Quiz."><br><em>Figura 1. La consola Arcade Quiz.</em></p>

| Botón | Ubicación | Para qué sirve |
|---|---|---|
| Rojo | Tapa | Elegir la opción **A** |
| Verde | Tapa | Elegir la opción **B** |
| Blanco | Tapa | Elegir la opción **C** |
| Blanco | Tapa | Elegir la opción **D** |
| Azul | Tapa | Elegir la opción **E** |
| Blanco grande (figura de persona) | Tapa | **START**: hace lo mismo que el botón **Comenzar** de la pantalla |
| Verde | Costado | **ACEPTAR**: confirmar la opción elegida |
| Rojo | Costado | **CANCELAR**: anular la opción elegida para elegir otra |

Además, la consola tiene un **cable USB** (energía de 5 V) y un pequeño **parlante (buzzer)** interno que suena con cada respuesta. El punto de luz roja que se ve en la base indica que está encendida.

> **CONSEJO:** Si el botón ACEPTAR no responde, la respuesta se confirma **presionando dos veces el mismo botón de color**.


## 3. Conocer la pantalla

Al abrir el sistema aparece la **pantalla de bienvenida**, con los tres pasos del uso y el botón **Comenzar**.

<p align="center"><img src="img/01_inicio.png" width="690" alt="Figura 2. Pantalla de bienvenida de Arcade Quiz."><br><em>Figura 2. Pantalla de bienvenida de Arcade Quiz.</em></p>

| Elemento | Para qué sirve |
|---|---|
| **🏆 Resultados** | Abre el ranking de alumnos: notas, promedio, porcentaje de aprobados, descarga del Excel y borrado de resultados. |
| **⚙ (engranaje)** | Abre la configuración del docente (pide usuario y contraseña). |
| **☀ / 🌙** | Cambia entre tema claro y oscuro. |
| **Barra de estado** | Muestra el alumno que está respondiendo, una barra de progreso con el número de pregunta y el **cronómetro**. En cuenta regresiva, el cronómetro cambia de color cuando quedan 2 minutos y otra vez en los últimos 30 segundos. |
| **Comenzar** | Inicia el cuestionario (igual que el botón START de la consola). La primera vez abre la configuración. |
| **Opciones A–E** | Durante el test, cada opción es una tarjeta con su letra del **mismo color que el botón** de la consola. También se pueden tocar con el mouse. |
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

> **CONSEJO:** En la ventana de configuración hay un botón **“⬇ Descargar ejemplo TXT”** con 10 preguntas de muestra. Se puede descargar, abrir con el Bloc de notas y reemplazar las preguntas por las propias. El enlace **“Ver formato del archivo”** muestra el formato como recordatorio.


## 6. Encender y conectar (en cada clase)

1. Activar el **hotspot del celular** (zona WiFi portátil).
2. Conectar la **computadora** a esa red WiFi.
3. Enchufar la **consola** con el cable USB a la computadora o a un cargador de celular. Esperar unos **15 segundos**: se conecta sola al hotspot.
4. Abrir el navegador y escribir en la barra de direcciones: **http://arcadequiz.local**
5. Si esa dirección no abre, usar la **dirección IP** de la consola (por ejemplo, `http://10.117.198.31`). Se puede ver en el celular, en la lista de “dispositivos conectados” del hotspot (aparece como **arcadequiz** o **esp32**).
6. Solo la **primera vez** en cada navegador aparece la ventana **“¿Cómo vas a usar el quiz?”**. Dejar marcada la opción **“Con o sin ESP32 (recomendado)”** y presionar **Continuar**.

<p align="center"><img src="img/00_modo.png" width="379" alt="Figura 3. Elección del modo de trabajo (solo la primera vez)."><br><em>Figura 3. Elección del modo de trabajo (solo la primera vez).</em></p>

> **IMPORTANTE:** Elegir siempre **“Con o sin ESP32 (recomendado)”**. **“Solo navegador”** no escucha los botones de la consola, no hace sonar el buzzer y guarda los datos solo en esa computadora. **“Solo ESP32”** está pensado para trabajar sin internet, pero esta versión necesita internet para las ventanas y el Excel. Si se eligió otro modo por error, ver el punto 14.


## 7. Configurar el evaluativo (la primera vez)

La primera vez que se presiona **Comenzar** se abre directamente la ventana **“Configurar evaluativo”**, porque todavía no hay preguntas cargadas. Está ordenada en cuatro secciones:

<p align="center"><img src="img/02_configurar.png" width="379" alt="Figura 4. Ventana “Configurar evaluativo”."><br><em>Figura 4. Ventana “Configurar evaluativo”.</em></p>

| Sección | Qué completar |
|---|---|
| **👩‍🏫 Docente y curso** | Nombre, apellido, curso (por ejemplo, 3°) y división (por ejemplo, A). Son obligatorios: el curso y la división se guardan junto a la nota de cada alumno. |
| **📝 Preguntas** | **Archivo TXT de preguntas:** presionar “Elegir archivo” y seleccionar el archivo del punto 5 (si ya hay preguntas, se indica cuántas están cargadas). **Cantidad a mostrar:** cuántas preguntas responde cada alumno; si se deja vacío, se muestran todas. Incluye el botón **“⬇ Descargar ejemplo TXT”** y el enlace **“Ver formato del archivo”**. |
| **⏱ Cronómetro** | **Incremental:** cuenta desde cero, sin límite. **Cuenta regresiva:** tiempo límite; al elegirla aparece el campo **“Minutos disponibles”** y, al llegar a cero, el cuestionario termina solo. |
| **🔒 Acceso de administrador** | Usuario y contraseña que se pedirán al tocar ⚙. Por defecto: usuario **admin**, contraseña **admin0381**. Se recomienda cambiarlos. |

Al terminar, presionar **“Guardar y continuar”**: el sistema guarda la configuración y pasa directamente a registrar al primer alumno (punto 9). Si falta algún dato o el archivo tiene errores, aparece un mensaje en rojo indicando qué corregir.


## 8. Cambiar la configuración más adelante

1. Presionar el **engranaje ⚙** de la barra superior.
2. En la ventana **“Acceso docente”**, escribir el **usuario** y la **contraseña** y presionar **Ingresar**. El ícono del ojo 👁️ muestra la contraseña escrita.
3. Se abre **“Editar configuración del evaluativo”**. Modificar lo necesario y presionar **“Guardar y continuar”**. Aparece el mensaje **“Configuración actualizada”**.

<p align="center"><img src="img/09_login_docente.png" width="345" alt="Figura 5. Acceso docente a la configuración."><br><em>Figura 5. Acceso docente a la configuración.</em></p>

> **CONSEJO:** Para **cambiar las preguntas**, elegir un archivo nuevo en “Archivo TXT de preguntas”. Si no se elige ninguno, se conservan las preguntas que ya estaban cargadas.


## 9. Tomar la evaluación, paso a paso

**9.1. Iniciar.** El alumno pasa al frente y presiona **START** en la consola (o **Comenzar** en pantalla). Aparece la ventana **“¡Hola! ¿Quién juega?”**, que recuerda cuántas preguntas tiene, cuánto tiempo hay y con qué nota se aprueba. Se escriben nombre y apellido con el teclado y se presiona **“¡Empezar!”**.

<p align="center"><img src="img/03_datos_alumno.png" width="345" alt="Figura 6. Registro del alumno."><br><em>Figura 6. Registro del alumno.</em></p>

**9.2. Responder.** Aparece la primera pregunta con cinco opciones. Cada letra tiene el **mismo color que su botón** en la consola. En la barra de estado se ven el nombre del alumno, el avance y el tiempo. El alumno presiona el botón de la opción que elige: la tarjeta se resalta en pantalla.

<p align="center"><img src="img/04_pregunta.png" width="644" alt="Figura 7. Pregunta en pantalla."><br><em>Figura 7. Pregunta en pantalla.</em></p>

**9.3. Confirmar.** Aparece **“¿Confirmás la opción…?”** con el texto de la opción elegida. Para confirmar, presionar **otra vez el mismo botón de color**, el botón **ACEPTAR** o **“Sí, confirmar”**. Para elegir otra, presionar **CANCELAR** o **“Cambiar”**. Esto evita errores por presionar sin querer.

<p align="center"><img src="img/05_confirmar.png" width="345" alt="Figura 8. Confirmación de la respuesta."><br><em>Figura 8. Confirmación de la respuesta.</em></p>

**9.4. Ver si acertó.** El sistema corrige al instante: muestra **“¡Correcto!”** con un sonido agudo, o **“Incorrecto”** con un sonido grave, indicando cuál era la respuesta correcta. En la pantalla, la opción correcta se marca en verde y la elegida por error, en rojo. Para seguir, presionar **“Siguiente pregunta”** (con el mouse o la tecla **Enter**); en la última pregunta el botón dice **“Ver resultado”**.

<p align="center"><img src="img/06_correcta.png" width="265"> <img src="img/07_incorrecta.png" width="265"><br><em>Figura 9. Respuesta correcta e incorrecta.</em></p>

**9.5. Resultado final.** Aparece la **nota (de 0 a 10)** dentro de un anillo, junto con la cantidad de respuestas correctas, el tiempo total y las estrellas. Con **6 o más** el título dice **“¡Felicitaciones, aprobaste!”** y suena una melodía; si no, dice **“No alcanzó esta vez”**.

<p align="center"><img src="img/08_resultado_final.png" width="345" alt="Figura 10. Resultado final del alumno."><br><em>Figura 10. Resultado final del alumno.</em></p>

| Nota | Estrellas | Resultado |
|---|---|---|
| 9 o 10 | ★★★★★ | Aprobado |
| 8 | ★★★★ | Aprobado |
| 7 | ★★★ | Aprobado |
| 6 | ★★ | Aprobado |
| 4 o 5 | ★ | Desaprobado |
| 0 a 3 | (sin estrellas) | Desaprobado |

- Si el alumno **desaprueba** (y no se agotó el tiempo), al presionar **Continuar** el sistema ofrece **“Rehacer”**: puede intentarlo hasta **3 veces en total**, con preguntas y orden nuevos. **Cada intento queda registrado** en el ranking.
- Con **cuenta regresiva**, si el tiempo se agota aparece **“Tiempo agotado”** y el cuestionario se corrige con las respuestas dadas hasta ese momento.

**9.6. Siguiente alumno.** Presionar **START** (o **Comenzar**) otra vez. Cada alumno recibe preguntas al azar y con las opciones en otro orden.


## 10. Ver los resultados y descargar el Excel

Presionar **🏆 Resultados** en la barra superior. Se abre el **“Ranking de alumnos”**:

- Arriba, tres datos del grupo: cantidad de **intentos**, **promedio** de notas y **porcentaje de aprobados**.
- Abajo, la tabla **ordenada de mayor a menor nota** (si empatan, primero quien tardó menos). Los tres primeros puestos tienen medalla y la nota aparece en verde si aprobó o en rojo si no.

<p align="center"><img src="img/10_resultados.png" width="541" alt="Figura 11. Ranking de alumnos."><br><em>Figura 11. Ranking de alumnos.</em></p>

1. Presionar **“Descargar Excel”**.
2. El navegador guarda el archivo **resultados_evaluativo.xlsx** en la carpeta **Descargas** de la computadora.
3. Abrirlo con Excel (o con Google Sheets / LibreOffice).
4. Se recomienda **cambiarle el nombre** con el curso y la fecha (por ejemplo, `resultados_3A_2026-12-02.xlsx`), porque cada descarga se llama igual.

<p align="center"><img src="img/11_excel.png" width="713" alt="Figura 12. Planilla de Excel con los resultados."><br><em>Figura 12. Planilla de Excel con los resultados.</em></p>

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

- **Usar desde un celular o tablet:** conectarlo al mismo hotspot y abrir la misma dirección. La página se adapta a pantallas chicas. Sirve, por ejemplo, para que el docente vea el ranking desde su lugar.
- **Tema claro u oscuro:** con el botón **☀ / 🌙** de la barra superior (útil con proyectores de poco brillo).
- **Practicar sin la consola:** en otra computadora se puede elegir el modo **“Solo navegador”** y responder con el mouse. En ese modo no hay sonido y los datos quedan solo en ese navegador.

<p align="center"><img src="img/12_tema_oscuro.png" width="644" alt="Figura 13. Tema oscuro."><br><em>Figura 13. Tema oscuro.</em></p>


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
| Los botones de la consola no hacen nada en pantalla | Recargar la página (tecla F5). Verificar que se abrió desde arcadequiz.local o la IP. Si se eligió “Solo navegador”, cambiar el modo (ver más abajo). |
| El botón ACEPTAR no responde | Confirmar presionando dos veces el mismo botón de color. |
| “No se pudieron leer preguntas válidas del TXT” | Revisar el formato: 5 opciones por pregunta, línea ANSWER y una línea en blanco entre preguntas. |
| Se cargaron menos preguntas de las escritas | A alguna pregunta le falta una opción (A–E) o no tiene una línea en blanco que la separe de la siguiente. La configuración muestra cuántas preguntas quedaron cargadas. |
| Aparecen símbolos raros en lugar de tildes (Ã©) | Guardar el archivo con codificación **UTF-8** (punto 5, paso 3) y volver a cargarlo. |
| Las ventanas no aparecen o el Excel da error | Falta internet: verificar que el celular tenga datos móviles activos. Confirmar que el modo sea “Con o sin ESP32”. |
| No suena la consola | Comprobar que la página se abrió desde la consola y que el modo no sea “Solo navegador”. Si sigue sin sonar, consultar al técnico. |
| Se olvidó la contraseña | Si nunca se cambió, es admin / admin0381. Si se cambió, el técnico puede recuperarla o restablecer el sistema (Parte 2, punto 8). |

**Cambiar el modo de trabajo:** el modo elegido queda guardado en el navegador. Para que vuelva a aparecer la ventana “¿Cómo vas a usar el quiz?”: hacer clic en el ícono que está a la izquierda de la dirección (candado o “i”) → **Configuración del sitio** → **Borrar datos**, y recargar la página. Los datos de la consola no se borran.

