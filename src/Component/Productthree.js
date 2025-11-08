// creat Productthree
function Productthree() {
  return (
      <>
    <style>
    {`
      
/* Style for Products */
.productsone{
    display: flex;
}
.watch{
    
    width: 50%;
    height: 650px;
    background-color: white;
    padding-right: 20px;
    padding-left: 20px ;
    padding-top: 0px;

    
}

.watchimg{
    
    height: 450px;
    width: 600px;
    

}
.watchcon h1{
    color: black;
    font-size: 30px;
    font-weight: 600;
    text-align: center;
    margin-top: 40px;
    
}
.watchpera{
    color: black;
    font-size: 20px;
    font-weight: 225;
    text-align: center;
}

.prodbtn{
    padding-top: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.prbtnone{
    color: white;
    background-color: #0071e3;
    padding: 10px 20px;
    border-radius: 25px;
    font-size: 20px;
}
.prbtntwo{
    color: #0071e3;
    border: solid 1px #0071e3;
    margin-left: 20px;
    padding: 10px 20px;
    border-radius: 25px;
    font-size: 20px;
}
    
    `}

    </style>

    <div className="productstwo">


      <div className="watch">
        <div className="watchcon">
          <h1>WATCH SERIES 11</h1>
          <h2 className="watchpera">The ultimate watch for a healthy life</h2>
        </div>
        <div className="prodbtn">
          <button className="prbtnone">Learn more</button>
          <button className="prbtntwo">Buy</button>
        </div>
        <img src="https://www.apple.com/v/macbook-air/w/images/overview/design/color/design_side_skyblue__dtyt9gw4nfiq_large.jpg" alt="" className="watchimg"></img>
      </div>

      <div className="ipad">
        <div className="ipadcon">
          <h1>iPad Pro</h1>
          <h2 className="ipadpera">The ultimate watch for a healthy life</h2>
        </div>
        <div className="prodbtn">
          <button className="prbtnone">Learn more</button>
          <button className="prbtntwo">Buy</button>
        </div>
        <img src="https://www.apple.com/v/iphone-17-pro/c/images/overview/product-viewer/initial__fo4stdzx5uy6_large.jpg" alt="" className="iwatchimg"></img>
      </div>



    </div>
    </>
  )
}
export default Productthree