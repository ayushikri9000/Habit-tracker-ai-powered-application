const express = require('express');
const asyncHandler = require('../middleware/asyncHandler');
const validateObjectId = require('../middleware/validateObjectId');
const c = require('../controllers/habitController');

const router = express.Router();

router.route('/').post(asyncHandler(c.createHabit)).get(asyncHandler(c.getHabits));

router
  .route('/:id')
  .all(validateObjectId)
  .get(asyncHandler(c.getHabit))
  .put(asyncHandler(c.updateHabit))
  .delete(asyncHandler(c.deleteHabit));

router
  .route('/:id/complete')
  .all(validateObjectId)
  .post(asyncHandler(c.markComplete))
  .delete(asyncHandler(c.undoComplete));

module.exports = router;
