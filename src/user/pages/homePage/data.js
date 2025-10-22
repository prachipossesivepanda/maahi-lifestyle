// Centralized mock data for homepage sections

// Images
import img1 from "../../../../public/assets/user/homePage/img1.jpg";
import img2 from "../../../../public/assets/user/homePage/img2.jpg";
import img3 from "../../../../public/assets/user/homePage/img3.jpg";
import img4 from "../../../../public/assets/user/homePage/img4.jpg";
import img5 from "../../../../public/assets/user/homePage/img5.png";
import img6 from "../../../../public/assets/user/homePage/img6.png";
import img7 from "../../../../public/assets/user/homePage/img7.png";
import suitImg from "../../../../public/assets/user/homePage/suitImg.jpg";
import sareeImg from "../../../../public/assets/user/homePage/saree.png";

// Most Bought Styles
export const mostBoughtProducts = [
  { id: 1, name: "Maahi Blue Cotton Salwar Suit", originalPrice: "Rs.1999.00", salePrice: "Rs.1199.00/-", label: "ON SALE", image: img1 },
  { id: 2, name: "Maahi White Floral Salwar Suit", originalPrice: "Rs.1999.00", salePrice: "Rs.1599.00/-", label: "TRENDING", image: img2 },
  { id: 3, name: "Maahi Sunny Yellow Salwar Suit", originalPrice: "Rs.1999.00", salePrice: "Rs.1199.00/-", label: "FLAT 50% OFF", image: img3 },
  { id: 4, name: "Maahi Classic Pastel Salwar Suit", originalPrice: "Rs.1999.00", salePrice: "Rs.1499.00/-", label: "NEW", image: img4 }
];

// Turn Heads (Customer's Choice)
export const customerChoiceProducts = [
  { id: 1, name: "Maahi Olive Green Saree", image: sareeImg }, // Left card - saree
  { id: 2, name: "Maahi Pink Anarkali Gown", image: suitImg }, // Middle card - suit
  { id: 3, name: "Maahi Olive Green Saree", image: sareeImg }, // Right card - saree
  { id: 4, name: "Maahi Gold Embroidered Saree", image: img1 },
  { id: 5, name: "Maahi Floral Party Wear", image: img2 }
];

// Every day to Event wear
export const everydayProducts = [
  { id: 1, image: img5, name: "Peach Embroidered Party Wear Saree", originalPrice: "Rs.1999.00", salePrice: "Rs.1199.00/-" },
  { id: 2, image: img6, name: "Floral Pink Party Wear Saree", originalPrice: "Rs.1999.00", salePrice: "Rs.1599.00/-" },
  { id: 3, image: img7, name: "Matte Pink Embroidered Party Wear Saree", originalPrice: "Rs.1999.00", salePrice: "Rs.1199.00/-" }
];

export default {
  mostBoughtProducts,
  customerChoiceProducts,
  everydayProducts
};










