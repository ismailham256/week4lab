const mongoose = require('mongoose');

const MONGO_URI =
    'mongodb+srv://ramkapool101_db_user:admin@cluster0.ehq2a21.mongodb.net';

const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    gender: String,
    salary: Number,
    city: String
});

const Person = mongoose.model(
    'Person',
    PersonSchema,
    'personCollection'
);

async function insertOne() {
    const doc1 = new Person({
        name: 'NHQ',
        age: 32,
        gender: 'Male',
        salary: 1234,
        city: 'London'
    });

    const savedDoc = await doc1.save();

    console.log('One document inserted');
    console.log(savedDoc);
}

async function insertMany() {
    const manyPersons = [
        { name: 'SimonNHQ', age: 42, gender: 'Male', salary: 3456, city: 'London' },
        { name: 'NeeshaNN', age: 53, gender: 'Female', salary: 1000, city: 'Manchester' },
        { name: 'MaryNHQ', age: 27, gender: 'Female', salary: 5402, city: 'London' },
        { name: 'MikeNJQ', age: 40, gender: 'Male', salary: 4519, city: 'Birmingham' }
    ];

    const result = await Person.insertMany(manyPersons);

    console.log('Many documents inserted');
    console.log(result);
}

async function findAll() {
    const docs = await Person.find({})
        .sort({ salary: 1 })
        .select('name salary age city')
        .limit(100);

    console.log('Showing multiple documents');

    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary, doc.city);
    });
}

async function findFemalesOver30() {
    const givenAge = 30;
    const docs = await Person.find({
        gender: 'Female',
        age: { $gte: givenAge }
    })
        .sort({ salary: 1 })
        .select('name salary age city')
        .limit(10);

    console.log(`Females aged ${givenAge} or above:`);

    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary, doc.city);
    });
}

async function countDocuments() {
    const count = await Person.countDocuments();
    console.log('Total Documents Count:', count);
}

async function deleteManyPersons() {
    const result = await Person.deleteMany({
        age: { $gte: 45 }
    });
    console.log('Deleted documents:', result);
}

async function updateManyPersons() {
    const result = await Person.updateMany(
        { gender: 'Female' },
        { $set: { salary: 5555 } }
    );
    console.log('Update successful');
    console.log(result);
}

async function findPeopleByCity() {
    const city = 'London';
    const docs = await Person.find({ city })
        .select('name age gender salary city');

    console.log(`People from ${city}:`);
    docs.forEach(doc => {
        console.log(doc.name, doc.age, doc.gender, doc.salary, doc.city);
    });
}

async function main() {
    try {
        await mongoose.connect(MONGO_URI, { dbName: 'Employee' });
        console.log(`Connected to MongoDB database: Employee`);

        await insertOne();
        await insertMany();
        await findAll();
        await findFemalesOver30();
        await countDocuments();
        await deleteManyPersons();
        await updateManyPersons();
        await findPeopleByCity();
    } catch (err) {
        console.error('Error:', err);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
        console.log('Connection closed');
    }
}

main();