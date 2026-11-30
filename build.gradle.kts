plugins {
    kotlin("jvm") version "2.2.20"
    kotlin("plugin.serialization") version "2.2.20"
    application
}

repositories {
    mavenCentral()
}

dependencies {
    implementation("io.ktor:ktor-server-core:3.3.2")
    implementation("io.ktor:ktor-server-netty:3.3.2")
    implementation("io.ktor:ktor-server-content-negotiation:3.3.2")
    implementation("io.ktor:ktor-serialization-kotlinx-json:3.3.2")
    implementation("ch.qos.logback:logback-classic:1.5.21")

    testImplementation(kotlin("test-junit"))
    testImplementation("io.ktor:ktor-server-test-host:3.3.2")
}

kotlin {
    jvmToolchain(21)
}

application {
    mainClass.set("ApplicationKt")
}

tasks.test {
    useJUnit()
}
