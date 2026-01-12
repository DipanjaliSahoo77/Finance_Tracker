import mysql from "mysql2/promise";

export const db = mysql.createPool({
host:"localhost",
user:"root",
password:"Dipa@7735",
database:"finance_tracker",
});
