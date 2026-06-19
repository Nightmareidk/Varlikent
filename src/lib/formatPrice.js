export const formatPrice = (price, listingType) => {
  if (!price) return 'Price on request'
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', maximumFractionDigits: 0
  }).format(price)
  return listingType === 'Rent' ? `${formatted}/mo` : formatted
}
