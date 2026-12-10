package com.opennetsim.metadata

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File
import java.nio.ByteBuffer
import java.nio.charset.CodingErrorAction
import javax.imageio.ImageIO

/**
 * Valida la estructura, los límites de longitud, la codificación UTF-8 sin BOM, los gráficos y
 * la paridad `en-US` / `es-ES` de los metadatos Fastlane consumidos por F-Droid.
 */
class FdroidMetadataTest {

    @Test
    fun localesHaveValidTextFilesWithinFdroidLimits() {
        REQUIRED_LOCALES.forEach { locale ->
            val localeDir = File(FASTLANE_DIR, locale)
            assertTrue("Falta el directorio $locale", localeDir.isDirectory)

            val title = readUtf8WithoutBom(File(localeDir, "title.txt")).trimEnd('\r', '\n')
            assertTrue("$locale/title.txt vacío", title.isNotEmpty())
            assertFalse("$locale/title.txt debe ocupar una sola línea", title.contains('\n'))
            assertTrue(
                "$locale/title.txt supera $MAX_TITLE_CHARS caracteres (${title.length})",
                title.length <= MAX_TITLE_CHARS
            )

            val shortDesc = readUtf8WithoutBom(File(localeDir, "short_description.txt")).trimEnd('\r', '\n')
            assertTrue("$locale/short_description.txt vacío", shortDesc.isNotEmpty())
            assertFalse("$locale/short_description.txt debe ocupar una sola línea", shortDesc.contains('\n'))
            assertTrue(
                "$locale/short_description.txt supera $MAX_SHORT_DESC_CHARS caracteres (${shortDesc.length})",
                shortDesc.length <= MAX_SHORT_DESC_CHARS
            )

            val fullDesc = readUtf8WithoutBom(File(localeDir, "full_description.txt")).trimEnd('\r', '\n')
            assertTrue("$locale/full_description.txt vacío", fullDesc.isNotEmpty())
            assertTrue(
                "$locale/full_description.txt supera $MAX_FULL_DESC_CHARS caracteres (${fullDesc.length})",
                fullDesc.length <= MAX_FULL_DESC_CHARS
            )
        }
    }

    @Test
    fun allTextFilesAreUtf8WithoutBom() {
        val textFiles = FASTLANE_DIR.walkTopDown().filter { it.isFile && it.extension == "txt" }.toList()
        assertTrue("Debe haber ficheros .txt en fastlane/metadata/android", textFiles.isNotEmpty())
        textFiles.forEach { file ->
            readUtf8WithoutBom(file)
        }
    }

    @Test
    fun changelogsMatchAcrossLocalesAndCoverCurrentVersionCode() {
        val currentVersionCode = readCurrentVersionCode()
        val filesByLocale = REQUIRED_LOCALES.associateWith { locale ->
            val dir = File(FASTLANE_DIR, "$locale/changelogs")
            assertTrue("Falta $locale/changelogs", dir.isDirectory)
            val files = dir.listFiles { f -> f.isFile && f.extension == "txt" }.orEmpty()
                .sortedBy { it.name }
            assertTrue("$locale/changelogs no puede estar vacío", files.isNotEmpty())
            files.forEach { file ->
                assertTrue(
                    "Nombre de changelog inválido: ${file.name}",
                    CHANGELOG_NAME_REGEX.matches(file.name)
                )
                val body = readUtf8WithoutBom(file).trimEnd('\r', '\n')
                assertTrue("${file.path} vacío", body.isNotEmpty())
                assertTrue(
                    "${file.path} supera $MAX_CHANGELOG_CHARS caracteres (${body.length})",
                    body.length <= MAX_CHANGELOG_CHARS
                )
            }
            files.map { it.name }
        }

        val reference = filesByLocale.getValue(DEFAULT_LOCALE)
        REQUIRED_LOCALES.forEach { locale ->
            assertEquals("Paridad de changelogs para $locale", reference, filesByLocale.getValue(locale))
            assertTrue(
                "Falta $locale/changelogs/$currentVersionCode.txt para versionCode=$currentVersionCode",
                "$currentVersionCode.txt" in filesByLocale.getValue(locale)
            )
        }
    }

    @Test
    fun defaultLocaleIncludesValidIconAndFeatureGraphic() {
        val imagesDir = File(FASTLANE_DIR, "$DEFAULT_LOCALE/images")

        val icon = readPng(File(imagesDir, "icon.png"))
        assertEquals("icon.png debe medir 512 px de ancho", ICON_SIZE_PX, icon.first)
        assertEquals("icon.png debe medir 512 px de alto", ICON_SIZE_PX, icon.second)

        val feature = readPng(File(imagesDir, "featureGraphic.png"))
        assertEquals("featureGraphic.png debe medir 1024 px de ancho", FEATURE_WIDTH_PX, feature.first)
        assertEquals("featureGraphic.png debe medir 500 px de alto", FEATURE_HEIGHT_PX, feature.second)
    }

