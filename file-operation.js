import dotenv from "dotenv";
dotenv.config();
import fs from "fs";

const FILENAME = process.env.FILENAME;
console.log(FILENAME);

const writeStream = fs.createWriteStream(FILENAME, {
  encoding: "utf8",
});

writeStream.on("error", (err) => {
  console.log("Ошибка при записи файла", err);
});
writeStream.on("finish", () => {
  console.log("Запись завершена");
});
writeStream.write("Запись через поток");
writeStream.end();
