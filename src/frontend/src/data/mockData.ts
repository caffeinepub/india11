export type MatchStatus = "Live" | "Upcoming" | "Completed";
export type PlayerRole = "WK" | "BAT" | "AR" | "BOWL";

export interface Match {
  id: string;
  team1: string;
  team2: string;
  team1Short: string;
  team2Short: string;
  venue: string;
  dateTime: string;
  status: MatchStatus;
  team1Score?: string;
  team2Score?: string;
  result?: string;
  contests: Contest[];
}

export interface Contest {
  id: string;
  matchId: string;
  name: string;
  entryFee: number;
  prize: number;
  totalSpots: number;
  filledSpots: number;
  maxTeamsPerUser: number;
}

export interface Player {
  id: string;
  name: string;
  role: PlayerRole;
  realTeam: string;
  credits: number;
  battingAvg: number;
  bowlingEconomy?: number;
  recentForm: number;
  fantasyPoints: number;
  selectedBy: number;
}

export interface Transaction {
  id: string;
  type: "deposit" | "withdrawal" | "winnings" | "entry_fee";
  amount: number;
  status: "Completed" | "Pending" | "Failed";
  description: string;
  date: string;
}

export interface SavedTeam {
  id: string;
  matchId: string;
  name: string;
  players: string[];
  captain: string;
  viceCaptain: string;
  createdAt: string;
  totalCredits: number;
  contestsJoined: number;
}

export const MATCHES: Match[] = [
  {
    id: "m1",
    team1: "India",
    team2: "Pakistan",
    team1Short: "IND",
    team2Short: "PAK",
    venue: "Eden Gardens, Kolkata",
    dateTime: "Today, 7:00 PM",
    status: "Live",
    team1Score: "287/6 (45.2 ov)",
    team2Score: "241/8 (50 ov)",
    contests: [
      {
        id: "c1",
        matchId: "m1",
        name: "Mega Contest",
        entryFee: 49,
        prize: 500000,
        totalSpots: 20000,
        filledSpots: 18450,
        maxTeamsPerUser: 10,
      },
      {
        id: "c2",
        matchId: "m1",
        name: "Head to Head",
        entryFee: 99,
        prize: 180,
        totalSpots: 2,
        filledSpots: 1,
        maxTeamsPerUser: 1,
      },
      {
        id: "c3",
        matchId: "m1",
        name: "Small League",
        entryFee: 10,
        prize: 5000,
        totalSpots: 1000,
        filledSpots: 756,
        maxTeamsPerUser: 5,
      },
    ],
  },
  {
    id: "m2",
    team1: "India",
    team2: "Australia",
    team1Short: "IND",
    team2Short: "AUS",
    venue: "Wankhede Stadium, Mumbai",
    dateTime: "Tomorrow, 2:30 PM",
    status: "Upcoming",
    contests: [
      {
        id: "c4",
        matchId: "m2",
        name: "Grand League",
        entryFee: 500,
        prize: 5000000,
        totalSpots: 25000,
        filledSpots: 12300,
        maxTeamsPerUser: 15,
      },
      {
        id: "c5",
        matchId: "m2",
        name: "Practice Contest",
        entryFee: 0,
        prize: 0,
        totalSpots: 10000,
        filledSpots: 3200,
        maxTeamsPerUser: 3,
      },
      {
        id: "c6",
        matchId: "m2",
        name: "Winner Takes All",
        entryFee: 200,
        prize: 2000,
        totalSpots: 11,
        filledSpots: 8,
        maxTeamsPerUser: 2,
      },
    ],
  },
  {
    id: "m3",
    team1: "India",
    team2: "England",
    team1Short: "IND",
    team2Short: "ENG",
    venue: "Lord's Cricket Ground, London",
    dateTime: "Mar 16, 6:00 PM",
    status: "Upcoming",
    contests: [
      {
        id: "c7",
        matchId: "m3",
        name: "Mega Contest",
        entryFee: 49,
        prize: 300000,
        totalSpots: 15000,
        filledSpots: 4200,
        maxTeamsPerUser: 10,
      },
      {
        id: "c8",
        matchId: "m3",
        name: "Head to Head",
        entryFee: 99,
        prize: 180,
        totalSpots: 2,
        filledSpots: 0,
        maxTeamsPerUser: 1,
      },
    ],
  },
  {
    id: "m4",
    team1: "India",
    team2: "South Africa",
    team1Short: "IND",
    team2Short: "SA",
    venue: "Newlands, Cape Town",
    dateTime: "Mar 18, 4:00 PM",
    status: "Upcoming",
    contests: [
      {
        id: "c9",
        matchId: "m4",
        name: "Mega Contest",
        entryFee: 49,
        prize: 200000,
        totalSpots: 10000,
        filledSpots: 1200,
        maxTeamsPerUser: 10,
      },
      {
        id: "c10",
        matchId: "m4",
        name: "Small League",
        entryFee: 25,
        prize: 10000,
        totalSpots: 500,
        filledSpots: 88,
        maxTeamsPerUser: 5,
      },
    ],
  },
  {
    id: "m5",
    team1: "India",
    team2: "New Zealand",
    team1Short: "IND",
    team2Short: "NZ",
    venue: "JSCA Stadium, Ranchi",
    dateTime: "Mar 12, 1:30 PM",
    status: "Completed",
    team1Score: "342/4 (50 ov)",
    team2Score: "289/9 (50 ov)",
    result: "India won by 53 runs",
    contests: [],
  },
  {
    id: "m6",
    team1: "India",
    team2: "Sri Lanka",
    team1Short: "IND",
    team2Short: "SL",
    venue: "R. Premadasa Stadium, Colombo",
    dateTime: "Mar 10, 10:00 AM",
    status: "Completed",
    team1Score: "305/6 (50 ov)",
    team2Score: "198/10 (42.3 ov)",
    result: "India won by 107 runs",
    contests: [],
  },
];

