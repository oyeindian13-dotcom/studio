"use client";

import { useState, useEffect, useRef, ChangeEvent } from 'react';
import './agreement.css';
import { CloudUpload, Paperclip, Printer, Send } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

type FileType = 'pan' | 'aadhaarFront' | 'aadhaarBack' | 'goods';

export default function AgreementPage() {
    const [uploadedFiles, setUploadedFiles] = useState<Record<FileType, File[]>>({
        pan: [],
        aadhaarFront: [],
        aadhaarBack: [],
        goods: [],
    });
    const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20MB

    const FileUpload = ({
        fileType,
        title,
        instruction,
        isMultiple = true
    }: {
        fileType: FileType;
        title: string;
        instruction: string;
        isMultiple?: boolean;
    }) => {
        const [error, setError] = useState<string | null>(null);
        const [status, setStatus] = useState('No files selected');
        const [previews, setPreviews] = useState<string[]>([]);
        const inputRef = useRef<HTMLInputElement>(null);

        const showError = (message: string) => {
            setError(message);
            setTimeout(() => setError(null), 5000);
        };
        
        const updateFileState = (newFiles: File[]) => {
            let updatedFiles;
            if (isMultiple) {
                updatedFiles = [...uploadedFiles[fileType], ...newFiles];
            } else {
                updatedFiles = newFiles;
            }
             setUploadedFiles(prev => ({...prev, [fileType]: updatedFiles}));
             return updatedFiles;
        }

        const handleFiles = (files: FileList | null) => {
            if (!files) return;
            const validFiles: File[] = [];
            let hasSizeError = false;

            for (const file of Array.from(files)) {
                if (!file.type.startsWith('image/')) {
                    showError(`File ${file.name} is not an image.`);
                    continue;
                }
                if (file.size > MAX_FILE_SIZE) {
                    showError(`File ${file.name} is too large (max 20MB).`);
                    hasSizeError = true;
                    continue;
                }
                validFiles.push(file);
                if (!isMultiple) break;
            }

            if (!hasSizeError) setError(null);
            if (validFiles.length === 0) return;
            
            const newFileState = updateFileState(validFiles);
            setStatus(`${newFileState.length} file(s) selected`);

            const newPreviews = validFiles.map(file => URL.createObjectURL(file));

            if(isMultiple) {
                setPreviews(prev => [...prev, ...newPreviews]);
            } else {
                previews.forEach(p => URL.revokeObjectURL(p));
                setPreviews(newPreviews);
            }
        };

        const removeFile = (index: number) => {
            const newFileArray = [...uploadedFiles[fileType]];
            newFileArray.splice(index, 1);
            setUploadedFiles(prev => ({...prev, [fileType]: newFileArray}));

            const newPreviews = [...previews];
            URL.revokeObjectURL(newPreviews[index]);
            newPreviews.splice(index, 1);
            setPreviews(newPreviews);

            setStatus(`${newFileArray.length} file(s) selected`);
        };

        const handleDragOver = (e: React.DragEvent) => e.preventDefault();
        const handleDrop = (e: React.DragEvent) => {
            e.preventDefault();
            handleFiles(e.dataTransfer.files);
        };
        const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => handleFiles(e.target.files);

        return (
            <div className="form-group full-width">
                <div className="document-type">{title}</div>
                <div className="upload-instruction">{instruction}</div>
                <div 
                    className="image-upload" 
                    onClick={() => inputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                >
                    <input type="file" className="file-input" ref={inputRef} accept="image/*" multiple={isMultiple} onChange={handleInputChange} />
                    <p className="upload-icon"><CloudUpload size={28} /></p>
                    <p>Click or drag to upload</p>
                    <div className="upload-status">{status}</div>
                    {error && <div className="error-message" style={{display: 'block'}}>{error}</div>}
                    <div className="image-preview-container">
                       {previews.map((src, i) => (
                           <div key={i} className="image-preview">
                               <Image src={src} alt={`Preview ${i}`} width={120} height={120} objectFit="cover" />
                               <div className="remove-image" onClick={(e) => { e.stopPropagation(); removeFile(i); }}>&times;</div>
                           </div>
                       ))}
                    </div>
                </div>
            </div>
        );
    };

    const submitForm = () => {
        // Basic validation
        const requiredFields = ['name', 'panNumber', 'aadhaarNumber', 'mobile', 'address'];
        let isValid = true;
        
        requiredFields.forEach(field => {
            const element = document.getElementById(field) as HTMLInputElement;
            if (element && !element.value.trim()) {
                element.style.borderColor = 'red';
                isValid = false;
            } else if (element) {
                element.style.borderColor = '#ddd';
            }
        });

        if(uploadedFiles.pan.length === 0 || uploadedFiles.aadhaarFront.length === 0 || uploadedFiles.aadhaarBack.length === 0 || uploadedFiles.goods.length === 0) {
            alert('Please upload all required documents.');
            isValid = false;
        }
        
        const agreeTerms = document.getElementById('agreeTerms') as HTMLInputElement;
        if (!agreeTerms.checked) {
            alert('Please agree to the terms and conditions before submitting.');
            isValid = false;
        }
        
        if (isValid) {
            alert('Form submitted successfully! You can now print the form for your records.');
        } else {
            alert('Please fill in all required fields and upload all necessary documents.');
        }
    }


  return (
    <div className="container-agreement">
        <header>
            <h1>Gold Loan Application Form</h1>
            <p className="subtitle">Please fill out the form below to apply for a gold loan</p>
        </header>
        
        <div className="form-container">
            <div className="form-section">
                <h2>Item Details</h2>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="productName">Product Name</label>
                        <input type="text" id="productName" placeholder="Enter product name" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="productCode">Product Code</label>
                        <input type="text" id="productCode" placeholder="Enter product code" />
                    </div>
                </div>
                
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="metalType">Metal Type</label>
                        <select id="metalType">
                            <option value="">Select metal type</option>
                            <option value="gold">Gold</option>
                            <option value="silver">Silver</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="weight">Weight (grams)</label>
                        <input type="number" id="weight" step="0.01" placeholder="Enter weight" />
                    </div>
                </div>
                
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="itemName">Item Name</label>
                        <input type="text" id="itemName" placeholder="Enter item name" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="purity">Purity (Karat)</label>
                        <select id="purity">
                            <option value="">Select karat</option>
                            <option value="24">24K</option>
                            <option value="22">22K</option>
                            <option value="18">18K</option>
                            <option value="14">14K</option>
                        </select>
                    </div>
                </div>
                
                <div className="form-row">
                    <div className="form-group full-width">
                        <label htmlFor="description">Other Description</label>
                        <textarea id="description" rows={3} placeholder="Add any additional description"></textarea>
                    </div>
                </div>
            </div>
            
            <div className="form-section">
                <h2>Personal Information</h2>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input type="text" id="name" placeholder="Enter your full name" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="panNumber">PAN Card Number</label>
                        <input type="text" id="panNumber" placeholder="e.g. ABCD1234X" />
                    </div>
                </div>
                
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="aadhaarNumber">Aadhaar Card Number</label>
                        <input type="text" id="aadhaarNumber" placeholder="Enter 12-digit number" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="mobile">Mobile Number</label>
                        <input type="tel" id="mobile" placeholder="Enter 10-digit number" />
                    </div>
                </div>
                
                <div className="form-row">
                    <div className="form-group full-width">
                        <label htmlFor="address">Address</label>
                        <textarea id="address" rows={3} placeholder="Enter your complete address"></textarea>
                    </div>
                </div>
            </div>
            
            <div className="form-section">
                <h2>Document Upload</h2>
                <p className="file-size-limit">Maximum file size: 20MB per image</p>
                
                <div className="form-row">
                    <FileUpload 
                        fileType="pan"
                        title="PAN Card (Front & Back)"
                        instruction="Upload clear images of both sides of your PAN card"
                        isMultiple={true}
                    />
                </div>
                
                <div className="form-row">
                     <FileUpload 
                        fileType="aadhaarFront"
                        title="Aadhaar Card (Front)"
                        instruction="Upload a clear image of the front side of your Aadhaar card"
                        isMultiple={false}
                    />
                </div>
                 <div className="form-row">
                     <FileUpload 
                        fileType="aadhaarBack"
                        title="Aadhaar Card (Back)"
                        instruction="Upload a clear image of the back side of your Aadhaar card"
                        isMultiple={false}
                    />
                </div>
                
                <div className="form-row">
                    <FileUpload 
                        fileType="goods"
                        title="Gold Items Images"
                        instruction="Upload clear images from multiple angles showing details"
                        isMultiple={true}
                    />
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
                    <input type="checkbox" id="agreeTerms" />
                    <label htmlFor="agreeTerms">I agree to all the terms and conditions above. (उपरोक्त सभी नियम और शर्तो से सहमत हूं।)</label>
                </div>
            </div>
            
            <div className="action-buttons">
                <Button onClick={submitForm}>
                    <Send /> Submit Application
                </Button>
                <Button variant="secondary" onClick={() => window.print()}>
                    <Printer /> Print Form
                </Button>
            </div>
        </div>
        
        <footer>
            <p>© 2025 Gold Loan Services. All rights reserved.</p>
        </footer>
    </div>
  );
}
