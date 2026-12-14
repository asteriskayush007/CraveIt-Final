import type { Coupon } from "@/types";

export const coupons: Coupon[] = [
  {
    code: "BAWAAL50",
    title: "Aadha daam, poora maza",
    shortLabel: "50% OFF up to ₹100",
    desc: "On orders above ₹199",
    kind: "percent",
    value: 50,
    cap: 100,
    min: 199,
    tint: "haldi",
  },
  {
    code: "CHATORA75",
    title: "Seedha ₹75 ki chhoot",
    shortLabel: "Flat ₹75 OFF",
    desc: "On orders above ₹399",
    kind: "flat",
    value: 75,
    min: 399,
    tint: "gulabi",
  },
  {
    code: "MUFTKHOR",
    title: "Delivery humari taraf se",
    shortLabel: "Free delivery",
    desc: "On orders above ₹249",
    kind: "delivery",
    value: 0,
    min: 249,
    tint: "pudina",
  },
  {
    code: "PEHLAPYAR",
    title: "Pehla order, pehla pyaar",
    shortLabel: "40% OFF up to ₹120",
    desc: "On orders above ₹299",
    kind: "percent",
    value: 40,
    cap: 120,
    min: 299,
    tint: "ink",
  },
  {
    code: "MEETHA60",
    title: "Kuch meetha ho jaye",
    shortLabel: "Flat ₹60 OFF",
    desc: "On orders above ₹249",
    kind: "flat",
    value: 60,
    min: 249,
    tint: "gulabi",
  },
];

export const couponByCode = (code: string) => coupons.find((c) => c.code === code.trim().toUpperCase());
