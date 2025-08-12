const express = require('express');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

let tasks = [];

router.get('/', (req, res) => {
  const { title, completed } = req.query;

  let filteredTasks = tasks;

  if (title) {
    const lowerTitle = title.toLowerCase();
    filteredTasks = tasks.filter(task =>
      task.title.toLowerCase().includes(lowerTitle)
    );
  }

    if (completed !== undefined) {
    if (completed === "true") {
      filteredTasks = filteredTasks.filter(task => task.completed === true);
    } else if (completed === "false") {
      filteredTasks = filteredTasks.filter(task => task.completed === false);
    }
  }

  res.json(filteredTasks);
});

router.post('/', (req, res, next) => {
  try {
    const { title, description } = req.body;
    if (!title || typeof title !== 'string' || title.trim() === '') {
      const err = new Error('El campo "title" es requerido y debe ser una cadena no vacía.');
      err.status = 400;
      throw err;
    }

    const newTask = {
      id: uuidv4(),
      title: title.trim(),
      description: description ? String(description).trim() : '',
      completed: false,
      createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) {
      const err = new Error('Tarea no encontrada');
      err.status = 404;
      throw err;
    }

    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim() === '') {
        const err = new Error('Si se envía "title", debe ser una cadena no vacía.');
        err.status = 400;
        throw err;
      }
      tasks[index].title = title.trim();
    }
    if (description !== undefined) {
      tasks[index].description = String(description).trim();
    }
    if (completed !== undefined) {
      tasks[index].completed = Boolean(completed);
    }

    res.json(tasks[index]);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', (req, res, next) => {
  try {
    const { id } = req.params;
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) {
      const err = new Error('Tarea no encontrada');
      err.status = 404;
      throw err;
    }
    const removed = tasks.splice(index, 1)[0];
    res.json(removed);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
