# Estado del Proyecto: OpenNetSim Android

## Objetivo
Aplicación Android moderna (Kotlin + Jetpack Compose) que simula condiciones de red deficientes (3G, Edge, alta latencia, pérdida de paquetes) redirigiendo el tráfico local mediante un `VpnService` en bucle local sin requerir permisos de superusuario (root).

## Lista de Tareas

### Fase 1: Esqueleto del Proyecto y UI de Control
- [x] Inicializar proyecto Android con Gradle KTS y Jetpack Compose.
- [x] Diseñar pantalla principal con controles:
  - Selector de perfiles (3G lento, Wi-Fi inestable, Personalizado, etc.).
  - Sliders para Ancho de Banda (Upload / Download en kbps/Mbps).
  - Sliders para Latencia adicional (ms) y Jitter (ms).
  - Slider de Pérdida de paquetes (0% a 50%).
  - Interruptor principal (ON/OFF) con estado reactivo.

### Fase 2: Motor de Throttling (Core Engine)
- [x] Implementar algoritmo Token Bucket (`TokenBucketLimiter.kt`) para limitar tasa de bytes por segundo.
- [x] Implementar cola de retardo (`LatencyQueue.kt`) con marca de tiempo para simular retardo en el reenvío de paquetes.
- [x] Implementar generador de pérdida aleatoria (`PacketLossSimulator.kt`).
- [x] Escribir tests unitarios exhaustivos para el motor en JVM (sin emulador).

### Fase 3: Integración de `VpnService`
- [x] Configurar `ThrottleVpnService.kt` extendiendo de `VpnService`.
- [x] Configurar canal de notificación y llamada obligatoria a `startForeground()`.
- [x] Configurar el constructor `Builder` del TUN: asignar IP virtual local (ej. `10.0.0.2`), máscara de subred y rutas DNS.
- [x] Implementar bucle de procesamiento de paquetes conectando el descriptor de archivo TUN con el motor de throttling.

### Fase 4: Métricas en Tiempo Real y Cierre
- [x] Exponer telemetría en tiempo real hacia la UI mediante Kotlin Flows (Bytes leídos, Bytes throttled, paquetes descartados).
- [x] Validar compilación final del APK con el workflow de verificación.

### Fase 5: Resolución de Blackhole & Reenvío Userspace Real (L3/L4 Pure Kotlin)
- [x] Diseñar e implementar submódulo de paquetes IP/TCP/UDP (`com.opennetsim.core.packet`):
  - `ChecksumUtils.kt` (Internet Checksum RFC 1071 y pseudo-cabeceras IPv4).
  - `IpPacket.kt` (Parser y serializador IPv4).
  - `UdpPacket.kt` (Parser y serializador UDP con cálculo de checksum).
  - `TcpPacket.kt` (Parser y serializador TCP con flags SYN/ACK/FIN/RST/PSH y checksum).
  - Suite de tests unitarios completa (`PacketTest.kt`).
- [x] Implementar `VpnSocketProtector.kt` para abstraer la protección de sockets contra bucles de enrutamiento.
- [x] Implementar `UdpForwarder.kt` con Java NIO Selector y sockets protegidos para resolución DNS y tráfico UDP.
- [x] Implementar `TcpForwarder.kt` con Java NIO Selector, TCB (Transmission Control Block) no bloqueante y conexión a sockets físicos protegidos.
- [x] Refactorizar `ThrottleVpnService.kt`:
  - Desacoplar salida: los paquetes del TUN se envían a los forwarders físicos correspondientes.
  - Sincronizar inyección al TUN con bloqueo thread-safe.
  - Conectar el flujo de descarga externa hacia `ThrottlingEngine` antes de la entrega al TUN.
- [x] Validación completa de compilación y ejecución de tests unitarios (`testDebugUnitTest` y `assembleDebug`).

### Fase 6: Resolución Integral de Deuda Técnica & Optimización Arquitectural
- [x] Gestión de Memoria y Buffer Pooling (`com.opennetsim.core.buffer.ByteBufferPool`):
  - Búferes reciclables sin contención implementados con `ConcurrentLinkedQueue`.
  - Eliminación de GC churn y asignaciones de arrays en el hot-path del bucle TUN.
  - Suite de tests unitarios completa (`ByteBufferPoolTest.kt`).
- [x] Motor de Degradación Bidireccional Asimétrico (`BidirectionalThrottlingEngine`):
  - Desacoplamiento de pipeline de subida `uplinkEngine` (`upKbps`) y bajada `downlinkEngine` (`downKbps`).
  - Distribución simétrica de latencia y jitter (RTT / 2 en subida y RTT / 2 en bajada).
  - Telemetría y métricas acumuladas consolidadas.
  - Suite de tests unitarios completa (`BidirectionalThrottlingEngineTest.kt`).
