// import logoimg from "../assets/images/logo.png";
// import img1 from "../assets/images/ad-image-1.png";
// import data from "../assets/data/fakedata.json"


// export const Media = () => {
//     console.log(data)

//   return (
//     <>
//       <p>media</p>
//       <img src={logoimg} alt="logo" />
//       <img src={img1} alt="logo" />
//       <img src="user.png" alt="" />
//       <img src="vite.svg" alt="" />
//       <img src="product-thumb-1.png" alt="" />
//      {data.map((element, index)=><div key={index}><p>{element.name} {element.class}</p></div>)}
//     </>
//   );
// };

import logoimg from "../images/logo.png";
import img1 from "../images/ad-image-1.png";
import userImg from "../images/user.png";
import productThumb1 from "../images/product-thumb-1.png";
import viteLogo from "../assets/vite.svg";
import data from "../assets/data/fakedata.json";

export const Media = () => {
  console.log(data);

  return (
    <>
      <p>media</p>
      <img src={logoimg} alt="logo" />
      <img src={img1} alt="ad image" />
      <img src={userImg} alt="user" />
      <img src={viteLogo} alt="vite" />
      <img src={productThumb1} alt="product thumbnail" />

      {Array.isArray(data) &&
        data.map((element, index) => (
          <div key={index}>
            <p>
              {element.name} {element.class}
            </p>
          </div>
        ))}
    </>
  );
};