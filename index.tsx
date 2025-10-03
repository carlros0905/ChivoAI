import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "/components/ui/card";
import { Button } from "/components/ui/button";
import { Input } from "/components/ui/input";
import { Label } from "/components/ui/label";
import { Slider } from "/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ChivoAIVideoGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState(5);
  const [style, setStyle] = useState('cinematic');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateVideo = async () => {
    if (!prompt.trim()) {
      setError('Please enter a video prompt');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedVideoUrl(null);

    try {
      const response = await fetch('https://oi-server.onrender.com/chat/completions', {
        method: 'POST',
        headers: {
          'customerId': '',
          'Content-Type': 'application/json',
          'Authorization': 'Bearer xxx'
        },
        body: JSON.stringify({
          model: "replicate/google/veo-3",
          messages: [
            {
              "role": "system",
              "content": "You are a helpful AI assistant specialized in video generation."
            },
            {
              "role": "user",
              "content": `Generate a ${duration}-second ${style} video: ${prompt}`
            }
          ]
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate video');
      }

      const data = await response.json();
      const videoUrl = data.choices[0].message.content;
      setGeneratedVideoUrl(videoUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during video generation');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src="https://placeholder-image-service.onrender.com/image/40x40?prompt=Modern+AI+logo+with+futuristic+design+and+dark+theme&id=chivo-logo-001"
                alt="Chivo AI logo featuring futuristic geometric design with glowing elements"
                className="w-10 h-10 rounded-lg"
              />
              <h1 className="text-2xl font-bold text-primary">Chivo AI</h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <section className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Generate Stunning AI Videos
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Create high-quality videos from text prompts with our advanced AI technology
            </p>
          </section>

          {/* Video Generator Card */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">Video Generator</CardTitle>
              <CardDescription className="text-muted-foreground">
                Describe your video and let our AI bring it to life
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Video Prompt Input */}
              <div className="space-y-2">
                <Label htmlFor="prompt" className="text-foreground">Video Prompt</Label>
                <Input
                  id="prompt"
                  placeholder="Describe the video you want to generate..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="bg-muted border-border text-foreground"
                />
              </div>

              {/* Duration Slider */}
              <div className="space-y-2">
                <Label className="text-foreground">Duration: {duration} seconds</Label>
                <Slider
                  value={[duration]}
                  onValueChange={([value]) => setDuration(value)}
                  min={2}
                  max={30}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>2s</span>
                  <span>30s</span>
                </div>
              </div>

              {/* Style Selector */}
              <div className="space-y-2">
                <Label htmlFor="style" className="text-foreground">Video Style</Label>
                <Select value={style} onValueChange={setStyle}>
                  <SelectTrigger className="bg-muted border-border text-foreground">
                    <SelectValue placeholder="Select a style" />
                  </SelectTrigger>
                  <SelectContent className="bg-muted border-border">
                    <SelectItem value="cinematic">Cinematic</SelectItem>
                    <SelectItem value="animated">Animated</SelectItem>
                    <SelectItem value="realistic">Realistic</SelectItem>
                    <SelectItem value="abstract">Abstract</SelectItem>
                    <SelectItem value="futuristic">Futuristic</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Generate Button */}
              <Button
                onClick={handleGenerateVideo}
                disabled={isGenerating}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                size="lg"
              >
                {isGenerating ? 'Generating Video...' : 'Generate Video'}
              </Button>

              {/* Error Message */}
              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <p className="text-destructive">{error}</p>
                </div>
              )}

              {/* Generated Video */}
              {generatedVideoUrl && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Your Generated Video</h3>
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                    <video
                      src={generatedVideoUrl}
                      controls
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex space-x-3">
                    <Button variant="outline" className="flex-1">
                      Download
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Share
                    </Button>
                    <Button onClick={handleGenerateVideo} className="flex-1 bg-primary text-primary-foreground">
                      Generate Another
                    </Button>
                  </div>
                </div>
              )}

              {/* Placeholder for video generation state */}
              {isGenerating && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Generating your video...</h3>
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <div className="animate-pulse text-muted-foreground">
                      Video is being created...
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Features Section */}
          <section id="features" className="mt-16">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Features</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">High Quality</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Generate high-resolution videos with stunning visual quality and smooth motion
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Multiple Styles</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Choose from various styles including cinematic, animated, realistic, and more
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Fast Generation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Get your videos generated quickly with our optimized AI infrastructure
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <img 
                src="https://placeholder-image-service.onrender.com/image/32x32?prompt=Modern+AI+logo+icon+with+minimal+design&id=chivo-icon-002"
                alt="Chivo AI minimal logo icon"
                className="w-8 h-8"
              />
              <span className="text-foreground">Chivo AI</span>
            </div>
            <div className="flex space-x-6 text-sm text-muted-foreground">
              <a href="#privacy" className="hover:text-foreground">Privacy Policy</a>
              <a href="#terms" className="hover:text-foreground">Terms of Service</a>
              <a href="#contact" className="hover:text-foreground">Contact</a>
            </div>
          </div>
          <div className="text-center mt-6 text-sm text-muted-foreground">
            © {new Date().getFullYear()} Chivo AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ChivoAIVideoGenerator;
