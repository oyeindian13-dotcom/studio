
"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Calculator, Receipt, Trash2, Printer, RotateCw, Camera } from 'lucide-react';
import './billing.css';
import { useToast } from '@/hooks/use-toast';

interface BillItem {
    id: number;
    description: string;
    weight: number;
    rate: number;
    amount: number;
}

export default function BillingPage() {
    const { toast } = useToast();
    // Calculator State
    const [goldWeight, setGoldWeight] = useState('');
    const [goldRate, setGoldRate] = useState('');
    const [makingCharge, setMakingCharge] = useState('10');
    const [wastage, setWastage] = useState('2');
    const [gstRate, setGstRate] = useState('3');
    const [calcResult, setCalcResult] = useState({
        goldValue: 0,
        makingValue: 0,
        wastageValue: 0,
        totalBeforeGst: 0,
        gstAmount: 0,
        totalAmount: 0,
    });

    // Billing State
    const [customerName, setCustomerName] = useState('');
    const [customerPhone, setCustomerPhone] = useState('');
    const [customerAddress, setCustomerAddress] = useState('');
    const [itemDescription, setItemDescription] = useState('');
    const [billItems, setBillItems] = useState<BillItem[]>([]);
    const [appTitle, setAppTitle] = useState('Aman Jewellers');
    const [gstNumber, setGstNumber] = useState('09IKZPS3243C1ZI');

    // Camera State
    const [productImage, setProductImage] = useState<string | null>(null);
    const productImageInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const storedTitle = localStorage.getItem('appTitle');
        if (storedTitle) {
            setAppTitle(storedTitle);
        }
        const storedGst = localStorage.getItem('store_gstNumber');
        if (storedGst) {
            setGstNumber(storedGst);
        }
    }, []);

    const calculateJewelry = () => {
        const weightNum = parseFloat(goldWeight) || 0;
        const rateNum = parseFloat(goldRate) || 0;
        const makingChargePercent = parseFloat(makingCharge) || 0;
        const wastagePercent = parseFloat(wastage) || 0;
        const gstRateNum = parseFloat(gstRate) || 0;

        const goldValue = weightNum * rateNum;
        const makingValue = (goldValue * makingChargePercent) / 100;
        const wastageValue = (goldValue * wastagePercent) / 100;

        const totalBeforeGst = goldValue + makingValue + wastageValue;
        const gstAmount = (totalBeforeGst * gstRateNum) / 100;
        const totalAmount = totalBeforeGst + gstAmount;

        setCalcResult({
            goldValue,
            makingValue,
            wastageValue,
            totalBeforeGst,
            gstAmount,
            totalAmount,
        });
    };

    const addToBill = () => {
        const weightNum = parseFloat(goldWeight) || 0;
        const rateNum = parseFloat(goldRate) || 0;

        if (weightNum === 0 || rateNum === 0 || calcResult.totalAmount === 0) {
            toast({
                variant: 'destructive',
                title: 'Calculation Required',
                description: 'Please calculate the item first with valid weight and rate.',
            });
            return;
        }

        const newItem: BillItem = {
            id: Date.now(),
            description: itemDescription || 'Jewelry Item',
            weight: weightNum,
            rate: rateNum,
            amount: calcResult.totalAmount,
        };

        setBillItems(prevItems => [...prevItems, newItem]);
        setItemDescription(''); // Clear for next entry
    };
    
    const deleteBillItem = (id: number) => {
        setBillItems(prevItems => prevItems.filter(item => item.id !== id));
    };
    
    const billSubtotal = billItems.reduce((acc, item) => acc + item.amount, 0);
    // Simple GST calc for summary, in real app this would be more complex
    const billGst = billItems.length > 0 ? billSubtotal * (parseFloat(gstRate)/100) / (1 + (parseFloat(gstRate)/100)) : 0;
    const billTotal = billSubtotal;


    const handleProductImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setProductImage(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const resetBill = () => {
        if (window.confirm("Are you sure you want to reset the bill? All items will be removed.")) {
            setBillItems([]);
            setCustomerName('');
            setCustomerPhone('');
            setCustomerAddress('');
            setItemDescription('');
            setProductImage(null);
        }
    };
    
    const printBill = () => {
        if (billItems.length === 0) {
            toast({
                variant: 'destructive',
                title: 'Empty Bill',
                description: 'No items in the bill to print.',
            });
            return;
        }

        const printWindow = window.open('', '_blank');
        if (!printWindow) {
             toast({
                variant: 'destructive',
                title: 'Popup Blocked',
                description: 'Please allow popups for this site to print the bill.',
            });
            return;
        }

        printWindow.document.write(`
            <html>
            <head>
                <title>${appTitle} - Bill</title>
                <style>
                    body { font-family: 'Segoe UI', sans-serif; padding: 20px; }
                    .header { text-align: center; margin-bottom: 20px; }
                    .logo { font-size: 24px; font-weight: bold; color: #d4af37; }
                    .gst-number { font-weight: bold; margin-bottom: 10px; }
                    .bill-details { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
                    .bill-details th, .bill-details td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    .bill-summary { margin-top: 20px; text-align: right; }
                    .thank-you { margin-top: 30px; text-align: center; font-style: italic; }
                    .product-image { text-align: center; margin: 15px 0; }
                    .product-image img { max-width: 200px; border: 1px solid #ddd; border-radius: 5px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <div class="logo">${appTitle.toUpperCase()}</div>
                    <div class="gst-number">GSTIN: ${gstNumber}</div>
                    <div>GST Bill</div>
                </div>
                <div><strong>Customer:</strong> ${customerName}</div>
                <div><strong>Phone:</strong> ${customerPhone}</div>
                <div><strong>Address:</strong> ${customerAddress}</div>
                <div><strong>Date:</strong> ${new Date().toLocaleDateString()}</div>
                <br>
                ${productImage ? `
                    <div class="product-image">
                        <img src="${productImage}" alt="Product Image">
                    </div>
                ` : ''}
                <table class="bill-details">
                    <thead>
                        <tr>
                            <th>Description</th>
                            <th>Weight (g)</th>
                            <th>Rate (Rs)</th>
                            <th>Amount (Rs)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${billItems.map(item => `
                            <tr>
                                <td>${item.description}</td>
                                <td>${item.weight.toFixed(2)}</td>
                                <td>Rs ${item.rate.toFixed(2)}</td>
                                <td>Rs ${item.amount.toFixed(2)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                <div class="bill-summary">
                     <div>Subtotal: Rs ${(billTotal - billGst).toFixed(2)}</div>
                    <div>GST: Rs ${billGst.toFixed(2)}</div>
                    <div><strong>Total: Rs ${billTotal.toFixed(2)}</strong></div>
                </div>
                <div class="thank-you">
                    Thank you for your business!<br>
                    Visit us again at ${appTitle}
                </div>
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
    };

    return (
        <div className="container-billing">
            <header className="header-billing">
                <div className="gst-number">GSTIN: ${gstNumber}</div>
                <div className="logo">{appTitle.toUpperCase()}</div>
                <div className="subtitle">GST Billing Application with Product Image Capture</div>
            </header>
            
            <div className="app-container">
                <div className="calculator-section">
                    <h2>Jewelry Calculator</h2>
                    <div className="input-grid">
                        <div className="input-group">
                            <label htmlFor="goldWeight">Gold Weight (grams)</label>
                            <Input type="number" id="goldWeight" placeholder="Enter weight" value={goldWeight} onChange={e => setGoldWeight(e.target.value)} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="goldRate">Gold Rate (per gram)</label>
                            <Input type="number" id="goldRate" placeholder="Enter rate" value={goldRate} onChange={e => setGoldRate(e.target.value)} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="makingCharge">Making Charge (%)</label>
                            <Input type="number" id="makingCharge" placeholder="e.g., 10" value={makingCharge} onChange={e => setMakingCharge(e.target.value)} />
                        </div>
                        <div className="input-group">
                            <label htmlFor="wastage">Wastage (%)</label>
                            <Input type="number" id="wastage" placeholder="e.g., 2" value={wastage} onChange={e => setWastage(e.target.value)} />
                        </div>
                        <div className="input-group full-span">
                             <label htmlFor="gstRate">GST Rate</label>
                            <Select value={gstRate} onValueChange={setGstRate}>
                                <SelectTrigger id="gstRate">
                                    <SelectValue placeholder="Select GST rate" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="3">3% (Gold)</SelectItem>
                                    <SelectItem value="5">5% (Silver)</SelectItem>
                                    <SelectItem value="18">18% (Lab-grown Diamonds)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    
                    <Button onClick={calculateJewelry} className="w-full mt-4"><Calculator /> Calculate</Button>
                    
                    <div className="calc-result">
                        <h3>Calculation Result</h3>
                        <div className="result-row"><span>Gold Value:</span> <span id="goldValue">Rs {calcResult.goldValue.toFixed(2)}</span></div>
                        <div className="result-row"><span>Making Charge:</span> <span id="makingValue">Rs {calcResult.makingValue.toFixed(2)}</span></div>
                        <div className="result-row"><span>Wastage Charge:</span> <span id="wastageValue">Rs {calcResult.wastageValue.toFixed(2)}</span></div>
                        <div className="result-row"><span>Total before GST:</span> <span id="totalBeforeGst">Rs {calcResult.totalBeforeGst.toFixed(2)}</span></div>
                        <div className="result-row"><span>GST Amount:</span> <span id="gstAmount">Rs {calcResult.gstAmount.toFixed(2)}</span></div>
                        <div className="result-row total"><span>Total Amount:</span> <span id="totalAmount">Rs {calcResult.totalAmount.toFixed(2)}</span></div>
                    </div>

                    <div className="camera-section">
                        <h3>Product Image</h3>
                        <div className="camera-preview">
                            {productImage ? <Image src={productImage} alt="Product Preview" width={200} height={200} style={{objectFit: 'contain'}} /> : <span>Product image will appear here</span>}
                        </div>
                        <input type="file" id="productImage" accept="image/*" capture="camera" ref={productImageInputRef} onChange={handleProductImageChange} style={{ display: 'none' }} />
                        <Button className="camera-btn" onClick={() => productImageInputRef.current?.click()}>
                            <Camera /> Capture Product Image
                        </Button>
                    </div>
                </div>
                
                <div className="billing-section">
                    <h2>Billing Section</h2>
                    <div className="input-group">
                        <label htmlFor="customerName">Customer Name</label>
                        <Input id="customerName" placeholder="Enter customer name" value={customerName} onChange={e => setCustomerName(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label htmlFor="customerPhone">Customer Phone</label>
                        <Input id="customerPhone" placeholder="Enter customer phone" value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label htmlFor="customerAddress">Customer Address</label>
                        <Textarea id="customerAddress" placeholder="Enter customer address" value={customerAddress} onChange={e => setCustomerAddress(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label htmlFor="itemDescription">Item Description</label>
                        <Input id="itemDescription" placeholder="Enter item description" value={itemDescription} onChange={e => setItemDescription(e.target.value)} />
                    </div>
                    
                    <Button onClick={addToBill} className="w-full"><Receipt /> Add to Bill</Button>
                    
                    <div className="table-wrapper">
                      <Table className="items-table">
                          <TableHeader>
                              <TableRow>
                                  <TableHead>Description</TableHead>
                                  <TableHead>Weight (g)</TableHead>
                                  <TableHead>Rate (Rs)</TableHead>
                                  <TableHead>Amount (Rs)</TableHead>
                                  <TableHead>Action</TableHead>
                              </TableRow>
                          </TableHeader>
                          <TableBody>
                              {billItems.map(item => (
                                  <TableRow key={item.id}>
                                      <TableCell>{item.description}</TableCell>
                                      <TableCell>{item.weight.toFixed(2)}</TableCell>
                                      <TableCell>Rs {item.rate.toFixed(2)}</TableCell>
                                      <TableCell>Rs {item.amount.toFixed(2)}</TableCell>
                                      <TableCell>
                                          <Button variant="destructive" size="sm" onClick={() => deleteBillItem(item.id)}><Trash2 size={16} /> Delete</Button>
                                      </TableCell>
                                  </TableRow>
                              ))}
                          </TableBody>
                      </Table>
                    </div>
                    
                    <div className="bill-summary">
                        <h3>Bill Summary</h3>
                        <div className="result-row"><span>Subtotal:</span> <span>Rs {(billTotal - billGst).toFixed(2)}</span></div>
                        <div className="result-row"><span>GST:</span> <span>Rs {billGst.toFixed(2)}</span></div>
                        <div className="result-row total"><span>Total:</span> <span>Rs {billTotal.toFixed(2)}</span></div>
                    </div>
                    
                    <div className="action-buttons">
                        <Button className="print-btn" onClick={printBill}><Printer /> Print Bill</Button>
                        <Button variant="secondary" className="reset-btn" onClick={resetBill}><RotateCw /> Reset Bill</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

    

    