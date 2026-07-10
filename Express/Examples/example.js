const express = require('express');
const app = express();

app.get('/api/users/:id', (req, res) => {
    res.json({ id: req.params.id, status: 'active' });
});
app.listen(3000);