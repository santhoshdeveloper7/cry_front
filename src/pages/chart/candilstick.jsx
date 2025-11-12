import React, { useEffect, useRef, useState } from "react";

// lightweight-charts library
import { createChart, CrosshairMode } from "lightweight-charts";

// Framor motion
import { motion, easeInOut } from "framer-motion";

// react icons
import { BiCandles } from "react-icons/bi";
import { LuDot } from "react-icons/lu";
import { BiSolidUpArrow } from "react-icons/bi";
import { BiSolidDownArrow } from "react-icons/bi";
import { BsInfoCircleFill } from "react-icons/bs";
import { FaPlusCircle } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";
import { RxDotFilled } from "react-icons/rx";
import { IoSearch } from "react-icons/io5";
import { FaStar } from "react-icons/fa";

const Chart = () => {

    const [activeTab, setActiveTab] = useState("all")
    const [tradeType, setTradeType] = useState("Limit")
    const [historyTab, setHistoryTab] = useState(1)
    const [valueTab, setValueTab] = useState(1)
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const [drop, setDrop] = useState(false)
    const [selectedSymbol, setSelectedSymbol] = useState("BTCUSDT")    
    const [interval, setIntervalType] = useState("1m")
    const [price, setPrice] = useState(null)
    const [high, setHigh] = useState(null)
    const [low, setLow] = useState(null)
    const [volume, setVolume] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [priceColor, setPriceColor] = useState("#3DFF2B");
    const [prevPrice, setPrevPrice] = useState(null)  
    const [amount, setAmount] = useState("")
    const [total, setTotal] = useState("")

    const candleChartRef = useRef()
    const volumeChartRef = useRef()
    const candleSeries = useRef()
    const volumeSeries = useRef()
    const wsRef = useRef(null)
    const priceIntervalRef = useRef(null)
    const chartDataRef = useRef([]) 
    const volumeDataRef = useRef([]) 
    const prevPriceRef = useRef(null)

    const symbols = ["BTCUSDT", "ETHUSDT", "BNBUSDT"]

    const toggleDropdown = () => setDropdownOpen(prev => !prev)
    const toggleDrop = () => setDrop(prev => !prev)

    const handleHistoryTab = ( tab ) => setHistoryTab(tab)

    const getBaseCurrency = (symbol) => symbol.replace("USDT", "")
    const getQuoteCurrency = (symbol) => "USDT"

    const handleSelectSymbol = (symbol) => {
        setSelectedSymbol(symbol)
        setDropdownOpen(false)
        setAmount("")
        setTotal("")
    }
    
    // Initialize chart + series with style
    const createCandlestickChart = (container) => {
        const chart = createChart(container, {
            layout: { 
                background: { 
                    color: "#000" 
                }, 
                textColor: "#d1d4dc",
            },
            grid: {
                vertLines: { 
                    color: "#1e2a3a" 
                },
                horzLines: { 
                    color: "#1e2a3a" 
                },
            },
            width: container.clientWidth,
            height: 450,
            timeScale: { 
                timeVisible: true, 
                secondsVisible: false, 
                borderColor: "#1e2a3a" 
            },
            rightPriceScale: { 
                borderColor: "#1e2a3a" 
            },
            crosshair: { 
                mode: CrosshairMode.Normal 
            },
        })
    
        const series = chart.addCandlestickSeries({
            upColor: "#3DFF2B",
            downColor: "#FF2C2C",
            borderUpColor: "#3DFF2B",
            borderDownColor: "#FF2C2C",
            wickUpColor: "#3DFF2B",
            wickDownColor: "#FF2C2C",
        })
    
        return { chart, series }
    }

    const createVolumeChart = (container) => {
        const chart = createChart(container, {
            layout: { 
                background: { 
                    color: "#000" 
                }, 
                textColor: "#d1d4dc" 
            },
            grid: {
                vertLines: { 
                    color: "#1e2a3a" 
                },
                horzLines: { 
                    color: "#1e2a3a" 
                },
            },
            width: container.clientWidth,
            height: 250,
            timeScale: { 
                timeVisible: true, 
                secondsVisible: false, 
                borderColor: "#1e2a3a" 
            },
            leftPriceScale: { 
                visible: false 
            },  
            rightPriceScale: { 
                visible: true, 
                borderColor: "#1e2a3a" 
            }, 
            crosshair: { 
                mode: CrosshairMode.Normal 
            },
        });
    
        const series = chart.addHistogramSeries({
            priceFormat: { 
                type: "volume" 
            },
            priceScaleId: "right", 
            scaleMargins: { 
                top: 0.1, bottom: 0 
            },
        })
    
        return { chart, series };
    }

    // Fetch initial data + setup WebSocket
    const initChartData = async (symbol, intervalType) => {
        setIsLoading(true);
        if (wsRef.current) wsRef.current.close()
    
        try {
            const res = await fetch(
              `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${intervalType}&limit=1000`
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
            
            // Store both candle and volume data for reference
            chartDataRef.current = candleData;
            volumeDataRef.current = volumeData;

            const last = data[data.length - 1];
            setHigh(parseFloat(last[2]).toFixed(2));
            setLow(parseFloat(last[3]).toFixed(2));
            setVolume(parseFloat(last[5]).toFixed(2));
            setPrice(parseFloat(last[4]).toFixed(2));

            // WebSocket for live updates with dynamic symbol
            const ws = new WebSocket(
              `wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@kline_${intervalType}`
            );
            wsRef.current = ws;
    
            ws.onmessage = (event) => {
                const msg = JSON.parse(event.data);
                if (msg.k) {
                    const k = msg.k;
                    const newCandle = {
                        time: k.t / 1000,
                        open: parseFloat(k.o),
                        high: parseFloat(k.h),
                        low: parseFloat(k.l),
                        close: parseFloat(k.c),
                    };
                    
                    const newVolume = {
                        time: k.t / 1000,
                        value: parseFloat(k.v),
                        color: parseFloat(k.c) > parseFloat(k.o) ? "#3DFF2B" : "#FF2C2C",
                    };

                    // Update both candle and volume data references
                    const currentCandleData = [...chartDataRef.current];
                    const currentVolumeData = [...volumeDataRef.current];
                    const lastCandleIndex = currentCandleData.length - 1;
                    
                    if (k.x) {
                        // Candle is closed - add new candle and volume
                        currentCandleData.push(newCandle);
                        currentVolumeData.push(newVolume);
                        if (currentCandleData.length > 1000) {
                            currentCandleData.shift();
                            currentVolumeData.shift();
                        }
                    } else {
                        // Candle is still open - update last candle and volume
                        if (currentCandleData.length > 0) {
                            currentCandleData[lastCandleIndex] = newCandle;
                            currentVolumeData[lastCandleIndex] = newVolume;
                        }
                    }
                    
                    chartDataRef.current = currentCandleData;
                    volumeDataRef.current = currentVolumeData;
                    
                    // Update both charts
                    candleSeries.current.update(newCandle);
                    volumeSeries.current.update(newVolume);

                    // Update state
                    setHigh(parseFloat(k.h).toFixed(2));
                    setLow(parseFloat(k.l).toFixed(2));
                    setVolume(parseFloat(k.v).toFixed(2));
                    setPrice(parseFloat(k.c).toFixed(2));
                }
            };

        } catch (err) {
            console.error("Chart data fetch error:", err);
        } finally {
            setIsLoading(false);
        }
    }

    const startPricePolling = (symbol) => {
        const fetchPrice = async () => {
            try {
                const res = await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`);
                const data = await res.json();
                const livePrice = parseFloat(data.price)

  // Compare with previous price if available
    if (prevPrice !== null) {
        if (livePrice > prevPrice) {
          setPriceColor("#3DFF2B")
        } else if (livePrice < prevPrice) {
          setPriceColor("#FF2C2C"); // Red when price decreases
        }
    }

      // Update states
      setPrevPrice(livePrice);
      setPrice(livePrice.toFixed(2));

                // Only update the last candle and volume if we have data
                if (candleSeries.current && chartDataRef.current.length > 0 && volumeDataRef.current.length > 0) {
                    const currentCandleData = [...chartDataRef.current];
                    const currentVolumeData = [...volumeDataRef.current];
                    const lastCandleIndex = currentCandleData.length - 1;
                    const lastCandle = currentCandleData[lastCandleIndex];
                    const lastVolume = currentVolumeData[lastCandleIndex];
                    
                    // Create updated candle with new price
                    const updatedCandle = {
                        ...lastCandle,
                        close: livePrice,
                        high: Math.max(lastCandle.high, livePrice),
                        low: Math.min(lastCandle.low, livePrice),
                    };
                    
                    // Create updated volume with current color
                    const updatedVolume = {
                        ...lastVolume,
                        color: livePrice >= lastCandle.open ? "#3DFF2B" : "#FF2C2C",
                    };
                    
                    // Update the references
                    currentCandleData[lastCandleIndex] = updatedCandle;
                    currentVolumeData[lastCandleIndex] = updatedVolume;
                    
                    chartDataRef.current = currentCandleData;
                    volumeDataRef.current = currentVolumeData;
                    
                    // Update both charts
                    candleSeries.current.update(updatedCandle);
                    volumeSeries.current.update(updatedVolume);
                }
            } catch (err) {
                console.error("Price polling error:", err);
            }
        };

        fetchPrice(); // Initial fetch

        if (priceIntervalRef.current) clearInterval(priceIntervalRef.current);
        priceIntervalRef.current = setInterval(fetchPrice, 5000);
    };

    useEffect(() => {
        const { chart: mainChart, series: mainSeries } = createCandlestickChart(candleChartRef.current);
        candleSeries.current = mainSeries;

        const { chart: volChart, series: volSeries } = createVolumeChart(volumeChartRef.current);
        volumeSeries.current = volSeries;

        const handleResize = () => {
            mainChart.applyOptions({ width: candleChartRef.current.clientWidth });
            volChart.applyOptions({ width: volumeChartRef.current.clientWidth });
        };
        
        window.addEventListener("resize", handleResize);

        return () => {
            mainChart.remove();
            volChart.remove();
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const handleIntervalChange = (newInterval) => {
        setIntervalType(newInterval);
        initChartData(selectedSymbol, newInterval);
    };

    useEffect(() => {
        initChartData(selectedSymbol, interval);
        startPricePolling(selectedSymbol);
    
        return () => {
            if (wsRef.current) wsRef.current.close();
            if (priceIntervalRef.current) clearInterval(priceIntervalRef.current);
        };
    }, [selectedSymbol, interval]);

useEffect(() => {
    if (amount && !isNaN(amount)) {
      setTotal((parseFloat(amount) * parseFloat(price)).toFixed(6));
    } else {
      setTotal("");
    }
}, [amount, price]);

useEffect(() => {
    const interval = setInterval(() => {
      const newPrice = price + (Math.random() - 0.5) * 100;
      setPrice(newPrice.toFixed(2));
      setPriceColor(newPrice > price ? "#3DFF2B" : "#FF3B30");
    }, 3000);
    return () => clearInterval(interval);
}, [price]);

  return (
    <div className='grid grid-cols-4 gap-5'>
        <motion.div 
            className='h-full col-span-1 p-4 rounded-[20px] bg-[#0F1827] shadow-[0_0_30px_0_rgba(0,0,0,0.1)] border border-[rgba(9,36,75,0.2)]'
            initial={{
                opacity: 0,
                y: "10px"
            }}
            whileInView={{
                opacity: 1,
                y: "0px"
            }}
            transition={{
                duration: 0.6,
                ease: easeInOut,
                delay: 0.2,
            }}
            viewport={{once:true}}
        >
            <button className="text-[#fff] cursor-pointer font-medium text-sm dash__tableBtn px-6 py-2">Order Book</button>
            <div className="">
                <div className="grid grid-cols-3 my-4">
                    <span
                        onClick={() => setActiveTab("all")}
                        className={`text-center block h-[30px] text-sm font-medium cursor-pointer ${
                          activeTab === "all"
                            ? "border-b-4 border-[#366FFF] text-white"
                            : "text-[#999]"
                        }`}
                    >
                        All
                    </span>
            
                    <span
                        onClick={() => setActiveTab("buy")}
                        className={`text-center block h-[30px] text-sm font-medium cursor-pointer ${
                          activeTab === "buy"
                            ? "border-b-4 border-[#366FFF] text-[#3DFF2B]"
                            : "text-[#3DFF2B]"
                        }`}
                    >
                        Buy
                    </span>
            
                    <span
                        onClick={() => setActiveTab("sell")}
                        className={`text-center block h-[30px] text-sm font-medium cursor-pointer ${
                          activeTab === "sell"
                            ? "border-b-4 border-[#366FFF] text-[#FF2C2C]"
                            : "text-[#FF2C2C]"
                        }`}
                    >
                      Sell
                    </span>
                </div>   

                {activeTab === "all" && (
                    <div>
                        <div className="grid grid-cols-3 bg-[#2D384B] border-b border-[#404040] px-3 py-2">
                            <span className="text-center text-sm text-[#999] font-medium block">
                                Price(INR)
                            </span>
                            <span className="text-center text-sm text-[#999] font-medium block">
                                Qty(BTC)
                            </span>
                            <span className="text-center text-sm text-[#999] font-medium block">
                                Total(INR)
                            </span>
                        </div>
                        {[1, 2, 3,4,5].map((_, i) => (
                            <div key={i} className="grid grid-cols-3">
                                <span className="text-center px-3 py-2 text-[#3DFF2B] text-base">
                                    395827838
                                </span>
                                <span className="text-center px-3 py-2 text-[#999] text-base">
                                    395827838
                                </span>
                                <span className="text-center px-3 py-2 text-[#999] text-base">
                                    395827838
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            
                {activeTab === "buy" && (
                    <div className="text-center py-5 text-[#3DFF2B] text-lg font-medium">
                        Buy Data Section
                    </div>
                )}
            
                {activeTab === "sell" && (
                    <div className="text-center py-5 text-[#FF2C2C] text-lg font-medium">
                        Sell Data Section
                    </div>
                )}

            </div>    
            
            <div className='bg-[#2D384B] w-full h-13 grid place-content-center mb-5'>
                <span className='text-[#15FF00] text-lg font-bold flex items-center justify-center gap-2 px-3'>395827838 <BiSolidUpArrow className='text-xs' /> </span>
            </div>
            
            <div>
                {activeTab === "all" && (
                    <div>
                        <div className="grid grid-cols-3 bg-[#2D384B] border-b border-[#404040] px-3 py-2">
                            <span className="text-center text-sm text-[#999] font-medium block">
                                Price(INR)
                            </span>
                            <span className="text-center text-sm text-[#999] font-medium block">
                                Qty(BTC)
                            </span>
                            <span className="text-center text-sm text-[#999] font-medium block">
                                Total(INR)
                            </span>
                        </div>
                        {[1, 2, 3,4,5].map((_, i) => (
                            <div key={i} className="grid grid-cols-3">
                                <span className="text-center px-3 py-2 text-[#FF2C2C] text-base">
                                    395827838
                                </span>
                                <span className="text-center px-3 py-2 text-[#999] text-base">
                                    395827838
                                </span>
                                <span className="text-center px-3 py-2 text-[#999] text-base">
                                    395827838
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            
                {activeTab === "buy" && (
                    <div className="text-center py-5 text-[#3DFF2B] text-lg font-medium">
                        Buy Data Section
                    </div>
                )}
            
                {activeTab === "sell" && (
                    <div className="text-center py-5 text-[#FF2C2C] text-lg font-medium">
                        Sell Data Section
                    </div>
                )}
            </div>
        </motion.div>

        {/* Chart  */}
        <motion.div 
            className="rounded-[20px] col-span-2 bg-[#0F1827] shadow-lg border border-[rgba(9,36,75,0.2)] p-5"
        initial={{
                opacity: 0,
                y: "10px"
            }}
            whileInView={{
                opacity: 1,
                y: "0px"
            }}
            transition={{
                duration: 0.6,
                ease: easeInOut,
                delay: 0.4,
            }}
            viewport={{once:true}}
        >
            <div className="flex items-center gap-3">
                <div className="relative w-fit">
                    <span className="text-white font-semibold flex items-center gap-10 cursor-pointer" onClick={toggleDropdown}> {selectedSymbol} <MdKeyboardArrowDown className={`${dropdownOpen ? "rotate-180" : "rotate-0"}`} /></span>
                    <div
                        className={`bg-[#000] w-full overflow-hidden flex flex-col shadow-[0_0_30px_0_rgba(0,0,0,0.1)] border border-[rgba(9,36,75,0.2)] rounded-lg absolute mt-1 z-10 transition-all duration-300 ease-in-out
                        ${dropdownOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}
                    >
                        {symbols.map((sym) => (
                            <span
                                key={sym}
                                className="px-4 py-2 text-xs text-[#fff] font-medium hover:bg-[#6868687a] cursor-pointer"
                                onClick={() => handleSelectSymbol(sym)}
                            >
                                {sym}
                            </span>
                        ))}
                    </div>
                </div>
                <span className="text-white flex items-center gap-2"><LuDot className="text-xl" /> { interval }</span>
                <span className="text-white flex items-center gap-2"><LuDot className="text-xl" /> Binance</span>
            </div>
    
            <div className="flex items-center">
                <div className="flex items-center gap-10 mt-5">
                    <div>
                        <span className="text-[#999] font-semibold">High</span>
                        <span className="text-white block mt-1">{high || "--"}</span>
                    </div>
                    <div>
                        <span className="text-[#999] font-semibold">Low</span>
                        <span className="text-white block mt-1">{low || "--"}</span>
                    </div>
                    <div>
                        <span className="text-[#999] font-semibold">Volume</span>
                        <span className="text-white block mt-1">{volume || "--"}</span>
                    </div>
                </div>
        
                <div className="ml-auto relative">
                    <div className="absolute top-[-15px] left-[-8px] text-white text-xs w-fit flex items-center font-normal"> <RxDotFilled className="text-[#FF2C2C] text-xl" /> Live</div>
                    <div className="flex items-center gap-1 mt-2">
                        <span style={{ color: priceColor }} className="text-xl font-bold"> ${price || "Loading..."} </span>
                        {priceColor === "#3DFF2B" && <BiSolidUpArrow className="text-xs text-[#3DFF2B]" />}
                        {priceColor === "#FF2C2C" && <BiSolidDownArrow className="text-xs text-[#FF2C2C]" />}
                    </div>
               </div>
            </div>
    
            <div className="flex items-center my-5">
                <div className="flex items-center gap-10 border-r border-[#444] pr-10">
                    {["1m", "15m", "30m", "1h"].map((intv) => (
                        <button
                            key={intv}
                            onClick={() => handleIntervalChange(intv)}
                            disabled={isLoading}
                            className={`text-sm font-semibold transition-colors ${
                              interval === intv ? "text-[#3DFF2B]" : "text-[#999] hover:text-white"
                            } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                            {intv.toUpperCase()}
                        </button>
                    ))}
                </div>
                <div className="pl-3 flex items-center gap-3">
                    <BiCandles className="text-white cursor-pointer hover:text-[#3DFF2B]" />
                </div>
            </div>
    
            <div ref={candleChartRef} className="w-full h-[450px] border border-[#2b2b2b] rounded-md mb-4" />
            <div ref={volumeChartRef} className="w-full h-[250px] border border-[#2b2b2b] rounded-md" />
        </motion.div>

        <div>
            <motion.div 
                className='h-fit col-span-1 p-5 rounded-[20px] bg-[#0F1827] shadow-[0_0_30px_0_rgba(0,0,0,0.1)] border border-[rgba(9,36,75,0.2)]'
                initial={{
                    opacity: 0,
                    y: "10px"
                }}
                whileInView={{
                    opacity: 1,
                    y: "0px"
                }}
                transition={{
                    duration: 0.6,
                    ease: easeInOut,
                    delay: 0.6,
                }}
                viewport={{once:true}}
            >
                <div className='buy__div text-base font-bold text-[#EAECEF] rounded-[10px] px-3 grid place-content-center h-12'>Buy</div>
                <div className="flex items-center mb-3">
                    {["Limit", "Market", "Stop-limit"].map((type) => (
                      <span
                        key={type}
                        className={`cursor-pointer font-medium text-base px-6 py-1 ${
                          tradeType === type
                            ? "text-white border-b-4 border-[#366FFF]"
                            : "text-[#848E9C]"
                        }`}
                        onClick={() => setTradeType(type)}
                      >
                        {type}
                      </span>
                    ))}
                    <span className="text-[#848E9C] ml-auto">
                      <BsInfoCircleFill />
                    </span>
                </div>
                <div className='flex items-center gap-1 my-3'>
                    <span className='block text-[#848E9C] font-normal text-sm'>Avbl</span>
                    <span className='block text-sm font-normal ml-2' style={{ color: priceColor }}> ${ price } </span>
                    <div className="relative w-fit ml-auto">
                        <span className="text-white font-semibold flex items-center gap-5 cursor-pointer text-sm" onClick={toggleDrop}> {selectedSymbol} <MdKeyboardArrowDown className={`${drop ? "rotate-180" : "rotate-0"}`} /></span>
                        <div
                            className={`bg-[#000] w-full overflow-hidden flex flex-col shadow-[0_0_30px_0_rgba(0,0,0,0.1)] border border-[rgba(9,36,75,0.2)] rounded-lg absolute mt-1 z-10 transition-all duration-300 ease-in-out
                            ${drop ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}
                        >
                            {symbols.map((sym) => (
                                <span
                                    key={sym}
                                    className="px-4 py-2 text-xs text-[#fff] font-medium hover:bg-[#6868687a] cursor-pointer"
                                    onClick={() => handleSelectSymbol(sym)}
                                >
                                    {sym}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                <form className="flex flex-col gap-4">
                    <div className="rounded-sm bg-[#2D384BE6] h-11 px-3 flex items-center">
                        <span className="text-[#848E9C] text-sm font-normal">Price</span>
                        <div className="flex items-center gap-1 ml-auto">
                            <input
                                type="text"
                                placeholder="Price"
                                className="border-none outline-none h-full w-[80px] max-w-fit text-[#EAECEF] text-sm font-normal bg-transparent"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                disabled={tradeType === "Market"}
                                style={{
                                    color: tradeType === "Market" ? "#848E9C" : "#EAECEF",
                                    cursor: tradeType === "Market" ? "not-allowed" : "text",
                                }}
                            />
                            <span className="text-[#EAECEF] ml-3">{getQuoteCurrency(selectedSymbol)}</span>
                        </div>
                    </div>

        {/* Amount */}
        <div className="rounded-sm bg-[#2D384BE6] h-11 px-3 flex items-center">
            <span className="text-[#848E9C] text-sm font-normal">Amount</span>
            <div className="flex items-center gap-1 ml-auto">
                <input
                    type="text"
                    placeholder=""
                    className="border-none outline-none h-full w-[80px] max-w-fit placeholder:text-[#848E9C] placeholder:text-sm text-white text-sm font-normal bg-transparent"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
                <span className="text-[#EAECEF] ml-3">{getBaseCurrency(selectedSymbol)}</span>
            </div>
        </div>

        <div className='flex items-center justify-between'> <span className='square__active block'></span> <span className='square__line'></span> <span className='square__box'></span> <span className='square__line'></span> <span className='square__box'></span> <span className='square__line'></span> <span className='square__box'></span> <span className='square__line'></span> <span className='square__box'></span> </div>

        {/* Total */}
        <div className="rounded-sm bg-[#2D384BE6] h-11 px-3 flex items-center">
          <input
            type="text"
            placeholder="Total"
            className="border-none outline-none h-full w-full placeholder:text-[#848E9C] placeholder:text-sm text-white text-sm font-normal bg-transparent"
            value={total}
            readOnly
          />
          <span className="text-[#EAECEF] ml-3">{getQuoteCurrency(selectedSymbol)}</span>
        </div>

        <button className="h-11 bg-[#3DFF2B] rounded-sm w-full text-white text-base font-bold">
          Buy
        </button>
      </form>
            </motion.div>

            <motion.div 
                className='mt-5 h-fit col-span-1 p-5 rounded-[20px] bg-[#0F1827] shadow-[0_0_30px_0_rgba(0,0,0,0.1)] border border-[rgba(9,36,75,0.2)]'
                initial={{
                    opacity: 0,
                    y: "10px"
                }}
                whileInView={{
                    opacity: 1,
                    y: "0px"
                }}
                transition={{
                    duration: 0.6,
                    ease: easeInOut,
                    delay: 0.8,
                }}
                viewport={{once:true}}
            >
                <div className='buy__div text-base font-bold text-[#EAECEF] rounded-[10px] px-3 grid place-content-center h-12'>Sell</div>
                <div className='flex items-center'>
                    <span className='block text-white font-medium text-base px-6 py-1 border-b-4 border-[#366FFF]'>Limit</span>
                    <span className='block text-[#848E9C] font-medium text-base px-6 py-1'>Market</span>
                    <span className='flex items-center gap-2 text-[#848E9C] font-medium text-base px-6 py-1'>Stop-limit <BiSolidDownArrow className='text-[10px]' /> </span> 
                    <span className='block text-[#848E9C] font-medium text-base py-1'> <BsInfoCircleFill /> </span>
                </div>
                <div className='flex items-center gap-2 my-3'>
                    <span className='block text-[#848E9C] font-normal text-sm'>Avbl</span>
                    <span className='block text-[#EAECEF] text-sm font-normal ml-2'>9,500.0564107 USDT</span>
                    <span className='block text-[#366FFF] text-sm'> <FaPlusCircle /> </span>
                </div>
                <form className='flex flex-col gap-4'>
                    <div className='rounded-sm bg-[#2D384BE6] h-11 px-3 flex items-center'>
                        <input type="text" placeholder='Price' className='border-none outline-none h-full w-full placeholder:text-[#848E9C] placeholder:text-sm text-white text-sm font-normal' />
                        <span className='text-[#EAECEF] font-normal text-md'>19972.90</span>
                        <span className='text-[#EAECEF] font-normal text-md ml-3'>USDT</span>
                    </div>
                    <div className='rounded-sm bg-[#2D384BE6] h-11 px-3 flex items-center'>
                        <input type="text" placeholder='Amount' className='border-none outline-none h-full w-full placeholder:text-[#848E9C] placeholder:text-sm text-white text-sm font-normal' />
                        <span className='text-[#EAECEF] font-normal text-md ml-3'>BTC</span>
                    </div>
                    <div className='flex items-center justify-between'>
                        <span className='square__active block'></span>
                        <span className='square__line'></span>
                        <span className='square__box'></span>
                        <span className='square__line'></span>
                        <span className='square__box'></span>
                        <span className='square__line'></span>
                        <span className='square__box'></span>
                        <span className='square__line'></span>
                        <span className='square__box'></span>
                    </div>
                    <div className='rounded-sm bg-[#2D384BE6] h-11 px-3 flex items-center'>
                        <input type="text" placeholder='Total' className='border-none outline-none h-full w-full placeholder:text-[#848E9C] placeholder:text-sm text-white text-sm font-normal' />
                        <span className='text-[#EAECEF] font-normal text-md ml-3'>BTC</span>
                    </div>
                    <button className='h-11 bg-[#FF2C2C] rounded-sm w-full text-white text-base font-bold'>Sell</button>
                </form>
            </motion.div>
        </div> 

        <motion.div 
            className='h-fit col-span-1 p-4 rounded-[20px] bg-[#0F1827] shadow-[0_0_30px_0_rgba(0,0,0,0.1)] border border-[rgba(9,36,75,0.2)]'
            initial={{
                opacity: 0,
                y: "10px"
            }}
            whileInView={{
                opacity: 1,
                y: "0px"
            }}
            transition={{
                duration: 0.6,
                ease: easeInOut,
                delay: 1,
            }}
            viewport={{once:true}}
        >
            <div className="w-full h-8 rounded-sm bg-[#2D384B] flex items-center gap-2 px-4">
                <span className="text-[#5E6673]"> <IoSearch /> </span>
                <input type="text" placeholder="Search" className="text-[#5E6673] border-none outline-none" />
            </div>
            <div className="mt-4 mb-2 flex items-center justify-between h-8 px-5 bg-[#2D384B]">
                <span
                    onClick={() => setValueTab(1)}
                    className={`text-center block text-sm font-medium cursor-pointer ${
                      valueTab === 1
                        ? "text-[#366FFF]"
                        : "text-[#999]"
                    }`}
                >
                    <FaStar />
                </span>
        
                <span
                    onClick={() => setValueTab(2)}
                    className={`text-center block  text-sm font-medium cursor-pointer ${
                      valueTab === 2
                        ? "text-[#366FFF]"
                        : "text-[#999]"
                    }`}
                >
                    All
                </span>
        
                <span
                    onClick={() => setValueTab(3)}
                    className={`text-center block text-sm font-medium cursor-pointer ${
                      valueTab === 3
                        ? "text-[#366FFF]"
                        : "text-[#999]"
                    }`}
                >
                    INR
                </span>

                <span
                    onClick={() => setValueTab(4)}
                    className={`text-center block text-sm font-medium cursor-pointer ${
                      valueTab === 4
                        ? "text-[#366FFF]"
                        : "text-[#999]"
                    }`}
                >
                    USDT
                </span>
            </div> 

            <div>
                <div className="grid grid-cols-3 py-2">
                    <span className="text-[#848E9C] font-normal text-xs block text-left">Pair</span>
                    <span className="text-[#848E9C] font-normal text-xs block text-center">Price</span>
                    <span className="text-[#848E9C] font-normal text-xs block text-right">Change</span>
                </div>
                <div className="grid grid-cols-3 py-3">
                    <span className="text-[#848E9C] text-xs flex items-center gap-1 text-left"> <FaStar /> <span className="text-[#EAECEF]">APE /</span> BTC </span>
                    <span className="text-[#B7BDC6] text-xs font-normal text-center">0.00020052</span>
                    <span className="text-[#FF2C2C] text-xs font-normal text-right">-0.34%</span>
                </div>
                <div className="grid grid-cols-3 py-3">
                    <span className="text-[#848E9C] text-xs flex items-center gap-1 text-left"> <FaStar /> <span className="text-[#EAECEF]">APE /</span> BTC </span>
                    <span className="text-[#B7BDC6] text-xs font-normal text-center">0.00020052</span>
                    <span className="text-[#FF2C2C] text-xs font-normal text-right">-0.34%</span>
                </div>
                <div className="grid grid-cols-3 py-3">
                    <span className="text-[#848E9C] text-xs flex items-center gap-1 text-left"> <FaStar /> <span className="text-[#EAECEF]">AVAX /</span> ETH </span>
                    <span className="text-[#B7BDC6] text-xs font-normal text-center">0.00020052</span>
                    <span className="text-[#3DFF2B] text-xs font-normal text-right">+0.75%</span>
                </div>
            </div>
        </motion.div>
        
        <motion.div 
            className='h-fit col-span-3 p-5 rounded-[20px] bg-[#0F1827] shadow-[0_0_30px_0_rgba(0,0,0,0.1)] border border-[rgba(9,36,75,0.2)]'
            initial={{
                opacity: 0,
                y: "10px"
            }}
            whileInView={{
                opacity: 1,
                y: "0px"
            }}
            transition={{
                duration: 0.6,
                ease: easeInOut,
                delay: 1.2,
            }}
            viewport={{once:true}}
        >
            <div className="my-4 flex items-center gap-8">
                <span
                    onClick={() => setHistoryTab(1)}
                    className={`text-center block h-[30px] text-sm font-medium cursor-pointer ${
                      historyTab === 1
                        ? "border-b-4 border-[#366FFF] text-white"
                        : "text-[#999]"
                    }`}
                >
                    Open Orders
                </span>
        
                <span
                    onClick={() => setHistoryTab(2)}
                    className={`text-center block h-[30px] text-sm font-medium cursor-pointer ${
                      historyTab === 2
                        ? "border-b-4 border-[#366FFF] text-white"
                        : "text-[#999]"
                    }`}
                >
                    Order History
                </span>
        
                <span
                    onClick={() => setHistoryTab(3)}
                    className={`text-center block h-[30px] text-sm font-medium cursor-pointer ${
                      historyTab === 3
                        ? "border-b-4 border-[#366FFF] text-white"
                        : "text-[#999]"
                    }`}
                >
                    Trade History
                </span>

                <span
                    onClick={() => setHistoryTab(4)}
                    className={`text-center block h-[30px] text-sm font-medium cursor-pointer ${
                      historyTab === 4
                        ? "border-b-4 border-[#366FFF] text-white"
                        : "text-[#999]"
                    }`}
                >
                    Funds
                </span>
            </div>  

            <div className="trade__table">
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Pair</th>
                            <th>Type</th>
                            <th>Side</th>
                            <th>Price</th>
                            <th>Amount</th>
                            <th>Amount per Iceberg Order</th>
                            <th>Filled</th>
                            <th>Total</th>
                            <th>Trigger Conditions</th>
                            <th>SOR</th>
                            <th>TP/SL</th>
                            <th>Cancel all</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="mb-2">
                            <td>29/09/2025</td>
                            <td>APE/BTC</td>
                            <td>Type 1</td>
                            <td>Side 2</td>
                            <td>0.0035</td>
                            <td>35,200</td>
                            <td>4,200</td>
                            <td>Filled 2</td>
                            <td>56j678956341</td>
                            <td>1</td>
                            <td>18</td>
                            <td>60</td>
                            <td>Complete</td>
                        </tr>
                        <tr>
                            <td>29/09/2025</td>
                            <td>APE/BTC</td>
                            <td>Type 1</td>
                            <td>Side 2</td>
                            <td>0.0035</td>
                            <td>35,200</td>
                            <td>4,200</td>
                            <td>Filled 2</td>
                            <td>56j678956341</td>
                            <td>1</td>
                            <td>18</td>
                            <td>60</td>
                            <td>Complete</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </motion.div>
     
    </div>
  )
}

export default Chart;