export const PLAYERS: Player[] = [
  {
    id: "p1",
    name: "Rohit Sharma",
    role: "BAT",
    realTeam: "IND",
    credits: 10,
    battingAvg: 48.6,
    recentForm: 92,
    fantasyPoints: 145,
    selectedBy: 78,
  },
  {
    id: "p2",
    name: "Virat Kohli",
    role: "BAT",
    realTeam: "IND",
    credits: 10,
    battingAvg: 57.3,
    recentForm: 95,
    fantasyPoints: 168,
    selectedBy: 82,
  },
  {
    id: "p3",
    name: "Shubman Gill",
    role: "BAT",
    realTeam: "IND",
    credits: 9,
    battingAvg: 46.2,
    recentForm: 88,
    fantasyPoints: 134,
    selectedBy: 65,
  },
  {
    id: "p4",
    name: "Shreyas Iyer",
    role: "BAT",
    realTeam: "IND",
    credits: 8.5,
    battingAvg: 42.1,
    recentForm: 76,
    fantasyPoints: 112,
    selectedBy: 48,
  },
  {
    id: "p5",
    name: "KL Rahul",
    role: "WK",
    realTeam: "IND",
    credits: 9,
    battingAvg: 44.8,
    recentForm: 82,
    fantasyPoints: 128,
    selectedBy: 71,
  },
  {
    id: "p6",
    name: "Rishabh Pant",
    role: "WK",
    realTeam: "IND",
    credits: 9.5,
    battingAvg: 42.7,
    recentForm: 90,
    fantasyPoints: 142,
    selectedBy: 68,
  },
  {
    id: "p7",
    name: "Hardik Pandya",
    role: "AR",
    realTeam: "IND",
    credits: 9,
    battingAvg: 37.2,
    bowlingEconomy: 5.8,
    recentForm: 85,
    fantasyPoints: 138,
    selectedBy: 73,
  },
  {
    id: "p8",
    name: "Ravindra Jadeja",
    role: "AR",
    realTeam: "IND",
    credits: 9,
    battingAvg: 34.5,
    bowlingEconomy: 4.9,
    recentForm: 88,
    fantasyPoints: 151,
    selectedBy: 69,
  },
  {
    id: "p9",
    name: "Axar Patel",
    role: "AR",
    realTeam: "IND",
    credits: 8,
    battingAvg: 29.8,
    bowlingEconomy: 4.7,
    recentForm: 78,
    fantasyPoints: 110,
    selectedBy: 42,
  },
  {
    id: "p10",
    name: "Jasprit Bumrah",
    role: "BOWL",
    realTeam: "IND",
    credits: 10,
    battingAvg: 8.2,
    bowlingEconomy: 4.2,
    recentForm: 96,
    fantasyPoints: 162,
    selectedBy: 88,
  },
  {
    id: "p11",
    name: "Mohammed Shami",
    role: "BOWL",
    realTeam: "IND",
    credits: 9,
    battingAvg: 7.5,
    bowlingEconomy: 5.1,
    recentForm: 87,
    fantasyPoints: 135,
    selectedBy: 71,
  },
  {
    id: "p12",
    name: "Kuldeep Yadav",
    role: "BOWL",
    realTeam: "IND",
    credits: 8.5,
    battingAvg: 9.1,
    bowlingEconomy: 4.8,
    recentForm: 83,
    fantasyPoints: 122,
    selectedBy: 56,
  },
  {
    id: "p13",
    name: "Yuzvendra Chahal",
    role: "BOWL",
    realTeam: "IND",
    credits: 8,
    battingAvg: 7.8,
    bowlingEconomy: 5.3,
    recentForm: 79,
    fantasyPoints: 115,
    selectedBy: 49,
  },
  // Pakistan players
  {
    id: "p14",
    name: "Babar Azam",
    role: "BAT",
    realTeam: "PAK",
    credits: 10,
    battingAvg: 56.8,
    recentForm: 91,
    fantasyPoints: 158,
    selectedBy: 76,
  },
  {
    id: "p15",
    name: "Mohammad Rizwan",
    role: "WK",
    realTeam: "PAK",
    credits: 9.5,
    battingAvg: 48.3,
    recentForm: 89,
    fantasyPoints: 144,
    selectedBy: 72,
  },
  {
    id: "p16",
    name: "Fakhar Zaman",
    role: "BAT",
    realTeam: "PAK",
    credits: 8.5,
    battingAvg: 41.2,
    recentForm: 74,
    fantasyPoints: 108,
    selectedBy: 44,
  },
  {
    id: "p17",
    name: "Shadab Khan",
    role: "AR",
    realTeam: "PAK",
    credits: 8.5,
    battingAvg: 25.6,
    bowlingEconomy: 5.2,
    recentForm: 82,
    fantasyPoints: 125,
    selectedBy: 58,
  },
  {
    id: "p18",
    name: "Shaheen Afridi",
    role: "BOWL",
    realTeam: "PAK",
    credits: 9.5,
    battingAvg: 6.8,
    bowlingEconomy: 4.5,
    recentForm: 92,
    fantasyPoints: 148,
    selectedBy: 79,
  },
  {
    id: "p19",
    name: "Naseem Shah",
    role: "BOWL",
    realTeam: "PAK",
    credits: 8.5,
    battingAvg: 7.1,
    bowlingEconomy: 4.8,
    recentForm: 85,
    fantasyPoints: 128,
    selectedBy: 62,
  },
  {
    id: "p20",
    name: "Haris Rauf",
    role: "BOWL",
    realTeam: "PAK",
    credits: 8,
    battingAvg: 8.4,
    bowlingEconomy: 5.5,
    recentForm: 77,
    fantasyPoints: 112,
    selectedBy: 48,
  },
  {
    id: "p21",
    name: "Iftikhar Ahmed",
    role: "AR",
    realTeam: "PAK",
    credits: 7.5,
    battingAvg: 32.4,
    bowlingEconomy: 5.8,
    recentForm: 72,
    fantasyPoints: 98,
    selectedBy: 35,
  },
  {
    id: "p22",
    name: "Saud Shakeel",
    role: "BAT",
    realTeam: "PAK",
    credits: 8,
    battingAvg: 38.6,
    recentForm: 78,
    fantasyPoints: 109,
    selectedBy: 38,
  },
  {
    id: "p23",
    name: "Imad Wasim",
    role: "AR",
    realTeam: "PAK",
    credits: 7.5,
    battingAvg: 28.3,
    bowlingEconomy: 5.0,
    recentForm: 70,
    fantasyPoints: 94,
    selectedBy: 28,
  },
  {
    id: "p24",
    name: "Abdullah Shafique",
    role: "BAT",
    realTeam: "PAK",
    credits: 8,
    battingAvg: 40.1,
    recentForm: 80,
    fantasyPoints: 116,
    selectedBy: 45,
  },
  {
    id: "p25",
    name: "Salman Agha",
    role: "AR",
    realTeam: "PAK",
    credits: 7.5,
    battingAvg: 30.5,
    bowlingEconomy: 5.6,
    recentForm: 68,
    fantasyPoints: 90,
    selectedBy: 25,
  },
];

