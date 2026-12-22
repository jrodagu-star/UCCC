# Simulador ECMO Cardiohelp · set HLS

Programa independiente de aprendizaje. No forma parte todavía de la aplicación de la UCCC.

## Cómo abrirlo

1. Abre la carpeta `simuladores/ecmo-cardiohelp-hls`.
2. Haz doble clic en `index.html`.

También puede servirse en local:

```bash
npx --yes serve simuladores/ecmo-cardiohelp-hls
```

## Contenido

- Circuito HLS con puntos interactivos
- Consola con una pantalla por función: arranque, presiones, sangre, menú, terapia y batería
- En la pantalla de presiones, flujo, rpm, Pven, Part, ΔP y SvO₂ cambian con el simulador
- En la pantalla de sangre, temperaturas, Hb, Hct y SvO₂
- Presiones Pven, Pint, Part y ΔP bajo la pantalla
- Mezclador Sechrist para la FdO₂ y caudalímetros para el sweep
- Procedimientos de montaje, consola, cebado, conexión y mando de emergencia
- 17 escenarios de ECMO-VA y ECMO-VV
- Manejo clínico y autoevaluación

Los valores son aproximados. No sustituyen las instrucciones del fabricante ni los protocolos de la unidad.
