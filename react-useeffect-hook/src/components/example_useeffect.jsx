import { useEffect, useState } from "react";
import axios from "axios";

export function Example_useEffect() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [select, setSelect] = useState("All");
  
  const fetchProduct = async () => {
    if (select === "All") {
      try {
        const res = await axios.get("https://dummyjson.com/products");
        for (const v of res.data.products) {
          if (!category.includes(v.category)) {
            category.push(v.category);
          }
        }
        setCategory(category);
        setProducts(res.data.products);
      } catch (error) {
        console.log(error);
      }
    } else {
      try {
        const res = await axios.get(
          `https://dummyjson.com/products/category/${select}`
        );
        setProducts(res.data.products);
      } catch (error) {
        console.log(error);
      }
    }
  };

  useEffect(() => {
    console.log("useEffect");
    fetchProduct();
  }, [select]); //effect function re triggers based on select value
  // console.log(category)
  return (
    <div>
      <p id="para">Example useEffect</p>
      <select onChange={(e) => setSelect(e.target.value)}>
        <option value="All">All</option>
        {category.map((ele) => (
          <option value={ele}> {ele}</option>
        ))}
      </select>
      {products.length > 0 ? (
        products.map((item) => (
          <div key={item.id} style={{ border: "1px solid red" }}>
            <p>{item.title}</p>
            <p>{item.category}</p>
          </div>
        ))
      ) : (
        <p>loading...</p>
      )}
    </div>
  );
}

// import { useEffect, useState } from "react";
// import axios from "axios";

// export function Example_useEffect() {
//   const [products, setProducts] = useState([]);
//   const [category, setCategory] = useState([]);
//   const [select, setSelect] = useState("All");

//   useEffect(() => {
//     const fetchProduct = async () => {
//       if (select === "All") {
//         try {
//           const res = await axios.get("https://dummyjson.com/products");
//           const uniqueCategories = [
//             ...new Set(res.data.products.map((v) => v.category)),
//           ];
//           setCategory(uniqueCategories);
//           setProducts(res.data.products);
//         } catch (error) {
//           console.log(error);
//         }
//       } else {
//         try {
//           const res = await axios.get(
//             `https://dummyjson.com/products/category/${select}`
//           );
//           setProducts(res.data.products);
//         } catch (error) {
//           console.log(error);
//         }
//       }
//     };

//     console.log("useEffect");
//     fetchProduct();
//   }, [select]);

//   return (
//     <div>
//       <p id="para">Example useEffect</p>

//       <select value={select} onChange={(e) => setSelect(e.target.value)}>
//         <option value="All">All</option>
//         {category.map((ele) => (
//           <option key={ele} value={ele}>
//             {ele}
//           </option>
//         ))}
//       </select>

//       {products.length > 0 ? (
//         products.map((item) => (
//           <div key={item.id} style={{ border: "1px solid red" }}>
//             <p>{item.title}</p>
//             <p>{item.category}</p>
//           </div>
//         ))
//       ) : (
//         <p>loading...</p>
//       )}
//     </div>
//   );
// }