- [x] Soporte Dual-Stack IPv6 (RFC 2460 / RFC 8200) e ICMP Ping (RFC 792 / RFC 4443):
  - `Ipv6Packet.kt` (parser y serializador de cabeceras fijas de 40 bytes).
  - `ChecksumUtils.kt` con cálculo de pseudo-cabecera IPv6 para TCP, UDP e ICMPv6.
  - `IcmpPacket.kt` e `IcmpResponder.kt` respondiendo a pings con latencia y packet loss sin requerir root.
  - Interfaz TUN configurada con subred `fd00::2/64`, rutas `::/0` y DNS IPv6.
  - Tests unitarios completos (`Ipv6PacketTest.kt` e `IcmpPacketTest.kt`).
- [x] Terminación TCP Robusta en Espacio de Usuario (`TcpForwarder.kt`):
  - Handshake sincronizado con el socket exterior (`finishConnect()`), evitando falsos SYN-ACK.
  - Control de flujo por ventana deslizante dinámica (anuncio adaptativo y Zero-Window).
  - Filtrado y deduplicación de retransmisiones del cliente.
  - Soporte transparente para conexiones salientes tanto IPv4 como IPv6.
- [x] Validación completa de compilación y ejecución de tests unitarios (`testDebugUnitTest` y `assembleDebug`).

### Fase 7: Conectividad y Caudal del Túnel (cambio OpenSpec `fix-tunnel-connectivity-throughput`)
- [x] Estabilidad: bucles del servicio resilientes a errores por paquete, token bucket con déficit (un paquete mayor que la ráfaga ya no bloquea la bajada) y RST en toda sesión TCP descartada o desconocida.
- [x] Núcleo TCP puro en `core/tcp/` (`TcpConnection`, RTO RFC 6298 con Karn, reensamblado, FIN ordenado, retransmisión de SYN-ACK/FIN, ventana según BDP, sonda de ventana cero) y `TcpForwarder` reducido a capa de I/O.
- [x] Opciones MSS y window scale en el SYN-ACK; sin `SO_RCVBUF` fijo; selector sin giro en vacío.
- [x] Planificador de dos carriles (interactivo / masivo) con orden por flujo y cota de cola por tiempo `max(2 × MTU, tasa × (500 ms + latencia + jitter))`; el lector del TUN nunca espera.
- [x] UDP: alta de sesiones sin bloqueo (modelo actor), datagramas de hasta 64 KB entregados enteros e ICMP de destino inalcanzable.
- [x] Ciclo de vida: `TunnelState` real hacia la UI, IPv6 solo si la red física lo tiene (`NetworkCallback`), `setMetered(false)`, debounce de sliders, telemetría por dirección sin retransmisiones y diagnóstico en Logcat (`OpenNetSim`).
- [x] 126 tests JVM en verde (1 omitido en Windows: ICMP por loopback) y `assembleDebug` correcto.
- [x] Verificación en dispositivo (tareas 9.2, 11.2 y 12.3): `app-debug.apk` validado por el usuario el 16/11/2026, sin problemas detectados.
- [x] Lint en verde (ver Fase 8). Cambio archivado en `openspec/changes/archive/2026-11-16-fix-tunnel-connectivity-throughput`.

### Fase 8: Correcciones de la auditoría (rama `fix/audit-corrections`)
- [x] Higiene de OpenSpec: conflicto `uplink-throttling` ↔ `traffic-shaping` resuelto (delta REMOVED), 5 cambios archivados y specs principales en `openspec/specs/`; contexto y reglas en `openspec/config.yaml`.
- [x] `use-monotonic-clock`: `MonotonicClock` único para motor, token bucket, forwarders, telemetría y diagnóstico.
- [x] `fix-tunnel-config-sync`: el servicio es la fuente de verdad de la configuración; persistencia (`ConfigStore`), restauración tras reinicio y VPN siempre activa, `onRevoke()` con motivo explícito; la UI muestra la pérdida de ida y vuelta.
- [x] `align-session-timeouts-and-limits`: UDP 300 s (DNS 10 s), TCP establecida 2 h 4 min, límite de 1024 sesiones TCP/UDP.
- [x] `decouple-tunnel-service`: `TunnelController` entre UI y servicio; `TunnelPipeline` sin Android y probado en JVM; servicio de 748 a 361 líneas.
- [x] `add-quality-gate`: un solo formateador (detekt-formatting), baseline de detekt, sin BOM, `.editorconfig`, `kotlinx-coroutines-test` y GitHub Actions.
- [x] 152 tests JVM en verde (1 omitido en Windows), `detekt` y `lintDebug` sin errores.
- [x] Verificación en dispositivo con `app-debug.apk` (usuario, 17/11/2026: todo funciona) y CI de GitHub Actions en verde; los cinco cambios archivados en `openspec/changes/archive/2026-11-17-*`.

