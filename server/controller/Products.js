const pool = require("../utils/db.js");

const getProducts = async (req, res) => {
  try {
    const sql = "SELECT * FROM products";
    const [data] = await pool.query(sql);
    res.json(data);
  } catch (err) {
    res.send(err);
  }
};

const postProduct = async (req, res) => {
  try {
    const { p_name, p_desc, p_qnty, p_price } = req.body;

    const sql =
      "INSERT INTO products(p_name,p_desc,p_qnty,p_price) VALUES(?,?,?,?)";

    const values = [p_name, p_desc, p_qnty, p_price];

    await pool.query(sql, values);
    res.json({ message: "Successfully Inserted" });
  } catch (err) {
    res.send(err);
  }
};

const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const sql = "DELETE FROM products WHERE id=?";

    await pool.query(sql, [id]);
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.send(err);
  }
};

module.exports = { getProducts, postProduct, deleteProduct };
