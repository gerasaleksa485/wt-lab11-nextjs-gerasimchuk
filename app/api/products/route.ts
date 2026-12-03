import { NextResponse } from "next/server";

const products = [
  { id: 1, name: "Ноутбук", price: 2500, category: "Электроника", description: "Мощный ноутбук", isAvailable: true },
  { id: 2, name: "Мышь", price: 80, category: "Аксессуары", description: "Беспроводная мышь", isAvailable: true },
  { id: 3, name: "Клавиатура", price: 150, category: "Аксессуары", description: "Механическая клавиатура", isAvailable: false }
];
export async function GET() {
  return NextResponse.json(products);
}