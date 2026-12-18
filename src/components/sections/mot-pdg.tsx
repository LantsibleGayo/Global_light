import Image from "next/image";
import { Reveal, RevealStagger, RevealStaggerItem } from "@/components/Reveal";

export function MotPdg() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Photo PDG */}
          <Reveal direction="none" className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Liseré jaune décalé derrière */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border-4 border-yellow"
              />
              <div className="relative overflow-hidden rounded-2xl shadow-[0_24px_60px_-20px_rgba(11,42,111,0.35)]">
                <Image
                  src="/images/Photo PDG.jpeg"
                  alt="Photo du PDG de BG Structure Engineering, GBEDJEVI KOKOU MAWUTODJI"
                  width={580}
                  height={660}
                  priority
                  className="object-cover transition-transform duration-700"
                  style={{ display: "block" }}
                />
              </div>
            </div>
          </Reveal>

          {/* Texte */}
          <RevealStagger as="div" className="flex flex-col gap-5" stagger={0.1} delayChildren={0.05}>

            <RevealStaggerItem as="div" direction="up">
              <p className="font-body text-[13px] font-bold uppercase tracking-[0.18em] text-yellow">
                Le mot du PDG
              </p>
              <h2 className="mt-2 text-h2 font-extrabold text-navy">
                Bâtir avec rigueur et confiance
              </h2>
            </RevealStaggerItem>

            <RevealStaggerItem as="div" direction="up">
              <p className="font-display text-[4rem] font-extrabold leading-none text-yellow/80 select-none">
                "
              </p>
              <div className="-mt-4 space-y-4 text-base leading-relaxed text-muted">
                <p>
                  BG STRUCTURE ENGINEERING SARL est une entreprise togolaise spécialisée dans
                  le BTP et le génie civil. Elle est née d'une ambition : contribuer au
                  développement des infrastructures et apporter des solutions techniques
                  fiables, durables et adaptées à vos besoins.
                </p>
                <p>
                  Qualité, sécurité, rigueur et respect des engagements guident chacune de
                  nos interventions. Nous voulons aussi contribuer à la formation et à
                  l'insertion professionnelle des jeunes techniciens africains.
                </p>
                <p>Merci pour votre confiance.</p>
                <p className="font-semibold text-navy">
                  Ensemble, bâtissons aujourd'hui les infrastructures de demain.
                </p>
              </div>
            </RevealStaggerItem>

            <RevealStaggerItem as="div" direction="up">
              <div className="mt-2 border-l-4 border-yellow pl-4">
                <p className="font-display text-base font-extrabold text-navy">
                  GBEDJEVI KOKOU MAWUTODJI
                </p>
                <p className="mt-0.5 text-sm text-muted">PDG, Architecte du bâtiment</p>
                <p className="text-sm font-semibold text-blue">BG Structure Engineering</p>
              </div>
            </RevealStaggerItem>

          </RevealStagger>
        </div>
      </div>
    </div>
  );
}
