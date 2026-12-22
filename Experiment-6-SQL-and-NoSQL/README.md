# Experiment 6: SQL and NoSQL

Group chat messages stored in MongoDB, with CRUD operations through Mongoose.

**Technologies:** Node.js, MongoDB, Mongoose

## Files

| File | Purpose |
|---|---|
| `app.js` | Schema, model and CRUD operations |
| `validate.js` | Tests the required-field validation |
| `check.js` | Lists the documents stored in the database |

## How to run

Start MongoDB locally (or use an Atlas URI), then:

```
npm install
```

Set the connection string:

```
# Windows Command Prompt
set MONGO_URI=mongodb://127.0.0.1:27017/groupchat

# Windows PowerShell
$env:MONGO_URI="mongodb://127.0.0.1:27017/groupchat"

# macOS / Linux
export MONGO_URI=mongodb://127.0.0.1:27017/groupchat
```

Run the programs:

```
node app.js
node validate.js
node check.js
```

Note: `app.js` empties the `messages` collection each time it starts.

## Output

**Create operation**

![Create operation](screenshots/image1.png)

**Read operation**

![Read operation](screenshots/image2.png)

**Update operation**

![Update operation](screenshots/image3.png)

**Delete operation**

![Delete operation](screenshots/image4.png)

**Schema validation error**

![Schema validation error](screenshots/image5.png)

**Verifying documents in the database**

![Verifying documents in the database](screenshots/image6.png)
