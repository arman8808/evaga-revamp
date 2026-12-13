'use client';
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import sitePageApi from '../../services/sitePageApi';

// ── Reusable field components ────────────────────────────────────────────────

const Label = ({ children }) => (
  <label className="block text-xs font-medium uppercase tracking-wider mb-1" style={{ color: 'var(--eev-stone)' }}>
    {children}
  </label>
);

const Input = ({ value, onChange, placeholder, multiline }) => {
  const base = "w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1";
  const style = { borderColor: 'var(--eev-line)', background: 'var(--eev-warm-white)', color: 'var(--eev-ink)' };
  if (multiline) return (
    <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      rows={3} className={`${base} resize-y`} style={style} />
  );
  return <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
    className={base} style={style} />;
};

const SectionBox = ({ title, children }) => (
  <div className="mb-8">
    <p className="text-xs uppercase tracking-widest font-semibold mb-4 pb-2 border-b" style={{ color: 'var(--eev-olive)', borderColor: 'var(--eev-line)' }}>
      {title}
    </p>
    {children}
  </div>
);

const HeaderEditor = ({ header, onChange }) => (
  <SectionBox title="Page Header">
    <div className="space-y-3">
      <div><Label>Eyebrow</Label><Input value={header.eyebrow || ''} onChange={v => onChange({ ...header, eyebrow: v })} /></div>
      <div><Label>Title</Label><Input value={header.title || ''} onChange={v => onChange({ ...header, title: v })} /></div>
      <div><Label>Subtitle</Label><Input value={header.subtitle || ''} onChange={v => onChange({ ...header, subtitle: v })} multiline /></div>
    </div>
  </SectionBox>
);

const StatsEditor = ({ stats, onChange }) => (
  <SectionBox title="Stats / Numbers">
    {stats.map((s, i) => (
      <div key={i} className="grid grid-cols-[1fr_2fr] gap-3 mb-3">
        <div><Label>Number</Label><Input value={s.n || ''} onChange={v => { const a = [...stats]; a[i] = { ...s, n: v }; onChange(a); }} placeholder="1,200+" /></div>
        <div><Label>Label</Label><Input value={s.label || ''} onChange={v => { const a = [...stats]; a[i] = { ...s, label: v }; onChange(a); }} placeholder="Celebrations planned" /></div>
      </div>
    ))}
  </SectionBox>
);

const ValuesEditor = ({ values, onChange, label = 'Values' }) => (
  <SectionBox title={label}>
    {values.map((v, i) => (
      <div key={i} className="border rounded p-4 mb-4 space-y-3" style={{ borderColor: 'var(--eev-line)' }}>
        <div className="grid grid-cols-[80px_1fr] gap-3">
          <div><Label>No.</Label><Input value={v.n || ''} onChange={val => { const a = [...values]; a[i] = { ...v, n: val }; onChange(a); }} /></div>
          <div><Label>Heading</Label><Input value={v.heading || ''} onChange={val => { const a = [...values]; a[i] = { ...v, heading: val }; onChange(a); }} /></div>
        </div>
        <div><Label>Body</Label><Input value={v.body || ''} onChange={val => { const a = [...values]; a[i] = { ...v, body: val }; onChange(a); }} multiline /></div>
      </div>
    ))}
  </SectionBox>
);

// ── Page editors ─────────────────────────────────────────────────────────────

