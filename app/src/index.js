const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Todo = require('./models/todo');

const app = express();
app.use(bodyParser.json());

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27018/tododb';
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/todos', async (req, res) => {
  const todos = await Todo.find().limit(100).sort({ createdAt: -1 });
  res.json(todos);
});

app.post('/todos', async (req, res) => {
  const t = new Todo(req.body);
  await t.save();
  res.status(201).json(t);
});

app.get('/todos/:id', async (req, res) => {
  const t = await Todo.findById(req.params.id);
  if (!t) return res.status(404).send('Not found');
  res.json(t);


});

app.put('/todos/:id', async (req, res) => {
  const t = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(t);
});

app.delete('/todos/:id', async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on ${port}`));
