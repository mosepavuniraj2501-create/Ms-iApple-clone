import ReactDOM from "react-dom/client";
import "./style.css";


import Navbar from "./Component/Navbar";
import Subnav from "./Component/Subnav";
import Populer from "./Component/Populer";
import Productone from "./Component/Productone";
import Producttwo from "./Component/Producttwo";
import Productthree from "./Component/Productthree";
import ImageSlider from "./Component/ImageSlider";
import Content from "./Component/Content";
import Shop from "./Component/Shop";
import Footer from "./Component/Footer";


const root = ReactDOM.createRoot(document.getElementById("root"));


      root.render(
      <div>
        <Navbar></Navbar>
        <Subnav></Subnav>
        <Populer></Populer>
        <Productone></Productone>
        <Producttwo></Producttwo>
        <Productthree></Productthree>
        <ImageSlider></ImageSlider>
        <Content></Content>
        <Shop></Shop>
        <Footer></Footer>
      </div>
      )