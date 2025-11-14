const db = require('./db');
const Todo = require('./models/todo');

const newTodo = new Todo({
  title: 'Finish DevOps deployment',
  description: 'Deploy frontend/backend to AWS EC2',
});

newTodo.save().then(() => {
  console.log('Todo saved!');
  process.exit();
}).catch(err => {
  console.error('Error saving todo:', err);
  process.exit(1);
});
