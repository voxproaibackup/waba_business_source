import React from "react";
import ReactApexChart from "react-apexcharts";

const ReportsChart = ({ data }) => {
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
              show: false,
            },
            value: {
              show: false,
            },
          },
          barLabels: {
            enabled: true,
            useSeriesColors: true,
            offsetX: -8,
            fontSize: "16px",
            formatter: function (seriesName, opts) {
              return (
                seriesName + ":  " + opts.w.globals.series[opts.seriesIndex]
              );
            },
          },
        },
      },
      colors: ["#868e96", "orange", "blue", "#4dabf7", "green", "red"],
      labels: ["Total", "pending", "Sent", "Deliverd", "Read", "Failed"],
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
    },
  };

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
