package features.rooms

import io.ktor.http.*
import io.ktor.server.application.*
import io.ktor.server.response.*
import io.ktor.server.routing.*

fun Route.roomRoutes(service: RoomService) {

    get("/api/rooms") {
        val query = call.request.queryParameters["q"]
            ?.trim().orEmpty()

        if (query.isBlank() || query.length > 80) {
            call.respond(
                HttpStatusCode.BadRequest,
                mapOf(
                    "error" to "Enter a search between 1 and 80 characters."
                )
            )
            return@get
        }

        call.respond(HttpStatusCode.OK, service.search(query))
    }
}
