const fallingLines = [
  { left: "15%", duration: "4s", delay: "0s" },
  { left: "35%", duration: "6s", delay: "2s" },
  { left: "55%", duration: "5s", delay: "1.5s" },
  { left: "80%", duration: "7s", delay: "0.5s" },
]

export const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-background">
      <div className="tech-grid opacity-20"></div>
      <div className="spotlight-bg"></div>
      <div className="nebula-container">
        <div className="nebula-blob bg-emerald-500/10 w-[500px] h-[500px] top-[-10%] right-[-10%]"></div>
        <div className="nebula-blob bg-cyan-500/10 w-[600px] h-[600px] bottom-[10%] left-[-10%] animation-delay-2000"></div>
        <div className="nebula-blob bg-purple-500/5 w-[400px] h-[400px] top-[40%] left-[30%]"></div>
      </div>
      <div className="falling-lines">
        {fallingLines.map((line, index) => (
          <div
            key={index}
            className="falling-line"
            style={{
              left: line.left,
              animationDuration: line.duration,
              animationDelay: line.delay,
            }}
          ></div>
        ))}
      </div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent to-transparent via-emerald-500/20"></div>
    </div>
  )
}
