
import { MLAccount, JokiPackage } from './types';

export const ADMIN_PHONE = "08987959757";

export const ACCOUNTS: MLAccount[] = [
  {
    id: "1",
    title: "Sultan Account - Full Skin",
    rank: "Mythic Immortal",
    skins: 450,
    heroes: 124,
    price: 5500000,
    imageUrl: "https://picsum.photos/seed/ml1/800/600",
    featured: true,
    description: "Akun sultan dengan koleksi skin lengkap, termasuk Collector dan Legend skins."
  },
  {
    id: "2",
    title: "Smurf High Winrate",
    rank: "Legend V",
    skins: 45,
    heroes: 80,
    price: 350000,
    imageUrl: "https://picsum.photos/seed/ml2/800/600",
    description: "Winrate 80%+, sangat cocok untuk pamer stats."
  },
  {
    id: "3",
    title: "Semi-Sultan Collector",
    rank: "Mythical Glory",
    skins: 120,
    heroes: 110,
    price: 1200000,
    imageUrl: "https://picsum.photos/seed/ml3/800/600",
    description: "Akun rapi, skin epic melimpah, siap tanding."
  },
  {
    id: "4",
    title: "Starter Pack Account",
    rank: "Epic II",
    skins: 25,
    heroes: 40,
    price: 150000,
    imageUrl: "https://picsum.photos/seed/ml4/800/600",
    description: "Cocok untuk pemula yang ingin langsung main di rank Epic."
  }
];

export const JOKI_PACKAGES: JokiPackage[] = [
  { id: "j1", name: "Warrior - Grandmaster", pricePerStar: 3000, description: "Proses kilat, winrate terjamin." },
  { id: "j2", name: "Epic - Legend", pricePerStar: 7000, description: "Bebas toxic, tim professional." },
  { id: "j3", name: "Mythic Grading", pricePerStar: 15000, description: "10 Match placement Mythic." },
  { id: "j4", name: "Mythical Glory Push", pricePerStar: 25000, description: "Target poin spesifik." }
];

export const RANKS = ["Warrior", "Elite", "Master", "Grandmaster", "Epic", "Legend", "Mythic", "Mythical Honor", "Mythical Glory", "Mythic Immortal"];
