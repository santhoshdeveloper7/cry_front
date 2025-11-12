import React, { useEffect, useRef } from "react";
import { createChart, ColorType } from "lightweight-charts";
import { useSelector } from "react-redux";

const WalletChart = () => {
  const chartContainerRef = useRef(null);
  const chartRef = useRef(null);
  const areaSeriesRef = useRef(null);

  const walletValues = useSelector((state) => state?.dashboard?.wallet?.data);

  // Initialize chart once
  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 200,
      layout: {
        background: { type: ColorType.Solid, color: "#0e1114" },
        textColor: "#9CA3AF",
      },
      grid: {
        vertLines: { color: "transparent" },
        horzLines: { color: "transparent" },
      },
      rightPriceScale: { borderVisible: false },
      timeScale: { borderVisible: false },
    });

    const areaSeries = chart.addAreaSeries({
      lineColor: "#3B82F6",
      topColor: "rgba(46, 147, 250, 0.00)",
      bottomColor: "rgba(46, 147, 250, 0.00)",
    });

    areaSeriesRef.current = areaSeries;
    chartRef.current = chart;

    window.addEventListener("resize", () => {
      chart.applyOptions({ width: chartContainerRef.current.clientWidth });
    });

    return () => {
      chart.remove();
      window.removeEventListener("resize", () => {});
    };
  }, []);

  // Update AreaSeries whenever walletValues change
  useEffect(() => {
    if (!areaSeriesRef.current || !walletValues?.total_value_usd) return;

    const lastTime = areaSeriesRef.current?.data?.slice(-1)[0]?.time || 0;
    let newTime = Math.floor(Date.now() / 1000);
    if (newTime <= lastTime) {
      newTime = lastTime + 1; // Ensure strictly increasing time
    }

    areaSeriesRef.current.update({
      time: newTime,
      value: walletValues.total_value_usd,
    });
  }, [walletValues]);

  // Optional: simulate live updates every 1 minute
  useEffect(() => {
    const interval = setInterval(() => {
      if (!areaSeriesRef.current || !walletValues?.total_value_usd) return;

      const lastTime = areaSeriesRef.current?.data?.slice(-1)[0]?.time || 0;
      let newTime = Math.floor(Date.now() / 1000);
      if (newTime <= lastTime) newTime = lastTime + 1;

      const randomChange = (Math.random() - 0.5) * 10; // For demo
      const newValue = walletValues.total_value_usd + randomChange;

      areaSeriesRef.current.update({ time: newTime, value: newValue });
    }, 60000); // 1 min

    return () => clearInterval(interval);
  }, [walletValues]);

  return <div ref={chartContainerRef} style={{ width: "100%", height: "200px" }} />;
};

export default WalletChart;
