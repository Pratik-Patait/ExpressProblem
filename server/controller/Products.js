const pool= require("./utils/db.js")

const getProducts= (req,res)=>{
    const sql= "SELECT * FROM products";

    pool.query(sql,(err,data)=>{
        if(err)
        {
        return res.send(err)
        }res.json(data);
    });
};

const postProduct=(req,res)=>{

    const {p_name,p_desc,p_qnty,p_price}= req.body;
    
    const sql ="INSERT INTO products(p_name,p_desc,p_qnty,p_price) VALUES(?,?,?,?)";

    const values=[p_name,p_desc,p_qnty,p_price];

    pool.query(sql,values,(err,data)=>{
        if(err) return send(err);
        return  res.json({message:"Successfully Inserted"});
    });
};

const deleteProduct=(req,res)=>{
    const id =req.params.id;
    const sql = "DELETE FROM services WHERE id=?";

  pool.query(sql, [serviceId], (err) => {
    if (err) return res.send(err);
    return res.json({ message: "Service deleted successfully" });
  });
};

module.exports ={getProducts,postProduct,deleteProduct};