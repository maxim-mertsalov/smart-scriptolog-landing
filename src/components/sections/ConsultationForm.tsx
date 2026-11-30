"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { localizePath, type Locale } from "@/config/i18n";
import type { Dictionary } from "@/lib/i18n/get-dictionary";
import { useLeadForm } from "@/hooks/useLeadForm";
import { CustomSelect } from "@/components/ui/CustomSelect";

interface ConsultationFormProps {
  lang: Locale;
  t: Dictionary["consultation"];
}

export function ConsultationForm({ lang, t }: ConsultationFormProps) {
  const router = useRouter();
  const { isSubmitting, isError, errorMessage, submit } = useLeadForm();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [businessIdea, setBusinessIdea] = useState("");
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);
  const [otherTask, setOtherTask] = useState("");
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [otherTool, setOtherTool] = useState("");
  const [teamScore, setTeamScore] = useState("5");
  const [preferredTime, setPreferredTime] = useState("");
  const [website, setWebsite] = useState("");

  function toggleValue(list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, val: string) {
    setList(list.includes(val) ? list.filter((item) => item !== val) : [...list, val]);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const tasks = [...selectedTasks, ...(otherTask.trim() ? [otherTask.trim()] : [])];
    const tools = [...selectedTools, ...(otherTool.trim() ? [otherTool.trim()] : [])];

    const ok = await submit({
      source: "consultation",
      name,
      phone,
      businessIdea: businessIdea || undefined,
      tasks,
      tools,
      teamScore,
      preferredTime: preferredTime || undefined,
      locale: lang,
      website,
    });

    if (ok) {
      router.push(localizePath(lang, "/thanks"));
    }
  }

  return (
    <div style={{ maxWidth: 740, margin: "0 auto" }}>
      <Link
        href={localizePath(lang, "/")}
        className="btn btn-ghost"
        style={{ marginBottom: "16px", paddingLeft: 0 }}
      >
        <ArrowLeft size={16} />
        <span>{t.back}</span>
      </Link>

      <div className="card-surface" style={{ padding: "32px" }}>
        <h1 style={{ fontSize: "clamp(26px, 3vw, 34px)", fontWeight: 800, marginBottom: "10px" }}>
          {t.h1}
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "15px", marginBottom: "28px" }}>
          {t.subtitle}
        </p>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "20px" }}>
          <div className="honeypot" aria-hidden="true">
            <input
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
            <div className="field-group">
              <label htmlFor="cons-name">{t.questions.name.label}</label>
              <input
                id="cons-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.questions.name.placeholder}
              />
            </div>

            <div className="field-group">
              <label htmlFor="cons-phone">{t.questions.phone.label}</label>
              <input
                id="cons-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.questions.phone.placeholder}
              />
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="cons-idea">{t.questions.idea.label}</label>
            <textarea
              id="cons-idea"
              value={businessIdea}
              onChange={(e) => setBusinessIdea(e.target.value)}
              placeholder={t.questions.idea.placeholder}
            />
          </div>

          <div className="field-group">
            <label>{t.questions.tasks.label}</label>
            <div style={{ display: "grid", gap: "9px", marginTop: "4px" }}>
              {t.questions.tasks.options.map((option) => (
                <label
                  key={option}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontWeight: 400,
                    color: "var(--text-secondary)",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedTasks.includes(option)}
                    onChange={() => toggleValue(selectedTasks, setSelectedTasks, option)}
                    style={{ width: "17px", height: "17px", accentColor: "#2ea85f" }}
                  />
                  <span>{option}</span>
                </label>
              ))}
              <input
                type="text"
                value={otherTask}
                onChange={(e) => setOtherTask(e.target.value)}
                placeholder={t.otherPlaceholder}
                style={{ marginTop: "4px" }}
              />
            </div>
          </div>

          <div className="field-group">
            <label>{t.questions.tools.label}</label>
            <div style={{ display: "grid", gap: "9px", marginTop: "4px" }}>
              {t.questions.tools.options.map((option) => (
                <label
                  key={option}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    fontWeight: 400,
                    color: "var(--text-secondary)",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedTools.includes(option)}
                    onChange={() => toggleValue(selectedTools, setSelectedTools, option)}
                    style={{ width: "17px", height: "17px", accentColor: "#2ea85f" }}
                  />
                  <span>{option}</span>
                </label>
              ))}
              <input
                type="text"
                value={otherTool}
                onChange={(e) => setOtherTool(e.target.value)}
                placeholder={t.otherPlaceholder}
                style={{ marginTop: "4px" }}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "16px",
              alignItems: "end",
            }}
          >
            <div className="field-group" style={{ height: "100%", justifyContent: "space-between" }}>
              <label htmlFor="cons-score">{t.questions.score.label}</label>
              <CustomSelect
                id="cons-score"
                value={teamScore}
                onChange={setTeamScore}
                options={Array.from({ length: 10 }, (_, idx) => {
                  const n = String(idx + 1);
                  return { value: n, label: `${n} / 10 (${t.questions.score.suffix})` };
                })}
              />
            </div>

            <div className="field-group" style={{ height: "100%", justifyContent: "space-between" }}>
              <label htmlFor="cons-time">{t.questions.time.label}</label>
              <input
                id="cons-time"
                type="text"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                placeholder={t.questions.time.placeholder}
              />
            </div>
          </div>

          {isError && errorMessage && (
            <div
              role="alert"
              aria-live="polite"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 14px",
                borderRadius: "10px",
                background: "rgba(248, 113, 113, 0.14)",
                border: "1px solid rgba(248, 113, 113, 0.35)",
                color: "#fca5a5",
                fontSize: "14px",
              }}
            >
              <AlertCircle size={17} />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
            style={{ width: "100%", padding: "15px" }}
          >
            {isSubmitting ? t.submitting : t.btn}
          </button>
        </form>
      </div>
    </div>
  );
}
