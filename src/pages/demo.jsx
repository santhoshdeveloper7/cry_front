import React, { useEffect, useRef, useState } from "react";
import { createChart } from "lightweight-charts";
import { MdKeyboardArrowDown } from "react-icons/md";



const Chart = () => {

  const chartContainerRef = useRef(null);
  const volumeContainerRef = useRef(null);
  const tvWidgetRef = useRef(null);
  const candleSeries = useRef(null);
  const volumeSeries = useRef(null);
  const wsRef = useRef(null);
  const priceIntervalRef = useRef(null);

  const [selectedSymbol, setSelectedSymbol] = useState("BTCUSDT");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [price, setPrice] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // 🔹 TradingView Widget Integration
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;
    script.onload = () => {
      if (window.TradingView) {
        new window.TradingView.widget({
          autosize: true,
          symbol: "BINANCE:" + selectedSymbol,
          interval: "15",
          timezone: "Etc/UTC",
          theme: "dark",
          style: "1", // Candlestick
          locale: "en",
          enable_publishing: false,
          hide_top_toolbar: true,
          hide_legend: true,
          allow_symbol_change: false,
          container_id: tvWidgetRef.current,
        });
      }
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [selectedSymbol]);

  // 🔹 Lightweight Candlestick + Volume Chart
  useEffect(() => {
    if (!chartContainerRef.current || !volumeContainerRef.current) return;

    const mainChart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: "#0F1827" },
        textColor: "#d1d4dc",
      },
      grid: {
        vertLines: { color: "#1e2a3a" },
        horzLines: { color: "#1e2a3a" },
      },
      width: chartContainerRef.current.clientWidth,
      height: 400,
      timeScale: {
        timeVisible: true,
        borderColor: "#1e2a3a",
      },
      rightPriceScale: {
        borderColor: "#1e2a3a",
      },
    });

    candleSeries.current = mainChart.addCandlestickSeries({
      upColor: "#3DFF2B",
      downColor: "#FF2C2C",
      borderUpColor: "#3DFF2B",
      borderDownColor: "#FF2C2C",
      wickUpColor: "#3DFF2B",
      wickDownColor: "#FF2C2C",
    });

    const volumeChart = createChart(volumeContainerRef.current, {
      layout: {
        background: { color: "#0F1827" },
        textColor: "#d1d4dc",
      },
      grid: {
        vertLines: { color: "#1e2a3a" },
        horzLines: { color: "#1e2a3a" },
      },
      width: volumeContainerRef.current.clientWidth,
      height: 150,
      timeScale: {
        timeVisible: true,
        borderColor: "#1e2a3a",
      },
      rightPriceScale: {
        visible: true,
        borderColor: "#1e2a3a",
      },
    });

    volumeSeries.current = volumeChart.addHistogramSeries({
      priceFormat: { type: "volume" },
      priceScaleId: "right",
      scaleMargins: { top: 0.1, bottom: 0 },
    });

    const handleResize = () => {
      mainChart.applyOptions({ width: chartContainerRef.current.clientWidth });
      volumeChart.applyOptions({
        width: volumeContainerRef.current.clientWidth,
      });
    };

    window.addEventListener("resize", handleResize);

    fetchChartData(selectedSymbol, "1m");

    return () => {
      window.removeEventListener("resize", handleResize);
      mainChart.remove();
      volumeChart.remove();
      if (wsRef.current) wsRef.current.close();
    };
  }, [selectedSymbol]);

  // 🔹 Fetch Initial Chart Data + Live Updates
  const fetchChartData = async (symbol, intervalType) => {
    setIsLoading(true);
    if (wsRef.current) wsRef.current.close();

    try {
      const res = await fetch(
        `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${intervalType}`
      );
      const data = await res.json();

      const candleData = data.map((d) => ({
        time: d[0] / 1000,
        open: parseFloat(d[1]),
        high: parseFloat(d[2]),
        low: parseFloat(d[3]),
        close: parseFloat(d[4]),
      }));

      const volumeData = data.map((d) => ({
        time: d[0] / 1000,
        value: parseFloat(d[5]),
        color: parseFloat(d[4]) > parseFloat(d[1]) ? "#3DFF2B" : "#FF2C2C",
      }));

      candleSeries.current.setData(candleData);
      volumeSeries.current.setData(volumeData);

      // 🔹 WebSocket for live updates
      const ws = new WebSocket(
        `wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@kline_${intervalType}`
      );
      wsRef.current = ws;

      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.k) {
          const k = msg.k;
          candleSeries.current.update({
            time: k.t / 1000,
            open: parseFloat(k.o),
            high: parseFloat(k.h),
            low: parseFloat(k.l),
            close: parseFloat(k.c),
          });
          volumeSeries.current.update({
            time: k.t / 1000,
            value: parseFloat(k.v),
            color: parseFloat(k.c) > parseFloat(k.o) ? "#3DFF2B" : "#FF2C2C",
          });
        }
      };
    } catch (err) {
      console.error("Chart data fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // 🔹 Fetch Live Price
  const startPricePolling = (symbol) => {
    const fetchPrice = async () => {
      try {
        const res = await fetch(
          `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`
        );
        const data = await res.json();
        setPrice(parseFloat(data.price).toFixed(2));
      } catch (err) {
        console.error(err);
      }
    };
    fetchPrice();
    if (priceIntervalRef.current) clearInterval(priceIntervalRef.current);
    priceIntervalRef.current = setInterval(fetchPrice, 1000);
  };

  useEffect(() => {
    startPricePolling(selectedSymbol);
    return () => {
      if (priceIntervalRef.current) clearInterval(priceIntervalRef.current);
    };
  }, [selectedSymbol]);

  return (
    <div className="p-5 bg-[#0b101b] min-h-screen text-white">
      {/* Dropdown Symbol Selector */}
      <div className="relative w-fit mb-5">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 bg-[#1a2235] px-4 py-2 rounded-md font-semibold"
        >
          {selectedSymbol}
          <MdKeyboardArrowDown
            className={`transition-transform duration-300 ${
              dropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Dropdown List */}
        <div
          className={`absolute top-12 bg-[#0F1827] border border-[#1e2a3a] rounded-lg overflow-hidden transition-all duration-300 origin-top ${
            dropdownOpen
              ? "opacity-100 scale-y-100 visible"
              : "opacity-0 scale-y-0 invisible"
          }`}
        >
          {["BTCUSDT", "ETHUSDT", "BNBUSDT", "SOLUSDT"].map((sym) => (
            <span
              key={sym}
              onClick={() => {
                setSelectedSymbol(sym);
                setDropdownOpen(false);
              }}
              className="block px-4 py-2 text-sm hover:bg-[#2a3550] cursor-pointer text-[#ccc]"
            >
              {sym}
            </span>
          ))}
        </div>
      </div>

      {/* 🔹 TradingView Widget */}
      <div
        ref={tvWidgetRef}
        id="tvChart"
        className="w-full h-[400px] rounded-lg overflow-hidden mb-5"
      />

      {/* 🔹 Lightweight Candlestick Chart */}
      <div
        ref={chartContainerRef}
        className="rounded-lg border border-[#1e2a3a] mb-3"
      />

      {/* 🔹 Volume Chart */}
      <div
        ref={volumeContainerRef}
        className="rounded-lg border border-[#1e2a3a]"
      />

      <p className="mt-4 text-[#9ca3af]">
        Live Price:{" "}
        <span className="text-green-400 font-semibold">${price}</span>
      </p>
    </div>
  );
}

export default Chart