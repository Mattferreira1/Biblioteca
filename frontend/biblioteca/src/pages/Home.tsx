import book from "../assets/book.png";
const Home = () => {
  return (
    <main className="pt-11">
      <section className="w-full h-140 bg-linear-to-br from-slate-200 via-slate-300 to-slate-400 relative text-center md:text-start">
        <div className="flex w-9/10 h-9/10 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex-col justify-center items-center md:flex-row md:justify-around md:gap-3 lg:gap-10 lg:justify-center">
          <img
            src={book}
            alt=""
            className=" w-60 h-60 object-contain drop-shadow-2xl sm:w-80 sm:h-80 md:w-90 md:h-90 xl:w-120 xl:h-120"
          />
          <div className="flex flex-col space-y-2 md:w-80 md:space-y-3 md:items-start xl:w-120">
            <h1 className=" font-sans leading-tight text-3xl md:text-4xl font-extrabold text-zinc-800 ">
              Descubra a alegria de ler
            </h1>
            <p className="text-zinc-600 text-sm md:text-base leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
              neque quidem illo sequi magni? Aliquam quisquam blanditiis dolorum
              veniam reprehenderit
            </p>
            <button className="px-3 py-2 font-bold bg-yellow-400 text-zinc-50 rounded-md hover:bg-yellow-500 hover:shadow-xl md:w-1/2">
              Explorar
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
