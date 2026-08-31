import Image from "next/image";

export function HeroVisual() {
  return (
    <div className="bg-noise relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl lg:mx-0 lg:max-w-none">
      <div className="absolute inset-0 bg-gradient-to-br from-[#2436a3] via-primary to-[#0a1030]" />
      <div className="absolute -top-24 -right-16 h-72 w-72 rounded-full bg-violet/50 blur-[100px]" />
      <div className="absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-white/15 blur-[100px]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-[62%] w-[62%]">
          <Image
            src="/logo-mark.png"
            alt="DevCarters mark"
            fill
            sizes="480px"
            className="object-contain"
            priority
          />
        </div>
      </div>
    </div>
  );
}