function OurStoryEditor({ data, setData }) {
  const h = data.header || {};
  const stats = data.stats || [{ n: '1,200+', label: 'Celebrations planned' }, { n: '5', label: 'Specialist collections' }, { n: '17', label: 'Occasions we serve' }, { n: '4.9★', label: 'Average family rating' }];
  const vals = data.values || [{ n: '01', heading: '', body: '' }, { n: '02', heading: '', body: '' }, { n: '03', heading: '', body: '' }];
  const ms = data.milestones || [{ year: '2019', heading: '', body: '' }];
  const origin = data.origin || {};
  const paragraphs = origin.paragraphs || ['', '', ''];

  return (
    <>
      <HeaderEditor header={h} onChange={v => setData(d => ({ ...d, header: v }))} />

      <SectionBox title="Origin Section">
        <div className="mb-3"><Label>Heading (HTML allowed for line breaks)</Label>
          <Input value={origin.heading || ''} onChange={v => setData(d => ({ ...d, origin: { ...d.origin, heading: v } }))} /></div>
        {paragraphs.map((p, i) => (
          <div key={i} className="mb-3"><Label>Paragraph {i + 1}</Label>
            <Input value={p} onChange={v => { const a = [...paragraphs]; a[i] = v; setData(d => ({ ...d, origin: { ...d.origin, paragraphs: a } })); }} multiline /></div>
        ))}
      </SectionBox>

      <StatsEditor stats={stats} onChange={v => setData(d => ({ ...d, stats: v }))} />
      <ValuesEditor values={vals} onChange={v => setData(d => ({ ...d, values: v }))} label="Values (3 pillars)" />

      <SectionBox title="Timeline / Milestones">
        {ms.map((m, i) => (
          <div key={i} className="border rounded p-4 mb-4 space-y-3" style={{ borderColor: 'var(--eev-line)' }}>
            <div className="grid grid-cols-[100px_1fr] gap-3">
              <div><Label>Year</Label><Input value={m.year || ''} onChange={v => { const a = [...ms]; a[i] = { ...m, year: v }; setData(d => ({ ...d, milestones: a })); }} /></div>
              <div><Label>Heading</Label><Input value={m.heading || ''} onChange={v => { const a = [...ms]; a[i] = { ...m, heading: v }; setData(d => ({ ...d, milestones: a })); }} /></div>
            </div>
            <div><Label>Body</Label><Input value={m.body || ''} onChange={v => { const a = [...ms]; a[i] = { ...m, body: v }; setData(d => ({ ...d, milestones: a })); }} multiline /></div>
            <button onClick={() => setData(d => ({ ...d, milestones: ms.filter((_, j) => j !== i) }))}
              className="text-xs text-red-500 hover:underline">Remove</button>
          </div>
        ))}
        <button onClick={() => setData(d => ({ ...d, milestones: [...ms, { year: '', heading: '', body: '' }] }))}
          className="text-xs uppercase tracking-wider font-medium hover:opacity-70" style={{ color: 'var(--eev-forest)' }}>
          + Add Milestone
        </button>
      </SectionBox>
    </>
  );
}

function OurWorkEditor({ data, setData }) {
  const h = data.header || {};
  const stats = data.stats || [{ n: '1,200+', label: 'Celebrations planned' }, { n: '5★', label: 'Average family review' }, { n: '17', label: 'Occasions we serve' }, { n: '5+', label: 'Years in Bengaluru' }];
  const cats = data.categories || [{ label: 'Baby Showers', count: '80+' }, { label: 'First Birthdays', count: '120+' }];
  const testi = data.testimonials || [{ quote: '', name: '', occasion: '' }];

  return (
    <>
      <HeaderEditor header={h} onChange={v => setData(d => ({ ...d, header: v }))} />
      <StatsEditor stats={stats} onChange={v => setData(d => ({ ...d, stats: v }))} />

      <SectionBox title="Category Counts">
        {cats.map((c, i) => (
          <div key={i} className="grid grid-cols-[2fr_1fr_auto] gap-3 mb-3 items-end">
            <div><Label>Category</Label><Input value={c.label || ''} onChange={v => { const a = [...cats]; a[i] = { ...c, label: v }; setData(d => ({ ...d, categories: a })); }} /></div>
            <div><Label>Count</Label><Input value={c.count || ''} onChange={v => { const a = [...cats]; a[i] = { ...c, count: v }; setData(d => ({ ...d, categories: a })); }} /></div>
            <button onClick={() => setData(d => ({ ...d, categories: cats.filter((_, j) => j !== i) }))}
              className="mb-1 text-xs text-red-400 hover:underline">✕</button>
          </div>
        ))}
        <button onClick={() => setData(d => ({ ...d, categories: [...cats, { label: '', count: '' }] }))}
          className="text-xs uppercase tracking-wider font-medium hover:opacity-70" style={{ color: 'var(--eev-forest)' }}>
          + Add Category
        </button>
      </SectionBox>

      <SectionBox title="Testimonials">
        {testi.map((t, i) => (
          <div key={i} className="border rounded p-4 mb-4 space-y-3" style={{ borderColor: 'var(--eev-line)' }}>
            <div><Label>Quote</Label><Input value={t.quote || ''} onChange={v => { const a = [...testi]; a[i] = { ...t, quote: v }; setData(d => ({ ...d, testimonials: a })); }} multiline /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Name</Label><Input value={t.name || ''} onChange={v => { const a = [...testi]; a[i] = { ...t, name: v }; setData(d => ({ ...d, testimonials: a })); }} /></div>
              <div><Label>Occasion</Label><Input value={t.occasion || ''} onChange={v => { const a = [...testi]; a[i] = { ...t, occasion: v }; setData(d => ({ ...d, testimonials: a })); }} placeholder="Baby Shower · Koramangala" /></div>
            </div>
            <button onClick={() => setData(d => ({ ...d, testimonials: testi.filter((_, j) => j !== i) }))}
              className="text-xs text-red-500 hover:underline">Remove</button>
          </div>
        ))}
        <button onClick={() => setData(d => ({ ...d, testimonials: [...testi, { quote: '', name: '', occasion: '' }] }))}
          className="text-xs uppercase tracking-wider font-medium hover:opacity-70" style={{ color: 'var(--eev-forest)' }}>
          + Add Testimonial
        </button>
      </SectionBox>
    </>
  );
}

