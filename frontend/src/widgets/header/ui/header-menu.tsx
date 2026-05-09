"use client";

import { BurgerIcon } from "@/src/shared/icons";
import Button from "@/src/shared/ui/button"; 

 const HeaderBurger = () => {
  return (
    <>
      <Button 
        variant="default"
        className="p-2 hover:bg-gray-100 rounded-full "
      >
        <BurgerIcon className="w-6 h-6" />
      </Button>
    </>
  );
};

export default HeaderBurger;