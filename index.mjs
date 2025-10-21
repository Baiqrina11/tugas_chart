import Chart from "chart.js/auto";
import { createCanvas } from "canvas";
import http from "http";

const server = http.createServer((req, res) => {
  const width = 800;
  const height = 800;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext("2d");

  // Semua chart
  const charts = [
    {
      type: "bar",
      title: "Nilai Siswa",
      data: {
        labels: ["Romzy", "Zaldi", "Karan", "Aril", "Rina"],
        datasets: [
          {
            label: "Nilai",
            data: [60, 75, 85, 70, 65],
            backgroundColor: ["green", "red", "blue", "purple", "pink"],
          },
        ],
      },
    },
    {
      type: "line",
      title: "Perkembangan Nilai",
      data: {
        labels: ["Januari", "Februari", "Maret", "April", "Mei"],
        datasets: [
          {
            label: "Nilai",
            data: [80, 65, 75, 60, 85],
            borderColor: "#0d91e9ff",
            fill: false,
            tension: 0.2,
          },
        ],
      },
    },
    {
      type: "pie",
      title: "Persentase Kehadiran",
      data: {
        labels: ["Hadir", "Izin", "Sakit", "Alpha"],
        datasets: [
          {
            label: "Kehadiran",
            data: [60, 20, 15, 5],
            backgroundColor: [
              "#4CAF50",
              "#0d91e9ff",
              "#cbf800ff",
              "#f32315ff",
            ],
          },
        ],
      },
    },
    {
      // 🔹 Chart ke-4: Horizontal bar dengan banyak warna
      type: "bar",
      title: "Distribusi Populasi (Bar Menyamping Berwarna)",
      data: {
        labels: ["0-18", "19-35", "36-60", "61+"],
        datasets: [
          {
            label: "Populasi",
            data: [40, 60, 35, 20],
            backgroundColor: [
              "#FF5733", // oranye
              "#33FF57", // hijau
              "#3357FF", // biru
              "#FF33A6", // pink
            ],
            borderRadius: 5,
          },
        ],
      },
      options: {
        indexAxis: "y", // batang menyamping
        scales: {
          x: {
            beginAtZero: true,
          },
        },
        plugins: {
          title: {
            display: true,
            text: "Distribusi Populasi per Kelompok Umur",
          },
          legend: {
            display: false, // hanya satu dataset
          },
        },
      },
    },
  ];

  // Render semua chart dalam 1 canvas
  const chartSize = 350;
  const chartSpacing = 50;
  charts.forEach((chart, i) => {
    const x = (i % 2) * (chartSize + chartSpacing);
    const y = Math.floor(i / 2) * (chartSize + chartSpacing);
    const subCanvas = createCanvas(chartSize, chartSize);
    const subCtx = subCanvas.getContext("2d");

    new Chart(subCtx, {
      type: chart.type,
      data: chart.data,
      options: chart.options || {
        plugins: {
          title: { display: true, text: chart.title },
          legend: { display: true, position: "bottom" },
        },
      },
    });

    ctx.drawImage(subCanvas, x, y);
  });

  const buffer = canvas.toBuffer("image/png");
  res.writeHead(200, { "Content-Type": "image/png" });
  res.end(buffer);
});

server.listen(3000, () => {
  console.log("✅ Server jalan di http://localhost:3000");
});
