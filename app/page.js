'use client';

import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, AlertTriangle, ExternalLink, Users, Package, DollarSign, Calculator } from 'lucide-react';

// Palmetto Brand Colors
const colors = {
  palmetto75: '#F9593B',
  copper: '#611D11',
  earth: '#573429',
  white: '#FBFBF7',
  lightGray: '#ECF0E4',
  greenGray: '#E4EBCD',
  midGray: '#DAE3D8',
  lightGraphite: '#4A5951',
  midGraphite: '#313E37',
  graphite: '#1F2723',
  forest: '#808867',
  success: '#80CA75',
  warning: '#F4ED6B',
  error: '#FB7274',
  lumen: '#DFF4AE',
};

// Sample data for different time periods
const dataByPeriod = {
  today: {
    kpis: { presented: 12, unitsSold: 8, totalSold: 47200, avgTicket: 5900 },
    change: { presented: 20, unitsSold: 14, totalSold: 12, avgTicket: -2 },
    trend: [
      { date: '8am', presented: 2, sold: 1, revenue: 5900 },
      { date: '10am', presented: 4, sold: 3, revenue: 17700 },
      { date: '12pm', presented: 3, sold: 2, revenue: 11800 },
      { date: '2pm', presented: 2, sold: 1, revenue: 5900 },
      { date: '4pm', presented: 1, sold: 1, revenue: 5900 },
    ],
  },
  thisWeek: {
    kpis: { presented: 84, unitsSold: 56, totalSold: 330400, avgTicket: 5900 },
    change: { presented: 8, unitsSold: 12, totalSold: 15, avgTicket: 3 },
    trend: [
      { date: 'Mon', presented: 18, sold: 12, revenue: 70800 },
      { date: 'Tue', presented: 15, sold: 10, revenue: 59000 },
      { date: 'Wed', presented: 20, sold: 14, revenue: 82600 },
      { date: 'Thu', presented: 17, sold: 11, revenue: 64900 },
      { date: 'Fri', presented: 14, sold: 9, revenue: 53100 },
    ],
  },
  thisMonth: {
    kpis: { presented: 342, unitsSold: 228, totalSold: 1345200, avgTicket: 5900 },
    change: { presented: 5, unitsSold: 8, totalSold: 11, avgTicket: 2 },
    trend: [
      { date: 'Week 1', presented: 82, sold: 54, revenue: 318600 },
      { date: 'Week 2', presented: 91, sold: 62, revenue: 365800 },
      { date: 'Week 3', presented: 85, sold: 56, revenue: 330400 },
      { date: 'Week 4', presented: 84, sold: 56, revenue: 330400 },
    ],
  },
  lastMonth: {
    kpis: { presented: 298, unitsSold: 195, totalSold: 1150500, avgTicket: 5900 },
    change: { presented: -3, unitsSold: -5, totalSold: -4, avgTicket: 1 },
    trend: [
      { date: 'Week 1', presented: 72, sold: 48, revenue: 283200 },
      { date: 'Week 2', presented: 68, sold: 45, revenue: 265500 },
      { date: 'Week 3', presented: 79, sold: 51, revenue: 300900 },
      { date: 'Week 4', presented: 79, sold: 51, revenue: 300900 },
    ],
  },
  allTime: {
    kpis: { presented: 1847, unitsSold: 1232, totalSold: 7268800, avgTicket: 5900 },
    change: { presented: 12, unitsSold: 15, totalSold: 18, avgTicket: 4 },
    trend: [
      { date: 'Q1', presented: 412, sold: 274, revenue: 1616600 },
      { date: 'Q2', presented: 489, sold: 326, revenue: 1923400 },
      { date: 'Q3', presented: 521, sold: 347, revenue: 2047300 },
      { date: 'Q4', presented: 425, sold: 285, revenue: 1681500 },
    ],
  },
};

const organizations = ['All', 'Sunny Valley HVAC', 'Mountain Air Systems', 'Coastal Comfort Co.'];

const accounts = [
  { id: 1, name: 'Marcus Chen', status: 'Installation', value: 42000, signed: true },
  { id: 2, name: 'Sarah Williams', status: 'NTP', value: 18500, signed: true },
  { id: 3, name: 'David Rodriguez', status: 'NTP', value: 24000, signed: false },
  { id: 4, name: 'Jennifer Park', status: 'Installation', value: 36000, signed: true },
  { id: 5, name: 'Michael Thompson', status: 'Qualification', value: 12000, signed: false },
  { id: 6, name: 'Emily Jackson', status: 'NTP', value: 30000, signed: true },
  { id: 7, name: 'James Wilson', status: 'Qualification', value: 15500, signed: false },
  { id: 8, name: 'Amanda Foster', status: 'Installation', value: 28000, signed: true },
];

