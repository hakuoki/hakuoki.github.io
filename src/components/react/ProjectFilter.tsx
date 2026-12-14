import { useState } from 'react';

import { projects as items } from '@/data/projects';
const categories = ['全部', ...new Set(items.map(item => item.kind))];

export default function ProjectFilter() {
  const [filter, setFilter] = useState('全部');
  return <div>
    <div className="flex flex-wrap gap-2 mb-6" aria-label="作品分类">
      {categories.map(kind => <button key={kind} type="button" aria-pressed={filter === kind} onClick={() => setFilter(kind)} className="btn-regular px-4 py-2 rounded-lg" style={filter === kind ? { outline: '2px solid var(--primary)' } : undefined}>{kind}</button>)}
    </div>
    <div className="grid gap-4" aria-live="polite">
      {items.filter(item => filter === '全部' || item.kind === filter).map(item => <article key={item.id} className="p-5 rounded-xl bg-(--btn-regular-bg)"><h2 className="font-bold text-xl mb-2">{item.href ? <a href={item.href} className="hover:underline">{item.title}</a> : item.title}</h2><p>{item.description}</p></article>)}
    </div>
  </div>;
}
