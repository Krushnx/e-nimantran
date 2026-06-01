import { model, models, Schema, type InferSchemaType } from "mongoose";
import { eventTemplates, eventTypes } from "@/types/event";

const EventSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    eventType: {
      type: String,
      enum: eventTypes,
      required: true,
    },
    template: {
      type: String,
      enum: eventTemplates,
      required: true,
    },
    hostNames: {
      type: [String],
      required: true,
      validate: {
        validator(value: string[]) {
          return value.length > 0;
        },
        message: "At least one host name is required.",
      },
    },
    date: {
      type: String,
      required: true,
      trim: true,
    },
    time: {
      type: String,
      required: true,
      trim: true,
    },
    venue: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    coverImage: {
      type: String,
      required: true,
      trim: true,
    },
    galleryImages: {
      type: [String],
      default: [],
    },
    contactNumber: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    instagram: {
      type: String,
      trim: true,
      default: "",
    },
    facebook: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export type EventDocument = InferSchemaType<typeof EventSchema>;

const Event = models.Event || model("Event", EventSchema);

export default Event;
