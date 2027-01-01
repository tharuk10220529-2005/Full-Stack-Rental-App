const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const { next } = require('../../../shared/utils/idGenerator')
const userSchema = new mongoose.Schema(
    {
        _id: { type: String },     
        username: { type: String, required: true, unique: true, trim: true, lowercase: true },
        password: { type: String, required: true, minlength: 6 }
    },
    { discriminatorKey: 'role', timestamps: true }
);

// If a new user doesn't have an ID, it is created automatically.
userSchema.pre('validate', async function () {
    if (this.isNew && !this._id) {
        this._id = await next('U');
    }
});

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.checkPassword = function (attempt) {
    return bcrypt.compare(attempt, this.password);
};

userSchema.set('toJSON', {
    transform: (doc, ret) => {
        ret.id = ret._id;
        delete ret._id;        
        delete ret.__v;        
        delete ret.password;
        return ret;
    }
});

module.exports = mongoose.model('User', userSchema);