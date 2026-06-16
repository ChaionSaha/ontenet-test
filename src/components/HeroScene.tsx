export default function HeroScene() {
    return (
        <section className="h-screen overflow-hidden flex items-end justify-center relative">
            <div className="absolute inset-0 w-full h-full flex items-center justify-center -z-10">
                <h1 className="font-changa text-[35rem] font-bold tracking-wider select-none whitespace-nowrap italic text-primary">
                    NITRO
                </h1>
            </div>
            <div className="grid lg:grid-cols-3 p-12 gap-20">
                <p>
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                    Enim deleniti tempore illo eaque esse ut ducimus veritatis
                    explicabo facere doloremque.
                </p>
                <div className="flex items-center justify-center gap-5">
                    <button className="py-2.5 px-12 border border-white bg-white text-black hover:bg-transparent hover:text-white duration-150 cursor-pointer">
                        Buy Now
                    </button>
                    <button className="py-2.5 px-12 border border-white bg-transparent hover:bg-white hover:text-black duration-150 cursor-pointer">
                        More Info
                    </button>
                </div>
            </div>

            <div className="absolute w-full h-full inset-0 -z-10 bg-[radial-gradient(circle_at_center,#facc1520,transparent_60%)]" />
        </section>
    );
}
