const express = require('express');
const router = express.Router();
const {
  getUserTravelLists,
  getPublicTravelLists,
  getTravelListById,
  createTravelList,
  updateTravelList,
  deleteTravelList,
  addItemToTravelList,
  removeItemFromTravelList,
} = require('../controllers/travelListController');
const { protect, optionalProtect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getUserTravelLists)
  .post(protect, createTravelList);

router.route('/public')
  .get(getPublicTravelLists);

router.route('/:id')
  .get(optionalProtect, getTravelListById)
  .put(protect, updateTravelList)
  .delete(protect, deleteTravelList);

router.route('/:id/items')
  .post(protect, addItemToTravelList);

router.route('/:id/items/:itemId')
  .delete(protect, removeItemFromTravelList);

module.exports = router;
