import mongoose from "mongoose";
import "dotenv/config";

export const connectDb = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/bgremover`);
    console.log("successfully connected to database");
  } catch (e) {
    console.log(
      "connection failed with mongodb due to some error: ",
      e.message,
    );
  }
};
