import { react, useState, useEffect } from 'react';

import { getProducts } from "../services/productService";

function Effect() {

     const [products, setProduct] = useState([]);
     const [filterText, setFilterText] = useState("");

     useEffect(() => {
          const data = getProducts();
          setProduct(data);
     },
          []);

     console.log("filterText",  filterText);

     const filteredProducts = products.filter((p) => p.name.toLowerCase().includes(filterText.toLowerCase()));


     return (<div style={{ padding: "20px", fontFamily: "Arial" }}><h1>Use Effect Page</h1>

          <input type='text' placeholder="Search product..." value={filterText} onChange={(e) => setFilterText(e.target.value)} />
          <table style={{
               width: "100%",
               borderCollapse: "collapse",
               marginTop: "10px",
          }}>
               <thead>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Category</th>
               </thead>
               <tbody>
                    {filteredProducts.map((product) => (
                         <tr>
                              <td>{product.id}</td>
                              <td>{product.name}</td>
                              <td>{product.price}</td>
                              <td>{product.category}</td>
                         </tr>
                    ))}
               </tbody>
          </table></div>);
}


export default Effect;
