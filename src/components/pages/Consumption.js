import React, { useState, useEffect } from 'react';
import './Consumption.css';
import Navbar from '../Navbar';
import Graph from './Graph';
import Decision from './Decision';
import Decision2 from './Decision2';
import Cprediction from './Cprediction';
import Sprediction from './Sprediction'; // Import the Sprediction component

export default function Consumption() {
  const [showGraph, setShowGraph] = useState(true);
  const [showDecision, setShowDecision] = useState(false);
  const [showDecision2, setShowDecision2] = useState(false);
  const [showPrediction, setShowPrediction] = useState(false);
  const [showSupplyPrediction, setShowSupplyPrediction] = useState(false); // New state for showing the Sprediction component

  useEffect(() => {
    // Code to handle initial graph display or any other side effects
  }, []);

  const handlePredictions = () => {
    setShowPrediction(true);
    setShowSupplyPrediction(false);
    setShowDecision(false);
    setShowDecision2(false);
  };

  const handleBusinessDecision = () => {
    setShowDecision(true);
    setShowDecision2(false);
    setShowPrediction(false);
    setShowSupplyPrediction(false);
  };

  const handleBusinessDecision2 = () => {
    setShowDecision(false);
    setShowDecision2(true);
    setShowPrediction(false);
    setShowSupplyPrediction(false);
  };

  const handleRates = () => {
    setShowGraph(true);
    setShowDecision(false);
    setShowDecision2(false);
    setShowPrediction(false);
    setShowSupplyPrediction(false);
  };

  const handleSupplyPredictions = () => {
    setShowSupplyPrediction(true); // Set showSupplyPrediction to true when clicking the "Supply Predictions" button
    setShowPrediction(false);
    setShowDecision(false);
    setShowDecision2(false);
  };

  return (
    <div>
      <Navbar />
      <div className="menu-bar">
        <div className="menu-item">
          <button className="menu-button" onClick={handlePredictions}>
            Consumption Predictions
          </button>
        </div>
        <div className="menu-item">
          <button className="menu-button" onClick={handleSupplyPredictions}>
            Supply Predictions
          </button>
        </div>
        <div className="menu-item">
          <button className="menu-button" onClick={handleBusinessDecision}>
            Business Decision(Consumption)
          </button>
        </div>
        <div className="menu-item">
          <button className="menu-button" onClick={handleBusinessDecision2}>
            Business Decision(Supply)
          </button>
        </div>
        <div className="menu-item">
          <button className="menu-button" onClick={handleRates}>
            Dashboard
          </button>
        </div>
      </div>
      <div className="content">
        {showGraph && !showDecision && !showDecision2 && !showPrediction && !showSupplyPrediction && <Graph />}
        {showDecision && !showDecision2 && !showPrediction && !showSupplyPrediction && <Decision />}
        {showDecision2 && !showPrediction && !showSupplyPrediction && <Decision2 />}
        {showPrediction && !showSupplyPrediction && <Cprediction />}
        {showSupplyPrediction && <Sprediction />}
      </div>
    </div>
  );
}
