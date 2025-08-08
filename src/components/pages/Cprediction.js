import React, { useState } from 'react';
import Cgraph from './Cgraph';

const WeatherComboBox = () => {
  const weatherConditions = [
    'Sunny',
    'Cloudy',
    'Rainy',
    'Thunderstorm',
    'Snowy',
  ];

  const milkProducts = [
    'Milk',
    'Cheese',
    'Yogurt',
    'Butter',
    'Cream',
  ];

  const economicConditions = [
    'Stable',
    'Recession',
    'Growth',
    'Inflation',
    'Unemployment',
  ];

  const competitorActivities = [
    'Product Launch',
    'Price Reduction',
    'Marketing Campaign',
    'Expansion',
    'Partnership',
  ];

  const regulatoryEnvironment = [
    'Strict Regulations',
    'Deregulation',
    'Industry Standards',
    'Compliance Requirements',
    'Government Intervention',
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
        <h2>Weather</h2>
        <select>
          {weatherConditions.map((condition, index) => (
            <option key={index} value={condition}>
              {condition}
            </option>
          ))}
        </select>
      </div>
      <div>
        <h2>Milk Products</h2>
        <select>
          {milkProducts.map((product, index) => (
            <option key={index} value={product}>
              {product}
            </option>
          ))}
        </select>
      </div>
      <div>
        <h2>Economic Conditions</h2>
        <select>
          {economicConditions.map((condition, index) => (
            <option key={index} value={condition}>
              {condition}
            </option>
          ))}
        </select>
      </div>
      <div>
        <h2>Competitor Activities</h2>
        <select>
          {competitorActivities.map((activity, index) => (
            <option key={index} value={activity}>
              {activity}
            </option>
          ))}
        </select>
      </div>
      <div>
        <h2>Regulatory Environment</h2>
        <select>
          {regulatoryEnvironment.map((environment, index) => (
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
        {consumptionStatus && <Cgraph consumptionStatus={consumptionStatus} />}
      </div>
    </div>
  );
};

export default WeatherComboBox;
