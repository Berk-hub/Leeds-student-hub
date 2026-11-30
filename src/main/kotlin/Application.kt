import features.rooms.RoomRepository
import features.rooms.RoomService
import features.rooms.roomRoutes
import io.ktor.serialization.kotlinx.json.*
import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.netty.*
import io.ktor.server.http.content.*
import io.ktor.server.plugins.contentnegotiation.*
import io.ktor.server.response.*
import io.ktor.server.routing.*

fun main() {
    embeddedServer(Netty, port = 8080, host = "0.0.0.0") {
        module()
    }.start(wait = true)
}

fun Application.module() {

    install(ContentNegotiation) {
        json()
    }

    val roomService = RoomService(RoomRepository.load())

    routing {
        get("/health") {
            call.respondText("OK")
        }

        roomRoutes(roomService)

        staticResources("/", "static")
    }
}
