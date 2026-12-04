// import './CateCard.css'
import "./Catecard.css"
import logo from "../../asserts/ima1.jpg"
import logos from "../../asserts/img2.jpg"
import logoes from "../../asserts/img3.jpg"

export default function Catecard() {
  return (
    <div id="all-card">
      <div className="first-card">
       <img src={logo} alt=""/>
        <h1>Men's watches</h1>
      </div>
      <hr />
      <div className="second-card">
        <img src={logos} alt="" />
        <h1>Women's Watches</h1>
      </div>
      <hr />
      <div className="third-card">
        <img src={logoes} alt="" />
        <h1>Sports</h1>
      </div>

    </div>
  )
}
