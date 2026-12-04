import Navbar from "../../Components/Navbar/Navbar";
import Card from "../../Components/Card/Card"
import { useEffect, useState } from "react";
import axios from "axios";
import "../Categories/Categories.css"
import { Container } from "react-bootstrap";
import Catecard from "../../Components/CateCard/Catecard";

export default function Categoris() {
  const [card, setCard] = useState([])

  useEffect(() => {
    axios.get("http://localhost:5000/watches")
      .then(response => {
        setCard(response.data)
      })
      .catch((error) => {
        // console.log(error)
      })
  }, [])


  return (
    <div>
      <Navbar />
      <Catecard />
      <hr className="luxury-line" />
      <Container>
        <div className="card-product">
          {
            card.map((data, index) =>
              <Card key={index}
                n={data} />
            )
          }
        </div>
      </Container>
    </div>
  )
}

