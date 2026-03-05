import { useState } from 'react'

function FooterContainer1() {
  return <div className="footer-container1"></div>;
}
function FooterContainer2(props) {
  return <div className="footer-container2">{props.text}</div>;
}

function Footer() {
  return <div className="footer">
    <FooterContainer1 />
    <FooterContainer2 text="CPEITEL3"/>
    <FooterContainer2 text="IT3A"/>
    <FooterContainer1 />
  </div>;
}

export default Footer;