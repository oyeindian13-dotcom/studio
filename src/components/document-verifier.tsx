"use client";

import { useState, useTransition } from 'react';
import Image from 'next/image';
import { AlertCircle, CheckCircle2, FileUp, Loader2, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { verifyDocument, type VerifyDocumentOutput } from '@/ai/flows/document-verification-tool';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

export default function DocumentVerifier() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<VerifyDocumentOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleVerify = () => {
    if (!file || !previewUrl) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please select a document image to verify.',
      });
      return;
    }

    startTransition(async () => {
      try {
        const output = await verifyDocument({ documentDataUri: previewUrl });
        setResult(output);
      } catch (error) {
        console.error(error);
        toast({
          variant: 'destructive',
          title: 'Verification Failed',
          description: 'An unexpected error occurred. Please try again.',
        });
      }
    });
  };

  return (
    <div className="space-y-6">
      <div
        className={cn(
          "relative flex flex-col items-center justify-center w-full p-8 border-2 border-dashed rounded-lg cursor-pointer transition-colors",
          "border-input hover:border-primary/50 bg-background hover:bg-muted"
        )}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const droppedFile = e.dataTransfer.files[0];
          if (droppedFile) {
            handleFileChange({ target: { files: [droppedFile] } } as any);
          }
        }}
      >
        <FileUp className="w-12 h-12 text-muted-foreground" />
        <p className="mt-4 text-sm text-muted-foreground">
          <span className="font-semibold text-primary">Click to upload</span> or drag and drop
        </p>
        <p className="text-xs text-muted-foreground">PNG, JPG, or PDF</p>
        <Input
          id="file-upload"
          type="file"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleFileChange}
          accept="image/png, image/jpeg, application/pdf"
        />
      </div>

      {previewUrl && (
        <div className="space-y-4">
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Document Preview</h3>
              <div className="relative aspect-video w-full max-w-md mx-auto rounded-md overflow-hidden border">
                <Image src={previewUrl} alt="Document preview" layout="fill" objectFit="contain" />
              </div>
            </CardContent>
          </Card>

          <Button onClick={handleVerify} disabled={isPending} className="w-full">
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              'Verify Document'
            )}
          </Button>
        </div>
      )}

      {isPending && (
         <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
         </div>
      )}

      {result && (
        <Alert variant={result.isValid ? 'default' : 'destructive'} className={cn(result.isValid ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800" : "")}>
          {result.isValid ? (
            <CheckCircle2 className="h-5 w-5 text-green-500" />
          ) : (
            <AlertCircle className="h-5 w-5" />
          )}
          <AlertTitle className={cn("font-headline", result.isValid ? "text-green-700 dark:text-green-300" : "")}>
            {result.isValid ? 'Document is Valid' : 'Document is Invalid'}
          </AlertTitle>
          <AlertDescription>
            <h4 className="font-semibold mt-4 mb-2 flex items-center gap-2">
                <Info className="h-4 w-4" />
                Recommendations:
            </h4>
            <p>{result.recommendations}</p>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
