import express from 'express';
import cors from 'cors';
import { readFileSync } from 'fs';

const app = express();
const PORT = 3000;

// Load meals from JSON file
const meals = JSON.parse(readFileSync('./data.json', 'utf-8'));

// Middleware
app.use(cors());
app.use(express.json());

// Routes

// GET all meals
app.get('/api/meals', (req, res) => {
  res.json(meals);
});

// GET favorite meals only
app.get('/api/meals/favorites', (req, res) => {
  const favorites = meals.filter((meal) => meal.isFavorite);
  res.json(favorites);
});

// GET single meal by ID
app.get('/api/meals/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const meal = meals.find((m) => m.id === id);

  if (!meal) {
    return res.status(404).json({ error: 'Meal not found' });
  }

  res.json(meal);
});

// POST create new meal
app.post('/api/meals', (req, res) => {
  const newMeal = {
    id: meals.length > 0 ? Math.max(...meals.map((m) => m.id)) + 1 : 1,
    ...req.body,
  };

  meals.push(newMeal);
  res.status(201).json(newMeal);
});

// PUT update meal
app.put('/api/meals/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = meals.findIndex((m) => m.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Meal not found' });
  }

  meals[index] = { ...meals[index], ...req.body, id };
  res.json(meals[index]);
});

// PATCH toggle favorite
app.patch('/api/meals/:id/favorite', (req, res) => {
  const id = parseInt(req.params.id);
  const meal = meals.find((m) => m.id === id);

  if (!meal) {
    return res.status(404).json({ error: 'Meal not found' });
  }

  meal.isFavorite = !meal.isFavorite;
  res.json(meal);
});

// DELETE meal
app.delete('/api/meals/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = meals.findIndex((m) => m.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Meal not found' });
  }

  meals.splice(index, 1);
  res.status(204).send();
});

// DELETE all meals (except favorites)
app.delete('/api/meals', (req, res) => {
  // Remove only non-favorite meals, but clear the day from favorites
  for (let i = meals.length - 1; i >= 0; i--) {
    if (!meals[i].isFavorite) {
      meals.splice(i, 1);
    } else {
      // Remove day assignment from favorite meals
      meals[i].day = undefined;
    }
  }
  res.status(204).send();
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api/meals`);
});
