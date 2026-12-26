# Simulador Cardiohelp (Getinge)

Simulador construido a partir de fotos reales de la consola, pantalla a pantalla. Sustituirá al de `simuladores/ecmo-cardiohelp-hls/`. No forma parte de la aplicación de la UCCC: se publica en https://jrodagu-star.github.io/UCCC/simuladores/cardiohelp/, sin enlace desde su menú.

Para abrirlo, haz doble clic en `index.html`.

## Secuencia disponible

1. Apagado, conectado a la red.
2. Pulsación corta del botón de encendido: se ilumina su piloto y aparece el bootloader (`Validating Firmware`).
3. Pantalla de carga con barra de 20 segmentos.
4. Pantalla principal con la alarma `Arterial bubble detected`. El reloj marca la hora del ordenador y cada zona táctil dice su nombre al pulsarla.
5. El icono de la cuadrícula, bajo la casa, abre el menú de terapias. La X lo cierra.
6. thApp, dentro del menú, abre la selección de terapia: v-a ECLS, v-v ECLS, VAD, MECC y PALP. La X y el ✓ vuelven a la pantalla principal.
7. El botón de alimentación y batería, abajo a la derecha de la pantalla principal, muestra la carga de las dos baterías. El ✓ vuelve.
8. La segunda pestaña del borde inferior cambia a la vista de presiones. La casa vuelve a la pantalla principal.
9. En la vista de presiones, el icono SvO₂ abre sus alarmas. `Meas. cell detected: 3/8" HLS` es un mensaje informativo: la sonda venosa está conectada y reconoce la celda de medición de 3/8" del HLS Set. ✓ o ✗ cierran.
10. En la vista de presiones, el icono pVen abre sus alarmas. El botón 0 con las dos flechas abre el aviso de calibración (`Is the system free of liquids?`). Al aceptar (✓) se vuelve a las alarmas de pVen, y al aceptar otra vez se vuelve a presiones. El ✗ del aviso también vuelve a las alarmas de pVen.
11. Los iconos pArt y pInt funcionan igual que pVen: alarmas, calibración con el botón 0 y vuelta a sus alarmas y a presiones. La calibración se hace antes del purgado del circuito.

12. La rueda cambia las revoluciones de 0 a 5000: arrastrando en círculo, con la rueda del ratón o con las flechas (Re Pág y Av Pág saltan 100). El flujo y las presiones las siguen con algo de retraso. Con la bomba en marcha y flujo negativo (por debajo de unas 850 rpm) salta `LPM below limit`.
13. Para resetear la alarma de burbujas primero hay que volver a 0 rpm.

Las presiones y el flujo a 0, 850 y 3000 rpm salen de las capturas; los valores intermedios y por encima de 3000 rpm están interpolados.

Los 3 s del bootloader y los 6 s de la barra son provisionales.

Pendiente de imágenes: el apagado, cómo queda marcada y confirmada cada terapia, el resto de opciones del menú, el resto de zonas táctiles, los botones S, 0 l/min y bloqueo, y con qué botón se resetea la alarma de burbujas una vez a 0 rpm.

## Añadir una pantalla

1. Guarda la foto de la pantalla, enderezada a 744 × 558, en `assets/`.
2. Añade su estado en `ESTADOS`, dentro de `app.js`.
