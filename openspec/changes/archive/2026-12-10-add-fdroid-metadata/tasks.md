# Tasks

## 1. Rama de trabajo y textos Fastlane (`en-US` y `es-ES`)

- [x] 1.1 Crear y situarse en la rama `chore/fdroid-metadata` desde `develop`; verificar con `git status -sb` que la rama activa es `chore/fdroid-metadata` y parte del último commit de `develop`.
- [x] 1.2 Crear `fastlane/metadata/android/en-US/` y `fastlane/metadata/android/es-ES/` con `title.txt`, `short_description.txt` (una sola línea, ≤ 80 caracteres) y `full_description.txt` (texto plano, ≤ 4000 caracteres) en UTF-8 sin BOM; verificar comprobando el recuento de caracteres, ausencia de BOM y `git diff --check` sin errores de formato.
- [x] 1.3 Crear las notas de versión `changelogs/1.txt` a `changelogs/4.txt` (≤ 500 caracteres cada una, UTF-8 sin BOM) en `en-US` y `es-ES` correspondiendo a las releases `1.0.0`–`1.0.3`; verificar que ambos directorios tienen los mismos 4 ficheros y ninguno supera 500 caracteres.

## 2. Gráficos de identidad y capturas localizadas

- [x] 2.1 Generar `fastlane/metadata/android/en-US/images/icon.png` (512×512 PNG a partir de las rutas y colores oficiales de `ic_launcher_foreground.xml` / `ic_launcher_background.xml`) y `fastlane/metadata/android/en-US/images/featureGraphic.png` (1024×500 PNG con el logo y paleta Material 3 oficial de OpenNetSim); verificar las dimensiones exactas (512×512 y 1024×500), formato PNG e inspección visual de ambas imágenes.
- [x] 2.2 Copiar las 5 capturas vigentes en español (`simulate.png`, `parameters.png`, `telemetry.png`, `simulate-dark.png`, `telemetry-dark.png`) desde `docs/images/screenshots/` a `fastlane/metadata/android/es-ES/images/phoneScreenshots/1.png`..`5.png`; verificar que existen los 5 ficheros PNG verticales válidos en orden numérico.
- [x] 2.3 Capturar en el emulador Android con la app en inglés (`en-US`) las 5 pantallas equivalentes (`1.png` Simulate light con túnel activo, `2.png` Parameters, `3.png` Telemetry light con gráfica, `4.png` Simulate dark, `5.png` Telemetry dark) en `fastlane/metadata/android/en-US/images/phoneScreenshots/`; verificar visualmente que las 5 imágenes muestran la interfaz en inglés, formato PNG vertical válido y paridad de nombres `1.png`..`5.png` con `es-ES`.

## 3. Validación automática en tests JVM y documentación

- [x] 3.1 Implementar `app/src/test/java/com/opennetsim/metadata/FdroidMetadataTest.kt` para validar estructura `en-US`/`es-ES`, UTF-8 sin BOM, límites de caracteres (`title` ≤ 50, `short_description` ≤ 80, `full_description` ≤ 4000, `changelogs` ≤ 500), paridad entre idiomas, presencia de `changelogs/<versionCode>.txt` según `app/build.gradle.kts`, y dimensiones/formato PNG de `icon.png`, `featureGraphic.png` y `phoneScreenshots/`; verificar ejecutando `./gradlew :app:testDebugUnitTest --tests "com.opennetsim.metadata.FdroidMetadataTest" detekt` con código de salida 0.
- [x] 3.2 Actualizar `project-state.md` con la nueva fase de metadatos de F-Droid y el checkpoint actualizado; verificar revisando `git diff project-state.md` que refleja los artefactos creados y el siguiente paso hacia `fdroiddata`.

## 4. Puerta de calidad completa

- [x] 4.1 Ejecutar la puerta de calidad completa de la CI (`./gradlew :core:compileKotlin :app:compileDebugKotlin detekt lintDebug :core:test :app:testDebugUnitTest :core:koverVerifyCoverage :app:koverVerifyCoverage :benchmark:smokeBenchmark :app:assembleRelease`); verificar que todas las tareas terminan en verde sin avisos nuevos ni regresiones de cobertura.

## Workflow follow-up

- Abrir el PR de `chore/fdroid-metadata` hacia `develop` y comprobar que la CI de GitHub Actions pasa en verde.
- Archivar el cambio con `openspec archive add-fdroid-metadata` (sincronizando `openspec/specs/fdroid-metadata/spec.md`).
- En la preparación de la siguiente release (`v1.0.4`, `versionCode = 5`): añadir `changelogs/5.txt` en `en-US` y `es-ES`, llevar `develop` a `main`, etiquetar `v1.0.4` y publicar la release en GitHub.
- Abrir el Merge Request con `metadata/com.opennetsim.yml` en `fdroiddata` apuntando a la etiqueta `v1.0.4`.
