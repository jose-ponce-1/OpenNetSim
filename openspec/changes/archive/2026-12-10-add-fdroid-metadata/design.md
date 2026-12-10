# Design

## Context
Ver `proposal.md` para la motivación y el alcance. Estado actual del repositorio en `develop`:
- `app/build.gradle.kts` declara `versionCode = 4`, `versionName = "1.0.3"`, `dependenciesInfo { includeInApk = false; includeInBundle = false }`, `localeFilters += listOf("en", "es")` y firma de release solo cuando existen las propiedades `openNetSimRelease*` fuera del repo (en F-Droid compila sin firmar para que F-Droid firme con su clave).
- Las versiones ya etiquetadas y publicadas en GitHub son `v1.0.0` (`versionCode` 1), `v1.0.1` (`versionCode` 2), `v1.0.2` (`versionCode` 3) y `v1.0.3` (`versionCode` 4).
- En `docs/images/screenshots/` existen 7 capturas PNG de `720×1600` píxeles tomadas en español (`welcome.png`, `simulate.png`, `parameters.png`, `telemetry.png`, `simulate-dark.png`, `telemetry-dark.png` y `about.png`; esta última es anterior a la Fase 17). No existen aún capturas en inglés.
- El icono oficial está definido vectorialmente en `app/src/main/res/drawable/ic_launcher_foreground.xml` (marco `#0067C6`, onda `#00C4FF`, nodos `#67E8F9`) y `ic_launcher_background.xml` (`#FFFFFF`), y la paleta oficial Material 3 usa primario `#3F5F90` / oscuro `#A8C8FF`.
- Los tests unitarios de `:app` (`./gradlew :app:testDebugUnitTest`) se ejecutan en JVM pura con JDK 17 y directorio de trabajo `app/` (como ya hace `TestStrings.kt` al leer `src/main/res`), y la CI de GitHub Actions los ejecuta en cada push y PR.

## Goals / Non-Goals

**Goals:**
- Crear una estructura `fastlane/metadata/android/` lista para ser consumida directamente por F-Droid (`fdroidserver` / `fdroiddata`) en inglés (`en-US`) y español (`es-ES`).
- Garantizar capturas fieles en ambos idiomas y gráficos nítidos (`icon.png` 512×512 y `featureGraphic.png` 1024×500) coherentes con la identidad oficial de OpenNetSim.
- Validar automáticamente las restricciones de F-Droid en la suite de tests JVM existente sin añadir plugins ni dependencias externas.

**Non-Goals:**
- Instalar `fdroidserver` en el flujo de CI ni añadir plugins de Fastlane a Gradle.
- Versionar en este repositorio el fichero externo `com.opennetsim.yml` de `fdroiddata` (solo se dejan anotados abajo los datos de referencia para el futuro MR).
- Modificar código de producción, recursos de la app o configuración de Gradle/R8.

## Decisions

### D1. Estructura `fastlane/metadata/android/` y herencia gráfica desde `en-US`
Se utiliza la ruta estándar `fastlane/metadata/android/<locale>/` con `en-US` (idioma por defecto y respaldo en F-Droid) y `es-ES`:
```text
fastlane/metadata/android/
├── en-US/
│   ├── title.txt
│   ├── short_description.txt
│   ├── full_description.txt
│   ├── changelogs/
│   │   ├── 1.txt
│   │   ├── 2.txt
│   │   ├── 3.txt
│   │   └── 4.txt
│   └── images/
│       ├── icon.png                 # 512×512 PNG
│       ├── featureGraphic.png       # 1024×500 PNG
│       └── phoneScreenshots/
│           ├── 1.png                # Simulate (light, active tunnel)
│           ├── 2.png                # Parameters (light)
│           ├── 3.png                # Telemetry (light, live chart)
│           ├── 4.png                # Simulate (dark)
│           └── 5.png                # Telemetry (dark)
└── es-ES/
    ├── title.txt
    ├── short_description.txt
    ├── full_description.txt
    ├── changelogs/
    │   ├── 1.txt
    │   ├── 2.txt
    │   ├── 3.txt
    │   └── 4.txt
    └── images/
        └── phoneScreenshots/
            ├── 1.png                # Simular (claro, túnel activo)
            ├── 2.png                # Parámetros (claro)
            ├── 3.png                # Telemetría (claro, gráfica)
            ├── 4.png                # Simular (oscuro)
            └── 5.png                # Telemetría (oscuro)
```

