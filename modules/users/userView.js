// Java: userJson(User u)
function toUserView(u) {
    const view = { id: u._id, username: u.username, role: u.role };
    if (u.role === 'CUSTOMER') {
        view.name = u.name;
        view.phone = u.phone;
        view.license = u.licenseNumber;     // Java: "license"
    } else if (u.role === 'ADMIN') {
        view.name = u.name;
    }
    return view;
}

module.exports = { toUserView };