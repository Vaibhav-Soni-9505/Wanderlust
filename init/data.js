const sampleListings = [
{
title: "Luxury Beach Villa",
description: "Enjoy stunning ocean views from this luxury beachfront villa with private pool.",
images: [
{ url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800", filename: "listingimage" }
],
price: 4500,
location: "Goa",
country: "India",
},
{
title: "Modern Apartment in Mumbai",
description: "Stay in the heart of Mumbai in this stylish high-rise apartment.",
images: [
{ url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800", filename: "listingimage" }
],
price: 3200,
location: "Mumbai",
country: "India",
},
{
title: "Hilltop Cabin Retreat",
description: "Cozy wooden cabin with breathtaking mountain views.",
images: [
{ url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800", filename: "listingimage" }
],
price: 1800,
location: "Manali",
country: "India",
},
{
title: "Royal Palace Stay",
description: "Experience royal living inside a heritage palace.",
images: [
{ url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800", filename: "listingimage" }
],
price: 6000,
location: "Udaipur",
country: "India",
},
{
title: "Lake View Cottage",
description: "Relax beside serene lake views in this charming cottage.",
images: [
{ url: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1475855581690-80accde3ae2b?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800", filename: "listingimage" }
],
price: 2200,
location: "Nainital",
country: "India",
},
{
title: "Luxury Penthouse",
description: "Panoramic city skyline views from a premium penthouse.",
images: [
{ url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800", filename: "listingimage" }
],
price: 7000,
location: "Dubai",
country: "UAE",
},
{
title: "Desert Camp Experience",
description: "Stay under the stars in a luxury desert camp.",
images: [
{ url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=800", filename: "listingimage" }
],
price: 2500,
location: "Jaisalmer",
country: "India",
},
{
title: "Tropical Bali Villa",
description: "Private infinity pool villa surrounded by tropical gardens.",
images: [
{ url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800", filename: "listingimage" }
],
price: 5200,
location: "Bali",
country: "Indonesia",
},
{
title: "Swiss Mountain Chalet",
description: "Luxury wooden chalet with snow mountain views.",
images: [
{ url: "https://images.unsplash.com/photo-1505692794403-35dfe90d3a99?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800", filename: "listingimage" }
],
price: 8000,
location: "Zermatt",
country: "Switzerland",
},
{
title: "Tokyo City Studio",
description: "Compact modern studio in vibrant Tokyo city.",
images: [
{ url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800", filename: "listingimage" }
],
price: 3000,
location: "Tokyo",
country: "Japan",
},
{
title: "Beach House Malibu",
description: "Oceanfront house with private beach access.",
images: [
{ url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800", filename: "listingimage" }
],
price: 9000,
location: "Malibu",
country: "United States",
},
{
title: "Countryside Farmhouse",
description: "Peaceful farmhouse surrounded by greenery.",
images: [
{ url: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800", filename: "listingimage" }
],
price: 1600,
location: "Punjab",
country: "India",
},
{
title: "New York Luxury Condo",
description: "Premium condo with skyline views of Manhattan.",
images: [
{ url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800", filename: "listingimage" }
],
price: 8500,
location: "New York",
country: "United States",
},
{
title: "Santorini Cliff Villa",
description: "Iconic white villa overlooking the Aegean Sea.",
images: [
{ url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800", filename: "listingimage" }
],
price: 7800,
location: "Santorini",
country: "Greece",
},
{
title: "Forest Treehouse",
description: "Unique treehouse experience surrounded by forest.",
images: [
{ url: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=800", filename: "listingimage" }
],
price: 2100,
location: "Kerala",
country: "India",
},
{
title: "Paris Romantic Apartment",
description: "Elegant apartment near Eiffel Tower.",
images: [
{ url: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800", filename: "listingimage" }
],
price: 6200,
location: "Paris",
country: "France",
},
{
title: "Iceland Glass Cabin",
description: "See northern lights from your bed in a glass cabin.",
images: [
{ url: "https://images.unsplash.com/photo-1505692794403-35dfe90d3a99?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800", filename: "listingimage" }
],
price: 9500,
location: "Reykjavik",
country: "Iceland",
},
{
title: "Sydney Harbour Apartment",
description: "Apartment with stunning harbour bridge views.",
images: [
{ url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800", filename: "listingimage" }
],
price: 6800,
location: "Sydney",
country: "Australia",
},
{
title: "Amazon Jungle Lodge",
description: "Adventure stay inside Amazon rainforest.",
images: [
{ url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1475855581690-80accde3ae2b?w=800", filename: "listingimage" },
{ url: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800", filename: "listingimage" }
],
price: 5400,
location: "Amazon",
country: "Brazil",
},
];

module.exports = { data: sampleListings };
