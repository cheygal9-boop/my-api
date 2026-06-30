const express = require('express');
const app = express();
app.use(express.json());

let items = [
  { id: 1, name: 'Laptop' },
  { id: 2, name: 'Smartphone' }
];

// GET Route: Fetch all items
app.get('/items', (req, res) => {
  res.json(items);
});

// POST Route: Add a new item
app.post('/items', (req, res) => {
  const newItem = {
    id: items.length + 1,
    name: req.body.name
  };
  items.push(newItem);
  res.json(newItem);
});

app.listen(3000, () => console.log('Server running on port 3000'));