export default function Landing({ onStart, darkMode }) {
  return (
    <div className="relative overflow-hidden">
      {/* Decorative Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full" />
      
      <nav className="flex justify-between items-center px-10 py-8 relative z-10">
        <div className="text-2xl font-black tracking-tighter">
          TUBE<span className="text-indigo-500">PRO</span>
        </div>
      </nav>

      <section className="h-[80vh] flex flex-col items-center justify-center text-center px-6 relative z-10">
        <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
          Analyze. Optimize. <br/> <span className="text-indigo-500">Outperform.</span>
        </h1>
        <p className={`text-xl mb-12 max-w-2xl ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          The only audit tool that uses predictive modeling to tell you what your next video topic should be.
        </p>
        <button 
          onClick={onStart}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-12 py-6 rounded-2xl text-xl font-bold shadow-[0_20px_50px_rgba(79,70,229,0.3)] transition-all hover:-translate-y-1"
        >
          Enter the Lab →
        </button>
      </section>
    </div>
  );
}