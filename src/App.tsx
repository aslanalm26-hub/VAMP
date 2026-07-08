import { Activity, Aircraft, BarChart3, CheckCircle2, Globe2, Map, Plane, RadioTower, Shield, UserCheck } from 'lucide-react';

type NavKey = 'home' | 'airlines' | 'dispatch' | 'pilots' | 'admin' | 'integrations';

const airlines = [
  { name: 'Pegasus Virtual', status: 'Active demo airline', code: 'PGT', accent: 'orange' },
  { name: 'Turkish Virtual', status: 'Coming soon', code: 'THY', accent: 'red' },
  { name: 'SunExpress Virtual', status: 'Coming soon', code: 'SXS', accent: 'gold' },
  { name: 'AJet Virtual', status: 'Coming soon', code: 'AJT', accent: 'blue' },
];

const schedules = [
  { flight: 'PV2211', callsign: 'PVX2211', dep: 'LTFM', arr: 'LTAI', type: 'A321neo', std: '18:35Z', sta: '19:45Z', status: 'Demo' },
  { flight: 'PV2004', callsign: 'PVX2004', dep: 'LTFM', arr: 'LTAC', type: 'A320neo', std: '20:10Z', sta: '21:05Z', status: 'Demo' },
  { flight: 'PV1173', callsign: 'PVX1173', dep: 'LTFJ', arr: 'EDDF', type: 'A320neo', std: '08:20Z', sta: '11:15Z', status: 'Demo' },
];

const ranks = [
  ['Cadet Pilot', '0–25h', 1],
  ['Second Officer', '25–75h', 2],
  ['First Officer', '75–200h', 3],
  ['Captain', '200h+', 4],
  ['Training Captain', '500h+', 4],
] as const;

