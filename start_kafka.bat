@echo off
REM Start Kafka Server in KRaft standalone mode
echo Setting up environment...
call setup_env.bat

REM Override JAVA_HOME to standard system Java if needed, or clear it to use system default java
REM Since Kafka 4.0 requires Java 17+, and Hadoop uses Java 11, we clear JAVA_HOME here
REM so Kafka's batch scripts fall back to the system PATH's 'java', which is Java 17.
set JAVA_HOME=

echo Starting Kafka Server...
call kafka-server-start.bat C:\kafka\kafka_2.13-4.0.2\config\server.properties
