import { Warp } from "@paper-design/shaders-react"

export default function NewsLetter() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background shader */}
      <div className="absolute inset-0">
        <Warp
          style={{ height: "100%", width: "100%" }}
          proportion={0.45}
          softness={1}
          distortion={0.25}
          swirl={0.8}
          swirlIterations={10}
          shape="checks"
          shapeScale={0.1}
          scale={1}
          rotation={0}
          speed={1}        
          colors={[
            "hsl(25, 55%, 88%)",  // latte cream
            "hsl(30, 40%, 70%)",  // cappuccino foam
            "hsl(20, 35%, 55%)",  // light coffee
            "hsl(15, 25%, 35%)"   // espresso brown
          ]}
        />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-8">
        <div className="max-w-2xl w-full text-center space-y-8">
          <button
  className="px-6 py-2 rounded-md text-white font-semibold"
  style={{ backgroundColor: "hsl(35, 85%, 50%)" }}
>
  Subscribe
</button>

        </div>
      </div>
    </main>
  )
}