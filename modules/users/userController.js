const User = require('./models/User');
const Admin = require('./models/Admin');
const Customer = require('./models/Customer');
const Rental = require('../rentals/Rental');
const Fine = require('../fines/Fine');
const { isAdmin } = require('../../shared/middleware/auth');
const { toUserView } = require('./userView');

// ================= helpers =================

// Java: sendJson(ex, status, errorJson(message))
const fail = (res, status, message) =>
    res.status(status).json({ success: false, message, error: message });

const handle = (res, err) => {
    if (err.code === 11000) return fail(res, 409, 'That username is already taken.');
    if (err.name === 'ValidationError') return fail(res, 400, err.message);
    console.error(err);
    fail(res, 500, 'Server error: ' + err.message);
};

const trim = s => String(s ?? '').trim();
const pickId = v => trim(v).toUpperCase();

// form.containsKey("...")
const has = (obj, key) => obj != null && Object.prototype.hasOwnProperty.call(obj, key);

// Java: validateCredentials(username, password, self)
//It returns an error message, or null.
async function validateCredentials(username, password, selfId) {
    const u = trim(username);
    if (!u) return 'Username is required.';
    if (password == null || password === '') return 'Password is required.';

    const existing = await User.findOne({ username: u.toLowerCase() });
    if (existing && existing._id !== selfId) return 'That username is already taken.';
    return null;
}

// ================= AUTH: login =================
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body || {};

        // Java: userList.login(username, password)  (null නම් 401)
        const user = (username && password)
            ? await User.findOne({ username: trim(username).toLowerCase() })
            : null;

        if (!user || !(await user.checkPassword(String(password))))
            return res.status(401).json({ success: false, message: 'Invalid username or password.' });

        res.json({ success: true, user: toUserView(user) });
    } catch (err) { handle(res, err); }
};

// ================= CREATE: registerCustomer =================
exports.registerCustomer = async (req, res) => {
    try {
        const body = req.body || {};

        const err = await validateCredentials(body.username, body.password, null);
        if (err) return fail(res, err.startsWith('That') ? 409 : 400, err);
        if (!trim(body.name)) return fail(res, 400, 'Full name is required.');

        const customer = await Customer.create({
            username: trim(body.username),
            password: body.password,
            name: trim(body.name),
            phone: trim(body.phone),
            licenseNumber: trim(body.license ?? body.licenseNumber)
        });
        res.status(201).json({ success: true, user: toUserView(customer) });
    } catch (err) { handle(res, err); }
};

// ================= CREATE: registerAdmin =================
exports.registerAdmin = async (req, res) => {
    try {
        const body = req.body || {};

        const err = await validateCredentials(body.username, body.password, null);
        if (err) return fail(res, err.startsWith('That') ? 409 : 400, err);
        if (!trim(body.name)) return fail(res, 400, 'Full name is required.');

        const admin = await Admin.create({
            username: trim(body.username),
            password: body.password,
            name: trim(body.name)
        });
        res.status(201).json({ success: true, user: toUserView(admin) });
    } catch (err) { handle(res, err); }
};

// ================= READ: list (admin) =================
exports.list = async (req, res) => {
    try {
        const users = await User.find().sort({ _id: 1 });
        res.json(users.map(toUserView));
    } catch (err) { handle(res, err); }
};

// ================= UPDATE =================
exports.update = async (req, res) => {
    try {
        const caller = req.user;
        const body = req.body || {};

        // form.getOrDefault("id", caller.getId())
        const id = has(body, 'id') ? pickId(body.id) : caller._id;
        if (!isAdmin(caller) && caller._id !== id)
            return fail(res, 403, 'You can only edit your own profile.');

        const target = await User.findById(id);
        if (!target) return fail(res, 404, 'User not found.');

        // username (must stay unique) and optional new password
        const newUsername = has(body, 'username') ? trim(body.username) : target.username;
        const newPassword = String(body.password ?? '');
        const err = await validateCredentials(newUsername, newPassword === '' ? 'unchanged' : newPassword, target._id);
        if (err) return fail(res, err.startsWith('That') ? 409 : 400, err);

        const name = has(body, 'name') ? trim(body.name) : null;
        if (name !== null && name === '') return fail(res, 400, 'Full name is required.');

        target.username = newUsername;
        if (newPassword !== '') target.password = newPassword;     // save කරද්දී hash වෙනවා

        if (target.role === 'CUSTOMER') {
            if (name !== null) target.name = name;
            if (has(body, 'phone')) target.phone = trim(body.phone);
            if (has(body, 'license')) target.licenseNumber = trim(body.license);
        } else if (target.role === 'ADMIN') {
            if (name !== null) target.name = name;
        }

        await target.save();
        res.json({ success: true, user: toUserView(target) });
    } catch (err) { handle(res, err); }
};

// ================= DELETE =================
exports.remove = async (req, res) => {
    try {
        const caller = req.user;
        const target = await User.findById(pickId((req.body || {}).id));
        if (!target) return fail(res, 404, 'User not found.');

        if (!isAdmin(caller) && caller._id !== target._id)
            return fail(res, 403, 'You can only delete your own account.');

        if (isAdmin(target) && caller._id === target._id)
            return fail(res, 400, 'Admins cannot delete their own account. Ask another admin.');

        if (target.role === 'CUSTOMER') {
            // rentalList.hasOpenRentalForCustomer(id)
            if (await Rental.hasOpenForCustomer(target._id))
                return fail(res, 400, 'This customer still has an active or confirmed booking.');

            // unpaid (PENDING) fines
            const rentalIds = await Rental.distinct('_id', { customerId: target._id });
            if (rentalIds.length &&
                await Fine.exists({ rentalId: { $in: rentalIds }, status: 'PENDING' }))
                return fail(res, 400, 'This customer still has unpaid fines.');
        }

        await target.deleteOne();
        res.json({ success: true });
    } catch (err) { handle(res, err); }
};