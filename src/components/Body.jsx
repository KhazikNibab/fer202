import Image from "react-bootstrap/Image";
// Import a specific image file from the assets folder
import banner from "../assets/pizza5.jpg";
import banner1 from "../assets/menu1.jpg";
import banner2 from "../assets/menu2.jpg";
import banner3 from "../assets/menu3.jpg";
import banner4 from "../assets/menu4.jpg";
import banner5 from "../assets/pizza1.jpg";
import banner6 from "../assets/pizza2.jpg";

import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";

function Body() {
  return (
    <>
      <Image src={banner} alt="Menu banner" fluid />

      <Container>
        <Row className="g-4 justify-content-center text-center">
          <Col md={2}>
            <Image
              src={banner1}
              alt="Menu 1"
              roundedCircle
              className="menu-thumb"
            />
          </Col>
          <Col md={2}>
            <Image
              src={banner2}
              alt="Menu 2"
              roundedCircle
              className="menu-thumb"
            />
          </Col>
          <Col md={2}>
            <Image
              src={banner3}
              alt="Menu 3"
              roundedCircle
              className="menu-thumb"
            />
          </Col>
          <Col md={2}>
            <Image
              src={banner4}
              alt="Menu 4"
              roundedCircle
              className="menu-thumb"
            />
          </Col>
          <Col md={2}>
            <Image
              src={banner5}
              alt="Pizza 1"
              roundedCircle
              className="menu-thumb"
            />
          </Col>
          <Col md={2}>
            <Image
              src={banner6}
              alt="Pizza 2"
              roundedCircle
              className="menu-thumb"
            />
          </Col>
        </Row>
      </Container>
      <h1 style={{ color: "red", fontSize: "20px" }}>This is Home Page</h1>
    </>
  );
}

export default Body;
