"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { EVENT } from "@/lib/event";
import { MOTION } from "@/lib/motion";
import { Beams, Smoke } from "./Atmosphere";
import Heading from "./Heading";

export default function Tickets() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.fromTo(
          ".tickets-in",
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 1.4, stagger: 0.18, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 55%" } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="scene tickets">
      <div className="tickets-back" aria-hidden />
      <Beams className="on" />
      <Smoke className="low" />
      <Heading>RESERVE YOUR SEAT</Heading>
      <p className="tickets-price gold-text tickets-in">{EVENT.price}</p>
      <p className="tickets-note tickets-in">Limited tickets available</p>
      <div className="tickets-in">
        <a className="gold-btn" href={EVENT.tickets} target="_blank" rel="noopener noreferrer">
          Buy Tickets
        </a>
      </div>
      <p className="tickets-ask tickets-in">For inquiries</p>
      <div className="tickets-contacts tickets-in">
        {EVENT.contacts.map((c) => (
          <a key={c.tel} href={`tel:${c.tel}`}>
            <span>{c.name}</span>
            {c.phone}
          </a>
        ))}
      </div>
    </section>
  );
}
