// creat Producttwo
function Producttwo() {
  return (
    <>
    <style>
      {`
      .productstwo{
    display: flex;
}
        /* producte ipad */



.ipad{
    
    width: 50%;
    height: 650px;
    background-color: black;
    padding-right: 20px;
    padding-left: 60px ;
    padding-top: 0px;
    margin-top: 10px;
    margin-right:10px ;
    
}

.ipadimg{
    
    height: 450px;
    width: 600px;
    
    

}
.ipadcon h1{
    color: white;
    font-size: 30px;
    font-weight: 600;
    text-align: center;
    margin-top: 40px;
    
}
.ipadpera{
    color: white;
    font-size: 20px;
    font-weight: 225;
    text-align: center;
}
      
      `}
    </style>

    <div className="productstwo">
      <div className="ipad">
        <div className="ipadcon">
          <h1>iPad Pro</h1>
          <h2 className="ipadpera">The ultimate watch for a healthy life</h2>
        </div>
        <div className="prodbtn">
          <button className="prbtnone">Learn more</button>
          <button className="prbtntwo">Buy</button>
        </div>
        <img src="https://www.apple.com/v/apple-watch-se-3/b/images/overview/contrast/contrast_s11__mcdrf3gvunmq_large.png" alt="" className="iwatchimg"></img>
      </div>

      <div className="watch">
        <div className="watchcon">
          <h1>WATCH SERIES 11</h1>
          <h2 className="watchpera">The ultimate watch for a healthy life</h2>
        </div>
        <div className="prodbtn">
          <button className="prbtnone">Learn more</button>
          <button className="prbtntwo">Buy</button>
        </div>
        <img src="https://www.apple.com/v/airpods-pro/q/images/overview/battery/case__b87ou7jna9de_large.png" alt="" className="watchimg"></img>
      </div>





    </div>
    </>
  )
}

export default Producttwo