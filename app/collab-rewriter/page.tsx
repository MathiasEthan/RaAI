"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IconCheck, IconCopy, IconPencil } from "@tabler/icons-react";

function CollabRewriter() {
  const [inputText, setInputText] = useState("");
  const [rewrittenText, setRewrittenText] = useState("");
  const [isRewriting, setIsRewriting] = useState(false);
  const [error, setError] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleRewrite = async () => {
    if (!inputText.trim() || isRewriting) return;
    
    setIsRewriting(true);
    setError("");
    setShowResult(false);
    setCopied(false);
  
    try {
      const response = await fetch('/api/rewrite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 503) {
          throw new Error("The AI service is busy right now. Please try again in a few moments.");
        }
        throw new Error(data.error || 'Failed to rewrite text');
      }

      setRewrittenText(data.rewrittenText);
      setShowResult(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to rewrite text. Please try again.");
      console.error("Rewrite error:", err);
    } finally {
      setIsRewriting(false);
    }
  };

  const handleCopy = async () => {
    if (!rewrittenText) return;
    try {
      await navigator.clipboard.writeText(rewrittenText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in insecure contexts
    }
  };

  const handleClear = () => {
    setInputText("");
    setRewrittenText("");
    setShowResult(false);
    setError("");
    setCopied(false);
  };

  return (
    <main className="container mx-auto px-4 py-8 max-w-5xl space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center space-x-3">
          <IconPencil aria-hidden="true" className="h-8 w-8 text-primary" />
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Collab Rewriter</h1>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Transform your text with AI-powered rewriting for clearer, more empathetic communication.
        </p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-card-foreground">
              Original Text
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="text-input" className="text-sm font-medium text-muted-foreground">
                Enter your text here
              </Label>
              <textarea
                id="text-input"
                className="w-full min-h-[260px] lg:min-h-[340px] p-4 border border-input bg-background rounded-lg resize-y outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-ring text-foreground placeholder:text-muted-foreground transition-colors motion-reduce:transition-none"
                placeholder="Paste or type the text you want to rewrite here…"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button
                type="button"
                onClick={handleRewrite}
                disabled={!inputText.trim() || isRewriting}
                size="lg"
                className="px-6"
              >
                {isRewriting ? (
                  <>
                    <div className="animate-spin motion-reduce:animate-none h-4 w-4 mr-2 border-2 border-primary-foreground border-t-transparent rounded-full" />
                    Rewriting…
                  </>
                ) : (
                  <>
                    <IconPencil aria-hidden="true" className="h-4 w-4 mr-2" />
                    Rewrite
                  </>
                )}
              </Button>
              {inputText && (
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleClear}
                  disabled={isRewriting}
                >
                  Clear
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Output Section */}
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-xl font-semibold text-card-foreground">
              Rewritten Text
            </CardTitle>
            {showResult && rewrittenText && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopy}
                aria-label="Copy rewritten text"
              >
                {copied ? (
                  <>
                    <IconCheck aria-hidden="true" className="h-4 w-4" />
                    Copied
                  </>
                ) : (
                  <>
                    <IconCopy aria-hidden="true" className="h-4 w-4" />
                    Copy
                  </>
                )}
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div role="alert" className="p-4 border border-destructive/20 bg-destructive/10 rounded-lg text-destructive text-sm">
                {error}
              </div>
            )}

            {showResult && rewrittenText && (
              <div className="space-y-2">
                <Label className="text-sm font-medium text-muted-foreground">
                  AI-Enhanced Version
                </Label>
                <div className="p-4 border border-primary/20 bg-primary/5 rounded-lg min-h-[260px] lg:min-h-[340px]">
                  <p className="text-base text-foreground leading-relaxed whitespace-pre-wrap">
                    {rewrittenText}
                  </p>
                </div>
              </div>
            )}

            {!showResult && !error && !isRewriting && (
              <div className="flex items-center justify-center min-h-[260px] lg:min-h-[340px] text-muted-foreground">
                <div className="text-center space-y-2">
                  <IconPencil aria-hidden="true" className="h-12 w-12 mx-auto opacity-50" />
                  <p>Your rewritten text will appear here</p>
                </div>
              </div>
            )}

            {isRewriting && (
              <div role="status" aria-live="polite" className="flex items-center justify-center min-h-[260px] lg:min-h-[340px] text-muted-foreground">
                <div className="text-center space-y-4">
                  <div className="animate-spin motion-reduce:animate-none h-8 w-8 mx-auto border-2 border-primary border-t-transparent rounded-full" />
                  <p>AI is rewriting your text…</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default CollabRewriter;
