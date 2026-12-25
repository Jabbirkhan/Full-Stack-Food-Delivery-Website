import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        default: null,
        sparse: true, // Allow multiple null values
        unique: true,
        lowercase: true,
        index: true
    },
    password:{
        type: String,
        default: null
    },
    avatar:{
        type: String,
    },
    provider:{
        type: String,
        default: null
    },
    providerId:{
        type: String,
        default: null
    },
    cartData:{
        type:Object,
        default: {},
    },
    isAccountVerified: {
        type: Boolean,
        default: false
    },
    verifyOtp: {
        type: String,
        default: ''
    },
    verifyOtpExpiresAt: {
        type: Date,
        default: null
    },
    verifyResetOtp: {
        type: String,
        default: ''
    },
    resetOtpExpiresAt: {
        type: Date,
        default: null
    }
},{timestamps: true});

export const User = mongoose.models.User || mongoose.model('User', userSchema);