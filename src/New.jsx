import Card from "react-bootstrap/Card";
import banner from "./assets/menu1.jpg";
import banner1 from "./assets/menu1.jpg";
import banner2 from "./assets/menu2.jpg";
import banner3 from "./assets/menu3.jpg";
import banner4 from "./assets/menu4.jpg";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function New() {
  const newLists = [
    {
      id: 1,
      title:
        "Woman bakes expletive-laden pies to ‘get a rise’ out of her grandmother in annual tradition",
      description:
        "“What started as a means to get a rise out of my Grammy has snowballed into a weird family tradition,” wrote Jess Lydon.",
      images: banner,
    },
    {
      id: 2,
      title:
        "Martha Stewart shows off her 30 pies after canceled Thanksgiving dinner plans",
      description:
        "Queen of Thanksgiving Martha Stewart may not be hosting a turkey dinner this year but fret not, she will still be celebrating with literally 30 pies.",
      images: banner1,
    },
    {
      id: 3,
      title: "Burger King is testing a new breakfast sandwich",
      description: "This is a win for the flatbread fans.",
      images: banner2,
    },
    {
      id: 4,
      title: "Popeyes permanently adds chicken wings to its menu",
      description: "And you can get ’em in five different flavors.",
      images: banner3,
    },
    {
      id: 5,
      title: "Top salmon with a sizzling mix of aromatics and spices",
      description:
        "Tadka is a ubiquitous South Asian technique that adds a dramatic last-minute coat of flavor.",
      images: banner4,
    },
    {
      id: 6,
      title: "80 Christmas dinner ideas for the ultimate holiday feast",
      description:
        "Build the perfect Christmas menu with these delicious recipes.",
      images: banner2,
    },
    {
      id: 7,
      title: "How to make the easiest prime rib roast for the holidays",
      description:
        "Use these tips and tricks to make a juicy and amazingly delicious prime rib roast.",
      images: banner3,
    },
    {
      id: 8,
      title: "Turn leftover turkey into a flavorful Waldorf salad",
      description:
        "This light, bright turkey salad is the best post-Thanksgiving lunch.",
      images: banner4,
    },
  ];

  return (
    <>
      <h1 style={{ color: "red" }}>New Category</h1>

      <Container className="py-2 px-2" style={{ display: "inline-block" }}>
        <Row md={3} lg={4} className="gx-8 gy-5">
          {newLists.map((item) => (
            // dùng key để react nhận diện từng phần tử
            <Col key={item.id}>
              <Card className="h-100" style={{ width: "100%" }}>
                <Card.Img variant="top" src={item.images} alt={item.title} />
                <Card.Body>
                  <Card.Title className="fs-6">{item.title}</Card.Title>
                  <Card.Text>{item.description}</Card.Text>
                  <a href="#">{item.description}</a>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}

export default New;
