export function roomMatchesFilters(room, filters) {
  if (filters.departureDate && room.outboundDate !== filters.departureDate) return false;
  if (filters.durations.length && !filters.durations.includes(room.nights)) return false;
  if (filters.tourOperators.length && !filters.tourOperators.includes(room.tourOperatorCode)) return false;
  if (room.total > filters.maxBudget) return false;
  return true;
}

export function getMatchingRooms(hotel, filters) {
  return hotel.rooms.filter((r) => roomMatchesFilters(r, filters));
}
