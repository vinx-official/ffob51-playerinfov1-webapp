import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Target, Zap, Trophy, Crosshair, User, Globe, Calendar, Swords, Medal, Crown, Heart, Star, Shield, Flame, Award, Clock, Gem, Users, Cpu } from "lucide-react";
import { SiYoutube, SiInstagram, SiWhatsapp, SiTelegram, SiX } from "react-icons/si";
import type { Player } from "@shared/schema";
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

  const StatBox = ({ icon: Icon, label, value, size = "sm" }: any) => {
    if (value === undefined || value === null || value === "") return null;
    
    const isLarge = size === "lg";
    return (
      <div className={`rounded-lg p-4 bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-300 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${isLarge ? "col-span-2 p-6" : ""}`}>
        <div className="flex items-start justify-between gap-3 mb-2">
          <span className={`text-gray-600 font-bold ${isLarge ? "text-lg" : "text-sm"}`}>{label}</span>
          <Icon className="w-5 h-5 text-yellow-600 flex-shrink-0" />
        </div>
        <p className={`font-black text-yellow-600 ${isLarge ? "text-4xl" : "text-2xl"} drop-shadow-sm`}>
          {String(value).substring(0, 40)}
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Logo */}
      <header className="sticky top-0 z-50 bg-white border-b-2 border-yellow-300 shadow-md backdrop-blur-sm bg-white/90">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <img src={ffMaxLogo} alt="Free Fire Max" className="h-12 drop-shadow-md" />
          <h1 className="text-2xl font-black text-yellow-600">Player Stats</h1>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-yellow-50 via-white to-orange-50 py-16 md:py-24">
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-100/30 rounded-full blur-3xl -z-10" />
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8 max-w-2xl mx-auto">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-black text-yellow-600 drop-shadow-lg">
                TRACK STATS
              </h2>
              <p className="text-xl text-gray-700 font-semibold">
                Get comprehensive analytics for any Free Fire player
              </p>
            </div>

            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Input
                  type="text"
                  placeholder="Enter Player UID..."
                  value={uid}
                  onChange={(e) => setUid(e.target.value)}
                  className="h-14 text-lg border-2 border-yellow-400 bg-white text-gray-800 placeholder:text-gray-500 focus:border-yellow-600 transition-all rounded-lg shadow-md"
                  data-testid="input-uid"
                />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-yellow-600" />
              </div>
              <Button
                type="submit"
                size="lg"
                className="h-14 px-8 bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-gray-900 font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border-0"
                data-testid="button-search"
              >
                Search
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Loading State */}
      {isLoading && (
        <section className="py-24">
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 rounded-full border-4 border-yellow-200 animate-pulse" />
              <div className="absolute inset-0 rounded-full border-4 border-yellow-500 border-t-transparent animate-spin" />
            </div>
            <p className="text-xl font-bold text-yellow-600">Loading player data...</p>
          </div>
        </section>
      )}

      {/* Error State */}
      {error && (
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Card className="max-w-md mx-auto p-8 text-center border-3 border-red-400 bg-red-50 shadow-lg">
              <Crosshair className="w-12 h-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-red-600 mb-3">Error</h3>
              <p className="text-gray-700 mb-6">
                {error instanceof Error ? error.message : "Failed to fetch player data. Please check the UID."}
              </p>
              <Button
                onClick={() => refetch()}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-lg"
              >
                Try Again
              </Button>
            </Card>
          </div>
        </section>
      )}

      {/* Player Data Section */}
      {data && !isLoading && (
        <section className="py-12">
          <div className="container mx-auto px-4 space-y-12">
            {/* Profile Card */}
            <Card className="border-3 border-yellow-300 shadow-xl bg-gradient-to-br from-white to-yellow-50 p-8 rounded-xl">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div className="absolute -inset-3 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl blur-lg opacity-50" />
                    <Avatar className="relative w-40 h-40 border-4 border-yellow-400 bg-gradient-to-br from-yellow-100 to-orange-100 shadow-xl">
                      <AvatarImage src={data.avatarUrl} alt={data.name} />
                      <AvatarFallback className="bg-yellow-200">
                        <User className="w-20 h-20 text-yellow-600" />
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </div>

                <div className="flex-1 space-y-6">
                  <div>
                    <h2 className="text-5xl font-black text-yellow-600 mb-4">{data.name}</h2>
                    <div className="flex flex-wrap gap-3">
                      <Badge className="bg-yellow-400 text-gray-900 text-base px-4 py-2 font-bold rounded-full border-2 border-yellow-600">
                        <Crown className="w-4 h-4 mr-2" />
                        Level {data.level}
                      </Badge>
                      {data.country && (
                        <Badge className="bg-orange-400 text-gray-900 text-base px-4 py-2 font-bold rounded-full border-2 border-orange-600">
                          <Globe className="w-4 h-4 mr-2" />
                          {data.country}
                        </Badge>
                      )}
                      {data.rank && (
                        <Badge className="bg-yellow-300 text-gray-900 text-base px-4 py-2 font-bold rounded-full border-2 border-yellow-600">
                          Rank #{data.rank}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {data.uid && (
                      <div className="p-4 bg-yellow-100 rounded-lg border-2 border-yellow-300">
                        <p className="text-sm text-gray-600 font-bold mb-1">UID</p>
                        <p className="font-bold text-gray-800">{data.uid}</p>
                      </div>
                    )}
                    {data.guild && (
                      <div className="p-4 bg-orange-100 rounded-lg border-2 border-orange-300">
                        <p className="text-sm text-gray-600 font-bold mb-1">Guild</p>
                        <p className="font-bold text-gray-800 truncate">{data.guild}</p>
                      </div>
                    )}
                  </div>

                  {data.signature && (
                    <div className="p-4 bg-yellow-50 rounded-lg border-2 border-yellow-300 italic text-gray-700">
                      "{data.signature}"
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Stats Grid */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-5 bg-yellow-100 border-2 border-yellow-400 p-2 rounded-lg shadow-md h-auto">
                <TabsTrigger value="overview" className="font-bold text-gray-800 data-[state=active]:bg-yellow-400 rounded-md">Overview</TabsTrigger>
                <TabsTrigger value="combat" className="font-bold text-gray-800 data-[state=active]:bg-yellow-400 rounded-md">Combat</TabsTrigger>
                <TabsTrigger value="account" className="font-bold text-gray-800 data-[state=active]:bg-yellow-400 rounded-md">Account</TabsTrigger>
                <TabsTrigger value="ranking" className="font-bold text-gray-800 data-[state=active]:bg-yellow-400 rounded-md">Ranking</TabsTrigger>
                <TabsTrigger value="extras" className="font-bold text-gray-800 data-[state=active]:bg-yellow-400 rounded-md">Extras</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="mt-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <StatBox icon={Swords} label="Kills" value={data.kills} size="lg" />
                  <StatBox icon={Trophy} label="Wins" value={data.wins} size="lg" />
                  <StatBox icon={Target} label="Matches" value={data.matches} size="lg" />
                </div>
                {data.matches && data.wins && (
                  <div className="p-6 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg border-2 border-yellow-300">
                    <p className="text-gray-600 font-bold mb-2">Win Rate</p>
                    <p className="text-5xl font-black text-yellow-600">
                      {((parseInt(String(data.wins)) / parseInt(String(data.matches))) * 100).toFixed(1)}%
                    </p>
                  </div>
                )}
              </TabsContent>

              {/* Combat Tab */}
              <TabsContent value="combat" className="mt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatBox icon={Swords} label="Total Kills" value={data.kills} />
                  <StatBox icon={Target} label="Matches" value={data.matches} />
                  <StatBox icon={Trophy} label="Wins" value={data.wins} />
                  <StatBox icon={Flame} label="Win Rate %" value={data.matches && data.wins ? ((parseInt(String(data.wins)) / parseInt(String(data.matches))) * 100).toFixed(1) : "N/A"} />
                </div>
              </TabsContent>

              {/* Account Tab */}
              <TabsContent value="account" className="mt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatBox icon={Zap} label="Experience" value={data.AccountInfo?.AccountEXP || data.experience} />
                  <StatBox icon={Crown} label="Level" value={data.AccountInfo?.AccountLevel || data.level} />
                  <StatBox icon={Heart} label="Likes" value={data.AccountInfo?.AccountLiked} />
                  <StatBox icon={Gem} label="Badges" value={data.AccountInfo?.AccountBadgeCnt} />
                  <StatBox icon={Calendar} label="Season ID" value={data.AccountInfo?.AccountSeasonId} />
                  <StatBox icon={Shield} label="Account Type" value={data.AccountInfo?.AccountType === 1 ? "Normal" : "VIP"} />
                  <StatBox icon={Star} label="Badge ID" value={data.AccountInfo?.AccountBadgeId} />
                  <StatBox icon={Award} label="Banner ID" value={data.AccountInfo?.AccountBannerID} />
                </div>
              </TabsContent>

              {/* Ranking Tab */}
              <TabsContent value="ranking" className="mt-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-yellow-600 mb-4">Battle Royale</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatBox icon={Medal} label="BR Rank" value={data.AccountInfo?.AccountRank} />
                    <StatBox icon={Star} label="BR Points" value={data.AccountInfo?.AccountRankingPoints} />
                    <StatBox icon={Trophy} label="Max BR Rank" value={data.AccountInfo?.MaxRank} />
                    <StatBox icon={Flame} label="Show Rank" value={data.showBrRank ? "Yes" : "No"} />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-orange-600 mb-4">Clash Squad</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatBox icon={Medal} label="CS Rank" value={data.AccountInfo?.CsRank} />
                    <StatBox icon={Star} label="CS Points" value={data.AccountInfo?.CsRankingPoints} />
                    <StatBox icon={Trophy} label="Max CS Rank" value={data.AccountInfo?.CsMaxRank} />
                    <StatBox icon={Flame} label="Show Rank" value={data.showCsRank ? "Yes" : "No"} />
                  </div>
                </div>
              </TabsContent>

              {/* Extras Tab */}
              <TabsContent value="extras" className="mt-8 space-y-6">
                {data.clanBasicInfo && (
                  <div>
                    <h3 className="text-2xl font-bold text-yellow-600 mb-4">Guild Info</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatBox icon={Users} label="Guild Name" value={data.clanBasicInfo.clanName} />
                      <StatBox icon={Gem} label="Guild Level" value={data.clanBasicInfo.clanLevel} />
                      <StatBox icon={Heart} label="Members" value={data.clanBasicInfo.memberNum} />
                      <StatBox icon={Trophy} label="Capacity" value={data.clanBasicInfo.capacity} />
                    </div>
                  </div>
                )}

                {data.captainBasicInfo && (
                  <div>
                    <h3 className="text-2xl font-bold text-orange-600 mb-4">Captain Stats</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatBox icon={Crown} label="Captain Level" value={data.captainBasicInfo.level} />
                      <StatBox icon={Medal} label="Captain Rank" value={data.captainBasicInfo.rank} />
                      <StatBox icon={Zap} label="Elite Pass" value={data.captainBasicInfo.hasElitePass ? "Yes" : "No"} />
                      <StatBox icon={Heart} label="Likes" value={data.captainBasicInfo.liked} />
                    </div>
                  </div>
                )}

                {data.creditScoreInfo && (
                  <div>
                    <h3 className="text-2xl font-bold text-yellow-600 mb-4">Credit Score</h3>
                    <div className="p-6 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg border-2 border-yellow-300">
                      <p className="text-gray-600 font-bold mb-2">Score</p>
                      <p className="text-6xl font-black text-yellow-600">{data.creditScoreInfo.creditScore}/100</p>
                      <p className="text-sm text-gray-700 mt-2">Status: {data.creditScoreInfo.rewardState}</p>
                    </div>
                  </div>
                )}

                {data.petInfo && (
                  <div>
                    <h3 className="text-2xl font-bold text-orange-600 mb-4">Pet Info</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <StatBox icon={Star} label="Pet Level" value={data.petInfo.level} />
                      <StatBox icon={Zap} label="Pet EXP" value={data.petInfo.exp} />
                      <StatBox icon={Heart} label="Selected" value={data.petInfo.isSelected ? "Yes" : "No"} />
                      <StatBox icon={Gem} label="Skin ID" value={data.petInfo.skinId} />
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>

            {/* System Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 bg-yellow-50 rounded-lg border-2 border-yellow-300">
              <div>
                <p className="text-sm text-gray-600 font-bold mb-2">Game Version</p>
                <p className="text-lg font-bold text-gray-800">{data.releaseVersion || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-bold mb-2">Account Created</p>
                <p className="text-lg font-bold text-gray-800">
                  {data.createAt ? new Date(parseInt(String(data.createAt)) * 1000).toLocaleDateString() : "N/A"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-bold mb-2">Last Active</p>
                <p className="text-lg font-bold text-gray-800">
                  {data.AccountInfo?.AccountLastLoginAt ? new Date(parseInt(String(data.AccountInfo.AccountLastLoginAt)) * 1000).toLocaleDateString() : "N/A"}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t-3 border-yellow-300 bg-gradient-to-r from-yellow-50 to-orange-50 py-12 mt-16">
        <div className="container mx-auto px-4 space-y-6">
          <div className="text-center">
            <p className="text-lg font-bold text-gray-800 mb-4">Connect With Us</p>
            <div className="flex justify-center gap-4">
              {[
                { icon: SiYoutube, href: "https://youtube.com", label: "YouTube" },
                { icon: SiInstagram, href: "https://instagram.com", label: "Instagram" },
                { icon: SiWhatsapp, href: "https://whatsapp.com", label: "WhatsApp" },
                { icon: SiTelegram, href: "https://telegram.org", label: "Telegram" },
                { icon: SiX, href: "https://x.com", label: "X" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                  data-testid={`link-${label.toLowerCase()}`}
                >
                  <div className="w-12 h-12 rounded-full bg-white border-2 border-yellow-400 flex items-center justify-center group-hover:border-orange-500 group-hover:scale-110 transition-all duration-300 shadow-md">
                    <Icon className="w-6 h-6 text-yellow-600 group-hover:text-orange-600" />
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="text-center border-t-2 border-yellow-300 pt-6">
            <p className="text-gray-800 font-bold">
              Created by <span className="text-yellow-600">VINX</span> & <span className="text-orange-600">MXT</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
