const router = require('express').Router();
const controller = require('../controllers/report.controller');

router.get('/employee-report', controller.getEmployeeReport);

module.exports = router;