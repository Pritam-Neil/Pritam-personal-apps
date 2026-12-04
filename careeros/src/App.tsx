import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { Activity, ArrowUpRight, BriefcaseBusiness, CalendarClock, Check, ChevronDown, CirclePlus, Download, Filter, Search, Target, Trash2, X } from 'lucide-react';

type Stage = 'Saved' | 'Applied' | 'Recruiter screen' | 'Interview' | 'Offer' | 'Rejected' | 'Withdrawn';
type Job = {
  id: string; company: string; role: string; location: string; url: string; datePosted: string; visaSponsorship: string; recommendedCv: string; cvUrl: string; expectedSalaryInr: string;
  stage: Stage; salary: string; workMode: string; fit: number; nextStep: string;
  followUp: string; appliedAt: string; notes: string;
};
const stages: Stage[] = ['Saved', 'Applied', 'Recruiter screen', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];
const empty: Omit<Job, 'id'> = { company: '', role: '', location: '', url: '', datePosted: '', visaSponsorship: '', recommendedCv: '', cvUrl: '', expectedSalaryInr: '', stage: 'Saved', salary: '', workMode: 'Remote', fit: 70, nextStep: '', followUp: '', appliedAt: '', notes: '' };
const money = (value: string) => value.trim() || 'Not specified';
const jobKey = (job: Pick<Job, 'company' | 'role' | 'appliedAt'>) => [job.company, job.role, job.appliedAt].map(v => v.trim().toLowerCase()).join('|');
function parseCsv(source: string): string[][] {
  const rows: string[][] = []; let row: string[] = []; let cell = ''; let quoted = false;
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') { cell += '"'; i++; }
      else if (char === '"') quoted = false;
      else cell += char;
    } else if (char === '"' && cell.length === 0) quoted = true;
    else if (char === ',') { row.push(cell); cell = ''; }
    else if (char === '\n' || char === '\r') {
      if (char === '\r' && source[i + 1] === '\n') i++;
      row.push(cell); if (row.some(value => value.trim())) rows.push(row);
      row = []; cell = '';
    } else cell += char;
  }
  row.push(cell); if (row.some(value => value.trim())) rows.push(row);
  return rows;
}

