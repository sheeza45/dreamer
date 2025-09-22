"use client";

import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import jsPDF from "jspdf";

// Sample dream log
const initialDreams = [
  { id: 1, dream: "Flying over mountains", interpretation: "You desire freedom and adventure", emotion: "Excited" },
  { id: 2, dream: "Being chased", interpretation: "Feeling anxious or pressured", emotion: "Anxious" },
  { id: 3, dream: "Finding treasure", interpretation: "Expecting rewards or success", emotion: "Hopeful" },
];

// Generate chart data
const generateEmotionChartData = (dreams: typeof initialDreams) => {
  const emotions: { [key: string]: number } = {};
  dreams.forEach((d) => {
    emotions[d.emotion] = (emotions[d.emotion] || 0) + 1;
  });
  return Object.keys(emotions).map((key) => ({ emotion: key, count: emotions[key] }));
};

export default function Page() {
  const [dreams, setDreams] = useState(initialDreams);
  const [dreamInput, setDreamInput] = useState("");
  const [interpretation, setInterpretation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Simulate AI interpretation
  const handleInterpretDream = () => {
    if (!dreamInput.trim()) return;
    setLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const emotions = ["Happy", "Excited", "Anxious", "Hopeful", "Calm"];
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      const randomInterpretation = `AI says: Your dream indicates ${randomEmotion.toLowerCase()} emotions.`;

      setInterpretation(randomInterpretation);
      setDreams([
        ...dreams,
        { id: dreams.length + 1, dream: dreamInput, interpretation: randomInterpretation, emotion: randomEmotion },
      ]);
      setDreamInput("");
      setLoading(false);
    }, 800);
  };

  // Export PDF
  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("AI Dream Log & Interpretations", 10, 20);
    doc.setFontSize(12);
    dreams.forEach((d, i) => {
      doc.text(`${i + 1}. Dream: ${d.dream}`, 10, 30 + i * 20);
      doc.text(`   Interpretation: ${d.interpretation}`, 10, 36 + i * 20);
      doc.text(`   Emotion: ${d.emotion}`, 10, 42 + i * 20);
    });
    doc.save("dream_log.pdf");
  };

  const emotionData = generateEmotionChartData(dreams);

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-purple-800 text-white p-6">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-5xl font-bold text-pink-400 mb-2">AI Dream Interpreter Dashboard</h1>
        <p className="text-gray-300">Type your dreams and get AI-powered interpretations!</p>
      </header>

      {/* Dream Input */}
      <section className="mb-12 max-w-3xl mx-auto bg-purple-800/70 p-6 rounded-xl shadow-lg border border-pink-500/40">
        <h2 className="text-2xl font-semibold text-pink-400 mb-4 text-center">📝 Enter Your Dream</h2>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Describe your dream..."
            value={dreamInput}
            onChange={(e) => setDreamInput(e.target.value)}
            className="flex-1 bg-purple-900 border border-pink-500/40 p-2 rounded-lg text-white"
          />
          <button
            onClick={handleInterpretDream}
            className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg"
          >
            {loading ? "Analyzing..." : "Interpret Dream"}
          </button>
        </div>
        {interpretation && <p className="text-gray-300 mt-2 text-center font-medium">Interpretation: {interpretation}</p>}
      </section>

      {/* Dream Log */}
      <section className="mb-12 max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold text-pink-400 mb-6 text-center">Dream Log</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {dreams.map((d) => (
            <div key={d.id} className="bg-purple-800/70 p-4 rounded-xl shadow-lg border border-pink-500/40 hover:scale-105 transition transform">
              <h3 className="text-xl font-bold text-pink-400">{d.dream}</h3>
              <p className="text-gray-300 mt-2">Interpretation: {d.interpretation}</p>
              <p className="text-gray-300 mt-1 font-semibold">Emotion: {d.emotion}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Emotion Chart */}
      <section className="bg-purple-800/70 p-6 rounded-xl border border-pink-500/40 shadow-lg mb-12 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-pink-400 mb-4 text-center">Emotion Analysis Chart</h2>
        <BarChart width={700} height={300} data={emotionData} className="mx-auto">
          <CartesianGrid strokeDasharray="3 3" stroke="#444" />
          <XAxis dataKey="emotion" stroke="#ccc" />
          <YAxis stroke="#ccc" />
          <Tooltip />
          <Legend />
          <Bar dataKey="count" fill="#f472b6" />
        </BarChart>
      </section>

      {/* Export PDF */}
      <div className="text-center mb-12">
        <button
          onClick={handleExportPDF}
          className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-xl font-semibold"
        >
          Export Dream Log as PDF
        </button>
      </div>

      <footer className="mt-16 text-sm text-gray-400 text-center">
        🌌 Built with Next.js 15 + Tailwind CSS + jsPDF | Unique Dream Dashboard
      </footer>
    </main>
  );
}
