export interface PriceItem {
  name: string
  price: string
  note?: string
}

export interface PricePlan {
  id: string
  category: string
  items: PriceItem[]
}
