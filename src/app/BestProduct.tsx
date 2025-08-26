"use client";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import { PlusCircleIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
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
    <section className="mt-20 flex flex-col items-center space-y-5">
      <div>
        <h1 className="font-bold text-4xl mb-4">Best Selling Product</h1>
      </div>
      <div className="w-md">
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
            centered
            sx={{
              
              "& .MuiTabs-indicator": {
                backgroundColor: "red", // اللون اللي إنت عايزه للخط
              },
              "& .MuiTab-root": {
                color: "gray", // لون التاب العادي
              },
              "& .Mui-selected": {
                color: "#ff5722", // لون التاب لما يبقى متعلم
                fontWeight: "bold",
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
      <div className="flex flex-row justify-evenly  w-full mt-10">
        {/* First Porduct */}
        <div>
          <Image src={chairImg1} alt="Chair Photo" className="w-60 mb-4" />
          <h6>Chair</h6>
          <h4>Sakarias Armchair</h4>
          <Stack spacing={1}>
            <Rating
              name="none-rating"
              defaultValue={0}
              precision={0.5}
              sx={{ bgColor: "white" }}
            />
          </Stack>
          <span className="flex justify-between items-center text-xl">
            $699{" "}
            <PlusCircleIcon
              size={40}
              className="text-[#ffa04d] cursor-pointer  hover:text-[#c06516]"
            />
          </span>
        </div>
        <div>
          <Image src={chairImg2} alt="Chair Photo" className="w-60 mb-4" />
          <h6>Chair</h6>
          <h4>Baltsar Chair</h4>
          <Stack spacing={1}>
            <Rating
              name="none-rating"
              defaultValue={0}
              precision={0.5}
              sx={{ bgColor: "white" }}
            />
          </Stack>
          <span className="flex justify-between items-center text-xl">
            $299
            <PlusCircleIcon
              size={40}
              className="text-[#ffa04d] cursor-pointer hover:text-[#c06516]"
            />
          </span>
        </div>
        <div>
          <Image src={chairImg3} alt="Chair Photo" className="w-60 mb-4" />

          <h6>Chair</h6>
          <h4>Anjay Chair</h4>
          <Stack spacing={1}>
            <Rating
              name="none-rating"
              defaultValue={0}
              precision={0.5}
              sx={{ bgColor: "white" }}
            />
          </Stack>
          <span className="flex justify-between items-center text-xl">
            $599{" "}
            <PlusCircleIcon
              size={40}
              className="text-[#ffa04d] cursor-pointer hover:text-[#c06516] "
            />
          </span>
        </div>
        <div>
          <Image src={chairImg3} alt="Chair Photo" className="w-60 mb-4" />
          <h6>Chair</h6>
          <h4>Nyantuy Chair</h4>
          <Stack spacing={1}>
            <Rating
              name="none-rating"
              defaultValue={0}
              precision={0.5}
              sx={{ bgColor: "white" }}
            />
          </Stack>
          <span className="flex justify-between items-center text-xl">
            $920{" "}
            <PlusCircleIcon
              size={40}
              className="text-[#ffa04d] cursor-pointer hover:text-[#c06516] "
            />
          </span>
        </div>
      </div>
      <p className=" text-lg items-center mt-5 flex text-[#ffa04d] cursor-pointer hover:text-[#c06516]">
        View All
        <ArrowRight className="ml-2" />{" "}
      </p>
    </section>
  );
};

export default BestProduct;
