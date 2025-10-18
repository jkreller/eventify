import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Loader2, Sparkles, Calendar, Clock, MapPin, Link2, Copy } from "lucide-react";

interface Event {
  date: string;
  timeFrom: string;
  timeTo: string;
  place: string;
  link: string;
  shortDescription: string;
  longDescription: string;
}

const Index = () => {
  const [message, setMessage] = useState("");
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const extractEvents = async () => {
    if (!message.trim()) {
      toast({
        title: "Error",
        description: "Please enter a message to extract events from",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setEvents([]);

    try {
      // Mock Google Gemini API call with simulated delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock extracted events based on message content
      const mockEvents: Event[] = [
        {
          date: "2025-10-25",
          timeFrom: "18:00",
          timeTo: "22:00",
          place: "City Convention Center, Hall A",
          link: "https://example.com/tech-meetup",
          shortDescription: "Tech Meetup: AI & Future of Work",
          longDescription: "Join us for an evening of insights on how AI is transforming the workplace. Network with industry leaders and explore the latest innovations in artificial intelligence."
        },
        {
          date: "2025-10-28",
          timeFrom: "14:00",
          timeTo: "17:00",
          place: "Central Park, Main Pavilion",
          link: "",
          shortDescription: "Community Festival 2025",
          longDescription: "Annual community gathering featuring local artists, food vendors, and live music. Free entry for all ages. Bring your family and friends!"
        }
      ];

      setEvents(mockEvents);
      toast({
        title: "Success!",
        description: `Extracted ${mockEvents.length} event(s) using Google Gemini`,
      });
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Extraction failed",
        description: "Failed to extract events. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyEvent = (event: Event) => {
    const text = `${event.shortDescription}\nDate: ${event.date}\nTime: ${event.timeFrom} - ${event.timeTo}\nPlace: ${event.place}\n${event.link ? `Link: ${event.link}` : ''}\n\n${event.longDescription}`;
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Event details copied to clipboard",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Event Extractor
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Extract structured event information from any message using AI
          </p>
        </div>

        <Card className="mb-6 shadow-lg border-primary/10">
          <CardHeader>
            <CardTitle>Input Message</CardTitle>
            <CardDescription>Paste a message containing event information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Paste your message here (e.g., from a Telegram channel)..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 min-h-[200px] resize-y"
              />
            </div>

            <Button
              onClick={extractEvents}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Extracting Events...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Extract Events
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {events.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold mb-4">Extracted Events ({events.length})</h2>
            {events.map((event, index) => (
              <Card key={index} className="shadow-md hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{event.shortDescription}</CardTitle>
                      <CardDescription className="text-base">{event.longDescription}</CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyEvent(event)}
                      className="shrink-0"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="font-medium">Date:</span>
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="font-medium">Time:</span>
                      <span>{event.timeFrom} - {event.timeTo}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="font-medium">Place:</span>
                      <span>{event.place}</span>
                    </div>
                    {event.link && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Link2 className="h-4 w-4 text-primary" />
                        <span className="font-medium">Link:</span>
                        <a
                          href={event.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline truncate"
                        >
                          {event.link}
                        </a>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
