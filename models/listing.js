const mongoose = require("mongoose");
const review = require("./review");
const { ref, string } = require("joi");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  image: {
    url:String,
    filename:String
  },
  price: Number,
  location: String,
  country: String,
  reviews:[
    {
    type:Schema.Types.ObjectId,
    ref:"Review"
  }
],
owner:{
  type:Schema.Types.ObjectId,
  ref:"User"
}
});

// listingSchema.post("findOneAndDelete",async(listing)=>{
//   if(listing){
//     await Review.deleteMany({_id:{$in:listing.reviews}})
//   }
  
// })
listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
      console.log("Deleted Listing:", listing); // Debugging
      const reviewsToDelete = listing.reviews || [];
      if (reviewsToDelete.length > 0) {
          console.log("Deleting reviews:", reviewsToDelete); // Debugging
          await Review.deleteMany({ _id: { $in: reviewsToDelete } });
      }
  }
});


const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;


