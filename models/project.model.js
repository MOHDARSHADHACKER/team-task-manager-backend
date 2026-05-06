const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: String,

    // 🔥 PROJECT OWNER (ADMIN)
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    // 🔥 TEAM MEMBERS
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
      }
    ]

  },
  { timestamps: true }
);

module.exports = mongoose.model("projects", projectSchema);