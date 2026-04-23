function buildCountriesMessage(traveler) {
  const countries = Array.isArray(traveler.countries) ? traveler.countries : [];
  const name = traveler.name || 'Traveler';
  return `${name} has visited ${countries.length} countries.`;
}

module.exports = { buildCountriesMessage };
