import { useState, useEffect, useRef } from "react";
import { Home, ShoppingBag, Megaphone, FileText, Settings, Search, Bell, ChevronDown, ChevronRight, TrendingUp, TrendingDown, Filter, MoreHorizontal, ArrowLeft, ArrowRight, Eye, Printer, Check, X, Upload, Bold, Italic, Underline, List, Image, Menu, Package, BarChart3, Users, LogOut, Globe, Lock, User, Mail, Calendar, Clock, CreditCard, Truck, Hash, Building2, ChevronUp, Layers, Monitor, Hammer, FileClock, Shirt, Plus, Edit3, Trash2 } from "lucide-react";

const COLORS = {
  brand: "#22DB50",
  brandDark: "#1BC745",
  brandGradientEnd: "#3DDBB1",
  sidebarBg: "#111827",
  sidebarHover: "#1F2937",
  sidebarActive: "rgba(34,219,80,0.12)",
  pageBg: "#F6F6F7",
  cardBg: "#FFFFFF",
  textPrimary: "#111827",
  textSecondary: "#6B7280",
  textMuted: "#9CA3AF",
  border: "#E5E7EB",
  borderLight: "#F3F4F6",
  rowAlt: "#FAFAFA",
  error: "#EF4444",
  success: "#22C55E",
  warning: "#F59E0B",
};

/* ─── SHARED DATA ──────────────────────────────────────────── */
const kpiData = [
  { label: "Pedidos", value: "1.284", change: "+12,3%", up: true, sub: "últimos 30 dias", icon: ShoppingBag },
  { label: "Vendas (R$)", value: "R$ 487.920", change: "+8,7%", up: true, sub: "últimos 30 dias", icon: CreditCard },
  { label: "Itens Vendidos", value: "3.847", change: "-2,1%", up: false, sub: "últimos 30 dias", icon: Package },
  { label: "Ticket Médio", value: "R$ 379,92", change: "+5,4%", up: true, sub: "últimos 30 dias", icon: TrendingUp },
];

const recentOrders = [
  { id: "#48291", customer: "Ana Silva", date: "20/05/2026", status: "Entregue", paid: true, total: "R$ 459,90", items: 3, origin: "Site", store: "SP-01", delivery: "Sedex" },
  { id: "#48290", customer: "Carlos Mendes", date: "20/05/2026", status: "Em trânsito", paid: true, total: "R$ 1.230,00", items: 5, origin: "App", store: "RJ-02", delivery: "Transportadora" },
  { id: "#48289", customer: "Maria Oliveira", date: "19/05/2026", status: "Processando", paid: false, total: "R$ 89,90", items: 1, origin: "Site", store: "SP-01", delivery: "PAC" },
  { id: "#48288", customer: "João Santos", date: "19/05/2026", status: "Entregue", paid: true, total: "R$ 2.100,00", items: 8, origin: "Marketplace", store: "MG-01", delivery: "Retirada" },
  { id: "#48287", customer: "Lucia Ferreira", date: "19/05/2026", status: "Cancelado", paid: false, total: "R$ 349,90", items: 2, origin: "Site", store: "SP-01", delivery: "Sedex" },
  { id: "#48286", customer: "Pedro Costa", date: "18/05/2026", status: "Entregue", paid: true, total: "R$ 780,00", items: 4, origin: "App", store: "RJ-02", delivery: "PAC" },
  { id: "#48285", customer: "Fernanda Lima", date: "18/05/2026", status: "Em trânsito", paid: true, total: "R$ 156,50", items: 1, origin: "Site", store: "SP-01", delivery: "Sedex" },
];

const chartData = [
  { month: "Jan", orders: 820, revenue: 310 },
  { month: "Fev", orders: 940, revenue: 355 },
  { month: "Mar", orders: 1100, revenue: 420 },
  { month: "Abr", orders: 980, revenue: 390 },
  { month: "Mai", orders: 1284, revenue: 488 },
];

const navItems = [
  { icon: Home, label: "Início", id: "home" },
  { icon: Shirt, label: "Produtos", id: "products", children: ["Editar Produto", "Upload Imagens", "Ordenar Tamanhos", "Criar Coleção"] },
  { icon: Megaphone, label: "Marketing", id: "marketing", children: ["Nova Promoção", "Editar Promoção", "Produtos Agendados", "Criar Audiência", "Gerenciar Audiências"] },
  { icon: FileText, label: "Relatórios", id: "reports" },
  { icon: Monitor, label: "Suporte", id: "support" },
  { icon: FileClock, label: "Logs", id: "logs" },
  { icon: Hammer, label: "Construtor", id: "builder" },
  { icon: ShoppingBag, label: "Pedidos", id: "orders" },
];

const settingsNav = [
  { icon: Settings, label: "Configurações", id: "settings", children: ["Parâmetros", "Criar Usuário", "Gerenciar Usuários", "Criar Função", "Gerenciar Funções"] },
];

/* ─── STATUS BADGE ──────────────────────────────────────────── */
function StatusBadge({ status }) {
  const map = {
    "Entregue": { bg: "#ECFDF5", color: "#059669", dot: "#059669" },
    "Em trânsito": { bg: "#EFF6FF", color: "#2563EB", dot: "#2563EB" },
    "Processando": { bg: "#FFF7ED", color: "#D97706", dot: "#D97706" },
    "Cancelado": { bg: "#FEF2F2", color: "#DC2626", dot: "#DC2626" },
  };
  const s = map[status] || map["Processando"];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 10px", borderRadius: 20, background: s.bg, color: s.color, fontSize: 12, fontWeight: 500 }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot }} />
      {status}
    </span>
  );
}

