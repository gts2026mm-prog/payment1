import { PaymentMethod, PaymentMethodId } from './types';

export const APP_NAME = "GTS Official";
export const OWNER_NAME = "Aung Htet Htun";

// Official GTS Logo provided by the user
const GTS_LOGO_URL = "https://scontent.fcnx4-2.fna.fbcdn.net/v/t39.30808-6/552350623_1383891500407918_8700152138227894361_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=DmrTwdCWBzsQ7kNvwEO4Gnj&_nc_oc=AdkWRBYpS5zJep_-AHn_zN7soWeNSr9xmkuEbjdT_iDZ8KNnDm4rgIAHmFskPh8mXbAvfN-_fGIxN-MUExKwl2wb&_nc_zt=23&_nc_ht=scontent.fcnx4-2.fna&_nc_gid=ouN_5n6lwa1O_gugPgLajw&oh=00_AfsieCRVUd6nUXtPBk1cPsvj7SkLSTi0Yl9IGCA3z7w9gg&oe=698E7723";

// KBZ Pay Specific Image
const KBZ_IMAGE_URL = "https://play-lh.googleusercontent.com/cnKJYzzHFAE5ZRepCsGVhv7ZnoDfK8Wu5z6lMefeT-45fTNfUblK_gF3JyW5VZsjFc4";

// Wave Pay Specific Image
const WAVE_IMAGE_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCZJkIuunjibDNQIXUqWAEHaCi2yiR4T2xnQ&s";

// AYA Pay Specific Image
const AYA_IMAGE_URL = "https://www.myanlife.com.mm/static/images/MyanLife_AYA.png";

// UAB Pay Specific Image
const UAB_IMAGE_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpB27SleSb5_u5uhxSSwaJ3L5_ep4_Fm3T8g&s";

// Image URLs mapping
export const ASSETS = {
  LOGO: GTS_LOGO_URL,
  KBZ_QR: KBZ_IMAGE_URL,
  WAVE_QR: WAVE_IMAGE_URL,
  AYA_QR: AYA_IMAGE_URL,
  UAB_QR: UAB_IMAGE_URL,
};

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: PaymentMethodId.KBZ_PAY,
    name: "KBZ Pay",
    description: "Fast & secure payments via KBZ Pay app.",
    accountName: OWNER_NAME,
    accountNumber: "09892654433",
    qrImage: ASSETS.KBZ_QR,
    color: "#0059AC",
    textColor: "#ffffff",
    icon: "fa-solid fa-horse",
  },
  {
    id: PaymentMethodId.WAVE_PAY,
    name: "Wave Pay",
    description: "Easy payments with Wave Money.",
    accountName: OWNER_NAME,
    accountNumber: "09892654433",
    qrImage: ASSETS.WAVE_QR,
    color: "#ffd700", // GTS Logo Gold
    textColor: "#ffffff", // Changed from #d00000 to #ffffff
    icon: "fa-solid fa-wave-square",
  },
  {
    id: PaymentMethodId.AYA_PAY,
    name: "AYA Pay",
    description: "Secure payments with AYA Pay.",
    accountName: OWNER_NAME,
    accountNumber: "09958960706",
    qrImage: ASSETS.AYA_QR,
    color: "#991b1b",
    textColor: "#ffffff",
    icon: "fa-solid fa-credit-card",
  },
  {
    id: PaymentMethodId.UAB_PAY,
    name: "UAB Pay",
    description: "Secure UAB Pay transfers.",
    accountName: OWNER_NAME,
    accountNumber: "09787663819",
    qrImage: ASSETS.UAB_QR,
    color: "#000000",
    textColor: "#ffffff",
    icon: "fa-solid fa-shield-halved",
  }
];