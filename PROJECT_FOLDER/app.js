const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API jalan 🚀');
});

// import routes
app.use('/employees', require('./routes/employee.routes'));
app.use('/profiles', require('./routes/profile.routes'));
app.use('/educations', require('./routes/education.routes'));
app.use('/families', require('./routes/family.routes'));
app.use('/reports', require('./routes/report.routes'));

app.listen(3000, () => {
  console.log('Server running di http://localhost:3000');
});