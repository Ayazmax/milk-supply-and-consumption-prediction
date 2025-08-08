import React, { useEffect, useRef } from 'react';
import ApexCharts from 'apexcharts';

export default function Cgraph() {
  const chartRef1 = useRef(null);

  useEffect(() => {
    const chartOptions1 = {
      series: [
        {
          name: 'consumption',
          data: [31, 40, 28, 51, 42, 109, 100]
        },
      ],
      chart: {
        height: 350,
        type: 'area'
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        curve: 'smooth'
      },
      xaxis: {
        type: 'datetime',
        categories: [
          "2018-01",
          "2018-02",
          "2018-03",
          "2018-04",
          "2018-05",
          "2018-06",
          "2018-07"
        ]
      },
      tooltip: {
        x: {
          format: 'dd/MM/yy HH:mm'
        }
      }
    };

    const chart1 = new ApexCharts(chartRef1.current, chartOptions1);


    chart1.render();
    

    return () => {
      chart1.destroy();
    };
  }, []);

  return (
    <div className='new-container'> 
      <br />
      <br />
      <div className="dashboard-container">
        <div className="chart-container">
          <div id="chart" ref={chartRef1} />
        </div>
      </div>
    </div>
  );
} 
