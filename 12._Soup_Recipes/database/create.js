import db from "./connection.js";

const result = await db.soups.insertOne({ name:"soup" });

console.log(result);