**Alternativas consideradas:**
- *Duplicar `icon.png` y `featureGraphic.png` en `es-ES/images/`:* descartado. F-Droid hereda automáticamente los gráficos de `en-US/images/` para los idiomas que no los sobreescriben; manteniendo el banner sin texto dependiente de idioma (solo el icono/onda y la marca «OpenNetSim»), se evita duplicar binarios.
- *Usar `metadata/<locale>/` en lugar de `fastlane/metadata/android/<locale>/`:* descartado porque `fastlane/metadata/android/` es el formato estándar recomendado por F-Droid y ya recogido en la hoja de ruta.

### D2. Capturas localizadas (`es-ES` y `en-US`) de 5 pantallas clave
Se incluyen 5 capturas por idioma numeradas `1.png`–`5.png` (orden que F-Droid respeta lexicográficamente):
1. `1.png`: pantalla **Simular** en tema claro con simulación activa (perfil 3G Lento / Slow 3G).
2. `2.png`: pantalla **Parámetros** en tema claro con campos exactos.
3. `3.png`: pantalla **Telemetría** en tema claro con gráfica de caudal frente al límite.
4. `4.png`: pantalla **Simular** en tema oscuro.
5. `5.png`: pantalla **Telemetría** en tema oscuro.

- Para `es-ES/images/phoneScreenshots/` se reutilizan las 5 capturas vigentes de `docs/images/screenshots/` (`simulate.png`, `parameters.png`, `telemetry.png`, `simulate-dark.png`, `telemetry-dark.png`, todas `720×1600` PNG), omitiendo `about.png` (desactualizada) y `welcome.png` (menos informativa para el catálogo que la app en uso).
- Para `en-US/images/phoneScreenshots/` se capturan en el emulador las 5 pantallas equivalentes con la app en inglés (`en-US`), misma orientación vertical y resolución consistente, de modo que la ficha por defecto de F-Droid muestre la app en inglés.

**Alternativa considerada:** reutilizar las capturas en español dentro de `en-US/`. Descartada porque `en-US` es el idioma por defecto de F-Droid para usuarios internacionales y la app ya está completamente localizada al inglés desde la `1.0.1`.

### D3. Generación determinista de `icon.png` y `featureGraphic.png`
- `icon.png` (512×512 PNG): se renderiza directamente a partir de la geometría y paleta exacta de `ic_launcher_foreground.xml` y `ic_launcher_background.xml` (fondo `#FFFFFF`, marco `#0067C6`, onda `#00C4FF`, nodos `#67E8F9`), garantizando nitidez sin escalar desde `mipmap-xxxhdpi` (192×192).
- `featureGraphic.png` (1024×500 PNG): banner limpio con gradiente/fondo en la paleta oficial de OpenNetSim (`#3F5F90` / `#0067C6` / `#00C4FF`), icono vectorial y marca «OpenNetSim» (sin frases en un idioma concreto para que sirva tanto en inglés como en español).

### D4. Textos planos y changelogs históricos `1.txt`–`4.txt`
- `title.txt`: `OpenNetSim` en ambos idiomas (10 caracteres ≤ 50).
- `short_description.txt`: una sola línea sin punto final y ≤ 80 caracteres (p. ej. EN: `Simulate slow, flaky and lossy networks on Android without root` [63 chars]; ES: `Simula redes lentas, inestables y con pérdida en Android sin root` [65 chars]).
- `full_description.txt`: texto plano con párrafos cortos y viñetas simples (`- `), ≤ 4000 caracteres, evitando HTML innecesario. Cubre: propósito (QA/desarrollo), funcionamiento 100 % local vía `VpnService` sin root ni servidores externos, degradación bidireccional (ancho de banda, latencia, jitter, reordenación, pérdida en ráfagas Gilbert, ping ICMP real), perfiles y telemetría, privacidad (sin rastreadores ni anuncios) y licencia Apache 2.0.
- `changelogs/`: se rellenan `1.txt` (`1.0.0`), `2.txt` (`1.0.1`), `3.txt` (`1.0.2`) y `4.txt` (`1.0.3`) en `en-US` y `es-ES` con resúmenes concisos ≤ 500 caracteres basados en las notas reales de cada tag.

