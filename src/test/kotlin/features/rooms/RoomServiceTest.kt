package features.rooms

import kotlin.test.*

class RoomServiceTest {

    private val rooms = listOf(
        Room("B101", "Building B", 1),
        Room("C205", "Building C", 2)
    )

    private val service = RoomService(rooms)

    @Test
    fun findsExistingRoom() {
        val result = service.search("B101")

        assertEquals(1, result.size)
        assertEquals("B101", result.first().number)
    }

    @Test
    fun ignoresCaseAndSpaces() {
        val result = service.search(" b101 ")

        assertEquals(1, result.size)
        assertEquals("B101", result.first().number)
    }

    @Test
    fun returnsEmptyListForUnknownRoom() {
        assertTrue(service.search("XYZ").isEmpty())
    }

    @Test
    fun handlesBlankSearch() {
        assertTrue(service.search("   ").isEmpty())
    }
}
