function Subnav() {
  return (
    <>
      <style>
        {`
        /* style for SubNav */
        .subnav {
          background-color: #1C1C1D;
          padding: 15px;
          color: white;
          text-align: center;
        }

        .subnav a {
          color: blue;
        }

        /* Responsive font size for mobile view */
        @media (max-width: 600px) {
          .subnav h3 {
            font-size: 14px;
          }
        }
        `}
      </style>

      <div className="subnav">
        <h3>
          Get up to ₹10000 instant cashback on your favourite products with eligible cards.◊ Plus up to 6 months of No Cost EMI.‡{' '}
          <a href="https://www.apple.com/in/store">Shop</a>
        </h3>
      </div>
    </>
  );
}
export default Subnav;
