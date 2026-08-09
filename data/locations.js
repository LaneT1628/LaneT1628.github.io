// @ts-nocheck
// Places visited, shown as pins on the About page globe.
// lat/lon are in degrees. `photo` should point at a file in assets/travel/
// (e.g. "assets/travel/paris.jpg"); leave it empty ("") to show a placeholder.
// `photoPosition` is optional CSS object-position (e.g. "center 25%") to
// re-crop a photo if the default center crop cuts off the wrong spot.
// All photos render in the same 4:3 box — don't override that per-photo,
// or a tall image will overflow the detail panel and push the caption out.
// Attached to window (not `const`) so it's readable from js/globe.js,
// which loads as an ES module and can't see classic-script block scope.
window.locations = [
  {
    name: "Charlottesville, VA",
    lat: 38.0293,
    lon: -78.4767,
    description: "The University of Virginia!",
    photo: "assets/travel/charlottesville-va.jpg",
  },
  {
    name: "Virginia Beach, VA",
    lat: 36.8529,
    lon: -75.978,
    description: "Where I Grew Up!",
    photo: "assets/travel/virginia-beach-va.jpg",
  },
  {
    name: "Whittier, AK",
    lat: 60.7728,
    lon: -148.6863,
    description: "Glaciers!",
    photo: "assets/travel/whittier-ak.jpg",
  },
  {
    name: "Myrtle Beach, SC",
    lat: 33.6891,
    lon: -78.8867,
    description: "Senior Week, 2022!",
    photo: "assets/travel/myrtle-beach-sc.jpg",
  },
  {
    name: "Denver, CO",
    lat: 39.7392,
    lon: -104.9903,
    description: "Volleyball Nationals, 2019!",
    photo: "assets/travel/denver-co.jpg",
  },
  {
    name: "Wilmington, NC",
    lat: 34.2257,
    lon: -77.9447,
    description: "Capt'n Bills Beach Volleyball Tournaments!",
    photo: "assets/travel/wilmington-nc.jpg",
    photoPosition: "center 25%",
  },
  {
    name: "Arlington, VA",
    lat: 38.8816,
    lon: -77.091,
    description: "Current Home Base!",
    photo: "assets/travel/arlington-va.jpg",
  },
  {
    name: "Homer, AK",
    lat: 59.6425,
    lon: -151.5483,
    description: "Mountains!",
    photo: "assets/travel/homer-ak.jpg",
  },
  {
    name: "Seward, AK",
    lat: 60.1042,
    lon: -149.4422,
    description: "Otters!",
    photo: "assets/travel/seward-ak.jpg",
  },
  {
    name: "Seattle, WA",
    lat: 47.6062,
    lon: -122.3321,
    description: "Sunsets!",
    photo: "assets/travel/seattle-wa.jpg",
  },
  {
    name: "New York City, NY",
    lat: 40.7128,
    lon: -74.006,
    description: "The Big Apple!",
    photo: "assets/travel/new-york-ny.jpg",
  },
  {
    name: "Orlando, FL",
    lat: 28.5383,
    lon: -81.3792,
    description: "Mickey Mouse!",
    photo: "assets/travel/orlando-fl.jpg",
  },
  {
    name: "Chicago, IL",
    lat: 41.8781,
    lon: -87.6298,
    description: "Architecture!",
    photo: "assets/travel/chicago-il.jpg",
  },
  {
    name: "Los Angeles, CA",
    lat: 34.0522,
    lon: -118.2437,
    description: "Went to LA for a Trip!",
    photo: "assets/travel/los-angeles-ca.jpg",
  },
  {
    name: "San Francisco, CA",
    lat: 37.7749,
    lon: -122.4194,
    description: "Golden Gate Bridge!",
    photo: "assets/travel/san-francisco-ca.jpg",
  },
  {
    name: "Kilmarnock, VA",
    lat: 37.7126,
    lon: -76.3719,
    description: "River Trip, 2026!",
    photo: "assets/travel/kilmarnock-va.jpg",
  },
  {
    name: "Monterey, CA",
    lat: 36.6002,
    lon: -121.8947,
    description: "The Aquarium in Monterey!",
    photo: "assets/travel/monterey-ca.jpg",
  },
  {
    name: "Park City, UT",
    lat: 40.6461,
    lon: -111.498,
    description: "Ski Trip, 2025!",
    photo: "assets/travel/park-city-ut.jpg",
  },
];
