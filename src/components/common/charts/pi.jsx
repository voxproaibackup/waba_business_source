import React from "react";
import ReactApexChart from "react-apexcharts";

const ReportsChart = ({ data }) => {
  console.log("📊 ReportsChart rendering with data:", data);

  // Validate data
  if (!data || !Array.isArray(data) || data.length === 0) {
    console.error("❌ Invalid data passed to ReportsChart:", data);
    return (
      <div style={{ padding: "20px", textAlign: "center", color: "#999" }}>
        <p>No data available for chart</p>
      </div>
    );
  }

  const state = {
    series: data,
    options: {
      chart: {
        height: 390,
        type: "radialBar",
        dropShadow: {
          enabled: true,
        },
      },
      plotOptions: {
        radialBar: {
          offsetY: 0,
          startAngle: 0,
          endAngle: 300,
          hollow: {
            margin: 5,
            size: "30%",
            background: "transparent",
            image: undefined,
          },
          dataLabels: {
            name: {
              show: true,
              fontSize: "14px",
            },
            value: {
              show: true,
              fontSize: "18px",
              fontWeight: "bold",
              formatter: function (val) {
                return val + "%";
              },
            },
          },
          barLabels: {
            enabled: true,
            useSeriesColors: true,
            offsetX: -8,
            fontSize: "14px",
            formatter: function (seriesName, opts) {
              return (
                seriesName + ": " + opts.w.globals.series[opts.seriesIndex] + "%"
              );
            },
          },
        },
      },
      colors: ["#868e96", "orange", "blue", "#4dabf7", "green", "red"],
      labels: ["Total", "Pending", "Sent", "Delivered", "Read", "Failed"],
      responsive: [
        {
          breakpoint: 480,
          options: {
            legend: {
              show: false,
            },
          },
        },
      ],
      legend: {
        show: true,
        position: "bottom",
        fontSize: "14px",
      },
    },
  };

  console.log("✅ ReportsChart state configured:", state);

  return (
    <div>
      <div id="chart">
        <ReactApexChart
          options={state.options}
          series={state.series}
          type="radialBar"
          height={390}
        />
      </div>
      <div id="html-dist"></div>
    </div>
  );
};

export default ReportsChart;
