# Experiment 9: Spring Core and Spring Boot

A REST API for products built with Spring Boot and Spring MVC. Products are kept in memory.

**Technologies:** Java 17 or later, Spring Boot 4.2.0, Maven

## Files

| File | Purpose |
|---|---|
| `pom.xml` | Maven build file with the Spring Web dependency |
| `src/main/java/com/example/demo/DemoApplication.java` | Starts the application |
| `src/main/java/com/example/demo/ProductController.java` | GET and POST endpoints |
| `src/main/java/com/example/demo/Product.java` | Product model |

## How to run

Install JDK 17 or later and Maven, then run this in this folder:

```
mvn spring-boot:run
```

The API runs at http://localhost:8080/api/products

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products | Returns all products |
| GET | /api/products/{id} | Returns one product (empty response if the id does not exist) |
| POST | /api/products | Adds a product: `{"id": 3, "name": "Mouse", "price": 700}` |

## Test commands

Run these in Git Bash or a Linux/macOS terminal, or send the same requests from Postman:

```
curl -i http://localhost:8080/api/products
curl -i http://localhost:8080/api/products/1
curl -i -X POST -H "Content-Type: application/json" -d '{bad' http://localhost:8080/api/products
curl -i -X POST -H "Content-Type: application/json" -d '{"id":3,"name":"Mouse","price":700}' http://localhost:8080/api/products
```

The third request is not valid JSON, so the API returns 400 Bad Request.

## Output

**Starting the application**

![Starting the application](screenshots/image1.png)

**GET all products**

![GET all products](screenshots/image2.png)

**GET one product by id**

![GET one product by id](screenshots/image3.png)

**Invalid request**

![Invalid request](screenshots/image4.png)

**POST a new product**

![POST a new product](screenshots/image5.png)
