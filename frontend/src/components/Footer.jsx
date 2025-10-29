export default function Footer() {
  return (
    <footer className="fixed left-4 right-4 bottom-4 bg-slate-900/85 text-slate-200 p-4 rounded-2xl shadow-2xl backdrop-blur-sm z-50">
      <div className="max-w-5xl mx-auto flex items-center justify-between text-sm">
        <div>
          <div className="font-semibold">AeroDash</div>
          <div className="text-slate-400 text-xs">Made with using React & OpenWeather API</div>
        </div>

        <div className="flex items-center gap-3">
          <a href="https://github.com/Samarth1518" target="_blank" rel="noreferrer" className="text-slate-100 hover:text-white underline">GitHub</a>
          <span className="text-slate-400">© {new Date().getFullYear()} Samarth N G</span>
        </div>
      </div>
    </footer>
  );
}
