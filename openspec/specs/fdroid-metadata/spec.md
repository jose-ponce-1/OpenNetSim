# fdroid-metadata Specification

## Purpose
Define la estructura, la localización en inglés y español, los límites de formato y longitud, los
recursos gráficos y la validación automática de los metadatos Fastlane que F-Droid consume desde el
repositorio de OpenNetSim.

## Requirements

### Requirement: Estructura Fastlane localizada para F-Droid
El repositorio SHALL proporcionar metadatos de ficha de tienda en `fastlane/metadata/android/` para los
idiomas inglés (`en-US`) y español (`es-ES`), con los ficheros de texto `title.txt`,
`short_description.txt` y `full_description.txt` no vacíos y codificados en UTF-8 sin BOM.

#### Scenario: Idiomas soportados presentes
- **GIVEN** el directorio `fastlane/metadata/android/` existe en la raíz del repositorio
- **WHEN** F-Droid o la suite de verificación inspeccionan los metadatos localizados
- **THEN** existen los subdirectorios `en-US` y `es-ES`, cada uno con `title.txt`, `short_description.txt` y `full_description.txt` con contenido no vacío

#### Scenario: Codificación UTF-8 sin BOM
- **GIVEN** cualquier fichero `.txt` dentro de `fastlane/metadata/android/`
- **WHEN** se leen sus bytes iniciales y su contenido
- **THEN** no contiene marca de orden de bytes UTF-8 (BOM) y se decodifica válidamente como UTF-8

### Requirement: Límites de formato y longitud de los textos de la ficha
En cada idioma, `title.txt` SHALL ocupar una sola línea de hasta 50 caracteres, `short_description.txt`
SHALL ocupar una sola línea en texto plano de hasta 80 caracteres y `full_description.txt` SHALL tener
como máximo 4000 caracteres describiendo fielmente las capacidades de OpenNetSim (VPN local sin root,
perfiles, parámetros exactos, telemetría en vivo, ausencia de rastreadores y licencia Apache 2.0).

#### Scenario: Título y descripción corta dentro de límite
- **GIVEN** los ficheros `title.txt` y `short_description.txt` de `en-US` y `es-ES`
- **WHEN** se valida su texto sin el salto de línea final
- **THEN** ninguno contiene saltos de línea internos, `title.txt` no supera 50 caracteres y `short_description.txt` no supera 80 caracteres

#### Scenario: Descripción completa dentro de límite y fiel al producto
- **GIVEN** los ficheros `full_description.txt` de `en-US` y `es-ES`
- **WHEN** se inspecciona su contenido
- **THEN** cada uno tiene 4000 caracteres o menos y explica el uso de `VpnService` local sin root, los parámetros simulables y la distribución libre sin rastreadores

### Requirement: Notas de versión por versionCode
Cada idioma (`en-US` y `es-ES`) SHALL contener en `changelogs/` un fichero `<versionCode>.txt` de
como máximo 500 caracteres para el `versionCode` vigente de la aplicación y para las versiones
publicadas, manteniendo paridad exacta de nombres de fichero entre ambos idiomas.

#### Scenario: Changelog del versionCode vigente disponible
- **GIVEN** el `versionCode` declarado en el módulo de la aplicación
- **WHEN** se ejecutan las comprobaciones de metadatos
- **THEN** existe `changelogs/<versionCode>.txt` en `en-US` y en `es-ES`, ambos no vacíos y con 500 caracteres o menos

#### Scenario: Paridad entre idiomas y límite de longitud
- **GIVEN** el conjunto de ficheros en `en-US/changelogs/` y `es-ES/changelogs/`
- **WHEN** se comparan ambos directorios
- **THEN** contienen exactamente los mismos nombres `<numero>.txt` y cada fichero tiene entre 1 y 500 caracteres

### Requirement: Recursos gráficos de identidad para F-Droid
El idioma por defecto `en-US/images/` SHALL incluir `icon.png` (PNG de 512×512 píxeles basado en el
icono oficial de OpenNetSim) y `featureGraphic.png` (PNG de 1024×500 píxeles) para que F-Droid los
muestre en la ficha y los herede como respaldo en el resto de idiomas.

#### Scenario: Icono de tienda válido
- **GIVEN** el fichero `fastlane/metadata/android/en-US/images/icon.png`
- **WHEN** se valida su formato y dimensiones
- **THEN** es una imagen PNG válida de exactamente 512×512 píxeles

#### Scenario: Gráfico destacado válido
- **GIVEN** el fichero `fastlane/metadata/android/en-US/images/featureGraphic.png`
- **WHEN** se valida su formato y dimensiones
- **THEN** es una imagen PNG válida de exactamente 1024×500 píxeles

### Requirement: Capturas de teléfono localizadas
Ambos idiomas (`en-US` y `es-ES`) SHALL incluir en `images/phoneScreenshots/` un conjunto equivalente de
capturas PNG ordenadas numéricamente que muestren las pantallas reales de la aplicación en el idioma
correspondiente a cada directorio.

#### Scenario: Capturas localizadas en inglés y español
- **GIVEN** los directorios `en-US/images/phoneScreenshots/` y `es-ES/images/phoneScreenshots/`
- **WHEN** se inspeccionan sus ficheros
- **THEN** ambos contienen al menos una captura PNG válida con el mismo conjunto de nombres ordenados numéricamente, mostrando la interfaz en inglés en `en-US` y en español en `es-ES`
