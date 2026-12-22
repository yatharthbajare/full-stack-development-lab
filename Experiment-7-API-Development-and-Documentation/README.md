# Experiment 7: API Development and Documentation

A documented REST API for social media posts. Posts are kept in memory.

**Technologies:** Node.js, Express.js

## Files

| File | Purpose |
|---|---|
| `server.js` | Express server and API routes |

## How to run

```
npm install
npm start
```

The API runs at http://localhost:3000/api/posts

## API documentation

| Method | Endpoint | Description | Status codes |
|---|---|---|---|
| GET | /api/posts | Returns all posts | 200 |
| GET | /api/posts/:id | Returns one post | 200, 404 |
| POST | /api/posts | Creates a post: `{"author": "...", "text": "..."}` | 201, 400 |
| PUT | /api/posts/:id | Updates the text: `{"text": "..."}` | 200, 400, 404 |
| DELETE | /api/posts/:id | Deletes a post | 204, 404 |

Example:

```
curl -i http://localhost:3000/api/posts
```

## Output

**GET all posts**

![GET all posts](screenshots/image1.png)

**GET one post by id**

![GET one post by id](screenshots/image2.png)

**POST a new post**

![POST a new post](screenshots/image3.png)

**POST with missing field**

![POST with missing field](screenshots/image4.png)

**GET a post that does not exist**

![GET a post that does not exist](screenshots/image5.png)

**PUT to update a post**

![PUT to update a post](screenshots/image6.png)

**DELETE a post**

![DELETE a post](screenshots/image7.png)

**GET all posts after delete**

![GET all posts after delete](screenshots/image1.png)
