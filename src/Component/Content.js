//Create Content
function Content() {
    return (

        <>
            <style>
                {`
                
.content{
    margin-top: 20px;
    padding: 30px 200px;
    
}
.content p{
    margin-top: 10px;
    font-size: 12px;
    color: #756d6d;
}

.content hr{
    margin-top: 20px;
    opacity: 0.6;
    border: solid 1px black;
}
    @media (max-width: 800px) {
            .content{
    margin-top: 10px;
    padding: 30px 20px;
    
}
    .content p{
    margin-top: 4px;
    font-size: 12px;
    color: #756d6d;
}
          }
            
            
            `}

            </style>

            <div className="content">
                <p>◊Instant cashback is available with the purchase of an eligible product with qualifying American Express, Axis Bank and ICICI Bank cards only. Minimum transaction value of ₹10001 applies. Click here to see instant cashback amounts and eligible devices. Instant cashback is available for up to two orders per rolling 90-day period with an eligible card. Card eligibility is subject to terms and conditions between you and your card issuer. Total transaction value is calculated after any trade-in credit or eligible discount is applied. Any subsequent order adjustment(s) or cancellation(s) may result in instant cashback being recalculated, and any refund may be adjusted to account for instant cashback clawback; this may result in no refund being made to you. Offer may be revised or withdrawn at any time without any prior notice. Additional terms apply. Instant cashback is not available to business customers and cannot be combined with Apple Store for Education or Corporate Employee Purchase Plan pricing. Multiple separate orders cannot be combined for instant cashback.</p>
                <p>‡No Cost EMI is available with the purchase of an eligible product made using qualifying cards on 3- or 6-month tenures from most leading card issuers. Monthly pricing is rounded to the nearest rupee. Exact pricing will be provided by your card issuer, subject to your card issuer’s terms and conditions. Minimum order spend applies as per your card issuer’s threshold. No Cost EMI is not available to business customers and cannot be combined with Apple Store for Education or Corporate Employee Purchase Plan pricing. Card eligibility is subject to terms and conditions between you and your card issuer. Offer may be revised or withdrawn at any time without any prior notice. Terms apply.</p>
                <p>1. Testing conducted by Apple in July 2025 using AirPods Pro 3 paired with iPhone 16 with pre-release AirPods firmware and iOS 26. Noise reduction was tested in accordance with IEC 60268-24. Comparison made against the best-selling wireless in-ear headphones commercially available at the time of testing. Performance depends on device settings, environment and many other factors</p>
                <p>A subscription is required for Apple TV+.</p>
                <p>Features are subject to change. Some features, applications and services may not be available in all regions or all languages.</p>
                <hr></hr>
            </div>
        </>
    )
}
export default Content