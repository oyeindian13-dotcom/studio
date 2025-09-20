
"use client"

import { useState, useEffect } from 'react';
import { Calculator as CalculatorIcon, Gem, Scale, Tag, Receipt, Printer, Coins, Hammer, Percent } from 'lucide-react';
import './calculator.css';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function GoldCalculatorPage() {
    const [purity, setPurity] = useState("22");
    const [weight, setWeight] = useState("10");
    const [price, setPrice] = useState("5500");
    const [chargeType, setChargeType] = useState("percentage");
    const [chargeValue, setChargeValue] = useState("10");
    const [gst, setGst] = useState("3");
    const [appTitle, setAppTitle] = useState('Aman Jewellers');
    
    const [result, setResult] = useState({
        pureGoldValue: 0,
        makingCharges: 0,
        gstAmount: 0,
        finalAmount: 0,
    });

    useEffect(() => {
        const storedTitle = localStorage.getItem('appTitle');
        if (storedTitle) {
            setAppTitle(storedTitle);
        }
    }, []);

    const calculateGold = () => {
        const numPurity = parseFloat(purity) || 0;
        const numWeight = parseFloat(weight) || 0;
        const numPrice = parseFloat(price) || 0;
        const numChargeValue = parseFloat(chargeValue) || 0;
        const numGst = parseFloat(gst) || 0;
        
        if (numWeight <= 0 || numPrice <= 0) {
            setResult({ pureGoldValue: 0, makingCharges: 0, gstAmount: 0, finalAmount: 0 });
            return;
        }
        
        const pureGoldValue = (numPurity / 24) * numWeight * numPrice;
        
        let makingCharges = 0;
        if (chargeType === 'percentage') {
            makingCharges = pureGoldValue * (numChargeValue / 100);
        } else {
            makingCharges = numChargeValue * numWeight;
        }
        
        const totalBeforeGst = pureGoldValue + makingCharges;
        const gstAmount = totalBeforeGst * (numGst / 100);
        const finalAmount = totalBeforeGst + gstAmount;

        setResult({ pureGoldValue, makingCharges, gstAmount, finalAmount });
    };

    useEffect(() => {
        calculateGold();
    }, [purity, weight, price, chargeType, chargeValue, gst]);

    return (
        <div className="calculator-container">
            <div className="calculator-header">
                <h1><CalculatorIcon /> {appTitle.toUpperCase()} GOLD CALCULATOR</h1>
                <p>CALCULATE THE VALUE OF YOUR GOLD WITH PRECISION</p>
            </div>
            
            <div className="calculator-body">
                <div className="form-group">
                    <label htmlFor="goldPurity"><Gem className="inline-block mr-2" /> GOLD PURITY</label>
                     <Select value={purity} onValueChange={setPurity}>
                        <SelectTrigger id="goldPurity">
                            <SelectValue placeholder="Select Purity" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="24">24K (99.9% PURE)</SelectItem>
                            <SelectItem value="22">22K (91.6% PURE)</SelectItem>
                            <SelectItem value="18">18K (75.0% PURE)</SelectItem>
                            <SelectItem value="14">14K (58.3% PURE)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                
                <div className="form-group">
                    <label htmlFor="weight"><Scale className="inline-block mr-2" /> WEIGHT (GRAMS)</label>
                    <Input type="number" id="weight" placeholder="ENTER WEIGHT IN GRAMS" value={weight} onChange={e => setWeight(e.target.value)} min="0" step="0.01" />
                </div>
                
                <div className="form-group">
                    <label htmlFor="goldPrice"><Tag className="inline-block mr-2" /> GOLD PRICE (Rs PER GRAM)</label>
                    <Input type="number" id="goldPrice" placeholder="ENTER CURRENT GOLD PRICE" value={price} onChange={e => setPrice(e.target.value)} min="0" step="1" />
                </div>
                
                <div className="form-group">
                    <label htmlFor="makingChargeType"><Hammer className="inline-block mr-2" /> MAKING CHARGE TYPE</label>
                    <Select value={chargeType} onValueChange={setChargeType}>
                        <SelectTrigger id="makingChargeType">
                             <SelectValue placeholder="Select Charge Type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="percentage">PERCENTAGE</SelectItem>
                            <SelectItem value="fixed">FIXED PER GRAM</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                
                <div className="form-group">
                    <label htmlFor="makingChargeValue"><Percent className="inline-block mr-2" /> MAKING CHARGE VALUE</label>
                    <Input type="number" id="makingChargeValue" placeholder="ENTER MAKING CHARGE" value={chargeValue} onChange={e => setChargeValue(e.target.value)} min="0" step="0.01" />
                </div>
                
                <div className="form-group">
                    <label htmlFor="gst"><Receipt className="inline-block mr-2" /> GST (%)</label>
                    <Input type="number" id="gst" placeholder="ENTER GST PERCENTAGE" value={gst} onChange={e => setGst(e.target.value)} min="0" step="0.1" />
                </div>
                
                <div className="action-buttons">
                    <Button className="calculate-btn" onClick={calculateGold}>
                        <CalculatorIcon /> CALCULATE
                    </Button>
                    <Button className="print-btn" onClick={() => window.print()}>
                        <Printer /> PRINT
                    </Button>
                </div>
                
                <div className="calc-result">
                    <h3><Coins /> TOTAL VALUE</h3>
                    <div className="result-amount">Rs {result.finalAmount.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
                    <p>INCLUDING MAKING CHARGES AND GST</p>
                    
                    <div className="breakdown">
                        <div className="breakdown-item">
                            <span>GOLD VALUE:</span>
                            <span>Rs {result.pureGoldValue.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                        </div>
                        <div className="breakdown-item">
                            <span>MAKING CHARGES:</span>
                            <span>Rs {result.makingCharges.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                        </div>
                        <div className="breakdown-item">
                            <span>GST:</span>
                            <span>Rs {result.gstAmount.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                        </div>
                        <div className="breakdown-item">
                            <span>TOTAL AMOUNT:</span>
                            <span>Rs {result.finalAmount.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    );
}

    