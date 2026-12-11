import db from "./connection.js";

const result = await db.soups.updateOne({name:"soup"}, {$set: {name: "soupy"}});

console.log(result);