function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [githubToken, setGithubToken] = useState('');
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    fetch('./opportunities.json?refresh=' + Date.now(), { cache: 'no-store' })
      .then(response => { if (!response.ok) throw new Error('Could not load CareerOS database'); return response.json(); })
      .then((data: unknown) => {
        const records = Array.isArray(data) ? data : data && typeof data === 'object' && 'opportunities' in data && Array.isArray(data.opportunities) ? data.opportunities : [];
        const published = records.filter((job): job is Job => !!job && typeof job.id === 'string' && typeof job.company === 'string' && typeof job.role === 'string');
        setJobs(published);
      })
      .catch(() => setNotice('Could not load the published opportunities file. Refresh and try again.'))
      .finally(() => setLoading(false));
  }, []);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All stages');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Job | null>(null);
  const [draft, setDraft] = useState<Omit<Job, 'id'>>(empty);
  const [active, setActive] = useState('Overview');
  const [notice, setNotice] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);
  function updateJobs(updater: (current: Job[]) => Job[]) {
    setJobs(updater);
    setDirty(true);
  }

  async function saveToGitHub() {
    if (!githubToken.trim()) { setNotice('Enter a GitHub fine-grained token to save changes.'); return; }
    setSaving(true);
    setNotice('');
    const api = 'https://api.github.com/repos/Pritam-Neil/Pritam-personal-apps/contents/careeros/public/opportunities.json';
    const headers = { Authorization: 'Bearer ' + githubToken.trim(), Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
    try {
      const current = await fetch(api, { headers, cache: 'no-store' });
      if (!current.ok) throw new Error(current.status === 401 || current.status === 403 ? 'GitHub rejected the token. Check that it has Contents: Read and write access to this repository.' : 'Could not read the GitHub file (HTTP ' + current.status + ').');
      const file = await current.json() as { sha: string };
      const content = JSON.stringify({ version: 2, updatedAt: new Date().toISOString().slice(0, 10), opportunities: jobs }, null, 2);
      const encoded = btoa(unescape(encodeURIComponent(content)));
      const saved = await fetch(api, { method: 'PUT', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify({ message: 'Update CareerOS opportunities', content: encoded, sha: file.sha, branch: 'main' }) });
      if (!saved.ok) {
        const detail = await saved.json().catch(() => ({}));
        throw new Error(saved.status === 409 || saved.status === 422 ? 'The GitHub file changed since it was loaded. Reload CareerOS before saving to avoid overwriting newer data.' : (detail.message || 'GitHub save failed (HTTP ' + saved.status + ').'));
      }
      setDirty(false);
      setNotice('Saved to GitHub. The live site will update after Pages redeploys.');
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Could not save to GitHub.');
    } finally { setSaving(false); }
  }


  const visible = useMemo(() => jobs.filter(j => {
    const matches = [j.company, j.role, j.location].join(' ').toLowerCase().includes(query.toLowerCase());
    return matches && (filter === 'All stages' || j.stage === filter);
  }).sort((a, b) => (b.appliedAt || '').localeCompare(a.appliedAt || '')), [jobs, query, filter]);
  const count = (s: Stage) => jobs.filter(j => j.stage === s).length;
  const activeJobs = jobs.filter(j => !['Rejected', 'Withdrawn'].includes(j.stage));
  const followUps = jobs.filter(j => j.followUp && j.followUp <= new Date().toISOString().slice(0, 10) && !['Rejected', 'Withdrawn', 'Offer'].includes(j.stage));
  const conversion = jobs.filter(j => ['Recruiter screen', 'Interview', 'Offer'].includes(j.stage)).length;
  const averageFit = jobs.length ? Math.round(jobs.reduce((n, j) => n + j.fit, 0) / jobs.length) : 0;

  function openNew() { setEditing(null); setDraft(empty); setShowForm(true); }
  function openEdit(job: Job) { setEditing(job); const { id, ...rest } = job; setDraft(rest); setShowForm(true); }
  function save(e: FormEvent) {
    e.preventDefault();
    if (!draft.company.trim() || !draft.role.trim()) return;
    if (editing) updateJobs(old => old.map(j => j.id === editing.id ? { ...draft, id: editing.id } : j));
    else updateJobs(old => [{ ...draft, id: crypto.randomUUID() }, ...old]);
    setShowForm(false); setNotice(editing ? 'Application updated' : 'Role added to your pipeline');
    window.setTimeout(() => setNotice(''), 2600);
  }
  function remove(id: string) { if (confirm('Delete this role from CareerOS?')) updateJobs(old => old.filter(j => j.id !== id)); }

  async function importCsv(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return;
    try {
      const rows = parseCsv((await file.text()).replace(/^\uFEFF/, ''));
      if (rows.length < 2) throw new Error('The CSV has no opportunity rows.');
      const headers = rows[0].map(value => value.trim().toLowerCase());
      if (!headers.includes('company') || !headers.includes('role')) throw new Error('CSV must include Company and Role columns.');
      const value = (row: string[], key: string) => row[headers.indexOf(key)]?.trim() || '';
      const imported: Job[] = rows.slice(1).map(row => {
        const stageValue = value(row, 'stage') as Stage;
        const fitRaw = value(row, 'fit');
        const fitValue = fitRaw ? Number(fitRaw) : 70;
        return {
          id: crypto.randomUUID(), company: value(row, 'company'), role: value(row, 'role'),
          location: value(row, 'location'), url: value(row, 'url'), datePosted: value(row, 'dateposted'), visaSponsorship: value(row, 'visasponsorship'),
          recommendedCv: value(row, 'recommendedcv'), cvUrl: value(row, 'cvurl'), expectedSalaryInr: value(row, 'expectedsalaryinr'),
          stage: stages.includes(stageValue) ? stageValue : 'Saved',
          salary: value(row, 'salary'), workMode: value(row, 'workmode') || 'Remote',
          fit: Number.isFinite(fitValue) ? Math.max(0, Math.min(100, fitValue)) : 70,
          nextStep: value(row, 'nextstep'), followUp: value(row, 'followup'),
          appliedAt: value(row, 'appliedat'), notes: value(row, 'notes')
        };
      }).filter(job => job.company && job.role);
      if (!imported.length) throw new Error('No valid rows found. Each row needs a company and role.');
      const existing = new Set(jobs.map(jobKey));
      const unique = imported.filter(job => {
        const key = jobKey(job); if (existing.has(key)) return false;
        existing.add(key); return true;
      });
      if (!unique.length) setNotice('No new roles imported — all rows already exist.');
      else {
        updateJobs(old => [...unique, ...old]);
        setNotice('Imported ' + unique.length + ' role(s)' + (imported.length > unique.length ? '; skipped ' + (imported.length - unique.length) + ' duplicate(s).' : '.'));
      }
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Could not import this CSV file.');
    } finally {
      e.target.value = '';
      window.setTimeout(() => setNotice(''), 4200);
    }
  }
  function exportCsv() {
    const cols: (keyof Job)[] = ['company','role','location','url','datePosted','visaSponsorship','recommendedCv','cvUrl','expectedSalaryInr','stage','salary','workMode','fit','nextStep','followUp','appliedAt','notes'];
    const csv = [cols.join(','), ...jobs.map(j => cols.map(c => '"' + String(j[c] ?? '').replace(/"/g, '""') + '"').join(','))].join('\n');
    const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); link.download = 'careeros-applications.csv'; link.click(); URL.revokeObjectURL(link.href);
  }
  const nav = ['Overview', 'Pipeline', 'Follow-ups'];
  return <div className="shell">
    <aside className="sidebar">
      <a className="brand" href="../" aria-label="Back to portfolio"><div className="brand-mark">C</div><div><b>CareerOS</b><small>CAREER COMMAND CENTRE</small></div></a>
      <div className="workspace-label">WORKSPACE</div>
      {nav.map(item => <button key={item} className={'nav-item ' + (active === item ? 'selected' : '')} onClick={() => { setActive(item); setFilter(item === 'Follow-ups' ? 'All stages' : 'All stages'); }}><span className="nav-dot" />{item}{item === 'Follow-ups' && followUps.length > 0 && <em>{followUps.length}</em>}</button>)}
      <div className="sidebar-bottom"><div className="privacy"><span className="live-dot" />PUBLIC REPO WORKSPACE</div><p>The published GitHub file is the single source of truth. Enter a short-lived GitHub token to publish edits.</p></div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="eyebrow">PUBLIC CAREER DATABASE / 2026</span><h1>{active === 'Overview' ? 'Your next move starts here.' : active === 'Pipeline' ? 'Application pipeline' : 'Follow-up queue'}</h1><p className="subhead">A clear view of your opportunities, momentum and next actions.</p></div><div className="header-actions"><button className="primary" onClick={openNew}><CirclePlus size={17}/> Add opportunity</button></div></header>
      <section className="sync-bar">
        <div className="sync-copy"><b>{loading ? 'Loading master list…' : dirty ? 'Unsaved changes' : 'Connected to GitHub master list'}</b><span>{dirty ? 'Your edits are in this session until you publish them.' : 'Latest published opportunities · no browser-side persistence'}</span></div>
        <input type="password" autoComplete="off" value={githubToken} onChange={e => setGithubToken(e.target.value)} placeholder="GitHub fine-grained token (session only)" aria-label="GitHub token"/>
        <button className="primary" onClick={saveToGitHub} disabled={!dirty || saving || loading}>{saving ? 'Saving…' : 'Save to GitHub'}</button>
      </section>
      {notice && <div className="toast"><Check size={16}/>{notice}</div>}{loading && <div className="loading-state">Loading opportunities from GitHub…</div>}
      <section className="metrics">
        <Metric icon={<BriefcaseBusiness/>} label="Active opportunities" value={String(activeJobs.length)} detail="Excludes closed roles"/>
        <Metric icon={<CalendarClock/>} label="Follow-ups due" value={String(followUps.length)} detail="Needs your attention" accent={followUps.length > 0}/>
        <Metric icon={<Activity/>} label="Advanced to interview+" value={String(conversion)} detail="Recruiter screen or later"/>
        <Metric icon={<Target/>} label="Average role fit" value={jobs.length ? averageFit + '%' : '—'} detail="Your own assessment"/>
      </section>
      <section className="stage-strip" aria-label="Filter by pipeline stage">{stages.slice(0, 5).map((s, i) => <div className="stage-cell" key={s}><button type="button" className={'stage-filter ' + (filter === s ? 'is-active' : '')} aria-pressed={filter === s} onClick={() => { setActive('Pipeline'); setFilter(filter === s ? 'All stages' : s); }}><span className="stage-number">{String(count(s)).padStart(2, '0')}</span><span className="stage-name">{s}</span></button>{i < 4 && <span className="stage-arrow" aria-hidden="true">›</span>}</div>)}</section>
      <section className="panel">
        <div className="panel-head"><div><h2>{active === 'Follow-ups' ? 'Needs your attention' : 'Your opportunities'}</h2><p>{active === 'Follow-ups' ? 'Roles with a follow-up date today or earlier.' : 'Keep every application and next step in one place.'}</p></div><div className="data-actions"><input ref={fileInput} className="file-input" type="file" accept=".csv,text/csv" aria-label="Import CareerOS CSV" onChange={importCsv}/><button className="ghost" onClick={() => fileInput.current?.click()}>Import CSV</button><button className="ghost" onClick={exportCsv}><Download size={15}/> Export CSV</button></div></div>
        <div className="toolbar"><div className="search"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search company, role or location…"/></div><div className="filter-wrap"><Filter size={15}/><select value={filter} onChange={e => setFilter(e.target.value)}><option>All stages</option>{stages.map(s => <option key={s}>{s}</option>)}</select><ChevronDown size={14}/></div></div>
        {active === 'Pipeline' ? <div className="pipeline-board">{stages.map(stage => <section className="pipeline-column" key={stage}><header><b>{stage}</b><span>{visible.filter(job => job.stage === stage).length}</span></header>{visible.filter(job => job.stage === stage).map(job => <article className="pipeline-card" key={job.id}><button className="pipeline-card-title" onClick={() => openEdit(job)}>{job.company}<small>{job.role}</small></button><div className="pipeline-card-meta"><span>{job.location || 'Location not set'}</span><b>{job.fit}% fit</b></div>{job.nextStep && <p>{job.nextStep}</p>}<select aria-label={'Move ' + job.company + ' to another stage'} value={job.stage} onChange={e => updateJobs(old => old.map(item => item.id === job.id ? { ...item, stage: e.target.value as Stage } : item))}>{stages.map(option => <option key={option}>{option}</option>)}</select></article>)}{visible.filter(job => job.stage === stage).length === 0 && <p className="pipeline-empty">No roles here yet</p>}</section>)}</div> : <div className="table-wrap"><table><thead><tr><th>COMPANY / ROLE</th><th>POSTED</th><th className="visa-cell">VISA SPONSORSHIP</th><th>RECOMMENDED CV</th><th className="salary-cell">EXPECTED SALARY (INR)</th><th>STAGE</th><th>ROLE FIT</th><th className="next-action-cell">NEXT ACTION</th><th>FOLLOW-UP</th><th></th></tr></thead><tbody>
          {visible.filter(j => active !== 'Follow-ups' || followUps.some(f => f.id === j.id)).map(job => <tr key={job.id}>
            <td><button className="role-link" onClick={() => openEdit(job)}>{job.company}<small>{job.role}</small></button><span className="location">{job.location || 'Location not set'}</span>{(job.url.startsWith('https://') || job.url.startsWith('http://')) && <a className="job-link" href={job.url} target="_blank" rel="noopener noreferrer">Open job post <ArrowUpRight size={11}/></a>}</td>
            <td>{job.datePosted || 'Not disclosed'}</td>
            <td className="visa-cell">{job.visaSponsorship || 'Not stated — verify'}</td>
            <td>{job.cvUrl ? <a className="job-link" href={job.cvUrl} target="_blank" rel="noopener noreferrer">{job.recommendedCv || 'Open CV'} <ArrowUpRight size={11}/></a> : job.recommendedCv || 'Not selected'}</td>
            <td className="salary-cell">{job.expectedSalaryInr || 'Set expectation'}</td>
            <td><select className={'stage-select stage-' + job.stage.toLowerCase().replace(/ /g, '-')} value={job.stage} onChange={e => updateJobs(old => old.map(j => j.id === job.id ? { ...j, stage: e.target.value as Stage } : j))}>{stages.map(s => <option key={s}>{s}</option>)}</select></td>
            <td><div className="fit"><span className="fit-track"><i style={{ width: job.fit + '%' }}/></span><b>{job.fit}%</b></div></td>
            <td className="next-action-cell">{job.nextStep || 'Add a next action'}</td>
            <td className={'date-cell ' + (job.followUp && job.followUp <= new Date().toISOString().slice(0, 10) && !['Rejected', 'Withdrawn', 'Offer'].includes(job.stage) ? 'overdue' : '')}>{job.followUp || '—'}{job.followUp && job.followUp <= new Date().toISOString().slice(0, 10) && !['Rejected', 'Withdrawn', 'Offer'].includes(job.stage) && <small className="due-label">Due</small>}</td>
            <td><button className="icon-button" title="Delete role" onClick={() => remove(job.id)}><Trash2 size={15}/></button></td>
          </tr>)}
          {visible.filter(j => active !== 'Follow-ups' || followUps.some(f => f.id === j.id)).length === 0 && <tr><td colSpan={10}><div className="empty"><div className="empty-icon"><BriefcaseBusiness/></div><b>No opportunities found</b><span>Add a role or adjust your search and filters.</span><button className="primary small" onClick={openNew}>Add your first role</button></div></td></tr>}
        </tbody></table></div>}
        <div className="panel-foot"><span>Showing {visible.filter(j => active !== 'Follow-ups' || followUps.some(f => f.id === j.id)).length} of {jobs.length} opportunities</span><span><span className="live-dot"/> Master list: GitHub · Save changes to publish</span></div>
      </section>
      <footer>CAREEROS <span>·</span> BUILD YOUR NEXT CHAPTER WITH INTENTION</footer>
    </main>
    {showForm && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowForm(false); }}><form className="modal" onSubmit={save}>
      <div className="modal-head"><div><span className="eyebrow">OPPORTUNITY DETAILS</span><h2>{editing ? 'Edit opportunity' : 'Add an opportunity'}</h2></div><button type="button" className="icon-button" onClick={() => setShowForm(false)}><X/></button></div>
      <div className="form-grid">
        <Field label="Company *"><input required value={draft.company} onChange={e => setDraft({ ...draft, company: e.target.value })} placeholder="e.g. Acme AI"/></Field>
        <Field label="Role title *"><input required value={draft.role} onChange={e => setDraft({ ...draft, role: e.target.value })} placeholder="e.g. Senior Product Manager"/></Field>
        <Field label="Location"><input value={draft.location} onChange={e => setDraft({ ...draft, location: e.target.value })} placeholder="City, country or remote"/></Field>
        <Field label="Job link"><input type="url" value={draft.url} onChange={e => setDraft({ ...draft, url: e.target.value })} placeholder="https://…"/></Field>
        <Field label="Date posted"><input value={draft.datePosted} onChange={e => setDraft({ ...draft, datePosted: e.target.value })} placeholder="e.g. 27 Nov 2026 / Not disclosed"/></Field>
        <Field label="Visa sponsorship"><input value={draft.visaSponsorship} onChange={e => setDraft({ ...draft, visaSponsorship: e.target.value })} placeholder="Yes / No / Not stated — verify"/></Field>
        <Field label="Recommended CV"><input value={draft.recommendedCv} onChange={e => setDraft({ ...draft, recommendedCv: e.target.value })} placeholder="AI Product CV / Platform CV"/></Field>
        <Field label="CV link"><input type="url" value={draft.cvUrl} onChange={e => setDraft({ ...draft, cvUrl: e.target.value })} placeholder="https://…"/></Field>
        <Field label="Expected salary to quote (INR)"><input value={draft.expectedSalaryInr} onChange={e => setDraft({ ...draft, expectedSalaryInr: e.target.value })} placeholder="e.g. ₹75–85 LPA; quote ₹80 LPA"/></Field>
        <Field label="Pipeline stage"><select value={draft.stage} onChange={e => setDraft({ ...draft, stage: e.target.value as Stage })}>{stages.map(s => <option key={s}>{s}</option>)}</select></Field>
        <Field label="Compensation"><input value={draft.salary} onChange={e => setDraft({ ...draft, salary: e.target.value })} placeholder="e.g. €110k base"/></Field>
        <Field label="Work arrangement"><select value={draft.workMode} onChange={e => setDraft({ ...draft, workMode: e.target.value })}><option>Remote</option><option>Hybrid</option><option>On-site</option><option>Flexible</option></select></Field>
        <Field label="Applied date"><input type="date" value={draft.appliedAt} onChange={e => setDraft({ ...draft, appliedAt: e.target.value })}/></Field>
        <Field label="Follow-up date"><input type="date" value={draft.followUp} onChange={e => setDraft({ ...draft, followUp: e.target.value })}/></Field>
        <Field label={'Role fit · ' + draft.fit + '%'}><input type="range" min="0" max="100" value={draft.fit} onChange={e => setDraft({ ...draft, fit: Number(e.target.value) })}/></Field>
        <Field label="Next action" wide><input value={draft.nextStep} onChange={e => setDraft({ ...draft, nextStep: e.target.value })} placeholder="What is the very next thing to do?"/></Field>
        <Field label="Notes" wide><textarea rows={3} value={draft.notes} onChange={e => setDraft({ ...draft, notes: e.target.value })} placeholder="Recruiter details, interview notes, sponsorship questions…"/></Field>
      </div>
      <div className="modal-actions"><button type="button" className="ghost" onClick={() => setShowForm(false)}>Cancel</button><button className="primary" type="submit">{editing ? 'Save changes' : 'Add opportunity'} <ArrowUpRight size={16}/></button></div>
    </form></div>}
  </div>;
}
function Metric({ icon, label, value, detail, accent = false }: { icon: ReactNode; label: string; value: string; detail: string; accent?: boolean }) {
  return <div className="metric"><div className="metric-top"><span className="metric-icon">{icon}</span><span className="metric-label">{label}</span></div><div className={'metric-value ' + (accent ? 'warning' : '')}>{value}</div><div className="metric-detail">{detail}</div></div>;
}
function Field({ label, children, wide = false }: { label: string; children: React.ReactNode; wide?: boolean }) { return <label className={'field ' + (wide ? 'wide' : '')}><span>{label}</span>{children}</label>; }
export default App;