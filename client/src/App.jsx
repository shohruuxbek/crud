import { useEffect } from "react";
import { useState } from "react";

function App() {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");






  const getProducts = () => {
    fetch("http://localhost:4001/get_all_products", {

      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((datas) => setData(datas))
      .catch((error)=> console.log(error.message) );
      

   };

   function addProduct(e) {
    e.preventDefault()
    fetch("http://localhost:4001/add_product", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: name,
      price
    })
  }).then((res) => res.json())
      .then((datas) => alert(datas.message)
      )
      .catch((error)=> console.log(error.message) );
      
  }


  useEffect(() => {
  getProducts();
  }, [addProduct]);

  return ( 
  <div className="container">
    <h1>Add Product</h1>
    <form className="form" onSubmit={addProduct}>
      <input type="text"
        className="title-input"
        placeholder="title...."
        value={name}
        onChange={(e) => setName(e.target.value)}

      />
      <input type="text" className="input-price" placeholder="price...." value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button type="submit" className="form-btn">Sumbit</button>
    </form>
    <h1>Products list</h1>
    <ol className="products-box">
      {data.length > 0 &&
        data.map((item, idx) => (
          <li className="list" key={idx}>
            <div className="text-box">
              <h4 className="title">{item.title}</h4>
              <p className="price">{item.price}</p>

            </div>
            <div className="btn-box">
              <button className="btn-edit">Edit</button>
              <button className="btn-delete">Delete</button>
            </div>
          </li>

        ))
      }
    </ol>
  </div>
   )

}


export default App