function Stripes({ count }: { count: number }) {
  return <div className="stripes" aria-label={`${count} stripe epaulette`}>{Array.from({ length: count }).map((_, i) => <span key={i} />)}</div>;
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function App() {
  const [page, setPage] = React.useState<NavKey>('home');
  const nav: [NavKey, string][] = [['home', 'Home'], ['airlines', 'Airlines'], ['dispatch', 'Dispatch'], ['pilots', 'Pilots'], ['admin', 'Admin'], ['integrations', 'Integrations']];

  return <main>
    <div className="noise" />
    <header className="topbar">
      <div className="brand"><div className="logo">V</div><div><b>VAMP</b><small>Virtual Aviation Management Platform</small></div></div>
      <nav>{nav.map(([key, label]) => <button key={key} className={page === key ? 'active' : ''} onClick={() => setPage(key)}>{label}</button>)}</nav>
    </header>

    {page === 'home' && <Home setPage={setPage} />}
    {page === 'airlines' && <Airlines />}
    {page === 'dispatch' && <Dispatch />}
    {page === 'pilots' && <Pilots />}
    {page === 'admin' && <Admin />}
    {page === 'integrations' && <Integrations />}

    <footer>VAMP is an independent flight simulation platform. Airline names are demo/fan community entries and are not official affiliations.</footer>
  </main>;
}

function Home({ setPage }: { setPage: (p: NavKey) => void }) {
  return <section className="hero page">
    <div className="heroText">
      <p className="eyebrow">Türkiye için modern sanal havayolu altyapısı</p>
      <h1>Build and operate virtual airlines like a real ops center.</h1>
      <p className="lead">VAMP; pilot başvuruları, dispatch, PIREP, rütbe sistemi, canlı uçuş verisi ve ACARS için tasarlanan yeni nesil Virtual Airline Management Platform.</p>
      <div className="actions"><button onClick={() => setPage('airlines')}>Explore Airlines</button><button className="ghost" onClick={() => setPage('dispatch')}>Open Dispatch Demo</button></div>
    </div>
    <Founder />
    <div className="grid stats">
      <Card><Plane /><b>4</b><span>Demo Airlines</span></Card>
      <Card><RadioTower /><b>VATSIM-ready</b><span>CID validation architecture</span></Card>
      <Card><BarChart3 /><b>PIREP-ready</b><span>Flights, hours, landing stats</span></Card>
      <Card><Map /><b>ACARS-ready</b><span>Future Windows tracker</span></Card>
    </div>
  </section>
}

function Founder() {
  return <Card className="founder">
    <div className="badge">Kurucu Üye</div>
    <h2>Aslan Canoğlu</h2>
    <p className="muted">Founder Member · Pilot ID PV0001</p>
    <div className="captain"><Stripes count={4} /><div><b>Captain</b><span>Captain — 4 stripes</span></div></div>
  </Card>
}

function Airlines() {
  return <section className="page"><h1>Airline Network</h1><p className="lead">VAMP tek havayolu değil; çoklu sanal havayolu yönetim platformudur. İlk aktif demo operasyon Pegasus Virtual.</p><div className="grid airlineGrid">{airlines.map(a => <Card key={a.name}><div className={`airlineIcon ${a.accent}`}>{a.code}</div><h3>{a.name}</h3><p>{a.status}</p><button className="small">Open Ops Center</button></Card>)}</div></section>
}

function Dispatch() {
  return <section className="page"><h1>Dispatch Center</h1><p className="lead">Demo schedule. Live provider bağlanınca gerçek saatler, callsign, aircraft ve rota verisi çekilecek.</p><Card><div className="toolbar"><b>Find Real-World Flight</b><span>Demo result — connect a provider for live data.</span></div><div className="formrow"><input placeholder="Airline" defaultValue="Pegasus Virtual"/><input placeholder="Departure" defaultValue="LTFM"/><input placeholder="Arrival" defaultValue="LTAI"/><select><option>AviationStack</option><option>AeroDataBox</option><option>FlightAware</option><option>Cirium</option><option>OpenSky</option></select><button>Search Demo</button></div></Card><Card><table><thead><tr><th>Flight</th><th>Callsign</th><th>Route</th><th>Aircraft</th><th>STD</th><th>STA</th><th></th></tr></thead><tbody>{schedules.map(s => <tr key={s.flight}><td>{s.flight}</td><td>{s.callsign}</td><td>{s.dep} → {s.arr}</td><td>{s.type}</td><td>{s.std}</td><td>{s.sta}</td><td><button className="small">Generate SimBrief</button></td></tr>)}</tbody></table></Card></section>
}

function Pilots() {
  return <section className="page"><h1>Pilot Portal</h1><div className="split"><Founder /><Card><h3>Rank System</h3>{ranks.map(([name, hours, stripes]) => <div className="rank" key={name}><Stripes count={stripes}/><b>{name}</b><span>{hours}</span></div>)}</Card></div><Card><h3>Recent PIREPs</h3><table><tbody><tr><td>Aslan Canoğlu</td><td>PV2211</td><td>LTFM → LTAI</td><td>1.2h</td><td>Accepted</td></tr><tr><td>Demo Pilot</td><td>PV1173</td><td>LTFJ → EDDF</td><td>3.0h</td><td>Pending</td></tr></tbody></table></Card></section>
}

function Admin() {
  return <section className="page"><h1>Admin Panel</h1><div className="grid"><Card><UserCheck/><h3>Pilot Applications</h3><p>Review real-name applications, VATSIM CID, SimBrief username and experience.</p><button>Review Demo Application</button></Card><Card><Shield/><h3>Roles</h3><p>Platform owner, airline admin, staff, pilot and pending pilot roles.</p></Card><Card><Activity/><h3>Operations</h3><p>Manage airlines, fleet, schedules, ranks, events and PIREPs.</p></Card></div></section>
}

function Integrations() {
  const providers = ['AviationStack','AeroDataBox','FlightAware','Cirium','ADS-B Exchange / OpenSky'];
  return <section className="page"><h1>Integrations</h1><p className="lead">Live data requires backend API credentials and each provider’s terms must be followed.</p><div className="grid providerGrid">{providers.map(p => <Card key={p}><Globe2/><h3>{p}</h3><p className="muted">Not connected · API key required</p><input disabled placeholder="API key placeholder"/><button className="small" disabled>Test Connection</button></Card>)}</div><Card><CheckCircle2/><h3>Next integrations</h3><p>Supabase Auth, SimBrief prefile/OFP, VATSIM CID lookup, ACARS live map and automated PIREP submission.</p></Card></section>
}

export default App;