function OurWorldEditor({ data, setData }) {
  const h = data.header || {};
  const teamList = data.teams || [];
  const vals = data.values || [{ n: '01', heading: '', body: '' }, { n: '02', heading: '', body: '' }, { n: '03', heading: '', body: '' }];

  return (
    <>
      <HeaderEditor header={h} onChange={v => setData(d => ({ ...d, header: v }))} />

      <SectionBox title="Specialist Teams">
        {teamList.map((t, i) => (
          <div key={i} className="border rounded p-4 mb-4 space-y-3" style={{ borderColor: 'var(--eev-line)' }}>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Eyebrow</Label><Input value={t.eyebrow || ''} onChange={v => { const a = [...teamList]; a[i] = { ...t, eyebrow: v }; setData(d => ({ ...d, teams: a })); }} /></div>
              <div><Label>Link (href)</Label><Input value={t.href || ''} onChange={v => { const a = [...teamList]; a[i] = { ...t, href: v }; setData(d => ({ ...d, teams: a })); }} /></div>
            </div>
            <div><Label>Title</Label><Input value={t.title || ''} onChange={v => { const a = [...teamList]; a[i] = { ...t, title: v }; setData(d => ({ ...d, teams: a })); }} /></div>
            <div><Label>Description</Label><Input value={t.description || ''} onChange={v => { const a = [...teamList]; a[i] = { ...t, description: v }; setData(d => ({ ...d, teams: a })); }} multiline /></div>
            <div><Label>Occasions (comma separated)</Label>
              <Input value={(t.occasions || []).join(', ')} onChange={v => { const a = [...teamList]; a[i] = { ...t, occasions: v.split(',').map(s => s.trim()).filter(Boolean) }; setData(d => ({ ...d, teams: a })); }} />
            </div>
            <button onClick={() => setData(d => ({ ...d, teams: teamList.filter((_, j) => j !== i) }))}
              className="text-xs text-red-500 hover:underline">Remove Team</button>
          </div>
        ))}
        <button onClick={() => setData(d => ({ ...d, teams: [...teamList, { eyebrow: '', title: '', description: '', href: '', occasions: [] }] }))}
          className="text-xs uppercase tracking-wider font-medium hover:opacity-70" style={{ color: 'var(--eev-forest)' }}>
          + Add Team
        </button>
      </SectionBox>

      <ValuesEditor values={vals} onChange={v => setData(d => ({ ...d, values: v }))} label="Shared Values (3 pillars)" />
    </>
  );
}

