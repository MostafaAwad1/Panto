"use client";

import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import { PlusCircleIcon, ArrowRight } from "lucide-react";
import Image from "next/image";
import chairImg1 from "../../public/chair1.jpg";
import chairImg2 from "../../public/chair2.jpg";
import chairImg3 from "../../public/chair3.jpg";
import chairImg4 from "../../public/chair1.jpg";
import { useState } from "react";

const BestProduct = () => {
  const [value, setValue] = useState(0);
  const handleChange = (event: any, newValue: any) => {
    setValue(newValue);
  };

  return (
    <section className="mt-20 flex flex-col items-center space-y-8 px-6">
      {/* Title */}
      <h1 className="font-bold text-3xl md:text-4xl text-center">
        Best Selling Product
      </h1>

      {/* Tabs */}
      <div className="w-full md:w-auto">
        <Box
          sx={{
            width: "100%",
            bgcolor: "background.paper",
            borderRadius: "10px",
          }}
        >
          <Tabs
            value={value}
            onChange={handleChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              "& .MuiTabs-indicator": {
                backgroundColor: "#ffa04d",
              },
              "& .MuiTab-root": {
                color: "gray",
                textTransform: "none",
              },
              "& .MuiTab-root.Mui-selected": {
                color: "#ff5722",
                fontWeight: "bold",
              },
              "& .MuiTab-root.Mui-focusVisible": {
                color: "#ff5722",
              },
              "& .MuiTab-root:hover": {
                color: "#ffa04d",
              },
            }}
          >
            <Tab label="Chair" />
            <Tab label="Beds" />
            <Tab label="Sofa" />
            <Tab label="Lamp" />
          </Tabs>
        </Box>
      </div>

      {/* Product Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-10 w-full">
        {/* Product Card */}
        {[
          { img: chairImg1, title: "Sakarias Armchair", price: "$699" },
          { img: chairImg2, title: "Baltsar Chair", price: "$299" },
          { img: chairImg3, title: "Anjay Chair", price: "$599" },
          { img: chairImg4, title: "Nyantuy Chair", price: "$920" },
        ].map((product, index) => (
          <div
            key={index}
            className="flex flex-col items-start bg-white/5 p-4 rounded-xl shadow-md hover:shadow-lg transition"
          >
            <Image
              src={product.img}
              alt={product.title}
              className="w-full h-56 object-cover rounded-md mb-4"
            />
            <h6 className="text-sm text-gray-400">Chair</h6>
            <h4 className="font-semibold">{product.title}</h4>
            <Stack spacing={1} className="my-2">
              <Rating
                name="product-rating"
                defaultValue={4}
                precision={0.5}
                size="small"
              />
            </Stack>
            <span className="flex justify-between items-center text-xl w-full">
              {product.price}
              <PlusCircleIcon
                size={32}
                className="text-[#ffa04d] cursor-pointer hover:text-[#c06516]"
              />
            </span>
          </div>
        ))}
      </div>

      {/* View All */}
      <p className="text-lg flex items-center mt-5 text-[#ffa04d] cursor-pointer hover:text-[#c06516]">
        View All
        <ArrowRight className="ml-2" />
      </p>
    </section>
  );
};

export default BestProduct;
