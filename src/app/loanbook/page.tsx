
"use client";

import { useState, useTransition, useMemo } from 'react';
import { PlusCircle, DollarSign, Landmark, FileText, CheckCircle, Clock, ArrowLeft, Upload, Paperclip, Printer, Send, Sparkles, ShieldCheck, Search } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import LoanApplicationsTable from '@/components/loan-applications-table';
import { loans as initialLoans, type Loan } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell } from "recharts"
import './loanbook.css';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import DocumentVerifier from '@/components/document-verifier';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"


type UploadState = {
    files: File[];
    previews: string[];
};

const generateLoanId = () => `LN-${Math.floor(1000 + Math.random() * 9000)}`;

export default function LoanbookPage() {
  const [view, setView] = useState<'dashboard' | 'form'>('dashboard');
  const [loans, setLoans] = useState<Loan[]>(initialLoans);
  const [newLoanId, setNewLoanId] = useState(generateLoanId());

  const [searchQuery, setSearchQuery] = useState('');
  const [searchBy, setSearchBy] = useState('applicantName');

    const [panImages, setPanImages] = useState<UploadState>({ files: [], previews: [] });
    const [aadhaarFront, setAadhaarFront] = useState<UploadState>({ files: [], previews: [] });
    const [aadhaarBack, setAadhaarBack] = useState<UploadState>({ files: [], previews: [] });
    const [goodsImages, setGoodsImages] = useState<UploadState>({ files: [], previews: [] });
    const [otpSent, setOtpSent] = useState(false);
    const [otpVerified, setOtpVerified] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<UploadState>>, isMultiple: boolean) => {
        const newFiles = Array.from(e.target.files || []);
        if (newFiles.length === 0) return;

        const filePreviews = newFiles.map(file => URL.createObjectURL(file));

        setter(prevState => {
            const updatedFiles = isMultiple ? [...prevState.files, ...newFiles] : [newFiles[0]];
            const updatedPreviews = isMultiple ? [...prevState.previews, ...filePreviews] : [filePreviews[0]];
            return { files: updatedFiles, previews: updatedPreviews };
        });
    };

    const handleRemoveImage = (index: number, setter: React.Dispatch<React.SetStateAction<UploadState>>) => {
        setter(prevState => {
            const newFiles = [...prevState.files];
            const newPreviews = [...prevState.previews];
            
            URL.revokeObjectURL(newPreviews[index]); // Clean up object URL
            
            newFiles.splice(index, 1);
            newPreviews.splice(index, 1);

            return { files: newFiles, previews: newPreviews };
        });
    };
    
  const filteredLoans = useMemo(() => {
    if (!searchQuery) {
      return loans;
    }
    return loans.filter(loan => {
      const query = searchQuery.toLowerCase();
      switch (searchBy) {
        case 'id':
          return loan.id.toLowerCase().includes(query);
        case 'applicantName':
          return loan.applicantName.toLowerCase().includes(query);
        case 'loanAmount':
          return loan.loanAmount.toString().includes(query);
        case 'mobile':
          return loan.mobile?.toLowerCase().includes(query) ?? false;
        default:
          return true;
      }
    });
  }, [loans, searchQuery, searchBy]);

  // In a real app, user role would come from an auth context
  const userRole = 'lender'; 

  const totalLoans = loans.length;
  const totalLoanAmount = loans.reduce((acc, loan) => acc + loan.loanAmount, 0);
  const pendingApplications = loans.filter(loan => loan.status === 'Pending').length;
  const approvedLoans = loans.filter(loan => loan.status === 'Approved').length;

  const chartData = [
    { status: 'Pending', value: pendingApplications, fill: 'hsl(var(--chart-1))' },
    { status: 'Approved', value: approvedLoans, fill: 'hsl(var(--chart-2))' },
    { status: 'Rejected', value: loans.filter(loan => loan.status === 'Rejected').length, fill: 'hsl(var(--chart-3))' },
    { status: 'Overdue', value: loans.filter(loan => loan.status === 'Overdue').length, fill: 'hsl(var(--chart-4))' },
  ].filter(d => d.value > 0);

  const chartConfig = {
    value: {
      label: "Loans",
    },
    Pending: {
      label: "Pending",
      color: "hsl(var(--chart-1))",
    },
    Approved: {
      label: "Approved",
      color: "hsl(var(--chart-2))",
    },
    Rejected: {
      label: "Rejected",
      color: "hsl(var(--chart-3))",
    },
     Overdue: {
      label: "Overdue",
      color: "hsl(var(--chart-4))",
    },
  }
  
    const renderUploadArea = (
        title: string,
        description: string,
        uploadState: UploadState,
        stateSetter: React.Dispatch<React.SetStateAction<UploadState>>,
        isMultiple: boolean,
        inputId: string
    ) => (
        <div className="form-group full-width">
            <div className="document-type">{title}</div>
            <div className="upload-instruction">{description}</div>
            <div className="image-upload">
                <input
                    type="file"
                    className="file-input"
                    id={inputId}
                    accept="image/*"
                    multiple={isMultiple}
                    onChange={(e) => handleFileChange(e, stateSetter, isMultiple)}
                />
                <Upload className="upload-icon" />
                <p>Click or drag to upload</p>
                <div className="upload-status">{uploadState.files.length} file(s) selected</div>
                <div className="image-preview-container">
                    {uploadState.previews.map((preview, index) => (
                        <div key={index} className="image-preview">
                            <Image src={preview} alt="Preview" width={120} height={120} style={{objectFit: 'cover'}} />
                            <button className="remove-image" onClick={() => handleRemoveImage(index, stateSetter)}>
                                &times;
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

  return (
    <div className="space-y-6">
      {view === 'dashboard' && (
        <>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <h1 className="text-3xl font-headline font-bold">
              LoanBook Dashboard
            </h1>
            <Button onClick={() => {
                setNewLoanId(generateLoanId());
                setView('form');
                }} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <PlusCircle className="mr-2 h-5 w-5" />
              New Loan Application
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Loans</CardTitle>
                <Landmark className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalLoans}</div>
                <p className="text-xs text-muted-foreground">All loan applications</p>
              </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Loan Amount</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        Rs {totalLoanAmount.toLocaleString('en-IN')}
                    </div>
                    <p className="text-xs text-muted-foreground">Sum of all loans</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Approved Loans</CardTitle>
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{approvedLoans}</div>
                     <p className="text-xs text-muted-foreground">
                        {totalLoans > 0 ? `${((approvedLoans / totalLoans) * 100).toFixed(0)}% approval rate` : 'No loans yet'}
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Applications</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{pendingApplications}</div>
                    <p className="text-xs text-muted-foreground">Awaiting review</p>
                </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
             <Card className="lg:col-span-4">
                <CardHeader>
                    <CardTitle className="font-headline">All Applications</CardTitle>
                     <CardDescription>
                        View and manage all loan applications.
                    </CardDescription>
                    <div className="flex items-center gap-2 pt-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input 
                                placeholder="Search loans..." 
                                className="pl-10"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <Select value={searchBy} onValueChange={setSearchBy}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Search by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="id">Loan ID</SelectItem>
                                <SelectItem value="applicantName">Name</SelectItem>
                                <SelectItem value="loanAmount">Amount</SelectItem>
                                <SelectItem value="mobile">Mobile</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent className="pl-2">
                     <LoanApplicationsTable loans={filteredLoans} userRole={userRole} />
                </CardContent>
            </Card>
            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle className="font-headline">Loan Status Overview</CardTitle>
                 <CardDescription>
                    A visual breakdown of loan statuses.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {chartData.length > 0 ? (
                    <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
                    <PieChart>
                        <ChartTooltip content={<ChartTooltipContent nameKey="status" hideLabel />} />
                        <Pie data={chartData} dataKey="value" nameKey="status" innerRadius={60} strokeWidth={5}>
                        {chartData.map((entry) => (
                            <Cell key={entry.status} fill={entry.fill} />
                        ))}
                        </Pie>
                    </PieChart>
                    </ChartContainer>
                ) : (
                    <div className="flex flex-col items-center justify-center h-[300px] text-center">
                        <FileText className="w-12 h-12 text-muted-foreground" />
                        <p className="mt-4 text-muted-foreground">No loan data available to display chart.</p>
                    </div>
                )}
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {view === 'form' && (
        <div className="container-agreement">
           <header>
            <div className="flex items-center justify-start mb-4">
              <Button variant="ghost" onClick={() => setView('dashboard')}>
                  <ArrowLeft className="mr-2" /> Back to Dashboard
              </Button>
            </div>
            <h1>Loan Application Form</h1>
            <p className="subtitle">Please fill out the form below to apply for a loan</p>
        </header>
        <div className="form-container">
            <div className="form-section">
                <h2>Item Details</h2>
                <div className="form-row">
                     <div className="form-group">
                        <label htmlFor="loanId">Loan ID</label>
                        <Input type="text" id="loanId" value={newLoanId} readOnly className="bg-muted" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="productCode">Product Code</label>
                        <Input type="text" id="productCode" placeholder="Enter product code" />
                    </div>
                </div>
                
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="metalType">Metal Type</label>
                        <Select>
                            <SelectTrigger id="metalType">
                                <SelectValue placeholder="Select metal type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="gold">Gold</SelectItem>
                                <SelectItem value="silver">Silver</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="weight">Weight (grams)</label>
                        <Input type="number" id="weight" step="0.01" placeholder="Enter weight" />
                    </div>
                </div>
                
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="itemName">Item Name</label>
                        <Input type="text" id="itemName" placeholder="Enter item name" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="purity">Purity (Karat)</label>
                        <Select>
                            <SelectTrigger id="purity">
                                <SelectValue placeholder="Select karat" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="24">24K</SelectItem>
                                <SelectItem value="22">22K</SelectItem>
                                <SelectItem value="18">18K</SelectItem>
                                <SelectItem value="14">14K</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                
                <div className="form-row">
                    <div className="form-group full-width">
                        <label htmlFor="description">Other Description</label>
                        <Textarea id="description" rows={3} placeholder="Add any additional description" />
                    </div>
                </div>
            </div>
            
            <div className="form-section">
                <h2>Personal Information</h2>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <Input type="text" id="name" placeholder="Enter your full name" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="panNumber">PAN Card Number</label>
                        <Input type="text" id="panNumber" placeholder="e.g. ABCD1234X" />
                    </div>
                </div>
                
                <div className="form-row">
                     <div className="form-group">
                        <label htmlFor="aadhaarNumber">Aadhaar Card Number</label>
                        <Input type="text" id="aadhaarNumber" placeholder="Enter 12-digit number" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="mobile">Mobile Number</label>
                        <div className="flex items-center gap-2">
                             <Input type="tel" id="mobile" placeholder="Enter 10-digit number" className="flex-1" disabled={otpVerified} />
                             <Button onClick={() => setOtpSent(true)} disabled={otpSent}>Send OTP</Button>
                        </div>
                    </div>
                </div>

                {otpSent && !otpVerified && (
                     <div className="form-row">
                        <div className="form-group full-width">
                            <label htmlFor="otp">Enter OTP</label>
                            <div className="flex items-center gap-2">
                                <Input type="text" id="otp" placeholder="Enter 6-digit OTP" />
                                <Button onClick={() => setOtpVerified(true)} variant="secondary">Verify OTP</Button>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">An OTP has been sent to your mobile number.</p>
                        </div>
                    </div>
                )}
                 {otpVerified && (
                    <div className="form-row">
                        <div className="form-group full-width">
                            <div className="flex items-center gap-2 p-2 rounded-md bg-green-50 text-green-700 border border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800">
                                <CheckCircle className="h-5 w-5" />
                                <p>Mobile number verified successfully.</p>
                            </div>
                        </div>
                    </div>
                )}
                
                <div className="form-row">
                    <div className="form-group full-width">
                        <label htmlFor="address">Address</label>
                        <Textarea id="address" rows={3} placeholder="Enter your complete address" />
                    </div>
                </div>
            </div>

            <div className="form-section">
                <h2>Document Upload</h2>
                 <div className="mb-6">
                    <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold">
                        <ShieldCheck className="mr-2" /> Verify with DigiLocker
                    </Button>
                    <p className="text-center text-xs text-muted-foreground mt-2">Fast, Secure, and Digital Verification</p>
                </div>
                 <p className="file-size-limit">Maximum file size: 20MB per image</p>
                 {renderUploadArea("PAN Card (Front & Back)", "Upload clear images of both sides of your PAN card", panImages, setPanImages, true, "panInput")}
                 
                 <div className="my-4">
                     {renderUploadArea("Aadhaar Card (Front)", "Upload a clear image of the front of your Aadhaar card", aadhaarFront, setAadhaarFront, false, "aadhaarFrontInput")}
                 </div>

                 <div className="my-4">
                    {renderUploadArea("Aadhaar Card (Back)", "Upload a clear image of the back of your Aadhaar card", aadhaarBack, setAadhaarBack, false, "aadhaarBackInput")}
                 </div>
                 
                 <Dialog>
                    <DialogTrigger asChild>
                        <Button 
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                            disabled={aadhaarFront.previews.length === 0 || aadhaarBack.previews.length === 0}
                        >
                            <Sparkles className="mr-2" /> Verify Aadhaar with AI
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle>Aadhaar AI Verification</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                            <p className="text-sm text-muted-foreground">The AI is verifying the uploaded Aadhaar documents.</p>
                            {aadhaarFront.previews[0] && <DocumentVerifier documentDataUri={aadhaarFront.previews[0]} />}
                            {aadhaarBack.previews[0] && <DocumentVerifier documentDataUri={aadhaarBack.previews[0]} />}
                        </div>
                    </DialogContent>
                </Dialog>

                 <div className="mt-6">
                    {renderUploadArea("Item Images", "Upload clear images from multiple angles", goodsImages, setGoodsImages, true, "goodsInput")}
                 </div>
            </div>

            <div className="form-section">
                <h2>Terms and Conditions</h2>
                <div className="terms-container">
                    <div className="terms-section">
                        <div className="terms-title">Payment Terms (भुगतान की शर्तें):</div>
                        <div className="terms-content">
                            <p>1. The borrower will pay interest on the 1st of every month. (कर्जदार हर महीने की 1 तारीख को ब्याज का भुगतान करेगा।)</p>
                            <p>2. If payment is not made by the 10th, interest will be added to the principal. (10 तारीख तक भुगतान न किया जाए तो ब्याज मूलधन में जुड़ जाएगा।)</p>
                            <p>3. If payment isn't made for 3 consecutive months, the lender has the right to recovery. (लगातार 3 महीने तक भुगतान न करने पर कर्जदाता को वसूली का अधिकार होगा।)</p>
                        </div>
                    </div>
                    
                    <div className="terms-section">
                        <div className="terms-title">Collateral Terms (जमानत संबंधी शर्तें):</div>
                        <div className="terms-content">
                            <p>4. The lender can sell the collateral to recover the loan amount. (कर्जदाता रखी गई जमानत को बेचकर ऋण राशि वसूल सकता है।)</p>
                            <p>5. If some kind of defect is found in the mortgaged goods the borrower will be responsible. (गिरवी रखे गए सामान में किसी प्रकार का दोष पाया जाता है तो कर्जदार जिम्मेदार होगा।)</p>
                        </div>
                    </div>
                    
                    <div className="terms-section">
                        <div className="terms-title">Rules & Conditions (नियम एवं शर्तें):</div>
                        <div className="terms-content">
                            <p>6. The language of the agreement has been clearly explained. (करार की भाषा स्पष्ट रूप से जानकारी दिया गया है।)</p>
                            <p>7. The borrower has understood and accepted all conditions. (कर्जदार ने सभी शर्तें समझकर स्वीकार किया हैं।)</p>
                            <p>8. Responsibility for payment or loan-related disputes lies with the borrower. (भुगतान या कर्ज संबंधी विवादों की जिम्मेदारी कर्जदार की होगी।)</p>
                            <p>9. The borrower will bear any legal expenses. (कानूनी खर्च कर्जदार वहन करेगा।)</p>
                            <p>10. The loan must be repaid within 12 months from the disbursement date. (ऋण का भुगतान वितरण तिथि से 12 महीने के भीतर किया जाना चाहिए।)</p>
                            <p>11. The lender reserves the right to change interest rates with prior notice. (कर्जदाता पूर्व सूचना के साथ ब्याज दरों को बदलने का अधिकार सुरक्षित रखता है।)</p>
                            <p>12. The gold will be tested for purity at the time of acceptance. (स्वीकृति के समय सोने की शुद्धता का परीक्षण किया जाएगा।)</p>
                        </div>
                    </div>
                </div>
                
                <div className="checkbox-group">
                    <Checkbox id="agreeTerms" />
                    <label htmlFor="agreeTerms" className="ml-2">I agree to all the terms and conditions above. (उपरोक्त सभी नियम और शर्तो से सहमत हूं।)</label>
                </div>
            </div>

            <div className="action-buttons">
                <Button><Send /> Submit Application</Button>
                <Button variant="outline" onClick={() => window.print()}><Printer /> Print Form</Button>
            </div>
        </div>
        </div>
      )}
    </div>
  );
}

    
