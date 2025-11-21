function AbujaHero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/assets/fallback.jpg)" }}
      />

      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/fallback.jpg"
        className="absolute inset-0 h-full w-full object-cover object-center"
        preload="auto"
      >
        <source src="/video/NaijaNav.mp4" type="video/mp4" />
      </video>
      <div className="relative z-10 flex h-full min-h-screen flex-col items-center justify-center bg-black/40 px-6 text-center text-white">
        <h1 className="mb-4 text-5xl font-bold leading-tight md:text-7xl">
          Welcome to Abuja
        </h1>
        <p className="mb-8 max-w-2xl text-lg md:text-2xl">
          The center of unity!
        </p>
        <button className="rounded-full bg-green-600 px-10 py-5 text-lg font-semibold transition hover:bg-green-700">
          Explore Now!
        </button>
      </div>
    </section>
  );
}

export default AbujaHero;