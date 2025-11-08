     //creat footer
      function Footer() {
  return (

    <>
      <style>
        {`
          .footer{
    
    padding:10px 200px;
    
}
.footer p{
    
    font-size: 12px;
    color: #756d6d;
}
.footer ul{
    
    font-size: 12px;
    color: #756d6d;
}

.footersub{
    display: flex;
    justify-content: space-between;
    
}
.footer ul{
    display: flex;
    margin-left: -100px;
}
            @media (max-width: 1000px) {
            .footer{
    margin-top: 10px;
    padding: 30px 20px;
    
}
    .footer p{
    margin-top: 4px;
    font-size: 8px;
    color: #756d6d;
    
}
    .footer ul{
    display: flex;
    margin-left: 10px;
}
      
        
        `}
      </style>

      <div className="footer">

        <div className="footersub">
          <p>Copyright © 2025 Apple Inc. All rights reserved.</p>
          <ul>
            <li><p>Privacy Policy  |</p></li>
            <li><p>  Terms of Use  |</p></li>
            <li><p>  Sales Policy |</p></li>
            <li><p>  Legal  |</p></li>
            <li><p>  Site Map  |</p></li>
          </ul>
          <p className="in">India</p>
        </div>
      </div>
      </>
      )
}
export default Footer