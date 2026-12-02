import { AlertTriangle, ExternalLink, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const CrisisResources = () => {
  const helplines = [
    { country: "International", name: "International Association for Suicide Prevention", contact: "https://www.iasp.info/resources/Crisis_Centres/" },
    { country: "USA", name: "National Suicide Prevention Lifeline", contact: "988" },
    { country: "USA", name: "Crisis Text Line", contact: "Text HOME to 741741" },
    { country: "UK", name: "Samaritans", contact: "116 123" },
    { country: "Canada", name: "Crisis Services Canada", contact: "1-833-456-4566" },
    { country: "Australia", name: "Lifeline Australia", contact: "13 11 14" },
    { country: "India", name: "iCall", contact: "9152987821" },
  ];

  return (
    <Card className="border-destructive/30 bg-destructive/5 animate-fade-in-up">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg text-destructive">
          <AlertTriangle className="h-5 w-5" />
          You're Not Alone
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          I care about your wellbeing. If you're in crisis or having thoughts of self-harm, 
          please reach out to one of these resources. They're available 24/7 and staffed by 
          people who want to help.
        </p>
        
        <div className="space-y-2">
          {helplines.map((line, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50"
            >
              <div>
                <p className="font-medium text-sm text-foreground">{line.name}</p>
                <p className="text-xs text-muted-foreground">{line.country}</p>
              </div>
              <div className="flex items-center gap-1 text-sm font-medium text-primary">
                {line.contact.startsWith("http") ? (
                  <a
                    href={line.contact}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:underline"
                  >
                    Visit <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="flex items-center gap-1">
                    <Phone className="h-3 w-3" />
                    {line.contact}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground text-center pt-2">
          I'm here to listen, but I'm not a replacement for professional support. 
          Please reach out to these trained professionals.
        </p>
      </CardContent>
    </Card>
  );
};

export default CrisisResources;
