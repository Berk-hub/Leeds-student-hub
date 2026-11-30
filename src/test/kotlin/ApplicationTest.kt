import io.ktor.client.request.*
import io.ktor.client.statement.*
import io.ktor.http.*
import io.ktor.server.testing.*
import kotlin.test.*

class ApplicationTest {

    @Test
    fun healthEndpointWorks() = testApplication {
        application { module() }

        val response = client.get("/health")

        assertEquals(HttpStatusCode.OK, response.status)
        assertEquals("OK", response.bodyAsText())
    }

    @Test
    fun roomEndpointReturnsResult() = testApplication {
        application { module() }

        val response = client.get("/api/rooms?q=B101")

        assertEquals(HttpStatusCode.OK, response.status)
        assertTrue(response.bodyAsText().contains("B101"))
    }

    @Test
    fun roomEndpointHandlesUnknownRoom() = testApplication {
        application { module() }

        val response = client.get("/api/rooms?q=XYZ")

        assertEquals(HttpStatusCode.OK, response.status)
        assertEquals("[]", response.bodyAsText())
    }

    @Test
    fun roomEndpointRejectsBlankSearch() = testApplication {
        application { module() }

        val response = client.get("/api/rooms")

        assertEquals(
            HttpStatusCode.BadRequest,
            response.status
        )
    }
}
