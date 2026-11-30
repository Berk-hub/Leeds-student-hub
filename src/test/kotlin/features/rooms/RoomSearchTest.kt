package features.rooms

import kotlin.test.*

class RoomSearchTest {

    private val service = RoomService(
        listOf(
            Room("B101", "Building B", 1),
            Room("B102", "Building B", 1),
            Room("C205", "Building C", 2)
        )
    )

    @Test
    fun findsPartialRoomNumbers() {
        val result = service.search("B10")

        assertEquals(
            listOf("B101", "B102"),
            result.map { it.number }
        )
    }

    @Test
    fun findsRoomsByBuilding() {
        val result = service.search("building b")

        assertEquals(2, result.size)
        assertTrue(result.all { it.building == "Building B" })
    }
}