function CelebrationsEditor({ data, setData }) {
  const h = data.header || {};
  const cols = data.collections || [];
  const brand = data.brandStatement || {};

  return (
    <>
      <HeaderEditor header={h} onChange={v => setData(d => ({ ...d, header: v }))} />

      <SectionBox title="Collections">
        {cols.map((c, i) => (
          <div key={i} className="border rounded p-4 mb-4 space-y-3" style={{ borderColor: 'var(--eev-line)' }}>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Eyebrow</Label><Input value={c.eyebrow || ''} onChange={v => { const a = [...cols]; a[i] = { ...c, eyebrow: v }; setData(d => ({ ...d, collections: a })); }} /></div>
              <div><Label>Slug / href</Label><Input value={c.href || ''} onChange={v => { const a = [...cols]; a[i] = { ...c, href: v }; setData(d => ({ ...d, collections: a })); }} /></div>
            </div>
            <div><Label>Title</Label><Input value={c.title || ''} onChange={v => { const a = [...cols]; a[i] = { ...c, title: v }; setData(d => ({ ...d, collections: a })); }} /></div>
            <div><Label>Description</Label><Input value={c.description || ''} onChange={v => { const a = [...cols]; a[i] = { ...c, description: v }; setData(d => ({ ...d, collections: a })); }} multiline /></div>
          </div>
        ))}
        <button onClick={() => setData(d => ({ ...d, collections: [...cols, { eyebrow: '', title: '', description: '', href: '', slug: '' }] }))}
          className="text-xs uppercase tracking-wider font-medium hover:opacity-70" style={{ color: 'var(--eev-forest)' }}>
          + Add Collection
        </button>
      </SectionBox>

      <SectionBox title="Brand Statement Section">
        <div className="mb-3"><Label>Title (HTML for line breaks)</Label>
          <Input value={brand.title || ''} onChange={v => setData(d => ({ ...d, brandStatement: { ...d.brandStatement, title: v } }))} /></div>
        <div><Label>Body</Label>
          <Input value={brand.body || ''} onChange={v => setData(d => ({ ...d, brandStatement: { ...d.brandStatement, body: v } }))} multiline /></div>
      </SectionBox>
    </>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

const PAGES = [
  { key: 'our-story',    label: 'Our Story',    Editor: OurStoryEditor },
  { key: 'our-work',     label: 'Our Work',     Editor: OurWorkEditor },
  { key: 'our-world',    label: 'Our World',    Editor: OurWorldEditor },
  { key: 'celebrations', label: 'Celebrations', Editor: CelebrationsEditor },
];

export default function AdminSitePages() {
  const [activeKey, setActiveKey] = useState('our-story');
  const [pageData, setPageData] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    sitePageApi.getPage(activeKey)
      .then(r => setPageData(r?.success && r.data ? r.data : {}))
      .catch(() => setPageData({}))
      .finally(() => setLoading(false));
  }, [activeKey]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await sitePageApi.upsertPage(activeKey, pageData);
      if (res?.success) toast.success('Page saved successfully');
      else toast.error('Save failed');
    } catch {
      toast.error('Save failed');
    } finally {
      setSaving(false);
    }
  };

  const active = PAGES.find(p => p.key === activeKey);
  const Editor = active?.Editor;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs uppercase tracking-widest font-medium mb-1" style={{ color: 'var(--eev-olive)' }}>
            Website Management
          </p>
          <h2 className="text-2xl" style={{ fontFamily: 'var(--font-cormorant), Georgia, serif', color: 'var(--eev-ink)' }}>
            Site Pages
          </h2>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2 rounded text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          style={{ background: 'var(--eev-forest)' }}
        >
          {saving ? 'Saving…' : 'Save Page'}
        </button>
      </div>

      {/* Page tabs */}
      <div className="flex gap-1 mb-8 border-b" style={{ borderColor: 'var(--eev-line)' }}>
        {PAGES.map(p => (
          <button
            key={p.key}
            onClick={() => setActiveKey(p.key)}
            className="px-4 py-2 text-sm font-medium transition-colors"
            style={{
              color: activeKey === p.key ? 'var(--eev-forest)' : 'var(--eev-stone)',
              borderBottom: activeKey === p.key ? '2px solid var(--eev-forest)' : '2px solid transparent',
              marginBottom: -1,
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Editor */}
      {loading ? (
        <p className="text-sm" style={{ color: 'var(--eev-stone)' }}>Loading…</p>
      ) : Editor ? (
        <Editor data={pageData} setData={setPageData} />
      ) : null}
    </div>
  );
}
