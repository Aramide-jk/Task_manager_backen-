const { MongoClient, ObjectId } = require("mongodb");

const connectionURL = "mongodb://127.0.0.1:27017"; // MongoDB connection URL
const databaseName = "task-manager";

const mongoose = require("mongoose");

console.log(mongoose.version);

const id = new ObjectId();
console.log(id);
console.log(id.getTimestamp());

const connectDB = async () => {
  const client = new MongoClient(connectionURL);

  try {
    console.log("🔁 Connecting to MongoDB...");

    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db(databaseName);
    //findone
    // const user = await db
    //   .collection("users")
    //   .findOne({ _id: new ObjectId("687e54955efe27e4c06f919") });
    // console.log("👀 Found user: ", user);

    ///find
    // const users = await db.collection("users").find({ age: 30 }).toArray();
    // console.log("👀 Found users: ", users);

    ///inserOne
    // const result = await db.collection("users").insertOne({
    //   name: "Aramide",
    //   age: 28,
    //   status: "single",
    // });
    //InserMany
    // const result = await db.collection("users").insertMany([
    //   {
    //     firstname: "Aramide",
    //     age: 28,
    //     status: "single",
    //   },
    //   { lastname: "kolawole", age: 20, status: "married" },
    //   {
    //     name: "jamiu",
    //     age: 30,
    //     status: "married",
    //   },
    // ]);

    ////create task collection

    // const result = await db.collection("tasks").insertMany([
    //   {
    //     description: "Task 1",
    //     completed: false,
    //   },
    //   {
    //     description: "Task 2",
    //     completed: false,
    //   },
    //   {
    //     description: "Task 3",
    //     completed: true,
    //   },
    // ]);
    // console.log("✅ User inserted successfully:", result.insertedId);
    // // challeng

    // const lastTaskWithId = await db
    //   .collection("tasks")
    //   .findOne({ _id: new ObjectId("687e95d92a638c78593b4253") });
    // console.log("👀 Last task: ", lastTaskWithId);

    // const complateTask = await db
    //   .collection("tasks")
    //   .find({ completed: true })
    //   .toArray();
    // console.log("👀 Complate task: ", complateTask);
    //
    // Update
    // const updatePromise = await db.collection("users").updateOne(
    //   { _id: new ObjectId("687e54955efe27e4c06f919d") },
    //   {
    //     $set: {
    //       name: "kunle",
    //     },
    //   }
    // );
    // updatePromise.modifiedCount;
    // console.log("✅ User updated successfully", updatePromise.modifiedCount);

    // update many
    const updateMany = await db
      .collection("tasks")
      .updateMany({ completed: false }, { $set: { completed: true } });
    updateMany.modifiedCount;
    console.log("✅ User updated successfully", updateMany.modifiedCount);

    // delete many
    const deleteMany = await db.collection("users").deleteMany({ age: 28 });
    console.log("✅ User deleted successfully", deleteMany.deletedCount);

    // delete one
    const deleteOne = await db
      .collection("users")
      .deleteOne({ lastname: "kolawole" });
    console.log("✅ User deleted successfully", deleteOne.deletedCount);
  } catch (error) {
    console.error("❌ Error during DB operation:", error.message);
  } finally {
    // await client.close();
    console.log("🔒 MongoDB connection closed");
  }
};

connectDB();
