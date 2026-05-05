var express = require('express');
var router = express.Router();

let goals = [
    { id_: 1, title: 'Goal 1', description: 'Description for Goal 1', duedate: '2024-07-10' },
    { id_: 2, title: 'Goal 2', description: 'Description for Goal 2', duedate: '2024-07-20' },
    { id_: 3, title: 'Goal 3', description: 'Description for Goal 3', duedate: '2024-07-30' }
];


router.get('/getGoals', (req, res) => {
    res.json(goals);
});

router.post('/addGoal', (req, res) => {
    const { title, description, duedate } = req.body;
    const newGoal = {
        id_: Math.floor(Math.random() * 1000) + 1,
        title,
        description,
        duedate
    };
    goals.push(newGoal);
    res.json(newGoal);
});

router.delete('/removeGoal/:id', (req, res) => {
    const goalId = parseInt(req.params.id);
    goals = goals.filter(goal => goal.id_ !== goalId);
    res.json({ message: `Goal with id ${goalId} deleted` });
});


module.exports = router;