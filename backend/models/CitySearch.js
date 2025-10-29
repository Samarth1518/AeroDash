import mongoose from "mongoose"

// Schema for storing searched cities
const citySearchSchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
    trim: true,
  },
  searchedAt: {
    type: Date,
    default: Date.now,
  },
})

// Create index to ensure city names are unique
citySearchSchema.index({ city: 1 }, { unique: true })

const CitySearch = mongoose.model("CitySearch", citySearchSchema)

export default CitySearch