/* ─── SIDEBAR (Desktop) ────────────────────────────────────── */
function Sidebar({ activeScreen, onNavigate }) {
  const [expanded, setExpanded] = useState({});
  const toggle = (id) => setExpanded(p => ({ ...p, [id]: !p[id] }));

  return (
    <div style={{
      width: 248, minHeight: "100vh", background: COLORS.sidebarBg, color: "#fff",
      display: "flex", flexDirection: "column", position: "fixed", left: 0, top: 0, zIndex: 100,
      fontFamily: "'DM Sans', sans-serif",
    }}>
      {/* Logo */}
      <div style={{ padding: "20px 20px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: `linear-gradient(135deg, ${COLORS.brand}, ${COLORS.brandGradientEnd})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 800, fontSize: 18, color: "#fff", fontFamily: "'Outfit', sans-serif",
        }}>A</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.02em" }}>Adapto</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: -1 }}>Admin Dashboard</div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.35)", padding: "8px 12px 6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Menu</div>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          const isOpen = expanded[item.id];
          const hasChildren = item.children?.length > 0;
          return (
            <div key={item.id}>
              <button onClick={() => { hasChildren ? toggle(item.id) : onNavigate(item.id); }} style={{
                width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 12px",
                borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13.5, fontWeight: 500,
                color: isActive ? "#fff" : "rgba(255,255,255,0.65)",
                background: isActive ? COLORS.sidebarActive : "transparent",
                borderLeft: isActive ? `3px solid ${COLORS.brand}` : "3px solid transparent",
                transition: "all 0.15s", fontFamily: "inherit",
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = COLORS.sidebarHover; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span style={{ flex: 1, textAlign: "left" }}>{item.label}</span>
                {hasChildren && <ChevronRight size={14} style={{ transform: isOpen ? "rotate(90deg)" : "none", transition: "transform 0.2s", opacity: 0.5 }} />}
              </button>
              {hasChildren && isOpen && (
                <div style={{ paddingLeft: 40, paddingBottom: 4 }}>
                  {item.children.map(ch => (
                    <button key={ch} onClick={() => onNavigate(item.id)} style={{
                      display: "block", width: "100%", textAlign: "left", padding: "6px 0",
                      color: "rgba(255,255,255,0.5)", fontSize: 12.5, background: "none", border: "none",
                      cursor: "pointer", fontFamily: "inherit",
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}
                    >{ch}</button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <div style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.35)", padding: "16px 12px 6px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Sistema</div>
        {settingsNav.map(item => {
          const Icon = item.icon;
          const isOpen = expanded[item.id];
          return (
            <div key={item.id}>
              <button onClick={() => toggle(item.id)} style={{
                width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 12px",
                borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13.5, fontWeight: 500,
                color: "rgba(255,255,255,0.65)", background: "transparent",
                borderLeft: "3px solid transparent", transition: "all 0.15s", fontFamily: "inherit",
              }}
              onMouseEnter={e => e.currentTarget.style.background = COLORS.sidebarHover}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span style={{ flex: 1, textAlign: "left" }}>{item.label}</span>
                <ChevronRight size={14} style={{ transform: isOpen ? "rotate(90deg)" : "none", transition: "transform 0.2s", opacity: 0.5 }} />
              </button>
              {isOpen && (
                <div style={{ paddingLeft: 40, paddingBottom: 4 }}>
                  {item.children.map(ch => (
                    <button key={ch} style={{
                      display: "block", width: "100%", textAlign: "left", padding: "6px 0",
                      color: "rgba(255,255,255,0.5)", fontSize: 12.5, background: "none", border: "none",
                      cursor: "pointer", fontFamily: "inherit",
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}
                    >{ch}</button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User */}
      <div style={{ padding: "12px 14px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg, #6366F1, #8B5CF6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600 }}>RA</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>Ricardo Alves</div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)" }}>Administrador</div>
        </div>
        <LogOut size={16} style={{ opacity: 0.4, cursor: "pointer" }} />
      </div>
    </div>
  );
}

/* ─── HEADER (Desktop) ─────────────────────────────────────── */
function Header({ title, breadcrumb }) {
  return (
    <div style={{
      height: 60, background: "#fff", borderBottom: `1px solid ${COLORS.border}`,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 28px", position: "sticky", top: 0, zIndex: 50,
    }}>
      <div>
        <div style={{ fontSize: 12, color: COLORS.textMuted, display: "flex", alignItems: "center", gap: 4 }}>
          <span>Adapto</span><ChevronRight size={12} /><span style={{ color: COLORS.textSecondary }}>{breadcrumb || title}</span>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8, padding: "7px 14px",
          borderRadius: 8, border: `1px solid ${COLORS.border}`, background: COLORS.pageBg, width: 260,
        }}>
          <Search size={15} color={COLORS.textMuted} />
          <span style={{ fontSize: 13, color: COLORS.textMuted }}>Buscar...</span>
        </div>
        <div style={{ position: "relative" }}>
          <Bell size={20} color={COLORS.textSecondary} style={{ cursor: "pointer" }} />
          <div style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, borderRadius: "50%", background: COLORS.error, border: "2px solid #fff" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 8px 4px 4px", borderRadius: 8, cursor: "pointer" }}>
          <Globe size={16} color={COLORS.textMuted} />
          <span style={{ fontSize: 12, color: COLORS.textSecondary, fontWeight: 500 }}>PT-BR</span>
        </div>
      </div>
    </div>
  );
}

/* ─── KPI CARD ──────────────────────────────────────────────── */
function KPICard({ data, animate, delay = 0 }) {
  const Icon = data.icon;
  return (
    <div style={{
      background: "#fff", borderRadius: 12, padding: 22, border: `1px solid ${COLORS.border}`,
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
      opacity: animate ? 1 : 0, transform: animate ? "translateY(0)" : "translateY(12px)",
      transition: `all 0.4s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <span style={{ fontSize: 13, color: COLORS.textSecondary, fontWeight: 500 }}>{data.label}</span>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: `${COLORS.brand}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={18} color={COLORS.brand} strokeWidth={1.8} />
        </div>
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, color: COLORS.textPrimary, letterSpacing: "-0.02em", marginBottom: 6, fontFamily: "'Outfit', sans-serif" }}>{data.value}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {data.up ? <TrendingUp size={14} color={COLORS.success} /> : <TrendingDown size={14} color={COLORS.error} />}
        <span style={{ fontSize: 12, fontWeight: 600, color: data.up ? COLORS.success : COLORS.error }}>{data.change}</span>
        <span style={{ fontSize: 12, color: COLORS.textMuted, marginLeft: 2 }}>{data.sub}</span>
      </div>
    </div>
  );
}

/* ─── MINI CHART (SVG Bar) ─────────────────────────────────── */
function MiniChart({ animate }) {
  const maxOrders = Math.max(...chartData.map(d => d.orders));
  const barW = 48, gap = 20, h = 220;
  const totalW = chartData.length * (barW + gap) - gap;
  return (
    <div style={{
      background: "#fff", borderRadius: 12, padding: 24, border: `1px solid ${COLORS.border}`,
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
      opacity: animate ? 1 : 0, transform: animate ? "translateY(0)" : "translateY(12px)",
      transition: "all 0.5s cubic-bezier(0.16,1,0.3,1) 300ms",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.textPrimary }}>Pedidos por Mês</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>Últimos 5 meses</div>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: COLORS.textMuted }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: COLORS.brand }} /> Pedidos
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: COLORS.textMuted }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: "#818CF8" }} /> Receita (k)
          </span>
        </div>
      </div>
      <svg viewBox={`0 0 ${totalW + 40} ${h + 30}`} style={{ width: "100%", height: 250 }}>
        {chartData.map((d, i) => {
          const barH = (d.orders / maxOrders) * h;
          const revH = (d.revenue / 500) * h;
          const x = i * (barW + gap) + 20;
          return (
            <g key={i}>
              <rect x={x} y={h - barH} width={barW / 2 - 2} height={barH} rx={4} fill={COLORS.brand} opacity={0.85}>
                {animate && <animate attributeName="height" from="0" to={barH} dur="0.6s" begin={`${i * 0.1}s`} fill="freeze" />}
                {animate && <animate attributeName="y" from={h} to={h - barH} dur="0.6s" begin={`${i * 0.1}s`} fill="freeze" />}
              </rect>
              <rect x={x + barW / 2 + 2} y={h - revH} width={barW / 2 - 2} height={revH} rx={4} fill="#818CF8" opacity={0.7}>
                {animate && <animate attributeName="height" from="0" to={revH} dur="0.6s" begin={`${i * 0.1 + 0.05}s`} fill="freeze" />}
                {animate && <animate attributeName="y" from={h} to={h - revH} dur="0.6s" begin={`${i * 0.1 + 0.05}s`} fill="freeze" />}
              </rect>
              <text x={x + barW / 2} y={h + 18} textAnchor="middle" style={{ fontSize: 11, fill: COLORS.textMuted, fontFamily: "'DM Sans', sans-serif" }}>{d.month}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ─── ORDERS TABLE (Desktop) ───────────────────────────────── */
function OrdersTable({ orders, compact }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
            {["", "Pedido", "Cliente", "Data", "Status", "Pago", "Total", ...(compact ? [] : ["Itens", "Origem", "Loja", "Entrega"])].map((h, i) => (
              <th key={i} style={{ padding: "10px 12px", textAlign: "left", fontSize: 12, fontWeight: 600, color: COLORS.textMuted, whiteSpace: "nowrap" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {orders.map((o, i) => (
            <tr key={i} style={{ borderBottom: `1px solid ${COLORS.borderLight}`, background: i % 2 === 1 ? COLORS.rowAlt : "#fff" }}>
              <td style={{ padding: "10px 12px", display: "flex", gap: 4 }}>
                <button style={{ width: 28, height: 28, borderRadius: 6, background: `${COLORS.brand}14`, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Eye size={14} color={COLORS.brand} />
                </button>
              </td>
              <td style={{ padding: "10px 12px", fontWeight: 600, color: COLORS.textPrimary }}>{o.id}</td>
              <td style={{ padding: "10px 12px", color: COLORS.textPrimary }}>{o.customer}</td>
              <td style={{ padding: "10px 12px", color: COLORS.textSecondary }}>{o.date}</td>
              <td style={{ padding: "10px 12px" }}><StatusBadge status={o.status} /></td>
              <td style={{ padding: "10px 12px" }}>
                {o.paid ? <Check size={16} color={COLORS.success} /> : <X size={16} color={COLORS.error} />}
              </td>
              <td style={{ padding: "10px 12px", fontWeight: 600, color: COLORS.textPrimary }}>{o.total}</td>
              {!compact && <>
                <td style={{ padding: "10px 12px", color: COLORS.textSecondary }}>{o.items}</td>
                <td style={{ padding: "10px 12px", color: COLORS.textSecondary }}>{o.origin}</td>
                <td style={{ padding: "10px 12px", color: COLORS.textSecondary }}>{o.store}</td>
                <td style={{ padding: "10px 12px", color: COLORS.textSecondary }}>{o.delivery}</td>
              </>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ─── PAGINATION ───────────────────────────────────────────── */
function Pagination() {
  const [page, setPage] = useState(1);
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0 4px", fontSize: 13 }}>
      <span style={{ color: COLORS.textMuted }}>Mostrando 1-7 de 1.284 resultados</span>
      <div style={{ display: "flex", gap: 4 }}>
        {["←", 1, 2, 3, "...", 184, "→"].map((p, i) => (
          <button key={i} onClick={() => typeof p === "number" && setPage(p)} style={{
            minWidth: 32, height: 32, borderRadius: 6, border: `1px solid ${p === page ? COLORS.brand : COLORS.border}`,
            background: p === page ? COLORS.brand : "#fff", color: p === page ? "#fff" : COLORS.textSecondary,
            fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "inherit",
          }}>{p}</button>
        ))}
      </div>
    </div>
  );
}

/* ─── SCREEN: HOME DASHBOARD (Desktop) ─────────────────────── */
function HomeScreen() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);
  return (
    <div style={{ padding: "24px 28px" }}>
      {/* Inline filters */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: COLORS.textPrimary, margin: 0, fontFamily: "'Outfit', sans-serif" }}>Painel de Controle</h1>
          <p style={{ fontSize: 13, color: COLORS.textMuted, margin: "4px 0 0" }}>Resumo geral da loja — últimos 30 dias</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: "#fff", fontSize: 13, cursor: "pointer", color: COLORS.textSecondary, fontFamily: "inherit" }}>
            <Calendar size={14} /> 01/05 - 20/05/2026 <ChevronDown size={14} />
          </button>
          <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: "#fff", fontSize: 13, cursor: "pointer", color: COLORS.textSecondary, fontFamily: "inherit" }}>
            <Building2 size={14} /> Todas as Lojas <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {kpiData.map((d, i) => <KPICard key={i} data={d} animate={animate} delay={i * 80} />)}
      </div>

      {/* Chart + Last orders */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <MiniChart animate={animate} />
        <div style={{
          background: "#fff", borderRadius: 12, padding: 24, border: `1px solid ${COLORS.border}`,
          boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          opacity: animate ? 1 : 0, transform: animate ? "translateY(0)" : "translateY(12px)",
          transition: "all 0.5s cubic-bezier(0.16,1,0.3,1) 400ms",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.textPrimary }}>Últimos Pedidos</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>Atualizados em tempo real</div>
            </div>
            <button style={{ fontSize: 12, color: COLORS.brand, fontWeight: 600, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>Ver todos →</button>
          </div>
          <OrdersTable orders={recentOrders.slice(0, 5)} compact />
        </div>
      </div>
    </div>
  );
}

/* ─── SCREEN: ORDERS REPORT (Desktop) ─────────────────────── */
function OrdersReportScreen() {
  const [search, setSearch] = useState("");
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);
  const tabs = ["Clientes", "Pedidos", "Estoque", "Produtos", "Carrinhos", "Leads"];
  const [activeTab, setActiveTab] = useState("Pedidos");
  return (
    <div style={{ padding: "24px 28px", opacity: animate ? 1 : 0, transition: "opacity 0.3s" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: COLORS.textPrimary, margin: 0, fontFamily: "'Outfit', sans-serif" }}>Relatórios</h1>
        <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 8, background: COLORS.brand, color: "#fff", border: "none", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
          <FileText size={14} /> Exportar
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 20, borderBottom: `1px solid ${COLORS.border}`, paddingBottom: 0 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{
            padding: "10px 16px", fontSize: 13, fontWeight: 500, border: "none", cursor: "pointer",
            borderBottom: `2px solid ${t === activeTab ? COLORS.brand : "transparent"}`,
            color: t === activeTab ? COLORS.brand : COLORS.textSecondary,
            background: "none", marginBottom: -1, fontFamily: "inherit",
          }}>{t}</button>
        ))}
      </div>

      {/* Filter bar */}
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 16, marginBottom: 16, display: "flex", gap: 12, alignItems: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: COLORS.pageBg }}>
          <Search size={15} color={COLORS.textMuted} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por pedido, cliente..." style={{ border: "none", outline: "none", background: "none", fontSize: 13, flex: 1, fontFamily: "inherit", color: COLORS.textPrimary }} />
        </div>
        <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: "#fff", fontSize: 13, cursor: "pointer", color: COLORS.textSecondary, fontFamily: "inherit" }}>
          <Calendar size={14} /> Data <ChevronDown size={14} />
        </button>
        <button style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: "#fff", fontSize: 13, cursor: "pointer", color: COLORS.textSecondary, fontFamily: "inherit" }}>
          <Filter size={14} /> Filtros <ChevronDown size={14} />
        </button>
      </div>

      {/* Table */}
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <OrdersTable orders={recentOrders} />
        <div style={{ padding: "0 16px" }}><Pagination /></div>
      </div>
    </div>
  );
}

/* ─── SCREEN: CREATE FORM (Desktop) ────────────────────────── */
function CreateFormScreen() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);
  const InputField = ({ label, placeholder, type = "text", half }) => (
    <div style={{ flex: half ? "1 1 calc(50% - 8px)" : "1 1 100%" }}>
      <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: COLORS.textPrimary, marginBottom: 6 }}>{label}</label>
      <input type={type} placeholder={placeholder} style={{
        width: "100%", padding: "10px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`,
        fontSize: 13, outline: "none", fontFamily: "inherit", boxSizing: "border-box", color: COLORS.textPrimary, background: "#fff",
      }} />
    </div>
  );
  return (
    <div style={{ padding: "24px 28px", maxWidth: 860, margin: "0 auto", opacity: animate ? 1 : 0, transition: "opacity 0.3s" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: COLORS.textPrimary, margin: 0, fontFamily: "'Outfit', sans-serif" }}>Nova Promoção</h1>
          <p style={{ fontSize: 13, color: COLORS.textMuted, margin: "4px 0 0" }}>Marketing → Nova Promoção</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{ padding: "9px 18px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: "#fff", fontSize: 13, fontWeight: 500, cursor: "pointer", color: COLORS.textSecondary, fontFamily: "inherit" }}>Cancelar</button>
          <button style={{ padding: "9px 18px", borderRadius: 8, border: "none", background: COLORS.brand, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Salvar Promoção</button>
        </div>
      </div>

      {/* Form Card */}
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 28, boxShadow: "0 1px 3px rgba(0,0,0,0.06)", marginBottom: 16 }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, color: COLORS.textPrimary, margin: "0 0 20px" }}>Informações Básicas</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <InputField label="Nome da Promoção" placeholder="Ex: Black Friday 2026" />
          <InputField label="Data de Início" placeholder="DD/MM/AAAA" type="date" half />
          <InputField label="Data de Término" placeholder="DD/MM/AAAA" type="date" half />
          <InputField label="Tipo de Desconto" placeholder="Porcentagem" half />
          <InputField label="Valor do Desconto" placeholder="Ex: 15%" half />
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 28, boxShadow: "0 1px 3px rgba(0,0,0,0.06)", marginBottom: 16 }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, color: COLORS.textPrimary, margin: "0 0 20px" }}>Descrição</h2>
        {/* Rich text toolbar */}
        <div style={{ display: "flex", gap: 2, padding: "8px 8px", borderRadius: "8px 8px 0 0", border: `1px solid ${COLORS.border}`, borderBottom: "none", background: COLORS.pageBg }}>
          {[Bold, Italic, Underline, List, Image].map((Icon, i) => (
            <button key={i} style={{ width: 32, height: 32, borderRadius: 6, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={16} color={COLORS.textSecondary} />
            </button>
          ))}
        </div>
        <textarea placeholder="Descreva os detalhes da promoção..." rows={5} style={{
          width: "100%", padding: 12, borderRadius: "0 0 8px 8px", border: `1px solid ${COLORS.border}`,
          fontSize: 13, outline: "none", fontFamily: "inherit", resize: "vertical", boxSizing: "border-box", color: COLORS.textPrimary,
        }} />
      </div>

      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 28, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, color: COLORS.textPrimary, margin: "0 0 20px" }}>Imagem da Promoção</h2>
        <div style={{
          border: `2px dashed ${COLORS.border}`, borderRadius: 12, padding: "40px 20px",
          textAlign: "center", cursor: "pointer", background: COLORS.pageBg,
        }}>
          <Upload size={32} color={COLORS.textMuted} style={{ marginBottom: 8 }} />
          <div style={{ fontSize: 14, fontWeight: 500, color: COLORS.textPrimary }}>Clique para fazer upload</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>JPG, PNG ou WEBP • Máx 1MB</div>
        </div>
      </div>
    </div>
  );
}

/* ─── SCREEN: LOGIN (Desktop) ──────────────────────────────── */
function LoginScreen() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);
  return (
    <div style={{
      minHeight: "100vh", display: "flex", fontFamily: "'DM Sans', sans-serif",
    }}>
      {/* Left visual panel */}
      <div style={{
        flex: 1, background: COLORS.sidebarBg, display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center", padding: 60, position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "20%", left: "10%", width: 300, height: 300,
          borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.brand}20, transparent)`,
          filter: "blur(80px)",
        }} />
        <div style={{
          position: "absolute", bottom: "15%", right: "5%", width: 200, height: 200,
          borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.brandGradientEnd}20, transparent)`,
          filter: "blur(60px)",
        }} />
        <div style={{
          width: 72, height: 72, borderRadius: 20,
          background: `linear-gradient(135deg, ${COLORS.brand}, ${COLORS.brandGradientEnd})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 800, fontSize: 32, color: "#fff", marginBottom: 24, fontFamily: "'Outfit', sans-serif",
          opacity: animate ? 1 : 0, transform: animate ? "scale(1)" : "scale(0.8)", transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)",
        }}>A</div>
        <h2 style={{
          fontSize: 28, fontWeight: 700, color: "#fff", marginBottom: 8, fontFamily: "'Outfit', sans-serif",
          opacity: animate ? 1 : 0, transform: animate ? "translateY(0)" : "translateY(12px)", transition: "all 0.5s ease 0.15s",
        }}>Adapto Admin</h2>
        <p style={{
          fontSize: 15, color: "rgba(255,255,255,0.5)", maxWidth: 280, textAlign: "center", lineHeight: 1.6,
          opacity: animate ? 1 : 0, transform: animate ? "translateY(0)" : "translateY(12px)", transition: "all 0.5s ease 0.25s",
        }}>Gerencie sua loja com inteligência. Pedidos, produtos e relatórios em um só lugar.</p>
      </div>

      {/* Right form panel */}
      <div style={{
        width: 480, display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 50px",
        background: "#fff",
        opacity: animate ? 1 : 0, transition: "opacity 0.4s ease 0.2s",
      }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: COLORS.textPrimary, marginBottom: 4, fontFamily: "'Outfit', sans-serif" }}>Bem-vindo de volta</h1>
        <p style={{ fontSize: 14, color: COLORS.textMuted, marginBottom: 32 }}>Entre com suas credenciais para continuar</p>

        <label style={{ fontSize: 13, fontWeight: 500, color: COLORS.textPrimary, marginBottom: 6, display: "block" }}>E-mail</label>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "11px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, marginBottom: 18 }}>
          <Mail size={16} color={COLORS.textMuted} />
          <input placeholder="seuemail@adapto.com" style={{ border: "none", outline: "none", fontSize: 14, flex: 1, fontFamily: "inherit", color: COLORS.textPrimary }} />
        </div>

        <label style={{ fontSize: 13, fontWeight: 500, color: COLORS.textPrimary, marginBottom: 6, display: "block" }}>Senha</label>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "11px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, marginBottom: 10 }}>
          <Lock size={16} color={COLORS.textMuted} />
          <input type="password" placeholder="••••••••" style={{ border: "none", outline: "none", fontSize: 14, flex: 1, fontFamily: "inherit" }} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: COLORS.textSecondary, cursor: "pointer" }}>
            <input type="checkbox" /> Lembrar de mim
          </label>
          <a href="#" style={{ fontSize: 13, color: COLORS.brand, fontWeight: 500, textDecoration: "none" }}>Esqueci a senha</a>
        </div>

        <button style={{
          width: "100%", padding: "12px 0", borderRadius: 8, border: "none",
          background: COLORS.brand, color: "#fff", fontSize: 15, fontWeight: 600,
          cursor: "pointer", fontFamily: "inherit", marginBottom: 16,
        }}>Entrar</button>

        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          <button style={{ padding: "6px 12px", borderRadius: 6, border: `1px solid ${COLORS.brand}`, background: "none", fontSize: 12, fontWeight: 600, color: COLORS.brand, cursor: "pointer", fontFamily: "inherit" }}>PT-BR</button>
          <button style={{ padding: "6px 12px", borderRadius: 6, border: `1px solid ${COLORS.border}`, background: "none", fontSize: 12, fontWeight: 500, color: COLORS.textMuted, cursor: "pointer", fontFamily: "inherit" }}>ES</button>
        </div>
      </div>
    </div>
  );
}

/* ─── MOBILE SCREENS ──────────────────────────────────────── */
function MobileBottomNav({ activeTab, onTab }) {
  const tabs = [
    { icon: Home, label: "Início", id: "home" },
    { icon: Package, label: "Produtos", id: "products" },
    { icon: Megaphone, label: "Marketing", id: "marketing" },
    { icon: FileText, label: "Relatórios", id: "reports" },
    { icon: MoreHorizontal, label: "Mais", id: "more" },
  ];
  return (
    <div style={{
      display: "flex", justifyContent: "space-around", alignItems: "center", height: 64,
      borderTop: `1px solid ${COLORS.border}`, background: "#fff", paddingBottom: 8,
    }}>
      {tabs.map(t => {
        const Icon = t.icon;
        const active = activeTab === t.id;
        return (
          <button key={t.id} onClick={() => onTab(t.id)} style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
            background: "none", border: "none", cursor: "pointer", padding: "4px 12px", fontFamily: "inherit",
          }}>
            <Icon size={20} color={active ? COLORS.brand : COLORS.textMuted} strokeWidth={active ? 2.2 : 1.8} />
            <span style={{ fontSize: 10, fontWeight: active ? 600 : 400, color: active ? COLORS.brand : COLORS.textMuted }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function MobileHome() {
  return (
    <div style={{ padding: 16, paddingBottom: 80 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 13, color: COLORS.textMuted }}>Olá, Ricardo 👋</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.textPrimary, fontFamily: "'Outfit', sans-serif" }}>Painel de Controle</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ position: "relative" }}>
            <Bell size={20} color={COLORS.textSecondary} />
            <div style={{ position: "absolute", top: -2, right: -2, width: 7, height: 7, borderRadius: "50%", background: COLORS.error }} />
          </div>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #6366F1, #8B5CF6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: "#fff" }}>RA</div>
        </div>
      </div>

      {/* KPI 2x2 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
        {kpiData.map((d, i) => {
          const Icon = d.icon;
          return (
            <div key={i} style={{ background: "#fff", borderRadius: 12, padding: 14, border: `1px solid ${COLORS.border}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 11, color: COLORS.textMuted, fontWeight: 500 }}>{d.label}</span>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: `${COLORS.brand}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={14} color={COLORS.brand} />
                </div>
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.textPrimary, fontFamily: "'Outfit', sans-serif" }}>{d.value}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 3, marginTop: 4 }}>
                {d.up ? <TrendingUp size={11} color={COLORS.success} /> : <TrendingDown size={11} color={COLORS.error} />}
                <span style={{ fontSize: 11, fontWeight: 600, color: d.up ? COLORS.success : COLORS.error }}>{d.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart */}
      <div style={{ background: "#fff", borderRadius: 12, padding: 16, border: `1px solid ${COLORS.border}`, marginBottom: 20 }}>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Pedidos por Mês</div>
        <svg viewBox="0 0 320 140" style={{ width: "100%", height: 140 }}>
          {chartData.map((d, i) => {
            const maxO = Math.max(...chartData.map(c => c.orders));
            const barH = (d.orders / maxO) * 110;
            const x = i * 62 + 10;
            return (
              <g key={i}>
                <rect x={x} y={110 - barH} width={36} height={barH} rx={6} fill={COLORS.brand} opacity={0.8} />
                <text x={x + 18} y={128} textAnchor="middle" style={{ fontSize: 10, fill: COLORS.textMuted }}>{d.month}</text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Last orders */}
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Últimos Pedidos</div>
      {recentOrders.slice(0, 4).map((o, i) => (
        <div key={i} style={{ background: "#fff", borderRadius: 12, padding: 14, border: `1px solid ${COLORS.border}`, marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textPrimary }}>{o.customer}</div>
            <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>{o.id} • {o.date}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textPrimary }}>{o.total}</div>
            <StatusBadge status={o.status} />
          </div>
        </div>
      ))}
    </div>
  );
}

function MobileOrdersList({ onSelect }) {
  return (
    <div style={{ padding: 16, paddingBottom: 80 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "'Outfit', sans-serif" }}>Pedidos</div>
        <button style={{ display: "flex", alignItems: "center", gap: 4, padding: "7px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: "#fff", fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
          <Filter size={14} /> Filtros
        </button>
      </div>
      {/* Search */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 10, border: `1px solid ${COLORS.border}`, background: "#fff", marginBottom: 14 }}>
        <Search size={16} color={COLORS.textMuted} />
        <input placeholder="Buscar pedido..." style={{ border: "none", outline: "none", fontSize: 13, flex: 1, fontFamily: "inherit" }} />
      </div>
      {recentOrders.map((o, i) => (
        <div key={i} onClick={() => onSelect(o)} style={{
          background: "#fff", borderRadius: 12, padding: 16, border: `1px solid ${COLORS.border}`,
          marginBottom: 8, cursor: "pointer",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: COLORS.textPrimary }}>{o.customer}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>{o.id} • {o.date}</div>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.textPrimary }}>{o.total}</div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <StatusBadge status={o.status} />
            <span style={{ fontSize: 11, color: COLORS.textMuted }}>{o.items} itens</span>
            <span style={{ fontSize: 11, color: COLORS.textMuted }}>•</span>
            <span style={{ fontSize: 11, color: COLORS.textMuted }}>{o.origin}</span>
            <span style={{ fontSize: 11, color: COLORS.textMuted }}>•</span>
            {o.paid ? <span style={{ fontSize: 11, color: COLORS.success, fontWeight: 500 }}>Pago</span> : <span style={{ fontSize: 11, color: COLORS.error, fontWeight: 500 }}>Pendente</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

function MobileOrderDetail({ order, onBack }) {
  if (!order) return null;
  const fields = [
    { label: "Número", value: order.id },
    { label: "Data", value: order.date },
    { label: "Origem", value: order.origin },
    { label: "Loja", value: order.store },
    { label: "Entrega", value: order.delivery },
    { label: "Itens", value: `${order.items} produtos` },
    { label: "Pago", value: order.paid ? "Sim" : "Não" },
    { label: "Total", value: order.total },
  ];
  return (
    <div style={{ minHeight: "100%", background: COLORS.pageBg }}>
      {/* Sheet header */}
      <div style={{ background: "#fff", padding: "14px 16px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}><ArrowLeft size={20} color={COLORS.textPrimary} /></button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 700, fontFamily: "'Outfit', sans-serif" }}>Pedido {order.id}</div>
          <div style={{ fontSize: 12, color: COLORS.textMuted }}>{order.customer}</div>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div style={{ padding: 16, paddingBottom: 80 }}>
        <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
          {fields.map((f, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "13px 16px", borderBottom: i < fields.length - 1 ? `1px solid ${COLORS.borderLight}` : "none" }}>
              <span style={{ fontSize: 13, color: COLORS.textMuted }}>{f.label}</span>
              <span style={{ fontSize: 13, fontWeight: 500, color: COLORS.textPrimary }}>{f.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileMore() {
  const items = [
    { icon: Monitor, label: "Suporte" },
    { icon: FileClock, label: "Logs" },
    { icon: Hammer, label: "Construtor" },
    { icon: ShoppingBag, label: "Pedidos" },
    { icon: Settings, label: "Configurações" },
    { icon: Users, label: "Usuários" },
    { icon: Globe, label: "Idioma" },
    { icon: LogOut, label: "Sair", color: COLORS.error },
  ];
  return (
    <div style={{ padding: 16, paddingBottom: 80 }}>
      <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, fontFamily: "'Outfit', sans-serif" }}>Mais</div>
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <button key={i} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
              borderBottom: i < items.length - 1 ? `1px solid ${COLORS.borderLight}` : "none",
              background: "none", border: "none", cursor: "pointer", fontFamily: "inherit",
            }}>
              <Icon size={18} color={item.color || COLORS.textSecondary} />
              <span style={{ fontSize: 14, color: item.color || COLORS.textPrimary, fontWeight: 500 }}>{item.label}</span>
              <ChevronRight size={16} color={COLORS.textMuted} style={{ marginLeft: "auto" }} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── DESIGN SYSTEM PAGE ──────────────────────────────────── */
function DesignSystemScreen() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);
  const Swatch = ({ color, label }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ width: 40, height: 40, borderRadius: 8, background: color, border: `1px solid ${COLORS.border}` }} />
      <div>
        <div style={{ fontSize: 13, fontWeight: 500 }}>{label}</div>
        <div style={{ fontSize: 11, color: COLORS.textMuted }}>{color}</div>
      </div>
    </div>
  );
  return (
    <div style={{ padding: "24px 28px", opacity: animate ? 1 : 0, transition: "opacity 0.3s" }}>
      <h1 style={{ fontSize: 22, fontWeight: 700, margin: "0 0 24px", fontFamily: "'Outfit', sans-serif" }}>Design System — Adapto</h1>

      {/* Colors */}
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 24, marginBottom: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, margin: "0 0 16px" }}>Cores</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          <Swatch color={COLORS.brand} label="Brand Green" />
          <Swatch color={COLORS.brandGradientEnd} label="Brand Teal" />
          <Swatch color={COLORS.sidebarBg} label="Sidebar Dark" />
          <Swatch color={COLORS.pageBg} label="Page Background" />
          <Swatch color={COLORS.textPrimary} label="Text Primary" />
          <Swatch color={COLORS.textSecondary} label="Text Secondary" />
          <Swatch color={COLORS.textMuted} label="Text Muted" />
          <Swatch color={COLORS.border} label="Border" />
          <Swatch color={COLORS.error} label="Error / Destructive" />
          <Swatch color={COLORS.success} label="Success" />
          <Swatch color={COLORS.warning} label="Warning" />
          <Swatch color={COLORS.rowAlt} label="Row Alternate" />
        </div>
      </div>

      {/* Typography */}
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 24, marginBottom: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, margin: "0 0 16px" }}>Tipografia — Outfit + DM Sans</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div><span style={{ fontSize: 24, fontWeight: 700, fontFamily: "'Outfit', sans-serif" }}>Page Title — 24px / 700</span></div>
          <div><span style={{ fontSize: 16, fontWeight: 600 }}>Section Title — 16px / 600</span></div>
          <div><span style={{ fontSize: 14 }}>Body Text — 14px / 400</span></div>
          <div><span style={{ fontSize: 12, color: COLORS.textMuted }}>Caption — 12px / 400</span></div>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 24, marginBottom: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, margin: "0 0 16px" }}>Botões</h2>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button style={{ padding: "10px 20px", borderRadius: 8, border: "none", background: COLORS.brand, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Primário</button>
          <button style={{ padding: "10px 20px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: "#fff", color: COLORS.textPrimary, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Secundário</button>
          <button style={{ padding: "10px 20px", borderRadius: 8, border: "none", background: COLORS.error, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Destrutivo</button>
          <button style={{ padding: "10px 20px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: COLORS.pageBg, color: COLORS.textMuted, fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Desabilitado</button>
        </div>
      </div>

      {/* Card Variants */}
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 24, marginBottom: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, margin: "0 0 16px" }}>Cards</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 8 }}>KPI Card</div>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Outfit', sans-serif" }}>1.284</div>
            <div style={{ display: "flex", alignItems: "center", gap: 3, marginTop: 4 }}>
              <TrendingUp size={12} color={COLORS.success} /><span style={{ fontSize: 12, fontWeight: 600, color: COLORS.success }}>+12.3%</span>
            </div>
          </div>
          <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20 }}>
            <div style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 8 }}>Content Card</div>
            <div style={{ fontSize: 14 }}>Standard card with content and sections.</div>
          </div>
          <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 20, background: COLORS.pageBg }}>
            <div style={{ fontSize: 13, color: COLORS.textMuted, marginBottom: 8 }}>Subtle Card</div>
            <div style={{ fontSize: 14 }}>Used for secondary information.</div>
          </div>
        </div>
      </div>

      {/* Form Inputs */}
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 24, marginBottom: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, margin: "0 0 16px" }}>Inputs</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Text Input</label>
            <input placeholder="Placeholder..." style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 13, fontFamily: "inherit", boxSizing: "border-box" }} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Search Input</label>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}` }}>
              <Search size={14} color={COLORS.textMuted} />
              <input placeholder="Buscar..." style={{ border: "none", outline: "none", fontSize: 13, flex: 1, fontFamily: "inherit" }} />
            </div>
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Select</label>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}` }}>
              <span style={{ fontSize: 13, color: COLORS.textMuted }}>Selecionar...</span>
              <ChevronDown size={14} color={COLORS.textMuted} />
            </div>
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Textarea</label>
            <textarea placeholder="Escreva aqui..." rows={2} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 13, fontFamily: "inherit", resize: "none", boxSizing: "border-box" }} />
          </div>
        </div>
      </div>

      {/* Table Row */}
      <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, margin: "0 0 16px" }}>Tabela — Linhas</h2>
        <div style={{ border: `1px solid ${COLORS.border}`, borderRadius: 8, overflow: "hidden" }}>
          <OrdersTable orders={recentOrders.slice(0, 3)} compact />
        </div>
      </div>
    </div>
  );
}

/* ─── MAIN APP ─────────────────────────────────────────────── */
export default function AdaptoAdmin() {
  const [screen, setScreen] = useState("home");
  const [mobileTab, setMobileTab] = useState("home");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [viewMode, setViewMode] = useState("desktop"); // desktop | mobile

  const desktopScreens = {
    home: <HomeScreen />,
    orders: <OrdersReportScreen />,
    reports: <OrdersReportScreen />,
    form: <CreateFormScreen />,
    login: <LoginScreen />,
    designsystem: <DesignSystemScreen />,
  };

  const mobileScreens = {
    home: <MobileHome />,
    products: <MobileOrdersList onSelect={o => { setSelectedOrder(o); setMobileTab("detail"); }} />,
    marketing: <MobileMore />,
    reports: <MobileOrdersList onSelect={o => { setSelectedOrder(o); setMobileTab("detail"); }} />,
    more: <MobileMore />,
    detail: <MobileOrderDetail order={selectedOrder} onBack={() => setMobileTab("reports")} />,
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: COLORS.textPrimary, background: COLORS.pageBg, minHeight: "100vh" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* Screen Nav */}
      <div style={{
        position: "fixed", top: 12, left: "50%", transform: "translateX(-50%)", zIndex: 200,
        display: "flex", gap: 4, padding: 4, borderRadius: 12, background: "rgba(17,24,39,0.92)",
        backdropFilter: "blur(12px)", boxShadow: "0 4px 24px rgba(0,0,0,0.25)",
      }}>
        {[
          { id: "desktop", label: "Desktop" },
          { id: "mobile", label: "Mobile" },
        ].map(v => (
          <button key={v.id} onClick={() => setViewMode(v.id)} style={{
            padding: "7px 16px", borderRadius: 8, border: "none", fontSize: 12, fontWeight: 600,
            background: viewMode === v.id ? COLORS.brand : "transparent",
            color: viewMode === v.id ? "#fff" : "rgba(255,255,255,0.55)",
            cursor: "pointer", fontFamily: "inherit",
          }}>{v.label}</button>
        ))}
        <div style={{ width: 1, background: "rgba(255,255,255,0.15)", margin: "4px 2px" }} />
        {viewMode === "desktop" ? (
          [
            { id: "home", label: "Dashboard" },
            { id: "orders", label: "Relatórios" },
            { id: "form", label: "Formulário" },
            { id: "login", label: "Login" },
            { id: "designsystem", label: "Design System" },
          ].map(s => (
            <button key={s.id} onClick={() => setScreen(s.id)} style={{
              padding: "7px 12px", borderRadius: 8, border: "none", fontSize: 11, fontWeight: 500,
              background: screen === s.id && viewMode === "desktop" ? "rgba(255,255,255,0.12)" : "transparent",
              color: screen === s.id && viewMode === "desktop" ? "#fff" : "rgba(255,255,255,0.45)",
              cursor: "pointer", fontFamily: "inherit",
            }}>{s.label}</button>
          ))
        ) : (
          [
            { id: "home", label: "Home" },
            { id: "reports", label: "Pedidos" },
            { id: "more", label: "Mais" },
          ].map(s => (
            <button key={s.id} onClick={() => setMobileTab(s.id)} style={{
              padding: "7px 12px", borderRadius: 8, border: "none", fontSize: 11, fontWeight: 500,
              background: mobileTab === s.id && viewMode === "mobile" ? "rgba(255,255,255,0.12)" : "transparent",
              color: mobileTab === s.id && viewMode === "mobile" ? "#fff" : "rgba(255,255,255,0.45)",
              cursor: "pointer", fontFamily: "inherit",
            }}>{s.label}</button>
          ))
        )}
      </div>

      {/* Desktop View */}
      {viewMode === "desktop" && (
        screen === "login" ? <LoginScreen /> : (
          <div style={{ display: "flex" }}>
            <Sidebar activeScreen={screen} onNavigate={setScreen} />
            <div style={{ marginLeft: 248, flex: 1, minHeight: "100vh" }}>
              <Header title={screen === "home" ? "Painel de Controle" : screen === "orders" ? "Relatórios" : screen === "form" ? "Nova Promoção" : "Design System"} breadcrumb={screen === "home" ? "Dashboard" : screen === "orders" ? "Relatórios > Pedidos" : screen === "form" ? "Marketing > Nova Promoção" : "Design System"} />
              <div style={{ paddingTop: 4 }}>
                {desktopScreens[screen]}
              </div>
            </div>
          </div>
        )
      )}

      {/* Mobile View */}
      {viewMode === "mobile" && (
        <div style={{
          width: 390, margin: "60px auto 20px", borderRadius: 32, overflow: "hidden",
          boxShadow: "0 8px 60px rgba(0,0,0,0.18)", border: "8px solid #1a1a2e",
          background: COLORS.pageBg, minHeight: 750, position: "relative",
          display: "flex", flexDirection: "column",
        }}>
          {/* Status bar mock */}
          <div style={{ height: 44, background: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 20px", fontSize: 13, fontWeight: 600, color: COLORS.textPrimary }}>
            <span>9:41</span>
            <div style={{ width: 120, height: 28, borderRadius: 14, background: "#000", position: "absolute", left: "50%", transform: "translateX(-50%)", top: 12 }} />
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              <div style={{ width: 16, height: 10, borderRadius: 2, border: `1px solid ${COLORS.textPrimary}`, position: "relative" }}>
                <div style={{ width: 10, height: 6, borderRadius: 1, background: COLORS.textPrimary, position: "absolute", left: 2, top: 1 }} />
              </div>
            </div>
          </div>

          <div style={{ flex: 1, overflowY: "auto" }}>
            {mobileScreens[mobileTab]}
          </div>

          {mobileTab !== "detail" && <MobileBottomNav activeTab={mobileTab} onTab={setMobileTab} />}
        </div>
      )}
    </div>
  );
}
