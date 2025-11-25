import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Target, Zap, Trophy, Crosshair, User, Globe, Calendar, Swords, Medal, Crown, Heart, Star, Shield, Flame, Award, Clock, Gem, Users } from "lucide-react";
import { SiYoutube, SiInstagram, SiWhatsapp, SiTelegram, SiX } from "react-icons/si";
import type { Player } from "@shared/schema";
import ffMaxLogo from "@assets/FREE_FIRE_MAX_LOGO.PNG_1764070538271.png";

interface ExtendedPlayer extends Player {
  AccountInfo?: any;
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

  const AnimatedStat = ({ icon: Icon, label, value, delay = 0 }: any) => {
    if (value === undefined || value === null || value === "") return null;
    const animStyle = { animationDelay: `${delay}ms`, animation: `slideInUp 0.6s ease-out ${delay}ms both` };
    return (
      <div className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 hover:border-yellow-400/50 transition-all duration-500 hover:from-yellow-500/10 hover:to-orange-500/10" style={animStyle}>
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-yellow-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="relative z-10 space-y-3">
          <div className="flex items-start justify-between">
            <p className="text-xs font-bold text-gray-300 group-hover:text-yellow-400 transition-colors duration-300 uppercase tracking-wider">{label}</p>
            <Icon className="w-5 h-5 text-yellow-500/50 group-hover:text-yellow-400 transition-all duration-300 group-hover:scale-125" />
          </div>
          <p className="text-4xl font-black bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent">{String(value).substring(0, 20)}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      <style>{`@keyframes slideInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`}</style>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-white/10 py-6">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <img src={ffMaxLogo} alt="FF Max" className="h-8" />
          <h1 className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">PLAYER ANALYTICS</h1>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
        <div className="container mx-auto max-w-2xl text-center space-y-8 relative z-10">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent">TRACK STATS</span>
            </h2>
            <p className="text-xl text-gray-300">Comprehensive player analytics and performance metrics</p>
          </div>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Input type="text" placeholder="Enter UID..." value={uid} onChange={(e) => setUid(e.target.value)} className="h-14 bg-white/5 border border-white/20 text-white placeholder:text-gray-500 focus:border-yellow-400/50 rounded-lg" data-testid="input-uid" />
              <Search className="absolute right-4 top-4 w-6 h-6 text-yellow-400/50" />
            </div>
            <Button type="submit" className="h-14 px-8 bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-300 hover:to-orange-300 text-black font-bold rounded-lg" data-testid="button-search">Search</Button>
          </form>
        </div>
      </section>

      {/* Loading */}
      {isLoading && (
        <div className="flex items-center justify-center py-24">
          <div className="space-y-4 text-center">
            <div className="relative w-20 h-20 mx-auto">
              <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-spin" />
              <div className="absolute inset-0 rounded-full border-2 border-yellow-400 border-t-transparent animate-spin" style={{ animationDirection: "reverse" }} />
            </div>
            <p className="text-gray-300">Loading player data...</p>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center justify-center py-24">
          <div className="text-center space-y-4 p-8 rounded-2xl bg-red-500/10 border border-red-500/20">
            <p className="text-2xl font-bold text-red-400">Error</p>
            <p className="text-gray-300">{error instanceof Error ? error.message : "Failed to fetch"}</p>
            <Button onClick={() => refetch()} className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold">Retry</Button>
          </div>
        </div>
      )}

      {/* Results */}
      {data && !isLoading && (
        <section className="py-16 px-4">
          <div className="container mx-auto space-y-12">
            {/* Profile */}
            <div className="relative rounded-2xl p-8 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <Avatar className="w-40 h-40 border-2 border-yellow-400/50 bg-gradient-to-br from-yellow-500/20 to-orange-500/20">
                  <AvatarImage src={data.avatarUrl} alt={data.name} />
                  <AvatarFallback><User className="w-20 h-20 text-yellow-400" /></AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-4">
                  <h2 className="text-5xl font-black text-white">{data.name}</h2>
                  <div className="flex flex-wrap gap-3">
                    <Badge className="bg-yellow-400/20 border border-yellow-400/50 text-yellow-300"><Crown className="w-4 h-4 mr-1" />Lv{data.level}</Badge>
                    {data.country && <Badge className="bg-orange-400/20 border border-orange-400/50 text-orange-300"><Globe className="w-4 h-4 mr-1" />{data.country}</Badge>}
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    {data.uid && <div className="p-3 rounded-lg bg-white/5 border border-white/10"><p className="text-xs text-gray-400">UID</p><p className="font-bold">{data.uid}</p></div>}
                    {data.guild && <div className="p-3 rounded-lg bg-white/5 border border-white/10"><p className="text-xs text-gray-400">GUILD</p><p className="font-bold truncate">{data.guild}</p></div>}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid grid-cols-5 bg-white/5 border border-white/20 rounded-lg p-1">
                <TabsTrigger value="overview" className="text-xs">Overview</TabsTrigger>
                <TabsTrigger value="combat" className="text-xs">Combat</TabsTrigger>
                <TabsTrigger value="account" className="text-xs">Account</TabsTrigger>
                <TabsTrigger value="ranking" className="text-xs">Ranking</TabsTrigger>
                <TabsTrigger value="extras" className="text-xs">Extras</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
                <AnimatedStat icon={Swords} label="Kills" value={data.kills} delay={0} />
                <AnimatedStat icon={Trophy} label="Wins" value={data.wins} delay={100} />
                <AnimatedStat icon={Target} label="Matches" value={data.matches} delay={200} />
              </TabsContent>

              <TabsContent value="combat" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                <AnimatedStat icon={Swords} label="Kills" value={data.kills} />
                <AnimatedStat icon={Target} label="Matches" value={data.matches} />
                <AnimatedStat icon={Trophy} label="Wins" value={data.wins} />
                <AnimatedStat icon={Flame} label="Win %" value={data.matches && data.wins ? ((parseInt(String(data.wins)) / parseInt(String(data.matches))) * 100).toFixed(1) : "N/A"} />
              </TabsContent>

              <TabsContent value="account" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                <AnimatedStat icon={Zap} label="Experience" value={data.AccountInfo?.AccountEXP || data.experience} />
                <AnimatedStat icon={Crown} label="Level" value={data.AccountInfo?.AccountLevel || data.level} />
                <AnimatedStat icon={Heart} label="Likes" value={data.AccountInfo?.AccountLiked} />
                <AnimatedStat icon={Gem} label="Badges" value={data.AccountInfo?.AccountBadgeCnt} />
              </TabsContent>

              <TabsContent value="ranking" className="space-y-6 mt-6">
                <div>
                  <h3 className="text-lg font-bold mb-4 text-yellow-400">Battle Royale</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <AnimatedStat icon={Medal} label="BR Rank" value={data.AccountInfo?.AccountRank || "N/A"} />
                    <AnimatedStat icon={Star} label="BR Points" value={data.AccountInfo?.AccountRankingPoints || "N/A"} />
                    <AnimatedStat icon={Trophy} label="Max BR Rank" value={data.AccountInfo?.MaxRank || "N/A"} />
                    <AnimatedStat icon={Shield} label="Show BR" value={data.showBrRank ? "Yes" : "No"} />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-4 text-orange-400">Clash Squad</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <AnimatedStat icon={Medal} label="CS Rank" value={data.AccountInfo?.CsRank || "N/A"} />
                    <AnimatedStat icon={Star} label="CS Points" value={data.AccountInfo?.CsRankingPoints || "N/A"} />
                    <AnimatedStat icon={Trophy} label="Max CS Rank" value={data.AccountInfo?.CsMaxRank || "N/A"} />
                    <AnimatedStat icon={Shield} label="Show CS" value={data.showCsRank ? "Yes" : "No"} />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="extras" className="space-y-6 mt-6">
                {data.captainBasicInfo ? (
                  <div>
                    <h3 className="text-lg font-bold mb-4 text-orange-400">Captain Stats</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <AnimatedStat icon={Crown} label="Captain Level" value={data.captainBasicInfo.level} />
                      <AnimatedStat icon={Medal} label="Captain Rank" value={data.captainBasicInfo.rank} />
                      <AnimatedStat icon={Star} label="CS Rank" value={data.captainBasicInfo.csRank} />
                      <AnimatedStat icon={Heart} label="Likes" value={data.captainBasicInfo.liked} />
                    </div>
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/20">
                    <p className="text-gray-400">No captain information available</p>
                  </div>
                )}

                {data.clanBasicInfo ? (
                  <div>
                    <h3 className="text-lg font-bold mb-4 text-yellow-400">Clan Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <AnimatedStat icon={Users} label="Clan Name" value={data.clanBasicInfo.clanName} />
                      <AnimatedStat icon={Gem} label="Clan Level" value={data.clanBasicInfo.clanLevel} />
                      <AnimatedStat icon={Heart} label="Members" value={data.clanBasicInfo.memberNum} />
                      <AnimatedStat icon={Trophy} label="Capacity" value={data.clanBasicInfo.capacity} />
                    </div>
                  </div>
                ) : null}

                {data.creditScoreInfo ? (
                  <div className="p-8 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-400/30">
                    <p className="text-sm text-gray-400 mb-2">CREDIT SCORE</p>
                    <p className="text-5xl font-black bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">{data.creditScoreInfo.creditScore}/100</p>
                  </div>
                ) : null}

                {data.petInfo ? (
                  <div>
                    <h3 className="text-lg font-bold mb-4 text-orange-400">Pet Information</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <AnimatedStat icon={Star} label="Pet Level" value={data.petInfo.level} />
                      <AnimatedStat icon={Zap} label="Pet EXP" value={data.petInfo.exp} />
                      <AnimatedStat icon={Heart} label="Selected" value={data.petInfo.isSelected ? "Yes" : "No"} />
                    </div>
                  </div>
                ) : null}
              </TabsContent>
            </Tabs>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-4 mt-20">
        <div className="container mx-auto text-center space-y-6">
          <div className="flex justify-center gap-4">
            {[
              { icon: SiYoutube, label: "YouTube" },
              { icon: SiInstagram, label: "Instagram" },
              { icon: SiWhatsapp, label: "WhatsApp" },
              { icon: SiTelegram, label: "Telegram" },
              { icon: SiX, label: "X" }
            ].map(({ icon: I, label }) => (
              <a key={label} href="#" className="w-10 h-10 rounded-full bg-white/10 border border-white/20 hover:border-yellow-400/50 flex items-center justify-center hover:bg-white/20 transition-all duration-300" data-testid={`link-${label.toLowerCase()}`}>
                <I className="w-5 h-5 text-gray-300 hover:text-yellow-400" />
              </a>
            ))}
          </div>
          <p className="text-gray-400">Created by <span className="text-yellow-400 font-bold">VINX</span> & <span className="text-orange-400 font-bold">MXT</span></p>
        </div>
      </footer>
    </div>
  );
}
