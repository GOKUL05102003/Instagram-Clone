import igLogo from "../assets/Instagram_icon.png.webp";
import leh1 from "../assets/LEH1.JPG";
import leh2 from "../assets/LEH2.JPG";
import leh3 from "../assets/LEH3.jpg";
import profile1 from "../assets/profile1.webp";
import profile2 from "../assets/profile2.png";
import profile3 from "../assets/profile3.jpg";
import s1 from "../assets/s1.jpg";
import s2 from "../assets/s2.jpg";
import s3 from "../assets/s3.jpg";

export const SAMPLE_UPLOAD_PHOTOS = [leh1, leh2, leh3, s1, s2, s3];

export const INITIAL_FOLLOWED_IDS = ["user_2", "user_6", "user_7", "user_8"];

export const INITIAL_PROFILE = {
  id: "user_0",
  username: "wheelzie_",
  fullName: "Gokul",
  avatar: profile1,
  bio: "Full-stack developer & coffee enthusiast ☕",
  followersCount: 482,
  followingCount: 315,
  postsCount: 12,
};

export const INITIAL_STORIES = [
  {
    id: "1",
    userId: "user_2",
    username: "_black_heart_._",
    userAvatar: profile2,
    media: s2,
    isStory: true,
  },
  {
    id: "6",
    userId: "user_6",
    username: "mountain_trails",
    userAvatar: leh1,
    media: s3,
    isStory: true,
  },
  {
    id: "7",
    userId: "user_7",
    username: "leh_riders",
    userAvatar: leh2,
    media: s1,
    isStory: true,
  },
  {
    id: "8",
    userId: "user_8",
    username: "sunset_chaser",
    userAvatar: leh3,
    media: s2,
    isStory: true,
  },
  {
    id: "3",
    userId: "user_3",
    username: "_wheelzie",
    userAvatar: profile3,
    media: s3,
    isStory: true,
  },
  {
    id: "4",
    userId: "user_4",
    username: "goku",
    userAvatar: leh2,
    media: s1,
    isStory: true,
    isVerified: true,
  },
  {
    id: "5",
    userId: "user_5",
    username: "ladakh.diaries",
    userAvatar: leh3,
    media: s2,
    isStory: true,
  },
  {
    id: "9",
    userId: "user_ig",
    username: "instagram",
    userAvatar: igLogo,
    media: leh2,
    isStory: true,
    isVerified: true,
  },
];

export const INITIAL_POSTS = [
  {
    id: "post_101",
    user: {
      id: "user_1",
      username: "wheelzie_",
      avatar: profile1,
      isVerified: false,
      subtitle: "Leh, Ladakh",
    },
    mediaUrl: leh1,
    caption: "First one to reach ladakh from entire bloodline ☕🏔️ #ladakh #roadtrip",
    likesCount: 1243,
    timestamp: "2026-11-29T10:30:00Z",
    comments: [
      {
        id: "comment_1",
        username: "urban_lens",
        userAvatar: igLogo,
        text: "Stunning composition!",
        timestamp: "2026-11-29T11:00:00Z",
        likesCount: 4,
      },
      {
        id: "comment_2",
        username: "alex_dev",
        userAvatar: profile3,
        text: "Need to visit here soon 🔥",
        timestamp: "2026-11-29T11:15:00Z",
        likesCount: 1,
      },
    ],
  },
  {
    id: "post_102",
    user: {
      id: "user_2",
      username: "_black_heart_._",
      avatar: profile2,
      isVerified: false,
      subtitle: "Original audio",
    },
    mediaUrl: leh2,
    caption: "Found myself in the mountains 🏔️❄️ #mountains #leh #travel",
    likesCount: 856,
    timestamp: "2026-11-28T08:15:00Z",
    comments: [
      {
        id: "comment_3",
        username: "foodie_vibes",
        userAvatar: igLogo,
        text: "The colors are unreal!",
        timestamp: "2026-11-28T08:45:00Z",
        likesCount: 2,
      },
    ],
  },
  {
    id: "post_103",
    user: {
      id: "user_3",
      username: "wheelzie_",
      avatar: profile1,
      isVerified: false,
      subtitle: "Khardung La Pass",
    },
    mediaUrl: leh3,
    caption: "Ladakh bucket list completed ✅😮‍💨 #ladakh #leh #k2k #villupuram #roadtrip❤️",
    likesCount: 432,
    timestamp: "2026-11-26T18:00:00Z",
    comments: [],
  },
  {
    id: "post_104",
    user: {
      id: "user_4",
      username: "goku",
      avatar: leh2,
      isVerified: true,
      subtitle: "Original audio",
    },
    mediaUrl: s1,
    caption: "Golden hour above the valley ✨ #goku #wanderlust #cinematic",
    likesCount: 2914,
    timestamp: "2026-11-25T14:20:00Z",
    comments: [
      {
        id: "comment_4",
        username: "_black_heart_._",
        userAvatar: profile2,
        text: "Cleanest shot on the feed 🙌",
        timestamp: "2026-11-25T15:00:00Z",
        likesCount: 7,
      },
    ],
  },
];

export const INITIAL_SUGGESTIONS = [
  {
    id: "user_ig",
    username: "instagram",
    displayName: "Instagram",
    avatar: igLogo,
    isVerified: true,
    subtitle: "Official account",
  },
  {
    id: "user_2",
    username: "_black_heart_._",
    displayName: "_black_heart_._",
    avatar: profile2,
    isVerified: false,
    subtitle: "Followed by wheelzie_",
  },
  {
    id: "user_3",
    username: "_wheelzie",
    displayName: "_wheelzie",
    avatar: profile3,
    isVerified: false,
    subtitle: "Followed by wheelzie_",
  },
  {
    id: "user_4",
    username: "goku",
    displayName: "goku",
    avatar: leh2,
    isVerified: true,
    subtitle: "Followed by _black_heart_._",
  },
  {
    id: "user_5",
    username: "ladakh.diaries",
    displayName: "Ladakh Diaries",
    avatar: leh3,
    isVerified: false,
    subtitle: "New to Instagram",
  },
];

export const INITIAL_MESSAGES = [
  {
    id: "dm_1",
    username: "_black_heart_._",
    avatar: profile2,
    lastMessage: "Bro send those Ladakh pics 🔥",
    time: "12m",
    unread: true,
    messages: [
      { id: "m1", fromMe: false, text: "Reached Leh safely?" },
      { id: "m2", fromMe: true, text: "Yes bro! Just had hot coffee by the bridge." },
      { id: "m3", fromMe: false, text: "Bro send those Ladakh pics 🔥" },
    ],
  },
  {
    id: "dm_2",
    username: "_wheelzie",
    avatar: profile3,
    lastMessage: "Next trip when?",
    time: "2h",
    unread: true,
    messages: [
      { id: "m4", fromMe: false, text: "Next trip when?" },
    ],
  },
  {
    id: "dm_3",
    username: "goku",
    avatar: leh2,
    lastMessage: "Shared a reel with you",
    time: "1d",
    unread: false,
    messages: [
      { id: "m5", fromMe: false, text: "Shared a reel with you" },
      { id: "m6", fromMe: true, text: "That mountain view is insane!" },
    ],
  },
];
