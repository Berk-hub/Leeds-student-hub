package features.rooms

object RoomRepository {

    fun load(): List<Room> {
        val stream = requireNotNull(
            javaClass.getResourceAsStream("/data/rooms.csv")
        ) {
            "Room data file is missing"
        }

        val lines = stream.bufferedReader().use {
            it.readLines()
        }

        require(lines.firstOrNull() == "number,building,floor") {
            "Invalid room data header"
        }

        return lines.drop(1)
            .filter { it.isNotBlank() }
            .mapIndexed { index, line ->
                val fields = line.split(",").map { it.trim() }

                require(fields.size == 3) {
                    "Invalid room data on line ${index + 2}"
                }

                require(fields[0].isNotBlank())
                require(fields[1].isNotBlank())

                Room(
                    number = fields[0],
                    building = fields[1],
                    floor = fields[2].toInt()
                )
            }
    }
}
