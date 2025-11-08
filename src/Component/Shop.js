
      //create shop
      function Shop() {
  return (
    <>
    <style>
      {`
        .shop{
    
    padding:10px 200px;
    
}
.shop p{
    
    font-size: 12px;
    color: #756d6d;
}
.shop a{
    color: #0071e3;
}
.shop hr{
    margin-top: 20px;
    opacity: 0.6;
    border: solid 1px black;
}
        @media (max-width: 800px) {
            .shop{
    margin-top: 10px;
    padding: 30px 20px;
    
}
    .shop p{
    margin-top: 4px;
    font-size: 12px;
    color: #756d6d;
}
      
      `}
    </style>
      <div className="shop">
        <p>More ways to shop:<a href="https://www.apple.com/in/retail/"> Find an Apple Store </a> or <a href="https://locate.apple.com/in/en/">other retailer</a> near you. Or call <a href="tel:000800%C2%A0040%C2%A01966">000800 040 1966</a>.</p>
        <hr></hr>

      </div>
      </>
      )
}
export default Shop