import mongoose from "mongoose";

export const PAGE_KEYS = ["about"];
export const BLOCK_TYPES = ["heading", "paragraph", "list", "quote"];

const blockSchema = new mongoose.Schema(
  {
    type: { type: String, enum: BLOCK_TYPES, required: true },
    text: { type: String, trim: true, maxlength: 3000, default: "" },
  },
  { _id: false },
);

const pageSchema = new mongoose.Schema(
  {
    key: { type: String, enum: PAGE_KEYS, required: true, unique: true },
    enabled: { type: Boolean, default: true },
    title: { type: String, trim: true, maxlength: 120, default: "" },
    blocks: { type: [blockSchema], default: [] },
  },
  { timestamps: true },
);

const PageContent = mongoose.model("PageContent", pageSchema);
export default PageContent;