'use client';
import MiniLogin from "../main/MiniLogin";

MiniLogin
export default function Header() {
  return (
    <header className="relative py-8 shadow-xl overflow-hidden bg-gradient-to-br from-[#ff6b6b] via-[#4ecdc4] to-[#feca57] bg-[length:400%_400%] animate-[gradientShift_8s_ease_infinite]">
      <div className="absolute inset-0 bg-repeat animate-[float_6s_ease-in-out_infinite]">
        {/* The data:image/svg+xml from original CSS is omitted for brevity but should be set via a CSS class if required */}
      </div>
      <div className="max-w-screen-xl mx-auto px-4 text-center relative z-10">
        <div className="flex flex-col items-center space-y-2">
          <div className=" w-[4rem] md:w-[15rem]">
            <img src="/kiddoventsLogo.png" alt="kiddovents logo" />
          </div>
          <p className="text-xl text-white font-semibold opacity-90">
            Where Fun Begins!
          </p>
        </div>
      </div>
      <div className="fixed top-4 right-4">
        <MiniLogin />
      </div>
    </header>
  );
}