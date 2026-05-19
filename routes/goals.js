var express = require('express');
var router = express.Router();

const Goal = require('../models/goal');


// Get all
router.get('/getGoals', async (req, res) => {

    try {

        const goals = await Goal.find({});

        res.status(200).json(goals);

    } catch (err) {

        res.status(500).json({
            error: 'Error getting goals',
            details: err.message
        });
    }
});


// Add
router.post('/addGoal', async (req, res) => {

    const { name, description, duedate } = req.body;

    if (name && description && duedate) {

        try {

            const newGoal = new Goal({
                name,
                description,
                duedate
            });

            const savedGoal = await newGoal.save();

            res.status(201).json(savedGoal);

        } catch (err) {

            res.status(500).json({
                error: 'Error saving goal',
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
router.delete('/removeGoal/:id', async (req, res) => {

    try {

        const deletedGoal = await Goal.findByIdAndDelete(req.params.id);

        if (!deletedGoal) {

            return res.status(404).json({
                error: 'Goal not found'
            });
        }

        res.status(200).json({
            message: 'Goal deleted successfully',
            deletedGoal
        });

    } catch (err) {

        res.status(500).json({
            error: 'Error deleting goal',
            details: err.message
        });
    }
});

module.exports = router;