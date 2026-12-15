import gsap from "gsap";
import "./style.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { injectSpeedInsights } from "@vercel/speed-insights";
gsap.registerPlugin(ScrollTrigger);
// import { SpeedInsights } from "@vercel/speed-insights/react"

injectSpeedInsights();

const IMAGES = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1433838552652-f9a46b332c40?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1600&q=85",
];

const grid = document.querySelector(".grid-section");

const tiles = [];

IMAGES.forEach((src) => {
  const tile = document.createElement("div");
  tile.classList.add("tile");

  const image = document.createElement("img");
  image.src = src;

  tile.appendChild(image);

  grid.appendChild(tile);

  tiles.push(tile);
});

gsap.set(tiles, {
  opacity: 0,
  scale: 0.86,
  y: 18,
});

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: grid,
    start: "top top",
    end: "bottom top",
    pin: true,
    scrub: true,
  },
});

tl.to(tiles, {
  opacity: 1,
  scale: 1,
  y: 0,
  ease: "expo.out",
  stagger: {
    each: 0.096,
    grid: "auto",
    from: "random",
  },
});