const clawbackAccounts = [
  { name: 'David Rodriguez', days: 5, amount: 24000 },
  { name: 'Michael Thompson', days: 8, amount: 12000 },
  { name: 'Alex Turner', days: 12, amount: 18000 },
];

// KPI Card Component
const KPICard = ({ title, value, change, icon: Icon, format = 'number' }) => {
  const isPositive = change >= 0;
  const formatValue = (val) => {
    if (format === 'currency') return `$${val.toLocaleString()}`;
    if (format === 'number') return val.toLocaleString();
    return val;
  };

  return (
    <div style={{
      backgroundColor: colors.white,
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      border: `1px solid ${colors.midGray}`,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <span style={{ color: colors.lightGraphite, fontSize: '14px', fontWeight: 500 }}>{title}</span>
        <Icon size={20} color={colors.lightGraphite} />
      </div>
      <div style={{ fontSize: '32px', fontWeight: 700, color: colors.midGraphite, marginBottom: '8px' }}>
        {formatValue(value)}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '2px',
          padding: '2px 8px',
          borderRadius: '4px',
          fontSize: '13px',
          fontWeight: 600,
          backgroundColor: isPositive ? `${colors.success}30` : `${colors.error}30`,
          color: isPositive ? '#2d6a2f' : colors.copper,
        }}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {isPositive ? '+' : ''}{change}%
        </span>
        <span style={{ color: colors.lightGraphite, fontSize: '13px' }}>vs prior period</span>
      </div>
    </div>
  );
};

