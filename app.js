const express = require('express')
const app = express()
const mongodbClient = require('mongodb').MongoClient
const OI = require('mongodb').ObjectId
const client = new mongodbClient('mongodb://localhost:27017/')
client.connect()
  .then(() => {
    console.log("Connection success");
  })
  .catch((error) => {
    console.log(error);
  })

const database = client.db('admin')
const collection = database.collection('data')


app.get('/', async (req, res) => {

  const data = await collection.find().toArray()


  res.render('index.ejs', { data })
})

app.get('/createData', async (req, res) => {

  const data = req.query

  await collection.insertOne(data)

  res.redirect('/')

})
app.get('/deleteData/:deleteId', async (req, res) => {
  const deleteId = req.params.deleteId
  await collection.deleteOne({ _id: new OI(deleteId) })
  res.redirect('/')
})

app.get('/updateData/:editId', async (req, res) => {
  const editId = req.params.editId
  const data = req.query
  await collection.findOne({ _id: new OI(editId) }, {$set : data})
  res.redirect('/')
})

app.listen(3000)