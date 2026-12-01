"use client";

import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let pluginsRegistered = false;

export function ensureGsapRegistered() {
  if (typeof window === "undefined" || pluginsRegistered) return;
  gsap.registerPlugin(ScrollTrigger, Draggable, useGSAP);
  pluginsRegistered = true;
}

export { Draggable, gsap, ScrollTrigger, useGSAP };
