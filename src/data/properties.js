import unsplashPools from './unsplashPools.js';

const FEATURED_IDS = new Set([1, 4, 7, 12, 18, 24, 30, 37, 45, 53]);

const CATEGORY_BLUEPRINTS = {
  villa: {
    query: 'modern-glass-villa,luxury-home,architecture,beverly-hills',
    locations: [
      'Beverly Hills, California',
      'Holmby Hills, California',
      'Pacific Palisades, California',
      'Aspen, Colorado',
      'Scottsdale, Arizona',
      'Paradise Valley, Arizona',
      'Lake Tahoe, Nevada',
      'Palm Beach, Florida',
      'Coral Gables, Florida',
      'Hillsborough, California',
      'Dallas, Texas',
      'Bellevue, Washington',
    ],
    titles: [
      'Aureline Glass Residence',
      'Northlight Courtyard Villa',
      'Verdant Ridge House',
      'Mirador Crest Villa',
      'Silvershore Pavilion',
      'Westhaven Atrium Villa',
      'Crestline Horizon Estate',
      'Belmont Reflective House',
      'Monterra Light Villa',
      'Arden Point Residence',
      'Solenne Terrace House',
      'Parkmere Modern Villa',
    ],
    priceBase: 4200000,
    priceStep: 350000,
    bedroomsBase: 4,
    bathroomsBase: 4,
    areaBase: 4800,
    areaStep: 220,
    lotBase: 0.56,
    lotStep: 0.11,
    yearBase: 2008,
  },
  mansion: {
    query: 'european-mansion,estate,classic-architecture,luxury-home',
    locations: [
      'Bel Air, California',
      'Greenwich, Connecticut',
      'Upper East Side, New York',
      'Old Westbury, New York',
      'Lake Forest, Illinois',
      'Buckhead, Georgia',
      'Highland Park, Texas',
      'Beacon Hill, Boston',
      'Atherton, California',
      'Briarcliff Manor, New York',
      'Great Falls, Virginia',
      'Winnetka, Illinois',
    ],
    titles: [
      'Rothwell Manor',
      'Hawthorne Crescent Estate',
      'Lindenhall Grand Residence',
      'Ainsley Court Mansion',
      'Kingsmere Park Estate',
      'Bramwell Heritage Manor',
      'Eldridge Hall',
      'Rosendale House',
      'Marlowe Terrace Manor',
      'Pembroke Gardens Estate',
      'Sutton Vale Residence',
      'Winslow House',
    ],
    priceBase: 7800000,
    priceStep: 500000,
    bedroomsBase: 6,
    bathroomsBase: 7,
    areaBase: 8200,
    areaStep: 340,
    lotBase: 1.2,
    lotStep: 0.22,
    yearBase: 1998,
  },
  penthouse: {
    query: 'luxury-penthouse,city-view,apartment-interior,skyline',
    locations: [
      'Tribeca, New York',
      'Hudson Yards, New York',
      'Brickell, Miami',
      'South of Fifth, Miami',
      'Gold Coast, Chicago',
      'Back Bay, Boston',
      'Downtown Los Angeles, California',
      'Nob Hill, San Francisco',
      'Capitol Hill, Seattle',
      'Old Town, Alexandria',
      'River North, Chicago',
      'Downtown Austin, Texas',
    ],
    titles: [
      'Skyline Atelier Penthouse',
      'Regent Crown Residence',
      'Harborline Penthouse',
      'Lumiere Tower Suite',
      'Altair Grand Penthouse',
      'Crescent Park Skyhome',
      'Vantage No. 9 Residence',
      'Aurora Summit Penthouse',
      'Mercer Topfloor Suite',
      'Lineage House Penthouse',
      'Cobalt View Residence',
      'Echelon City Penthouse',
    ],
    priceBase: 3600000,
    priceStep: 300000,
    bedroomsBase: 3,
    bathroomsBase: 3,
    areaBase: 2800,
    areaStep: 140,
    lotBase: 820,
    lotStep: 55,
    yearBase: 2012,
  },
  coastal: {
    query: 'coastal-estate,oceanfront-home,luxury-villa,sea-view',
    locations: [
      'Malibu, California',
      'Newport Beach, California',
      'La Jolla, California',
      'The Hamptons, New York',
      'Montecito, California',
      'Naples, Florida',
      'Martha\'s Vineyard, Massachusetts',
      'Amelia Island, Florida',
      'Carmel-by-the-Sea, California',
      'Watch Hill, Rhode Island',
      'Kiawah Island, South Carolina',
      'Southampton, New York',
    ],
    titles: [
      'Shoreline Crest Estate',
      'Pelican Point House',
      'Azure Bluff Residence',
      'Mariner\'s Reach Estate',
      'Whitecap Court Villa',
      'Oceanwell Manor',
      'Harborlight House',
      'Tidebrook Coastal Estate',
      'Bluehaven Residence',
      'Sandstone Point Villa',
      'Meridian Cove House',
      'Sunward Coast Estate',
    ],
    priceBase: 5100000,
    priceStep: 420000,
    bedroomsBase: 5,
    bathroomsBase: 5,
    areaBase: 5200,
    areaStep: 250,
    lotBase: 0.7,
    lotStep: 0.14,
    yearBase: 2005,
  },
  countryside: {
    query: 'tuscan-estate,countryside-villa,stone-house,luxury-home',
    locations: [
      'Napa Valley, California',
      'Sonoma, California',
      'Hudson Valley, New York',
      'Charlottesville, Virginia',
      'Middleburg, Virginia',
      'Healdsburg, California',
      'Lexington, Kentucky',
      'Santa Ynez, California',
      'Woodstock, Vermont',
      'Boulder County, Colorado',
      'Willamette Valley, Oregon',
      'Teton Valley, Idaho',
    ],
    titles: [
      'Canterra Vineyard Estate',
      'Oakfield Manor House',
      'Sienna Ridge Residence',
      'Valebrook Farm Estate',
      'Stonegate Country Villa',
      'Briarstone Retreat',
      'Rivermere House',
      'Olive Grove Estate',
      'Claybourne Fields Manor',
      'Juniper Hill Residence',
      'Arborlane Country House',
      'Palisade Meadow Estate',
    ],
    priceBase: 2900000,
    priceStep: 260000,
    bedroomsBase: 4,
    bathroomsBase: 4,
    areaBase: 4600,
    areaStep: 210,
    lotBase: 1.8,
    lotStep: 0.4,
    yearBase: 2002,
  },
};

