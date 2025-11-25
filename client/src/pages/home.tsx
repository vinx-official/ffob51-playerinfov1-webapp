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
import ffMaxLogo from "@assets/FREE_FIRE_MAX_LOGO.PNG_1764070538271.png";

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
    { icon: SiX, href: "https://x.com", label: "X (Twitter)", color: "hover:text-gray-700" },
  ];

  const StatCard = ({ icon: Icon, label, value }: any) => {
    if (value === undefined || value === null || value === "") return null;
    
    return (
      <Card className="p-4 backdrop-blur-glass border-2 border-yellow-300 hover:scale-105 transition-transform duration-300 hover-elevate group bg-white">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-600 mb-1 truncate font-bold">{label}</p>
            <p className="text-2xl font-black text-yellow-600 truncate">{String(value).substring(0, 30)}</p>
          </div>
          <Icon className="w-6 h-6 text-yellow-500 flex-shrink-0" />
        </div>
      </Card>
    );
  };

  const DataGrid = ({ items }: any) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {items.map((item: any, idx: number) => (
        <Card key={idx} className="p-3 backdrop-blur-glass border-2 border-yellow-300 hover-elevate bg-white">
          <p className="text-xs text-gray-700 truncate font-bold">{item.label}</p>
          <p className="text-sm font-black text-yellow-600 truncate mt-1">{String(item.value).substring(0, 25)}</p>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 via-white to-orange-50 pointer-events-none" />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-8 mb-12">
          <div className="text-center space-y-4 animate-fade-in-up">
            {/* Logo */}
            <img src={ffMaxLogo} alt="Free Fire Max" className="h-20 mx-auto drop-shadow-lg" />
            
            <h1 className="text-5xl md:text-7xl font-black text-yellow-600 tracking-wider drop-shadow-md">
              PLAYER STATS
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-orange-600">
              Complete Analytics & Statistics
            </h2>
            
            <p className="text-lg md:text-xl text-gray-700 font-medium max-w-2xl mx-auto">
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
                className="h-16 text-lg border-3 border-yellow-400 bg-white text-gray-800 placeholder:text-gray-500 focus:border-yellow-500 transition-all duration-300 shadow-md"
                data-testid="input-uid"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-yellow-600" />
            </div>
            
            <Button
              type="submit"
              size="lg"
              className="w-full h-14 text-lg font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-400 hover:opacity-90 transition-all duration-300 hover:scale-105 text-gray-900 border-0 shadow-lg"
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
              <div className="w-24 h-24 border-4 border-yellow-200 rounded-full" />
              <div className="absolute inset-0 w-24 h-24 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin" />
              <div className="absolute inset-2 w-20 h-20 border-4 border-orange-200 rounded-full" />
              <div className="absolute inset-2 w-20 h-20 border-4 border-orange-500 border-b-transparent rounded-full animate-spin" style={{ animationDirection: "reverse" }} />
              <Target className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-yellow-600 animate-pulse" />
            </div>
            <p className="text-xl font-bold text-yellow-600 animate-pulse">
              Loading Complete Player Data<span className="animate-pulse">...</span>
            </p>
          </div>
        )}

        {error && (
          <Card className="max-w-md mx-auto p-8 text-center backdrop-blur-glass border-3 border-red-400 animate-shake bg-white shadow-lg">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
              <Crosshair className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-red-600">Error</h3>
            <p className="text-gray-700 mb-6">
              {error instanceof Error ? error.message : "Failed to fetch player data. Please check the UID and try again."}
            </p>
            <Button
              onClick={() => refetch()}
              variant="outline"
              className="border-2 border-yellow-400 text-yellow-600 hover:bg-yellow-50"
              data-testid="button-retry"
            >
              Try Again
            </Button>
          </Card>
        )}

        {data && !isLoading && (
          <div className="space-y-8 animate-fade-in-up">
            {/* Profile Header */}
            <Card className="p-8 backdrop-blur-glass border-3 border-yellow-400 relative overflow-hidden bg-white shadow-xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-200/30 rounded-full blur-3xl" />
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 rounded-full blur opacity-75 animate-pulse" />
                  <Avatar className="relative w-32 h-32 border-4 border-yellow-400 bg-gradient-to-br from-yellow-100 to-orange-100">
                    <AvatarImage src={data.avatarUrl} alt={data.name || "Player"} />
                    <AvatarFallback className="bg-yellow-200 text-3xl font-bold">
                      <User className="w-16 h-16 text-yellow-600" />
                    </AvatarFallback>
                  </Avatar>
                </div>
                
                <div className="flex-1 text-center md:text-left space-y-4">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-black text-yellow-600 mb-2 drop-shadow-md">
                      {data.name || "Unknown Player"}
                    </h2>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                      <Badge className="bg-yellow-400 text-gray-900 text-lg px-4 py-1 font-bold border-2 border-yellow-600">
                        <Crown className="w-4 h-4 mr-1" />
                        Level {data.level || "N/A"}
                      </Badge>
                      {data.country && (
                        <Badge variant="outline" className="text-base px-3 py-1 border-2 border-yellow-400 text-gray-800 bg-yellow-50 font-bold">
                          <Globe className="w-4 h-4 mr-1" />
                          {data.country}
                        </Badge>
                      )}
                      {data.rank && (
                        <Badge className="bg-orange-400 text-gray-900 text-base px-3 py-1 font-bold border-2 border-orange-600">
                          <Medal className="w-4 h-4 mr-1" />
                          Rank {data.rank}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-gray-700 font-semibold">
                    {data.uid && (
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-yellow-600" />
                        <span>UID: {data.uid}</span>
                      </div>
                    )}
                    {data.guild && (
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-orange-600" />
                        <span>Guild: {data.guild}</span>
                      </div>
                    )}
                  </div>
                  
                  {data.signature && (
                    <p className="text-gray-600 italic">{`"${data.signature}"`}</p>
                  )}
                </div>
              </div>
            </Card>

            {/* Comprehensive Tabs */}
            <Tabs defaultValue="combat" className="w-full">
              <TabsList className="grid w-full grid-cols-5 bg-yellow-100 border-3 border-yellow-400 p-1 h-auto overflow-x-auto shadow-md">
                <TabsTrigger value="combat" className="text-xs md:text-sm font-bold text-gray-800 data-[state=active]:bg-yellow-400 data-[state=active]:text-gray-900">Combat</TabsTrigger>
                <TabsTrigger value="account" className="text-xs md:text-sm font-bold text-gray-800 data-[state=active]:bg-yellow-400 data-[state=active]:text-gray-900">Account</TabsTrigger>
                <TabsTrigger value="ranking" className="text-xs md:text-sm font-bold text-gray-800 data-[state=active]:bg-yellow-400 data-[state=active]:text-gray-900">Ranking</TabsTrigger>
                <TabsTrigger value="social" className="text-xs md:text-sm font-bold text-gray-800 data-[state=active]:bg-yellow-400 data-[state=active]:text-gray-900">Social</TabsTrigger>
                <TabsTrigger value="details" className="text-xs md:text-sm font-bold text-gray-800 data-[state=active]:bg-yellow-400 data-[state=active]:text-gray-900">All Data</TabsTrigger>
              </TabsList>

              {/* Combat Stats */}
              <TabsContent value="combat" className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard icon={Swords} label="Total Kills" value={data.kills} />
                  <StatCard icon={Target} label="Matches Played" value={data.matches} />
                  <StatCard icon={Trophy} label="Wins" value={data.wins} />
                  <StatCard icon={Flame} label="Win Rate" value={data.matches && data.wins ? `${((parseInt(String(data.wins)) / parseInt(String(data.matches))) * 100).toFixed(2)}%` : "N/A"} />
                </div>
              </TabsContent>

              {/* Account Stats */}
              <TabsContent value="account" className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCard icon={Zap} label="Total Experience" value={data.AccountInfo?.AccountEXP || data.experience} />
                  <StatCard icon={Heart} label="Account Likes" value={data.AccountInfo?.AccountLiked} />
                  <StatCard icon={Gem} label="Badge Count" value={data.AccountInfo?.AccountBadgeCnt} />
                  <StatCard icon={Crown} label="Level" value={data.AccountInfo?.AccountLevel || data.level} />
                  <StatCard icon={Calendar} label="Season ID" value={data.AccountInfo?.AccountSeasonId} />
                  <StatCard icon={Shield} label="Account Type" value={data.AccountInfo?.AccountType === 1 ? "Normal" : "VIP"} />
                  <StatCard icon={Star} label="Badge ID" value={data.AccountInfo?.AccountBadgeId} />
                  <StatCard icon={Award} label="Banner ID" value={data.AccountInfo?.AccountBannerID} />
                  <StatCard icon={Users} label="Head Pic ID" value={data.AccountInfo?.AccountHeadPic} />
                  <StatCard icon={Clock} label="Role" value={data.AccountInfo?.AccountRole === 0 ? "Member" : "Admin"} />
                  <StatCard icon={Cpu} label="Account ID" value={data.AccountInfo?.AccountID} />
                </div>
              </TabsContent>

              {/* Ranking Stats */}
              <TabsContent value="ranking" className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-yellow-600">Battle Royale Ranking</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatCard icon={Medal} label="BR Rank" value={data.AccountInfo?.AccountRank} />
                      <StatCard icon={Star} label="BR Ranking Points" value={data.AccountInfo?.AccountRankingPoints} />
                      <StatCard icon={Trophy} label="BR Max Rank" value={data.AccountInfo?.MaxRank} />
                      <StatCard icon={Flame} label="Show BR Rank" value={data.showBrRank ? "Yes" : "No"} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-orange-600">Clash Squad Ranking</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatCard icon={Medal} label="CS Rank" value={data.AccountInfo?.CsRank} />
                      <StatCard icon={Star} label="CS Ranking Points" value={data.AccountInfo?.CsRankingPoints} />
                      <StatCard icon={Trophy} label="CS Max Rank" value={data.AccountInfo?.CsMaxRank} />
                      <StatCard icon={Flame} label="Show CS Rank" value={data.showCsRank ? "Yes" : "No"} />
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Social & Guild Stats */}
              <TabsContent value="social" className="space-y-6">
                {data.clanBasicInfo && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-yellow-600 mb-4">Guild / Clan Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatCard icon={Users} label="Clan Name" value={data.clanBasicInfo.clanName} />
                      <StatCard icon={Gem} label="Clan ID" value={data.clanBasicInfo.clanId} />
                      <StatCard icon={Crown} label="Clan Level" value={data.clanBasicInfo.clanLevel} />
                      <StatCard icon={Heart} label="Clan Members" value={data.clanBasicInfo.memberNum} />
                      <StatCard icon={Trophy} label="Clan Capacity" value={data.clanBasicInfo.capacity} />
                      <StatCard icon={User} label="Captain ID" value={data.clanBasicInfo.captainId} />
                    </div>
                  </div>
                )}

                {data.captainBasicInfo && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-orange-600 mb-4">Captain Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatCard icon={Crown} label="Captain Nickname" value={data.captainBasicInfo.nickname} />
                      <StatCard icon={Shield} label="Captain Level" value={data.captainBasicInfo.level} />
                      <StatCard icon={Medal} label="Captain BR Rank" value={data.captainBasicInfo.rank} />
                      <StatCard icon={Star} label="Captain CS Rank" value={data.captainBasicInfo.csRank} />
                      <StatCard icon={Trophy} label="Captain Badges" value={data.captainBasicInfo.badgeCnt} />
                      <StatCard icon={Globe} label="Captain Region" value={data.captainBasicInfo.region} />
                      <StatCard icon={Heart} label="Captain Likes" value={data.captainBasicInfo.liked} />
                      <StatCard icon={Zap} label="Elite Pass" value={data.captainBasicInfo.hasElitePass ? "Yes" : "No"} />
                    </div>
                  </div>
                )}

                {data.creditScoreInfo && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-yellow-600 mb-4">Credit Score System</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatCard icon={Star} label="Credit Score" value={data.creditScoreInfo.creditScore} />
                      <StatCard icon={Award} label="Reward State" value={data.creditScoreInfo.rewardState} />
                      <StatCard icon={Calendar} label="Summary Ends At" value={data.creditScoreInfo.periodicSummaryEndTime ? new Date(data.creditScoreInfo.periodicSummaryEndTime * 1000).toLocaleDateString() : "N/A"} />
                    </div>
                  </div>
                )}

                {data.socialInfo?.signature && (
                  <Card className="p-6 backdrop-blur-glass border-3 border-yellow-400 bg-white shadow-md">
                    <h3 className="text-lg font-bold text-yellow-600 mb-2">Player Signature</h3>
                    <p className="text-gray-800 text-lg italic">{data.socialInfo.signature}</p>
                  </Card>
                )}

                {data.petInfo && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-orange-600 mb-4">Pet Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatCard icon={Star} label="Pet ID" value={data.petInfo.id} />
                      <StatCard icon={Crown} label="Pet Level" value={data.petInfo.level} />
                      <StatCard icon={Zap} label="Pet Experience" value={data.petInfo.exp} />
                      <StatCard icon={Heart} label="Selected" value={data.petInfo.isSelected ? "Yes" : "No"} />
                      <StatCard icon={Gem} label="Skin ID" value={data.petInfo.skinId} />
                      <StatCard icon={Award} label="Skill ID" value={data.petInfo.selectedSkillId} />
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* All Raw Data */}
              <TabsContent value="details" className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-yellow-600 mb-4">Complete Account Details</h3>
                  {data.AccountInfo && (
                    <div className="space-y-2">
                      <h4 className="text-lg font-bold text-orange-600">Account Information</h4>
                      <DataGrid items={Object.entries(data.AccountInfo)
                        .filter(([_, v]) => v !== null && v !== undefined)
                        .slice(0, 20)
                        .map(([k, v]) => ({ label: k, value: v }))} />
                    </div>
                  )}
                </div>

                {data.AccountProfileInfo && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-yellow-600 mb-4">Profile Information</h3>
                    <DataGrid items={Object.entries(data.AccountProfileInfo)
                      .filter(([_, v]) => v !== null && v !== undefined)
                      .slice(0, 20)
                      .map(([k, v]) => ({ label: k, value: JSON.stringify(v).substring(0, 50) }))} />
                  </div>
                )}

                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-yellow-600 mb-4">System Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <StatCard icon={Cpu} label="Game Version" value={data.releaseVersion} />
                    <StatCard icon={Calendar} label="Account Created" value={data.createAt ? new Date(parseInt(String(data.createAt)) * 1000).toLocaleDateString() : "N/A"} />
                    <StatCard icon={Clock} label="Last Login" value={data.AccountInfo?.AccountLastLoginAt ? new Date(parseInt(String(data.AccountInfo.AccountLastLoginAt)) * 1000).toLocaleDateString() : "N/A"} />
                  </div>
                </div>

                <Card className="p-6 backdrop-blur-glass border-3 border-yellow-400 bg-white shadow-md">
                  <h3 className="text-lg font-bold text-yellow-600 mb-4">Raw API Response (JSON)</h3>
                  <div className="bg-yellow-50 p-4 rounded text-xs text-gray-700 overflow-auto max-h-96 font-mono border-2 border-yellow-300">
                    <pre>{JSON.stringify(data, null, 2).substring(0, 2000)}...</pre>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}

        <div className="mt-20 text-center space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-yellow-600">Connect With Us</h3>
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
                    <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 rounded-full opacity-0 group-hover:opacity-75 blur transition-opacity duration-300" />
                    <div className="relative w-14 h-14 rounded-full bg-white border-3 border-yellow-400 flex items-center justify-center hover:scale-110 transition-all duration-300 hover-elevate group-hover:border-orange-500 shadow-md">
                      <Icon className={`w-6 h-6 transition-colors ${social.color}`} />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <footer className="py-8 border-t-3 border-yellow-400 bg-yellow-50">
            <p className="text-gray-800 font-bold text-lg">
              Created by <span className="text-yellow-600">VINX</span> & <span className="text-orange-600">MXT</span>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
