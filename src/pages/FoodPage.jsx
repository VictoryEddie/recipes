import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Btn from "../components/Button";
import FoodCard from "../components/FoodCard";
import Loader from "../components/Loader";
import Img1 from "../assets/food1.jpg";
import Img2 from "../assets/food2.jpg";
import Img3 from "../assets/food3.jpg";
import Img4 from "../assets/food4.jpg";

const FoodPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const getProducts = async () => {
    setLoading(true);
    try {
      const results = await fetch("https://dummyjson.com/products");
      const data = await results.json();
      setProducts(data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <Navbar />

      <section className="hero-section">
        <div>
          <h1>A recipe of happiness :) Cook like a chef</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus
            voluptatem facere magni, eaque dolore quibusdam neque harum.
            Cupiditate, eos quibusdam?
          </p>

          <div className="hero-btns">
            <Btn>Explore recipes</Btn>
            <Btn
              textColor="rgb(229, 19, 61)"
              bgColor="transparent"
              border="1px solid rgb(229, 19, 61)"
            >
              Watch Videos
            </Btn>
          </div>
        </div>

        <div className="hero-imgs">
          <img src={Img2} alt="" style={{ width: "300px", height: "200px" }} />
          <img
            src={Img1}
            alt=""
            style={{
              width: "200px",
              height: "200px",
              transform: "traslateY(-100px)",
              position: "relative",
            }}
          />
          <img src={Img3} alt="" style={{ width: "250px" }} />
          <img src={Img4} alt="" style={{ width: "200px" }} />
        </div>
      </section>

      <section>
        <h1 className="products-h1">Our Products</h1>

        <div className="products-container">
          {products.length === 0 && loading === true ? (
            <Loader />
          ) : (
            products.map((product) => (
              <FoodCard
                key={product.id}
                name={product.title}
                desc={product.description}
                price={product.price}
                image={product.thumbnail}
              />
            ))
          )}
        </div>
      </section>
    </>
  );
};

export default FoodPage;
