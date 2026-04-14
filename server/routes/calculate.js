const express = require('express');
const router = express.Router();

const { validateInput } = require('../utils/validator');
const { calculate } = require('../services/attendanceCalculator');

router.post('/', (req, res) => {
  try {

    const validation = validateInput(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        status: 'error',
        message: validation.error,
      });
    }

    const result = calculate(req.body);

    if (result.status === 'error') {
      return res.status(400).json(result);
    }

    return res.status(200).json(result);
  } catch (err) {
    console.error('Calculation error:', err);
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error. Please try again.',
    });
  }
});

module.exports = router;
