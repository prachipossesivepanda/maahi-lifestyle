import Product1 from "../../../public/assets/user/homePage/img1.jpg";
import Product2 from "../../../public/assets/user/homePage/img2.jpg";
import Product3 from "../../../public/assets/user/homePage/img3.jpg";
import product4 from "../../../public/assets/user/homePage/img4.jpg";
import product5 from "../../../public/assets/user/homePage/img5.png";
import Product6 from "../../../public/assets/user/homePage/img6.png";
import product7 from "../../../public/assets/user/homePage/img7.png";
import product8 from "../../../public/assets/user/homePage/img1.jpg";
import product9 from "../../../public/assets/user/homePage/img2.jpg";

const mostlyBoughtData = [
  // First set of 9 products
  {
    id: 1,
    name: "Georgette Party Wear Designer Saree",
    category: "Women's Party Wear",
    price: "₹1000.00",
    originalPrice: "₹1499.00",
    discount: "33% Off",
    rating: 4.5,
    primaryImage: Product1,
    secondaryImage: Product2,
    image: Product1, // Keep for backward compatibility
    description: "Elegant light green saree with subtle leaf pattern, perfect for special occasions"
  },
  {
    id: 2,
    name: "Cotton Block Print Designer Saree",
    category: "Women's Party Wear", 
    price: "₹1200.00",
    originalPrice: "₹1800.00",
    discount: "33% Off",
    rating: 4.5,
    primaryImage: Product2,
    secondaryImage: Product3,
    image: Product2, // Keep for backward compatibility
    description: "Beautiful dark blue saree with traditional white block print design"
  },
  {
    id: 3,
    name: "Embroidered Party Wear Kurti",
    category: "Women's Party Wear",
    price: "₹800.00",
    originalPrice: "₹1200.00",
    discount: "33% Off", 
    rating: 4.5,
    primaryImage: Product3,
    secondaryImage: product4,
    image: Product3, // Keep for backward compatibility
    description: "Stylish orange embroidered kurti with intricate detailing"
  },
  {
    id: 4,
    name: "Velvet Embroidered Designer Kurti",
    category: "Women's Party Wear",
    price: "₹1500.00",
    originalPrice: "₹2200.00",
    discount: "32% Off",
    rating: 4.5,
    image: product4,
    description: "Luxurious dark maroon velvet kurti with gold embroidery and sheer dupatta"
  },
  {
    id: 5,
    name: "White Embroidered Bell Sleeve Kurti",
    category: "Women's Party Wear",
    price: "₹900.00",
    originalPrice: "₹1350.00",
    discount: "33% Off",
    rating: 4.5,
    image: product5,
    description: "Elegant white kurti with bell sleeves and subtle floral embroidery"
  },
  {
    id: 6,
    name: "Velvet Silver Embroidered Kurti",
    category: "Women's Party Wear",
    price: "₹1100.00",
    originalPrice: "₹1650.00",
    discount: "33% Off",
    rating: 4.5,
    image: Product6,
    description: "Sophisticated dark velvet kurti with silver and white embroidery"
  },
  {
    id: 7,
    name: "Designer Party Wear Saree",
    category: "Women's Party Wear",
    price: "₹1300.00",
    originalPrice: "₹1950.00",
    discount: "33% Off",
    rating: 4.5,
    image: product7,
    description: "Exquisite designer saree perfect for special occasions"
  },
  {
    id: 8,
    name: "Elegant Party Wear Kurti Set",
    category: "Women's Party Wear",
    price: "₹950.00",
    originalPrice: "₹1425.00",
    discount: "33% Off",
    rating: 4.5,
    image: product8,
    description: "Chic kurti set with modern design and comfortable fit"
  },
  {
    id: 9,
    name: "Traditional Designer Saree",
    category: "Women's Party Wear",
    price: "₹1400.00",
    originalPrice: "₹2100.00",
    discount: "33% Off",
    rating: 4.5,
    image: product9,
    description: "Classic traditional saree with contemporary styling"
  },
  // Second set of 9 products (duplicates with different IDs)
  {
    id: 10,
    name: "Georgette Party Wear Designer Saree",
    category: "Women's Party Wear",
    price: "₹1000.00",
    originalPrice: "₹1499.00",
    discount: "33% Off",
    rating: 4.5,
    image: Product1,
    description: "Elegant light green saree with subtle leaf pattern, perfect for special occasions"
  },
  {
    id: 11,
    name: "Cotton Block Print Designer Saree",
    category: "Women's Party Wear", 
    price: "₹1200.00",
    originalPrice: "₹1800.00",
    discount: "33% Off",
    rating: 4.5,
    image: Product2,
    description: "Beautiful dark blue saree with traditional white block print design"
  },
  {
    id: 12,
    name: "Embroidered Party Wear Kurti",
    category: "Women's Party Wear",
    price: "₹800.00",
    originalPrice: "₹1200.00",
    discount: "33% Off", 
    rating: 4.5,
    image: Product3,
    description: "Stylish orange embroidered kurti with intricate detailing"
  },
  {
    id: 13,
    name: "Velvet Embroidered Designer Kurti",
    category: "Women's Party Wear",
    price: "₹1500.00",
    originalPrice: "₹2200.00",
    discount: "32% Off",
    rating: 4.5,
    image: product4,
    description: "Luxurious dark maroon velvet kurti with gold embroidery and sheer dupatta"
  },
  {
    id: 14,
    name: "White Embroidered Bell Sleeve Kurti",
    category: "Women's Party Wear",
    price: "₹900.00",
    originalPrice: "₹1350.00",
    discount: "33% Off",
    rating: 4.5,
    image: product5,
    description: "Elegant white kurti with bell sleeves and subtle floral embroidery"
  },
  {
    id: 15,
    name: "Velvet Silver Embroidered Kurti",
    category: "Women's Party Wear",
    price: "₹1100.00",
    originalPrice: "₹1650.00",
    discount: "33% Off",
    rating: 4.5,
    image: Product6,
    description: "Sophisticated dark velvet kurti with silver and white embroidery"
  },
  {
    id: 16,
    name: "Designer Party Wear Saree",
    category: "Women's Party Wear",
    price: "₹1300.00",
    originalPrice: "₹1950.00",
    discount: "33% Off",
    rating: 4.5,
    image: product7,
    description: "Exquisite designer saree perfect for special occasions"
  },
  {
    id: 17,
    name: "Elegant Party Wear Kurti Set",
    category: "Women's Party Wear",
    price: "₹950.00",
    originalPrice: "₹1425.00",
    discount: "33% Off",
    rating: 4.5,
    image: product8,
    description: "Chic kurti set with modern design and comfortable fit"
  },
  {
    id: 18,
    name: "Traditional Designer Saree",
    category: "Women's Party Wear",
    price: "₹1400.00",
    originalPrice: "₹2100.00",
    discount: "33% Off",
    rating: 4.5,
    image: product9,
    description: "Classic traditional saree with contemporary styling"
  }
];

export default mostlyBoughtData;









