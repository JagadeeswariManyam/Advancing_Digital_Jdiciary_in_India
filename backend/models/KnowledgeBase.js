const mongoose = require("mongoose");

const knowledgeBaseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Constitution Articles",
        "Bharatiya Nyaya Sanhita",
        "Bharatiya Nagarik Suraksha (BNSS)",
        "Bharatiya Sakshya Adhiniyam (BSA)",
        "BNSS",
        "BSA",
        "Consumer Protection Act",
        "Right to Information (RTI)",
        "RTI Act",
        "IPC History",
        "Cyber Laws",
        "Intellectual Property",
        "Insolvency & Bankruptcy (IBC)",
        "Real Estate (RERA)",
        "Arbitration & ADR",
        "Motor Vehicle Act",
        "Motor Vehicles & Claims",
        "Domestic Violence Act",
        "POSH Act",
        "Labour Laws",
        "Labor & Employment Law",
        "Income Tax",
        "GST",
        "Environmental Laws",
        "Company Law",
        "Corporate Law",
        "Contract Law",
        "Civil Procedure Code",
        "Law of Torts",
        "Human Rights Law",
        "Administrative Law",
        "Competition Law",
        "Insurance Law",
        "Maritime Law",
        "Municipal Governance",
        "Juvenile & Child Rights",
        "Family Laws",
        "Family & Matrimonial Law",
        "Women Protection Laws",
        "Children Protection Laws",
        "Senior Citizen Laws",
        "Property Laws",
        "Banking Laws",
        "Banking & Financial Regulations",
        "Education Laws",
        "Medical Laws",
        "Medical & Healthcare Laws",
        "Election Laws",
        "Digital Personal Data Protection Act",
        "Supreme Court Judgments",
        "Frequently Asked Questions",
        "Government Acts",
        "General Statutory Context",
        "Other",
      ],
    },
    content: {
      type: String,
      required: true,
    },
    summary: {
      type: String,
    },
    importantActs: [String],
    sections: [String],
    articles: [String],
    faqs: [
      {
        question: String,
        answer: String,
      },
    ],
    governmentReferences: [
      {
        title: String,
        url: String,
        description: String,
      },
    ],
    tags: [String],
    keywords: [String],
    publishedDate: {
      type: Date,
    },
    lastUpdated: {
      type: Date,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    viewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

// Index for full-text search
knowledgeBaseSchema.index({
  title: "text",
  content: "text",
  tags: "text",
  keywords: "text",
});

module.exports = mongoose.model("KnowledgeBase", knowledgeBaseSchema);
