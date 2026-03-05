function BodyContainer() {
  return <div className="body-container"></div>;
}

function BodyContainer2Content() {
  return <div className="body-container2-content"></div>;
}

function BodyContainer2() {
  return <div className="body-container2">
    <BodyContainer2Content />
    <BodyContainer2Content />
  </div>;
}

function Body() {
  return <div className="body">
    <BodyContainer />
    <BodyContainer2 />
  </div>;
}

export default Body;