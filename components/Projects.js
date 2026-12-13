'use client';

import { useState } from 'react';
import { techChips, safeUrl, isFeatured, prettyTitle } from '../lib/format';

// Pick a project on the left; its details animate in on the right.
export default function Projects({ projects }) {
	const list = [...projects.filter(isFeatured), ...projects.filter((p) => !isFeatured(p))];
	const [sel, setSel] = useState(list[0]?.id);
	const cur = list.find((p) => p.id === sel) || list[0];

	if (!cur) return <div className="msg">No projects yet.</div>;

	const onKey = (e) => {
		if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return;
		e.preventDefault();
		const i = list.findIndex((p) => p.id === cur.id);
		const n = list[(i + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length];
		setSel(n.id);
		document.getElementById('pi-' + n.id)?.focus();
	};

	return (
		<div className="pv">
			<div className="side" role="tablist" aria-label="Projects" onKeyDown={onKey}>
				{list.map((p) => (
					<button
						key={p.id}
						id={'pi-' + p.id}
						role="tab"
						aria-selected={p.id === cur.id}
						tabIndex={p.id === cur.id ? 0 : -1}
						className={'pi' + (p.id === cur.id ? ' on' : '')}
						onClick={() => setSel(p.id)}
					>
						{prettyTitle(p.title)}
						{techChips(p.tech)[0] ? <small>{techChips(p.tech).join(' · ')}</small> : null}
					</button>
				))}
			</div>

			{/* key forces a remount so the animations replay on every switch */}
			<div className="detail" role="tabpanel" key={cur.id}>
				<div className="tagrow">{isFeatured(cur) ? <span className="tag">Featured</span> : null}</div>
				<h3>{prettyTitle(cur.title)}</h3>
				<div className="t">
					{techChips(cur.tech).map((t) => (
						<span key={t}>{t}</span>
					))}
				</div>
				<p>{cur.overview || cur.desc}</p>
				<div className="l">
					{safeUrl(cur.demo) && (
						<a className="btn p" href={safeUrl(cur.demo)} target="_blank" rel="noopener noreferrer">
							Live demo ↗
						</a>
					)}
					{safeUrl(cur.github) && (
						<a className="btn" href={safeUrl(cur.github)} target="_blank" rel="noopener noreferrer">
							View code ↗
						</a>
					)}
				</div>
			</div>
		</div>
	);
}
