"use client";

const BACKGROUND_VIDEO = "/city.mp4";

export default function HomeBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <video
        className="h-full w-full object-cover"
        src={BACKGROUND_VIDEO}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="absolute inset-0 bg-background/80" />
    </div>
  );
}

// "use client";

// import CRTBackground from "@/components/CRTBackground";

// export default function HomeBackground() {
//   return (
//     <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
//       <CRTBackground
//         tint="#f5a524"
//         brightness={0.55}
//         staticOpacity={0.07}
//         glitchAmount={1.2}
//         chromaticAberration={0.55}
//         scanlineIntensity={0.5}
//         vignetteIntensity={0.65}
//         pixelSize={9}
//         showSprite
//       />
//       <div className="absolute inset-0 bg-background/55" />
//     </div>
//   );
// }
