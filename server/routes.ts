import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/player/:uid", async (req, res) => {
    const { uid } = req.params;

    if (!uid || uid.trim() === "") {
      return res.status(400).json({
        error: "UID is required"
      });
    }

    try {
      const response = await fetch(`https://info.shadowgamerz.store/info?uid=${encodeURIComponent(uid)}`);
      
      if (!response.ok) {
        return res.status(response.status).json({
          error: `API request failed with status: ${response.status}`
        });
      }

      const data = await response.json();

      if (data.Error && Array.isArray(data.Error) && data.Error.length > 0) {
        return res.status(400).json({
          error: data.Error[0].message || "Failed to fetch player data"
        });
      }

      const playerData = {
        uid: uid,
        name: data.name || data.nickname || data.playerName || data.BasicInfo?.nickname,
        level: data.level || data.BasicInfo?.level || data.accountLevel,
        country: data.country || data.region || data.BasicInfo?.region,
        region: data.region || data.BasicInfo?.region,
        accountCreated: data.accountCreated || data.createTime || data.BasicInfo?.createTime,
        lastLogin: data.lastLogin || data.lastLoginTime || data.BasicInfo?.lastLoginTime,
        kills: data.kills || data.totalKills || data.Stats?.kills || data.lifeTimeStats?.kills,
        matches: data.matches || data.totalMatches || data.Stats?.matches || data.lifeTimeStats?.matches,
        wins: data.wins || data.totalWins || data.Stats?.wins || data.lifeTimeStats?.wins,
        avatarUrl: data.avatar || data.avatarUrl || data.profilePic || data.BasicInfo?.avatar,
        rank: data.rank || data.rankingInfo?.rank || data.BadgeInfo?.title,
        tier: data.tier || data.rankingInfo?.tier || data.BadgeInfo?.level,
        experience: data.experience || data.exp || data.totalExp,
        guild: data.guild || data.guildName || data.clan,
        signature: data.signature || data.bio || data.description,
        ...data
      };

      res.json(playerData);
    } catch (error) {
      console.error("Error fetching player data:", error);
      res.status(500).json({
        error: error instanceof Error ? error.message : "Failed to fetch player data. Please try again."
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
