"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const INTERESTS = [
  "OSINT",
  "Exposición externa",
  "Seguridad web",
  "Seguridad ofensiva",
  "Seguridad defensiva y cloud",
  "Inteligencia de amenazas",
  "Seguridad de IA",
];
const TECH = [
  "Burp Suite",
  "Nmap",
  "Shodan",
  "Metasploit",
  "Wireshark",
  "SQLmap",
  "Kali Linux",
  "Python",
  "FastAPI",
  "Java",
  "JavaScript",
  "React",
  "Docker",
  "nginx",
  "AWS IAM",
  "SQL · MySQL · PostgreSQL",
  "Git/GitHub",
];

const Group = ({ title, items }: { title: string; items: string[] }) => (
  <div className="space-y-3">
    <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">
      {title}
    </h3>
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Badge
          key={item}
          variant="secondary"
          className="font-mono text-xs font-normal"
        >
          {item}
        </Badge>
      ))}
    </div>
  </div>
);

const AboutSection = () => {
  return (
    <SectionWrapper
      id="about"
      className="flex flex-col items-center justify-center min-h-screen py-24"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="about"
          title="Sobre mí"
          className="mb-12 md:mb-16 mt-0"
        />
        <Card className="bg-white/80 dark:bg-black/75 backdrop-blur-md border-border">
          <CardContent className="space-y-6 p-6 md:p-10 text-base leading-relaxed text-muted-foreground">
            <p className="text-xl md:text-2xl font-display text-foreground leading-snug">
              La ciberseguridad fue un cambio de rumbo, pero la curiosidad por
              entender cómo funcionan las cosas fue el punto de partida.
            </p>
            <p>
              Vengo del ámbito sanitario, donde trabajé como Técnico Superior en
              Imagen para el Diagnóstico y Medicina Nuclear, y durante los
              últimos diez años me he formado por mi cuenta en seguridad
              ofensiva. Mi trayectoria en ciberseguridad pasa por la
              ciberinteligencia y el OSINT, y desde octubre de 2024 por las
              auditorías de seguridad ofensiva sobre aplicaciones web, con
              informes y recomendaciones para clientes.
            </p>
            <p>
              Desarrollo herramientas propias en Python y FastAPI para OSINT,
              seguridad de IA y auditoría de código, y me centro también en la
              securización de agentes de IA y servidores MCP. Tengo la
              certificación eJPTv2, preparo OSCP y CISSP y practico de forma
              continua en Hack The Box y PortSwigger Web Security Academy.
            </p>
            <div className="grid gap-6 md:grid-cols-2 pt-2">
              <Group title="Áreas de interés" items={INTERESTS} />
              <Group title="Tecnologías y entornos" items={TECH} />
            </div>
            <p>
              Asisto con regularidad a conferencias de seguridad como BitUP
              (Alicante) y Osintomático (Madrid). Idiomas: español y ruso
              nativos, inglés B1.
            </p>
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
