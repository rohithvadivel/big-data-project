@echo off
REM Hadoop & Kafka Environment Setup
set HADOOP_HOME=C:\Users\vadiv\hadoop\hadoop-3.3.6
set JAVA_HOME=C:\PROGRA~1\MICROS~2\JDK-11~1.7-H
set KAFKA_HOME=C:\kafka\kafka_2.13-4.0.2
set PATH=%KAFKA_HOME%\bin\windows;%HADOOP_HOME%\bin;%HADOOP_HOME%\sbin;%PATH%

echo Hadoop & Kafka environment configured!
echo HADOOP_HOME=%HADOOP_HOME%
echo JAVA_HOME=%JAVA_HOME%
echo KAFKA_HOME=%KAFKA_HOME%
