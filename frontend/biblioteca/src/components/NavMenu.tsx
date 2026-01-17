import { Home, LibraryBig, Telescope } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
type Props = {
  isOpen: boolean;
};
export function NavMenu({ isOpen }: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className=" flex flex-col items-end px-3 justify-center bg-zinc-100 space-y-2 z-10 overflow-hidden "
          initial={{
            height: 0,
            // padding: "0",
          }}
          animate={{
            height: 100,
            // padding: "8px 12px",
            transition: { duration: 0.9 },
          }}
          exit={{
            height: 0,
            // padding: "0",
            transition: { duration: 0.9 },
          }}
        >
          <Link
            to="/home"
            className="text-sm font-semibold flex gap-1 text-zinc-600 hover:text-zinc-800"
          >
            <Home size={18} />
            <span>Home</span>
          </Link>
          <Link
            to="/myBooks"
            className="text-sm font-semibold flex gap-1 text-zinc-600 hover:text-zinc-800"
          >
            <LibraryBig size={18} />
            Meus livros
          </Link>
          <Link
            to="/explore"
            className="text-sm font-semibold flex gap-1 text-zinc-600 hover:text-zinc-800"
          >
            <Telescope size={18} />
            Explorar
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