### Fase 9: Fidelidad de la simulación (rama `feat/network-fidelity`)
Decisiones del usuario (17/11/2026), tomadas comparando con `tc netem`, Network Link Conditioner y Clumsy.
- [x] `forward-real-icmp`: el ping va a la red real con sockets de ping sin privilegios (RTT real + degradación; un host que no responde no responde). Se elimina `IcmpResponder`.
- [x] `smooth-jitter-and-reordering`: jitter continuo que nunca reordena ni sesga la latencia bajo carga (hallazgo 8) y control aparte de reordenación (0–25 %).
- [x] `directional-and-burst-loss`: pérdida de subida y de bajada por separado y en ráfagas (modelo de Gilbert, ráfaga media 1–10); migración de configuraciones guardadas.
- [x] 175 tests JVM en verde (1 omitido en Windows), `detekt`, `lintDebug` y `assembleDebug` sin errores.
- [x] Verificación en dispositivo con `app-debug.apk` (usuario, 17/11/2026: todo funciona) y CI en verde; los tres cambios archivados en `openspec/changes/archive/2026-11-17-*`.

### Fase 10: Módulo `:core` y version catalog (cambio OpenSpec `extract-core-module`, rama `refactor/core-module`)
- [x] `core/` y `model/` en el módulo Gradle `:core`, Kotlin/JVM puro: un `import android.*` ya no compila.
- [x] Version catalog `gradle/libs.versions.toml` (mismas versiones); detekt configurado en el script raíz con una baseline por módulo (127 entradas, antes 142, ninguna nueva).
- [x] 175 tests (115 en `:core`, 60 en `:app`, 1 omitido en Windows), `detekt`, `lintDebug` y `assembleDebug` en verde.
- [x] CI de GitHub Actions en verde con los dos módulos (PR #6); cambio archivado.
- [x] La CI destapó una carrera en `UdpForwarder.close()` y `TcpForwarder.close()` (cerraban el selector desde otro hilo: NullPointerException del JDK en `AbstractSelector.deregister`). Ahora, como en `IcmpForwarder`, se libera todo en el hilo del bucle; test de estrés añadido. Verificado en dispositivo.

### Fase 11: Actualización de AGP, Kotlin y detekt (cambio OpenSpec `upgrade-toolchain`, PR #7)
- [x] AGP 8.7.3 → 9.3.3, Kotlin 2.0.21 → 2.4.21 (Kotlin integrado de AGP 9, sin `kotlin-android`), detekt 1.23.7 → 1.23.8; Gradle 9.7.1 se mantiene. Combinación dentro de las matrices oficiales.
- [x] 176 tests (1 omitido en Windows), `detekt`, `lintDebug` y `assembleDebug` en verde.
- [x] CI de GitHub Actions en verde y verificación en dispositivo; cambio archivado.

### Fase 12: Preparar la release (cambio OpenSpec `release-prep`, PR #10)
- [x] R8 y reducción de recursos en release (APK de 16,6 MB a ~1 MB); `ThrottlePreset` conservado porque se guarda por su nombre. La CI compila la release.
- [x] Firma desde propiedades de Gradle `openNetSimRelease*` fuera del repositorio; sin ellas, release sin firmar.
- [x] Icono propio en la notificación y texto de la tarjeta informativa corregido.
- [x] Keystore de release creado por el usuario fuera del repositorio; `app-release.apk` firmado (RSA 4096, esquema v2).
- [x] Release firmada verificada en dispositivo (túnel, cambios en caliente, configuración conservada, icono).
- [x] CI en verde (incluye la compilación de release con R8, PR #10); cambio archivado.

### Fase 13: Rendimiento y deuda (paso 5 de la hoja de ruta, PR #11–#14)
- [x] `clamp-outer-receive-window` (PR #11): cola sin leer de los sockets TCP exteriores acotada; archivado.
- [x] `add-kover-coverage` (PR #12): Kover 0.9.11, informe conjunto de `:app` y `:core` sin el código que solo corre con Android o Compose. Medido: 87,6 % de líneas (66,3 % de ramas); `:core`, 86,7 %. Mínimo del 85 % de líneas en la CI.
- [x] `add-packet-microbenchmark` (PR #13): módulo `:benchmark` (kotlinx-benchmark/JMH) del camino de cada paquete. Medido en la JVM con un segmento de 1460 B: subida ~0,65 µs, bajada ~1,35 µs (~1 % de un núcleo a 100 Mbps) y ~2,2 veces el tamaño del paquete en memoria reservada por las copias. Conclusión: no hace falta optimizar a las velocidades simuladas, pero el usuario pidió aplicar las mejoras.
- [x] `optimize-packet-path` (PR #13): payload IP como vista sin copia, serialización IP + transporte en un único array (`toIpBytes`) y checksum con `ByteBuffer.getLong`. Medido antes/después (JVM, segmento de 1460 B): subida 434 → 224 ns, bajada 861 → 224 ns, checksum 362 → 40 ns, memoria por paquete −50 %. Bytes idénticos a los de antes (`PacketCodecEquivalenceTest`). CI en verde (PR #13) y verificado en dispositivo por el usuario.
- [x] `reduce-detekt-baselines` (PR #14): baseline de `:core` eliminada (106 entradas al empezar la puerta de calidad, 0 ahora) y la de `:app` de 32 a 18, todas de `Color.kt` y `ThrottleDashboardScreen.kt` (paso 6). Parsers con constantes con nombre y validación en helpers sin empaquetado. Memoria por paquete igual; +2 ns en el parseo TCP.
- [x] CI en verde en los cuatro PR, verificación en dispositivo de los que cambian los forwarders (usuario, 17/11/2026) y los cinco cambios del paso 5 archivados en `openspec/changes/archive/2026-11-17-*`.

### Fase 14: Nueva interfaz Material 3 (paso 6, cambio OpenSpec `redesign-material3-ui`, rama `feat/new-ui`)
Prototipo del usuario en Claude Design: «OpenNetSim · Prototipo Android M3» (https://claude.ai/artifact/NocdzNk2d7m6jUSdgNYeVT, 18/11/2026), cinco pantallas.
- [x] Paleta oficial del prototipo (Material 3, semilla `#3F5F90`) en claro y oscuro según el sistema; fuente del sistema.
- [x] Pantalla de carga con `core-splashscreen` 1.0.1: logo animado en API 31+ (~1 s) y estático en API 26–30.
- [x] Bienvenida del primer arranque con el permiso VPN (diálogo del sistema, sin arrancar el túnel) y navegación inferior Simular / Parámetros / Telemetría.
- [x] Perfiles guardados por el usuario (guardar, eliminar, «Deshacer»; SharedPreferences `saved_profiles`). El perfil elegido se reconoce por los valores; eliminar el elegido nunca cambia la red.
- [x] Campos de valor exacto en lugar de sliders: kbps/Mbps (unidad recordada), coma o punto decimal, rangos con mensaje, el texto no válido nunca llega al túnel; perfil base con «Restablecer» y «Deshacer».
- [x] Telemetría: gráfica de 60 s frente al límite, contadores y estado del túnel. `TunnelState.Running.startedAtMs` (lo fija el servicio) para que el tiempo activo sobreviva a recrear la actividad.
- [x] Lógica de la interfaz en clases JVM probadas (239 tests, 1 omitido en Windows); cobertura 90,2 % (antes 87,6 %). Baseline de detekt de `:app` eliminada: ningún módulo tiene baseline.
- [x] Puerta de calidad completa en verde con el código final (18/11/2026): compilación, detekt, `lintDebug`, tests, Kover, benchmark y `assembleRelease` (R8, 1,36 MB).
- [x] Animación de la pantalla de carga vista en el emulador con API 37. Al verla apareció un fallo: en Android 12+, `core-splashscreen` aplica al salir las barras del sistema del tema y deshacía `enableEdgeToEdge()` (iconos de la barra de estado blancos sobre fondo claro). Corregido en `MainActivity`; comprobado en claro, en oscuro y con las animaciones desactivadas.
- [x] Carrera en el test `IcmpForwarderTest.idleSessionIsClosedAfterTimeout` (anterior a este cambio; falló una vez en la puerta de calidad): esperaba el cierre de la sesión inactiva pero no la apertura de la nueva. Solo cambia el test; 8 de 8 repeticiones en verde.
- [x] Revisado en el emulador `Small_Phone` (Android 10, 360×640 dp): bienvenida, las tres secciones, hoja de perfiles, guardar/deshacer, valores no válidos, túnel activo con tráfico, modo oscuro y Atrás. Ajustes tras la revisión: degradados de los chips, selector de unidad que baja de línea en pantallas estrechas y sin icono de error dentro de los campos.
- [x] Verificación del usuario en su teléfono Android (18/11/2026): la interfaz y la app funcionan bien.
- [x] Ajustes pedidos tras esa prueba: un campo vacío de Parámetros equivale a 0 (donde 0 está fuera de rango, error de rango y se mantiene el último valor válido) y firma «Hecho con ♥ por Jose Ponce» en «Acerca de». 242 tests y puerta de calidad completa en verde; revisado en el emulador.
- [x] Código abierto y donaciones en «Acerca de» (decisión del usuario, 18/11/2026: distribución en GitHub y Google Play, donaciones con Ko-fi): apartado «Código abierto» con «Ver el código en GitHub» y apartado «Apoya el proyecto» con «Apoyar en Ko-fi», que no aparece si la app la instaló Google Play (su política de pagos no permite enlazar a otro medio de pago). 245 tests y puerta de calidad en verde; revisado en el emulador.
- [x] Ko-fi del autor (`https://ko-fi.com/joseponce`) en la app, en `.github/FUNDING.yml` (botón «Sponsor» del repositorio) y en el README.
- [x] Prueba del usuario en su teléfono (18/11/2026: el enlace a Ko-fi funciona), CI en verde (PR #16) y cambio archivado en `openspec/changes/archive/2026-11-18-redesign-material3-ui`; specs nuevas `app-navigation`, `connection-profiles`, `live-telemetry` y `parameter-editing`.

---

### Fase 15: Inglés (versión 1.0.1, cambio OpenSpec `add-english-localization`, rama `feat/english-localization`)
Petición del usuario (18/11/2026): añadir el inglés para la 1.0.1.
- [x] Inglés por defecto (`values/`) y español para `es-*` (`values-es/`); idioma por app en Android 13+ (`locales_config.xml`), `localeFilters` (`en`, `es`) y AAB sin división por idioma (para que Play entregue los dos).
- [x] Textos como recursos: la lógica JVM devuelve `UiText` (recurso + argumentos), que la interfaz resuelve al pintar, así que un aviso visible cambia de idioma con la app. `ThrottlePreset` (`:core`) sin textos; nombres traducidos en `PresetTexts`.
- [x] Nombres de perfil guardado: no pueden coincidir con un predefinido en ningún idioma («3g lento», «slow 3g»).
- [x] Servicio: notificación, canal y motivos de fallo traducidos, actualizados en `onConfigurationChanged`; los errores internos del pipeline se muestran con un motivo genérico traducido (el detalle sigue en Logcat).
- [x] Tests con un renderizador de los `strings.xml` (`TestStrings`) que comprueba los textos reales en español y en inglés. 250 tests (1 omitido en Windows), cobertura 90,4 %, puerta de calidad en verde. Release de 1,28 MB (antes 1,37 MB: ya no lleva traducciones de librerías a otros idiomas).
- [x] `versionCode` 2, `versionName` 1.0.1; README actualizado.
- [x] Revisado en el emulador con API 37 (360 × 640 dp) en inglés y en español, incluido el cambio de idioma con la simulación activa (notificación y canal traducidos, túnel intacto), `es-MX`, `fr-FR` y el selector de idioma de la app en los ajustes del sistema.
- [x] Verificación del usuario en su teléfono (18/11/2026) y cambio archivado en `openspec/changes/archive/2026-11-18-add-english-localization`; spec nueva `app-localization`.
- [x] Release `v1.0.1` en GitHub (18/11/2026, «OpenNetSim 1.0.1», etiqueta `v1.0.1` sobre `f92c485`).

### Fase 16: Librerías al día y `targetSdk` 36 (cambio OpenSpec `upgrade-androidx-libraries`, rama `chore/upgrade-libraries`)
Petición del usuario (19/11/2026): actualizar Compose, AndroidX y corrutinas, y el `targetSdk` mínimo de Google Play (36 para apps nuevas y actualizaciones desde el 31/08/2026).
- [x] Compose BOM 2024.10.01 → 2026.11.01 (`ui` 1.13.0, `material3` 1.5.0), `core-ktx` 1.19.1, `lifecycle` 2.11.1, `activity-compose` 1.13.0, `core-splashscreen` 1.2.0 y corrutinas 1.11.0.
- [x] `compileSdk` 35 → 37.1 (`foundation` y `animation` 1.13.0 piden la versión menor 1; DSL `release(37) { minorApiLevel = 1 }`, plataforma instalada por AGP) y `targetSdk` 35 → 36.
- [x] API obsoletas migradas: `rememberBottomSheetState` en la hoja de perfiles y `LocalResources` en `UiText.asString()` (aviso de lint nuevo de Compose 1.13).
- [x] Aspecto de la 1.0.1 conservado (decisión del usuario): `AppOutlinedButton` y colores fijos en la barra inferior, que Material 3 1.5 cambiaba por defecto. Diferencias aceptadas: indicador de la barra algo más estrecho y la hoja de perfiles unos 35 px más arriba.
- [x] Revisado en el emulador con API 37 contra capturas de la 1.0.1 (claro y oscuro): bienvenida, Simular, Parámetros, Telemetría, perfiles, «Acerca de», edge-to-edge, «atrás» predictivo, cambio de idioma en caliente, túnel (ping +200 ms, cambio a «2G / EDGE» en caliente, notificación `specialUse`, configuración restaurada tras forzar el cierre).
- [x] Puerta de calidad completa en verde: 250 tests (1 omitido en Windows), cobertura 90,4 %, detekt, `lintDebug` sin avisos nuevos, benchmark y `assembleRelease` (1,51 MB; antes 1,28 MB).
- [x] CI de GitHub Actions en verde (PR #23). Un primer intento falló en `ThrottlingEngineTest.testJitterUnderLoadKeepsOrderAndIsNotBiasedUpwards` (`:core`, que este cambio no toca): el jitter usa `Random` sin semilla y la media de 5 s a veces se sale de 200 ± 10 ms. Pasó al relanzarlo (15 de 15 en local). Corregido con el commit `681cc02` (integrado en `develop` tras el PR #23): el test usa una `LatencyQueue` con jitter de semilla fija (solo cambia el test).
- [x] Verificación del usuario en su teléfono con la release firmada (19/11/2026: funciona correctamente).
- [x] Cambio archivado en `openspec/changes/archive/2026-11-19-upgrade-androidx-libraries`.
- [x] Integración final en `develop` (PR #23 y PR #25 con `681cc02`) y subida de versión para la release `1.0.2` (`versionCode` 3, `versionName` `1.0.2`).
- [x] Release `v1.0.2` en GitHub (25/11/2026, «OpenNetSim 1.0.2», etiqueta `v1.0.2` sobre `c1acc17`, `OpenNetSim-1.0.2.apk` con SHA-256 `be6d76a7…2323ce1`).

### Fase 17: Licencias de código abierto y preparación para F-Droid (cambio OpenSpec `add-open-source-licenses`, rama `feat/open-source-licenses`)
Decisión del usuario (26/11/2026): descartar Google Play (requisito de cuenta de Organización con D-U-N-S para apps con `VpnService`), centrar la distribución en **GitHub Releases y F-Droid**, añadir la pantalla de licencias con una tarea Gradle propia y dejar `targetSdk` 37 para junio de 2027.
- [x] Limpieza de Google Play: retirado `bundle` y añadido `dependenciesInfo { includeInApk = false; includeInBundle = false }` en `app/build.gradle.kts`; eliminada la distinción por instalador en `SupportLinks.kt` y `AboutDialog.kt` para mostrar siempre «Apoya el proyecto» en Ko-fi; delta spec en `app-navigation`.
- [x] Tarea Gradle propia en `buildSrc` (`GenerateOpenSourceLicensesTask`) y `app/build.gradle.kts`: lee de forma determinista y sin red los `.pom` resueltos de `releaseRuntimeClasspath`, valida licencias FOSS permitidas (72 artefactos en Apache 2.0) y genera `assets/licenses/libraries.tsv` y `assets/licenses/apache-2.0.txt` (compatible con `--offline` y `--configuration-cache`).
- [x] Lector JVM en `OpenSourceLicenses.kt` con agrupación por grupo Maven/licencia y tests en `OpenSourceLicensesTest.kt`.
- [x] Interfaz Material 3 (`OpenSourceLicensesDialog.kt`) accesible desde `AboutDialog.kt` con lectura offline del texto completo de Apache 2.0, traducida a inglés y español (`values/` y `values-es/`).
- [x] Contraste del aviso `Snackbar` en modo oscuro (`AppSnackbarHost` en `MainScaffold.kt` + `android:forceDarkAllowed="false"` en `values/themes.xml` y `values-night/themes.xml`): evita texto blanco sobre fondo claro en dispositivos con ajuste automático de tema oscuro.
- [x] Puerta de calidad completa en verde: 251 tests (127 en `:core`, 124 en `:app`, 1 omitido en Windows), cobertura 90,6 %, `detekt`, `lintDebug`, `:benchmark:smokeBenchmark` y `:app:assembleRelease` firmado (1,52 MB, `DependencyInfo` ausente).
- [x] Verificación final del usuario en su teléfono tras el arreglo del `Snackbar` en modo oscuro (27/11/2026: «Acerca de», «Licencias de código abierto», lectura offline y `Snackbar` en modo oscuro funcionan correctamente).
- [x] Cambio archivado en `openspec/changes/archive/2026-11-27-add-open-source-licenses` y spec `app-navigation` sincronizada.
- [x] Integración en `develop` (PR #28 y PR #29) y subida de versión para la release `1.0.3` (`versionCode` 4, `versionName` `1.0.3`).
- [x] Release `v1.0.3` en GitHub (27/11/2026, «OpenNetSim 1.0.3», etiqueta `v1.0.3` sobre `fb2a5a4`, `OpenNetSim-1.0.3.apk` con SHA-256 `d5016ec6…29b45da`).

### Fase 18: Metadatos de F-Droid (cambio OpenSpec `add-fdroid-metadata`, rama `chore/fdroid-metadata`)
- [x] Estructura Fastlane en `fastlane/metadata/android/` para `en-US` y `es-ES` (`title.txt`, `short_description.txt` ≤ 80 caracteres, `full_description.txt` ≤ 4000 caracteres y `changelogs/1.txt`–`4.txt` ≤ 500 caracteres en UTF-8 sin BOM).
- [x] Gráficos de tienda en `en-US/images/` (`icon.png` 512×512 vectorial y `featureGraphic.png` 1024×500 sin texto dependiente de idioma) y 5 capturas verticales localizadas (`720×1600` PNG) en `en-US/images/phoneScreenshots/` (capturadas en el emulador `Medium_Phone_API_37.0`) y `es-ES/images/phoneScreenshots/` (`1.png`–`5.png`).
- [x] Validación automática en `app/src/test/java/com/opennetsim/metadata/FdroidMetadataTest.kt` (límites de F-Droid, UTF-8 sin BOM, paridad `en-US`/`es-ES`, dimensiones PNG y presencia de `changelogs/<versionCode>.txt` según `app/build.gradle.kts`).
- [x] Puerta de calidad completa en verde: 256 tests (127 en `:core`, 129 en `:app`, 1 omitido en Windows), cobertura 90,56 %, `detekt`, `lintDebug`, `:benchmark:smokeBenchmark` y `:app:assembleRelease`.
- [x] Cambio archivado en `openspec/changes/archive/2026-12-10-add-fdroid-metadata` y spec `fdroid-metadata` sincronizada.
- [x] Integración en `develop` (PR #32 y PR #33) y subida de versión para la release `1.0.4` (`versionCode` 5, `versionName` `1.0.4`, `changelogs/5.txt` en `en-US` y `es-ES`).
- [x] Release `v1.0.4` en GitHub (10/12/2026, «OpenNetSim 1.0.4», etiqueta `v1.0.4` sobre `d19c573`, `OpenNetSim-1.0.4.apk` con SHA-256 `41a6a59c…6de082`).
- [x] Merge Request enviado a `fdroid/fdroiddata` ([!61608](https://gitlab.com/fdroid/fdroiddata/-/merge_requests/61608), rama `com.opennetsim` en `jose-ponce/fdroiddata`, `metadata/com.opennetsim.yml` con Reproducible Builds activados). Rechazado el 10/12/2026 por *Inclusion Policy → Quality Control, punto 6* (exige al menos 6 meses de desarrollo público activo salvo base de usuarios demostrable u otras apps del autor en F-Droid; el repositorio se creó el 19/10/2026).

## Hoja de Ruta
1. ~~Fidelidad de la simulación~~ (Fase 9).
2. ~~Módulo `:core` y version catalog~~ (Fase 10).
3. ~~Actualizar AGP, Kotlin y Gradle~~ (Fase 11). Queda un aviso de Gradle 10 que viene del plugin de detekt 1.23.8: se resuelve con detekt 2.0 cuando sea estable. Compose BOM, AndroidX y corrutinas al día en la Fase 16, con `targetSdk` 36.
4. ~~Preparar la release~~ (Fase 12).
5. ~~Rendimiento y deuda~~ (Fase 13): microbenchmark y optimización del camino de cada paquete, baselines de detekt y cobertura con Kover.
   - Test de velocidad de Google cancelado y repetido enseguida (observado por el usuario el 17/11/2026 con la release): mide menos de lo configurado; si se deja terminar, el siguiente es normal. Causa medida: los sockets TCP exteriores acumulaban varios MB sin leer en el kernel (hasta 6,9 MB por conexión), que se seguían entregando por el límite. Resuelto en el cambio `clamp-outer-receive-window` (PR #11, archivado): `SO_RCVBUF` y `TCP_WINDOW_CLAMP` proporcionales a la red simulada, ajustables en caliente. Verificado por el usuario con el test oficial de M-Lab recargado 5–6 veces a mitad de prueba, sin pérdida; el de Google no se pudo repetir (IP bloqueada temporalmente).
6. ~~Nueva interfaz~~ (Fase 14, PR #16).
7. ~~Primera versión oficial~~ (18/11/2026): PR #17 en `main`, etiqueta `v1.0.0` y [release de GitHub](https://github.com/jose-ponce-1/OpenNetSim/releases/tag/v1.0.0) con `OpenNetSim-1.0.0.apk` firmado (esquema v2, RSA 4096; SHA-256 del APK `25ed88b2…a17a85`). Aviso «tal cual, sin garantías» en «Acerca de», README y notas de la release. README visual (logo animado en SVG, capturas en claro y oscuro, perfiles, cómo funciona) en la rama `docs/visual-readme`.
8. Mejoras y publicación (actualizado el 17/12/2026 — hoja de ruta pública en `ROADMAP.md`):
   - ~~Pantalla «Licencias de código abierto»~~ (Fase 17).
   - ~~Publicación en Google Play~~: descartada el 26/11/2026 por el requisito de cuenta de Organización con D-U-N-S para `VpnService`; la distribución se centra en **GitHub Releases** (con soporte recomendado vía **Obtainium**) y **F-Droid**.
   - ~~Metadatos Fastlane para F-Droid (`fastlane/metadata/android/` en `en-US` y `es-ES`) y primer envío a `fdroiddata`~~ (Fase 18, PR #32/#33/#34, release `v1.0.4`).
   - **Obtainium:** mención y enlace añadidos en `README.md` y en el sitio web (`docs/`) para instalar y actualizar OpenNetSim automáticamente desde GitHub Releases.
   - **IzzyOnDroid (opcional):** descartado por ahora (decisión del usuario, 16/12/2026); queda como alternativa opcional dentro del ecosistema F-Droid.
9. Planificación de actividad periódica (diciembre 2026 – junio 2027, aprobada el 17/12/2026; ritmo base: **1 entrega al mes**, incorporando ítems de la bolsa de reserva si sobra tiempo):
   - **Hito 1 — Dic. 2026 / Ene. 2027 (`v1.0.5` — Pulido UX y accesos rápidos):**
     - Limitar la animación *nudge* y el aviso «Desliza para ver n perfiles más» de `ProfileChips.kt` mediante `UiPreferences`.
     - **Quick Settings Tile** (`TileService`) para encender/apagar la simulación desde el panel de ajustes rápidos con el nombre del perfil activo.
     - Botón «Reiniciar contadores» en `TelemetryScreen.kt` sin detener el túnel.
   - **Hito 2 — Ene. / Feb. 2027 (`v1.1.0` — Filtrado por aplicaciones / *Split Tunneling*):**
     - Ámbito de aplicaciones en `ThrottleVpnService`: todas las apps, solo seleccionadas (`addAllowedApplication`) o excluir seleccionadas (`addDisallowedApplication`), usando `<queries>` de intents lanzadores sin `QUERY_ALL_PACKAGES`.
     - Selector buscable en Material 3 y resumen del filtro activo en la UI y en la notificación.
   - **Hito 3 — Feb. / Mar. 2027 (`v1.2.0` — Corte total, fidelidad extra y perfiles compartibles):**
     - Modo **Sin conexión / Blackhole** (pérdida 100 % / perfil predefinido *Offline*) para probar estados sin conectividad con interfaz activa.
     - Fidelidad adicional en `:core`: duplicación de paquetes (`duplicatePercent`, tipo `tc netem duplicate`) y/o latencia asimétrica (subida vs. bajada).
     - Exportar e importar perfiles guardados en JSON mediante Storage Access Framework (sin permisos de almacenamiento).
   - **Hito 4 — Mar. / Abr. 2027 (`v1.3.0` — DNS configurable, telemetría CSV, mantenimiento y comunidad):**
     - **DNS configurable** en `ThrottleVpnService` (presets privados/abiertos o IP personalizada en lugar de `8.8.8.8`/`1.1.1.1` fijos).
     - **Exportación de telemetría** (CSV / resumen de sesión) desde `TelemetryScreen.kt`.
     - Mantenimiento trimestral de dependencias (Compose BOM, AndroidX, corrutinas) y evaluación de **detekt 2.0** si es estable.
     - Soporte comunitario: `CONTRIBUTING.md`, plantillas de issues (`.github/ISSUE_TEMPLATE/`) y actualización de web/capturas.
   - **Hito 5 — A partir del 20/04/2027 (`v1.3.1` / `v1.4.0` — Reenvío a F-Droid):**
     - Cumplidos los 6 meses de desarrollo público activo (`19/10/2026` → `20/04/2027`, *Quality Control, punto 6*). Auditoría Fastlane/reproducibilidad y nuevo envío/reapertura del MR en `fdroid/fdroiddata`.
   - **Hito 6 — May. / Jun. 2027 (`v1.5.0` — `targetSdk` 37 / Android 17):**
     - Subida a `targetSdk` 37, adaptación a cambios de comportamiento de Android 17 y verificación completa en emulador y dispositivo.
   - **Bolsa de reserva (opcional si sobra tiempo en algún ciclo):**
     - Control por Intents/ADB para QA automatizado (bajo ajuste explícito desactivado por defecto).
     - Temporizador de parada automática del túnel.
     - Widget de pantalla de inicio.
     - Más idiomas / estructura para traducciones comunitarias.
     - Nuevos perfiles predefinidos (p. ej. 4G congestionado o Satélite LEO).

---

## Punto de Retorno (Checkpoint)
- **Últimos archivos modificados:** `project-state.md`, `ROADMAP.md` y `README.md` (hoja de ruta de actividad periódica dic. 2026 – jun. 2027 con Hitos 1–6 aprobados y bolsa de reserva opcional).
- **Estado General:** Fases 1–18 y web bilingüe de GitHub Pages (`docs/`) en `develop` y `main`; versiones 1.0.0–1.0.4 publicadas en GitHub (etiquetas `v1.0.0`–`v1.0.4`). El MR `!61608` en `fdroid/fdroiddata` fue rechazado el 10/12/2026 por *Quality Control, punto 6* (antigüedad pública < 6 meses); hoja de ruta mensual activa hasta el reenvío a F-Droid (≥ 20/04/2027) y `targetSdk` 37 (junio 2027).
- **Artefacto de Distribución:** releases 1.0.0–1.0.4 en GitHub (`OpenNetSim-1.0.4.apk`, SHA-256 `41a6a59cf3ee0fffee47d81928e825b9bf496e2da3359c3c23eccfba416de082`), instalable también con actualizaciones automáticas mediante Obtainium; localmente, `app/build/outputs/apk/release/app-release.apk` (firmado con el keystore del usuario) y `app/build/outputs/apk/debug/app-debug.apk`.
- **Siguiente acción inmediata:** iniciar el **Hito 1 (`v1.0.5`)** mediante OpenSpec: persistir el estado del *nudge*/aviso de `ProfileChips.kt` en `UiPreferences`, implementar el Quick Settings Tile (`TileService`) y añadir el botón de reinicio de contadores en `TelemetryScreen.kt`. Para cada release: añadir `changelogs/<versionCode>.txt` en `en-US` y `es-ES`, subir `versionCode`/`versionName`, llevar `develop` a `main`, etiqueta `vX.Y.Z` y release con el mismo keystore.