export const TRANSACTIONS: Transaction[] = [
  {
    id: "t1",
    type: "deposit",
    amount: 500,
    status: "Completed",
    description: "Deposited via GPay",
    date: "Mar 14, 2026",
  },
  {
    id: "t2",
    type: "entry_fee",
    amount: -49,
    status: "Completed",
    description: "IND vs PAK - Mega Contest",
    date: "Mar 14, 2026",
  },
  {
    id: "t3",
    type: "winnings",
    amount: 250,
    status: "Completed",
    description: "IND vs NZ - Mega Contest Winnings",
    date: "Mar 12, 2026",
  },
  {
    id: "t4",
    type: "entry_fee",
    amount: -99,
    status: "Completed",
    description: "IND vs SL - Head to Head",
    date: "Mar 10, 2026",
  },
  {
    id: "t5",
    type: "deposit",
    amount: 200,
    status: "Completed",
    description: "Deposited via PhonePe",
    date: "Mar 9, 2026",
  },
];

export const LEADERBOARD = [
  {
    rank: 1,
    name: "CricketKing99",
    team: "Team Power",
    points: 892,
    prize: "₹50,000",
    avatar: "CK",
  },
  {
    rank: 2,
    name: "Fantasy_Virat",
    team: "Dream 11ers",
    points: 875,
    prize: "₹20,000",
    avatar: "FV",
  },
  {
    rank: 3,
    name: "IPL_Master",
    team: "Sky Warriors",
    points: 861,
    prize: "₹10,000",
    avatar: "IM",
  },
  {
    rank: 4,
    name: "SixHitter007",
    team: "Boundary Boys",
    points: 848,
    prize: "₹5,000",
    avatar: "SH",
  },
  {
    rank: 5,
    name: "BowlerKing",
    team: "Wicket Takers",
    points: 832,
    prize: "₹2,000",
    avatar: "BK",
  },
  {
    rank: 6,
    name: "You",
    team: "My Team 1",
    points: 815,
    prize: "₹1,000",
    avatar: "YO",
    isUser: true,
  },
  {
    rank: 7,
    name: "RunMachine",
    team: "Century Club",
    points: 798,
    prize: "₹500",
    avatar: "RM",
  },
  {
    rank: 8,
    name: "SpinWizard",
    team: "Spin Kings",
    points: 784,
    prize: "₹200",
    avatar: "SW",
  },
  {
    rank: 9,
    name: "FastBowler42",
    team: "Pace Attack",
    points: 771,
    prize: "₹100",
    avatar: "FB",
  },
  {
    rank: 10,
    name: "AllRounder1",
    team: "Balance XI",
    points: 756,
    prize: "₹100",
    avatar: "AR",
  },
];

export const SAVED_TEAMS: SavedTeam[] = [
  {
    id: "st1",
    matchId: "m1",
    name: "Dream Team Alpha",
    players: [
      "p1",
      "p2",
      "p5",
      "p7",
      "p8",
      "p10",
      "p11",
      "p14",
      "p15",
      "p17",
      "p18",
    ],
    captain: "p2",
    viceCaptain: "p14",
    createdAt: "Mar 14, 2026",
    totalCredits: 98.5,
    contestsJoined: 2,
  },
  {
    id: "st2",
    matchId: "m1",
    name: "Power Hitters XI",
    players: [
      "p1",
      "p3",
      "p6",
      "p7",
      "p9",
      "p10",
      "p12",
      "p14",
      "p15",
      "p18",
      "p19",
    ],
    captain: "p1",
    viceCaptain: "p10",
    createdAt: "Mar 14, 2026",
    totalCredits: 97,
    contestsJoined: 1,
  },
];
