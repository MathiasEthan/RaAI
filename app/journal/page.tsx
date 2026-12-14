'use client'

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { apiClient } from "@/lib/api"
import { 
  IconEdit, 
  IconMicrophone, 
  IconPhoto, 
  IconBrain, 
  IconMoodHappy, 
  IconChartBar, 
  IconTarget, 
  IconBulb, 
  IconSparkles, 
  IconPlayerPlay, 
  IconRefresh, 
  IconDeviceFloppy,
  IconRobot
} from "@tabler/icons-react"
import Link from "next/link"

interface AnalysisResult {
  emotions: Array<{ name: string; intensity: number }>
  sentiment: number
  focus: string
  patterns: string[]
  recommendations: string[]
}

export default function JournalPage() {
  const [journalText, setJournalText] = useState("")
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [statusMessage, setStatusMessage] = useState("")
  const [isOfflineAnalysis, setIsOfflineAnalysis] = useState(false)

  const handleAnalyze = async () => {
    if (!journalText.trim() || isAnalyzing) return;
  
    setIsAnalyzing(true);
    setIsOfflineAnalysis(false);
    
    try {
      // Submit to backend for analysis
      const userId = typeof window !== "undefined"
        ? localStorage.getItem("user_id") || "anonymous-user"
        : "anonymous-user";
      const analysisData = {
        user_id: userId,
        mood: 3,
        journal: journalText,
        context: {}
      };
  
      const response = await apiClient.analyzeJournalEntry(analysisData);
      if (response?.offline) {
        setIsOfflineAnalysis(true);
      }
      
      if (response.safety?.label === 'ESCALATE') {
        // Handle safety concern
        setAnalysis({
          emotions: [],
          sentiment: 0,
          focus: "Safety",
          patterns: ["Safety concern detected"],
          recommendations: [response.message || "Please reach out for support"]
        });
      } else {
        // Convert backend response to frontend format
        const backendAnalysis = response.analysis;
        const mockAnalysis = {
          emotions: backendAnalysis.emotions.map((e: { label: string; score: number }) => ({
            name: e.label,
            intensity: e.score
          })),
          sentiment: backendAnalysis.sentiment,
          focus: Object.keys(backendAnalysis.facet_signals).find(key => 
            backendAnalysis.facet_signals[key] === '-'
          ) || "Self-Awareness",
          patterns: backendAnalysis.cognitive_distortions,
          recommendations: response.recommendation ? [
            `Try: ${response.recommendation.title}`,
            response.recommendation.expected_outcome
          ] : ["Continue journaling regularly"]
        };
        
        setAnalysis(mockAnalysis);
      }
      
    } catch (error) {
      console.error('Analysis failed:', error);
      setIsOfflineAnalysis(true);
      // Fallback to mock analysis
      const mockAnalysis = {
        emotions: [
          { name: "Reflection", intensity: 0.7 },
          { name: "Curiosity", intensity: 0.5 }
        ],
        sentiment: 0.1,
        focus: "Self-Awareness",
        patterns: ["Introspective thinking"],
        recommendations: [
          "Continue regular journaling",
          "Try mindfulness exercises"
        ]
      };
      setAnalysis(mockAnalysis);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleVoiceNote = () => {
    setStatusMessage("Voice recording feature is not available yet.")
  }

  const handlePhotoAttachment = () => {
    setStatusMessage("Photo attachment feature is not available yet.")
  }

  const getSentimentColor = (sentiment: number) => {
    if (sentiment > 0.2) return "text-success"
    if (sentiment < -0.2) return "text-destructive"
    return "text-warning-foreground"
  }

  const getSentimentLabel = (sentiment: number) => {
    if (sentiment > 0.2) return "Positive"
    if (sentiment < -0.2) return "Negative"
    return "Neutral"
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card>
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <IconEdit aria-hidden="true" className="h-6 w-6 text-primary" />
            <CardTitle className="text-2xl">
              <h1>Daily Reflection</h1>
            </CardTitle>
          </div>
          <CardDescription>
            Share your thoughts and get AI-powered emotional insights
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Journal Input */}
          <div className="space-y-4">
            <Label htmlFor="journal-entry" className="text-lg font-medium block">
              How was your day?
            </Label>
            <Textarea
              id="journal-entry"
              placeholder="I had a challenging meeting with my team today. I felt frustrated when they disagreed with my proposal…"
              value={journalText}
              onChange={(e) => setJournalText(e.target.value)}
              className="min-h-[150px] text-base"
            />
            
            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                onClick={handleVoiceNote}
                variant="outline"
                size="sm"
                disabled
                title="Voice recording coming soon"
                className="flex items-center gap-2"
              >
                <IconMicrophone aria-hidden="true" className="h-4 w-4" />
                Voice Note (Soon)
              </Button>
              <Button
                type="button"
                onClick={handlePhotoAttachment}
                variant="outline"
                size="sm"
                disabled
                title="Photo attachments coming soon"
                className="flex items-center gap-2"
              >
                <IconPhoto aria-hidden="true" className="h-4 w-4" />
                Add Photo (Soon)
              </Button>
              <Button
                type="button"
                onClick={handleAnalyze}
                disabled={!journalText.trim() || isAnalyzing}
                className="flex items-center gap-2"
              >
                <IconBrain aria-hidden="true" className="h-4 w-4" />
                {isAnalyzing ? "Analyzing…" : "Analyze"}
              </Button>
            </div>
          </div>

          {/* Analysis Results */}
          {analysis && (
            <div className="rounded-lg bg-muted/40 p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <IconRobot aria-hidden="true" className="h-5 w-5 text-primary" />
                  AI Analysis
                </h2>
                {isOfflineAnalysis && (
                  <Badge variant="outline" className="text-warning-foreground border-warning-border bg-warning">
                    Offline fallback
                  </Badge>
                )}
              </div>
              <div className="space-y-6">
                {/* Emotions Detected */}
                <div className="space-y-3">
                  <h3 className="font-medium flex items-center gap-2">
                    <IconMoodHappy aria-hidden="true" className="h-4 w-4" />
                    Emotions Detected
                  </h3>
                  <div className="space-y-2">
                    {analysis.emotions.map((emotion, index) => {
                      const intensity = Math.max(0, Math.min(1, Number(emotion.intensity) || 0));
                      const pct = Math.round(intensity * 100);
                      return (
                        <div key={index} className="flex items-center justify-between gap-4">
                          <span className="text-sm font-medium">{emotion.name}</span>
                          <div className="flex items-center gap-2 flex-1 max-w-[200px]">
                            <div
                              role="progressbar"
                              aria-label={`${emotion.name} intensity`}
                              aria-valuenow={pct}
                              aria-valuemin={0}
                              aria-valuemax={100}
                              className="flex-1 bg-muted rounded-full h-2 overflow-hidden"
                            >
                              <div 
                                className="bg-primary h-2 w-full rounded-full origin-left" 
                                style={{ transform: `scaleX(${intensity})` }}
                              />
                            </div>
                            <span className="text-sm text-muted-foreground tabular-nums w-10 text-right">
                              {pct}%
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sentiment & Focus */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h3 className="font-medium flex items-center gap-2">
                      <IconChartBar aria-hidden="true" className="h-4 w-4" />
                      Overall Sentiment
                    </h3>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant="outline" 
                        className={getSentimentColor(analysis.sentiment)}
                      >
                        {getSentimentLabel(analysis.sentiment)}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        ({analysis.sentiment > 0 ? '+' : ''}{analysis.sentiment.toFixed(1)})
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-medium flex items-center gap-2">
                      <IconTarget aria-hidden="true" className="h-4 w-4" />
                      Recommended Focus
                    </h3>
                    <Badge variant="secondary">{analysis.focus}</Badge>
                  </div>
                </div>

                {/* Patterns Identified */}
                <div className="space-y-3">
                  <h3 className="font-medium flex items-center gap-2">
                    <IconBulb aria-hidden="true" className="h-4 w-4" />
                    Patterns Identified
                  </h3>
                  <ul className="space-y-1">
                    {analysis.patterns.map((pattern, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-chart-1">•</span>
                        {pattern}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommendations */}
                <div className="space-y-3">
                  <h3 className="font-medium flex items-center gap-2">
                    <IconSparkles aria-hidden="true" className="h-4 w-4" />
                    Recommendations
                  </h3>
                  <div className="space-y-2">
                    {analysis.recommendations.map((rec, index) => (
                      <div key={index} className="p-3 bg-primary/10 rounded-lg">
                        <p className="text-sm">{rec}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                  <Button asChild className="flex-1 flex items-center gap-2">
                    <Link href="/exercise">
                      <IconPlayerPlay aria-hidden="true" className="h-4 w-4" />
                      Start Exercise
                    </Link>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    disabled={isAnalyzing}
                    onClick={handleAnalyze}
                  >
                    <IconRefresh aria-hidden="true" className="h-4 w-4 mr-2" />
                    {isAnalyzing ? "Analyzing…" : "Re-analyze"}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {statusMessage && (
            <p role="status" aria-live="polite" className="text-center text-sm text-muted-foreground">
              {statusMessage}
            </p>
          )}

          {/* Save Entry */}
          <div className="flex justify-center pt-6">
            <Button 
              variant="outline" 
              onClick={() => {
                // Save journal entry logic
                localStorage.setItem('lastJournalEntry', JSON.stringify({
                  date: new Date().toISOString(),
                  text: journalText,
                  analysis
                }))
                setStatusMessage("Journal entry saved.")
              }}
              disabled={!journalText.trim()}
              className="flex items-center gap-2"
            >
              <IconDeviceFloppy className="h-4 w-4" />
              Save Entry
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}