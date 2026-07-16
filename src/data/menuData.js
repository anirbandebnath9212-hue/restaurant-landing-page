import steak from "../assets/images/menu/steak.jpg";
import salmon from "../assets/images/menu/salmon.jpg";
import pasta from "../assets/images/menu/pasta.jpg";
import dessert from "../assets/images/menu/dessert.jpg";

const menuData = [
  {
    id: 1,
    image: steak,
    name: "Grilled Steak",
    price: "$32",
    rating: "★★★★★",
    description:
      "Premium grilled steak served with seasonal vegetables and chef's special sauce.",
  },
  {
    id: 2,
    image: salmon,
    name: "Salmon Fillet",
    price: "$28",
    rating: "★★★★★",
    description:
      "Fresh Atlantic salmon with lemon butter sauce and herbs.",
  },
  {
    id: 3,
    image: pasta,
    name: "Italian Pasta",
    price: "$22",
    rating: "★★★★★",
    description:
      "Creamy handmade pasta with parmesan cheese and fresh basil.",
  },
  {
    id: 4,
    image: dessert,
    name: "Dessert",
    price: "$18",
    rating: "★★★★★",
    description:
      "Rich chocolate dessert topped with berries and vanilla cream.",
  },
];

export default menuData;