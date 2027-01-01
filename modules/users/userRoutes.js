const router = require('express').Router();
const c = require('./userController');
const { authenticate, requireAdmin } = require('../../shared/middleware/auth');

router.get('/', requireAdmin, c.list);               // admin only
router.post('/update', authenticate, c.update);      // admin any user, others only themselves
router.post('/delete', authenticate, c.remove);      // admin any other user, customer own account

module.exports = router;