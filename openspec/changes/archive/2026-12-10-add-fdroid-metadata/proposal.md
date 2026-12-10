# Proposal

## Why
Tras descartar Google Play en la Fase 17 y centrar la distribución en GitHub Releases y F-Droid, el repositorio ya genera un APK limpio (sin `DependencyInfo` y con visor de licencias FOSS), pero aún carece de la ficha de tienda que F-Droid consume automáticamente desde el código fuente. Incorporar los metadatos en formato Fastlane (`fastlane/metadata/android/`) para inglés y español permite mantener la descripción, las notas de versión y las capturas sincronizadas en este mismo repositorio y desbloquear la publicación en `fdroiddata`.

## What Changes
- **Estructura Fastlane localizada (`en-US` y `es-ES`):** crear `fastlane/metadata/android/en-US/` y `fastlane/metadata/android/es-ES/` con `title.txt`, `short_description.txt` (≤ 80 caracteres) y `full_description.txt` (≤ 4000 caracteres), redactados en texto plano claro y fiel a las capacidades reales de OpenNetSim (VPN local sin root, perfiles, parámetros exactos, telemetría en vivo, sin rastreadores y licencia Apache 2.0).
- **Notas de versión por `versionCode` (`changelogs/`):** añadir `1.txt` a `4.txt` (≤ 500 caracteres cada una) en ambos idiomas para cubrir las versiones publicadas `1.0.0`–`1.0.3`, dejando establecida la convención de añadir `<versionCode>.txt` en cada futura release.
- **Recursos gráficos y capturas localizadas (`images/`):**
  - Generar `icon.png` (512×512 PNG) a partir de los recursos vectoriales oficiales del icono y `featureGraphic.png` (1024×500 PNG) con la identidad visual de OpenNetSim en `en-US/images/` (F-Droid los hereda como respaldo en el resto de idiomas).
  - Incluir capturas de teléfono (`phoneScreenshots/`) ordenadas y localizadas: en español en `es-ES/images/phoneScreenshots/` y su equivalente en inglés en `en-US/images/phoneScreenshots/` (capturadas en emulador para que la ficha por defecto de F-Droid muestre la app en inglés).
- **Validación automática en tests JVM:** añadir un test unitario en `:app` que verifique en local y en CI la presencia y paridad de `en-US` y `es-ES`, codificación UTF-8 sin BOM, límites de caracteres de F-Droid, formato/dimensiones PNG de los gráficos y existencia de changelog para el `versionCode` vigente del proyecto.

## Fuera de alcance
- Abrir o tramitar el Merge Request en el repositorio externo `fdroiddata` (se hará tras etiquetar la siguiente release que incluya estos metadatos).
- Subir `versionCode`/`versionName` en `app/build.gradle.kts`, crear una etiqueta nueva o publicar una release en GitHub (corresponde al flujo de release posterior).
- Modificar el código de producción del motor (`:core`), el servicio VPN (`service/`), la interfaz Compose (`ui/`), `buildSrc/` o `:benchmark`.
- Añadir idiomas adicionales fuera de inglés (`en-US`) y español (`es-ES`).
- Subir `targetSdk` a 37 (aplazado a junio de 2027) o cambiar el comportamiento de `ProfileChips.kt`.

## Capabilities

### New Capabilities
- `fdroid-metadata`: metadatos Fastlane localizados (`en-US` y `es-ES`) para la ficha de F-Droid, notas de versión por `versionCode`, recursos gráficos/capturas y su validación automática en la suite de tests.

### Modified Capabilities
- (ninguna)

## Impact
- **Metadatos de tienda:** nuevo árbol `fastlane/metadata/android/{en-US,es-ES}/` en la raíz del repositorio (textos, `changelogs/` e `images/`).
- **Tests y CI:** nuevo test JVM en `app/src/test/java/com/opennetsim/` ejecutado dentro de `:app:testDebugUnitTest` (no introduce dependencias nuevas en `gradle/libs.versions.toml` ni afecta al tamaño o contenido del APK).
- **Documentación:** actualización de `project-state.md` tras completar el cambio.
