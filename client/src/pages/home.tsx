import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Target, Zap, Trophy, Crosshair, User, Globe, Calendar, Swords, Medal, Crown, Heart, Star, Shield, Flame, Award, Clock, Gem, Users, Cpu, Layers } from "lucide-react";
import { SiYoutube, SiInstagram, SiWhatsapp, SiTelegram, SiX } from "react-icons/si";
import type { Player, ApiResponse } from "@shared/schema";

interface ExtendedPlayer extends Player {
  AccountInfo?: any;
  AccountProfileInfo?: any;
  captainBasicInfo?: any;
  clanBasicInfo?: any;
  creditScoreInfo?: any;
  petInfo?: any;
  releaseVersion?: string;
  createAt?: string;
  showBrRank?: number;
  showCsRank?: number;
  socialInfo?: any;
  [key: string]: any;
}

export default function Home() {
  const [uid, setUid] = useState("");
  const [searchUid, setSearchUid] = useState<string | null>(null);

  const { data, isLoading, error, refetch } = useQuery<ExtendedPlayer>({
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

  const StatCard = ({ icon: Icon, label, value, neonColor = "cyan" }: any) => {
    const borderClass = neonColor === "cyan" ? "neon-border-cyan" : neonColor === "magenta" ? "neon-border-magenta" : "neon-border-yellow";
    const glowClass = neonColor === "cyan" ? "text-glow-cyan" : neonColor === "magenta" ? "text-glow-magenta" : "text-glow-yellow";
    const textColor = neonColor === "cyan" ? "text-primary" : neonColor === "magenta" ? "text-secondary" : "text-accent";
    
    if (value === undefined || value === null || value === "") return null;
    
    return (
      <Card className={`p-4 backdrop-blur-glass ${borderClass} hover:scale-105 transition-transform duration-300 hover-elevate group`}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground mb-1 truncate">{label}</p>
            <p className={`text-2xl font-black ${glowClass} truncate`}>{String(value).substring(0, 30)}</p>
          </div>
          <Icon className={`w-6 h-6 ${textColor} flex-shrink-0`} />
        </div>
      </Card>
    );
  };

  const DataGrid = ({ items }: any) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {items.map((item: any, idx: number) => (
        <Card key={idx} className="p-3 backdrop-blur-glass neon-border-cyan hover-elevate">
          <p className="text-xs text-muted-foreground truncate">{item.label}</p>
          <p className="text-sm font-black text-glow-cyan truncate mt-1">{String(item.value).substring(0, 25)}</p>
        </Card>
      ))}
    </div>
  );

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
              Complete player analytics & comprehensive statistics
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
              ANALYZE PLAYER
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
              Loading Complete Player Data<span className="animate-pulse">...</span>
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
            {/* Profile Header */}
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
                          Rank {data.rank}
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
                        <Users className="w-4 h-4 text-accent" />
                        <span>Guild: {data.guild}</span>
                      </div>
                    )}
                  </div>
                  
                  {data.signature && (
                    <p className="text-foreground/80 italic">"{data.signature}"</p>
                  )}
                </div>
              </div>
            </Card>

            {/* Comprehensive Tabs */}
            <Tabs defaultValue="combat" className="w-full">
              <TabsList className="grid w-full grid-cols-5 bg-card/50 border border-primary/20 p-1 h-auto overflow-x-auto">
                <TabsTrigger value="combat" className="text-xs md:text-sm">Combat</TabsTrigger>
                <TabsTrigger value="account" className="text-xs md:text-sm">Account</TabsTrigger>
                <TabsTrigger value="ranking" className="text-xs md:text-sm">Ranking</TabsTrigger>
                <TabsTrigger value="social" className="text-xs md:text-sm">Social</TabsTrigger>
                <TabsTrigger value="details" className="text-xs md:text-sm">All Data</TabsTrigger>
              </TabsList>

              {/* Combat Stats */}
              <TabsContent value="combat" className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard icon={Swords} label="Total Kills" value={data.kills} neonColor="cyan" />
                  <StatCard icon={Target} label="Matches Played" value={data.matches} neonColor="magenta" />
                  <StatCard icon={Trophy} label="Wins" value={data.wins} neonColor="yellow" />
                  <StatCard icon={Flame} label="Win Rate" value={data.matches && data.wins ? `${((parseInt(String(data.wins)) / parseInt(String(data.matches))) * 100).toFixed(2)}%` : "N/A"} neonColor="cyan" />
                </div>
              </TabsContent>

              {/* Account Stats */}
              <TabsContent value="account" className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard icon={Zap} label="Total Experience" value={data.AccountInfo?.AccountEXP || data.experience} neonColor="cyan" />
                  <StatCard icon={Heart} label="Account Likes" value={data.AccountInfo?.AccountLiked} neonColor="magenta" />
                  <StatCard icon={Gem} label="Badge Count" value={data.AccountInfo?.AccountBadgeCnt} neonColor="yellow" />
                  <StatCard icon={Crown} label="Level" value={data.AccountInfo?.AccountLevel || data.level} neonColor="cyan" />
                  <StatCard icon={Calendar} label="Season ID" value={data.AccountInfo?.AccountSeasonId} neonColor="magenta" />
                  <StatCard icon={Shield} label="Account Type" value={data.AccountInfo?.AccountType === 1 ? "Normal" : "VIP"} neonColor="yellow" />
                  <StatCard icon={Star} label="Badge ID" value={data.AccountInfo?.AccountBadgeId} neonColor="cyan" />
                  <StatCard icon={Award} label="Banner ID" value={data.AccountInfo?.AccountBannerID} neonColor="magenta" />
                  <StatCard icon={Users} label="Head Pic ID" value={data.AccountInfo?.AccountHeadPic} neonColor="yellow" />
                  <StatCard icon={Clock} label="Role" value={data.AccountInfo?.AccountRole === 0 ? "Member" : "Admin"} neonColor="cyan" />
                  <StatCard icon={Cpu} label="Account ID" value={data.AccountInfo?.AccountID} neonColor="magenta" />
                </div>
              </TabsContent>

              {/* Ranking Stats */}
              <TabsContent value="ranking" className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-glow-cyan">Battle Royale Ranking</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatCard icon={Medal} label="BR Rank" value={data.AccountInfo?.AccountRank} neonColor="cyan" />
                      <StatCard icon={Star} label="BR Ranking Points" value={data.AccountInfo?.AccountRankingPoints} neonColor="magenta" />
                      <StatCard icon={Trophy} label="BR Max Rank" value={data.AccountInfo?.MaxRank} neonColor="yellow" />
                      <StatCard icon={Flame} label="Show BR Rank" value={data.showBrRank ? "Yes" : "No"} neonColor="cyan" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-glow-magenta">Clash Squad Ranking</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatCard icon={Medal} label="CS Rank" value={data.AccountInfo?.CsRank} neonColor="magenta" />
                      <StatCard icon={Star} label="CS Ranking Points" value={data.AccountInfo?.CsRankingPoints} neonColor="cyan" />
                      <StatCard icon={Trophy} label="CS Max Rank" value={data.AccountInfo?.CsMaxRank} neonColor="yellow" />
                      <StatCard icon={Flame} label="Show CS Rank" value={data.showCsRank ? "Yes" : "No"} neonColor="magenta" />
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Social & Guild Stats */}
              <TabsContent value="social" className="space-y-6">
                {data.clanBasicInfo && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-glow-cyan mb-4">Guild / Clan Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatCard icon={Users} label="Clan Name" value={data.clanBasicInfo.clanName} neonColor="cyan" />
                      <StatCard icon={Gem} label="Clan ID" value={data.clanBasicInfo.clanId} neonColor="magenta" />
                      <StatCard icon={Crown} label="Clan Level" value={data.clanBasicInfo.clanLevel} neonColor="yellow" />
                      <StatCard icon={Heart} label="Clan Members" value={data.clanBasicInfo.memberNum} neonColor="cyan" />
                      <StatCard icon={Trophy} label="Clan Capacity" value={data.clanBasicInfo.capacity} neonColor="magenta" />
                      <StatCard icon={User} label="Captain ID" value={data.clanBasicInfo.captainId} neonColor="yellow" />
                    </div>
                  </div>
                )}

                {data.captainBasicInfo && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-glow-magenta mb-4">Captain Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatCard icon={Crown} label="Captain Nickname" value={data.captainBasicInfo.nickname} neonColor="magenta" />
                      <StatCard icon={Shield} label="Captain Level" value={data.captainBasicInfo.level} neonColor="cyan" />
                      <StatCard icon={Medal} label="Captain BR Rank" value={data.captainBasicInfo.rank} neonColor="yellow" />
                      <StatCard icon={Star} label="Captain CS Rank" value={data.captainBasicInfo.csRank} neonColor="magenta" />
                      <StatCard icon={Trophy} label="Captain Badges" value={data.captainBasicInfo.badgeCnt} neonColor="cyan" />
                      <StatCard icon={Globe} label="Captain Region" value={data.captainBasicInfo.region} neonColor="yellow" />
                      <StatCard icon={Heart} label="Captain Likes" value={data.captainBasicInfo.liked} neonColor="magenta" />
                      <StatCard icon={Zap} label="Elite Pass" value={data.captainBasicInfo.hasElitePass ? "Yes" : "No"} neonColor="cyan" />
                    </div>
                  </div>
                )}

                {data.creditScoreInfo && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-glow-yellow mb-4">Credit Score System</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatCard icon={Star} label="Credit Score" value={data.creditScoreInfo.creditScore} neonColor="yellow" />
                      <StatCard icon={Award} label="Reward State" value={data.creditScoreInfo.rewardState} neonColor="cyan" />
                      <StatCard icon={Calendar} label="Summary Ends At" value={data.creditScoreInfo.periodicSummaryEndTime ? new Date(data.creditScoreInfo.periodicSummaryEndTime * 1000).toLocaleDateString() : "N/A"} neonColor="magenta" />
                    </div>
                  </div>
                )}

                {data.socialInfo?.signature && (
                  <Card className="p-6 backdrop-blur-glass neon-border-cyan">
                    <h3 className="text-lg font-bold text-glow-cyan mb-2">Player Signature</h3>
                    <p className="text-foreground text-lg italic">{data.socialInfo.signature}</p>
                  </Card>
                )}

                {data.petInfo && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-glow-magenta mb-4">Pet Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatCard icon={Star} label="Pet ID" value={data.petInfo.id} neonColor="magenta" />
                      <StatCard icon={Crown} label="Pet Level" value={data.petInfo.level} neonColor="cyan" />
                      <StatCard icon={Zap} label="Pet Experience" value={data.petInfo.exp} neonColor="yellow" />
                      <StatCard icon={Heart} label="Selected" value={data.petInfo.isSelected ? "Yes" : "No"} neonColor="magenta" />
                      <StatCard icon={Gem} label="Skin ID" value={data.petInfo.skinId} neonColor="cyan" />
                      <StatCard icon={Award} label="Skill ID" value={data.petInfo.selectedSkillId} neonColor="yellow" />
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* All Raw Data */}
              <TabsContent value="details" className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-glow-cyan mb-4">Complete Account Details</h3>
                  {data.AccountInfo && (
                    <div className="space-y-2">
                      <h4 className="text-lg font-bold text-glow-magenta">Account Information</h4>
                      <DataGrid items={Object.entries(data.AccountInfo)
                        .filter(([_, v]) => v !== null && v !== undefined)
                        .slice(0, 20)
                        .map(([k, v]) => ({ label: k, value: v }))} />
                    </div>
                  )}
                </div>

                {data.AccountProfileInfo && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-glow-yellow mb-4">Profile Information</h3>
                    <DataGrid items={Object.entries(data.AccountProfileInfo)
                      .filter(([_, v]) => v !== null && v !== undefined)
                      .slice(0, 20)
                      .map(([k, v]) => ({ label: k, value: JSON.stringify(v).substring(0, 50) }))} />
                  </div>
                )}

                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-glow-cyan mb-4">System Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <StatCard icon={Cpu} label="Game Version" value={data.releaseVersion} neonColor="cyan" />
                    <StatCard icon={Calendar} label="Account Created" value={data.createAt ? new Date(parseInt(String(data.createAt)) * 1000).toLocaleDateString() : "N/A"} neonColor="magenta" />
                    <StatCard icon={Clock} label="Last Login" value={data.AccountInfo?.AccountLastLoginAt ? new Date(parseInt(String(data.AccountInfo.AccountLastLoginAt)) * 1000).toLocaleDateString() : "N/A"} neonColor="yellow" />
                  </div>
                </div>

                <Card className="p-6 backdrop-blur-glass neon-border-magenta">
                  <h3 className="text-lg font-bold text-glow-magenta mb-4">Raw API Response (JSON)</h3>
                  <div className="bg-card/50 p-4 rounded text-xs text-muted-foreground overflow-auto max-h-96 font-mono">
                    <pre>{JSON.stringify(data, null, 2).substring(0, 2000)}...</pre>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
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
