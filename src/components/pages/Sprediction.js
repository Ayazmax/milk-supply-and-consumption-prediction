import React, { useState } from 'react';
import Sgraph from './Sgraph';

const WeatherComboBox = () => {
  const milktype = [
    'Whole Milk',
    'Skim Milk',
    'Low-Fat Milk',
    'Organic Milk',
    'Lactose-Free Milk',
  ];

  const packagesize = [
    'Central Province',
    'Eastern Province',
    'Northern Province',
    'North Central Province',
    'North Western Province',
    'Sabaragamuwa Province',
    'Southern Province',
    'Uva Province',
    'Western Province',
  ];

  const province = [
    'Stable',
    'Recession',
    'Growth',
    'Inflation',
    'Unemployment',
  ];

  const targetaudience = [
    'Men',
    'Women',
    'Children',
    'Teenagers',
    'Young Adults',
  ];

  const exportmethod = [
    'Direct Exporting',
    'Indirect Exporting (through agents/distributors)',
    'Exporting through E-commerce platforms',
    'Joint Ventures/Partnerships in target market',
    'Licensing/Franchising',
  ];

  const [lastYearConsumptionRate, setLastYearConsumptionRate] = useState('');
  const [consumptionStatus, setConsumptionStatus] = useState('');

  const handlePredictConsumptionStatus = () => {
    if (lastYearConsumptionRate > 1000) {
      setConsumptionStatus('High');
    } else {
      setConsumptionStatus('Low');
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div>
        <h2>Milk Type</h2>
        <select>
          {milktype.map((condition, index) => (
            <option key={index} value={condition}>
              {condition}
            </option>
          ))}
        </select>
      </div>
      <div>
        <h2>Package Size</h2>
        <select>
          {packagesize.map((product, index) => (
            <option key={index} value={product}>
              {product}
            </option>
          ))}
        </select>
      </div>
      <div>
        <h2>Province</h2>
        <select>
          {province.map((condition, index) => (
            <option key={index} value={condition}>
              {condition}
            </option>
          ))}
        </select>
      </div>
      <div>
        <h2>Target Audience</h2>
        <select>
          {targetaudience.map((activity, index) => (
            <option key={index} value={activity}>
              {activity}
            </option>
          ))}
        </select>
      </div>
      <div>
        <h2>Export Method</h2>
        <select>
          {exportmethod.map((environment, index) => (
            <option key={index} value={environment}>
              {environment}
            </option>
          ))}
        </select>
      </div>
      <div>
        <h2>Last Year Consumption Rate</h2>
        <input
          type="text"
          value={lastYearConsumptionRate}
          onChange={(e) => setLastYearConsumptionRate(e.target.value)}
          style={{ width: '200px' }}
        />
      </div>
      <div>
        <button onClick={handlePredictConsumptionStatus} style={{ width: '200px' }}>
          Predict Consumption Status
        </button>
      </div>
      <div>
        <h2>Consumption Status: {consumptionStatus}</h2>
      </div>
      <div>
        {consumptionStatus && <Sgraph consumptionStatus={consumptionStatus} />}
      </div>
    </div>
  );
};

export default WeatherComboBox;
