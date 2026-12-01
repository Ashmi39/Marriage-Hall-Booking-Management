
FROM maven:3.9.9-eclipse-temurin-17 AS build

WORKDIR /app

COPY ["marriage-hall-booking (1)/marriage-hall-booking/pom.xml", "pom.xml"]

COPY ["marriage-hall-booking (1)/marriage-hall-booking/src", "src"]

RUN mvn clean package -DskipTests

FROM eclipse-temurin:17-jre

WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

EXPOSE 10000

ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT:-10000} -jar app.jar"]
