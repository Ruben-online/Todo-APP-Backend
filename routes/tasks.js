var express = require('express');
var router = express.Router();

const Task = require('../models/task');


// Get all
router.get('/getTasks', async (req, res) => {

    try {

        const tasks = await Task.find({});

        res.status(200).json(tasks);

    } catch (err) {

        res.status(500).json({
            error: 'Error getting tasks',
            details: err.message
        });
    }
});


// Add 
router.post('/addTask', async (req, res) => {

    const { name, description, duedate } = req.body;

    if (name && description && duedate) {

        try {

            const newTask = new Task({
                name,
                description,
                duedate
            });

            const savedTask = await newTask.save();

            res.status(201).json(savedTask);

        } catch (err) {

            res.status(500).json({
                error: 'Error saving task',
                details: err.message
            });
        }

    } else {

        res.status(400).json({
            error: 'Please provide all required fields'
        });
    }
});


// Delete
router.delete('/removeTask/:id', async (req, res) => {

    try {

        const deletedTask = await Task.findByIdAndDelete(req.params.id);

        if (!deletedTask) {

            return res.status(404).json({
                error: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task deleted successfully',
            deletedTask
        });

    } catch (err) {

        res.status(500).json({
            error: 'Error deleting task',
            details: err.message
        });
    }
});

module.exports = router;