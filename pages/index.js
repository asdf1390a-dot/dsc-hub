import Head from "next/head";

const APPS = [
  {
    icon: "🏭",
    name: "FMS Portal",
    nameKo: "공장운영관리",
    desc: "BM 이력 · 자산관리 · 커리어 · PM Plan",
    url: "https://dsc-fms-portal.vercel.app",
    status: "active",
  },
  {
    icon: "📈",
    name: "경영실적",
    nameKo: "품질지수 · 생산성 · 주간업무",
    desc: "Korea Report 업로드 → Excel·PPT 자동 생성",
    url: "https://dsc-fms-portal.vercel.app/reports",
    status: "active",
  },
  {
    icon: "📊",
    name: "KPI Dashboard",
    nameKo: "KPI 현황판",
    desc: "Coming Soon",
    url: null,
    status: "coming_soon",
  },
];

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f172a",
    color: "#e2e8f0",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    padding: "24px 16px 40px",
    boxSizing: "border-box",
  },
  container: {
    maxWidth: 480,
    margin: "0 auto",
  },
  header: {
    padding: "16px 4px 24px",
    borderBottom: "1px solid #1e293b",
    marginBottom: 24,
  },
  brand: {
    fontSize: 14,
    color: "#94a3b8",
    letterSpacing: 1,
    margin: 0,
  },
  title: {
    fontSize: 32,
    fontWeight: 800,
    margin: "4px 0 6px",
    color: "#f8fafc",
  },
  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
    margin: 0,
  },
  cardActive: {
    background: "#1e293b",
    border: "1px solid #334155",
    borderRadius: 14,
    padding: 20,
    marginBottom: 14,
    cursor: "pointer",
    transition: "transform 0.15s, border-color 0.15s",
    display: "block",
    textDecoration: "none",
    color: "inherit",
    WebkitTapHighlightColor: "transparent",
  },
  cardDisabled: {
    background: "#1e293b",
    border: "1px solid #334155",
    borderRadius: 14,
    padding: 20,
    marginBottom: 14,
    opacity: 0.4,
    cursor: "not-allowed",
    color: "inherit",
  },
  cardTop: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  icon: {
    fontSize: 32,
    lineHeight: 1,
  },
  nameRow: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 18,
    fontWeight: 700,
    color: "#f8fafc",
    margin: 0,
  },
  nameKo: {
    fontSize: 12,
    color: "#94a3b8",
    margin: "2px 0 0",
  },
  desc: {
    fontSize: 13,
    color: "#cbd5e1",
    margin: "0 0 14px",
    lineHeight: 1.5,
  },
  cardFoot: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  openBtn: {
    background: "#ef4444",
    color: "#fff",
    fontSize: 14,
    fontWeight: 600,
    padding: "8px 14px",
    borderRadius: 8,
    minHeight: 36,
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
  },
  badge: {
    background: "#334155",
    color: "#94a3b8",
    fontSize: 11,
    fontWeight: 600,
    padding: "4px 10px",
    borderRadius: 999,
    letterSpacing: 0.5,
  },
  footer: {
    textAlign: "center",
    fontSize: 12,
    color: "#64748b",
    marginTop: 32,
    padding: "16px 0 0",
    borderTop: "1px solid #1e293b",
  },
};

function AppCard({ app }) {
  if (app.status === "active") {
    return (
      <a
        href={app.url}
        target="_blank"
        rel="noopener noreferrer"
        style={styles.cardActive}
      >
        <div style={styles.cardTop}>
          <div style={styles.icon}>{app.icon}</div>
          <div style={styles.nameRow}>
            <p style={styles.name}>{app.name}</p>
            <p style={styles.nameKo}>{app.nameKo}</p>
          </div>
        </div>
        <p style={styles.desc}>{app.desc}</p>
        <div style={styles.cardFoot}>
          <span style={styles.openBtn}>열기 →</span>
        </div>
      </a>
    );
  }
  return (
    <div style={styles.cardDisabled}>
      <div style={styles.cardTop}>
        <div style={styles.icon}>{app.icon}</div>
        <div style={styles.nameRow}>
          <p style={styles.name}>{app.name}</p>
          <p style={styles.nameKo}>{app.nameKo}</p>
        </div>
      </div>
      <p style={styles.desc}>{app.desc}</p>
      <div style={styles.cardFoot}>
        <span style={styles.badge}>COMING SOON</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Head>
        <title>DSC Mannur App Hub</title>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />
        <meta name="description" content="DSC Mannur Chennai Plant App Hub" />
      </Head>
      <main style={styles.page}>
        <div style={styles.container}>
          <header style={styles.header}>
            <p style={styles.brand}>DSC MANNUR</p>
            <h1 style={styles.title}>App Hub</h1>
            <p style={styles.subtitle}>Chennai Plant Tools</p>
          </header>
          <section>
            {APPS.map((app) => (
              <AppCard key={app.name} app={app} />
            ))}
          </section>
          <footer style={styles.footer}>
            © 2026 DSC Mannur (P) Ltd.
          </footer>
        </div>
      </main>
    </>
  );
}
