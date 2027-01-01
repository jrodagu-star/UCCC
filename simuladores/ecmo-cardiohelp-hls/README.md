# Simulador ECMO Cardiohelp · set HLS

Programa de aprendizaje. Se abre desde la aplicación de la UCCC, en Hemodinámica → Simulador ECMO Cardiohelp, o con su enlace directo.

La consola es la de `../cardiohelp/`, hecha a partir de fotos del equipo. El programa la incrusta y le pasa las lecturas del caso clínico; los giros de la rueda vuelven al programa.

## Cómo abrirlo

1. Abre la carpeta `simuladores/ecmo-cardiohelp-hls`.
2. Haz doble clic en `index.html`. La carpeta `simuladores/cardiohelp` tiene que estar al lado.

También puede servirse en local:

```bash
npx --yes serve simuladores
```

## Contenido

- Circuito ECMO con puntos interactivos
- Configuraciones ECMO: silueta con drenaje y retorno, carro Cardiohelp real unido por líneas, elección de lado de cada cánula y del equipo, Impella, híbridos y paralelos, y resumen de cada montaje
- Apartados «Circuitos HLS» y «Cánulas», pendientes de contenido
- Consola Cardiohelp fotográfica: pantalla principal, presiones, eslabones, menú de terapias, batería, alarmas, calibraciones, global override, bloqueo, ajuste de bomba en RPM o LPM, ajustes, brillo y volumen, grabación de datos, historial de alarmas, modo batería, apagado, vistas de tubo, ambulancia y cronómetros y rueda
- Flujo, rpm, presiones y SvO₂ en pantalla según el caso clínico
- En Consola → Cómo leerla, cada parámetro abre su explicación y sus valores normales: Pven (P1) entre −50 y −100, Pint (P2) 250–350, Part (P3) 200–300 y ΔP menos de 50 mmHg; SvO₂ 65–75 %, con su calibración
- Bajo la consola: alarma del caso, Pven, Pint, Part, ΔP, SvO₂, Hb, Hct y temperaturas
- La pantalla de sangre y las alarmas del equipo que faltan se añadirán cuando haya fotos
- Mezclador Sechrist para la FdO₂ y caudalímetros para el sweep
- Calentador Maquet HU 35: encendido, test, consigna de 33 a 39 °C (más de 38 °C con la tecla `>38°C`), temperatura actual, nivel de agua y sus alarmas
- Procedimientos de montaje, consola, cebado, conexión y mando de emergencia
- 17 escenarios de ECMO-VA y ECMO-VV
- Manejo clínico y autoevaluación

Los valores son aproximados. No sustituyen las instrucciones del fabricante ni los protocolos de la unidad.
