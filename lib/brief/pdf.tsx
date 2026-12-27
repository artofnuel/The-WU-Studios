import "server-only";

import path from "node:path";

import { Document, Font, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";

import {
  formatBudget,
  formatPackages,
  STATUS_LABELS,
  type BriefRecord,
} from "@/lib/brief/schema";
import { site } from "@/lib/site";

// Full Archivo (OFL) — the Latin-subset site font has no ₦ (U+20A6) glyph, and
// the built-in PDF fonts don't either. Used for the budget value cell.
Font.register({
  family: "ArchivoPdf",
  src: path.join(process.cwd(), "lib/brief/fonts/Archivo-Variable.ttf"),
  fontWeight: 400,
});

const colors = {
  ink: "#0F1013",
  ink2: "#17181D",
  bone: "#F3F1E9",
  chalk: "#FAF9F4",
  indigo: "#3B3BF5",
  lime: "#C8F24E",
  smoke: "#6F6F69",
  line: "#D9D5C9",
};

const styles = StyleSheet.create({
  page: {
    backgroundColor: colors.chalk,
    paddingTop: 0,
    paddingBottom: 64,
    paddingHorizontal: 0,
    fontFamily: "Helvetica",
    color: colors.ink,
    fontSize: 10,
    lineHeight: 1.45,
  },
  header: {
    backgroundColor: colors.ink,
    paddingHorizontal: 44,
    paddingTop: 30,
    paddingBottom: 24,
  },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  mark: {
    backgroundColor: colors.lime,
    color: colors.ink,
    fontFamily: "Helvetica-Bold",
    fontSize: 19,
    paddingVertical: 5,
    paddingHorizontal: 7,
    borderRadius: 5,
  },
  brand: {
    color: colors.chalk,
    fontFamily: "Helvetica-Bold",
    fontSize: 12,
    letterSpacing: 1.6,
    marginTop: 8,
  },
  eyebrowLight: {
    color: "#A5A59D",
    fontFamily: "Courier",
    fontSize: 7.5,
    letterSpacing: 1.4,
    textTransform: "uppercase",
  },
  headerTitle: {
    color: colors.chalk,
    fontFamily: "Helvetica-Bold",
    fontSize: 29,
    marginTop: 15,
    lineHeight: 1.04,
  },
  headerAccent: { color: colors.lime, fontFamily: "Helvetica-Oblique", fontWeight: 700 },
  headerMeta: {
    color: "#A5A59D",
    fontFamily: "Courier",
    fontSize: 7.5,
    letterSpacing: 1.1,
    marginTop: 9,
    textTransform: "uppercase",
  },
  body: { paddingHorizontal: 44, paddingTop: 22 },
  statusRow: { flexDirection: "row", flexWrap: "wrap", gap: 7, marginBottom: 18 },
  chip: {
    borderWidth: 1,
    borderColor: colors.ink,
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
    fontFamily: "Helvetica-Bold",
    fontSize: 7,
    letterSpacing: 1.1,
    textTransform: "uppercase",
    flexShrink: 1,
  },
  chipLime: { backgroundColor: colors.lime, borderColor: colors.lime },
  section: { marginBottom: 18 },
  sectionLabel: {
    fontFamily: "Courier",
    fontSize: 7.5,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: colors.smoke,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    marginBottom: 10,
  },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  cell: { width: "33.333%", paddingRight: 14, marginBottom: 9 },
  cellLabel: {
    fontFamily: "Courier",
    fontSize: 6.7,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: colors.smoke,
    marginBottom: 2,
  },
  cellValue: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10.5,
    lineHeight: 1.3,
    color: colors.ink,
  },
  budgetValue: { fontFamily: "ArchivoPdf", fontWeight: 400 },
  goals: {
    backgroundColor: colors.bone,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 10.5,
    lineHeight: 1.55,
    color: colors.ink,
  },
  steps: { flexDirection: "row", gap: 12 },
  step: { flex: 1, borderTopWidth: 2, borderTopColor: colors.ink, paddingTop: 8 },
  stepNo: { fontFamily: "Courier", fontSize: 7.5, color: colors.indigo, marginBottom: 3 },
  stepTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9.8,
    lineHeight: 1.28,
    marginBottom: 2,
  },
  stepCopy: { fontSize: 8.5, color: colors.smoke, lineHeight: 1.42 },
  footer: {
    position: "absolute",
    bottom: 24,
    left: 44,
    right: 44,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 9,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  footerText: {
    fontFamily: "Courier",
    fontSize: 6.7,
    letterSpacing: 1.05,
    color: colors.smoke,
    textTransform: "uppercase",
  },
});

