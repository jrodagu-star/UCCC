# Simulador Cardiohelp (Getinge)

Simulador construido a partir de fotos reales de la consola, pantalla a pantalla. Es la consola del programa de casos de `simuladores/ecmo-cardiohelp-hls/`, que se abre desde la aplicación de la UCCC. Sola se publica en https://jrodagu-star.github.io/UCCC/simuladores/cardiohelp/.

Para abrirlo, haz doble clic en `index.html`.

## Secuencia disponible

1. Apagado, conectado a la red.
2. Pulsación corta del botón de encendido: se ilumina su piloto y aparece el bootloader (`Validating Firmware`).
3. Pantalla de carga con barra de 20 segmentos.
4. Pantalla principal con la alarma `Arterial bubble detected`. El reloj marca la hora del ordenador y cada zona táctil dice su nombre al pulsarla.
5. El icono de la cuadrícula, bajo la casa, abre el menú de terapias. La X lo cierra.
6. thApp, dentro del menú, abre la selección de terapia: v-a ECLS, v-v ECLS, VAD, MECC y PALP. La X y el ✓ vuelven a la pantalla principal. Al pulsar una terapia aparece debajo de la consola su explicación, tomada del esquema de la unidad: set, indicaciones, duración, lugar y transporte. PALP no está en el esquema.
7. El botón de alimentación y batería, abajo a la derecha de la pantalla principal, muestra la carga de las dos baterías. El ✓ vuelve.
8. La segunda pestaña del borde inferior cambia a la vista de presiones. La casa vuelve a la pantalla principal.
9. En la vista de presiones, el icono SvO₂ abre sus alarmas. `Meas. cell detected: 3/8" HLS` es un mensaje informativo: la sonda venosa está conectada y reconoce la celda de medición de 3/8" del HLS Set. ✓ o ✗ cierran.
10. En la vista de presiones, el icono pVen abre sus alarmas. El botón 0 con las dos flechas abre el aviso de calibración (`Is the system free of liquids?`). Al aceptar (✓) se vuelve a las alarmas de pVen, y al aceptar otra vez se vuelve a presiones. El ✗ del aviso también vuelve a las alarmas de pVen.
11. Los iconos pArt y pInt funcionan igual que pVen: alarmas, calibración con el botón 0 y vuelta a sus alarmas y a presiones. La calibración se hace antes del purgado del circuito.

