import React from "react";
import FoodCard from "./components/FoodCard";
import FoodPage from "./pages/FoodPage";

const App = () => {
  return (
    <>
      <FoodPage />
    </>
  );
};

// function App2() {
//   const car = {
//     name: "Toyota",
//     year: "2024",
//   };

//   const { years } = car;

//   console.log(years);

//   class Student {
//     constructor(name, age, path) {
//       this.name = name;
//       this.age = age;
//       this.path = path;
//     }
//   }

//   const student1 = new Student("David", 25, "web development");

//   const { name, ...others } = student1;

//   console.log(others);

//   //   const productBy2 = function (a) {
//   //     return a * 2;
//   //   };

//   const productBy2 = (a) => a * 2;

//   // const findVat = function (price) {
//   //   const percent = price / 100;
//   //   const totalVat = 100 + percent;
//   //   return totalVat;
//   // };

//   const findVat = (price) => {
//     const percent = price / 100;
//     const totalVat = 100 + percent;
//     return totalVat;
//   };

//   const students = ["Marvellous", "David", "Achiever"];

//   const [firstStud, , secondStud] = students;

//   console.log(firstStud, secondStud);

//   const foods = [
//     {
//       name: "Truffle Mushroom Risotto",
//       description:
//         "Creamy Arborio rice simmered with wild mushrooms and finished with black truffle oil.",
//       price: 22.5,
//     },
//     {
//       name: "Classic Wagyu Burger",
//       description:
//         "A juicy Wagyu beef patty topped with aged cheddar, caramelized onions, and brioche bun.",
//       price: 18.95,
//     },
//     {
//       name: "Spicy Miso Ramen",
//       description:
//         "Rich pork broth with spicy miso paste, chashu pork, soft-boiled egg, and nori.",
//       price: 16.0,
//     },
//     {
//       name: "Caprese Salad",
//       description:
//         "Fresh buffalo mozzarella, heirloom tomatoes, and basil leaves drizzled with balsamic glaze.",
//       price: 12.5,
//     },
//     {
//       name: "Crispy Brussels Sprouts",
//       description:
//         "Flash-fried sprouts tossed in a honey-balsamic reduction with toasted pecans.",
//       price: 9.0,
//     },
//     {
//       name: "Pan-Seared Salmon",
//       description:
//         "Atlantic salmon served over a bed of lemon-garlic asparagus and quinoa.",
//       price: 24.0,
//     },
//     {
//       name: "Margherita Pizza",
//       description:
//         "San Marzano tomato sauce, fresh mozzarella, and aromatic basil on a sourdough crust.",
//       price: 15.5,
//     },
//     {
//       name: "Chicken Tikka Masala",
//       description:
//         "Roasted marinated chicken chunks in a spiced, creamy tomato sauce served with basmati rice.",
//       price: 17.5,
//     },
//     {
//       name: "Avocado Toast",
//       description:
//         "Smashed avocado on sourdough bread with chili flakes, radish, and a poached egg.",
//       price: 13.0,
//     },
//     {
//       name: "Dark Chocolate Fondant",
//       description:
//         "Warm chocolate cake with a molten center, served with a scoop of Madagascar vanilla bean ice cream.",
//       price: 10.5,
//     },
//   ];

//   const greetUser = (user) => {
//     alert(`Good afternoon ${user}`);
//   };

//   return (
//     <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
//       {/* <h1>Welcome to class, {student1.name}</h1>

//       <p>How una see react?</p>
//       <p>hello</p>
//       <h1>{productBy2(3)}</h1>

//       <h1>{findVat(9000)}</h1>

//       <button onClick={() => console.log("I was clicked")}>Click me</button> */}

//       {/* <FoodCard
//         name="Jollof Rice"
//         desc="this is a nicely cooked blah blah"
//         price="5000"
//       />

//       <FoodCard
//         name="Jollof Rice"
//         desc="this is a nicely cooked blah blah"
//         price="5000"
//       /> */}

//       {foods.map((food, id) => (
//         <FoodCard
//           key={id}
//           name={food.name}
//           desc={food.description}
//           price={food.price}
//         />
//       ))}

//       <button onClick={() => greetUser("Marvellous")}></button>
//     </div>
//   );
// }

export default App;
