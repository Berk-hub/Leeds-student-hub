package features.rooms

import kotlinx.serialization.Serializable

@Serializable
data class Room(
    val number: String,
    val building: String,
    val floor: Int
)
