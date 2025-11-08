import { useState } from 'react';

function Navbar() {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    'Store', 'Mac', 'iPad', 'iPhone', 'Watch',
    'AirPods', 'TV & Home', 'Entertainment', 'Accessories', 'Support'
  ];

  return (
    <>
      <style>
        {`
          .navbar {
            background-color: #363434;
            padding: 10px 20px;
            position: sticky;
            top: 0;
            z-index: 100;
             display: flex;
    justify-content:space-evenly;
    align-items:center;

            
          }

          .navlist {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 20px;
            list-style: none;
            margin: 0;
            padding: 0;
            color: white;
            
          }

          .navlist li {
            padding: 8px 12px;
            cursor: pointer;
          }

          .navlist img {
            width: 30px;
            height: auto;
          }

          .hover-section {
            position: absolute;
            top: 60px;
            left: 0;
            width: 100%;
            height: 400px;
            background-color: #222;
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 24px;
            z-index: 50;
          }

          .hamburger {
            display: none;
            flex-direction: column;
            gap: 5px;
            cursor: pointer;
          }

          .hamburger div {
            width: 25px;
            height: 3px;
            background-color: white;
          }

          .mobile-menu {
            position: fixed;
            top: 0;
            right: ${menuOpen ? '0' : '-400px'};
            width: 400px;
            height: 100vh;
            background-color: #222;
            color: white;
            padding: 20px;
            transition: right 0.3s ease;
            z-index: 200;
          }

          .mobile-menu .close-btn {
            font-size: 24px;
            cursor: pointer;
            margin-bottom: 20px;
            text-align: right;
          }

          .mobile-menu ul {
            list-style: none;
            padding: 0;
            margin: 0;
          }

          .mobile-menu li {
            padding: 15px 0;
            border-bottom: 1px solid #444;
            font-size: 18px;
          }

          @media (max-width: 600px) {
            .navlist {
              display: none;
            }

            .hamburger {
              display: flex;
            }
          }
        `}
      </style>

      <div className="navbar" onMouseLeave={() => setHoveredItem(null)}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <img
            src="https://th.bing.com/th/id/R.b81ab549215b3c1ac2946d5f6b5de030?rik=Y9yi6IBQPmUu2w&riu=http%3a%2f%2fwww.pngmart.com%2ffiles%2f1%2fApple-Logo-PNG-Transparent-Image-245x279.png&ehk=jsBf9WjuL6ufA%2fvGwaseSHsMjaBUmsdSohyEEpOaHsQ%3d&risl=&pid=ImgRaw&r=0"
            alt="Apple"
            style={{ width: '30px' }}
          />

          <div className="hamburger" onClick={() => setMenuOpen(true)}>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>

        <ul className="navlist">
          {navItems.map((item, index) => (
            <li key={index} onMouseEnter={() => setHoveredItem(item)}>
              {item}
            </li>
          ))}
          <li>
            <img src="https://icon-library.com/images/search-icon-transparent-background/search-icon-transparent-background-8.jpg" alt="Search" />
          </li>
          <li>
            <img src="https://static.vecteezy.com/system/resources/previews/000/422/881/original/shopping-bag-icon-vector-illustration.jpg" alt="Bag" />
          </li>
        </ul>

        {hoveredItem && (
          <div className="hover-section">
            {hoveredItem} Section Content
          </div>
        )}

        <div className="mobile-menu">
          <div className="close-btn" onClick={() => setMenuOpen(false)}>✕</div>
          <ul>
            {navItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Navbar;
