import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Search, Target, Zap, Trophy, Crosshair, User, Globe, Calendar, Swords, Medal, Crown } from "lucide-react";
import { SiYoutube, SiInstagram, SiWhatsapp, SiTelegram, SiX } from "react-icons/si";
import type { Player, ApiResponse } from "@shared/schema";

export default function Home() {
  const [uid, setUid] = useState("");
  const [searchUid, setSearchUid] = useState<string | null>(null);

  const { data, isLoading, error, refetch } = useQuery<Player>({
    queryKey: ["/api/player", searchUid],
    enabled: !!searchUid,
    queryFn: async () => {
      if (!searchUid) throw new Error("UID is required");
      const response = await fetch(`/api/player/${searchUid}`);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: "Failed to fetch player data" }));
        throw new Error(errorData.error || `Request failed with status ${response.status}`);
      }
      return response.json();
    },
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (uid.trim()) {
      setSearchUid(uid.trim());
    }
  };

  const socialLinks = [
    { icon: SiYoutube, href: "https://youtube.com", label: "YouTube", color: "hover:text-red-500" },
    { icon: SiInstagram, href: "https://instagram.com", label: "Instagram", color: "hover:text-pink-500" },
    { icon: SiWhatsapp, href: "https://whatsapp.com", label: "WhatsApp", color: "hover:text-green-500" },
    { icon: SiTelegram, href: "https://telegram.org", label: "Telegram", color: "hover:text-blue-400" },
    { icon: SiX, href: "https://x.com", label: "X (Twitter)", color: "hover:text-foreground" },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-purple-950/20 to-background" />
      
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-8 mb-12">
          <div className="text-center space-y-4 animate-fade-in-up">
            <div className="inline-flex items-center gap-3 mb-4">
              <Target className="w-10 h-10 text-primary animate-spin-slow" />
              <Crosshair className="w-8 h-8 text-secondary animate-float" />
              <Zap className="w-10 h-10 text-accent" />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-glow-cyan tracking-wider">
              FREE FIRE
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold text-glow-magenta">
              PLAYER STATS
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
              Track your performance, analyze your stats, dominate the battlefield
            </p>
          </div>

          <form onSubmit={handleSearch} className="w-full max-w-2xl space-y-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative group">
              <Input
                type="text"
                placeholder="Enter Player UID..."
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                className="h-16 text-lg neon-border-cyan bg-card/50 backdrop-blur-md text-foreground placeholder:text-muted-foreground focus:neon-border-cyan transition-all duration-300"
                data-testid="input-uid"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-primary" />
            </div>
            
            <Button
              type="submit"
              size="lg"
              className="w-full h-14 text-lg font-bold bg-gradient-to-r from-primary via-secondary to-accent hover:opacity-90 transition-all duration-300 hover:scale-105 animate-gradient border-0"
              data-testid="button-search"
            >
              <Target className="w-5 h-5 mr-2" />
              GET PLAYER INFO
            </Button>
          </form>
        </div>

        {isLoading && (
          <div className="flex flex-col items-center justify-center gap-6 py-20 animate-fade-in-up">
            <div className="relative">
              <div className="w-24 h-24 border-4 border-primary/20 rounded-full" />
              <div className="absolute inset-0 w-24 h-24 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <div className="absolute inset-2 w-20 h-20 border-4 border-secondary/20 rounded-full" />
              <div className="absolute inset-2 w-20 h-20 border-4 border-secondary border-b-transparent rounded-full animate-spin" style={{ animationDirection: "reverse" }} />
              <Target className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-accent animate-pulse" />
            </div>
            <p className="text-xl font-bold text-glow-cyan animate-pulse">
              Loading Player Data<span className="animate-pulse">...</span>
            </p>
          </div>
        )}

        {error && (
          <Card className="max-w-md mx-auto p-8 text-center backdrop-blur-glass neon-border-magenta animate-shake">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-destructive/20 flex items-center justify-center">
              <Crosshair className="w-8 h-8 text-destructive" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-destructive">Error</h3>
            <p className="text-muted-foreground mb-6">
              {error instanceof Error ? error.message : "Failed to fetch player data. Please check the UID and try again."}
            </p>
            <Button
              onClick={() => refetch()}
              variant="outline"
              className="neon-border-cyan"
              data-testid="button-retry"
            >
              Try Again
            </Button>
          </Card>
        )}

        {data && !isLoading && (
          <div className="space-y-8 animate-fade-in-up">
            <Card className="p-8 backdrop-blur-glass neon-border-cyan relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-primary via-secondary to-accent rounded-full blur opacity-75 animate-glow-pulse" />
                  <Avatar className="relative w-32 h-32 border-4 border-primary/50">
                    <AvatarImage src={data.avatarUrl} alt={data.name || "Player"} />
                    <AvatarFallback className="bg-card text-3xl font-bold">
                      <User className="w-16 h-16" />
                    </AvatarFallback>
                  </Avatar>
                </div>
                
                <div className="flex-1 text-center md:text-left space-y-4">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-black text-glow-cyan mb-2">
                      {data.name || "Unknown Player"}
                    </h2>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                      <Badge className="bg-gradient-to-r from-primary to-secondary text-lg px-4 py-1">
                        <Crown className="w-4 h-4 mr-1" />
                        Level {data.level || "N/A"}
                      </Badge>
                      {data.country && (
                        <Badge variant="outline" className="text-base px-3 py-1 neon-border-magenta">
                          <Globe className="w-4 h-4 mr-1" />
                          {data.country}
                        </Badge>
                      )}
                      {data.rank && (
                        <Badge className="bg-gradient-to-r from-accent to-secondary text-base px-3 py-1">
                          <Medal className="w-4 h-4 mr-1" />
                          {data.rank}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    {data.uid && (
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-primary" />
                        <span>UID: {data.uid}</span>
                      </div>
                    )}
                    {data.guild && (
                      <div className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-accent" />
                        <span>{data.guild}</span>
                      </div>
                    )}
                  </div>
                  
                  {data.signature && (
                    <p className="text-foreground/80 italic">"{data.signature}"</p>
                  )}
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.kills !== undefined && (
                <Card className="p-6 backdrop-blur-glass neon-border-cyan hover:scale-105 transition-transform duration-300 hover-elevate group">
                  <div className="flex items-center justify-between mb-4">
                    <Swords className="w-8 h-8 text-primary group-hover:animate-pulse" />
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-1">Total Kills</p>
                      <p className="text-3xl font-black text-glow-cyan">{data.kills}</p>
                    </div>
                  </div>
                </Card>
              )}
              
              {data.matches !== undefined && (
                <Card className="p-6 backdrop-blur-glass neon-border-magenta hover:scale-105 transition-transform duration-300 hover-elevate group">
                  <div className="flex items-center justify-between mb-4">
                    <Target className="w-8 h-8 text-secondary group-hover:animate-spin-slow" />
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-1">Matches Played</p>
                      <p className="text-3xl font-black text-glow-magenta">{data.matches}</p>
                    </div>
                  </div>
                </Card>
              )}
              
              {data.wins !== undefined && (
                <Card className="p-6 backdrop-blur-glass neon-border-yellow hover:scale-105 transition-transform duration-300 hover-elevate group">
                  <div className="flex items-center justify-between mb-4">
                    <Trophy className="w-8 h-8 text-accent group-hover:animate-float" />
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-1">Wins</p>
                      <p className="text-3xl font-black text-glow-yellow">{data.wins}</p>
                    </div>
                  </div>
                </Card>
              )}
              
              {data.experience !== undefined && (
                <Card className="p-6 backdrop-blur-glass neon-border-cyan hover:scale-105 transition-transform duration-300 hover-elevate group">
                  <div className="flex items-center justify-between mb-4">
                    <Zap className="w-8 h-8 text-primary group-hover:animate-pulse" />
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-1">Experience</p>
                      <p className="text-3xl font-black text-glow-cyan">{data.experience}</p>
                    </div>
                  </div>
                </Card>
              )}
              
              {data.tier && (
                <Card className="p-6 backdrop-blur-glass neon-border-magenta hover:scale-105 transition-transform duration-300 hover-elevate group">
                  <div className="flex items-center justify-between mb-4">
                    <Medal className="w-8 h-8 text-secondary group-hover:animate-pulse" />
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-1">Tier</p>
                      <p className="text-2xl font-black text-glow-magenta">{data.tier}</p>
                    </div>
                  </div>
                </Card>
              )}
              
              {data.lastLogin && (
                <Card className="p-6 backdrop-blur-glass neon-border-yellow hover:scale-105 transition-transform duration-300 hover-elevate group">
                  <div className="flex items-center justify-between mb-4">
                    <Calendar className="w-8 h-8 text-accent group-hover:animate-pulse" />
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-1">Last Login</p>
                      <p className="text-lg font-bold text-glow-yellow">{data.lastLogin}</p>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        )}

        <div className="mt-20 text-center space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-glow-cyan">Connect With Us</h3>
            <div className="flex items-center justify-center gap-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative`}
                    aria-label={social.label}
                    data-testid={`link-${social.label.toLowerCase()}`}
                  >
                    <div className="absolute -inset-2 bg-gradient-to-r from-primary via-secondary to-accent rounded-full opacity-0 group-hover:opacity-75 blur transition-opacity duration-300" />
                    <div className="relative w-14 h-14 rounded-full bg-card border-2 border-primary/50 flex items-center justify-center hover:scale-110 transition-all duration-300 hover-elevate group-hover:border-primary">
                      <Icon className={`w-6 h-6 transition-colors ${social.color}`} />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <footer className="py-8 border-t border-primary/20">
            <p className="text-muted-foreground font-medium">
              Created by <span className="text-glow-cyan font-bold">VINX</span> & <span className="text-glow-magenta font-bold">MXT</span>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}