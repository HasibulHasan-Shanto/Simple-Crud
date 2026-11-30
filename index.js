import 'dotenv/config';
import express from 'express';
import cors from 'cors'
import { MongoClient, ObjectId } from 'mongodb';
const app = express();
const PORT = process.env.PORT || 8000;
app.use(cors())
app.use(express.json())

const client = new MongoClient(process.env.MONGODB_URI);
export async function connectToMongoDB() {
    try {
        await client.connect();
        console.log("You successfully connected to MongoDB!");
        return client;
    } catch (err) {
        console.dir(err);
    }
}
const connectToClient = await connectToMongoDB()
const db = connectToClient.db('Simple-Crud-DB')
const users = db.collection('Users')


app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/users', async (req, res) => {
    const cursor = users.find({})
    const allUsers = await cursor.toArray()
    res.send(allUsers)
})

app.get('/users/:id', async (req, res) => {
    const id = req.params.id
    const query = { _id: new ObjectId(id) }
    const result = await users.findOne(query)
    res.send(result)
})

app.patch('/users/:id', async (req, res) => {
    const id = req.params.id
    const updateUser = req.body
    const query = { _id: new ObjectId(id) }
    const options = { upsert: true };
    const updateDoc = {
        $set: {
            name: updateUser.name,
            email: updateUser.email
        },
    };
    const result = await users.updateOne(query, updateDoc, options)
    res.send(result)
})
app.delete('/users/:id', async (req, res) => {
    const id = req.params.id
    const query = { _id: new ObjectId(id) }
    const result = await users.deleteOne(query)
    res.send(result)
})
app.post('/users', async (req, res) => {
    const data = req.body
    const result = await users.insertOne(data)
    res.send(result)
})
app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}`);
});