// Classic Funnel Component
const ConversionFunnel = ({ data }) => {
  const leads = Math.round(data.kpis.presented * 1.4);
  const presented = data.kpis.presented;
  const quoted = Math.round(presented * 0.65);
  const sold = Math.round(leads * 0.30);

  const stages = [
    { label: 'Leads', value: leads },
    { label: 'Presented', value: presented },
    { label: 'Quoted', value: quoted },
    { label: 'Sold', value: sold },
  ];

  return (
    <div style={{
      backgroundColor: colors.white,
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      border: `1px solid ${colors.midGray}`,
    }}>
      <span style={{ fontWeight: 700, color: colors.midGraphite, fontSize: '16px', display: 'block', marginBottom: '20px' }}>
        Conversion Funnel
      </span>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
        {stages.map((stage, i) => {
          const widthPercent = 40 + (60 * (stages.length - i - 1) / (stages.length - 1));
          return (
            <div
              key={stage.label}
              style={{
                width: `${widthPercent}%`,
                backgroundColor: colors.success,
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                borderRadius: i === 0 ? '8px 8px 0 0' : i === stages.length - 1 ? '0 0 8px 8px' : '0',
              }}
            >
              <span style={{ color: colors.white, fontWeight: 600, fontSize: '14px' }}>
                {stage.label}
              </span>
              <span style={{
                position: 'absolute',
                right: '-60px',
                color: colors.midGraphite,
                fontWeight: 600,
                fontSize: '13px',
              }}>
                {stage.value.toLocaleString()}
              </span>
            </div>
          );
        })}
      </div>

      <div style={{
        marginTop: '20px',
        padding: '12px',
        backgroundColor: colors.lumen,
        borderRadius: '6px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span style={{ fontSize: '13px', color: colors.midGraphite }}>Close Rate</span>
        <span style={{ fontSize: '20px', fontWeight: 700, color: colors.midGraphite }}>
          {Math.round((sold / leads) * 100)}%
        </span>
      </div>
    </div>
  );
};

// Clawback Warning Widget
const ClawbackWidget = ({ accounts }) => {
  const totalAmount = accounts.reduce((sum, acc) => sum + acc.amount, 0);
  const [daysFilter, setDaysFilter] = useState(14);

  const filtered = accounts.filter(a => a.days <= daysFilter);

  return (
    <div style={{
      backgroundColor: colors.white,
      borderRadius: '8px',
      padding: '20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      border: `1px solid ${colors.midGray}`,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertTriangle size={20} color={colors.warning} fill={colors.warning} />
          <span style={{ fontWeight: 700, color: colors.midGraphite, fontSize: '16px' }}>Approaching Clawback</span>
        </div>
      </div>

      <div style={{ color: colors.lightGraphite, fontSize: '14px', marginBottom: '16px' }}>
        In <select
          value={daysFilter}
          onChange={(e) => setDaysFilter(Number(e.target.value))}
          style={{
            border: `1px solid ${colors.midGray}`,
            borderRadius: '4px',
            padding: '4px 8px',
            backgroundColor: colors.white,
            color: colors.midGraphite,
            fontWeight: 600,
          }}
        >
          <option value={7}>7</option>
          <option value={14}>14</option>
          <option value={30}>30</option>
        </select> days, it could affect:
      </div>

      <div style={{ display: 'flex', gap: '32px', marginBottom: '16px' }}>
        <div>
          <div style={{ fontSize: '28px', fontWeight: 700, color: colors.midGraphite }}>{filtered.length}</div>
          <div style={{ fontSize: '13px', color: colors.lightGraphite }}>accounts</div>
        </div>
        <div>
          <div style={{ fontSize: '28px', fontWeight: 700, color: colors.midGraphite }}>${totalAmount.toLocaleString()}</div>
          <div style={{ fontSize: '13px', color: colors.lightGraphite }}>at risk</div>
        </div>
      </div>

      <button style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '10px 16px',
        border: `1px solid ${colors.midGray}`,
        borderRadius: '6px',
        backgroundColor: colors.white,
        color: colors.midGraphite,
        fontWeight: 600,
        fontSize: '14px',
        cursor: 'pointer',
        width: '100%',
        justifyContent: 'center',
      }}>
        View Details <ExternalLink size={14} />
      </button>
    </div>
  );
};

// Status Badge Component
const StatusBadge = ({ status }) => {
  const getStatusStyle = () => {
    switch (status) {
      case 'Installation':
        return { backgroundColor: colors.success, color: colors.white };
      case 'NTP':
        return { backgroundColor: `${colors.success}60`, color: colors.midGraphite };
      case 'Qualification':
        return { backgroundColor: colors.warning, color: colors.midGraphite };
      default:
        return { backgroundColor: colors.lightGray, color: colors.midGraphite };
    }
  };

  const style = getStatusStyle();

  return (
    <span style={{
      display: 'inline-block',
      padding: '4px 10px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: 600,
      ...style,
    }}>
      {status}
    </span>
  );
};

// Main Dashboard Component
export default function HVACDashboard() {
  const [period, setPeriod] = useState('thisWeek');
  const [organization, setOrganization] = useState('All');
  const [selectedAccount, setSelectedAccount] = useState(null);

  const data = dataByPeriod[period];

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: colors.greenGray,
    }}>
      {/* Header */}
      <header style={{
        backgroundColor: colors.graphite,
        padding: '12px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <span style={{ color: colors.forest, fontSize: '22px', fontWeight: 600, fontStyle: 'italic' }}>
            Palmetto <span style={{ fontStyle: 'normal', fontWeight: 400, fontSize: '12px' }}>LightReach</span>
          </span>
          <nav style={{ display: 'flex', gap: '24px' }}>
            {['Dashboard', 'Accounts', 'Queues', 'Admin'].map(item => (
              <span key={item} style={{
                color: item === 'Dashboard' ? colors.palmetto75 : colors.lightGray,
                fontSize: '14px',
                cursor: 'pointer',
                fontWeight: item === 'Dashboard' ? 600 : 400,
              }}>
                {item}
              </span>
            ))}
          </nav>
        </div>
        <span style={{ color: colors.lightGray, fontSize: '14px' }}>Taylor Anderson ▼</span>
      </header>

      {/* Main Content */}
      <main style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
        {/* Page Title & Filters */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <span style={{ color: colors.palmetto75, fontSize: '14px', fontWeight: 500 }}>HVAC Program</span>
            <h1 style={{ color: colors.midGraphite, fontSize: '28px', fontWeight: 700, margin: '4px 0 0' }}>
              Performance Dashboard
            </h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Organization Filter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: colors.lightGraphite, fontSize: '14px' }}>Organization:</span>
              <select
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                style={{
                  padding: '10px 16px',
                  borderRadius: '6px',
                  border: `1px solid ${colors.midGray}`,
                  backgroundColor: colors.white,
                  color: colors.midGraphite,
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  minWidth: '180px',
                }}
              >
                {organizations.map(org => (
                  <option key={org} value={org}>{org}</option>
                ))}
              </select>
            </div>

            {/* Time Period Filter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: colors.lightGraphite, fontSize: '14px' }}>Time Period:</span>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                style={{
                  padding: '10px 16px',
                  borderRadius: '6px',
                  border: `1px solid ${colors.midGray}`,
                  backgroundColor: colors.white,
                  color: colors.midGraphite,
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  minWidth: '140px',
                }}
              >
                <option value="today">Today</option>
                <option value="thisWeek">This Week</option>
                <option value="thisMonth">This Month</option>
                <option value="lastMonth">Last Month</option>
                <option value="allTime">All Time</option>
              </select>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          marginBottom: '24px',
        }}>
          <KPICard
            title="Total Presented"
            value={data.kpis.presented}
            change={data.change.presented}
            icon={Users}
          />
          <KPICard
            title="Units Sold"
            value={data.kpis.unitsSold}
            change={data.change.unitsSold}
            icon={Package}
          />
          <KPICard
            title="Total $ Sold"
            value={data.kpis.totalSold}
            change={data.change.totalSold}
            icon={DollarSign}
            format="currency"
          />
          <KPICard
            title="Avg Ticket"
            value={data.kpis.avgTicket}
            change={data.change.avgTicket}
            icon={Calculator}
            format="currency"
          />
        </div>

        {/* Charts Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', marginBottom: '24px' }}>
          {/* Trend Chart */}
          <div style={{
            backgroundColor: colors.white,
            borderRadius: '8px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            border: `1px solid ${colors.midGray}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <span style={{ fontWeight: 700, color: colors.midGraphite, fontSize: '16px' }}>
                Presentations vs. Sales
              </span>
              <div style={{ display: 'flex', gap: '16px', fontSize: '13px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: 12, height: 3, backgroundColor: colors.palmetto75, borderRadius: 2 }}></span>
                  Presented
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: 12, height: 3, backgroundColor: colors.success, borderRadius: 2 }}></span>
                  Sold
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={data.trend}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.midGray} />
                <XAxis dataKey="date" tick={{ fill: colors.lightGraphite, fontSize: 12 }} />
                <YAxis tick={{ fill: colors.lightGraphite, fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: colors.white,
                    border: `1px solid ${colors.midGray}`,
                    borderRadius: '6px',
                  }}
                />
                <Line type="monotone" dataKey="presented" stroke={colors.palmetto75} strokeWidth={2} dot={{ fill: colors.palmetto75 }} />
                <Line type="monotone" dataKey="sold" stroke={colors.success} strokeWidth={2} dot={{ fill: colors.success }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Clawback Widget */}
          <ClawbackWidget accounts={clawbackAccounts} />
        </div>

        {/* Revenue Chart & Conversion Funnel */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
          {/* Revenue Bar Chart */}
          <div style={{
            backgroundColor: colors.white,
            borderRadius: '8px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            border: `1px solid ${colors.midGray}`,
          }}>
            <span style={{ fontWeight: 700, color: colors.midGraphite, fontSize: '16px', display: 'block', marginBottom: '16px' }}>
              Revenue by Period
            </span>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={data.trend}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.midGray} />
                <XAxis dataKey="date" tick={{ fill: colors.lightGraphite, fontSize: 12 }} />
                <YAxis tick={{ fill: colors.lightGraphite, fontSize: 12 }} tickFormatter={(v) => `$${(v/1000)}k`} />
                <Tooltip
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                  contentStyle={{
                    backgroundColor: colors.white,
                    border: `1px solid ${colors.midGray}`,
                    borderRadius: '6px',
                  }}
                />
                <Bar dataKey="revenue" fill={colors.palmetto75} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Classic Conversion Funnel */}
          <ConversionFunnel data={data} />
        </div>

        {/* Accounts Table */}
        <div style={{
          backgroundColor: colors.white,
          borderRadius: '8px',
          padding: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          border: `1px solid ${colors.midGray}`,
        }}>
          <span style={{ fontWeight: 700, color: colors.midGraphite, fontSize: '16px', display: 'block', marginBottom: '16px' }}>
            Recent Accounts
          </span>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${colors.midGray}` }}>
                {['Account', 'Status', 'Value', 'Contract Signed'].map(header => (
                  <th key={header} style={{
                    textAlign: 'left',
                    padding: '12px 16px',
                    color: colors.lightGraphite,
                    fontSize: '12px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}>
                    {header} ↕
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {accounts.map((account) => (
                <tr
                  key={account.id}
                  onClick={() => setSelectedAccount(account.id)}
                  style={{
                    borderBottom: `1px solid ${colors.lightGray}`,
                    cursor: 'pointer',
                    backgroundColor: selectedAccount === account.id ? colors.lumen : 'transparent',
                    transition: 'background-color 0.15s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.lightGray}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = selectedAccount === account.id ? colors.lumen : 'transparent'}
                >
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{
                      color: colors.palmetto75,
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}>
                      {account.name} <ExternalLink size={14} />
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <StatusBadge status={account.status} />
                  </td>
                  <td style={{ padding: '14px 16px', fontWeight: 600, color: colors.midGraphite }}>
                    ${account.value.toLocaleString()}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    {account.signed ? (
                      <span style={{ color: colors.success, fontWeight: 500 }}>Yes</span>
                    ) : (
                      <span style={{ color: colors.lightGraphite }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
