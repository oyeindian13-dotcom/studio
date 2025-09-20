"use client";

import { useState, useTransition } from 'react';
import Image from 'next/image';
import { Wand2, Loader2, Image as ImageIcon, FileCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import {
  generateModelImage,
  type GenerateModelImageInput,
  type GenerateModelImageOutput,
} from '@/ai/flows/generate-model-image-flow';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DocumentVerifier from '@/components/document-verifier';

function AiModelGenerator() {
  const [prompt, setPrompt] = useState('A graceful model floating in a sea of clouds at sunset');
  const [gender, setGender] = useState<'male' | 'female'>('female');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!prompt) {
      toast({
        variant: 'destructive',
        title: 'Prompt is required',
        description: 'Please enter a prompt to generate an image.',
      });
      return;
    }

    startTransition(async () => {
      setGeneratedImage(null);
      try {
        const input: GenerateModelImageInput = { prompt, gender };
        const output: GenerateModelImageOutput = await generateModelImage(input);
        setGeneratedImage(output.imageUrl);
        toast({
            title: 'Image Generated',
            description: 'Your AI model image has been created successfully.',
        });
      } catch (error) {
        console.error(error);
        toast({
          variant: 'destructive',
          title: 'Generation Failed',
          description: 'An unexpected error occurred while generating the image. Please try again.',
        });
      }
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl flex items-center gap-2">
                <Wand2 /> AI Model Image Generator
              </CardTitle>
              <CardDescription>
                Create professional photos of floating models using AI. Describe the scene and let our AI bring it to life.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="prompt">Image Prompt</Label>
                <Input
                  id="prompt"
                  placeholder="e.g., model in a classic temple"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  disabled={isPending}
                />
                 <p className="text-xs text-muted-foreground">Describe the style, lighting, and background for your model.</p>
              </div>
              
              <div className="space-y-2">
                <Label>Model Gender</Label>
                 <RadioGroup defaultValue="female" value={gender} onValueChange={(value) => setGender(value as 'male' | 'female')} className="flex gap-4" disabled={isPending}>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="female" id="female" />
                        <Label htmlFor="female">Female</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="male" id="male" />
                        <Label htmlFor="male">Male</Label>
                    </div>
                </RadioGroup>
              </div>

              <Button onClick={handleGenerate} disabled={isPending} className="w-full">
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate Image
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <div className="flex items-center justify-center">
           <Card className="w-full aspect-square flex items-center justify-center bg-muted/30 border-2 border-dashed">
                {isPending ? (
                    <div className="flex flex-col items-center gap-4 text-muted-foreground">
                        <Loader2 className="w-12 h-12 animate-spin text-primary" />
                        <p>Generating your AI model...</p>
                    </div>
                ) : generatedImage ? (
                    <div className="relative w-full h-full rounded-md overflow-hidden">
                        <Image src={generatedImage} alt="Generated AI model" fill objectFit="cover" />
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-4 text-muted-foreground text-center p-4">
                        <ImageIcon className="w-16 h-16" />
                        <h3 className="font-semibold">Your generated image will appear here</h3>
                        <p className="text-sm">Enter a prompt and click "Generate Image" to start.</p>
                    </div>
                )}
            </Card>
        </div>
      </div>
  );
}


export default function AiAssistantPage() {
    return (
        <div className="container mx-auto py-10">
             <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-headline font-bold">
                AI Assistant
                </h1>
            </div>
            <Tabs defaultValue="document-verifier" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="document-verifier"><FileCheck className="mr-2" /> Document Verifier</TabsTrigger>
                    <TabsTrigger value="model-generator"><Wand2 className="mr-2" /> AI Model Generator</TabsTrigger>
                </TabsList>
                <TabsContent value="document-verifier">
                     <Card>
                        <CardHeader>
                            <CardTitle>AI Document Verification</CardTitle>
                            <CardDescription>
                                Use our AI-powered tool to verify the validity of uploaded documents for loan applications.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                        <DocumentVerifier />
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="model-generator">
                    <AiModelGenerator />
                </TabsContent>
            </Tabs>
        </div>
    );
}