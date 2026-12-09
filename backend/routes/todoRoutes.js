const express = require('express')
const router = express.Router()

const Todo = require('../models/Todo')

// GET - Display all tasks
router.get('/', async (req, res) => {
    try {
        const todos = await Todo.find()
        res.json(todos)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

// POST - Add a new task
router.post('/', async (req, res) => {
    try {
        const newTodo = new Todo({
            task: req.body.task
        })

        const savedTodo = await newTodo.save()
        res.json(savedTodo)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

// PUT - Update task status
router.put('/:id', async (req, res) => {
    try {
        const updatedTodo = await Todo.findByIdAndUpdate(
            req.params.id,
            { completed: req.body.completed },
            { new: true }
        )

        res.json(updatedTodo)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

// DELETE - Delete a task
router.delete('/:id', async (req, res) => {
    try {
        await Todo.findByIdAndDelete(req.params.id)
        res.json({ message: 'Task deleted successfully' })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

module.exports = router
