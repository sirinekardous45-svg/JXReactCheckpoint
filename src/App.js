import React from "react";
import { Card, Container } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

// ← غيّري الاسم حسب حاجتك
const firstName = "Syrine";

function App() {
  return (
    <Container className="mt-5 d-flex flex-column align-items-center">
      <Card style={{ width: "18rem", boxShadow: "0 4px 10px rgba(0,0,0,0.2)" }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>{" "}
      </Card>
      <h3 className="mt-3">Hello, {firstName ? firstName : "there!"} </h3>
      {firstName && (
        <img
          src="https://cdn-icons-png.flaticon.com/512/219/219969.png"
          alt="profile"
          width="100"
          style={{ marginTop: "10px" }}
        />
      )}{" "}
    </Container>
  );
}

export default App;
