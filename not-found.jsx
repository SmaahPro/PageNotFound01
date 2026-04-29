export default function NotFound() {
    return (
        <>
            <link href="https://fonts.googleapis.com/css?family=Concert+One" rel="stylesheet" />

            <style>{`
        @keyframes arm-anima {
          0% { transform: rotate(0); }
          100% { transform: rotate(-360deg); }
        }

        @keyframes head-anima {
          0%, 42%, 100% { top: 25px; }
          45% { top: 50px; }
        }

        @keyframes eye-anima {
          0%, 42%, 100% { height: 5px; }
          45% { height: 1px; }
        }

        @keyframes shadow-anima {
          0%, 50%, 100% { width: 350px; left: 80px; }
          25% { width: 450px; left: 80px; }
          75% { width: 450px; left: 0px; }
        }

        .animate-arm { animation: arm-anima 1.2s infinite cubic-bezier(0.55, 0.01, 0.16, 1.34); }
        .animate-head { animation: head-anima 1.2s infinite cubic-bezier(0.55, 0.01, 0.16, 1.34); }
        .animate-eye { animation: eye-anima 1.2s infinite cubic-bezier(0.55, 0.01, 0.16, 1.34); }
        .animate-shadow { animation: shadow-anima 1.2s infinite cubic-bezier(0.55, 0.01, 0.16, 1.34); }
        .delay-600 { animation-delay: 0.6s; }
        .font-concert { font-family: 'Concert One', cursive; }
      `}</style>

            <div className="bg-[#FF7F2E] font-concert m-0 p-0 overflow-hidden min-h-screen relative w-full">

                <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center select-none z-0">
                    <div className="text-[25em] leading-none text-[#13242C1A]">404</div>
                    <div className="text-[2.5em] text-[#13242C33] text-right mt-[-1.5em] mr-4">Error Page</div>
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[500px] z-10">
                    <div className="absolute bottom-10 bg-[#13242C1A] h-3 rounded-xl z-[-1] animate-shadow"></div>

                    <div className="absolute right-5 h-[300px] w-[250px]">
                        <div className="absolute top-[200px] left-[95px] w-2.5 h-[55px] bg-[#B2524D] rounded-lg after:content-[''] after:absolute after:w-2.5 after:h-2.5 after:bg-[#B2524D] after:rounded-full after:left-[-5px] after:top-[15px]">
                            <div className="absolute top-[30px] left-[-38px] w-[50px] h-[25px] bg-[#B2524D] rounded-t-3xl after:content-[''] after:absolute after:bottom-0 after:left-[-6px] after:w-[15px] after:h-[15px] after:bg-[#B2524D] after:rounded-full">
                                <div className="absolute bottom-0 left-[15px] w-[15px] h-[15px] bg-[#B2524D] rounded-full scale-[0.6] after:content-[''] after:absolute after:left-[11px] after:bottom-0 after:w-[15px] after:h-[15px] after:bg-[#B2524D] after:rounded-full"></div>
                            </div>
                        </div>
                        <div className="absolute top-[200px] left-[115px] w-2.5 h-[55px] bg-[#D9766C] rounded-lg after:content-[''] after:absolute after:w-2.5 after:h-2.5 after:bg-[#D9766C] after:rounded-full after:left-[-5px] after:top-[15px]">
                            <div className="absolute top-[30px] left-[-38px] w-[50px] h-[25px] bg-[#D9766C] rounded-t-3xl after:content-[''] after:absolute after:bottom-0 after:left-[-6px] after:w-[15px] after:h-[15px] after:bg-[#EAB08C] after:rounded-full before:content-[''] before:absolute before:bottom-0 before:left-[8px] before:w-[15px] before:h-[15px] before:bg-[#EAB08C] before:rounded-full before:scale-[0.6]">
                                <div className="absolute bottom-0 left-[15px] w-[15px] h-[15px] bg-[#EAB08C] rounded-full scale-[0.6] after:content-[''] after:absolute after:left-[11px] after:bottom-0 after:w-[15px] after:h-[15px] after:bg-[#EAB08C] after:rounded-full"></div>
                            </div>
                        </div>
                        <div className="absolute top-[70px] left-1/2 -translate-x-1/2 w-[140px] h-[140px] bg-[#D13433] rounded-full overflow-hidden">
                            <div className="absolute top-20 left-[-12px] w-[60px] h-[60px] bg-[#932422] rounded-full after:content-[''] after:absolute after:top-[10px] after:left-[50px] after:w-5 after:h-5 after:bg-[#932422] after:rounded-full before:content-[''] before:absolute before:top-[45px] before:left-[60px] before:w-5 before:h-5 before:bg-[#932422] before:rounded-full"></div>
                            <div className="absolute top-0 right-[10px] w-[60px] h-[60px] bg-[#932422] rounded-full rotate-90 after:content-[''] after:absolute after:top-[10px] after:left-[65px] after:w-5 after:h-5 after:bg-[#932422] after:rounded-full"></div>
                        </div>
                        <div className="absolute top-[25px] left-[60px] w-[65px] h-[140px] bg-[#13242C] rounded-[50px] animate-head delay-600 after:content-[''] after:absolute after:top-[-8px] after:left-[35px] after:w-[7px] after:h-5 after:bg-[#13242C] after:rounded-[10px] after:rotate-[20deg] before:content-[''] before:absolute before:top-[-8px] before:left-[30px] before:w-[7px] before:h-5 before:bg-[#13242C] before:rounded-[10px] before:rotate-[-20deg]">
                            <div className="absolute top-10 left-[45%] -translate-x-1/2 w-12 h-4 bg-[#EAB08C] rounded-[50px] after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1 after:w-1 after:h-1 after:bg-[#13242C] after:rounded-full after:animate-eye after:delay-600 before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:right-2 before:w-1 before:h-1 before:bg-[#13242C] before:rounded-full before:animate-eye before:delay-600">
                                <div className="absolute top-3 left-[45%] -translate-x-1/2 w-[15px] h-[35px] bg-[#D9766C] border-l-8 border-[#13242C1A] rounded-[10px]"></div>
                            </div>
                        </div>
                        <div className="absolute top-20 left-[135px] w-[60px] h-[180px] bg-[#EAB08C] border-l-8 border-[#13242C1A] rounded-[50px] origin-[30px_30px] z-1 animate-arm">
                            <div className="absolute top-[120px] left-[-60px] w-5 h-0 border-b-[110px] border-b-[#601513] border-x-[10px] border-x-transparent rotate-[70deg] after:content-[''] after:absolute after:top-[-10px] after:left-0 after:w-5 after:h-5 after:bg-[#601513] after:rounded-full before:content-[''] before:absolute before:top-[90px] before:left-[-10px] before:w-10 before:h-10 before:bg-[#601513] before:rounded-full"></div>
                        </div>
                    </div>

                    <div className="absolute left-5 h-[300px] w-[250px]" style={{ transform: "rotateY(180deg)" }}>
                        <div className="absolute top-[200px] left-[95px] w-2.5 h-[55px] bg-[#B2524D] rounded-lg after:content-[''] after:absolute after:w-2.5 after:h-2.5 after:bg-[#B2524D] after:rounded-full after:left-[-5px] after:top-[15px]">
                            <div className="absolute top-[30px] left-[-38px] w-[50px] h-[25px] bg-[#B2524D] rounded-t-3xl after:content-[''] after:absolute after:bottom-0 after:left-[-6px] after:w-[15px] after:h-[15px] after:bg-[#B2524D] after:rounded-full">
                                <div className="absolute bottom-0 left-[15px] w-[15px] h-[15px] bg-[#B2524D] rounded-full scale-[0.6] after:content-[''] after:absolute after:left-[11px] after:bottom-0 after:w-[15px] after:h-[15px] after:bg-[#B2524D] after:rounded-full"></div>
                            </div>
                        </div>
                        <div className="absolute top-[200px] left-[115px] w-2.5 h-[55px] bg-[#D9766C] rounded-lg after:content-[''] after:absolute after:w-2.5 after:h-2.5 after:bg-[#D9766C] after:rounded-full after:left-[-5px] after:top-[15px]">
                            <div className="absolute top-[30px] left-[-38px] w-[50px] h-[25px] bg-[#D9766C] rounded-t-3xl after:content-[''] after:absolute after:bottom-0 after:left-[-6px] after:w-[15px] after:h-[15px] after:bg-[#EAB08C] after:rounded-full">
                                <div className="absolute bottom-0 left-[15px] w-[15px] h-[15px] bg-[#EAB08C] rounded-full scale-[0.6] after:content-[''] after:absolute after:left-[11px] after:bottom-0 after:w-[15px] after:h-[15px] after:bg-[#EAB08C] after:rounded-full"></div>
                            </div>
                        </div>
                        <div className="absolute top-[70px] left-1/2 -translate-x-1/2 w-[140px] h-[140px] bg-[#932422] rounded-full overflow-hidden">
                            <div className="absolute top-20 left-[-12px] w-[60px] h-[60px] bg-[#D13433] rounded-full after:content-[''] after:absolute after:top-[10px] after:left-[50px] after:w-5 after:h-5 after:bg-[#D13433] after:rounded-full before:content-[''] before:absolute before:top-[45px] before:left-[60px] before:w-5 before:h-5 before:bg-[#D13433] before:rounded-full"></div>
                            <div className="absolute top-0 right-[10px] w-[60px] h-[60px] bg-[#D13433] rounded-full rotate-90 after:content-[''] after:absolute after:top-[10px] after:left-[65px] after:w-5 after:h-5 after:bg-[#D13433] after:rounded-full"></div>
                        </div>
                        <div className="absolute top-[25px] left-[60px] w-[65px] h-[140px] bg-[#13242C] rounded-[50px] animate-head after:content-[''] after:absolute after:top-[-8px] after:left-[35px] after:w-[7px] after:h-5 after:bg-[#13242C] after:rounded-[10px] after:rotate-[20deg] before:content-[''] before:absolute before:top-[-8px] before:left-[30px] before:w-[7px] before:h-5 before:bg-[#13242C] before:rounded-[10px] before:rotate-[-20deg]">
                            <div className="absolute top-10 left-[45%] -translate-x-1/2 w-12 h-4 bg-[#EAB08C] rounded-[50px] after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:left-1 after:w-1 after:h-1 after:bg-[#13242C] after:rounded-full after:animate-eye before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:right-2 before:w-1 before:h-1 before:bg-[#13242C] before:rounded-full before:animate-eye">
                                <div className="absolute top-3 left-[45%] -translate-x-1/2 w-[15px] h-[35px] bg-[#D9766C] border-l-8 border-[#13242C1A] rounded-[10px]"></div>
                            </div>
                        </div>
                        <div className="absolute top-20 left-[135px] w-[60px] h-[180px] bg-[#EAB08C] border-l-8 border-[#13242C1A] rounded-[50px] origin-[30px_30px] z-1 animate-arm delay-600">
                            <div className="absolute top-[120px] left-[-60px] w-5 h-0 border-b-[110px] border-b-[#601513] border-x-[10px] border-x-transparent rotate-[70deg] after:content-[''] after:absolute after:top-[-10px] after:left-0 after:w-5 after:h-5 after:bg-[#601513] after:rounded-full before:content-[''] before:absolute before:top-[90px] before:left-[-10px] before:w-10 before:h-10 before:bg-[#601513] before:rounded-full"></div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20">
                    <a
                        href="/"
                        className="bg-[#13242C] text-[#FF7F2E] px-10 py-3 rounded-md text-xl font-bold tracking-widest hover:bg-black hover:text-white transition-all duration-300 shadow-lg inline-block"
                    >
                        GO HOME
                    </a>
                </div>
            </div>
        </>
    );
}