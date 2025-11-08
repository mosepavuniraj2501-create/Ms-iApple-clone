function Populer() {
  return (
    <>
      <style>
        {`
          /* style for Populer */
.iphone, .iphoneair, .macbook {
  width: 100%;
  padding-top: 20px;
}

.iphone {
  height: 650px;
  background-color: black;
  padding-right: 180px;
  padding-left: 160px;
}

.iphoneimg {
  height: 200px;
  width: 100%;
  margin-top: 200px;
}

.iphcon h1 {
  color: white;
  font-size: 60px;
  font-weight: 600;
  text-align: center;
}

.iphpera {
  color: white;
  font-size: 40px;
  font-weight: 450;
  text-align: center;
}

.btn {
  padding-top: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.btnone {
  color: white;
  background-color: #0071e3;
  padding: 10px 20px;
  border-radius: 25px;
  font-size: 20px;
}

.btntwo {
  color: #0071e3;
  border: solid 1px #0071e3;
  margin-left: 20px;
  padding: 10px 20px;
  border-radius: 25px;
  font-size: 20px;
}

.iphoneair {
  height: 650px;
  background-color: white;
}

.iphoneairimg {
  height: 450px;
  width: 100%;
  margin-top: 50px;
}

.iphaircon h1 {
  color: black;
  font-size: 60px;
  font-weight: 600;
  text-align: center;
}

.iphairpera {
  color: black;
  font-size: 40px;
  font-weight: 450;
  text-align: center;
}

.macbook {
  height: 1000px;
  background-color: black;
  padding-right: 180px;
  padding-left: 160px;
}

.macimg {
  height: 600px;
  width: 100%;
  margin-top: 50px;
}

.maccon {
  color: white;
  font-size: 60px;
  font-weight: 600;
  text-align: center;
  margin-top: 100px;
}

.macpera {
  color: white;
  font-size: 40px;
  font-weight: 450;
  text-align: center;
}

/* Responsive styles for mobile view */
@media (max-width: 600px) {
  .iphcon h1,
  .iphaircon h1,
  .maccon {
    font-size: 32px;
  }

  .iphpera,
  .iphairpera,
  .macpera {
    font-size: 20px;
  }

  .iphoneimg {
    height: 120px;
    margin-top: 100px;
  }

  .iphoneairimg {
    height: 250px;
    margin-top: 30px;
  }

  .macimg {
    height: 300px;
    margin-top: 30px;
  }

  .btnone,
  .btntwo {
    font-size: 16px;
    padding: 8px 16px;
  }

  .iphone,
  .macbook {
    padding-left: 20px;
    padding-right: 20px;
  }
}
        `}
      </style>

      {/* JSX content remains unchanged */}
      <div>
        {/* iPhone 17 Pro Section */}
        <div className="iphone">
          <div className="iphcon">
            <h1>iPhone 17 Pro</h1>
            <h2 className="iphpera">All out Pro</h2>
          </div>
          <div className="btn">
            <button className="btnone">Learn more</button>
            <button className="btntwo">Buy</button>
          </div>
          <img src="https://www.apple.com/newsroom/images/2025/09/apple-unveils-iphone-17-pro-and-iphone-17-pro-max/article/Apple-iPhone-17-Pro-camera-close-up-250909_big.jpg.large_2x.jpg" alt="" className="iphoneimg" />
        </div>

        {/* iPhone Air Section */}
        <div className="iphoneair">
          <div className="iphaircon">
            <h1>iPhone Air</h1>
            <h2 className="iphairpera">The thinnest iphone ever With the power of pro inside.</h2>
          </div>
          <div className="btn">
            <button className="btnone">Learn more</button>
            <button className="btntwo">Buy</button>
          </div>
          <img src="https://www.apple.com/v/iphone-air/c/images/overview/design/hero_design__xv9gyjqhdiai_large.jpg" alt="" className="iphoneairimg" />
        </div>

        {/* MacBook Pro Section */}
        <div className="macbook">
          <div>
            <h1 className="maccon">MacBook Pro 14"</h1>
            <h2 className="macpera">Supercharged by M5</h2>
          </div>
          <div className="btn">
            <button className="btnone">Learn more</button>
            <button className="btntwo">Buy</button>
          </div>
          <img src="https://www.apple.com/v/macbook-pro/au/images/overview/artificial-intelligence/ai_apple_intelligence_mac__gdp94bdth9qy_large.jpg" alt="" className="macimg" />
        </div>
      </div>
    </>
  );
}
export default Populer;
