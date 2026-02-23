import { useEffect, useState } from "react";

export default function App() {
  /* PRODUCTS */
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=6")
      .then((r) => r.json())
      .then((d) => setProducts(d.products));
  }, []);

  /* CLOCK */
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const clock = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(clock);
  }, []);

  const format = (n) => String(n).padStart(2, "0");

  /* TIMER */
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  const startTimer = () => {
    setSeconds(minutes * 60);
    setRunning(true);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-10 font-sans">
      {/* PRODUCTS */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              className="border rounded-xl p-4 shadow hover:shadow-lg transition"
            >
              <img
                src={p.thumbnail}
                alt={p.title}
                className="h-[300px] w-full object-cover rounded-lg"
              />
              <h3 className="mt-3 font-semibold">{p.title}</h3>
              <p className="text-sm text-gray-500">
                {p.brand} • ⭐ {p.rating}
              </p>
              <p className="text-lg font-bold mt-2">${p.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CLOCK */}
      <section>
        <h2 className="text-2xl font-bold mb-2">Clock (24 soat)</h2>
        <div className="text-4xl font-mono">
          {format(time.getHours())}:{format(time.getMinutes())}:
          {format(time.getSeconds())}
        </div>
      </section>

      {/* TIMER */}
      <section>
        <h2 className="text-2xl font-bold mb-2">Timer</h2>

        <div className="flex gap-3 mb-3">
          <input
            type="number"
            placeholder="Minute"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            className="border px-3 py-2 rounded w-32"
          />

          <button
            onClick={startTimer}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Start
          </button>

          <button
            onClick={() => setRunning(false)}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Pause
          </button>
        </div>

        <div className="text-3xl font-mono">
          {format(Math.floor(seconds / 60))}:{format(seconds % 60)}
        </div>
      </section>
    </div>
  );
}
