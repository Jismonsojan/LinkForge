import mongoose, { Schema } from "mongoose";
import { randomUUID } from "node:crypto";

export interface IUrl {
    _id: string;
    originalUrl: string;
    shortCode: string;
    userId: string | null;
    clicks: number;
    expiresAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}

const urlSchema = new Schema<IUrl>(
    {
        _id: {
            type: String,
            default: () => randomUUID(),
        },
            
        originalUrl: {
            type: String,
            required: [true, "Original URL is required"],
            trim: true,
            validate: {
                validator: function (value) {
                    try {
                    const u = new URL(value);
                    return u.protocol === 'http:' || u.protocol === 'https:';
                    } catch (err) {
                    return false;
                    }
                },
                message: props => `${props.value} is not a valid URL`
            }
        },

        shortCode: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },

        userId: {
            type: String,
            ref: "User",
            default: null,
        },

        clicks: {
            type: Number,
            default: 0,
            min: 0,
        },

        expiresAt: {
            type: Date,
            default: undefined,
        },
    },
    {
        timestamps: true,
    }
);

// Efficient lookup by user
urlSchema.index({ userId: 1, createdAt: -1 });

const Url = mongoose.model<IUrl>("Url", urlSchema);

export default Url;