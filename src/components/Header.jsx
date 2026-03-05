import { useState } from 'react'

function HeaderContainer() {
  return <div className="header-container"></div>;
}

function HeaderContainer2() {
  return <div className="header-container2">
    <HeaderContainer2Content name="Brian"/>
    <HeaderContainer2Content name="Mendoza"/>
  </div>;
}

function HeaderContainer2Content(props) {
  return <div className="header-container2-content">{props.name}</div>;
}

function Header() {
  return <div className="header">
    <HeaderContainer />
    <HeaderContainer2 />
    <HeaderContainer />
  </div>;
}

export default Header;