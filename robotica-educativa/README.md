# Robótica Educativa — Material para el examen final

**Recurso Educativo Interactivo Aplicando Sistemas de Inteligencia Embebida — “Arcade Quiz”**
UTN – Facultad Regional Tucumán · Licenciatura en Tecnología Educativa
Alumno: Prof. Juárez José Leandro

Esta carpeta reúne todo el material para rendir la materia.

## Contenido

| Material | Para qué sirve |
|---|---|
| [Manual del docente](manual/01_MANUAL_DOCENTE.md) | Paso a paso para usar el recurso en el aula: encender, cargar preguntas, tomar la evaluación y descargar los resultados en Excel. |
| [Guía técnica](manual/02_GUIA_TECNICA.md) | Cómo cargar el programa en la consola, conectarla al WiFi, probar los botones y restablecer el sistema. |
| [Manual completo en Word](manual/Manual_de_Usuario_Arcade_Quiz.docx) · [PDF](manual/Manual_de_Usuario_Arcade_Quiz.pdf) | Las dos partes juntas, con portada e índice, listas para imprimir o entregar. |
| [Informe final (Word)](informe/Informe_Final_Robotica_Educativa.docx) | Informe de la materia: evolución de “Pasa y Responde” a Arcade Quiz, componentes, programación y sentido pedagógico. |
| [Plantilla de preguntas](plantillas/plantilla_preguntas.txt) | Archivo de texto para que el docente escriba sus propias preguntas. |
| [Ejemplo de 10 preguntas](plantillas/ejemplo_preguntas_10.txt) | Archivo de prueba listo para cargar en el sistema. |

## Resumen en una frase

Una consola con botones tipo arcade (ESP32) que publica por WiFi una página web de preguntas: el alumno responde con los botones, el sistema corrige al instante con sonido y el docente descarga las notas en Excel.

## Dónde está cada parte del sistema

| Parte | Lenguaje | Ubicación en el repositorio |
|---|---|---|
| Programa de la consola | C++ (Arduino Framework) | `firmware/firmware_tesisLicSIE_V1/src/main.cpp` |
| Página web | HTML, CSS y JavaScript | `firmware/firmware_tesisLicSIE_V1/data/` |
| Diseño 3D de la carcasa | Archivos STL | `disenio3D/` |

## Actualizar el manual

El texto del manual está en `manual/fuentes/content.js`. Para regenerar el Word y los archivos Markdown, desde `manual/fuentes/` ejecutar `node build.js` (requiere Node.js y el paquete `docx`).