function formatDate(iso: string) {
  const d = iso ? new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

function BriefDocument({ brief, shareUrl }: { brief: BriefRecord; shareUrl: string }) {
  const cells: [string, string][] = [
    ["Name", brief.name],
    ["Email", brief.email],
    ["Business / brand", brief.business || "—"],
    ["Current website", brief.website || "—"],
    ["Project type", brief.projectType || "—"],
    ["Packages", formatPackages(brief.packages)],
    ["Timeline", brief.timeline || "—"],
    ["Budget range", formatBudget(brief.budget, brief.budgetCurrency) || "—"],
    ["Status", STATUS_LABELS[brief.status]],
  ];

  return (
    <Document
      title={`${site.name} — Project brief ${brief.id}`}
      author={site.name}
      subject={`Project brief from ${brief.name}`}
      creator={site.name}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.mark}>WU</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.eyebrowLight}>Project brief</Text>
              <Text style={{ color: colors.lime, fontFamily: "Courier", fontSize: 10, marginTop: 5 }}>
                {brief.id}
              </Text>
            </View>
          </View>
          <Text style={styles.brand}>THE WU STUDIOS</Text>
          <Text style={styles.headerTitle}>
            With Us is With You,{"\n"}
            <Text style={styles.headerAccent}>every step of the way.</Text>
          </Text>
          <Text style={styles.headerMeta}>
            Prepared for {brief.name}
            {brief.business ? ` · ${brief.business}` : ""} · {formatDate(brief.createdAt)}
          </Text>
        </View>

        <View style={styles.body}>
          <View style={styles.statusRow} wrap={false}>
            <Text style={[styles.chip, styles.chipLime]}>{STATUS_LABELS[brief.status]}</Text>
            <Text style={styles.chip}>{formatPackages(brief.packages)}</Text>
            {brief.timeline ? <Text style={styles.chip}>{brief.timeline}</Text> : null}
          </View>

          <View style={styles.section} wrap={false}>
            <Text style={styles.sectionLabel}>01 — The basics</Text>
            <View style={styles.grid}>
              {cells.map(([label, value]) => (
                <View key={label} style={styles.cell}>
                  <Text style={styles.cellLabel}>{label}</Text>
                  <Text
                    style={
                      label === "Budget range"
                        ? [styles.cellValue, styles.budgetValue]
                        : styles.cellValue
                    }
                  >
                    {value}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel} minPresenceAhead={42}>
              02 — What we&rsquo;re building
            </Text>
            <Text style={styles.goals}>{brief.goals}</Text>
          </View>

          <View style={styles.section} wrap={false}>
            <Text style={styles.sectionLabel}>03 — What happens next</Text>
            <View style={styles.steps}>
              <View style={styles.step}>
                <Text style={styles.stepNo}>01</Text>
                <Text style={styles.stepTitle}>We read it properly</Text>
                <Text style={styles.stepCopy}>
                  A human reads every word and checks the live site if you have one.
                </Text>
              </View>
              <View style={styles.step}>
                <Text style={styles.stepNo}>02</Text>
                <Text style={styles.stepTitle}>We come back with questions or a quote</Text>
                <Text style={styles.stepCopy}>
                  Scoped to the work, not a template. Usually within one business day.
                </Text>
              </View>
              <View style={styles.step}>
                <Text style={styles.stepNo}>03</Text>
                <Text style={styles.stepTitle}>We build, together</Text>
                <Text style={styles.stepCopy}>
                  From first idea to long after launch — every step of the way.
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>Share link: {shareUrl.replace(/^https?:\/\//, "")}</Text>
          <Text style={styles.footerText}>{site.name} · Every step of the way.</Text>
        </View>
      </Page>
    </Document>
  );
}

/** Render the shareable brief sheet to a PDF buffer. */
export async function renderBriefPdf(brief: BriefRecord, shareUrl: string): Promise<Buffer> {
  return renderToBuffer(<BriefDocument brief={brief} shareUrl={shareUrl} />);
}