function imageUrl(category, seed, width = 1600, height = 1000, offset = 0) {
  const pool = unsplashPools[category] || [];
  if (!pool.length) {
    return `https://picsum.photos/seed/velmora-${category}-${seed + offset}/${width}/${height}`;
  }

  const index = (seed + offset * 13) % pool.length;
  const base = pool[index];
  return `${base}?auto=format&fit=crop&w=${width}&h=${height}&q=80`;
}

function shortDescription(category, location) {
  const copy = {
    villa: `Architectural clarity and private resort living in ${location}.`,
    mansion: `A formal estate presence with restored detail and modern systems in ${location}.`,
    penthouse: `Elevated city living with gallery-scale interiors and quiet skyline exposure in ${location}.`,
    coastal: `Oceanfront positioning with layered indoor-outdoor living in ${location}.`,
    countryside: `A cultivated country estate designed for seasonal rhythm and long-term ownership in ${location}.`,
  };

  return copy[category];
}

function longDescription(title, location, category) {
  const categoryLine = {
    villa: 'Expansive glazing and deliberate material choices create an atmosphere of calm precision throughout the residence.',
    mansion: 'Classical proportions, restored millwork, and generous entertaining rooms reinforce a timeless architectural language.',
    penthouse: 'The floor plan favors natural light, measured flow, and private outdoor space with commanding urban perspective.',
    coastal: 'The estate frames uninterrupted horizon views while preserving privacy through thoughtful siting and landscape design.',
    countryside: 'Set among mature grounds, the home balances rustic permanence with refined modern infrastructure.',
  };

  return `${title} in ${location} is positioned for buyers who view property as a multi-generational holding rather than a short cycle acquisition. ${categoryLine[category]} Daily living spaces, guest accommodations, and service areas are arranged to support effortless hosting while maintaining discretion. Mechanical systems, security planning, and circulation have been updated for dependable long-term stewardship.`;
}

function lotSizeFor(category, index, blueprint) {
  if (category === 'penthouse') {
    return `${Math.round(blueprint.lotBase + index * blueprint.lotStep)} sq ft private terrace`;
  }

  return `${(blueprint.lotBase + index * blueprint.lotStep).toFixed(2)} acres`;
}

export const properties = Object.entries(CATEGORY_BLUEPRINTS).flatMap(([category, blueprint], categoryIndex) => {
  return blueprint.locations.map((location, index) => {
    const id = categoryIndex * 12 + index + 1;
    const baseSeed = id * 11;
    const bedrooms = blueprint.bedroomsBase + (index % 3);
    const bathrooms = blueprint.bathroomsBase + (index % 2);

    return {
      id,
      title: blueprint.titles[index],
      price: blueprint.priceBase + index * blueprint.priceStep,
      location,
      bedrooms,
      bathrooms,
      area: blueprint.areaBase + index * blueprint.areaStep,
      yearBuilt: blueprint.yearBase + ((index + categoryIndex) % 15),
      lotSize: lotSizeFor(category, index, blueprint),
      category,
      featured: FEATURED_IDS.has(id),
      shortDescription: shortDescription(category, location),
      longDescription: longDescription(blueprint.titles[index], location, category),
      mainImage: imageUrl(category, baseSeed, 1800, 1100, 0),
      gallery: [1, 2, 3, 4, 5].map((offset) => imageUrl(category, baseSeed, 1400, 900, offset)),
    };
  });
});

export const categories = Object.keys(CATEGORY_BLUEPRINTS);
