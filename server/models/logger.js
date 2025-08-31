import mongoose from "mongoose";

const loggerSchema = new mongoose.Schema({
    email: { type: String, required: true },
    password: { type: String, required: true }
});

const logger = mongoose.models.logger || mongoose.model('logger', loggerSchema)
export default logger