12. La rueda cambia las revoluciones de 0 a 5000: arrastrando en círculo, con la rueda del ratón o con las flechas (Re Pág y Av Pág saltan 100). El flujo y las presiones las siguen con algo de retraso. Con flujo negativo (límite bajo 0.0: bomba parada sin calibrar o por debajo de unas 850 rpm) salta `LPM below limit`.
13. Para resetear la alarma de burbujas primero hay que volver a 0 rpm. Después se pinza la línea roja por encima del sensor de burbujas y se calibra el flujo a cero.
14. El botón V̇ (sensor de flujo) abre sus alarmas, con límites 8.0 y 0.0 lpm. El botón 0 con las dos flechas pregunta si el tubo está pinzado antes y después del sensor; con ✓ el flujo queda en 0.00. No calibra con la bomba en marcha.
15. Global override: se pulsa el triángulo tachado (debajo de la cuadrícula) y después el botón S; en el equipo real van a la vez. El triángulo se pone rojo, la campana queda deshabilitada y las alarmas desactivadas. Pulsar otra vez el triángulo rojo lo desactiva (pendiente de confirmar).
16. La pestaña de los eslabones muestra los sensores de burbujas venoso y arterial.
17. El botón del candado bloquea el sistema: aparece `System locked`, se enciende su piloto naranja y el candado de la barra se cierra. Se desbloquea tocando el símbolo 1 y después el 2, o manteniendo pulsado el botón 1 s. Mientras está bloqueado no actúan la pantalla, la rueda ni los demás botones (lo de la rueda y los botones está pendiente de confirmar).
18. El icono del rotor, a la derecha de thApp en el menú, abre el ajuste de bomba (`Pump settings`). Las flechas eligen el modo de control y ✓ lo confirma. En RPM la rueda cambia las revoluciones; en LPM cambia los l/min (0 a 7, en pasos de 0,05) y las revoluciones se ajustan solas. El recuadro oscuro marcando el flujo en modo LPM, los pasos y el límite de 7 l/min están pendientes de confirmar.
19. El engranaje del menú, a la izquierda de thApp, abre los ajustes: System information, System lock (desactivado), Brightness/volume, Service, Language y Time/date. La casa vuelve a la pantalla principal y la cuadrícula al menú. Las pantallas de las demás opciones están pendientes de imágenes.
20. Brightness/volume: brillo de 1 a 10 (la pantalla se oscurece) y volumen de 1 a 3. ✓ guarda y ✗ descarta. El simulador no reproduce sonido. Los botones de la nota musical y de la luna están pendientes de imágenes.
21. El icono de la carpeta con flecha del menú, bajo el engranaje, abre `Recording`. Las flechas eligen el intervalo entre 3 s y 10 min. El botón superior de la carpeta avisa de que se borrarán los datos anteriores; con ✓ empieza la grabación, la barra superior muestra su icono y el botón pasa a un cuadrado, que la detiene. La exportación a USB aparece desactivada. El simulador no guarda datos. La lista de intervalos (3, 15, 30 y 45 s; 1, 2, 5 y 10 min), los 30 s de partida y que la grabación siga al cerrar la ventana están pendientes de confirmar.
22. El icono de las pantallas con campana del menú, bajo thApp, abre `Alarm history`: fecha, hora y nombre de las seis últimas alarmas, la más reciente arriba. Cada alarma se apunta cuando salta y se resalta la que muestra la barra superior. ✓ cierra. El historial se borra con Reiniciar. Las seis filas, el color rojo de `LPM below limit` y el formato de 24 h (como el reloj del simulador) no salen en las fotos.
23. Funcionamiento con batería: en el simulador se desconecta con el botón `Desconectar de la red`, bajo la consola. Se apaga el piloto de red, la barra muestra `Switched to battery supply`, el icono del menú se colorea, el botón inferior derecho se pone amarillo y la ventana de baterías marca 97 % y 9h : 36min. La parte inferior de esa ventana y del botón amarillo quedan fuera de la foto.
24. Para apagar se mantiene pulsado 3 s el botón de encendido. Se detienen la bomba y la grabación; los ajustes y el historial se conservan. Con el sistema bloqueado no apaga. Que apague con la bomba en marcha y que no apague bloqueado están pendientes de confirmar.
25. La pestaña de la ambulancia muestra en grande flujo, revoluciones, pVen y SvO₂.
26. La pestaña del tubo muestra flujo, revoluciones, Tven, Tart, Hb, Hct y SvO₂. Fuera de los casos clínicos, temperaturas, Hb, Hct y SvO₂ son los de la foto (solo Tart tiene valor, 23.1).
27. En la pestaña de los eslabones, con la alarma de burbuja activa el sensor arterial se pone amarillo con una ✗; sin ella muestra ✓.
28. La pestaña del reloj tiene tres cronómetros y una cuenta atrás, como describe el manual de uso de Getinge: un toque en el tiempo lo pone en marcha o lo para y mantenerlo 1 s lo pone a cero. El símbolo de la cuenta atrás abre su ajuste (h, min, s). Al agotarse salta «Countdown time elapsed» (prioridad baja): el símbolo se pone amarillo, la alarma queda en el historial y se quita confirmando el ajuste. La ventana de ajuste está dibujada a partir de la figura del manual, sin foto del equipo.

Las presiones y el flujo a 0, 850 y 3000 rpm salen de las capturas; los valores intermedios y por encima de 3000 rpm están interpolados.

Los 3 s del bootloader y los 6 s de la barra son provisionales.

Pendiente de imágenes: lo que muestra la pantalla al apagar, cómo queda marcada y confirmada cada terapia, el resto de opciones del menú, el resto de zonas táctiles, el botón 0 l/min, el resto de usos del botón S, y los pasos del reseteo de la alarma de burbujas posteriores a calibrar el flujo.

## Añadir una pantalla

1. Guarda la foto de la pantalla, enderezada a 744 × 558, en `assets/`.
2. Añade su estado en `ESTADOS`, dentro de `app.js`.

## Dentro del programa de casos

`simuladores/ecmo-cardiohelp-hls/` incrusta esta consola con `?caso`. En ese modo arranca en la pantalla principal y `caso.js` muestra las lecturas que envía el programa.
