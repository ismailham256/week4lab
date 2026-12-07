# week4lab

This lab demonstrates MongoDB CRUD operations with Mongoose:

- Connect to MongoDB
- Insert one and multiple documents
- Find documents and apply sorting, projection, and limits
- Filter female people aged 30 or older
- Count documents
- Delete documents by age
- Update female salaries
- Filter people by city

Run locally with MongoDB on `mongodb://127.0.0.1:27017/Employee`:

```bash
npm start
```

For MongoDB Atlas, set the connection string as an environment variable:

```bash
MONGO_URI="mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/Employee" npm start
```