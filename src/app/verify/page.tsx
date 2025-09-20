import DocumentVerifier from '@/components/document-verifier';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function VerifyPage() {
  return (
    <div className="container mx-auto py-10">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Document Verification</CardTitle>
          <CardDescription>
            Use our AI-powered tool to verify the validity of uploaded documents.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DocumentVerifier />
        </CardContent>
      </Card>
    </div>
  );
}