    @Test
    fun phoneScreenshotsMatchAcrossLocalesAndAreValidPortraitPngs() {
        val shotsByLocale = REQUIRED_LOCALES.associateWith { locale ->
            val dir = File(FASTLANE_DIR, "$locale/images/phoneScreenshots")
            assertTrue("Falta $locale/images/phoneScreenshots", dir.isDirectory)
            val files = dir.listFiles { f -> f.isFile && f.extension == "png" }.orEmpty()
                .sortedBy { it.name }
            assertTrue("$locale/images/phoneScreenshots no puede estar vacío", files.isNotEmpty())
            val expectedNames = (1..files.size).map { "$it.png" }
            assertEquals(
                "Las capturas de $locale deben numerarse correlativamente (1.png..N.png)",
                expectedNames,
                files.map { it.name }
            )
            files.forEach { file ->
                val (width, height) = readPng(file)
                assertTrue(
                    "${file.path} debe ser vertical (alto > ancho), pero es ${width}x$height",
                    height > width
                )
            }
            files.map { it.name }
        }

        val reference = shotsByLocale.getValue(DEFAULT_LOCALE)
        REQUIRED_LOCALES.forEach { locale ->
            assertEquals("Paridad de capturas para $locale", reference, shotsByLocale.getValue(locale))
        }
    }

    private fun readUtf8WithoutBom(file: File): String {
        assertTrue("No existe ${file.path}", file.isFile)
        val bytes = file.readBytes()
        val hasBom = bytes.size >= BOM_LENGTH &&
            bytes[0] == BOM_BYTE_0 &&
            bytes[1] == BOM_BYTE_1 &&
            bytes[2] == BOM_BYTE_2
        assertFalse("${file.path} no debe tener BOM UTF-8", hasBom)
        val decoder = Charsets.UTF_8.newDecoder()
            .onMalformedInput(CodingErrorAction.REPORT)
            .onUnmappableCharacter(CodingErrorAction.REPORT)
        return decoder.decode(ByteBuffer.wrap(bytes)).toString()
    }

    private fun readPng(file: File): Pair<Int, Int> {
        assertTrue("No existe ${file.path}", file.isFile)
        val header = file.inputStream().use { stream ->
            ByteArray(PNG_SIGNATURE.size).also { buf -> stream.read(buf) }
        }
        assertTrue("${file.path} no tiene cabecera PNG válida", header.contentEquals(PNG_SIGNATURE))
        val image = ImageIO.read(file)
        assertNotNull("${file.path} no se pudo decodificar como imagen PNG", image)
        return image.width to image.height
    }

    private fun readCurrentVersionCode(): Int {
        val gradleFile = File("build.gradle.kts")
        assertTrue("No se encontró app/build.gradle.kts en ${gradleFile.absolutePath}", gradleFile.isFile)
        val match = VERSION_CODE_REGEX.find(gradleFile.readText(Charsets.UTF_8))
        assertNotNull("No se encontró versionCode en app/build.gradle.kts", match)
        return match!!.groupValues[1].toInt()
    }

    companion object {
        private val FASTLANE_DIR = File("../fastlane/metadata/android")
        private const val DEFAULT_LOCALE = "en-US"
        private val REQUIRED_LOCALES = listOf("en-US", "es-ES")
        private const val MAX_TITLE_CHARS = 50
        private const val MAX_SHORT_DESC_CHARS = 80
        private const val MAX_FULL_DESC_CHARS = 4000
        private const val MAX_CHANGELOG_CHARS = 500
        private const val ICON_SIZE_PX = 512
        private const val FEATURE_WIDTH_PX = 1024
        private const val FEATURE_HEIGHT_PX = 500
        private const val BOM_LENGTH = 3
        private const val BOM_BYTE_0 = 0xEF.toByte()
        private const val BOM_BYTE_1 = 0xBB.toByte()
        private const val BOM_BYTE_2 = 0xBF.toByte()
        private val CHANGELOG_NAME_REGEX = Regex("""^\d+\.txt$""")
        private val VERSION_CODE_REGEX = Regex("""\bversionCode\s*=\s*(\d+)""")
        private val PNG_SIGNATURE = byteArrayOf(
            0x89.toByte(),
            0x50,
            0x4E,
            0x47,
            0x0D,
            0x0A,
            0x1A,
            0x0A
        )
    }
}
