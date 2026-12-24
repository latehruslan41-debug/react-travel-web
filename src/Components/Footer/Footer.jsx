import React from "react";
import footerCSS from "./../Footer/Footer.module.css";

function Footer() {
  return (
    <div className={`${footerCSS.footer_wrapper} section`}>
      <div className={footerCSS.footer_links}>
        <h3>Our Company</h3>
        <a href="#">Company</a>
        <a href="#">About</a>
        <a href="#">Careers</a>
        <a href="#">New and Blogs</a>
      </div>
      <div className={footerCSS.footer_links}>
        <h3>Ouick Links</h3>
        <a href="#">Company</a>
        <a href="#">About</a>
        <a href="#">Careers</a>
        <a href="#">New and Blogs</a>
      </div>
    </div>
  );
}

export default Footer;
