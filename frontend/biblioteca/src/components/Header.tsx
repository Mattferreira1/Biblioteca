import { BookMarked, CircleUserRound, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { NavMenu } from "./NavMenu";
import { InputField } from "./InputFIeld/Index";

const navLink =
  "text-sm font-normal font-sans after:block after:content-[''] after:w-0 after:h-0.5 hover:after:w-full after:bg-slate-600 after:transition-all after:mt-0.5 after:duration-300";
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  window?.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      setMenuOpen(false);
    }
  });
  return (
    <header id="header" className="w-full absolute z-20 bg-white">
      <div className="flex justify-between px-3 py-2 items-center ">
        <div className="flex items-center gap-2">
          <span>
            <BookMarked className="w-6 h-6 " />
          </span>
          <span>
            <h1 className="hidden font-mono font-normal md:inline lg:text-2xl">
              MyLibrary
            </h1>
          </span>
        </div>
        <InputField.Root className="w-6/10 h-7 px-3 bg-zinc-100 rounded-lg lg:w-4/10">
          <InputField.Control
            type="text"
            placeholder="Digite um livro"
            className="  text-sm font-normal font-sans text-zinc-500 focus:border-0 focus:outline-0 focus:text-zinc-700 "
          />
        </InputField.Root>
        <nav className="hidden space-x-5 items-center lg:flex">
          <Link to="/explore" className={navLink}>
            Explorar
          </Link>

          <Link to="/myBooks" className={navLink}>
            Meus livros
          </Link>
          <Link to="/home" className={navLink}>
            Home
          </Link>
          {/* <CircleUserRound className="w-6 h-6 text-zinc-700 hover:text-zinc-900 mr-2 " /> */}

          <CircleUserRound className="w-6 h-6 text-zinc-700 hover:text-zinc-900" />
        </nav>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="justify-self-end rounded-full group flex items-center justify-center transition-all duration-200 space-x-2.5 hover:bg-zinc-100 lg:hidden"
        >
          {menuOpen ? (
            <X className=" text-zinc-700 hover:text-zinc-900 hover:cursor-pointer w-6 h-6 lg:w-5 lg:h-5" />
          ) : (
            <Menu className=" text-zinc-700 hover:text-zinc-900 hover:cursor-pointer w-6 h-6 lg:w-5 lg:h-5" />
          )}
        </button>
      </div>
      <NavMenu isOpen={menuOpen} />
    </header>
  );
};

export default Header;
