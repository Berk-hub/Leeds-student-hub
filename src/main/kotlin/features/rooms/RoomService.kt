package features.rooms

class RoomService(private val rooms: List<Room>) {

    fun search(query: String): List<Room> {
        val term = query.trim()

        if (term.isBlank()) {
            return emptyList()
        }

        return rooms.filter { room ->
            room.number.contains(term, ignoreCase = true) ||
            room.building.contains(term, ignoreCase = true)
        }.sortedWith(
            compareBy<Room> {
                !it.number.equals(term, ignoreCase = true)
            }.thenBy { it.number }
        )
    }
}
