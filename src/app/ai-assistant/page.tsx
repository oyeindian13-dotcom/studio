"use client";

import { FileCheck } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import DocumentVerifier from '@/components/document-verifier';


export default function AiAssistantPage() {
    return (
        <div className="container mx-auto py-10">
             <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-headline font-bold">
                AI Document Verification
                </h1>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><FileCheck /> AI Document Verification</CardTitle>
                    <CardDescription>
                        Use our AI-powered tool to verify the validity of uploaded documents for loan applications.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                <DocumentVerifier />
                </CardContent>
            </Card>
        </div>
    );
}
