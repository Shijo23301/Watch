import Navbar from "../../Components/Navbar/Navbar";
import Card from "../../Components/Card/Card"
import { useEffect, useState } from "react";
import axios from "axios";
import "./Product.css"
import { Container } from "react-bootstrap";


export default function Product() {

  const [card, setCard] = useState([])
  const [search, setSearch] = useState("");

  const filterproduct = card.filter((card) =>
    card.brand.toLowerCase().includes(search.toLowerCase()) ||
    card.name.toLowerCase().includes(search.toLowerCase())
  )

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
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search your favourite watch..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="button" aria-label="Search">
          🔍
        </button>
      </div>
      <Container>
        <div className="card-product">
          {filterproduct.length > 0 ? (
            filterproduct.map((data, index) =>
              <Card key={index}
                n={data} />
            )
          ) : (
            <h3>No Product Available</h3>
          )
          }
        </div>
      </Container>
    </div>
  )
}
