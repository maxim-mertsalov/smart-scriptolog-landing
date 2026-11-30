import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { localizePath, type Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { Reveal } from "@/components/ui/MotionPrimitives";
import s from "./sections.module.scss";

interface SloganAndContactsSectionProps {
  lang: Locale;
  slogan: Dictionary["slogan"];
  contacts: Dictionary["contacts"];
  phoneDisplay: string;
  phoneHref: string;
  email: string;
}

export function SloganAndContactsSection({
  lang,
  slogan,
  contacts,
  phoneDisplay,
  phoneHref,
  email,
}: SloganAndContactsSectionProps) {
  return (
    <>
      <section className="section">
        <div className="container">
          <Reveal>
            <div className={s.sloganBox}>
              <h2>{slogan.h1}</h2>
              <Link href={localizePath(lang, "/consultation")} className="btn btn-primary">
                <span>{slogan.btn}</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="contacts" style={{ paddingTop: "24px" }}>
        <div className="container">
          <Reveal>
            <div className="section-header" style={{ marginBottom: "32px" }}>
              <h2>{contacts.h1}</h2>
              <p>{contacts.subtitle}</p>
            </div>
          </Reveal>

          <div className={s.contactsGrid}>
            <a href={phoneHref} className={`card-surface ${s.contactCard}`}>
              <div className={s.iconBox}>
                <Image src="/icons/phone_call.svg" alt="" width={24} height={24} />
              </div>
              <span>{phoneDisplay}</span>
            </a>

            <a href={`mailto:${email}`} className={`card-surface ${s.contactCard}`}>
              <div className={s.iconBox}>
                <Image src="/icons/email.svg" alt="" width={24} height={24} />
              </div>
              <span>{email}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
