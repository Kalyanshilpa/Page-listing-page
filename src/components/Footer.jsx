import React from "react";
import { Instagram, Linkedin } from "react-feather";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      {/* 🔹 Top Section */}
      <div className="footer-top">

        {/* Left */}
        <div className="newsletter">
          <h3>BE THE FIRST TO KNOW</h3>
          <p>Sign up for updates from metta muse.</p>

          <div className="subscribe">
            <input placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>
        </div>

        {/* Right */}
        <div className="contact">
          <h4>CONTACT US</h4>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>

          <h4>CURRENCY</h4>
          <p>🇺🇸 USD</p>
        </div>

      </div>

      <hr />

      {/* 🔹 Bottom Section */}
      <div className="footer-bottom">

        <div>
          <h4>mettà muse</h4>
          <p>About Us</p>
          <p>Stories</p>
          <p>Artisans</p>
          <p>Boutiques</p>
          <p>Contact Us</p>
        </div>

        <div>
          <h4>QUICK LINKS</h4>
          <p>Orders & Shipping</p>
          <p>Join/Login</p>
          <p>Payment & Pricing</p>
          <p>Return & Refunds</p>
          <p>FAQs</p>
        </div>

        <div>
          <h4>FOLLOW US</h4>
            <div className= "social-icons">
            <Instagram size={20} />
            <Linkedin size={20} />
            </div>
          
          <h4>ACCEPTS</h4>
          

     <div className="payment-icons">
     <img src="https://th.bing.com/th/id/R.fcd16a3389b7f88c4aa5539d33f50646?rik=XMDu%2bWhbTv9Z2Q&riu=http%3a%2f%2fpurepng.com%2fpublic%2fuploads%2flarge%2fpurepng.com-google-pay-gpay-logobrandlogobrand-logoiconssymbolslogosgoogle-681522937443muxmx.png&ehk=T0t7fG5EZDdrGrQa8NAjSkNLTbX4ACe%2fDS0EiktfW8g%3d&risl=&pid=ImgRaw&r=0"/>
     <img src="https://images.icon-icons.com/2429/PNG/512/mastercard_logo_icon_147265.png"/>
     <img src="https://tse4.mm.bing.net/th/id/OIP.4ZrqPTEErRAcJB_filblEgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"/>
     <img src="https://img.favpng.com/13/22/0/logo-american-express-cards-bank-insurance-png-favpng-dTeZFB0nXTzxrPHN9aVZaUns8.jpg"/>

        
      </div>
        </div>

      </div>

      <p className="copyright">
        Copyright © 2023 mettamuse. All rights reserved.
      </p>

    </footer>
  );
};

export default Footer;