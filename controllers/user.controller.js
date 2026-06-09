const connection = require("../db");

// CREATE USER
exports.createUser = (req, res) => {
const { name, email, phone } = req.body;


const sql =
    "INSERT INTO users (name,email,phone) VALUES (?,?,?)";

connection.query(
    sql,
    [name, email, phone],
    (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.send("User Added Successfully");
    }
);


};

// GET ALL USERS
exports.getUsers = (req, res) => {


connection.query(
    "SELECT * FROM users",
    (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    }
);


};

// DELETE USER
exports.deleteUser = (req, res) => {


const id = req.params.id;

connection.query(
    "DELETE FROM users WHERE id=?",
    [id],
    (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.send("User Deleted Successfully");
    }
);


};
