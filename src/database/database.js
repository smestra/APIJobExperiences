import mongoose from "mongoose";

const getConnection = () => {
  return mongoose.connection;
};

export { getConnection };
