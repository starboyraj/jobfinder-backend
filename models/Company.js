import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
  name: String,
  description: String,
  email: String,
  jobsPosted: [{ type: mongoose.Schema.Types.ObjectId, ref: "Job" }],
});

const Company = mongoose.model("Company", companySchema);

export default Company;
