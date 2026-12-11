import db from "./connection.js";

const result = await db.soups.deleteOne({name: "soup"});

console.log(result);