### D5. Validación automática en `app/src/test/` con JDK estándar
Se añade `app/src/test/java/com/opennetsim/metadata/FdroidMetadataTest.kt`, ejecutado automáticamente por `:app:testDebugUnitTest` (local y CI), usando solo librería estándar de Kotlin/JDK (`java.io.File`, `javax.imageio.ImageIO`):
- Comprueba existencia de `../fastlane/metadata/android/{en-US,es-ES}`.
- Verifica ausencia de BOM UTF-8 en todos los `.txt`.
- Valida límites exactos: `title.txt` (1 línea, 1..50), `short_description.txt` (1 línea, 1..80), `full_description.txt` (1..4000), cada `changelogs/<n>.txt` (1..500).
- Lee `versionCode` de `app/build.gradle.kts` (expresión `versionCode = <N>`) y comprueba que `changelogs/<N>.txt` existe en `en-US` y `es-ES`, además de la paridad total de ficheros entre ambos `changelogs/`.
- Valida con `ImageIO` que `en-US/images/icon.png` es PNG `512×512`, `en-US/images/featureGraphic.png` es PNG `1024×500`, y que `en-US/images/phoneScreenshots/` y `es-ES/images/phoneScreenshots/` contienen los mismos nombres ordenados (`1.png`..`N.png`), todos PNG válidos con dimensiones verticales (`height > width`).

**Alternativa considerada:** añadir un job nuevo en `.github/workflows/ci.yml` con Python o `fdroidserver`. Descartada por innecesaria: el test JUnit tarda milisegundos, corre igual en Windows y Linux, pasa por `detekt` y no añade dependencias externas a la CI.

### D6. Referencia para el futuro Merge Request en `fdroiddata` (fuera del repo)
Una vez etiquetada la siguiente release que contenga `fastlane/metadata/android/` (p. ej. `v1.0.4`, `versionCode = 5` con `changelogs/5.txt`), la receta `metadata/com.opennetsim.yml` en `fdroiddata` utilizará:
- `Categories`: `Development`, `Internet`
- `License`: `Apache-2.0`
- `SourceCode`: `https://github.com/jose-ponce-1/OpenNetSim`
- `IssueTracker`: `https://github.com/jose-ponce-1/OpenNetSim/issues`
- `Changelog`: `https://github.com/jose-ponce-1/OpenNetSim/releases`
- `Donate`: `https://ko-fi.com/joseponce`
- `AutoUpdateMode`: `Version` (etiquetas `v%v`) · `UpdateCheckMode`: `Tags`
- Compilación Gradle de `:app:assembleRelease` con JDK 17 (sin firma en el repo, sin `DependencyInfo`, compilación offline compatible).

## Risks / Trade-offs
- [Olvidar añadir `changelogs/<versionCode>.txt` al preparar futuras releases] → `FdroidMetadataTest` comprueba el `versionCode` de `app/build.gradle.kts` y falla la CI inmediatamente si falta el changelog en inglés o español.
- [Peso de los ficheros PNG en el historial de Git] → Limitar a 5 capturas por idioma (~100–150 KB cada una, ~1,2 MB en total) y no duplicar `icon.png` ni `featureGraphic.png` en `es-ES/`.
- [Inconsistencia visual entre capturas de `es-ES` y `en-US` si cambia la resolución del emulador] → Usar el mismo perfil de dispositivo o relación de aspecto vertical estándar al capturar las 5 pantallas en inglés y verificar visualmente cada captura antes de dar la tarea por terminada.
- [Falso positivo de `detekt` o Kover con el nuevo test] → El test vive en `app/src/test/` (Kover no mide clases de test; `detekt` sí las analiza y se valida en la puerta de calidad).

## Migration Plan
Sin migración de datos de usuario ni cambios en la app instalada. Al archivar el cambio, sincronizar `openspec/specs/fdroid-metadata/spec.md` y actualizar `project-state.md`. Rollback: revertir la rama o el merge commit antes de etiquetar la release `v1.0.4`.
