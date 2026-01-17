// import { AnimatePresence, motion } from "motion/react";
import { InputField } from "./InputFIeld/Index";
// import { useState, type ChangeEvent } from "react";

const HeaderSearchInput = () => {
  // const [Searching, setSearching] = useState("");
  // function changeSearchInput(e: ChangeEvent<HTMLInputElement>) {
  //   e.preventDefault();
  //   setSearching(e.target.value);
  // }

  return (
    <div className="relative w-9/12 h-7 justify-self-center mx-4 ">
      <InputField.Root className="w-full h-7 absolute px-3  bg-zinc-100 rounded-lg z-10">
        <InputField.Control
          type="text"
          placeholder="Digite um livro"
          className=" text-sm font-normal text-zinc-500 focus:border-0 focus:outline-0 focus:text-zinc-700 "
          // onChange={changeSearchInput}
        />
      </InputField.Root>
      {/* <AnimatePresence>
        <motion.div
          animate={{
            height: Searching.length > 0 ? " 160px" : "20px",
            transition: { duration: 1.2 },
          }}
          className="w-full absolute bg-black rounded-lg top-0.5"
        ></motion.div>
      </AnimatePresence> */}
    </div>
  );
};

export default HeaderSearchInput;
