var Vc = Object.defineProperty, Xp = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) Vc(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || Vc(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
};
const En = {
	DISPLAYED: "displayed",
	FLOOR: "floor",
	RING: "ring",
	RESIDENT: "resident",
	QUEUED: "queued",
	LOADING: "loading",
	PARSING: "parsing",
	FAILED: "failed",
	DEFERRED: "deferred",
	ANCESTOR: "ancestor"
}, Al = {
	[En.DISPLAYED]: "rgba(0, 224, 255, 0.30)",
	[En.FLOOR]: "rgba(12, 18, 32, 0.26)",
	[En.RING]: "rgba(12, 18, 32, 0.26)",
	[En.RESIDENT]: "rgba(12, 18, 32, 0.26)",
	[En.QUEUED]: "rgba(12, 18, 32, 0.26)",
	[En.LOADING]: "rgba(12, 18, 32, 0.26)",
	[En.PARSING]: "rgba(12, 18, 32, 0.26)",
	[En.FAILED]: "rgba(12, 18, 32, 0.26)",
	[En.DEFERRED]: "rgba(12, 18, 32, 0.26)"
}, Fe = {
	text: "#f4fbff",
	quality: "#fff278",
	grid: "#8aeeff",
	parent: "rgba(138,238,255,0.55)",
	reserve: "#ff9cf0",
	seam: "#ffc46b",
	ring: "#b7b5ff",
	baseline: "#8ba7b8",
	processing: "#d1afff",
	failed: "#ff829c",
	backdrop: "#404040",
	frustum: "#ffffff"
}, Ei = [
	{
		label: "Warten",
		color: "#8c9daf"
	},
	{
		label: "Schatten",
		color: "#ffdb87"
	},
	{
		label: "Cache",
		color: "#a9dcff"
	},
	{
		label: "Laden",
		color: "#5aabf2"
	},
	{
		label: "Dekodieren",
		color: "#9ef0c0"
	},
	{
		label: "Vermaschen",
		color: "#63d79a"
	},
	{
		label: "Projizieren",
		color: "#2fae7a"
	},
	{
		label: "Relief",
		color: "#c9a6ff"
	},
	{
		label: "Aufbau",
		color: "#a87dff"
	},
	{
		label: "Anzeige",
		color: "#ffc46b"
	},
	{
		label: "Einfugen",
		color: "#ff9a4d"
	}
], Yr = {
	NONE: "none",
	ID: "id",
	ID_AND_ERROR: "id and error",
	ID_AND_STATS: "id and stats"
}, go = {
	ALL: "all",
	LIVE: "overview-live"
}, Ve = 12 + Ei.length, Kp = Ei.length, Qi = 12 + Ei.length - 1, Qp = 2 / 3, Zp = .2, Jp = Object.keys(Al), pn = {
	NONE: "",
	QUEUED: "○",
	LOADING: "◐",
	LOADED: "●",
	FAILED: "×",
	DEFERRED: "Ⅱ"
}, ks = [
	pn.NONE,
	pn.QUEUED,
	pn.LOADING,
	pn.LOADED,
	pn.FAILED,
	pn.DEFERRED
], ed = {
	[pn.QUEUED]: .25,
	[pn.LOADING]: .6,
	[pn.LOADED]: 1
}, wo = {
	INIT: "init",
	DISPOSE: "dispose",
	CAMERA: "camera",
	FRAME: "frame"
}, As = {
	ERROR: "error",
	READY: "ready",
	FRAME: "frame",
	DISPOSED: "disposed"
}, Ia = (e, t, n) => {
	const r = Math.min(t / Math.max(e.w, 1e-6), n / Math.max(e.h, 1e-6)), i = (t - e.w * r) / 2 - e.x * r, s = (n - e.h * r) / 2 - e.y * r;
	return {
		scale: r,
		offsetX: i,
		offsetY: s,
		matrix: new Float32Array([
			2 * r / t,
			0,
			0,
			0,
			0,
			-2 * r / n,
			0,
			0,
			0,
			0,
			1,
			0,
			2 * i / t - 1,
			1 - 2 * s / n,
			0,
			1
		])
	};
}, Lc = /* @__PURE__ */ new Map(), Kr = (e) => {
	const t = Lc.get(e);
	if (t) return t;
	const n = e.startsWith("#") ? [
		1,
		3,
		5
	].map((r) => parseInt(e.slice(r, r + 2), 16) / 255).concat(1) : (e.match(/[\d.]+/g) ?? []).map((r, i) => Number(r) / (i < 3 ? 255 : 1));
	return Lc.set(e, n), n;
}, Ma = (e) => {
	const t = [
		"B",
		"KiB",
		"MiB",
		"GiB"
	];
	let n = Math.max(0, e), r = 0;
	for (; n >= 1024 && r < t.length - 1;) n /= 1024, r += 1;
	return `${r === 0 ? Math.round(n) : Number(n.toFixed(1))} ${t[r]}`;
}, Pl = (e) => {
	const t = e.indexOf("#"), n = (t >= 0 ? e.slice(t + 1).replace(/^[\d/-]*:/, "") : e).split(/[?#]/)[0], r = n.match(/(?:^|[:/])(\d+[/_]\d+[/_]\d+)(?:\.[a-z0-9]+)?$/i);
	if (r) return r[1].replaceAll("_", "/");
	const i = n.split(/[/:]/).pop()?.replace(/\.(?:glb|gltf|b3dm|json)$/i, "").replace(/^_?mesh_/i, "") ?? "";
	return /^(?:tile|tileset|metadata|terrain|3d-tile)$/i.test(i) ? "" : i.length > 24 ? `${i.slice(0, 11)}…${i.slice(-10)}` : i;
}, td = (e, t, n, r, i) => {
	const s = [], o = [], c = Ia(n.view, n.width, n.height), u = t.tiles;
	for (const a of [...r].sort((l, h) => l.depth - h.depth)) {
		const l = a.record * Ve, [h, f, p, m, d, w] = a.transform, g = h * c.scale, v = f * c.scale, x = p * c.scale, b = m * c.scale, $ = d * c.scale + c.offsetX, O = w * c.scale + c.offsetY;
		if (l < 0 || l + Ve > u.length || u[l + 4] < 0 || a.width <= 0 || a.height <= 0 || !a.transform.every(Number.isFinite)) continue;
		const F = g * g + v * v + x * x + b * b, S = Math.abs(g * b - v * x), _ = Math.sqrt((F + Math.sqrt(Math.max(0, F ** 2 - 4 * S ** 2))) / 2), C = S / _;
		if (!Number.isFinite(_) || _ <= 0 || C / _ < .3) continue;
		const M = $ + (g * a.width + x * a.height) / 2, P = O + (v * a.width + b * a.height) / 2, N = (Math.abs(g) * a.width + Math.abs(x) * a.height) / 2, D = (Math.abs(v) * a.width + Math.abs(b) * a.height) / 2;
		if (M + N < 0 || P + D < 0 || M - N > n.width || P - D > n.height) continue;
		const j = u[l + 5], me = u[l + 8], oe = Math.min(a.width, a.height), H = Math.max(0, oe / 2 - Math.max(.5 / _, oe * .08)), U = 10 / _;
		let L = [];
		if (n.labels !== Yr.NONE && a.width * Math.hypot(g, v) >= 26 && a.height * C >= 12) {
			const Z = Pl(t.ids[a.record] ?? ""), W = Z.split("/"), ye = u[l + 10];
			n.labels === Yr.ID_AND_STATS && Number.isFinite(ye) && ye > 0 && W.push(Ma(ye)), n.labels === Yr.ID_AND_ERROR && Number.isFinite(u[l + 9]) && W.push(`${u[l + 9].toFixed(1)} px`), e.font = `${U}px monospace`;
			const ee = Math.max(...W.map((ae) => e.measureText(ae).width)), re = W.length * U;
			if (Z && ee + 4 / _ <= a.width && re + 2 / _ <= a.height) {
				const ae = ee / 2 + 2 / _, Ee = re / 2 + 1 / _, He = Math.abs(g) * ae + Math.abs(x) * Ee, X = Math.abs(v) * ae + Math.abs(b) * Ee, te = {
					left: M - He,
					right: M + He,
					top: P - X,
					bottom: P + X
				};
				s.some((K) => te.left < K.right && te.right > K.left && te.top < K.bottom && te.bottom > K.top) || (s.push(te), L = W, i?.({
					record: a.record,
					depth: a.depth,
					polygon: [
						M - g * ae - x * Ee,
						P - v * ae - b * Ee,
						M + g * ae - x * Ee,
						P + v * ae - b * Ee,
						M + g * ae + x * Ee,
						P + v * ae + b * Ee,
						M - g * ae + x * Ee,
						P - v * ae + b * Ee
					]
				}));
			}
		}
		o.push({
			face: a,
			transform: [
				g,
				v,
				x,
				b,
				$,
				O
			],
			fontSize: U,
			radius: H,
			phase: me,
			flags: j,
			hasError: !!(u[l + 6] || u[l + 7]),
			lines: L,
			scale: _
		});
	}
	for (let a = o.length - 1; a >= 0; a--) {
		const { face: l, transform: h, fontSize: f, radius: p, phase: m, flags: d, hasError: w, lines: g, scale: v } = o[a], [x, b, $, O, F, S] = h;
		e.setTransform(x * n.pixelRatio, b * n.pixelRatio, $ * n.pixelRatio, O * n.pixelRatio, F * n.pixelRatio, S * n.pixelRatio);
		const _ = (C, M, P, N = Fe.text) => {
			P * v < 3 || (e.font = `${P}px monospace`, e.strokeStyle = "rgba(0,0,0,.65)", e.lineWidth = 2 / v, e.lineJoin = "round", e.strokeText(C, l.width / 2, M), e.fillStyle = N, e.fillText(C, l.width / 2, M));
		};
		Math.min(l.width, l.height) * v >= 4 && (!(d & 4) || m) && (m >= 4 && _(ks[m], l.height / 2, p * .9, m === 4 ? Fe.failed : Fe.processing), d & 8 && w && _("≈", l.height / 2 + p * .78, p * .22)), g.forEach((C, M) => _(C, l.height / 2 + (M - (g.length - 1) / 2) * f, f));
	}
	e.setTransform(n.pixelRatio, 0, 0, n.pixelRatio, 0, 0);
}, nd = (e, t, n, r, i) => {
	const { width: s, height: o, pixelRatio: c, view: u } = n;
	if (e.setTransform(c, 0, 0, c, 0, 0), e.clearRect(0, 0, s, o), e.textAlign = "center", e.textBaseline = "middle", e.globalAlpha = n.opacity, r) {
		td(e, t, n, r, i);
		return;
	}
	const { scale: a, offsetX: l, offsetY: h } = Ia(u, s, o), f = (d, w, g, v, x = Fe.text) => {
		v < 3 || (e.font = `${v}px monospace`, e.strokeStyle = "rgba(0,0,0,.65)", e.lineWidth = 2, e.lineJoin = "round", e.strokeText(d, w, g), e.fillStyle = x, e.fillText(d, w, g));
	}, p = [], m = t.tiles;
	for (let d = 0; d < m.length; d += Ve) {
		const [w, g, v, x, b, $, O, F, S] = m.subarray(d, d + 9);
		if (b < 0) continue;
		const _ = (w + v / 2) * a + l, C = (g + x / 2) * a + h;
		if (_ < -v * a || C < -x * a || _ > s + v * a || C > o + x * a) continue;
		const M = Math.min(v, x) * a, P = Math.max(0, M / 2 - Math.max(.5, M * .08));
		if (M >= 4 && (!($ & 4) || S) && (S >= 4 && f(ks[S], _, C, P * .9, S === 4 ? Fe.failed : Fe.processing), $ & 8 && (O || F) && f("≈", _, C + P * .78, P * .22)), n.labels === Yr.NONE || v * a < 26 || x * a < 12) continue;
		const N = Pl(t.ids[d / Ve] ?? ""), D = N.split("/"), j = m[d + 10];
		n.labels === Yr.ID_AND_STATS && Number.isFinite(j) && j > 0 && D.push(Ma(j)), n.labels === Yr.ID_AND_ERROR && Number.isFinite(m[d + 9]) && D.push(`${m[d + 9].toFixed(1)} px`);
		const me = 10, oe = me, H = D.length * oe;
		e.font = `${me}px monospace`;
		const U = Math.max(...D.map((Z) => e.measureText(Z).width));
		if (!N || U + 4 > v * a || H + 2 > x * a) continue;
		const L = {
			left: _ - U / 2 - 2,
			right: _ + U / 2 + 2,
			top: C - H / 2 - 1,
			bottom: C + H / 2 + 1
		};
		p.some((Z) => L.left < Z.right && L.right > Z.left && L.top < Z.bottom && L.bottom > Z.top) || (p.push(L), i?.({
			record: d / Ve,
			depth: 0,
			polygon: [
				L.left,
				L.top,
				L.right,
				L.top,
				L.right,
				L.bottom,
				L.left,
				L.bottom
			]
		}), D.forEach((Z, W) => f(Z, _, C + (W - (D.length - 1) / 2) * oe, me)));
	}
}, Do = (e, t, n) => {
	const r = [];
	let i = -1;
	const s = t ? /* @__PURE__ */ new Map() : null, o = (S, _ = !1) => {
		if (!S || !s) return;
		const C = s.get(S[0]);
		if (C && (!_ || C.primitives.length >= 32)) return;
		const M = r.slice(-16);
		M.every(Number.isFinite) && (M.splice(0, 4, 6, 6, M[4] === 4 ? 3 : 5, M[4] === 4 ? 3 : 5), (M[4] === 1 || M[4] === 2) && (M[6] = Math.min(2, M[6])), M[4] === 6 && S[0].startsWith("step-") && (M[6] = 0, M[7] = .25), s.set(S[0], {
			id: S[0],
			label: S[1],
			primitives: C ? [...C.primitives, ...M] : M
		}));
	}, c = (S, _) => [
		S[0],
		S[1],
		S[2],
		S[3] * _
	], u = (S, _, C, M, P, N, D = "rgba(0,0,0,0)", j = 1, me, oe = !1) => {
		S.every(Number.isFinite) && (r.push(...S, _, C, M, P, ...c(Kr(N), j), ...c(Kr(D), j)), n?.(r.length - 16, i), o(me, oe));
	}, a = (S, _, C, M, P, N, D, j = 1, me) => u([
		S + C / 2,
		_ + M / 2,
		C / 2,
		M / 2
	], 0, P, 0, 0, N, D, j, me);
	if (e.extent) {
		const { x: S, y: _, w: C, h: M } = e.extent;
		a(S, _, C, M, 1, Fe.grid, void 0, 1, ["extent", "Tileset extent"]);
	}
	const l = e.tiles, h = [];
	let f = 0;
	const p = (S) => Array.from(l.subarray(S + 11, S + 11 + Kp)), m = ks.indexOf(pn.LOADED);
	for (let S = 0; S < l.length; S += Ve) {
		const _ = p(S).reduce((C, M) => C + M, 0);
		_ > 0 && l[S + 8] === m && h.push(_), f = Math.max(f, l[S + 10]);
	}
	h.sort((S, _) => S - _);
	const d = h.length ? h[h.length >> 1] : 0;
	let w = 0;
	for (let S = 0; S < l.length; S += Ve) w = Math.max(w, l[S + Qi]);
	const g = (S) => S > 0 && w > S ? Math.max(.15, Qp ** (w - S)) : 1, v = h.map((S) => Math.abs(S - d)).sort((S, _) => S - _), x = v.length ? v[v.length >> 1] : 0, b = h.length > 2 ? Math.max(d * 3, d + 4.4478 * x) : 1 / 0, $ = (S) => p(S).reduce((_, C) => _ + C, 0) > b;
	let O = 10240;
	for (; f / O > 100;) O *= 10;
	const F = s ? ["bytes", `1 cell = ${Ma(O)}`] : void 0;
	for (let S = 0; S < l.length; S += Ve) {
		i = S / Ve;
		const [_, C, M, P, N, D] = l.subarray(S, S + 6), j = $(S), [me, oe, H] = j ? [
			"slow",
			"Slow tile",
			Fe.failed
		] : D & 32 ? [
			"viewport",
			"Viewport",
			Fe.grid
		] : D & 64 ? [
			"seam",
			"Seam",
			Fe.seam
		] : D & 128 ? [
			"base",
			"Base",
			Fe.reserve
		] : D & 4 ? [
			"retained",
			"Outside views",
			Fe.baseline
		] : D & 1 ? [
			"base",
			"Base",
			Fe.reserve
		] : D & 2 ? [
			"ring",
			"LOD ring",
			Fe.ring
		] : N < 0 ? [
			"ancestor",
			"Coarser boundary",
			Fe.parent
		] : [
			"content",
			"Content",
			Fe.grid
		];
		a(_, C, M, P, j ? 1.6 : D & 3 ? 1 : N < 0 ? .5 : .6, H, N < 0 ? void 0 : D & 32 ? "rgba(0,224,255,0.30)" : D & 64 ? "rgba(255,196,107,0.22)" : D & 128 ? "rgba(255,156,240,0.18)" : Al[Jp[N]], j ? 1 : g(l[S + Qi]), [me, oe]);
	}
	for (let S = 0; S < l.length; S += Ve) {
		i = S / Ve;
		const [_, C, M, P, N, , , , , , D] = l.subarray(S, S + Ve);
		if (N < 0 || !(D > 0) || e.showSize === !1) continue;
		const j = Math.max(1, Math.min(100, Math.ceil(D / O))), me = Math.min(M, P) / 12, oe = me - me * .12, H = me, U = Zp * ($(S) ? 1 : g(l[S + Qi]));
		for (let L = 0; L < j; L++) a(_ + H + L % 10 * me, C + H + Math.floor(L / 10) * me, oe, oe, .6, Fe.baseline, Fe.baseline, U, F);
	}
	for (let S = 0; e.showStats !== !1 && S < l.length; S += Ve) {
		i = S / Ve;
		const [_, C, M, P, N, D, j, me, oe] = l.subarray(S, S + 9), H = p(S), U = H.reduce((ee, re) => ee + re, 0);
		if (N >= 0 && U > 0) {
			const ee = oe === m, re = ee ? 1 : d > 0 ? Math.min(.95, Math.max(.03, U / d)) : .25, ae = $(S) ? 1 : g(l[S + Qi]), Ee = Math.min(M, P) / 3, He = Ee * Math.sqrt(d > 0 ? Math.min(4, Math.max(.1, U / d)) : 1);
			let X = 0;
			H.forEach((te, K) => {
				if (!(te > 0)) return;
				const B = X + te / U * re;
				u([
					_ + M / 2,
					C + P / 2,
					He,
					He
				], 6, 1, X, B, Ei[K].color, void 0, ae * .85, [`step-${K}`, Ei[K].label]), X = B;
			}), u([
				_ + M / 2,
				C + P / 2,
				Ee,
				Ee
			], 1, 1.2, 1, 0, $(S) ? Fe.failed : ee ? Fe.quality : Fe.processing, void 0, ae, ["time", "Ring = median · area = time"]);
			continue;
		}
		if (N < 0 || D & 4 && !oe || D & 16 && j > 0 && (u([
			_ + M / 2,
			C + P / 2,
			3,
			3
		], 4, 0, 0, 0, Fe.quality, void 0, 1, ["quality-leaf", "Finest tile · target unmet"]), !oe)) continue;
		const L = Number.isFinite(j) ? D & 16 && j > 0 ? 0 : Math.max(Math.abs(j), Math.abs(me)) : 0;
		if (!L && !oe) continue;
		const Z = Math.min(M, P) / 2;
		L && u([
			_ + M / 2,
			C + P / 2,
			Z,
			Z
		], j < 0 ? 2 : 1, 1.2, L, 0, Fe.quality, void 0, 1, j < 0 ? ["quality-excess", "Finer than target"] : ["quality-detail", "Needs detail"]);
		const W = ed[ks[oe]] ?? 0;
		if (W <= 0) continue;
		const ye = Math.min(M, P) / 3;
		u([
			_ + M / 2,
			C + P / 2,
			ye,
			ye
		], 6, 1, 0, W, Fe.processing, void 0, .75, [`phase-${oe}`, [
			"",
			"Queued",
			"Downloading",
			"Ready"
		][oe]]), u([
			_ + M / 2,
			C + P / 2,
			ye,
			ye
		], 1, 1.2, 1, 0, Fe.processing, void 0, 1, [`phase-${oe}`, [
			"",
			"Queued",
			"Downloading",
			"Ready"
		][oe]], !0);
	}
	return s && t?.([...s.values()]), new Float32Array(r);
};
const Nc = 1e3, Zi = 1001, Dc = 1002, rd = 1006, id = 1008, sd = 1009, od = 1023, Ps = 2300, Go = 2301, xo = 2302, Gc = 2303, jc = 2400, Wc = 2401, qc = 2402;
const dn = "srgb", Yc = "srgb-linear", Hc = "linear", ad = "srgb", jo = 2e3;
function cd(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Xc(e) {
	return document.createElementNS("http://www.w3.org/1999/xhtml", e);
}
const Kc = {};
function Cl(e) {
	const t = e[0];
	if (typeof t == "string" && t.startsWith("TSL:")) {
		const n = e[1];
		n && n.isStackTrace ? e[0] += " " + n.getLocation() : e[1] = "Stack trace not available. Enable \"THREE.Node.captureStackTrace\" to capture stack traces.";
	}
	return e;
}
function Pt(...e) {
	e = Cl(e);
	const t = "THREE." + e.shift();
	{
		const n = e[0];
		n && n.isStackTrace ? console.warn(n.getError(t)) : console.warn(t, ...e);
	}
}
function dt(...e) {
	e = Cl(e);
	const t = "THREE." + e.shift();
	{
		const n = e[0];
		n && n.isStackTrace ? console.error(n.getError(t)) : console.error(t, ...e);
	}
}
function xi(...e) {
	const t = e.join(" ");
	t in Kc || (Kc[t] = !0, Pt(...e));
}
var Ol = class {
	addEventListener(e, t) {
		this._listeners === void 0 && (this._listeners = {});
		const n = this._listeners;
		n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
	}
	hasEventListener(e, t) {
		const n = this._listeners;
		return n === void 0 ? !1 : n[e] !== void 0 && n[e].indexOf(t) !== -1;
	}
	removeEventListener(e, t) {
		const n = this._listeners;
		if (n === void 0) return;
		const r = n[e];
		if (r !== void 0) {
			const i = r.indexOf(t);
			i !== -1 && r.splice(i, 1);
		}
	}
	dispatchEvent(e) {
		const t = this._listeners;
		if (t === void 0) return;
		const n = t[e.type];
		if (n !== void 0) {
			e.target = this;
			const r = n.slice(0);
			for (let i = 0, s = r.length; i < s; i++) r[i].call(this, e);
			e.target = null;
		}
	}
};
const xt = [
	"00",
	"01",
	"02",
	"03",
	"04",
	"05",
	"06",
	"07",
	"08",
	"09",
	"0a",
	"0b",
	"0c",
	"0d",
	"0e",
	"0f",
	"10",
	"11",
	"12",
	"13",
	"14",
	"15",
	"16",
	"17",
	"18",
	"19",
	"1a",
	"1b",
	"1c",
	"1d",
	"1e",
	"1f",
	"20",
	"21",
	"22",
	"23",
	"24",
	"25",
	"26",
	"27",
	"28",
	"29",
	"2a",
	"2b",
	"2c",
	"2d",
	"2e",
	"2f",
	"30",
	"31",
	"32",
	"33",
	"34",
	"35",
	"36",
	"37",
	"38",
	"39",
	"3a",
	"3b",
	"3c",
	"3d",
	"3e",
	"3f",
	"40",
	"41",
	"42",
	"43",
	"44",
	"45",
	"46",
	"47",
	"48",
	"49",
	"4a",
	"4b",
	"4c",
	"4d",
	"4e",
	"4f",
	"50",
	"51",
	"52",
	"53",
	"54",
	"55",
	"56",
	"57",
	"58",
	"59",
	"5a",
	"5b",
	"5c",
	"5d",
	"5e",
	"5f",
	"60",
	"61",
	"62",
	"63",
	"64",
	"65",
	"66",
	"67",
	"68",
	"69",
	"6a",
	"6b",
	"6c",
	"6d",
	"6e",
	"6f",
	"70",
	"71",
	"72",
	"73",
	"74",
	"75",
	"76",
	"77",
	"78",
	"79",
	"7a",
	"7b",
	"7c",
	"7d",
	"7e",
	"7f",
	"80",
	"81",
	"82",
	"83",
	"84",
	"85",
	"86",
	"87",
	"88",
	"89",
	"8a",
	"8b",
	"8c",
	"8d",
	"8e",
	"8f",
	"90",
	"91",
	"92",
	"93",
	"94",
	"95",
	"96",
	"97",
	"98",
	"99",
	"9a",
	"9b",
	"9c",
	"9d",
	"9e",
	"9f",
	"a0",
	"a1",
	"a2",
	"a3",
	"a4",
	"a5",
	"a6",
	"a7",
	"a8",
	"a9",
	"aa",
	"ab",
	"ac",
	"ad",
	"ae",
	"af",
	"b0",
	"b1",
	"b2",
	"b3",
	"b4",
	"b5",
	"b6",
	"b7",
	"b8",
	"b9",
	"ba",
	"bb",
	"bc",
	"bd",
	"be",
	"bf",
	"c0",
	"c1",
	"c2",
	"c3",
	"c4",
	"c5",
	"c6",
	"c7",
	"c8",
	"c9",
	"ca",
	"cb",
	"cc",
	"cd",
	"ce",
	"cf",
	"d0",
	"d1",
	"d2",
	"d3",
	"d4",
	"d5",
	"d6",
	"d7",
	"d8",
	"d9",
	"da",
	"db",
	"dc",
	"dd",
	"de",
	"df",
	"e0",
	"e1",
	"e2",
	"e3",
	"e4",
	"e5",
	"e6",
	"e7",
	"e8",
	"e9",
	"ea",
	"eb",
	"ec",
	"ed",
	"ee",
	"ef",
	"f0",
	"f1",
	"f2",
	"f3",
	"f4",
	"f5",
	"f6",
	"f7",
	"f8",
	"f9",
	"fa",
	"fb",
	"fc",
	"fd",
	"fe",
	"ff"
];
function za() {
	const e = Math.random() * 0xffffffff | 0, t = Math.random() * 0xffffffff | 0, n = Math.random() * 0xffffffff | 0, r = Math.random() * 0xffffffff | 0;
	return (xt[e & 255] + xt[e >> 8 & 255] + xt[e >> 16 & 255] + xt[e >> 24 & 255] + "-" + xt[t & 255] + xt[t >> 8 & 255] + "-" + xt[t >> 16 & 15 | 64] + xt[t >> 24 & 255] + "-" + xt[n & 63 | 128] + xt[n >> 8 & 255] + "-" + xt[n >> 16 & 255] + xt[n >> 24 & 255] + xt[r & 255] + xt[r >> 8 & 255] + xt[r >> 16 & 255] + xt[r >> 24 & 255]).toLowerCase();
}
function fe(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
function ud(e, t) {
	return (e % t + t) % t;
}
function bo(e, t, n) {
	return (1 - n) * e + n * t;
}
var ys = class Ul {
	static {
		Ul.prototype.isVector2 = !0;
	}
	constructor(t = 0, n = 0) {
		this.x = t, this.y = n;
	}
	get width() {
		return this.x;
	}
	set width(t) {
		this.x = t;
	}
	get height() {
		return this.y;
	}
	set height(t) {
		this.y = t;
	}
	set(t, n) {
		return this.x = t, this.y = n, this;
	}
	setScalar(t) {
		return this.x = t, this.y = t, this;
	}
	setX(t) {
		return this.x = t, this;
	}
	setY(t) {
		return this.y = t, this;
	}
	setComponent(t, n) {
		switch (t) {
			case 0:
				this.x = n;
				break;
			case 1:
				this.y = n;
				break;
			default: throw new Error("THREE.Vector2: index is out of range: " + t);
		}
		return this;
	}
	getComponent(t) {
		switch (t) {
			case 0: return this.x;
			case 1: return this.y;
			default: throw new Error("THREE.Vector2: index is out of range: " + t);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y);
	}
	copy(t) {
		return this.x = t.x, this.y = t.y, this;
	}
	add(t) {
		return this.x += t.x, this.y += t.y, this;
	}
	addScalar(t) {
		return this.x += t, this.y += t, this;
	}
	addVectors(t, n) {
		return this.x = t.x + n.x, this.y = t.y + n.y, this;
	}
	addScaledVector(t, n) {
		return this.x += t.x * n, this.y += t.y * n, this;
	}
	sub(t) {
		return this.x -= t.x, this.y -= t.y, this;
	}
	subScalar(t) {
		return this.x -= t, this.y -= t, this;
	}
	subVectors(t, n) {
		return this.x = t.x - n.x, this.y = t.y - n.y, this;
	}
	multiply(t) {
		return this.x *= t.x, this.y *= t.y, this;
	}
	multiplyScalar(t) {
		return this.x *= t, this.y *= t, this;
	}
	divide(t) {
		return this.x /= t.x, this.y /= t.y, this;
	}
	divideScalar(t) {
		return this.multiplyScalar(1 / t);
	}
	applyMatrix3(t) {
		const n = this.x, r = this.y, i = t.elements;
		return this.x = i[0] * n + i[3] * r + i[6], this.y = i[1] * n + i[4] * r + i[7], this;
	}
	min(t) {
		return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
	}
	max(t) {
		return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
	}
	clamp(t, n) {
		return this.x = fe(this.x, t.x, n.x), this.y = fe(this.y, t.y, n.y), this;
	}
	clampScalar(t, n) {
		return this.x = fe(this.x, t, n), this.y = fe(this.y, t, n), this;
	}
	clampLength(t, n) {
		const r = this.length();
		return this.divideScalar(r || 1).multiplyScalar(fe(r, t, n));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this;
	}
	dot(t) {
		return this.x * t.x + this.y * t.y;
	}
	cross(t) {
		return this.x * t.y - this.y * t.x;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	angle() {
		return Math.atan2(-this.y, -this.x) + Math.PI;
	}
	angleTo(t) {
		const n = Math.sqrt(this.lengthSq() * t.lengthSq());
		if (n === 0) return Math.PI / 2;
		const r = this.dot(t) / n;
		return Math.acos(fe(r, -1, 1));
	}
	distanceTo(t) {
		return Math.sqrt(this.distanceToSquared(t));
	}
	distanceToSquared(t) {
		const n = this.x - t.x, r = this.y - t.y;
		return n * n + r * r;
	}
	manhattanDistanceTo(t) {
		return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
	}
	setLength(t) {
		return this.normalize().multiplyScalar(t);
	}
	lerp(t, n) {
		return this.x += (t.x - this.x) * n, this.y += (t.y - this.y) * n, this;
	}
	lerpVectors(t, n, r) {
		return this.x = t.x + (n.x - t.x) * r, this.y = t.y + (n.y - t.y) * r, this;
	}
	equals(t) {
		return t.x === this.x && t.y === this.y;
	}
	fromArray(t, n = 0) {
		return this.x = t[n], this.y = t[n + 1], this;
	}
	toArray(t = [], n = 0) {
		return t[n] = this.x, t[n + 1] = this.y, t;
	}
	fromBufferAttribute(t, n) {
		return this.x = t.getX(n), this.y = t.getY(n), this;
	}
	rotateAround(t, n) {
		const r = Math.cos(n), i = Math.sin(n), s = this.x - t.x, o = this.y - t.y;
		return this.x = s * r - o * i + t.x, this.y = s * i + o * r + t.y, this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y;
	}
}, ri = class {
	constructor(e = 0, t = 0, n = 0, r = 1) {
		this.isQuaternion = !0, this._x = e, this._y = t, this._z = n, this._w = r;
	}
	static slerpFlat(e, t, n, r, i, s, o) {
		let c = n[r + 0], u = n[r + 1], a = n[r + 2], l = n[r + 3], h = i[s + 0], f = i[s + 1], p = i[s + 2], m = i[s + 3];
		if (l !== m || c !== h || u !== f || a !== p) {
			let d = c * h + u * f + a * p + l * m;
			d < 0 && (h = -h, f = -f, p = -p, m = -m, d = -d);
			let w = 1 - o;
			if (d < .9995) {
				const g = Math.acos(d), v = Math.sin(g);
				w = Math.sin(w * g) / v, o = Math.sin(o * g) / v, c = c * w + h * o, u = u * w + f * o, a = a * w + p * o, l = l * w + m * o;
			} else {
				c = c * w + h * o, u = u * w + f * o, a = a * w + p * o, l = l * w + m * o;
				const g = 1 / Math.sqrt(c * c + u * u + a * a + l * l);
				c *= g, u *= g, a *= g, l *= g;
			}
		}
		e[t] = c, e[t + 1] = u, e[t + 2] = a, e[t + 3] = l;
	}
	static multiplyQuaternionsFlat(e, t, n, r, i, s) {
		const o = n[r], c = n[r + 1], u = n[r + 2], a = n[r + 3], l = i[s], h = i[s + 1], f = i[s + 2], p = i[s + 3];
		return e[t] = o * p + a * l + c * f - u * h, e[t + 1] = c * p + a * h + u * l - o * f, e[t + 2] = u * p + a * f + o * h - c * l, e[t + 3] = a * p - o * l - c * h - u * f, e;
	}
	get x() {
		return this._x;
	}
	set x(e) {
		this._x = e, this._onChangeCallback();
	}
	get y() {
		return this._y;
	}
	set y(e) {
		this._y = e, this._onChangeCallback();
	}
	get z() {
		return this._z;
	}
	set z(e) {
		this._z = e, this._onChangeCallback();
	}
	get w() {
		return this._w;
	}
	set w(e) {
		this._w = e, this._onChangeCallback();
	}
	set(e, t, n, r) {
		return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._w);
	}
	copy(e) {
		return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
	}
	setFromEuler(e, t = !0) {
		const n = e._x, r = e._y, i = e._z, s = e._order, o = Math.cos, c = Math.sin, u = o(n / 2), a = o(r / 2), l = o(i / 2), h = c(n / 2), f = c(r / 2), p = c(i / 2);
		switch (s) {
			case "XYZ":
				this._x = h * a * l + u * f * p, this._y = u * f * l - h * a * p, this._z = u * a * p + h * f * l, this._w = u * a * l - h * f * p;
				break;
			case "YXZ":
				this._x = h * a * l + u * f * p, this._y = u * f * l - h * a * p, this._z = u * a * p - h * f * l, this._w = u * a * l + h * f * p;
				break;
			case "ZXY":
				this._x = h * a * l - u * f * p, this._y = u * f * l + h * a * p, this._z = u * a * p + h * f * l, this._w = u * a * l - h * f * p;
				break;
			case "ZYX":
				this._x = h * a * l - u * f * p, this._y = u * f * l + h * a * p, this._z = u * a * p - h * f * l, this._w = u * a * l + h * f * p;
				break;
			case "YZX":
				this._x = h * a * l + u * f * p, this._y = u * f * l + h * a * p, this._z = u * a * p - h * f * l, this._w = u * a * l - h * f * p;
				break;
			case "XZY":
				this._x = h * a * l - u * f * p, this._y = u * f * l - h * a * p, this._z = u * a * p + h * f * l, this._w = u * a * l + h * f * p;
				break;
			default: Pt("Quaternion: .setFromEuler() encountered an unknown order: " + s);
		}
		return t === !0 && this._onChangeCallback(), this;
	}
	setFromAxisAngle(e, t) {
		const n = t / 2, r = Math.sin(n);
		return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
	}
	setFromRotationMatrix(e) {
		const t = e.elements, n = t[0], r = t[4], i = t[8], s = t[1], o = t[5], c = t[9], u = t[2], a = t[6], l = t[10], h = n + o + l;
		if (h > 0) {
			const f = .5 / Math.sqrt(h + 1);
			this._w = .25 / f, this._x = (a - c) * f, this._y = (i - u) * f, this._z = (s - r) * f;
		} else if (n > o && n > l) {
			const f = 2 * Math.sqrt(1 + n - o - l);
			this._w = (a - c) / f, this._x = .25 * f, this._y = (r + s) / f, this._z = (i + u) / f;
		} else if (o > l) {
			const f = 2 * Math.sqrt(1 + o - n - l);
			this._w = (i - u) / f, this._x = (r + s) / f, this._y = .25 * f, this._z = (c + a) / f;
		} else {
			const f = 2 * Math.sqrt(1 + l - n - o);
			this._w = (s - r) / f, this._x = (i + u) / f, this._y = (c + a) / f, this._z = .25 * f;
		}
		return this._onChangeCallback(), this;
	}
	setFromUnitVectors(e, t) {
		let n = e.dot(t) + 1;
		return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
	}
	angleTo(e) {
		return 2 * Math.acos(Math.abs(fe(this.dot(e), -1, 1)));
	}
	rotateTowards(e, t) {
		const n = this.angleTo(e);
		if (n === 0) return this;
		const r = Math.min(1, t / n);
		return this.slerp(e, r), this;
	}
	identity() {
		return this.set(0, 0, 0, 1);
	}
	invert() {
		return this.conjugate();
	}
	conjugate() {
		return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
	}
	dot(e) {
		return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
	}
	lengthSq() {
		return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
	}
	length() {
		return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
	}
	normalize() {
		let e = this.length();
		return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
	}
	multiply(e) {
		return this.multiplyQuaternions(this, e);
	}
	premultiply(e) {
		return this.multiplyQuaternions(e, this);
	}
	multiplyQuaternions(e, t) {
		const n = e._x, r = e._y, i = e._z, s = e._w, o = t._x, c = t._y, u = t._z, a = t._w;
		return this._x = n * a + s * o + r * u - i * c, this._y = r * a + s * c + i * o - n * u, this._z = i * a + s * u + n * c - r * o, this._w = s * a - n * o - r * c - i * u, this._onChangeCallback(), this;
	}
	slerp(e, t) {
		let n = e._x, r = e._y, i = e._z, s = e._w, o = this.dot(e);
		o < 0 && (n = -n, r = -r, i = -i, s = -s, o = -o);
		let c = 1 - t;
		if (o < .9995) {
			const u = Math.acos(o), a = Math.sin(u);
			c = Math.sin(c * u) / a, t = Math.sin(t * u) / a, this._x = this._x * c + n * t, this._y = this._y * c + r * t, this._z = this._z * c + i * t, this._w = this._w * c + s * t, this._onChangeCallback();
		} else this._x = this._x * c + n * t, this._y = this._y * c + r * t, this._z = this._z * c + i * t, this._w = this._w * c + s * t, this.normalize();
		return this;
	}
	slerpQuaternions(e, t, n) {
		return this.copy(e).slerp(t, n);
	}
	random() {
		const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), r = Math.sqrt(1 - n), i = Math.sqrt(n);
		return this.set(r * Math.sin(e), r * Math.cos(e), i * Math.sin(t), i * Math.cos(t));
	}
	equals(e) {
		return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
	}
	fromArray(e, t = 0) {
		return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
	}
	fromBufferAttribute(e, t) {
		return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
	}
	toJSON() {
		return this.toArray();
	}
	_onChange(e) {
		return this._onChangeCallback = e, this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x, yield this._y, yield this._z, yield this._w;
	}
}, z = class Rl {
	static {
		Rl.prototype.isVector3 = !0;
	}
	constructor(t = 0, n = 0, r = 0) {
		this.x = t, this.y = n, this.z = r;
	}
	set(t, n, r) {
		return r === void 0 && (r = this.z), this.x = t, this.y = n, this.z = r, this;
	}
	setScalar(t) {
		return this.x = t, this.y = t, this.z = t, this;
	}
	setX(t) {
		return this.x = t, this;
	}
	setY(t) {
		return this.y = t, this;
	}
	setZ(t) {
		return this.z = t, this;
	}
	setComponent(t, n) {
		switch (t) {
			case 0:
				this.x = n;
				break;
			case 1:
				this.y = n;
				break;
			case 2:
				this.z = n;
				break;
			default: throw new Error("THREE.Vector3: index is out of range: " + t);
		}
		return this;
	}
	getComponent(t) {
		switch (t) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			default: throw new Error("THREE.Vector3: index is out of range: " + t);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y, this.z);
	}
	copy(t) {
		return this.x = t.x, this.y = t.y, this.z = t.z, this;
	}
	add(t) {
		return this.x += t.x, this.y += t.y, this.z += t.z, this;
	}
	addScalar(t) {
		return this.x += t, this.y += t, this.z += t, this;
	}
	addVectors(t, n) {
		return this.x = t.x + n.x, this.y = t.y + n.y, this.z = t.z + n.z, this;
	}
	addScaledVector(t, n) {
		return this.x += t.x * n, this.y += t.y * n, this.z += t.z * n, this;
	}
	sub(t) {
		return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
	}
	subScalar(t) {
		return this.x -= t, this.y -= t, this.z -= t, this;
	}
	subVectors(t, n) {
		return this.x = t.x - n.x, this.y = t.y - n.y, this.z = t.z - n.z, this;
	}
	multiply(t) {
		return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
	}
	multiplyScalar(t) {
		return this.x *= t, this.y *= t, this.z *= t, this;
	}
	multiplyVectors(t, n) {
		return this.x = t.x * n.x, this.y = t.y * n.y, this.z = t.z * n.z, this;
	}
	applyEuler(t) {
		return this.applyQuaternion(Qc.setFromEuler(t));
	}
	applyAxisAngle(t, n) {
		return this.applyQuaternion(Qc.setFromAxisAngle(t, n));
	}
	applyMatrix3(t) {
		const n = this.x, r = this.y, i = this.z, s = t.elements;
		return this.x = s[0] * n + s[3] * r + s[6] * i, this.y = s[1] * n + s[4] * r + s[7] * i, this.z = s[2] * n + s[5] * r + s[8] * i, this;
	}
	applyNormalMatrix(t) {
		return this.applyMatrix3(t).normalize();
	}
	applyMatrix4(t) {
		const n = this.x, r = this.y, i = this.z, s = t.elements, o = 1 / (s[3] * n + s[7] * r + s[11] * i + s[15]);
		return this.x = (s[0] * n + s[4] * r + s[8] * i + s[12]) * o, this.y = (s[1] * n + s[5] * r + s[9] * i + s[13]) * o, this.z = (s[2] * n + s[6] * r + s[10] * i + s[14]) * o, this;
	}
	applyQuaternion(t) {
		const n = this.x, r = this.y, i = this.z, s = t.x, o = t.y, c = t.z, u = t.w, a = 2 * (o * i - c * r), l = 2 * (c * n - s * i), h = 2 * (s * r - o * n);
		return this.x = n + u * a + o * h - c * l, this.y = r + u * l + c * a - s * h, this.z = i + u * h + s * l - o * a, this;
	}
	project(t) {
		return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
	}
	unproject(t) {
		return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
	}
	transformDirection(t) {
		const n = this.x, r = this.y, i = this.z, s = t.elements;
		return this.x = s[0] * n + s[4] * r + s[8] * i, this.y = s[1] * n + s[5] * r + s[9] * i, this.z = s[2] * n + s[6] * r + s[10] * i, this.normalize();
	}
	divide(t) {
		return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
	}
	divideScalar(t) {
		return this.multiplyScalar(1 / t);
	}
	min(t) {
		return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
	}
	max(t) {
		return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
	}
	clamp(t, n) {
		return this.x = fe(this.x, t.x, n.x), this.y = fe(this.y, t.y, n.y), this.z = fe(this.z, t.z, n.z), this;
	}
	clampScalar(t, n) {
		return this.x = fe(this.x, t, n), this.y = fe(this.y, t, n), this.z = fe(this.z, t, n), this;
	}
	clampLength(t, n) {
		const r = this.length();
		return this.divideScalar(r || 1).multiplyScalar(fe(r, t, n));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
	}
	dot(t) {
		return this.x * t.x + this.y * t.y + this.z * t.z;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	setLength(t) {
		return this.normalize().multiplyScalar(t);
	}
	lerp(t, n) {
		return this.x += (t.x - this.x) * n, this.y += (t.y - this.y) * n, this.z += (t.z - this.z) * n, this;
	}
	lerpVectors(t, n, r) {
		return this.x = t.x + (n.x - t.x) * r, this.y = t.y + (n.y - t.y) * r, this.z = t.z + (n.z - t.z) * r, this;
	}
	cross(t) {
		return this.crossVectors(this, t);
	}
	crossVectors(t, n) {
		const r = t.x, i = t.y, s = t.z, o = n.x, c = n.y, u = n.z;
		return this.x = i * u - s * c, this.y = s * o - r * u, this.z = r * c - i * o, this;
	}
	projectOnVector(t) {
		const n = t.lengthSq();
		if (n === 0) return this.set(0, 0, 0);
		const r = t.dot(this) / n;
		return this.copy(t).multiplyScalar(r);
	}
	projectOnPlane(t) {
		return vo.copy(this).projectOnVector(t), this.sub(vo);
	}
	reflect(t) {
		return this.sub(vo.copy(t).multiplyScalar(2 * this.dot(t)));
	}
	angleTo(t) {
		const n = Math.sqrt(this.lengthSq() * t.lengthSq());
		if (n === 0) return Math.PI / 2;
		const r = this.dot(t) / n;
		return Math.acos(fe(r, -1, 1));
	}
	distanceTo(t) {
		return Math.sqrt(this.distanceToSquared(t));
	}
	distanceToSquared(t) {
		const n = this.x - t.x, r = this.y - t.y, i = this.z - t.z;
		return n * n + r * r + i * i;
	}
	manhattanDistanceTo(t) {
		return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
	}
	setFromSpherical(t) {
		return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
	}
	setFromSphericalCoords(t, n, r) {
		const i = Math.sin(n) * t;
		return this.x = i * Math.sin(r), this.y = Math.cos(n) * t, this.z = i * Math.cos(r), this;
	}
	setFromCylindrical(t) {
		return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
	}
	setFromCylindricalCoords(t, n, r) {
		return this.x = t * Math.sin(n), this.y = r, this.z = t * Math.cos(n), this;
	}
	setFromMatrixPosition(t) {
		const n = t.elements;
		return this.x = n[12], this.y = n[13], this.z = n[14], this;
	}
	setFromMatrixScale(t) {
		const n = this.setFromMatrixColumn(t, 0).length(), r = this.setFromMatrixColumn(t, 1).length(), i = this.setFromMatrixColumn(t, 2).length();
		return this.x = n, this.y = r, this.z = i, this;
	}
	setFromMatrixColumn(t, n) {
		return this.fromArray(t.elements, n * 4);
	}
	setFromMatrix3Column(t, n) {
		return this.fromArray(t.elements, n * 3);
	}
	setFromEuler(t) {
		return this.x = t._x, this.y = t._y, this.z = t._z, this;
	}
	setFromColor(t) {
		return this.x = t.r, this.y = t.g, this.z = t.b, this;
	}
	equals(t) {
		return t.x === this.x && t.y === this.y && t.z === this.z;
	}
	fromArray(t, n = 0) {
		return this.x = t[n], this.y = t[n + 1], this.z = t[n + 2], this;
	}
	toArray(t = [], n = 0) {
		return t[n] = this.x, t[n + 1] = this.y, t[n + 2] = this.z, t;
	}
	fromBufferAttribute(t, n) {
		return this.x = t.getX(n), this.y = t.getY(n), this.z = t.getZ(n), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
	}
	randomDirection() {
		const t = Math.random() * Math.PI * 2, n = Math.random() * 2 - 1, r = Math.sqrt(1 - n * n);
		return this.x = r * Math.cos(t), this.y = n, this.z = r * Math.sin(t), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y, yield this.z;
	}
};
const vo = new z(), Qc = new ri();
var ii = class Bl {
	static {
		Bl.prototype.isMatrix3 = !0;
	}
	constructor(t, n, r, i, s, o, c, u, a) {
		this.elements = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		], t !== void 0 && this.set(t, n, r, i, s, o, c, u, a);
	}
	set(t, n, r, i, s, o, c, u, a) {
		const l = this.elements;
		return l[0] = t, l[1] = i, l[2] = c, l[3] = n, l[4] = s, l[5] = u, l[6] = r, l[7] = o, l[8] = a, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
	}
	copy(t) {
		const n = this.elements, r = t.elements;
		return n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], n[4] = r[4], n[5] = r[5], n[6] = r[6], n[7] = r[7], n[8] = r[8], this;
	}
	extractBasis(t, n, r) {
		return t.setFromMatrix3Column(this, 0), n.setFromMatrix3Column(this, 1), r.setFromMatrix3Column(this, 2), this;
	}
	setFromMatrix4(t) {
		const n = t.elements;
		return this.set(n[0], n[4], n[8], n[1], n[5], n[9], n[2], n[6], n[10]), this;
	}
	multiply(t) {
		return this.multiplyMatrices(this, t);
	}
	premultiply(t) {
		return this.multiplyMatrices(t, this);
	}
	multiplyMatrices(t, n) {
		const r = t.elements, i = n.elements, s = this.elements, o = r[0], c = r[3], u = r[6], a = r[1], l = r[4], h = r[7], f = r[2], p = r[5], m = r[8], d = i[0], w = i[3], g = i[6], v = i[1], x = i[4], b = i[7], $ = i[2], O = i[5], F = i[8];
		return s[0] = o * d + c * v + u * $, s[3] = o * w + c * x + u * O, s[6] = o * g + c * b + u * F, s[1] = a * d + l * v + h * $, s[4] = a * w + l * x + h * O, s[7] = a * g + l * b + h * F, s[2] = f * d + p * v + m * $, s[5] = f * w + p * x + m * O, s[8] = f * g + p * b + m * F, this;
	}
	multiplyScalar(t) {
		const n = this.elements;
		return n[0] *= t, n[3] *= t, n[6] *= t, n[1] *= t, n[4] *= t, n[7] *= t, n[2] *= t, n[5] *= t, n[8] *= t, this;
	}
	determinant() {
		const t = this.elements, n = t[0], r = t[1], i = t[2], s = t[3], o = t[4], c = t[5], u = t[6], a = t[7], l = t[8];
		return n * o * l - n * c * a - r * s * l + r * c * u + i * s * a - i * o * u;
	}
	invert() {
		const t = this.elements, n = t[0], r = t[1], i = t[2], s = t[3], o = t[4], c = t[5], u = t[6], a = t[7], l = t[8], h = l * o - c * a, f = c * u - l * s, p = a * s - o * u, m = n * h + r * f + i * p;
		if (m === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
		const d = 1 / m;
		return t[0] = h * d, t[1] = (i * a - l * r) * d, t[2] = (c * r - i * o) * d, t[3] = f * d, t[4] = (l * n - i * u) * d, t[5] = (i * s - c * n) * d, t[6] = p * d, t[7] = (r * u - a * n) * d, t[8] = (o * n - r * s) * d, this;
	}
	transpose() {
		let t;
		const n = this.elements;
		return t = n[1], n[1] = n[3], n[3] = t, t = n[2], n[2] = n[6], n[6] = t, t = n[5], n[5] = n[7], n[7] = t, this;
	}
	getNormalMatrix(t) {
		return this.setFromMatrix4(t).invert().transpose();
	}
	transposeIntoArray(t) {
		const n = this.elements;
		return t[0] = n[0], t[1] = n[3], t[2] = n[6], t[3] = n[1], t[4] = n[4], t[5] = n[7], t[6] = n[2], t[7] = n[5], t[8] = n[8], this;
	}
	setUvTransform(t, n, r, i, s, o, c) {
		const u = Math.cos(s), a = Math.sin(s);
		return this.set(r * u, r * a, -r * (u * o + a * c) + o + t, -i * a, i * u, -i * (-a * o + u * c) + c + n, 0, 0, 1), this;
	}
	scale(t, n) {
		return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(So.makeScale(t, n)), this;
	}
	rotate(t) {
		return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(So.makeRotation(-t)), this;
	}
	translate(t, n) {
		return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(So.makeTranslation(t, n)), this;
	}
	makeTranslation(t, n) {
		return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, n, 0, 0, 1), this;
	}
	makeRotation(t) {
		const n = Math.cos(t), r = Math.sin(t);
		return this.set(n, -r, 0, r, n, 0, 0, 0, 1), this;
	}
	makeScale(t, n) {
		return this.set(t, 0, 0, 0, n, 0, 0, 0, 1), this;
	}
	equals(t) {
		const n = this.elements, r = t.elements;
		for (let i = 0; i < 9; i++) if (n[i] !== r[i]) return !1;
		return !0;
	}
	fromArray(t, n = 0) {
		for (let r = 0; r < 9; r++) this.elements[r] = t[r + n];
		return this;
	}
	toArray(t = [], n = 0) {
		const r = this.elements;
		return t[n] = r[0], t[n + 1] = r[1], t[n + 2] = r[2], t[n + 3] = r[3], t[n + 4] = r[4], t[n + 5] = r[5], t[n + 6] = r[6], t[n + 7] = r[7], t[n + 8] = r[8], t;
	}
	clone() {
		return new this.constructor().fromArray(this.elements);
	}
};
const So = new ii(), Zc = new ii().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322), Jc = new ii().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);
function ld() {
	const e = {
		enabled: !0,
		workingColorSpace: Yc,
		spaces: {},
		convert: function(i, s, o) {
			return this.enabled === !1 || s === o || !s || !o || (this.spaces[s].transfer === "srgb" && (i.r = Cn(i.r), i.g = Cn(i.g), i.b = Cn(i.b)), this.spaces[s].primaries !== this.spaces[o].primaries && (i.applyMatrix3(this.spaces[s].toXYZ), i.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === "srgb" && (i.r = Hr(i.r), i.g = Hr(i.g), i.b = Hr(i.b))), i;
		},
		workingToColorSpace: function(i, s) {
			return this.convert(i, this.workingColorSpace, s);
		},
		colorSpaceToWorking: function(i, s) {
			return this.convert(i, s, this.workingColorSpace);
		},
		getPrimaries: function(i) {
			return this.spaces[i].primaries;
		},
		getTransfer: function(i) {
			return i === "" ? Hc : this.spaces[i].transfer;
		},
		getToneMappingMode: function(i) {
			return this.spaces[i].outputColorSpaceConfig.toneMappingMode || "standard";
		},
		getLuminanceCoefficients: function(i, s = this.workingColorSpace) {
			return i.fromArray(this.spaces[s].luminanceCoefficients);
		},
		define: function(i) {
			Object.assign(this.spaces, i);
		},
		_getMatrix: function(i, s, o) {
			return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ);
		},
		_getDrawingBufferColorSpace: function(i) {
			return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
		},
		_getUnpackColorSpace: function(i = this.workingColorSpace) {
			return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
		},
		fromWorkingColorSpace: function(i, s) {
			return xi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), e.workingToColorSpace(i, s);
		},
		toWorkingColorSpace: function(i, s) {
			return xi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), e.colorSpaceToWorking(i, s);
		}
	}, t = [
		.64,
		.33,
		.3,
		.6,
		.15,
		.06
	], n = [
		.2126,
		.7152,
		.0722
	], r = [.3127, .329];
	return e.define({
		[Yc]: {
			primaries: t,
			whitePoint: r,
			transfer: Hc,
			toXYZ: Zc,
			fromXYZ: Jc,
			luminanceCoefficients: n,
			workingColorSpaceConfig: { unpackColorSpace: dn },
			outputColorSpaceConfig: { drawingBufferColorSpace: dn }
		},
		[dn]: {
			primaries: t,
			whitePoint: r,
			transfer: ad,
			toXYZ: Zc,
			fromXYZ: Jc,
			luminanceCoefficients: n,
			outputColorSpaceConfig: { drawingBufferColorSpace: dn }
		}
	}), e;
}
const Kt = ld();
function Cn(e) {
	return e < .04045 ? e * .0773993808 : Math.pow(e * .9478672986 + .0521327014, 2.4);
}
function Hr(e) {
	return e < .0031308 ? e * 12.92 : 1.055 * Math.pow(e, .41666) - .055;
}
let zr;
var hd = class {
	static getDataURL(e, t = "image/png") {
		if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
		let n;
		if (e instanceof HTMLCanvasElement) n = e;
		else {
			zr === void 0 && (zr = Xc("canvas")), zr.width = e.width, zr.height = e.height;
			const r = zr.getContext("2d");
			e instanceof ImageData ? r.putImageData(e, 0, 0) : r.drawImage(e, 0, 0, e.width, e.height), n = zr;
		}
		return n.toDataURL(t);
	}
	static sRGBToLinear(e) {
		if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
			const t = Xc("canvas");
			t.width = e.width, t.height = e.height;
			const n = t.getContext("2d");
			n.drawImage(e, 0, 0, e.width, e.height);
			const r = n.getImageData(0, 0, e.width, e.height), i = r.data;
			for (let s = 0; s < i.length; s++) i[s] = Cn(i[s] / 255) * 255;
			return n.putImageData(r, 0, 0), t;
		} else if (e.data) {
			const t = e.data.slice(0);
			for (let n = 0; n < t.length; n++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(Cn(t[n] / 255) * 255) : t[n] = Cn(t[n]);
			return {
				data: t,
				width: e.width,
				height: e.height
			};
		} else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
	}
};
let fd = 0;
var pd = class {
	constructor(e = null) {
		this.isTextureSource = !0, Object.defineProperty(this, "id", { value: fd++ }), this.uuid = za(), this.data = e, this.dataReady = !0, this.version = 0;
	}
	getSize(e) {
		const t = this.data;
		return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t !== null ? e.set(t.width, t.height, t.depth || 0) : e.set(0, 0, 0), e;
	}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
	toJSON(e) {
		const t = e === void 0 || typeof e == "string";
		if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
		const n = {
			uuid: this.uuid,
			url: ""
		}, r = this.data;
		if (r !== null) {
			let i;
			if (Array.isArray(r)) {
				i = [];
				for (let s = 0, o = r.length; s < o; s++) r[s].isDataTexture ? i.push(To(r[s].image)) : i.push(To(r[s]));
			} else i = To(r);
			n.url = i;
		}
		return t || (e.images[this.uuid] = n), n;
	}
};
function To(e) {
	return typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap ? hd.getDataURL(e) : e.data ? {
		data: Array.from(e.data),
		width: e.width,
		height: e.height,
		type: e.data.constructor.name
	} : (Pt("Texture: Unable to serialize Texture."), {});
}
let dd = 0;
const _o = new z();
var ka = class gs extends Ol {
	constructor(t = gs.DEFAULT_IMAGE, n = gs.DEFAULT_MAPPING, r = Zi, i = Zi, s = rd, o = id, c = od, u = sd, a = gs.DEFAULT_ANISOTROPY, l = "") {
		super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: dd++ }), this.uuid = za(), this.name = "", this.source = new pd(t), this.mipmaps = [], this.mapping = n, this.channel = 0, this.wrapS = r, this.wrapT = i, this.magFilter = s, this.minFilter = o, this.anisotropy = a, this.format = c, this.internalFormat = null, this.type = u, this.offset = new ys(0, 0), this.repeat = new ys(1, 1), this.center = new ys(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new ii(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = l, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0, this.normalized = !1;
	}
	get width() {
		return this.source.getSize(_o).x;
	}
	get height() {
		return this.source.getSize(_o).y;
	}
	get depth() {
		return this.source.getSize(_o).z;
	}
	get image() {
		return this.source.data;
	}
	set image(t) {
		this.source.data = t;
	}
	updateMatrix() {
		this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
	}
	addUpdateRange(t, n) {
		this.updateRanges.push({
			start: t,
			count: n
		});
	}
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(t) {
		return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.normalized = t.normalized, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.renderTarget = t.renderTarget, this.isRenderTargetTexture = t.isRenderTargetTexture, this.isArrayTexture = t.isArrayTexture, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
	}
	setValues(t) {
		for (const n in t) {
			const r = t[n];
			if (r === void 0) {
				Pt(`Texture.setValues(): parameter '${n}' has value of undefined.`);
				continue;
			}
			const i = this[n];
			if (i === void 0) {
				Pt(`Texture.setValues(): property '${n}' does not exist.`);
				continue;
			}
			i && r && i.isVector2 && r.isVector2 || i && r && i.isVector3 && r.isVector3 || i && r && i.isMatrix3 && r.isMatrix3 ? i.copy(r) : this[n] = r;
		}
	}
	toJSON(t) {
		const n = t === void 0 || typeof t == "string";
		if (!n && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
		const r = {
			metadata: {
				version: 4.7,
				type: "Texture",
				generator: "Texture.toJSON"
			},
			uuid: this.uuid,
			name: this.name,
			image: this.source.toJSON(t).uuid,
			mapping: this.mapping,
			channel: this.channel,
			repeat: [this.repeat.x, this.repeat.y],
			offset: [this.offset.x, this.offset.y],
			center: [this.center.x, this.center.y],
			rotation: this.rotation,
			wrap: [this.wrapS, this.wrapT],
			format: this.format,
			internalFormat: this.internalFormat,
			type: this.type,
			normalized: this.normalized,
			colorSpace: this.colorSpace,
			minFilter: this.minFilter,
			magFilter: this.magFilter,
			anisotropy: this.anisotropy,
			flipY: this.flipY,
			generateMipmaps: this.generateMipmaps,
			premultiplyAlpha: this.premultiplyAlpha,
			unpackAlignment: this.unpackAlignment
		};
		return Object.keys(this.userData).length > 0 && (r.userData = this.userData), n || (t.textures[this.uuid] = r), r;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	transformUv(t) {
		if (this.mapping !== 300) return t;
		if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
			case Nc:
				t.x = t.x - Math.floor(t.x);
				break;
			case Zi:
				t.x = t.x < 0 ? 0 : 1;
				break;
			case Dc: Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
		}
		if (t.y < 0 || t.y > 1) switch (this.wrapT) {
			case Nc:
				t.y = t.y - Math.floor(t.y);
				break;
			case Zi:
				t.y = t.y < 0 ? 0 : 1;
				break;
			case Dc: Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
		}
		return this.flipY && (t.y = 1 - t.y), t;
	}
	set needsUpdate(t) {
		t === !0 && (this.version++, this.source.needsUpdate = !0);
	}
	set needsPMREMUpdate(t) {
		t === !0 && this.pmremVersion++;
	}
};
ka.DEFAULT_IMAGE = null;
ka.DEFAULT_MAPPING = 300;
ka.DEFAULT_ANISOTROPY = 1;
var eu = class Fl {
	static {
		Fl.prototype.isVector4 = !0;
	}
	constructor(t = 0, n = 0, r = 0, i = 1) {
		this.x = t, this.y = n, this.z = r, this.w = i;
	}
	get width() {
		return this.z;
	}
	set width(t) {
		this.z = t;
	}
	get height() {
		return this.w;
	}
	set height(t) {
		this.w = t;
	}
	set(t, n, r, i) {
		return this.x = t, this.y = n, this.z = r, this.w = i, this;
	}
	setScalar(t) {
		return this.x = t, this.y = t, this.z = t, this.w = t, this;
	}
	setX(t) {
		return this.x = t, this;
	}
	setY(t) {
		return this.y = t, this;
	}
	setZ(t) {
		return this.z = t, this;
	}
	setW(t) {
		return this.w = t, this;
	}
	setComponent(t, n) {
		switch (t) {
			case 0:
				this.x = n;
				break;
			case 1:
				this.y = n;
				break;
			case 2:
				this.z = n;
				break;
			case 3:
				this.w = n;
				break;
			default: throw new Error("THREE.Vector4: index is out of range: " + t);
		}
		return this;
	}
	getComponent(t) {
		switch (t) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			case 3: return this.w;
			default: throw new Error("THREE.Vector4: index is out of range: " + t);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y, this.z, this.w);
	}
	copy(t) {
		return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
	}
	add(t) {
		return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
	}
	addScalar(t) {
		return this.x += t, this.y += t, this.z += t, this.w += t, this;
	}
	addVectors(t, n) {
		return this.x = t.x + n.x, this.y = t.y + n.y, this.z = t.z + n.z, this.w = t.w + n.w, this;
	}
	addScaledVector(t, n) {
		return this.x += t.x * n, this.y += t.y * n, this.z += t.z * n, this.w += t.w * n, this;
	}
	sub(t) {
		return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
	}
	subScalar(t) {
		return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
	}
	subVectors(t, n) {
		return this.x = t.x - n.x, this.y = t.y - n.y, this.z = t.z - n.z, this.w = t.w - n.w, this;
	}
	multiply(t) {
		return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
	}
	multiplyScalar(t) {
		return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
	}
	applyMatrix4(t) {
		const n = this.x, r = this.y, i = this.z, s = this.w, o = t.elements;
		return this.x = o[0] * n + o[4] * r + o[8] * i + o[12] * s, this.y = o[1] * n + o[5] * r + o[9] * i + o[13] * s, this.z = o[2] * n + o[6] * r + o[10] * i + o[14] * s, this.w = o[3] * n + o[7] * r + o[11] * i + o[15] * s, this;
	}
	divide(t) {
		return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
	}
	divideScalar(t) {
		return this.multiplyScalar(1 / t);
	}
	setAxisAngleFromQuaternion(t) {
		this.w = 2 * Math.acos(t.w);
		const n = Math.sqrt(1 - t.w * t.w);
		return n < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / n, this.y = t.y / n, this.z = t.z / n), this;
	}
	setAxisAngleFromRotationMatrix(t) {
		let n, r, i, s;
		const u = t.elements, a = u[0], l = u[4], h = u[8], f = u[1], p = u[5], m = u[9], d = u[2], w = u[6], g = u[10];
		if (Math.abs(l - f) < .01 && Math.abs(h - d) < .01 && Math.abs(m - w) < .01) {
			if (Math.abs(l + f) < .1 && Math.abs(h + d) < .1 && Math.abs(m + w) < .1 && Math.abs(a + p + g - 3) < .1) return this.set(1, 0, 0, 0), this;
			n = Math.PI;
			const x = (a + 1) / 2, b = (p + 1) / 2, $ = (g + 1) / 2, O = (l + f) / 4, F = (h + d) / 4, S = (m + w) / 4;
			return x > b && x > $ ? x < .01 ? (r = 0, i = .707106781, s = .707106781) : (r = Math.sqrt(x), i = O / r, s = F / r) : b > $ ? b < .01 ? (r = .707106781, i = 0, s = .707106781) : (i = Math.sqrt(b), r = O / i, s = S / i) : $ < .01 ? (r = .707106781, i = .707106781, s = 0) : (s = Math.sqrt($), r = F / s, i = S / s), this.set(r, i, s, n), this;
		}
		let v = Math.sqrt((w - m) * (w - m) + (h - d) * (h - d) + (f - l) * (f - l));
		return Math.abs(v) < .001 && (v = 1), this.x = (w - m) / v, this.y = (h - d) / v, this.z = (f - l) / v, this.w = Math.acos((a + p + g - 1) / 2), this;
	}
	setFromMatrixPosition(t) {
		const n = t.elements;
		return this.x = n[12], this.y = n[13], this.z = n[14], this.w = n[15], this;
	}
	min(t) {
		return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
	}
	max(t) {
		return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
	}
	clamp(t, n) {
		return this.x = fe(this.x, t.x, n.x), this.y = fe(this.y, t.y, n.y), this.z = fe(this.z, t.z, n.z), this.w = fe(this.w, t.w, n.w), this;
	}
	clampScalar(t, n) {
		return this.x = fe(this.x, t, n), this.y = fe(this.y, t, n), this.z = fe(this.z, t, n), this.w = fe(this.w, t, n), this;
	}
	clampLength(t, n) {
		const r = this.length();
		return this.divideScalar(r || 1).multiplyScalar(fe(r, t, n));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
	}
	roundToZero() {
		return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
	}
	dot(t) {
		return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	setLength(t) {
		return this.normalize().multiplyScalar(t);
	}
	lerp(t, n) {
		return this.x += (t.x - this.x) * n, this.y += (t.y - this.y) * n, this.z += (t.z - this.z) * n, this.w += (t.w - this.w) * n, this;
	}
	lerpVectors(t, n, r) {
		return this.x = t.x + (n.x - t.x) * r, this.y = t.y + (n.y - t.y) * r, this.z = t.z + (n.z - t.z) * r, this.w = t.w + (n.w - t.w) * r, this;
	}
	equals(t) {
		return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
	}
	fromArray(t, n = 0) {
		return this.x = t[n], this.y = t[n + 1], this.z = t[n + 2], this.w = t[n + 3], this;
	}
	toArray(t = [], n = 0) {
		return t[n] = this.x, t[n + 1] = this.y, t[n + 2] = this.z, t[n + 3] = this.w, t;
	}
	fromBufferAttribute(t, n) {
		return this.x = t.getX(n), this.y = t.getY(n), this.z = t.getZ(n), this.w = t.getW(n), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y, yield this.z, yield this.w;
	}
}, Le = class Wo {
	static {
		Wo.prototype.isMatrix4 = !0;
	}
	constructor(t, n, r, i, s, o, c, u, a, l, h, f, p, m, d, w) {
		this.elements = [
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1
		], t !== void 0 && this.set(t, n, r, i, s, o, c, u, a, l, h, f, p, m, d, w);
	}
	set(t, n, r, i, s, o, c, u, a, l, h, f, p, m, d, w) {
		const g = this.elements;
		return g[0] = t, g[4] = n, g[8] = r, g[12] = i, g[1] = s, g[5] = o, g[9] = c, g[13] = u, g[2] = a, g[6] = l, g[10] = h, g[14] = f, g[3] = p, g[7] = m, g[11] = d, g[15] = w, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	clone() {
		return new Wo().fromArray(this.elements);
	}
	copy(t) {
		const n = this.elements, r = t.elements;
		return n[0] = r[0], n[1] = r[1], n[2] = r[2], n[3] = r[3], n[4] = r[4], n[5] = r[5], n[6] = r[6], n[7] = r[7], n[8] = r[8], n[9] = r[9], n[10] = r[10], n[11] = r[11], n[12] = r[12], n[13] = r[13], n[14] = r[14], n[15] = r[15], this;
	}
	copyPosition(t) {
		const n = this.elements, r = t.elements;
		return n[12] = r[12], n[13] = r[13], n[14] = r[14], this;
	}
	setFromMatrix3(t) {
		const n = t.elements;
		return this.set(n[0], n[3], n[6], 0, n[1], n[4], n[7], 0, n[2], n[5], n[8], 0, 0, 0, 0, 1), this;
	}
	extractBasis(t, n, r) {
		return this.determinantAffine() === 0 ? (t.set(1, 0, 0), n.set(0, 1, 0), r.set(0, 0, 1), this) : (t.setFromMatrixColumn(this, 0), n.setFromMatrixColumn(this, 1), r.setFromMatrixColumn(this, 2), this);
	}
	makeBasis(t, n, r) {
		return this.set(t.x, n.x, r.x, 0, t.y, n.y, r.y, 0, t.z, n.z, r.z, 0, 0, 0, 0, 1), this;
	}
	extractRotation(t) {
		if (t.determinantAffine() === 0) return this.identity();
		const n = this.elements, r = t.elements, i = 1 / kr.setFromMatrixColumn(t, 0).length(), s = 1 / kr.setFromMatrixColumn(t, 1).length(), o = 1 / kr.setFromMatrixColumn(t, 2).length();
		return n[0] = r[0] * i, n[1] = r[1] * i, n[2] = r[2] * i, n[3] = 0, n[4] = r[4] * s, n[5] = r[5] * s, n[6] = r[6] * s, n[7] = 0, n[8] = r[8] * o, n[9] = r[9] * o, n[10] = r[10] * o, n[11] = 0, n[12] = 0, n[13] = 0, n[14] = 0, n[15] = 1, this;
	}
	makeRotationFromEuler(t) {
		const n = this.elements, r = t.x, i = t.y, s = t.z, o = Math.cos(r), c = Math.sin(r), u = Math.cos(i), a = Math.sin(i), l = Math.cos(s), h = Math.sin(s);
		if (t.order === "XYZ") {
			const f = o * l, p = o * h, m = c * l, d = c * h;
			n[0] = u * l, n[4] = -u * h, n[8] = a, n[1] = p + m * a, n[5] = f - d * a, n[9] = -c * u, n[2] = d - f * a, n[6] = m + p * a, n[10] = o * u;
		} else if (t.order === "YXZ") {
			const f = u * l, p = u * h, m = a * l, d = a * h;
			n[0] = f + d * c, n[4] = m * c - p, n[8] = o * a, n[1] = o * h, n[5] = o * l, n[9] = -c, n[2] = p * c - m, n[6] = d + f * c, n[10] = o * u;
		} else if (t.order === "ZXY") {
			const f = u * l, p = u * h, m = a * l, d = a * h;
			n[0] = f - d * c, n[4] = -o * h, n[8] = m + p * c, n[1] = p + m * c, n[5] = o * l, n[9] = d - f * c, n[2] = -o * a, n[6] = c, n[10] = o * u;
		} else if (t.order === "ZYX") {
			const f = o * l, p = o * h, m = c * l, d = c * h;
			n[0] = u * l, n[4] = m * a - p, n[8] = f * a + d, n[1] = u * h, n[5] = d * a + f, n[9] = p * a - m, n[2] = -a, n[6] = c * u, n[10] = o * u;
		} else if (t.order === "YZX") {
			const f = o * u, p = o * a, m = c * u, d = c * a;
			n[0] = u * l, n[4] = d - f * h, n[8] = m * h + p, n[1] = h, n[5] = o * l, n[9] = -c * l, n[2] = -a * l, n[6] = p * h + m, n[10] = f - d * h;
		} else if (t.order === "XZY") {
			const f = o * u, p = o * a, m = c * u, d = c * a;
			n[0] = u * l, n[4] = -h, n[8] = a * l, n[1] = f * h + d, n[5] = o * l, n[9] = p * h - m, n[2] = m * h - p, n[6] = c * l, n[10] = d * h + f;
		}
		return n[3] = 0, n[7] = 0, n[11] = 0, n[12] = 0, n[13] = 0, n[14] = 0, n[15] = 1, this;
	}
	makeRotationFromQuaternion(t) {
		return this.compose(md, t, yd);
	}
	lookAt(t, n, r) {
		const i = this.elements;
		return Ut.subVectors(t, n), Ut.lengthSq() === 0 && (Ut.z = 1), Ut.normalize(), Gn.crossVectors(r, Ut), Gn.lengthSq() === 0 && (Math.abs(r.z) === 1 ? Ut.x += 1e-4 : Ut.z += 1e-4, Ut.normalize(), Gn.crossVectors(r, Ut)), Gn.normalize(), Ji.crossVectors(Ut, Gn), i[0] = Gn.x, i[4] = Ji.x, i[8] = Ut.x, i[1] = Gn.y, i[5] = Ji.y, i[9] = Ut.y, i[2] = Gn.z, i[6] = Ji.z, i[10] = Ut.z, this;
	}
	multiply(t) {
		return this.multiplyMatrices(this, t);
	}
	premultiply(t) {
		return this.multiplyMatrices(t, this);
	}
	multiplyMatrices(t, n) {
		const r = t.elements, i = n.elements, s = this.elements, o = r[0], c = r[4], u = r[8], a = r[12], l = r[1], h = r[5], f = r[9], p = r[13], m = r[2], d = r[6], w = r[10], g = r[14], v = r[3], x = r[7], b = r[11], $ = r[15], O = i[0], F = i[4], S = i[8], _ = i[12], C = i[1], M = i[5], P = i[9], N = i[13], D = i[2], j = i[6], me = i[10], oe = i[14], H = i[3], U = i[7], L = i[11], Z = i[15];
		return s[0] = o * O + c * C + u * D + a * H, s[4] = o * F + c * M + u * j + a * U, s[8] = o * S + c * P + u * me + a * L, s[12] = o * _ + c * N + u * oe + a * Z, s[1] = l * O + h * C + f * D + p * H, s[5] = l * F + h * M + f * j + p * U, s[9] = l * S + h * P + f * me + p * L, s[13] = l * _ + h * N + f * oe + p * Z, s[2] = m * O + d * C + w * D + g * H, s[6] = m * F + d * M + w * j + g * U, s[10] = m * S + d * P + w * me + g * L, s[14] = m * _ + d * N + w * oe + g * Z, s[3] = v * O + x * C + b * D + $ * H, s[7] = v * F + x * M + b * j + $ * U, s[11] = v * S + x * P + b * me + $ * L, s[15] = v * _ + x * N + b * oe + $ * Z, this;
	}
	multiplyScalar(t) {
		const n = this.elements;
		return n[0] *= t, n[4] *= t, n[8] *= t, n[12] *= t, n[1] *= t, n[5] *= t, n[9] *= t, n[13] *= t, n[2] *= t, n[6] *= t, n[10] *= t, n[14] *= t, n[3] *= t, n[7] *= t, n[11] *= t, n[15] *= t, this;
	}
	determinant() {
		const t = this.elements, n = t[0], r = t[4], i = t[8], s = t[12], o = t[1], c = t[5], u = t[9], a = t[13], l = t[2], h = t[6], f = t[10], p = t[14], m = t[3], d = t[7], w = t[11], g = t[15], v = u * p - a * f, x = c * p - a * h, b = c * f - u * h, $ = o * p - a * l, O = o * f - u * l, F = o * h - c * l;
		return n * (d * v - w * x + g * b) - r * (m * v - w * $ + g * O) + i * (m * x - d * $ + g * F) - s * (m * b - d * O + w * F);
	}
	determinantAffine() {
		const t = this.elements, n = t[0], r = t[4], i = t[8], s = t[1], o = t[5], c = t[9], u = t[2], a = t[6], l = t[10];
		return n * (o * l - c * a) - r * (s * l - c * u) + i * (s * a - o * u);
	}
	transpose() {
		const t = this.elements;
		let n;
		return n = t[1], t[1] = t[4], t[4] = n, n = t[2], t[2] = t[8], t[8] = n, n = t[6], t[6] = t[9], t[9] = n, n = t[3], t[3] = t[12], t[12] = n, n = t[7], t[7] = t[13], t[13] = n, n = t[11], t[11] = t[14], t[14] = n, this;
	}
	setPosition(t, n, r) {
		const i = this.elements;
		return t.isVector3 ? (i[12] = t.x, i[13] = t.y, i[14] = t.z) : (i[12] = t, i[13] = n, i[14] = r), this;
	}
	invert() {
		const t = this.elements, n = t[0], r = t[1], i = t[2], s = t[3], o = t[4], c = t[5], u = t[6], a = t[7], l = t[8], h = t[9], f = t[10], p = t[11], m = t[12], d = t[13], w = t[14], g = t[15], v = n * c - r * o, x = n * u - i * o, b = n * a - s * o, $ = r * u - i * c, O = r * a - s * c, F = i * a - s * u, S = l * d - h * m, _ = l * w - f * m, C = l * g - p * m, M = h * w - f * d, P = h * g - p * d, N = f * g - p * w, D = v * N - x * P + b * M + $ * C - O * _ + F * S;
		if (D === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
		const j = 1 / D;
		return t[0] = (c * N - u * P + a * M) * j, t[1] = (i * P - r * N - s * M) * j, t[2] = (d * F - w * O + g * $) * j, t[3] = (f * O - h * F - p * $) * j, t[4] = (u * C - o * N - a * _) * j, t[5] = (n * N - i * C + s * _) * j, t[6] = (w * b - m * F - g * x) * j, t[7] = (l * F - f * b + p * x) * j, t[8] = (o * P - c * C + a * S) * j, t[9] = (r * C - n * P - s * S) * j, t[10] = (m * O - d * b + g * v) * j, t[11] = (h * b - l * O - p * v) * j, t[12] = (c * _ - o * M - u * S) * j, t[13] = (n * M - r * _ + i * S) * j, t[14] = (d * x - m * $ - w * v) * j, t[15] = (l * $ - h * x + f * v) * j, this;
	}
	scale(t) {
		const n = this.elements, r = t.x, i = t.y, s = t.z;
		return n[0] *= r, n[4] *= i, n[8] *= s, n[1] *= r, n[5] *= i, n[9] *= s, n[2] *= r, n[6] *= i, n[10] *= s, n[3] *= r, n[7] *= i, n[11] *= s, this;
	}
	getMaxScaleOnAxis() {
		const t = this.elements, n = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], r = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], i = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
		return Math.sqrt(Math.max(n, r, i));
	}
	makeTranslation(t, n, r) {
		return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, n, 0, 0, 1, r, 0, 0, 0, 1), this;
	}
	makeRotationX(t) {
		const n = Math.cos(t), r = Math.sin(t);
		return this.set(1, 0, 0, 0, 0, n, -r, 0, 0, r, n, 0, 0, 0, 0, 1), this;
	}
	makeRotationY(t) {
		const n = Math.cos(t), r = Math.sin(t);
		return this.set(n, 0, r, 0, 0, 1, 0, 0, -r, 0, n, 0, 0, 0, 0, 1), this;
	}
	makeRotationZ(t) {
		const n = Math.cos(t), r = Math.sin(t);
		return this.set(n, -r, 0, 0, r, n, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	makeRotationAxis(t, n) {
		const r = Math.cos(n), i = Math.sin(n), s = 1 - r, o = t.x, c = t.y, u = t.z, a = s * o, l = s * c;
		return this.set(a * o + r, a * c - i * u, a * u + i * c, 0, a * c + i * u, l * c + r, l * u - i * o, 0, a * u - i * c, l * u + i * o, s * u * u + r, 0, 0, 0, 0, 1), this;
	}
	makeScale(t, n, r) {
		return this.set(t, 0, 0, 0, 0, n, 0, 0, 0, 0, r, 0, 0, 0, 0, 1), this;
	}
	makeShear(t, n, r, i, s, o) {
		return this.set(1, r, s, 0, t, 1, o, 0, n, i, 1, 0, 0, 0, 0, 1), this;
	}
	compose(t, n, r) {
		const i = this.elements, s = n._x, o = n._y, c = n._z, u = n._w, a = s + s, l = o + o, h = c + c, f = s * a, p = s * l, m = s * h, d = o * l, w = o * h, g = c * h, v = u * a, x = u * l, b = u * h, $ = r.x, O = r.y, F = r.z;
		return i[0] = (1 - (d + g)) * $, i[1] = (p + b) * $, i[2] = (m - x) * $, i[3] = 0, i[4] = (p - b) * O, i[5] = (1 - (f + g)) * O, i[6] = (w + v) * O, i[7] = 0, i[8] = (m + x) * F, i[9] = (w - v) * F, i[10] = (1 - (f + d)) * F, i[11] = 0, i[12] = t.x, i[13] = t.y, i[14] = t.z, i[15] = 1, this;
	}
	decompose(t, n, r) {
		const i = this.elements;
		t.x = i[12], t.y = i[13], t.z = i[14];
		const s = this.determinantAffine();
		if (s === 0) return r.set(1, 1, 1), n.identity(), this;
		let o = kr.set(i[0], i[1], i[2]).length();
		const c = kr.set(i[4], i[5], i[6]).length(), u = kr.set(i[8], i[9], i[10]).length();
		s < 0 && (o = -o), Qt.copy(this);
		const a = 1 / o, l = 1 / c, h = 1 / u;
		return Qt.elements[0] *= a, Qt.elements[1] *= a, Qt.elements[2] *= a, Qt.elements[4] *= l, Qt.elements[5] *= l, Qt.elements[6] *= l, Qt.elements[8] *= h, Qt.elements[9] *= h, Qt.elements[10] *= h, n.setFromRotationMatrix(Qt), r.x = o, r.y = c, r.z = u, this;
	}
	makePerspective(t, n, r, i, s, o, c = jo, u = !1) {
		const a = this.elements, l = 2 * s / (n - t), h = 2 * s / (r - i), f = (n + t) / (n - t), p = (r + i) / (r - i);
		let m, d;
		if (u) m = s / (o - s), d = o * s / (o - s);
		else if (c === 2e3) m = -(o + s) / (o - s), d = -2 * o * s / (o - s);
		else if (c === 2001) m = -o / (o - s), d = -o * s / (o - s);
		else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + c);
		return a[0] = l, a[4] = 0, a[8] = f, a[12] = 0, a[1] = 0, a[5] = h, a[9] = p, a[13] = 0, a[2] = 0, a[6] = 0, a[10] = m, a[14] = d, a[3] = 0, a[7] = 0, a[11] = -1, a[15] = 0, this;
	}
	makeOrthographic(t, n, r, i, s, o, c = jo, u = !1) {
		const a = this.elements, l = 2 / (n - t), h = 2 / (r - i), f = -(n + t) / (n - t), p = -(r + i) / (r - i);
		let m, d;
		if (u) m = 1 / (o - s), d = o / (o - s);
		else if (c === 2e3) m = -2 / (o - s), d = -(o + s) / (o - s);
		else if (c === 2001) m = -1 / (o - s), d = -s / (o - s);
		else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + c);
		return a[0] = l, a[4] = 0, a[8] = 0, a[12] = f, a[1] = 0, a[5] = h, a[9] = 0, a[13] = p, a[2] = 0, a[6] = 0, a[10] = m, a[14] = d, a[3] = 0, a[7] = 0, a[11] = 0, a[15] = 1, this;
	}
	equals(t) {
		const n = this.elements, r = t.elements;
		for (let i = 0; i < 16; i++) if (n[i] !== r[i]) return !1;
		return !0;
	}
	fromArray(t, n = 0) {
		for (let r = 0; r < 16; r++) this.elements[r] = t[r + n];
		return this;
	}
	toArray(t = [], n = 0) {
		const r = this.elements;
		return t[n] = r[0], t[n + 1] = r[1], t[n + 2] = r[2], t[n + 3] = r[3], t[n + 4] = r[4], t[n + 5] = r[5], t[n + 6] = r[6], t[n + 7] = r[7], t[n + 8] = r[8], t[n + 9] = r[9], t[n + 10] = r[10], t[n + 11] = r[11], t[n + 12] = r[12], t[n + 13] = r[13], t[n + 14] = r[14], t[n + 15] = r[15], t;
	}
};
const kr = new z(), Qt = new Le(), md = new z(0, 0, 0), yd = new z(1, 1, 1), Gn = new z(), Ji = new z(), Ut = new z(), tu = new Le(), nu = new ri();
var Vl = class Ll {
	constructor(t = 0, n = 0, r = 0, i = Ll.DEFAULT_ORDER) {
		this.isEuler = !0, this._x = t, this._y = n, this._z = r, this._order = i;
	}
	get x() {
		return this._x;
	}
	set x(t) {
		this._x = t, this._onChangeCallback();
	}
	get y() {
		return this._y;
	}
	set y(t) {
		this._y = t, this._onChangeCallback();
	}
	get z() {
		return this._z;
	}
	set z(t) {
		this._z = t, this._onChangeCallback();
	}
	get order() {
		return this._order;
	}
	set order(t) {
		this._order = t, this._onChangeCallback();
	}
	set(t, n, r, i = this._order) {
		return this._x = t, this._y = n, this._z = r, this._order = i, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._order);
	}
	copy(t) {
		return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
	}
	setFromRotationMatrix(t, n = this._order, r = !0) {
		const i = t.elements, s = i[0], o = i[4], c = i[8], u = i[1], a = i[5], l = i[9], h = i[2], f = i[6], p = i[10];
		switch (n) {
			case "XYZ":
				this._y = Math.asin(fe(c, -1, 1)), Math.abs(c) < .9999999 ? (this._x = Math.atan2(-l, p), this._z = Math.atan2(-o, s)) : (this._x = Math.atan2(f, a), this._z = 0);
				break;
			case "YXZ":
				this._x = Math.asin(-fe(l, -1, 1)), Math.abs(l) < .9999999 ? (this._y = Math.atan2(c, p), this._z = Math.atan2(u, a)) : (this._y = Math.atan2(-h, s), this._z = 0);
				break;
			case "ZXY":
				this._x = Math.asin(fe(f, -1, 1)), Math.abs(f) < .9999999 ? (this._y = Math.atan2(-h, p), this._z = Math.atan2(-o, a)) : (this._y = 0, this._z = Math.atan2(u, s));
				break;
			case "ZYX":
				this._y = Math.asin(-fe(h, -1, 1)), Math.abs(h) < .9999999 ? (this._x = Math.atan2(f, p), this._z = Math.atan2(u, s)) : (this._x = 0, this._z = Math.atan2(-o, a));
				break;
			case "YZX":
				this._z = Math.asin(fe(u, -1, 1)), Math.abs(u) < .9999999 ? (this._x = Math.atan2(-l, a), this._y = Math.atan2(-h, s)) : (this._x = 0, this._y = Math.atan2(c, p));
				break;
			case "XZY":
				this._z = Math.asin(-fe(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(f, a), this._y = Math.atan2(c, s)) : (this._x = Math.atan2(-l, p), this._y = 0);
				break;
			default: Pt("Euler: .setFromRotationMatrix() encountered an unknown order: " + n);
		}
		return this._order = n, r === !0 && this._onChangeCallback(), this;
	}
	setFromQuaternion(t, n, r) {
		return tu.makeRotationFromQuaternion(t), this.setFromRotationMatrix(tu, n, r);
	}
	setFromVector3(t, n = this._order) {
		return this.set(t.x, t.y, t.z, n);
	}
	reorder(t) {
		return nu.setFromEuler(this), this.setFromQuaternion(nu, t);
	}
	equals(t) {
		return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
	}
	fromArray(t) {
		return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
	}
	toArray(t = [], n = 0) {
		return t[n] = this._x, t[n + 1] = this._y, t[n + 2] = this._z, t[n + 3] = this._order, t;
	}
	_onChange(t) {
		return this._onChangeCallback = t, this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x, yield this._y, yield this._z, yield this._order;
	}
};
Vl.DEFAULT_ORDER = "XYZ";
var gd = class {
	constructor() {
		this.mask = 1;
	}
	set(e) {
		this.mask = (1 << e | 0) >>> 0;
	}
	enable(e) {
		this.mask |= 1 << e | 0;
	}
	enableAll() {
		this.mask = -1;
	}
	toggle(e) {
		this.mask ^= 1 << e | 0;
	}
	disable(e) {
		this.mask &= ~(1 << e | 0);
	}
	disableAll() {
		this.mask = 0;
	}
	test(e) {
		return (this.mask & e.mask) !== 0;
	}
	isEnabled(e) {
		return (this.mask & (1 << e | 0)) !== 0;
	}
};
let wd = 0;
const ru = new z(), Ar = new ri(), In = new Le(), es = new z(), hi = new z(), xd = new z(), bd = new ri(), iu = new z(1, 0, 0), su = new z(0, 1, 0), ou = new z(0, 0, 1), au = { type: "added" }, vd = { type: "removed" }, Pr = {
	type: "childadded",
	child: null
}, $o = {
	type: "childremoved",
	child: null
};
var Aa = class ws extends Ol {
	constructor() {
		super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: wd++ }), this.uuid = za(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = ws.DEFAULT_UP.clone();
		const t = new z(), n = new Vl(), r = new ri(), i = new z(1, 1, 1);
		function s() {
			r.setFromEuler(n, !1);
		}
		function o() {
			n.setFromQuaternion(r, void 0, !1);
		}
		n._onChange(s), r._onChange(o), Object.defineProperties(this, {
			position: {
				configurable: !0,
				enumerable: !0,
				value: t
			},
			rotation: {
				configurable: !0,
				enumerable: !0,
				value: n
			},
			quaternion: {
				configurable: !0,
				enumerable: !0,
				value: r
			},
			scale: {
				configurable: !0,
				enumerable: !0,
				value: i
			},
			modelViewMatrix: { value: new Le() },
			normalMatrix: { value: new ii() }
		}), this.matrix = new Le(), this.matrixWorld = new Le(), this.matrixAutoUpdate = ws.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = ws.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new gd(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null;
	}
	onBeforeShadow() {}
	onAfterShadow() {}
	onBeforeRender() {}
	onAfterRender() {}
	applyMatrix4(t) {
		this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
	}
	applyQuaternion(t) {
		return this.quaternion.premultiply(t), this;
	}
	setRotationFromAxisAngle(t, n) {
		this.quaternion.setFromAxisAngle(t, n);
	}
	setRotationFromEuler(t) {
		this.quaternion.setFromEuler(t, !0);
	}
	setRotationFromMatrix(t) {
		this.quaternion.setFromRotationMatrix(t);
	}
	setRotationFromQuaternion(t) {
		this.quaternion.copy(t);
	}
	rotateOnAxis(t, n) {
		return Ar.setFromAxisAngle(t, n), this.quaternion.multiply(Ar), this;
	}
	rotateOnWorldAxis(t, n) {
		return Ar.setFromAxisAngle(t, n), this.quaternion.premultiply(Ar), this;
	}
	rotateX(t) {
		return this.rotateOnAxis(iu, t);
	}
	rotateY(t) {
		return this.rotateOnAxis(su, t);
	}
	rotateZ(t) {
		return this.rotateOnAxis(ou, t);
	}
	translateOnAxis(t, n) {
		return ru.copy(t).applyQuaternion(this.quaternion), this.position.add(ru.multiplyScalar(n)), this;
	}
	translateX(t) {
		return this.translateOnAxis(iu, t);
	}
	translateY(t) {
		return this.translateOnAxis(su, t);
	}
	translateZ(t) {
		return this.translateOnAxis(ou, t);
	}
	localToWorld(t) {
		return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
	}
	worldToLocal(t) {
		return this.updateWorldMatrix(!0, !1), t.applyMatrix4(In.copy(this.matrixWorld).invert());
	}
	lookAt(t, n, r) {
		t.isVector3 ? es.copy(t) : es.set(t, n, r);
		const i = this.parent;
		this.updateWorldMatrix(!0, !1), hi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? In.lookAt(hi, es, this.up) : In.lookAt(es, hi, this.up), this.quaternion.setFromRotationMatrix(In), i && (In.extractRotation(i.matrixWorld), Ar.setFromRotationMatrix(In), this.quaternion.premultiply(Ar.invert()));
	}
	add(t) {
		if (arguments.length > 1) {
			for (let n = 0; n < arguments.length; n++) this.add(arguments[n]);
			return this;
		}
		return t === this ? (dt("Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(au), Pr.child = t, this.dispatchEvent(Pr), Pr.child = null) : dt("Object3D.add: object not an instance of THREE.Object3D.", t), this);
	}
	remove(t) {
		if (arguments.length > 1) {
			for (let r = 0; r < arguments.length; r++) this.remove(arguments[r]);
			return this;
		}
		const n = this.children.indexOf(t);
		return n !== -1 && (t.parent = null, this.children.splice(n, 1), t.dispatchEvent(vd), $o.child = t, this.dispatchEvent($o), $o.child = null), this;
	}
	removeFromParent() {
		const t = this.parent;
		return t !== null && t.remove(this), this;
	}
	clear() {
		return this.remove(...this.children);
	}
	attach(t) {
		return this.updateWorldMatrix(!0, !1), In.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), In.multiply(t.parent.matrixWorld)), t.applyMatrix4(In), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(au), Pr.child = t, this.dispatchEvent(Pr), Pr.child = null, this;
	}
	getObjectById(t) {
		return this.getObjectByProperty("id", t);
	}
	getObjectByName(t) {
		return this.getObjectByProperty("name", t);
	}
	getObjectByProperty(t, n) {
		if (this[t] === n) return this;
		for (let r = 0, i = this.children.length; r < i; r++) {
			const s = this.children[r].getObjectByProperty(t, n);
			if (s !== void 0) return s;
		}
	}
	getObjectsByProperty(t, n, r = []) {
		this[t] === n && r.push(this);
		const i = this.children;
		for (let s = 0, o = i.length; s < o; s++) i[s].getObjectsByProperty(t, n, r);
		return r;
	}
	getWorldPosition(t) {
		return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
	}
	getWorldQuaternion(t) {
		return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(hi, t, xd), t;
	}
	getWorldScale(t) {
		return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(hi, bd, t), t;
	}
	getWorldDirection(t) {
		this.updateWorldMatrix(!0, !1);
		const n = this.matrixWorld.elements;
		return t.set(n[8], n[9], n[10]).normalize();
	}
	raycast() {}
	intersectsFrustum() {}
	traverse(t) {
		t(this);
		const n = this.children;
		for (let r = 0, i = n.length; r < i; r++) n[r].traverse(t);
	}
	traverseVisible(t) {
		if (this.visible === !1) return;
		t(this);
		const n = this.children;
		for (let r = 0, i = n.length; r < i; r++) n[r].traverseVisible(t);
	}
	traverseAncestors(t) {
		const n = this.parent;
		n !== null && (t(n), n.traverseAncestors(t));
	}
	updateMatrix() {
		this.matrix.compose(this.position, this.quaternion, this.scale);
		const t = this.pivot;
		if (t !== null) {
			const n = t.x, r = t.y, i = t.z, s = this.matrix.elements;
			s[12] += n - s[0] * n - s[4] * r - s[8] * i, s[13] += r - s[1] * n - s[5] * r - s[9] * i, s[14] += i - s[2] * n - s[6] * r - s[10] * i;
		}
		this.matrixWorldNeedsUpdate = !0;
	}
	updateMatrixWorld(t) {
		this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
		const n = this.children;
		for (let r = 0, i = n.length; r < i; r++) n[r].updateMatrixWorld(t);
	}
	updateWorldMatrix(t, n, r = !1) {
		const i = this.parent;
		if (t === !0 && i !== null && i.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || r) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, r = !0), n === !0) {
			const s = this.children;
			for (let o = 0, c = s.length; o < c; o++) s[o].updateWorldMatrix(!1, !0, r);
		}
	}
	toJSON(t) {
		const n = t === void 0 || typeof t == "string", r = {};
		n && (t = {
			geometries: {},
			materials: {},
			textures: {},
			images: {},
			shapes: {},
			skeletons: {},
			animations: {},
			nodes: {}
		}, r.metadata = {
			version: 4.7,
			type: "Object",
			generator: "Object3D.toJSON"
		});
		const i = {};
		i.uuid = this.uuid, i.type = this.type, i.name = this.name, i.castShadow = this.castShadow, i.receiveShadow = this.receiveShadow, i.visible = this.visible, i.frustumCulled = this.frustumCulled, i.renderOrder = this.renderOrder, i.static = this.static, i.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(), this.pivot !== null && (i.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (i.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (i.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled, i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.geometryInfo = this._geometryInfo.map((c) => ({
			...c,
			boundingBox: c.boundingBox ? c.boundingBox.toJSON() : void 0,
			boundingSphere: c.boundingSphere ? c.boundingSphere.toJSON() : void 0
		})), i.instanceInfo = this._instanceInfo.map((c) => ({ ...c })), i.availableInstanceIds = this._availableInstanceIds.slice(), i.availableGeometryIds = this._availableGeometryIds.slice(), i.nextIndexStart = this._nextIndexStart, i.nextVertexStart = this._nextVertexStart, i.geometryCount = this._geometryCount, i.maxInstanceCount = this._maxInstanceCount, i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.matricesTexture = this._matricesTexture.toJSON(t), i.indirectTexture = this._indirectTexture.toJSON(t), this._colorsTexture !== null && (i.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (i.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (i.boundingBox = this.boundingBox.toJSON()));
		function s(c, u) {
			return c[u.uuid] === void 0 && (c[u.uuid] = u.toJSON(t)), u.uuid;
		}
		if (this.isScene) this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (i.environment = this.environment.toJSON(t).uuid);
		else if (this.isMesh || this.isLine || this.isPoints) {
			i.geometry = s(t.geometries, this.geometry);
			const c = this.geometry.parameters;
			if (c !== void 0 && c.shapes !== void 0) {
				const u = c.shapes;
				if (Array.isArray(u)) for (let a = 0, l = u.length; a < l; a++) {
					const h = u[a];
					s(t.shapes, h);
				}
				else s(t.shapes, u);
			}
		}
		if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (s(t.skeletons, this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
			const c = [];
			for (let u = 0, a = this.material.length; u < a; u++) c.push(s(t.materials, this.material[u]));
			i.material = c;
		} else i.material = s(t.materials, this.material);
		if (this.children.length > 0) {
			i.children = [];
			for (let c = 0; c < this.children.length; c++) i.children.push(this.children[c].toJSON(t).object);
		}
		if (this.animations.length > 0) {
			i.animations = [];
			for (let c = 0; c < this.animations.length; c++) {
				const u = this.animations[c];
				i.animations.push(s(t.animations, u));
			}
		}
		if (n) {
			const c = o(t.geometries), u = o(t.materials), a = o(t.textures), l = o(t.images), h = o(t.shapes), f = o(t.skeletons), p = o(t.animations), m = o(t.nodes);
			c.length > 0 && (r.geometries = c), u.length > 0 && (r.materials = u), a.length > 0 && (r.textures = a), l.length > 0 && (r.images = l), h.length > 0 && (r.shapes = h), f.length > 0 && (r.skeletons = f), p.length > 0 && (r.animations = p), m.length > 0 && (r.nodes = m);
		}
		return r.object = i, r;
		function o(c) {
			const u = [];
			for (const a in c) {
				const l = c[a];
				delete l.metadata, u.push(l);
			}
			return u;
		}
	}
	clone(t) {
		return new this.constructor().copy(this, t);
	}
	copy(t, n = !0) {
		if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.pivot = t.pivot !== null ? t.pivot.clone() : null, this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.static = t.static, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), n === !0) for (let r = 0; r < t.children.length; r++) {
			const i = t.children[r];
			this.add(i.clone());
		}
		return this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
};
Aa.DEFAULT_UP = new z(0, 1, 0);
Aa.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Aa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const Nl = {
	aliceblue: 0xf0f8ff,
	antiquewhite: 0xfaebd7,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 0xf0ffff,
	beige: 0xf5f5dc,
	bisque: 0xffe4c4,
	black: 0,
	blanchedalmond: 0xffebcd,
	blue: 255,
	blueviolet: 9055202,
	brown: 0xa52a2a,
	burlywood: 0xdeb887,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 0xd2691e,
	coral: 0xff7f50,
	cornflowerblue: 6591981,
	cornsilk: 0xfff8dc,
	crimson: 0xdc143c,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 0xb8860b,
	darkgray: 0xa9a9a9,
	darkgreen: 25600,
	darkgrey: 0xa9a9a9,
	darkkhaki: 0xbdb76b,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 0xff8c00,
	darkorchid: 0x9932cc,
	darkred: 9109504,
	darksalmon: 0xe9967a,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 0xff1493,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 0xb22222,
	floralwhite: 0xfffaf0,
	forestgreen: 2263842,
	fuchsia: 0xff00ff,
	gainsboro: 0xdcdcdc,
	ghostwhite: 0xf8f8ff,
	gold: 0xffd700,
	goldenrod: 0xdaa520,
	gray: 8421504,
	green: 32768,
	greenyellow: 0xadff2f,
	grey: 8421504,
	honeydew: 0xf0fff0,
	hotpink: 0xff69b4,
	indianred: 0xcd5c5c,
	indigo: 4915330,
	ivory: 0xfffff0,
	khaki: 0xf0e68c,
	lavender: 0xe6e6fa,
	lavenderblush: 0xfff0f5,
	lawngreen: 8190976,
	lemonchiffon: 0xfffacd,
	lightblue: 0xadd8e6,
	lightcoral: 0xf08080,
	lightcyan: 0xe0ffff,
	lightgoldenrodyellow: 0xfafad2,
	lightgray: 0xd3d3d3,
	lightgreen: 9498256,
	lightgrey: 0xd3d3d3,
	lightpink: 0xffb6c1,
	lightsalmon: 0xffa07a,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 0xb0c4de,
	lightyellow: 0xffffe0,
	lime: 65280,
	limegreen: 3329330,
	linen: 0xfaf0e6,
	magenta: 0xff00ff,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 0xba55d3,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 0xc71585,
	midnightblue: 1644912,
	mintcream: 0xf5fffa,
	mistyrose: 0xffe4e1,
	moccasin: 0xffe4b5,
	navajowhite: 0xffdead,
	navy: 128,
	oldlace: 0xfdf5e6,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 0xffa500,
	orangered: 0xff4500,
	orchid: 0xda70d6,
	palegoldenrod: 0xeee8aa,
	palegreen: 0x98fb98,
	paleturquoise: 0xafeeee,
	palevioletred: 0xdb7093,
	papayawhip: 0xffefd5,
	peachpuff: 0xffdab9,
	peru: 0xcd853f,
	pink: 0xffc0cb,
	plum: 0xdda0dd,
	powderblue: 0xb0e0e6,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 0xff0000,
	rosybrown: 0xbc8f8f,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 0xfa8072,
	sandybrown: 0xf4a460,
	seagreen: 3050327,
	seashell: 0xfff5ee,
	sienna: 0xa0522d,
	silver: 0xc0c0c0,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 0xfffafa,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 0xd2b48c,
	teal: 32896,
	thistle: 0xd8bfd8,
	tomato: 0xff6347,
	turquoise: 4251856,
	violet: 0xee82ee,
	wheat: 0xf5deb3,
	white: 0xffffff,
	whitesmoke: 0xf5f5f5,
	yellow: 0xffff00,
	yellowgreen: 0x9acd32
}, jn = {
	h: 0,
	s: 0,
	l: 0
}, ts = {
	h: 0,
	s: 0,
	l: 0
};
function Eo(e, t, n) {
	return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * 6 * (2 / 3 - n) : e;
}
var Dl = class {
	constructor(e, t, n) {
		return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
	}
	set(e, t, n) {
		if (t === void 0 && n === void 0) {
			const r = e;
			r && r.isColor ? this.copy(r) : typeof r == "number" ? this.setHex(r) : typeof r == "string" && this.setStyle(r);
		} else this.setRGB(e, t, n);
		return this;
	}
	setScalar(e) {
		return this.r = e, this.g = e, this.b = e, this;
	}
	setHex(e, t = dn) {
		return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Kt.colorSpaceToWorking(this, t), this;
	}
	setRGB(e, t, n, r = Kt.workingColorSpace) {
		return this.r = e, this.g = t, this.b = n, Kt.colorSpaceToWorking(this, r), this;
	}
	setHSL(e, t, n, r = Kt.workingColorSpace) {
		if (e = ud(e, 1), t = fe(t, 0, 1), n = fe(n, 0, 1), t === 0) this.r = this.g = this.b = n;
		else {
			const i = n <= .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - i;
			this.r = Eo(s, i, e + 1 / 3), this.g = Eo(s, i, e), this.b = Eo(s, i, e - 1 / 3);
		}
		return Kt.colorSpaceToWorking(this, r), this;
	}
	setStyle(e, t = dn) {
		function n(i) {
			i !== void 0 && parseFloat(i) < 1 && Pt("Color: Alpha component of " + e + " will be ignored.");
		}
		let r;
		if (r = /^(\w+)\(([^\)]*)\)/.exec(e)) {
			let i;
			const s = r[1], o = r[2];
			switch (s) {
				case "rgb":
				case "rgba":
					if (i = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(i[4]), this.setRGB(Math.min(255, parseInt(i[1], 10)) / 255, Math.min(255, parseInt(i[2], 10)) / 255, Math.min(255, parseInt(i[3], 10)) / 255, t);
					if (i = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(i[4]), this.setRGB(Math.min(100, parseInt(i[1], 10)) / 100, Math.min(100, parseInt(i[2], 10)) / 100, Math.min(100, parseInt(i[3], 10)) / 100, t);
					break;
				case "hsl":
				case "hsla":
					if (i = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(i[4]), this.setHSL(parseFloat(i[1]) / 360, parseFloat(i[2]) / 100, parseFloat(i[3]) / 100, t);
					break;
				default: Pt("Color: Unknown color model " + e);
			}
		} else if (r = /^\#([A-Fa-f\d]+)$/.exec(e)) {
			const i = r[1], s = i.length;
			if (s === 3) return this.setRGB(parseInt(i.charAt(0), 16) / 15, parseInt(i.charAt(1), 16) / 15, parseInt(i.charAt(2), 16) / 15, t);
			if (s === 6) return this.setHex(parseInt(i, 16), t);
			Pt("Color: Invalid hex color " + e);
		} else if (e && e.length > 0) return this.setColorName(e, t);
		return this;
	}
	setColorName(e, t = dn) {
		const n = Nl[e.toLowerCase()];
		return n !== void 0 ? this.setHex(n, t) : Pt("Color: Unknown color " + e), this;
	}
	clone() {
		return new this.constructor(this.r, this.g, this.b);
	}
	copy(e) {
		return this.r = e.r, this.g = e.g, this.b = e.b, this;
	}
	copySRGBToLinear(e) {
		return this.r = Cn(e.r), this.g = Cn(e.g), this.b = Cn(e.b), this;
	}
	copyLinearToSRGB(e) {
		return this.r = Hr(e.r), this.g = Hr(e.g), this.b = Hr(e.b), this;
	}
	convertSRGBToLinear() {
		return this.copySRGBToLinear(this), this;
	}
	convertLinearToSRGB() {
		return this.copyLinearToSRGB(this), this;
	}
	getHex(e = dn) {
		return Kt.workingToColorSpace(bt.copy(this), e), Math.round(fe(bt.r * 255, 0, 255)) * 65536 + Math.round(fe(bt.g * 255, 0, 255)) * 256 + Math.round(fe(bt.b * 255, 0, 255));
	}
	getHexString(e = dn) {
		return ("000000" + this.getHex(e).toString(16)).slice(-6);
	}
	getHSL(e, t = Kt.workingColorSpace) {
		Kt.workingToColorSpace(bt.copy(this), t);
		const n = bt.r, r = bt.g, i = bt.b, s = Math.max(n, r, i), o = Math.min(n, r, i);
		let c, u;
		const a = (o + s) / 2;
		if (o === s) c = 0, u = 0;
		else {
			const l = s - o;
			switch (u = a <= .5 ? l / (s + o) : l / (2 - s - o), s) {
				case n:
					c = (r - i) / l + (r < i ? 6 : 0);
					break;
				case r:
					c = (i - n) / l + 2;
					break;
				case i: c = (n - r) / l + 4;
			}
			c /= 6;
		}
		return e.h = c, e.s = u, e.l = a, e;
	}
	getRGB(e, t = Kt.workingColorSpace) {
		return Kt.workingToColorSpace(bt.copy(this), t), e.r = bt.r, e.g = bt.g, e.b = bt.b, e;
	}
	getStyle(e = dn) {
		Kt.workingToColorSpace(bt.copy(this), e);
		const t = bt.r, n = bt.g, r = bt.b;
		return e !== "srgb" ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(r * 255)})`;
	}
	offsetHSL(e, t, n) {
		return this.getHSL(jn), this.setHSL(jn.h + e, jn.s + t, jn.l + n);
	}
	add(e) {
		return this.r += e.r, this.g += e.g, this.b += e.b, this;
	}
	addColors(e, t) {
		return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
	}
	addScalar(e) {
		return this.r += e, this.g += e, this.b += e, this;
	}
	sub(e) {
		return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
	}
	multiply(e) {
		return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
	}
	multiplyScalar(e) {
		return this.r *= e, this.g *= e, this.b *= e, this;
	}
	lerp(e, t) {
		return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
	}
	lerpColors(e, t, n) {
		return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
	}
	lerpHSL(e, t) {
		this.getHSL(jn), e.getHSL(ts);
		const n = bo(jn.h, ts.h, t), r = bo(jn.s, ts.s, t), i = bo(jn.l, ts.l, t);
		return this.setHSL(n, r, i), this;
	}
	setFromVector3(e) {
		return this.r = e.x, this.g = e.y, this.b = e.z, this;
	}
	applyMatrix3(e) {
		const t = this.r, n = this.g, r = this.b, i = e.elements;
		return this.r = i[0] * t + i[3] * n + i[6] * r, this.g = i[1] * t + i[4] * n + i[7] * r, this.b = i[2] * t + i[5] * n + i[8] * r, this;
	}
	equals(e) {
		return e.r === this.r && e.g === this.g && e.b === this.b;
	}
	fromArray(e, t = 0) {
		return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
	}
	fromBufferAttribute(e, t) {
		return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
	}
	toJSON() {
		return this.getHex();
	}
	*[Symbol.iterator]() {
		yield this.r, yield this.g, yield this.b;
	}
};
const bt = new Dl();
Dl.NAMES = Nl;
var mn = class {
	constructor(e = new z(1 / 0, 1 / 0, 1 / 0), t = new z(-1 / 0, -1 / 0, -1 / 0)) {
		this.isBox3 = !0, this.min = e, this.max = t;
	}
	set(e, t) {
		return this.min.copy(e), this.max.copy(t), this;
	}
	setFromArray(e) {
		this.makeEmpty();
		for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(Zt.fromArray(e, t));
		return this;
	}
	setFromBufferAttribute(e) {
		this.makeEmpty();
		for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(Zt.fromBufferAttribute(e, t));
		return this;
	}
	setFromPoints(e) {
		this.makeEmpty();
		for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
		return this;
	}
	setFromCenterAndSize(e, t) {
		const n = Zt.copy(t).multiplyScalar(.5);
		return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
	}
	setFromObject(e, t = !1) {
		return this.makeEmpty(), this.expandByObject(e, t);
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.min.copy(e.min), this.max.copy(e.max), this;
	}
	makeEmpty() {
		return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
	}
	isEmpty() {
		return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
	}
	getCenter(e) {
		return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(.5);
	}
	getSize(e) {
		return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
	}
	expandByPoint(e) {
		return this.min.min(e), this.max.max(e), this;
	}
	expandByVector(e) {
		return this.min.sub(e), this.max.add(e), this;
	}
	expandByScalar(e) {
		return this.min.addScalar(-e), this.max.addScalar(e), this;
	}
	expandByObject(e, t = !1) {
		e.updateWorldMatrix(!1, !1);
		const n = e.geometry;
		if (n !== void 0) {
			const i = n.getAttribute("position");
			if (t === !0 && i !== void 0 && e.isInstancedMesh !== !0) for (let s = 0, o = i.count; s < o; s++) e.isMesh === !0 ? e.getVertexPosition(s, Zt) : Zt.fromBufferAttribute(i, s), Zt.applyMatrix4(e.matrixWorld), this.expandByPoint(Zt);
			else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), ns.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), ns.copy(n.boundingBox)), ns.applyMatrix4(e.matrixWorld), this.union(ns);
		}
		const r = e.children;
		for (let i = 0, s = r.length; i < s; i++) this.expandByObject(r[i], t);
		return this;
	}
	containsPoint(e) {
		return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
	}
	containsBox(e) {
		return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
	}
	getParameter(e, t) {
		return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
	}
	intersectsBox(e) {
		return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
	}
	intersectsSphere(e) {
		return this.clampPoint(e.center, Zt), Zt.distanceToSquared(e.center) <= e.radius * e.radius;
	}
	intersectsPlane(e) {
		let t, n;
		return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
	}
	intersectsTriangle(e) {
		if (this.isEmpty()) return !1;
		this.getCenter(fi), rs.subVectors(this.max, fi), Cr.subVectors(e.a, fi), Or.subVectors(e.b, fi), Ur.subVectors(e.c, fi), Wn.subVectors(Or, Cr), qn.subVectors(Ur, Or), cr.subVectors(Cr, Ur);
		let t = [
			0,
			-Wn.z,
			Wn.y,
			0,
			-qn.z,
			qn.y,
			0,
			-cr.z,
			cr.y,
			Wn.z,
			0,
			-Wn.x,
			qn.z,
			0,
			-qn.x,
			cr.z,
			0,
			-cr.x,
			-Wn.y,
			Wn.x,
			0,
			-qn.y,
			qn.x,
			0,
			-cr.y,
			cr.x,
			0
		];
		return !Io(t, Cr, Or, Ur, rs) || (t = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		], !Io(t, Cr, Or, Ur, rs)) ? !1 : (is.crossVectors(Wn, qn), t = [
			is.x,
			is.y,
			is.z
		], Io(t, Cr, Or, Ur, rs));
	}
	clampPoint(e, t) {
		return t.copy(e).clamp(this.min, this.max);
	}
	distanceToPoint(e) {
		return this.clampPoint(e, Zt).distanceTo(e);
	}
	getBoundingSphere(e) {
		return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(Zt).length() * .5), e;
	}
	intersect(e) {
		return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
	}
	union(e) {
		return this.min.min(e.min), this.max.max(e.max), this;
	}
	applyMatrix4(e) {
		return this.isEmpty() ? this : (Mn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Mn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), Mn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Mn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Mn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), Mn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Mn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), Mn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Mn), this);
	}
	translate(e) {
		return this.min.add(e), this.max.add(e), this;
	}
	equals(e) {
		return e.min.equals(this.min) && e.max.equals(this.max);
	}
	toJSON() {
		return {
			min: this.min.toArray(),
			max: this.max.toArray()
		};
	}
	fromJSON(e) {
		return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
	}
};
const Mn = [
	new z(),
	new z(),
	new z(),
	new z(),
	new z(),
	new z(),
	new z(),
	new z()
], Zt = new z(), ns = new mn(), Cr = new z(), Or = new z(), Ur = new z(), Wn = new z(), qn = new z(), cr = new z(), fi = new z(), rs = new z(), is = new z(), ur = new z();
function Io(e, t, n, r, i) {
	for (let s = 0, o = e.length - 3; s <= o; s += 3) {
		ur.fromArray(e, s);
		const c = i.x * Math.abs(ur.x) + i.y * Math.abs(ur.y) + i.z * Math.abs(ur.z), u = t.dot(ur), a = n.dot(ur), l = r.dot(ur);
		if (Math.max(-Math.max(u, a, l), Math.min(u, a, l)) > c) return !1;
	}
	return !0;
}
const Sd = new mn(), pi = new z(), Mo = new z();
var Td = class {
	constructor(e = new z(), t = -1) {
		this.isSphere = !0, this.center = e, this.radius = t;
	}
	set(e, t) {
		return this.center.copy(e), this.radius = t, this;
	}
	setFromPoints(e, t) {
		const n = this.center;
		t !== void 0 ? n.copy(t) : Sd.setFromPoints(e).getCenter(n);
		let r = 0;
		for (let i = 0, s = e.length; i < s; i++) r = Math.max(r, n.distanceToSquared(e[i]));
		return this.radius = Math.sqrt(r), this;
	}
	copy(e) {
		return this.center.copy(e.center), this.radius = e.radius, this;
	}
	isEmpty() {
		return this.radius < 0;
	}
	makeEmpty() {
		return this.center.set(0, 0, 0), this.radius = -1, this;
	}
	containsPoint(e) {
		return e.distanceToSquared(this.center) <= this.radius * this.radius;
	}
	distanceToPoint(e) {
		return e.distanceTo(this.center) - this.radius;
	}
	intersectsSphere(e) {
		const t = this.radius + e.radius;
		return e.center.distanceToSquared(this.center) <= t * t;
	}
	intersectsBox(e) {
		return e.intersectsSphere(this);
	}
	intersectsPlane(e) {
		return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
	}
	clampPoint(e, t) {
		const n = this.center.distanceToSquared(e);
		return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
	}
	getBoundingBox(e) {
		return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
	}
	applyMatrix4(e) {
		return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
	}
	translate(e) {
		return this.center.add(e), this;
	}
	expandByPoint(e) {
		if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
		pi.subVectors(e, this.center);
		const t = pi.lengthSq();
		if (t > this.radius * this.radius) {
			const n = Math.sqrt(t), r = (n - this.radius) * .5;
			this.center.addScaledVector(pi, r / n), this.radius += r;
		}
		return this;
	}
	union(e) {
		return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (Mo.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(pi.copy(e.center).add(Mo)), this.expandByPoint(pi.copy(e.center).sub(Mo))), this);
	}
	equals(e) {
		return e.center.equals(this.center) && e.radius === this.radius;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	toJSON() {
		return {
			radius: this.radius,
			center: this.center.toArray()
		};
	}
	fromJSON(e) {
		return this.radius = e.radius, this.center.fromArray(e.center), this;
	}
};
const zo = new z(), _d = new z(), $d = new ii();
var vt = class {
	constructor(e = new z(1, 0, 0), t = 0) {
		this.isPlane = !0, this.normal = e, this.constant = t;
	}
	set(e, t) {
		return this.normal.copy(e), this.constant = t, this;
	}
	setComponents(e, t, n, r) {
		return this.normal.set(e, t, n), this.constant = r, this;
	}
	setFromNormalAndCoplanarPoint(e, t) {
		return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
	}
	setFromCoplanarPoints(e, t, n) {
		const r = zo.subVectors(n, t).cross(_d.subVectors(e, t)).normalize();
		return this.setFromNormalAndCoplanarPoint(r, e), this;
	}
	copy(e) {
		return this.normal.copy(e.normal), this.constant = e.constant, this;
	}
	normalize() {
		const e = 1 / this.normal.length();
		return this.normal.multiplyScalar(e), this.constant *= e, this;
	}
	negate() {
		return this.constant *= -1, this.normal.negate(), this;
	}
	distanceToPoint(e) {
		return this.normal.dot(e) + this.constant;
	}
	distanceToSphere(e) {
		return this.distanceToPoint(e.center) - e.radius;
	}
	projectPoint(e, t) {
		return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
	}
	intersectLine(e, t, n = !0) {
		const r = e.delta(zo), i = this.normal.dot(r);
		if (i === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
		const s = -(e.start.dot(this.normal) + this.constant) / i;
		return n === !0 && (s < 0 || s > 1) ? null : t.copy(e.start).addScaledVector(r, s);
	}
	intersectsLine(e) {
		const t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
		return t < 0 && n > 0 || n < 0 && t > 0;
	}
	intersectsBox(e) {
		return e.intersectsPlane(this);
	}
	intersectsSphere(e) {
		return e.intersectsPlane(this);
	}
	coplanarPoint(e) {
		return e.copy(this.normal).multiplyScalar(-this.constant);
	}
	applyMatrix4(e, t) {
		const n = t || $d.getNormalMatrix(e), r = this.coplanarPoint(zo).applyMatrix4(e), i = this.normal.applyMatrix3(n).normalize();
		return this.constant = -r.dot(i), this;
	}
	translate(e) {
		return this.constant -= e.dot(this.normal), this;
	}
	equals(e) {
		return e.normal.equals(this.normal) && e.constant === this.constant;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	toJSON() {
		return {
			normal: this.normal.toArray(),
			constant: this.constant
		};
	}
	fromJSON(e) {
		return this.normal.fromArray(e.normal), this.constant = e.constant, this;
	}
};
const lr = new Td(), Ed = new ys(.5, .5), ss = new z();
var Gl = class {
	constructor(e = new vt(), t = new vt(), n = new vt(), r = new vt(), i = new vt(), s = new vt()) {
		this.planes = [
			e,
			t,
			n,
			r,
			i,
			s
		];
	}
	set(e, t, n, r, i, s) {
		const o = this.planes;
		return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(r), o[4].copy(i), o[5].copy(s), this;
	}
	copy(e) {
		const t = this.planes;
		for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
		return this;
	}
	setFromProjectionMatrix(e, t = jo, n = !1) {
		const r = this.planes, i = e.elements, s = i[0], o = i[1], c = i[2], u = i[3], a = i[4], l = i[5], h = i[6], f = i[7], p = i[8], m = i[9], d = i[10], w = i[11], g = i[12], v = i[13], x = i[14], b = i[15];
		if (r[0].setComponents(u - s, f - a, w - p, b - g).normalize(), r[1].setComponents(u + s, f + a, w + p, b + g).normalize(), r[2].setComponents(u + o, f + l, w + m, b + v).normalize(), r[3].setComponents(u - o, f - l, w - m, b - v).normalize(), n) r[4].setComponents(c, h, d, x).normalize(), r[5].setComponents(u - c, f - h, w - d, b - x).normalize();
		else if (r[4].setComponents(u - c, f - h, w - d, b - x).normalize(), t === 2e3) r[5].setComponents(u + c, f + h, w + d, b + x).normalize();
		else if (t === 2001) r[5].setComponents(c, h, d, x).normalize();
		else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
		return this;
	}
	intersectsObject(e) {
		if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
		else {
			const t = e.geometry;
			t.boundingSphere === null && t.computeBoundingSphere(), lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
		}
		return this.intersectsSphere(lr);
	}
	intersectsSprite(e) {
		lr.center.set(0, 0, 0);
		const t = Ed.distanceTo(e.center);
		return lr.radius = .7071067811865476 + t, lr.applyMatrix4(e.matrixWorld), this.intersectsSphere(lr);
	}
	intersectsSphere(e) {
		const t = this.planes, n = e.center, r = -e.radius;
		for (let i = 0; i < 6; i++) if (t[i].distanceToPoint(n) < r) return !1;
		return !0;
	}
	intersectsBox(e) {
		const t = this.planes;
		for (let n = 0; n < 6; n++) {
			const r = t[n];
			if (ss.x = r.normal.x > 0 ? e.max.x : e.min.x, ss.y = r.normal.y > 0 ? e.max.y : e.min.y, ss.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(ss) < 0) return !1;
		}
		return !0;
	}
	containsPoint(e) {
		const t = this.planes;
		for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return !1;
		return !0;
	}
	clone() {
		return new this.constructor().copy(this);
	}
};
function Rr(e, t) {
	return !e || e.constructor === t ? e : typeof t.BYTES_PER_ELEMENT == "number" ? new t(e) : Array.prototype.slice.call(e);
}
function ko(e) {
	return e !== void 0 && e.inTangents !== void 0 && e.outTangents !== void 0;
}
var Ci = class {
	constructor(e, t, n, r) {
		this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = r !== void 0 ? r : new t.constructor(n), this.sampleValues = t, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
	}
	evaluate(e) {
		const t = this.parameterPositions;
		let n = this._cachedIndex, r = t[n], i = t[n - 1];
		n: {
			e: {
				let s;
				t: {
					r: if (!(e < r)) {
						for (let o = n + 2;;) {
							if (r === void 0) {
								if (e < i) break r;
								return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
							}
							if (n === o) break;
							if (i = r, r = t[++n], e < r) break e;
						}
						s = t.length;
						break t;
					}
					if (!(e >= i)) {
						const o = t[1];
						e < o && (n = 2, i = o);
						for (let c = n - 2;;) {
							if (i === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
							if (n === c) break;
							if (r = i, i = t[--n - 1], e >= i) break e;
						}
						s = n, n = 0;
						break t;
					}
					break n;
				}
				for (; n < s;) {
					const o = n + s >>> 1;
					e < t[o] ? s = o : n = o + 1;
				}
				if (r = t[n], i = t[n - 1], i === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
				if (r === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
			}
			this._cachedIndex = n, this.intervalChanged_(n, i, r);
		}
		return this.interpolate_(n, i, e, r);
	}
	getSettings_() {
		return this.settings || this.DefaultSettings_;
	}
	copySampleValue_(e) {
		const t = this.resultBuffer, n = this.sampleValues, r = this.valueSize, i = e * r;
		for (let s = 0; s !== r; ++s) t[s] = n[i + s];
		return t;
	}
	interpolate_() {
		throw new Error("THREE.Interpolant: Call to abstract method.");
	}
	intervalChanged_() {}
}, Id = class extends Ci {
	constructor(e, t, n, r) {
		super(e, t, n, r), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
			endingStart: jc,
			endingEnd: jc
		};
	}
	intervalChanged_(e, t, n) {
		const r = this.parameterPositions;
		let i = e - 2, s = e + 1, o = r[i], c = r[s];
		if (o === void 0) switch (this.getSettings_().endingStart) {
			case Wc:
				i = e, o = 2 * t - n;
				break;
			case qc:
				i = r.length - 2, o = t + r[i] - r[i + 1];
				break;
			default: i = e, o = n;
		}
		if (c === void 0) switch (this.getSettings_().endingEnd) {
			case Wc:
				s = e, c = 2 * n - t;
				break;
			case qc:
				s = 1, c = n + r[1] - r[0];
				break;
			default: s = e - 1, c = t;
		}
		const u = (n - t) * .5, a = this.valueSize;
		this._weightPrev = u / (t - o), this._weightNext = u / (c - n), this._offsetPrev = i * a, this._offsetNext = s * a;
	}
	interpolate_(e, t, n, r) {
		const i = this.resultBuffer, s = this.sampleValues, o = this.valueSize, c = e * o, u = c - o, a = this._offsetPrev, l = this._offsetNext, h = this._weightPrev, f = this._weightNext, p = (n - t) / (r - t), m = p * p, d = m * p, w = -h * d + 2 * h * m - h * p, g = (1 + h) * d + (-1.5 - 2 * h) * m + (-.5 + h) * p + 1, v = (-1 - f) * d + (1.5 + f) * m + .5 * p, x = f * d - f * m;
		for (let b = 0; b !== o; ++b) i[b] = w * s[a + b] + g * s[u + b] + v * s[c + b] + x * s[l + b];
		return i;
	}
}, Md = class extends Ci {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e, t, n, r) {
		const i = this.resultBuffer, s = this.sampleValues, o = this.valueSize, c = e * o, u = c - o, a = (n - t) / (r - t), l = 1 - a;
		for (let h = 0; h !== o; ++h) i[h] = s[u + h] * l + s[c + h] * a;
		return i;
	}
}, zd = class extends Ci {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e) {
		return this.copySampleValue_(e - 1);
	}
}, kd = class extends Ci {
	interpolate_(e, t, n, r) {
		const i = this.resultBuffer, s = this.sampleValues, o = this.valueSize, c = e * o, u = c - o, a = this.inTangents, l = this.outTangents;
		if (!a || !l) {
			const p = (n - t) / (r - t), m = 1 - p;
			for (let d = 0; d !== o; ++d) i[d] = s[u + d] * m + s[c + d] * p;
			return i;
		}
		const h = o * 2, f = e - 1;
		for (let p = 0; p !== o; ++p) {
			const m = s[u + p], d = s[c + p], w = f * h + p * 2, g = l[w], v = l[w + 1], x = e * h + p * 2, b = a[x], $ = a[x + 1], O = Pd(n, t, g, b, r);
			i[p] = jl(O, m, v, $, d);
		}
		return i;
	}
};
function jl(e, t, n, r, i) {
	const s = 1 - e;
	return s * s * s * t + 3 * s * s * e * n + 3 * s * e * e * r + e * e * e * i;
}
function Ad(e, t, n, r, i) {
	const s = 1 - e;
	return 3 * s * s * (n - t) + 6 * s * e * (r - n) + 3 * e * e * (i - r);
}
function Pd(e, t, n, r, i) {
	let s = (e - t) / (i - t);
	for (let o = 0; o < 8; o++) {
		const c = jl(s, t, n, r, i) - e;
		if (Math.abs(c) < 1e-10) break;
		const u = Ad(s, t, n, r, i);
		if (Math.abs(u) < 1e-10) break;
		s = Math.max(0, Math.min(1, s - c / u));
	}
	return s;
}
var Tn = class {
	constructor(e, t, n, r) {
		if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
		if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
		this.name = e, this.times = Rr(t, this.TimeBufferType), this.values = Rr(n, this.ValueBufferType), this.setInterpolation(r || this.DefaultInterpolation);
	}
	static toJSON(e) {
		const t = e.constructor;
		let n;
		if (t.toJSON !== this.toJSON) n = t.toJSON(e);
		else {
			n = {
				name: e.name,
				times: Rr(e.times, Array),
				values: Rr(e.values, Array)
			};
			const r = e.getInterpolation();
			r !== e.DefaultInterpolation && (n.interpolation = r), ko(e.settings) && (n.settings = {
				inTangents: Rr(e.settings.inTangents, Array),
				outTangents: Rr(e.settings.outTangents, Array)
			});
		}
		return n.type = e.ValueTypeName, n;
	}
	InterpolantFactoryMethodDiscrete(e) {
		return new zd(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodLinear(e) {
		return new Md(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodSmooth(e) {
		return new Id(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodBezier(e) {
		const t = new kd(this.times, this.values, this.getValueSize(), e);
		return this.settings && (t.inTangents = this.settings.inTangents, t.outTangents = this.settings.outTangents), t;
	}
	setInterpolation(e) {
		let t;
		switch (e) {
			case Ps:
				t = this.InterpolantFactoryMethodDiscrete;
				break;
			case Go:
				t = this.InterpolantFactoryMethodLinear;
				break;
			case xo:
				t = this.InterpolantFactoryMethodSmooth;
				break;
			case Gc: t = this.InterpolantFactoryMethodBezier;
		}
		if (t === void 0) {
			const n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
			if (this.createInterpolant === void 0) if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
			else throw new Error(n);
			return Pt("KeyframeTrack:", n), this;
		}
		return this.createInterpolant = t, this;
	}
	getInterpolation() {
		switch (this.createInterpolant) {
			case this.InterpolantFactoryMethodDiscrete: return Ps;
			case this.InterpolantFactoryMethodLinear: return Go;
			case this.InterpolantFactoryMethodSmooth: return xo;
			case this.InterpolantFactoryMethodBezier: return Gc;
		}
	}
	getValueSize() {
		return this.values.length / this.times.length;
	}
	shift(e) {
		if (e !== 0) {
			const t = this.times;
			for (let n = 0, r = t.length; n !== r; ++n) t[n] += e;
		}
		return this;
	}
	scale(e) {
		if (e !== 1) {
			const t = this.times;
			for (let n = 0, r = t.length; n !== r; ++n) t[n] *= e;
			ko(this.settings) && (cu(this.settings.inTangents, e), cu(this.settings.outTangents, e));
		}
		return this;
	}
	trim(e, t) {
		const n = this.times, r = n.length;
		let i = 0, s = r - 1;
		for (; i !== r && n[i] < e;) ++i;
		for (; s !== -1 && n[s] > t;) --s;
		if (++s, i !== 0 || s !== r) {
			i >= s && (s = Math.max(s, 1), i = s - 1);
			const o = this.getValueSize();
			this.times = n.slice(i, s), this.values = this.values.slice(i * o, s * o);
		}
		return this;
	}
	validate() {
		let e = !0;
		const t = this.getValueSize();
		t - Math.floor(t) !== 0 && (dt("KeyframeTrack: Invalid value size in track.", this), e = !1);
		const n = this.times, r = this.values, i = n.length;
		i === 0 && (dt("KeyframeTrack: Track is empty.", this), e = !1);
		let s = null;
		for (let o = 0; o !== i; o++) {
			const c = n[o];
			if (typeof c == "number" && isNaN(c)) {
				dt("KeyframeTrack: Time is not a valid number.", this, o, c), e = !1;
				break;
			}
			if (s !== null && s > c) {
				dt("KeyframeTrack: Out of order keys.", this, o, c, s), e = !1;
				break;
			}
			s = c;
		}
		if (r !== void 0 && cd(r)) for (let o = 0, c = r.length; o !== c; ++o) {
			const u = r[o];
			if (isNaN(u)) {
				dt("KeyframeTrack: Value is not a valid number.", this, o, u), e = !1;
				break;
			}
		}
		return e;
	}
	optimize() {
		const e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), r = this.getInterpolation() === xo, i = e.length - 1;
		let s = 1;
		for (let o = 1; o < i; ++o) {
			let c = !1;
			const u = e[o];
			if (u !== e[o + 1] && (o !== 1 || u !== e[0])) if (r) c = !0;
			else {
				const a = o * n, l = a - n, h = a + n;
				for (let f = 0; f !== n; ++f) {
					const p = t[a + f];
					if (p !== t[l + f] || p !== t[h + f]) {
						c = !0;
						break;
					}
				}
			}
			if (c) {
				if (o !== s) {
					e[s] = e[o];
					const a = o * n, l = s * n;
					for (let h = 0; h !== n; ++h) t[l + h] = t[a + h];
				}
				++s;
			}
		}
		if (i > 0) {
			e[s] = e[i];
			for (let o = i * n, c = s * n, u = 0; u !== n; ++u) t[c + u] = t[o + u];
			++s;
		}
		return s !== e.length ? (this.times = e.slice(0, s), this.values = t.slice(0, s * n)) : (this.times = e, this.values = t), this;
	}
	clone() {
		const e = this.times.slice(), t = this.values.slice(), n = new this.constructor(this.name, e, t);
		return n.createInterpolant = this.createInterpolant, ko(this.settings) && (n.settings = {
			inTangents: this.settings.inTangents.slice(),
			outTangents: this.settings.outTangents.slice()
		}), n;
	}
};
function cu(e, t) {
	for (let n = 0, r = e.length; n !== r; n += 2) e[n] *= t;
}
Tn.prototype.ValueTypeName = "";
Tn.prototype.TimeBufferType = Float32Array;
Tn.prototype.ValueBufferType = Float32Array;
Tn.prototype.DefaultInterpolation = Go;
var Oi = class extends Tn {
	constructor(e, t, n) {
		super(e, t, n);
	}
};
Oi.prototype.ValueTypeName = "bool";
Oi.prototype.ValueBufferType = Array;
Oi.prototype.DefaultInterpolation = Ps;
Oi.prototype.InterpolantFactoryMethodLinear = void 0;
Oi.prototype.InterpolantFactoryMethodSmooth = void 0;
var Cd = class extends Tn {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
};
Cd.prototype.ValueTypeName = "color";
var Od = class extends Tn {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
};
Od.prototype.ValueTypeName = "number";
var Ud = class extends Ci {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e, t, n, r) {
		const i = this.resultBuffer, s = this.sampleValues, o = this.valueSize, c = (n - t) / (r - t);
		let u = e * o;
		for (let a = u + o; u !== a; u += 4) ri.slerpFlat(i, 0, s, u - o, s, u, c);
		return i;
	}
}, Wl = class extends Tn {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	InterpolantFactoryMethodLinear(e) {
		return new Ud(this.times, this.values, this.getValueSize(), e);
	}
};
Wl.prototype.ValueTypeName = "quaternion";
Wl.prototype.InterpolantFactoryMethodSmooth = void 0;
var Ui = class extends Tn {
	constructor(e, t, n) {
		super(e, t, n);
	}
};
Ui.prototype.ValueTypeName = "string";
Ui.prototype.ValueBufferType = Array;
Ui.prototype.DefaultInterpolation = Ps;
Ui.prototype.InterpolantFactoryMethodLinear = void 0;
Ui.prototype.InterpolantFactoryMethodSmooth = void 0;
var Rd = class extends Tn {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
};
Rd.prototype.ValueTypeName = "vector";
var Bd = class {
	constructor(e, t, n) {
		const r = this;
		let i = !1, s = 0, o = 0, c;
		const u = [];
		this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this._abortController = null, this.itemStart = function(a) {
			o++, i === !1 && r.onStart !== void 0 && r.onStart(a, s, o), i = !0;
		}, this.itemEnd = function(a) {
			s++, r.onProgress !== void 0 && r.onProgress(a, s, o), s === o && (i = !1, r.onLoad !== void 0 && r.onLoad());
		}, this.itemError = function(a) {
			r.onError !== void 0 && r.onError(a);
		}, this.resolveURL = function(a) {
			return a = a.normalize("NFC"), c ? c(a) : a;
		}, this.setURLModifier = function(a) {
			return c = a, this;
		}, this.addHandler = function(a, l) {
			return u.push(a, l), this;
		}, this.removeHandler = function(a) {
			const l = u.indexOf(a);
			return l !== -1 && u.splice(l, 2), this;
		}, this.getHandler = function(a) {
			for (let l = 0, h = u.length; l < h; l += 2) {
				const f = u[l], p = u[l + 1];
				if (f.global && (f.lastIndex = 0), f.test(a)) return p;
			}
			return null;
		}, this.abort = function() {
			return this.abortController.abort(), this._abortController = null, this;
		};
	}
	get abortController() {
		return this._abortController || (this._abortController = new AbortController()), this._abortController;
	}
};
const Fd = new Bd();
var Vd = class {
	constructor(e) {
		this.manager = e !== void 0 ? e : Fd, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {}, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
	}
	load() {}
	loadAsync(e, t) {
		const n = this;
		return new Promise(function(r, i) {
			n.load(e, r, t, i);
		});
	}
	parse() {}
	setCrossOrigin(e) {
		return this.crossOrigin = e, this;
	}
	setWithCredentials(e) {
		return this.withCredentials = e, this;
	}
	setPath(e) {
		return this.path = e, this;
	}
	setResourcePath(e) {
		return this.resourcePath = e, this;
	}
	setRequestHeader(e) {
		return this.requestHeader = e, this;
	}
	abort() {
		return this;
	}
};
Vd.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const Ld = "\\[\\]\\.:\\/", Nd = /* @__PURE__ */ new RegExp("[\\[\\]\\.:\\/]", "g"), Pa = "[^\\[\\]\\.:\\/]", Dd = "[^" + Ld.replace("\\.", "") + "]", Gd = /((?:WC+[\/:])*)/.source.replace("WC", Pa), jd = /(WCOD+)?/.source.replace("WCOD", Dd), Wd = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Pa), qd = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", Pa), Yd = new RegExp("^" + Gd + jd + Wd + qd + "$"), Hd = [
	"material",
	"materials",
	"bones",
	"map"
];
var Xd = class {
	constructor(e, t, n) {
		const r = n || Xe.parseTrackName(t);
		this._targetGroup = e, this._bindings = e.subscribe_(t, r);
	}
	getValue(e, t) {
		this.bind();
		const n = this._targetGroup.nCachedObjects_, r = this._bindings[n];
		r !== void 0 && r.getValue(e, t);
	}
	setValue(e, t) {
		const n = this._bindings;
		for (let r = this._targetGroup.nCachedObjects_, i = n.length; r !== i; ++r) n[r].setValue(e, t);
	}
	bind() {
		const e = this._bindings;
		for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
	}
	unbind() {
		const e = this._bindings;
		for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
	}
}, Xe = class Dr {
	constructor(t, n, r) {
		this.path = n, this.parsedPath = r || Dr.parseTrackName(n), this.node = Dr.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
	}
	static create(t, n, r) {
		return t && t.isAnimationObjectGroup ? new Dr.Composite(t, n, r) : new Dr(t, n, r);
	}
	static sanitizeNodeName(t) {
		return t.replace(/\s/g, "_").replace(Nd, "");
	}
	static parseTrackName(t) {
		const n = Yd.exec(t);
		if (n === null) throw new Error("THREE.PropertyBinding: Cannot parse trackName: " + t);
		const r = {
			nodeName: n[2],
			objectName: n[3],
			objectIndex: n[4],
			propertyName: n[5],
			propertyIndex: n[6]
		}, i = r.nodeName && r.nodeName.lastIndexOf(".");
		if (i !== void 0 && i !== -1) {
			const s = r.nodeName.substring(i + 1);
			Hd.indexOf(s) !== -1 && (r.nodeName = r.nodeName.substring(0, i), r.objectName = s);
		}
		if (r.propertyName === null || r.propertyName.length === 0) throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + t);
		return r;
	}
	static findNode(t, n) {
		if (n === void 0 || n === "" || n === "." || n === -1 || n === t.name || n === t.uuid) return t;
		if (t.skeleton) {
			const r = t.skeleton.getBoneByName(n);
			if (r !== void 0) return r;
		}
		if (t.children) {
			const r = function(s) {
				for (let o = 0; o < s.length; o++) {
					const c = s[o];
					if (c.name === n || c.uuid === n) return c;
					const u = r(c.children);
					if (u) return u;
				}
				return null;
			}, i = r(t.children);
			if (i) return i;
		}
		return null;
	}
	_getValue_unavailable() {}
	_setValue_unavailable() {}
	_getValue_direct(t, n) {
		t[n] = this.targetObject[this.propertyName];
	}
	_getValue_array(t, n) {
		const r = this.resolvedProperty;
		for (let i = 0, s = r.length; i !== s; ++i) t[n++] = r[i];
	}
	_getValue_arrayElement(t, n) {
		t[n] = this.resolvedProperty[this.propertyIndex];
	}
	_getValue_toArray(t, n) {
		this.resolvedProperty.toArray(t, n);
	}
	_setValue_direct(t, n) {
		this.targetObject[this.propertyName] = t[n];
	}
	_setValue_direct_setNeedsUpdate(t, n) {
		this.targetObject[this.propertyName] = t[n], this.targetObject.needsUpdate = !0;
	}
	_setValue_direct_setMatrixWorldNeedsUpdate(t, n) {
		this.targetObject[this.propertyName] = t[n], this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_array(t, n) {
		const r = this.resolvedProperty;
		for (let i = 0, s = r.length; i !== s; ++i) r[i] = t[n++];
	}
	_setValue_array_setNeedsUpdate(t, n) {
		const r = this.resolvedProperty;
		for (let i = 0, s = r.length; i !== s; ++i) r[i] = t[n++];
		this.targetObject.needsUpdate = !0;
	}
	_setValue_array_setMatrixWorldNeedsUpdate(t, n) {
		const r = this.resolvedProperty;
		for (let i = 0, s = r.length; i !== s; ++i) r[i] = t[n++];
		this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_arrayElement(t, n) {
		this.resolvedProperty[this.propertyIndex] = t[n];
	}
	_setValue_arrayElement_setNeedsUpdate(t, n) {
		this.resolvedProperty[this.propertyIndex] = t[n], this.targetObject.needsUpdate = !0;
	}
	_setValue_arrayElement_setMatrixWorldNeedsUpdate(t, n) {
		this.resolvedProperty[this.propertyIndex] = t[n], this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_fromArray(t, n) {
		this.resolvedProperty.fromArray(t, n);
	}
	_setValue_fromArray_setNeedsUpdate(t, n) {
		this.resolvedProperty.fromArray(t, n), this.targetObject.needsUpdate = !0;
	}
	_setValue_fromArray_setMatrixWorldNeedsUpdate(t, n) {
		this.resolvedProperty.fromArray(t, n), this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_getValue_unbound(t, n) {
		this.bind(), this.getValue(t, n);
	}
	_setValue_unbound(t, n) {
		this.bind(), this.setValue(t, n);
	}
	bind() {
		let t = this.node;
		const n = this.parsedPath, r = n.objectName, i = n.propertyName;
		let s = n.propertyIndex;
		if (t || (t = Dr.findNode(this.rootNode, n.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) {
			Pt("PropertyBinding: No target node found for track: " + this.path + ".");
			return;
		}
		if (r) {
			let a = n.objectIndex;
			switch (r) {
				case "materials":
					if (!t.material) {
						dt("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!t.material.materials) {
						dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
						return;
					}
					t = t.material.materials;
					break;
				case "bones":
					if (!t.skeleton) {
						dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
						return;
					}
					t = t.skeleton.bones;
					for (let l = 0; l < t.length; l++) if (t[l].name === a) {
						a = l;
						break;
					}
					break;
				case "map":
					if ("map" in t) {
						t = t.map;
						break;
					}
					if (!t.material) {
						dt("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!t.material.map) {
						dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
						return;
					}
					t = t.material.map;
					break;
				default:
					if (t[r] === void 0) {
						dt("PropertyBinding: Can not bind to objectName of node undefined.", this);
						return;
					}
					t = t[r];
			}
			if (a !== void 0) {
				if (t[a] === void 0) {
					dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
					return;
				}
				t = t[a];
			}
		}
		const o = t[i];
		if (o === void 0) {
			dt("PropertyBinding: Trying to update property for track: " + n.nodeName + "." + i + " but it wasn't found.", t);
			return;
		}
		let c = this.Versioning.None;
		this.targetObject = t, t.isMaterial === !0 ? c = this.Versioning.NeedsUpdate : t.isObject3D === !0 && (c = this.Versioning.MatrixWorldNeedsUpdate);
		let u = this.BindingType.Direct;
		if (s !== void 0) {
			if (i === "morphTargetInfluences") {
				if (!t.geometry) {
					dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
					return;
				}
				if (!t.geometry.morphAttributes) {
					dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
					return;
				}
				t.morphTargetDictionary[s] !== void 0 && (s = t.morphTargetDictionary[s]);
			}
			u = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = s;
		} else o.fromArray !== void 0 && o.toArray !== void 0 ? (u = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (u = this.BindingType.EntireArray, this.resolvedProperty = o) : this.propertyName = i;
		this.getValue = this.GetterByBindingType[u], this.setValue = this.SetterByBindingTypeAndVersioning[u][c];
	}
	unbind() {
		this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
	}
};
Xe.Composite = Xd;
Xe.prototype.BindingType = {
	Direct: 0,
	EntireArray: 1,
	ArrayElement: 2,
	HasFromToArray: 3
};
Xe.prototype.Versioning = {
	None: 0,
	NeedsUpdate: 1,
	MatrixWorldNeedsUpdate: 2
};
Xe.prototype.GetterByBindingType = [
	Xe.prototype._getValue_direct,
	Xe.prototype._getValue_array,
	Xe.prototype._getValue_arrayElement,
	Xe.prototype._getValue_toArray
];
Xe.prototype.SetterByBindingTypeAndVersioning = [
	[
		Xe.prototype._setValue_direct,
		Xe.prototype._setValue_direct_setNeedsUpdate,
		Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate
	],
	[
		Xe.prototype._setValue_array,
		Xe.prototype._setValue_array_setNeedsUpdate,
		Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate
	],
	[
		Xe.prototype._setValue_arrayElement,
		Xe.prototype._setValue_arrayElement_setNeedsUpdate,
		Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
	],
	[
		Xe.prototype._setValue_fromArray,
		Xe.prototype._setValue_fromArray_setNeedsUpdate,
		Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
	]
];
(class ql {
	static {
		ql.prototype.isMatrix2 = !0;
	}
	constructor(t, n, r, i) {
		this.elements = [
			1,
			0,
			0,
			1
		], t !== void 0 && this.set(t, n, r, i);
	}
	identity() {
		return this.set(1, 0, 0, 1), this;
	}
	fromArray(t, n = 0) {
		for (let r = 0; r < 4; r++) this.elements[r] = t[r + n];
		return this;
	}
	set(t, n, r, i) {
		const s = this.elements;
		return s[0] = t, s[2] = n, s[1] = r, s[3] = i, this;
	}
});
const uu = new z(), os = new z(), Br = new z(), Fr = new z(), Ao = new z(), Kd = new z(), Qd = new z();
var Zd = class {
	constructor(e = new z(), t = new z()) {
		this.start = e, this.end = t;
	}
	set(e, t) {
		return this.start.copy(e), this.end.copy(t), this;
	}
	copy(e) {
		return this.start.copy(e.start), this.end.copy(e.end), this;
	}
	getCenter(e) {
		return e.addVectors(this.start, this.end).multiplyScalar(.5);
	}
	delta(e) {
		return e.subVectors(this.end, this.start);
	}
	distanceSq() {
		return this.start.distanceToSquared(this.end);
	}
	distance() {
		return this.start.distanceTo(this.end);
	}
	at(e, t) {
		return this.delta(t).multiplyScalar(e).add(this.start);
	}
	closestPointToPointParameter(e, t) {
		uu.subVectors(e, this.start), os.subVectors(this.end, this.start);
		const n = os.dot(os);
		if (n === 0) return 0;
		let r = os.dot(uu) / n;
		return t && (r = fe(r, 0, 1)), r;
	}
	closestPointToPoint(e, t, n) {
		const r = this.closestPointToPointParameter(e, t);
		return this.delta(n).multiplyScalar(r).add(this.start);
	}
	distanceSqToLine3(e, t = Kd, n = Qd) {
		const r = 10000000000000001e-32;
		let i, s;
		const o = this.start, c = e.start, u = this.end, a = e.end;
		Br.subVectors(u, o), Fr.subVectors(a, c), Ao.subVectors(o, c);
		const l = Br.dot(Br), h = Fr.dot(Fr), f = Fr.dot(Ao);
		if (l <= r && h <= r) return t.copy(o), n.copy(c), t.sub(n), t.dot(t);
		if (l <= r) i = 0, s = f / h, s = fe(s, 0, 1);
		else {
			const p = Br.dot(Ao);
			if (h <= r) s = 0, i = fe(-p / l, 0, 1);
			else {
				const m = Br.dot(Fr), d = l * h - m * m;
				d !== 0 ? i = fe((m * f - p * h) / d, 0, 1) : i = 0, s = (m * i + f) / h, s < 0 ? (s = 0, i = fe(-p / l, 0, 1)) : s > 1 && (s = 1, i = fe((m - p) / l, 0, 1));
			}
		}
		return t.copy(o).addScaledVector(Br, i), n.copy(c).addScaledVector(Fr, s), t.distanceToSquared(n);
	}
	applyMatrix4(e) {
		return this.start.applyMatrix4(e), this.end.applyMatrix4(e), this;
	}
	equals(e) {
		return e.start.equals(this.start) && e.end.equals(this.end);
	}
	clone() {
		return new this.constructor().copy(this);
	}
};
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "186" } }));
typeof window < "u" && (window.__THREE__ ? Pt("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "186");
const Jd = [
	[
		0,
		4,
		6,
		2
	],
	[
		1,
		3,
		7,
		5
	],
	[
		0,
		1,
		5,
		4
	],
	[
		2,
		6,
		7,
		3
	],
	[
		0,
		2,
		3,
		1
	],
	[
		4,
		5,
		7,
		6
	]
], em = [
	0,
	0,
	0,
	1,
	1,
	0,
	0,
	0,
	0,
	1,
	0,
	0
], lu = (e) => e.elements[3] === 0 && e.elements[7] === 0 && e.elements[11] === 0 && e.elements[15] !== 0, Mt = (e) => new z(e.x / e.w, e.y / e.w, e.z / e.w), hu = (e) => [
	...e.origin.toArray(),
	...e.u.toArray(),
	...e.v.toArray()
], tm = (e, t, n) => {
	let r = [];
	const i = [], s = /* @__PURE__ */ new Map(), o = e.tiles.length / Ve, c = t.rectBounds;
	if (!c || c.length < o * 6) {
		const H = Do(e, (L) => {
			r = L;
		}), U = e.tiles.slice();
		for (let L = 0; L < o; L++) i.push({
			record: L,
			transform: [
				1,
				0,
				0,
				1,
				e.tiles[L * Ve],
				e.tiles[L * Ve + 1]
			],
			depth: 0,
			width: e.tiles[L * Ve + 2],
			height: e.tiles[L * Ve + 3]
		}), U[L * Ve] = 0, U[L * Ve + 1] = 0;
		return {
			primitives: H,
			planes: new Float32Array(Array.from({ length: H.length / 16 }, () => em).flat()),
			annotationSnapshot: {
				...e,
				tiles: U
			},
			labelFaces: i,
			edgeRanges: s,
			legend: r,
			depthRange: [0, 1]
		};
	}
	const u = new Le().fromArray(t.worldToOverview), a = lu(u) && !t.cameraProjection, l = new Le().fromArray(e.viewportBasis?.worldToOverview ?? t.worldToOverview), h = lu(l) && !e.viewportBasis?.cameraProjection ? new z(0, 1, 0).transformDirection(l.clone().invert()) : new z(0, 1, 0), f = a ? new z(0, 1, 0).transformDirection(u.clone().invert()) : n ? new z().fromArray(n.matrixWorld, 8).normalize() : new z(0, 1, 0), p = n ? new z().fromArray(n.matrixWorld, 12) : null, m = !a && n?.projectionMatrix[15] === 0, [d, w, g, v = d] = t.screen, x = Math.abs(d), b = (H) => {
		const U = new eu(H.x, H.y, H.z, 1).applyMatrix4(u);
		return new eu(d * U.x + w * U.w, v * U.z + g * U.w, a ? -x * U.y : U.y * (t.cameraProjection?.reversedDepth ? -1 : 1), U.w);
	}, $ = e.tiles.slice(), O = [];
	let F = 1 / 0, S = -1 / 0;
	const _ = new Le();
	for (let H = 0; H < o; H++) {
		const U = H * Ve, L = H * 6, Z = new z().fromArray(c, L), W = new z().fromArray(c, L + 3);
		t.rectTransforms ? _.fromArray(t.rectTransforms, H * 16) : _.identity();
		const ye = [
			...Z.toArray(),
			...W.toArray(),
			..._.elements
		].every(Number.isFinite) && Z.x <= W.x && Z.y <= W.y && Z.z <= W.z && x > 0, ee = ye ? Array.from({ length: 8 }, (B, ce) => new z(ce & 1 ? W.x : Z.x, ce & 2 ? W.y : Z.y, ce & 4 ? W.z : Z.z).applyMatrix4(_)) : [], re = ee.map(b);
		if (!(ye && re.every((B) => B.toArray().every(Number.isFinite)) && re.some((B) => Math.abs(B.w) > 1e-9))) {
			O.push(null), $.fill(0, U, U + Ve), $[U] = NaN, $[U + 1] = NaN, $[U + 4] = -1;
			continue;
		}
		for (const B of re) Math.abs(B.w) > 1e-9 && (F = Math.min(F, B.z / B.w), S = Math.max(S, B.z / B.w));
		const ae = ee.reduce((B, ce) => B.add(ce), new z()).multiplyScalar(1 / 8), Ee = [];
		for (const B of Jd) {
			const ce = ee[B[0]], et = ee[B[1]], pt = ee[B[3]], jt = et.clone().sub(ce), rn = pt.clone().sub(ce), sn = jt.length() * x, Mr = rn.length() * x;
			if (!(sn > 1e-8 && Mr > 1e-8)) continue;
			const $n = jt.clone().cross(rn).normalize(), Bc = B.reduce((Yp, Hp) => Yp.add(ee[Hp]), new z()).multiplyScalar(.25);
			$n.dot(Bc.clone().sub(ae)) < 0 && $n.negate();
			const jp = m && p ? p.clone().sub(Bc).normalize() : f;
			let Wt = re[B[0]].clone(), ir = re[B[1]].clone().sub(Wt).divideScalar(sn), sr = re[B[3]].clone().sub(Wt).divideScalar(Mr), or = sn, ar = Mr;
			const Fc = Mt(Wt), Wp = Mt(Wt.clone().add(ir.clone().multiplyScalar(or))).sub(Fc).divideScalar(or), qp = Mt(Wt.clone().add(sr.clone().multiplyScalar(ar))).sub(Fc).divideScalar(ar);
			Math.abs(qp.x) > Math.abs(Wp.x) && ([ir, sr] = [sr, ir], [or, ar] = [ar, or]), Mt(Wt.clone().add(ir.clone().multiplyScalar(or))).x < Mt(Wt).x && (Wt.add(ir.clone().multiplyScalar(or)), ir.negate()), Mt(Wt.clone().add(sr.clone().multiplyScalar(ar))).y < Mt(Wt).y && (Wt.add(sr.clone().multiplyScalar(ar)), sr.negate()), Ee.push({
				origin: Wt,
				u: ir,
				v: sr,
				width: or,
				height: ar,
				facing: $n.dot(jp),
				up: $n.dot(h)
			});
		}
		if (!Ee.length) {
			O.push(null), $.fill(0, U, U + Ve), $[U] = NaN, $[U + 1] = NaN, $[U + 4] = -1;
			continue;
		}
		const He = Ee.filter((B) => {
			const ce = [
				B.origin,
				B.origin.clone().add(B.u.clone().multiplyScalar(B.width)),
				B.origin.clone().add(B.v.clone().multiplyScalar(B.height)),
				B.origin.clone().add(B.u.clone().multiplyScalar(B.width)).add(B.v.clone().multiplyScalar(B.height))
			], et = ce.map(Mt), [pt, jt, rn] = et;
			return B.facing > 1e-8 && (a || ce.every((sn) => sn.w > 1e-9)) && et.every((sn) => sn.toArray().every(Number.isFinite)) && Math.abs((jt.x - pt.x) * (rn.y - pt.y) - (jt.y - pt.y) * (rn.x - pt.x)) > 1e-8;
		}), X = He.reduce((B, ce) => !B || ce.facing > B.facing ? ce : B, null), te = He.reduce((B, ce) => !B || ce.up > B.up ? ce : B, null), K = te && X && te.up > 0 && te.facing >= X.facing - .05 ? te : X;
		if (O.push({
			world: ee,
			corners: re,
			faces: Ee,
			annotation: K
		}), $[U] = 0, $[U + 1] = 0, $[U + 2] = K?.width ?? Ee[0]?.width ?? 0, $[U + 3] = K?.height ?? Ee[0]?.height ?? 0, K) {
			const B = Mt(K.origin), ce = Mt(K.origin.clone().add(K.u.clone().multiplyScalar(K.width))), et = Mt(K.origin.clone().add(K.v.clone().multiplyScalar(K.height)));
			i.push({
				record: H,
				width: K.width,
				height: K.height,
				depth: Mt(K.origin.clone().add(K.u.clone().multiplyScalar(K.width / 2)).add(K.v.clone().multiplyScalar(K.height / 2))).z,
				transform: [
					(ce.x - B.x) / K.width,
					(ce.y - B.y) / K.width,
					(et.x - B.x) / K.height,
					(et.y - B.y) / K.height,
					B.x,
					B.y
				]
			});
		}
	}
	const C = {
		...e,
		tiles: $,
		extent: null
	}, M = [], P = Do(C, (H) => {
		r = H;
	}, (H, U) => {
		M.push(U);
	}), N = [], D = [], j = /* @__PURE__ */ new Set(), me = (H, U) => {
		N.push(...H), D.push(...U);
	};
	for (let H = 0, U = 0; H < P.length; H += 16, U++) {
		const L = M[U], Z = O[L];
		if (!Z) continue;
		const W = Array.from(P.subarray(H, H + 16));
		if (j.has(L)) Z.annotation && me(W, hu(Z.annotation));
		else {
			j.add(L);
			for (const ee of Z.faces) {
				const re = [...W];
				re.splice(0, 6, ee.width / 2, ee.height / 2, ee.width / 2, ee.height / 2, 0, 0), re[15] = 1 - Math.sqrt(1 - Math.max(0, Math.min(1, re[15]))), me(re, hu(ee));
			}
			const ye = N.length / 16;
			for (let ee = 0; ee < 8; ee++) for (const re of [
				1,
				2,
				4
			]) {
				if (ee & re) continue;
				const ae = Z.corners[ee], Ee = Z.corners[ee | re], He = Mt(ae), X = Mt(Ee), te = Z.world[ee].distanceTo(Z.world[ee | re]) * x, K = Math.hypot(X.x - He.x, X.y - He.y), B = Number.isFinite(K) && K > 1e-8;
				if (!(te > 1e-8)) continue;
				const ce = [...W];
				ce.splice(0, 8, 0, 0, te, 0, 3, W[5], 0, 0), ce.fill(0, 12, 16), me(ce, [
					...ae.toArray(),
					...Ee.clone().sub(ae).divideScalar(te).toArray(),
					B ? -(X.y - He.y) / K * ae.w : ae.w,
					B ? (X.x - He.x) / K * ae.w : 0,
					0,
					0
				]);
			}
			s.set(L, {
				start: ye,
				count: N.length / 16 - ye
			});
		}
	}
	const oe = a ? Number.isFinite(F + S) ? [F, Math.max(S, F + 1e-6)] : [0, 1] : [-1, 1];
	return {
		primitives: new Float32Array(N),
		planes: new Float32Array(D),
		annotationSnapshot: C,
		labelFaces: i,
		edgeRanges: s,
		legend: r,
		depthRange: oe
	};
}, fu = 2.4, nm = (e, t = Fe.frustum, n = !1) => {
	const r = [], i = (l, h, f, p, m, d) => r.push(...l, h, f, p, m, ...Kr(d), 0, 0, 0, 0), s = n ? null : e.origin ?? null, o = e.edges, c = (l, h) => s ? Math.hypot(l - s[0], h - s[1]) : 0;
	let u = 0;
	if (s) for (let l = 0; l < o.length; l += 2) u = Math.max(u, c(o[l], o[l + 1]));
	const a = (l, h) => u > 0 ? fu + -.7999999999999998 * Math.min(1, c(l, h) / u) : fu;
	for (let l = 0; l < o.length; l += 4) {
		const h = Array.from(o.subarray(l, l + 4));
		if (!s) {
			i(h, 3, 2, 0, 0, t);
			continue;
		}
		r.push(...h, 5, 2, a(h[0], h[1]), a(h[2], h[3]), ...Kr(t), 0, 0, 0, 0);
	}
	if (n && e.nearCenter && e.forward) {
		const [l, h] = e.nearCenter, [f, p] = e.forward, m = Math.hypot(f, p);
		Number.isFinite(l + h + m) && m > 1e-9 && i([
			l,
			h,
			8,
			8
		], 7, 0, f / m, p / m, t);
	}
	return new Float32Array(r);
}, rm = (e, t) => {
	const n = [];
	for (const [r, i] of t) {
		const s = r * Ve;
		if (s < 0 || s + Ve > e.tiles.length) continue;
		const [o, c, u, a] = e.tiles.subarray(s, s + 4);
		n.push(o + u / 2, c + a / 2, u / 2, a / 2, 0, 1, 0, 0, ...Kr(i ? "#fff05a" : "#ff974f"), 0, 0, 0, 0);
	}
	return new Float32Array(n);
}, pu = (e, t = Fe.frustum, n = !1) => {
	const r = nm(e, t, n), i = [], s = [];
	for (let o = 0; o < r.length / 16; o++) {
		const c = Array.from(r.subarray(o * 16, (o + 1) * 16)), [u, a, l, h, f] = c;
		if (f === 3 || f === 5) {
			const p = l - u, m = h - a, d = Math.hypot(p, m);
			if (!(d > 0) || !Number.isFinite(d)) continue;
			const w = e.edgeDepths?.[o * 2] ?? 0, g = e.edgeDepths?.[o * 2 + 1] ?? w;
			if (!Number.isFinite(w + g)) continue;
			c.splice(0, 4, 0, 0, d, 0), f === 3 && (c[6] = 1), s.push(u, a, w, 1, p / d, m / d, (g - w) / d, 0, -m / d, p / d, 0, 0);
		} else {
			c[0] = c[1] = 0;
			const p = e.nearDepth ?? 0;
			s.push(u, a, Number.isFinite(p) ? p : 0, 1, 1, 0, 0, 0, 0, 1, 0, 0);
		}
		i.push(...c);
	}
	return {
		primitives: new Float32Array(i),
		planes: new Float32Array(s)
	};
}, im = Math.PI, sm = Math.PI * 2, om = Math.PI / 2, am = Math.PI / 3, cm = Math.PI / 4, um = Math.PI / 6, lm = Math.PI * 3 / 2, hm = 1 / (Math.PI * 2);
-im;
-sm;
-om;
-am;
-cm;
-um;
-lm;
-hm;
const Ca = 1e-6, fm = (e) => {
	if (e.length < 3) return 0;
	let t = 0;
	for (let n = 0; n < e.length; n += 1) {
		const r = e[n], i = e[(n + 1) % e.length];
		t += r.x * i.y - i.x * r.y;
	}
	return t * .5;
}, Yl = (e) => Math.abs(fm(e));
Object.freeze({
	epsilon: 1e-6,
	polylabelPrecision: .5,
	polylabelMaxCells: 2e4,
	interiorSampleGrid: 18,
	minInteriorSampleGrid: 6
});
const du = (e, t, n) => {
	const r = e[e.length - 1];
	r && r.distanceToSquared(t) <= n * n || e.push(t);
}, pm = (e, t, n, r = Ca) => {
	const i = t.clone().sub(e), s = i.dot(n.normal);
	if (Math.abs(s) <= r) return null;
	const o = -n.distanceToPoint(e) / s;
	return !Number.isFinite(o) || o < -r || o > 1 + r ? null : e.clone().add(i.multiplyScalar(Math.min(1, Math.max(0, o))));
}, dm = (e, t, n = Ca) => {
	if (e.length === 0) return [];
	const r = [];
	let i = e[e.length - 1], s = t.distanceToPoint(i) >= -n;
	if (e.forEach((o) => {
		const c = t.distanceToPoint(o) >= -n;
		if (s !== c) {
			const u = pm(i, o, t, n);
			u && du(r, u, n);
		}
		c && du(r, o.clone(), n), i = o, s = c;
	}), r.length >= 2) {
		const o = r[0], c = r[r.length - 1];
		o.distanceToSquared(c) <= n * n && r.pop();
	}
	return r;
}, mm = (e, t, { epsilon: n = Ca } = {}) => t.reduce((r, i) => dm(r, i, n), [...e]), ym = [
	[[
		0,
		1,
		3,
		2
	], [
		4,
		6,
		7,
		5
	]],
	[[
		0,
		4,
		5,
		1
	], [
		2,
		3,
		7,
		6
	]],
	[[
		0,
		2,
		6,
		4
	], [
		1,
		5,
		7,
		3
	]]
], gm = [
	new vt(new z(1, 0, 0), 1),
	new vt(new z(-1, 0, 0), 1),
	new vt(new z(0, 1, 0), 1),
	new vt(new z(0, -1, 0), 1)
], wm = (e, t) => {
	const n = [], r = t.elements;
	for (const o of e) {
		const c = r[3] * o.x + r[7] * o.y + r[11] * o.z + r[15];
		if (!(c > 0)) continue;
		const u = Math.max(-1, Math.min(1, (r[0] * o.x + r[4] * o.y + r[8] * o.z + r[12]) / c)), a = Math.max(-1, Math.min(1, (r[1] * o.x + r[5] * o.y + r[9] * o.z + r[13]) / c));
		Number.isFinite(u) && Number.isFinite(a) && n.push({
			x: u,
			y: a
		});
	}
	if (n.sort((o, c) => o.x - c.x || o.y - c.y), n.length < 3) return 0;
	const i = (o, c, u) => (c.x - o.x) * (u.y - o.y) - (c.y - o.y) * (u.x - o.x), s = (o) => {
		const c = [];
		for (const u of o) {
			for (; c.length >= 2 && i(c[c.length - 2], c[c.length - 1], u) <= 0;) c.pop();
			c.push(u);
		}
		return c.slice(0, -1);
	};
	return Yl([...s(n), ...s([...n].reverse())]);
}, xm = (e, t, n, r, i) => {
	if (!n.standardProjection || e.min.x === e.max.x || e.min.y === e.max.y || e.min.z === e.max.z || !n.frustum.planes.slice(4).every(({ normal: f, constant: p }) => f.x * (f.x < 0 ? t.max.x : t.min.x) + f.y * (f.y < 0 ? t.max.y : t.min.y) + f.z * (f.z < 0 ? t.max.z : t.min.z) + p > 0)) return;
	const s = (n.orthographic ? n.backward : n.position).clone();
	if (i && (n.orthographic ? s.transformDirection(i) : s.applyMatrix4(i)), !n.orthographic && e.containsPoint(s)) return;
	const o = r ? n.clipFromWorld.clone().multiply(r) : n.clipFromWorld, c = [];
	for (const f of [e.min.x, e.max.x]) for (const p of [e.min.y, e.max.y]) for (const m of [e.min.z, e.max.z]) c.push(new z(f, p, m).applyMatrix4(o));
	const u = gm.filter((f) => c.some((p) => f.distanceToPoint(p) < 0)), a = n.viewFromClip.elements;
	let l = 0, h = Number.POSITIVE_INFINITY;
	for (let f = 0; f < 3; f++) {
		const p = s.getComponent(f), m = n.orthographic ? p < 0 ? 0 : p > 0 ? 1 : -1 : p < e.min.getComponent(f) ? 0 : p > e.max.getComponent(f) ? 1 : -1;
		if (m === -1) continue;
		const d = ym[f][m].map((g) => c[g]), w = u.length ? mm(d, u, { epsilon: 0 }) : d;
		l += Yl(w);
		for (const g of w) {
			const v = (a[2] * g.x + a[6] * g.y + a[10] * g.z + a[14]) / (a[3] * g.x + a[7] * g.y + a[11] * g.z + a[15]);
			h = Math.min(h, -v);
		}
	}
	return {
		area: l,
		depth: h
	};
}, Hl = {
	RECEIVER: "receiver",
	GEOMETRY: "geometry"
}, bm = {
	PREFETCH: -1,
	SECONDARY: 0,
	PRIMARY: 1,
	FOCUS: 2,
	COVERAGE_REPAIR: 3,
	VIEWPORT_FILL: 4
}, vm = (e) => {
	const t = e.map((a) => {
		const l = new Le().fromArray(a.matrixWorld), h = new Le().fromArray(a.projectionMatrix), f = h.clone().multiply(l.clone().invert()), p = new Gl().setFromProjectionMatrix(f, a.coordinateSystem, a.reversedDepth), m = new z().setFromMatrixPosition(l), d = h.elements, w = d[15] !== 0, g = d[3] === 0 && d[7] === 0 && (w ? d[11] === 0 && d[15] === 1 && d[8] === 0 && d[9] === 0 : d[11] === -1 && d[15] === 0 && d[12] === 0 && d[13] === 0), v = Math.max(Math.abs(h.elements[0]) * a.viewport[0], Math.abs(h.elements[5]) * a.viewport[1]) / 2, x = new z().setFromMatrixScale(l), b = Math.min(x.x, x.y, x.z);
		return {
			...a,
			priority: a.priority ?? bm.PRIMARY,
			frustum: p,
			position: m,
			orthographic: w,
			standardProjection: g,
			backward: new z().setFromMatrixColumn(l, 2),
			viewFromClip: h.clone().invert(),
			focal: v,
			minimumScale: b,
			worldToView: l.clone().invert(),
			clipToWorld: f.clone().invert(),
			clipFromWorld: f
		};
	}), n = new z(), r = new mn(), i = new Le(), s = new Le(), o = new z(), c = [], u = {
		required: !1,
		receiver: !1,
		errorRatio: 0,
		visibleAreaPixels: 0,
		priority: Number.NEGATIVE_INFINITY
	};
	return {
		views: t,
		intersectionVertices(a, l, h) {
			if (a.isEmpty() || ![...a.min.toArray(), ...a.max.toArray()].every(Number.isFinite)) return [];
			const f = a.getCenter(new z()), p = a.getSize(new z()).multiplyScalar(.5), m = Math.max(...a.min.toArray().map(Math.abs), ...a.max.toArray().map(Math.abs)), d = Math.max(p.length() * 2e-9, Math.max(1, m) * Number.EPSILON * 64), w = d * d;
			let g;
			const v = h?.clone().invert(), x = [], b = new z(), $ = new z(), O = new z(), F = new z();
			for (const S of t) {
				if (l !== void 0 && S.id !== l) continue;
				const _ = [];
				for (const M of S.frustum.planes) {
					const P = M.clone();
					v && P.applyMatrix4(v), P.constant += P.normal.dot(f);
					const { normal: N, constant: D } = P;
					D - Math.abs(N.x) * p.x - Math.abs(N.y) * p.y - Math.abs(N.z) * p.z > d * (Math.abs(N.x) + Math.abs(N.y) + Math.abs(N.z)) || _.push(P);
				}
				if (_.length === 0) {
					for (const M of [-p.x, p.x]) for (const P of [-p.y, p.y]) for (const N of [-p.z, p.z]) F.set(M, P, N), x.some((D) => D.distanceToSquared(F) <= w) || x.push(F.clone());
					continue;
				}
				g ??= [
					new vt(new z(1, 0, 0), p.x),
					new vt(new z(-1, 0, 0), p.x),
					new vt(new z(0, 1, 0), p.y),
					new vt(new z(0, -1, 0), p.y),
					new vt(new z(0, 0, 1), p.z),
					new vt(new z(0, 0, -1), p.z)
				];
				const C = [...g, ..._];
				for (let M = 0; M < C.length - 2; M++) {
					const P = C[M];
					for (let N = M + 1; N < C.length - 1; N++) {
						const D = C[N];
						for (let j = N + 1; j < C.length; j++) {
							const me = C[j];
							b.crossVectors(D.normal, me.normal);
							const oe = P.normal.dot(b);
							Math.abs(oe) <= 1e-12 || ($.crossVectors(me.normal, P.normal), O.crossVectors(P.normal, D.normal), F.copy(b).multiplyScalar(-P.constant).addScaledVector($, -D.constant).addScaledVector(O, -me.constant).divideScalar(oe), !(![
								F.x,
								F.y,
								F.z
							].every(Number.isFinite) || C.some((H) => H.distanceToPoint(F) < -d) || x.some((H) => H.distanceToSquared(F) <= w)) && x.push(F.clone()));
						}
					}
				}
			}
			return x.map((S) => (S.add(f), h ? S.applyMatrix4(h) : S));
		},
		evaluate(a, l, h, f = !1, p, m = f) {
			if (u.required = !1, u.receiver = !1, u.errorRatio = 0, u.visibleAreaPixels = 0, c.length = 0, u.contributions = m ? c : void 0, u.priority = Number.NEGATIVE_INFINITY, a.isEmpty()) return u;
			const d = p ? r.copy(a).applyMatrix4(p) : a, w = f && p ? i.copy(p).invert() : void 0;
			for (const g of t) {
				if (g.id === h || !g.frustum.intersectsBox(d)) continue;
				const v = g.orthographic && g.frustum.planes.every(({ normal: M, constant: P }) => M.x * (M.x < 0 ? d.max.x : d.min.x) + M.y * (M.y < 0 ? d.max.y : d.min.y) + M.z * (M.z < 0 ? d.max.z : d.min.z) + P >= 0), x = f ? xm(a, d, g, p, w) : void 0;
				if (x && !Number.isFinite(x.depth)) continue;
				let b = v;
				if (g.orthographic && !f && !b) for (let M = 0; M < 8 && !b; M++) n.set(M & 4 ? a.max.x : a.min.x, M & 2 ? a.max.y : a.min.y, M & 1 ? a.max.z : a.min.z), p && n.applyMatrix4(p), b = g.frustum.containsPoint(n);
				const $ = !x && (f || g.orthographic && !b) ? this.intersectionVertices(a, g.id, p) : void 0;
				let O = 0, F = 0;
				if ($?.length === 0) continue;
				f && (O = (x?.area ?? wm($, g.clipFromWorld)) * g.viewport[0] * g.viewport[1] / 4, F = O / (g.viewport[0] * g.viewport[1]), u.visibleAreaPixels = Math.max(u.visibleAreaPixels, O));
				let S = g.minimumScale;
				if (!g.orthographic && x) S = Math.max(Number.EPSILON, x.depth * g.minimumScale);
				else if (!g.orthographic) {
					const M = p ? s.copy(g.worldToView).multiply(p).elements : g.worldToView.elements, P = o.set(M[2] > 0 ? a.max.x : a.min.x, M[6] > 0 ? a.max.y : a.min.y, M[10] > 0 ? a.max.z : a.min.z);
					p && P.applyMatrix4(p);
					const N = $ ?? (g.frustum.containsPoint(P) ? [P] : this.intersectionVertices(a, g.id, p));
					if (N.length === 0) continue;
					let D = Number.POSITIVE_INFINITY;
					for (const j of N) D = Math.min(D, -j.applyMatrix4(g.worldToView).z);
					S = Math.max(Number.EPSILON, D * g.minimumScale);
				}
				const _ = l * g.focal / S, C = _ / g.errorTargetPixels;
				u.required = !0, u.priority = Math.max(u.priority, g.priority), u.receiver ||= g.role === Hl.RECEIVER, u.errorRatio = Math.max(u.errorRatio, C), m && c.push({
					id: g.id,
					role: g.role,
					priority: g.priority,
					errorPixels: _,
					errorTargetPixels: g.errorTargetPixels,
					errorRatio: C,
					visibleAreaPixels: O,
					visibleAreaFraction: F
				});
			}
			return u;
		}
	};
}, Sm = [
	[
		0,
		2,
		6,
		4
	],
	[
		1,
		5,
		7,
		3
	],
	[
		0,
		4,
		5,
		1
	],
	[
		2,
		3,
		7,
		6
	],
	[
		0,
		1,
		3,
		2
	],
	[
		4,
		6,
		7,
		5
	]
], Tm = (e, t, n = new Le()) => {
	if (e.isEmpty()) return [];
	const r = Array.from({ length: 8 }, (u, a) => new z(a & 1 ? e.max.x : e.min.x, a & 2 ? e.max.y : e.min.y, a & 4 ? e.max.z : e.min.z).applyMatrix4(n)), i = new mn().setFromPoints(r);
	if (!t.intersectsBox(i)) return [];
	const s = Math.max(...i.min.toArray().map(Math.abs), ...i.max.toArray().map(Math.abs)), o = Math.max(i.getSize(new z()).length() * 1e-9, s * Number.EPSILON * 64, Number.MIN_VALUE), c = [];
	for (const u of t.planes.slice(0, 4)) {
		const a = r.map((l) => u.distanceToPoint(l));
		if (!(Math.min(...a) >= -o || Math.max(...a) <= o)) for (const l of Sm) {
			const h = [], f = (x) => {
				h.some((b) => b.distanceToSquared(x) <= o * o) || h.push(x);
			};
			for (let x = 0; x < l.length; x++) {
				const b = l[x], $ = l[(x + 1) % l.length], O = a[b], F = a[$];
				Math.abs(O) <= o && f(r[b].clone()), O * F < 0 && f(r[b].clone().lerp(r[$], O / (O - F)));
			}
			if (h.length !== 2) continue;
			const [p, m] = h;
			let d = 0, w = 1;
			for (const x of t.planes) {
				const b = x.distanceToPoint(p), $ = x.distanceToPoint(m);
				if (b < -o && $ < -o) {
					w = -1;
					break;
				}
				b < -o && (d = Math.max(d, b / (b - $))), $ < -o && (w = Math.min(w, b / (b - $)));
			}
			if (w <= d) continue;
			const g = p.clone().lerp(m, d), v = p.clone().lerp(m, w);
			g.distanceToSquared(v) > o * o && c.push(new Zd(g, v));
		}
	}
	return c;
}, mu = (e, t, n = 200) => {
	const r = new mn(new z().fromArray(e.bounds), new z().fromArray(e.bounds, 3)), i = new Le().fromArray(e.worldToOverview), [s, o, c, u = s] = e.screen, a = (W, ye) => [o + W * s, c + ye * u], l = i.elements, h = l[3] === 0 && l[7] === 0 && l[11] === 0 && !e.cameraProjection, f = (W) => h ? -Math.abs(s) * W.y : W.y * (e.cameraProjection?.reversedDepth ? -1 : 1), p = vm([t]), m = new Gl().setFromProjectionMatrix(new Le().fromArray(t.projectionMatrix).multiply(new Le().fromArray(t.matrixWorld).invert()), t.coordinateSystem, t.reversedDepth);
	let d = null, w = null, g = null;
	const v = e.tileBounds ?? e.bounds, x = [], b = new mn(), $ = new Le();
	for (let W = 0; W + 5 < v.length; W += 6) b.min.fromArray(v, W), b.max.fromArray(v, W + 3), e.tileTransforms ? $.fromArray(e.tileTransforms, W / 6 * 16) : $.identity(), m.intersectsBox(b.clone().applyMatrix4($)) && x.push(...p.intersectionVertices(b, void 0, $));
	const O = x.length ? new mn().setFromPoints(x).getCenter(new z()).toArray() : null;
	if (x.length >= 4) {
		const W = x.map((X) => {
			const te = X.clone().applyMatrix4(i);
			return a(te.x, te.z);
		}), ye = [...W].sort((X, te) => X[0] - te[0] || X[1] - te[1]), ee = (X, te, K) => (te[0] - X[0]) * (K[1] - X[1]) - (te[1] - X[1]) * (K[0] - X[0]) <= 1e-9, re = (X) => {
			const te = [];
			for (const K of X) {
				for (; te.length >= 2 && ee(te[te.length - 2], te[te.length - 1], K);) te.pop();
				te.push(K);
			}
			return te.pop(), te;
		}, ae = [...re(ye), ...re([...ye].reverse())], Ee = Math.abs(ae.reduce((X, te, K) => {
			const B = ae[(K + 1) % ae.length];
			return X + te[0] * B[1] - B[0] * te[1];
		}, 0)), He = Math.max(1, Math.max(...ae.map(([X]) => X)) - Math.min(...ae.map(([X]) => X)), Math.max(...ae.map(([, X]) => X)) - Math.min(...ae.map(([, X]) => X)));
		d = ae.length >= 3 && Ee / He >= 2 ? ae.map((X, te) => {
			const K = ae[(te + 1) % ae.length];
			return [
				X[0],
				X[1],
				K[0],
				K[1]
			];
		}) : null, g = {
			minX: Math.min(...W.map((X) => X[0])),
			maxX: Math.max(...W.map((X) => X[0])),
			minY: Math.min(...W.map((X) => X[1])),
			maxY: Math.max(...W.map((X) => X[1]))
		}, w = [(g.minX + g.maxX) / 2, (g.minY + g.maxY) / 2];
	}
	const F = new Float32Array(d?.flat() ?? []);
	let S = /* @__PURE__ */ new Float32Array();
	{
		const W = /* @__PURE__ */ new Map(), ye = new mn(), ee = new Le();
		for (let re = 0; re + 5 < v.length; re += 6) {
			ye.min.fromArray(v, re), ye.max.fromArray(v, re + 3), e.tileTransforms ? ee.fromArray(e.tileTransforms, re / 6 * 16) : ee.identity();
			for (const ae of Tm(ye, m, ee)) {
				const Ee = ae.start.applyMatrix4(i), He = ae.end.applyMatrix4(i), X = a(Ee.x, Ee.z), te = a(He.x, He.z);
				if (!X.concat(te, f(Ee), f(He)).every(Number.isFinite) || Math.hypot(X[0] - te[0], X[1] - te[1]) < 1e-7) continue;
				const K = [f(Ee), f(He)], B = [[...X, K[0]], [...te, K[1]]].map((ce) => ce.map((et) => et.toFixed(6)).join(",")).sort().join(";");
				W.set(B, {
					edge: [...X, ...te],
					depths: K
				});
			}
		}
		d = [...W.values()].map(({ edge: re }) => re), S = new Float32Array([...W.values()].flatMap(({ depths: re }) => re));
	}
	const _ = {
		x: 0,
		y: 0,
		w: e.width,
		h: e.height
	};
	let C = _;
	if (g && w) {
		const W = Math.max(g.maxX - g.minX, g.maxY - g.minY, Number.EPSILON) * (Math.max(100, Number.isFinite(n) ? n : 200) / 100), ye = _.w / _.h, ee = ye >= 1 ? W * ye : W, re = ye >= 1 ? W : W / ye;
		C = {
			x: w[0] - ee / 2,
			y: w[1] - re / 2,
			w: ee,
			h: re
		};
	}
	const M = new Le().fromArray(t.matrixWorld), P = i.elements, N = P[3] === 0 && P[7] === 0 && P[11] === 0 && P[15] !== 0 && !e.cameraProjection;
	let D, j;
	if (N) {
		const W = M.clone().multiply(new Le().fromArray(t.projectionMatrix).invert()), ee = new z(0, 0, t.reversedDepth ? 1 : t.coordinateSystem === 2001 ? 0 : -1).applyMatrix4(W).applyMatrix4(i);
		D = a(ee.x, ee.z), j = f(ee);
	}
	const me = new z().setFromMatrixPosition(M), oe = me.clone().applyMatrix4(i), H = me.clone().add(new z(-t.matrixWorld[8], -t.matrixWorld[9], -t.matrixWorld[10]).normalize().multiplyScalar(Math.max(1, r.getSize(new z()).length() * .25))).applyMatrix4(i), U = a(oe.x, oe.z), L = a(H.x, H.z), Z = Math.hypot(L[0] - U[0], L[1] - U[1]);
	return {
		focusWorld: O,
		nearCenter: D,
		nearDepth: j,
		edgeDepths: S,
		forward: Z > 1e-6 ? [(L[0] - U[0]) / Z, (L[1] - U[1]) / Z] : null,
		edges: new Float32Array(d?.flat() ?? []),
		outline: F,
		center: w,
		origin: Number.isFinite(oe.x + oe.z) ? a(oe.x, oe.z) : null,
		footprintBounds: g,
		view: C
	};
}, _m = (e, t, n = go.LIVE, r = 200, i) => {
	const s = t.map((m) => ({
		id: m.id,
		...mu(e, m, r)
	})), o = (n === go.ALL ? s : s.filter((m) => m.id === n)).flatMap((m) => m.focusWorld ? [new z().fromArray(m.focusWorld)] : []), c = o.length ? new mn().setFromPoints(o).getCenter(new z()) : new mn(new z().fromArray(e.bounds), new z().fromArray(e.bounds, 3)).getCenter(new z()), u = new Le().fromArray(e.worldToOverview), a = c.clone().applyMatrix4(u), l = i && (i.yaw !== 0 || i.pitch !== 0) ? {
		...e,
		worldToOverview: new Le().makeTranslation(a.x, a.y, a.z).multiply(new Le().makeRotationX(-i.pitch)).multiply(new Le().makeRotationY(i.yaw)).multiply(new Le().makeTranslation(-a.x, -a.y, -a.z)).multiply(u).toArray()
	} : e, h = l === e ? s : t.map((m) => ({
		id: m.id,
		...mu(l, m, r)
	})), f = (n === go.ALL ? h : h.filter((m) => m.id === n)).flatMap((m) => m.footprintBounds ? [m.footprintBounds] : []);
	let p = h[0]?.view ?? {
		x: 0,
		y: 0,
		w: e.width,
		h: e.height
	};
	if (f.length) {
		const m = Math.min(...f.map((O) => O.minX)), d = Math.max(...f.map((O) => O.maxX)), w = Math.min(...f.map((O) => O.minY)), g = Math.max(...f.map((O) => O.maxY)), v = e.width / Math.max(1, e.height), x = Math.max(100, Number.isFinite(r) ? r : 200) / 100, b = Math.max(d - m, (g - w) * v, 1e-6) * x, $ = b / v;
		p = {
			x: (m + d - b) / 2,
			y: (w + g - $) / 2,
			w: b,
			h: $
		};
	}
	return {
		views: h,
		view: p,
		basis: l
	};
}, ut = "0.12.5", y = Symbol(`typegpu:${ut}:$internal`), T = Symbol(`typegpu:${ut}:$soul`), Ht = Symbol(`typegpu:${ut}:$gpuValueOf`), _t = Symbol(`typegpu:${ut}:$getNameForward`), en = Symbol(`typegpu:${ut}:$providing`), Jn = Symbol(`typegpu:${ut}:$ownSnippet`), Ae = Symbol(`typegpu:${ut}:$resolve`), Oa = Symbol(`typegpu:${ut}:$cast`), ot = Symbol(`typegpu:${ut}:$gpuCallable`), si = Symbol(`typegpu:${ut}:$repr`);
function se(e) {
	return !!e?.[y];
}
function Rt(e) {
	typeof Symbol[e] > "u" && Object.defineProperty(Symbol, e, {
		value: Symbol.for(`Symbol.${e}`),
		writable: !1,
		enumerable: !1,
		configurable: !1
	});
}
function yu(e, t) {
	return typeof e?.[t] == "function";
}
function oi(e, t, n, r) {
	let i = mt.deferOperation;
	return yu(e, n) && (i = e[n](e, t)), i === mt.deferOperation && yu(t, n) && (i = t[n](e, t)), i === mt.deferOperation ? r(e, t) : i;
}
const $m = (e, t) => e + t;
function Em(e, t) {
	return (typeof e == "number" || typeof e == "string") && (typeof t == "number" || typeof t == "string") ? e + t : oi(e, t, mt.plus, $m);
}
const Im = (e, t) => e - t;
function Mm(e, t) {
	return typeof e == "number" && typeof t == "number" ? e - t : oi(e, t, mt.minus, Im);
}
const zm = (e, t) => e * t;
function km(e, t) {
	return typeof e == "number" && typeof t == "number" ? e * t : oi(e, t, mt.star, zm);
}
const Am = (e, t) => e / t;
function Pm(e, t) {
	return typeof e == "number" && typeof t == "number" ? e / t : oi(e, t, mt.slash, Am);
}
const Cm = (e, t) => e ** t;
function Om(e, t) {
	return typeof e == "number" && typeof t == "number" ? e ** t : oi(e, t, mt.starStar, Cm);
}
const Um = (e, t) => e % t;
function Rm(e, t) {
	return typeof e == "number" && typeof t == "number" ? e % t : oi(e, t, mt.percent, Um);
}
const mt = (Rt("deferOperation"), Rt("operatorPlus"), Rt("operatorMinus"), Rt("operatorStar"), Rt("operatorSlash"), Rt("operatorStarStar"), Rt("operatorPercent"), Rt("operatorEqEq"), Rt("operatorPrePlusPlus"), Rt("operatorPreMinusMinus"), Rt("operatorPostPlusPlus"), Rt("operatorPostMinusMinus"), Rt("operatorPreMinus"), globalThis.__tsover_add = Em, globalThis.__tsover_sub = Mm, globalThis.__tsover_mul = km, globalThis.__tsover_div = Pm, globalThis.__tsover_pow = Om, globalThis.__tsover_mod = Rm, {
	deferOperation: Symbol.deferOperation,
	plus: Symbol.operatorPlus,
	minus: Symbol.operatorMinus,
	star: Symbol.operatorStar,
	slash: Symbol.operatorSlash,
	starStar: Symbol.operatorStarStar,
	percent: Symbol.operatorPercent,
	eqEq: Symbol.operatorEqEq,
	prePlusPlus: Symbol.operatorPrePlusPlus,
	preMinusMinus: Symbol.operatorPreMinusMinus,
	postPlusPlus: Symbol.operatorPostPlusPlus,
	postMinusMinus: Symbol.operatorPostMinusMinus,
	preMinus: Symbol.operatorPreMinus
}), at = {
	[y]: {},
	type: "void",
	toString() {
		return "void";
	}
}, Bm = [
	"bool",
	"f32",
	"f16",
	"i32",
	"u32",
	"u16",
	"vec2f",
	"vec2h",
	"vec2i",
	"vec2u",
	"vec2<bool>",
	"vec3f",
	"vec3h",
	"vec3i",
	"vec3u",
	"vec3<bool>",
	"vec4f",
	"vec4h",
	"vec4i",
	"vec4u",
	"vec4<bool>",
	"mat2x2f",
	"mat3x3f",
	"mat4x4f",
	"struct",
	"array",
	"ptr",
	"atomic",
	"decorated",
	"abstractInt",
	"abstractFloat",
	"void",
	"texture_1d",
	"texture_storage_1d",
	"texture_2d",
	"texture_storage_2d",
	"texture_multisampled_2d",
	"texture_depth_2d",
	"texture_depth_multisampled_2d",
	"texture_2d_array",
	"texture_storage_2d_array",
	"texture_depth_2d_array",
	"texture_cube",
	"texture_depth_cube",
	"texture_cube_array",
	"texture_depth_cube_array",
	"texture_3d",
	"texture_storage_3d",
	"texture_external",
	"sampler",
	"sampler_comparison"
];
function Ct(e) {
	const t = e;
	return se(t) && typeof t.kind == "string" && t.kind.startsWith("vec");
}
function Fm(e) {
	const t = e;
	return se(t) && typeof t.type == "string" && t.type.startsWith("vec2");
}
function Vm(e) {
	const t = e;
	return se(t) && typeof t.type == "string" && t.type.startsWith("vec3");
}
function Lm(e) {
	const t = e;
	return se(t) && typeof t.type == "string" && t.type.startsWith("vec4");
}
function Me(e) {
	return Fm(e) || Vm(e) || Lm(e);
}
function Ua(e) {
	return Me(e) && e.type.includes("b");
}
function tn(e) {
	const t = e;
	return se(t) && typeof t.kind?.startsWith == "function" && t.kind.startsWith("mat");
}
function Xl(e) {
	return se(e) && e?.type === "mat2x2f";
}
function Kl(e) {
	return se(e) && e?.type === "mat3x3f";
}
function Nm(e) {
	return se(e) && e?.type === "mat4x4f";
}
function yn(e) {
	return Xl(e) || Kl(e) || Nm(e);
}
function Ql(e) {
	return se(e) && [
		"abstractInt",
		"i32",
		"u32"
	].includes(e?.type);
}
function Dm(e) {
	return Me(e) && Ql(e.primitive);
}
function gu(e) {
	return Ct(e) && [
		"vec2f",
		"vec3f",
		"vec4f"
	].includes(e.kind);
}
function Os(e) {
	return Ct(e) && /[iu]$/.test(e.kind);
}
function Zl(e) {
	return Ct(e) && /[u]$/.test(e.kind);
}
function Sr(e) {
	return se(e) && Bm.includes(e?.type);
}
function Ze(e) {
	return se(e) && e?.type === "array";
}
function Be(e) {
	return se(e) && e?.type === "struct";
}
function gt(e) {
	return se(e) && e?.type === "ptr";
}
function Gm(e) {
	return se(e) && e?.type === "atomic";
}
function Jl(e) {
	return se(e) && e?.type === "@align";
}
function eh(e) {
	return se(e) && e?.type === "@size";
}
function th(e) {
	return se(e) && e?.type === "@location";
}
function jm(e) {
	return se(e) && e?.type === "@builtin";
}
function rr(e) {
	return se(e) && e?.type === "decorated";
}
function Ys(e) {
	return se(e) && e.type === "void";
}
function Xn(e) {
	return se(e) && e.type === "bool";
}
function qo(e) {
	const t = e?.type;
	return se(e) && (t === "abstractInt" || t === "abstractFloat" || t === "f32" || t === "f16" || t === "i32" || t === "u32");
}
function Ra(e) {
	const t = e?.type;
	return se(e) && (t === "f16" || t === "vec2h" || t === "vec3h" || t === "vec4h");
}
const Wm = [
	"abstractInt",
	"abstractFloat",
	"f32",
	"f16",
	"i32",
	"u32",
	"bool"
];
function Jt(e) {
	return !se(e) || Wm.includes(e?.type);
}
function Hs(e) {
	return e.schema;
}
const qm = [
	"deprecated",
	"suspicious",
	"fallback",
	"precision-loss",
	"implicit-conversion",
	"webgpu-feature-missing",
	"webgpu-limits-exceeded",
	"locations-mismatched",
	"log-limit-exceeded",
	"external-omitted",
	"uniform-schema-misaligned"
];
var Ym = class {
	#e;
	#t;
	#n = /* @__PURE__ */ new WeakMap();
	constructor(e) {
		e ? this.#e = [
			"webgpu-feature-missing",
			"webgpu-limits-exceeded",
			"locations-mismatched",
			"log-limit-exceeded",
			"external-omitted"
		] : this.#e = qm, this.#t = new Set(this.#e);
	}
	disable(e) {
		this.#t.delete(e);
	}
	reset() {
		this.#t = new Set(this.#e);
	}
	warn(e, ...t) {
		this.#t.has(e) && console.warn(`⚠️ [${e}] `, ...t);
	}
	warnOnce(e, t, n, ...r) {
		if (!this.#t.has(e)) return;
		let i = this.#n.get(t);
		i || (i = /* @__PURE__ */ new Set(), this.#n.set(t, i));
		const s = `${e}:${n}`;
		i.has(s) || (i.add(s), this.warn(e, ...r));
	}
};
const Pe = new Ym(!0);
function wn(e) {
	if (Array.isArray(e)) return `[${e.map(wn).join(", ")}]`;
	const t = String(e);
	if (t !== "[object Object]") return t;
	try {
		return JSON.stringify(e);
	} catch (n) {
		return Pe.warn("suspicious", "Error parsing JSON:", n), "<invalid json>";
	}
}
function Yo(e) {
	return Ct(e) || tn(e) ? e.toString() : Array.isArray(e) ? `[${e.map(Yo).join(", ")}]` : e && typeof e == "object" ? `{ ${Object.entries(e).map(([t, n]) => `${t}: ${Yo(n)}`).join(", ")} }` : String(e);
}
function Xm(e) {
	const t = {};
	for (const [n, r] of Object.entries(e)) Object.defineProperty(t, n, {
		get: r,
		enumerable: !0
	});
	return t;
}
function Km(e) {
	if (e.v === 1) {
		const t = e.externals;
		return {
			...e,
			externals: typeof t == "function" ? t : () => t
		};
	}
	if (e.v === 2) {
		const t = Xm(e?.externals);
		return {
			...e,
			externals: () => t
		};
	}
	throw new Error(`Unrecognized TypeGPU metadata format: ${wn(e)}`);
}
const nh = "0.12.5", wr = globalThis;
wr.__TYPEGPU_VERSION__ !== void 0 && console.warn(`Found duplicate TypeGPU version. First was ${wr.__TYPEGPU_VERSION__}, this one is ${nh}. This may cause unexpected behavior.`);
wr.__TYPEGPU_VERSION__ = nh;
wr.__TYPEGPU_AUTONAME__ = (e, t) => Xs(e) && se(e) && !k(e) ? e.$name(t) : e;
const Us = /* @__PURE__ */ new WeakMap();
function Xs(e) {
	return !!e?.$name;
}
function rh(e) {
	return !!e?.[_t];
}
function ih(e) {
	return e?.[T];
}
function k(e) {
	return rh(e) ? k(e[_t]) : Us.get(e) ?? ih(e)?.label ?? wr.__TYPEGPU_META__?.get(e)?.name;
}
function ie(e, t) {
	if (rh(e)) {
		ie(e[_t], t);
		return;
	}
	Us.set(e, t);
	const n = ih(e);
	n && (n.label = t);
}
const wu = /* @__PURE__ */ new WeakMap();
function Ba(e) {
	const t = wr.__TYPEGPU_META__?.get(e);
	if (t) {
		wr.__TYPEGPU_META__?.delete(e);
		const n = Km(t);
		wu.set(e, n), t.name && Us.get(e) === void 0 && Us.set(e, t.name);
	}
	return wu.get(e);
}
function Rs(e) {
	return typeof e == "function" && !!Ba(e);
}
function Gt(e) {
	return rr(e) || _r(e) ? e.inner : e;
}
function pr(e) {
	return gt(e) ? e.inner : e;
}
const Zm = [
	"unstruct",
	"disarray",
	"loose-decorated",
	...[
		"uint8",
		"uint8x2",
		"uint8x4",
		"sint8",
		"sint8x2",
		"sint8x4",
		"unorm8",
		"unorm8x2",
		"unorm8x4",
		"snorm8",
		"snorm8x2",
		"snorm8x4",
		"uint16",
		"uint16x2",
		"uint16x4",
		"sint16",
		"sint16x2",
		"sint16x4",
		"unorm16",
		"unorm16x2",
		"unorm16x4",
		"snorm16",
		"snorm16x2",
		"snorm16x4",
		"float16",
		"float16x2",
		"float16x4",
		"float32",
		"float32x2",
		"float32x3",
		"float32x4",
		"uint32",
		"uint32x2",
		"uint32x3",
		"uint32x4",
		"sint32",
		"sint32x2",
		"sint32x3",
		"sint32x4",
		"unorm10-10-10-2",
		"unorm8x4-bgra"
	]
];
function Ks(e) {
	return se(e) && Zm.includes(e?.type);
}
function Tr(e) {
	return se(e) && e?.type === "disarray";
}
function Vn(e) {
	return se(e) && e?.type === "unstruct";
}
function _r(e) {
	return se(e) && e?.type === "loose-decorated";
}
function bi(e) {
	return e.attribs?.find(Jl)?.params[0];
}
function Jm(e) {
	return e.attribs?.find(eh)?.params[0];
}
function xr(e) {
	return e.attribs?.find(th)?.params[0];
}
function Qs(e) {
	return Sr(e) || Ks(e);
}
const _e = Symbol("UNKNOWN");
var sh = class {
	matrix;
	constructor(e) {
		this.matrix = e;
	}
};
function ey(e) {
	return e === "runtime" || e === "constant" ? e : "runtime";
}
function hn(e) {
	return !(e.origin === "runtime" || e.origin === "constant");
}
const ty = {
	uniform: {
		space: "uniform",
		access: "read"
	},
	readonly: {
		space: "storage",
		access: "read"
	},
	mutable: {
		space: "storage",
		access: "read-write"
	},
	workgroup: {
		space: "workgroup",
		access: "read-write"
	},
	private: {
		space: "private",
		access: "read-write"
	},
	function: {
		space: "function",
		access: "read-write"
	},
	"local-def": {
		space: "function",
		access: "read-write"
	}
};
var Ri = class {
	value;
	dataType;
	origin;
	possibleSideEffects;
	constructor(e, t, n, r) {
		this.value = e, this.dataType = t, this.origin = n, this.possibleSideEffects = r;
	}
};
function Va(e) {
	return e instanceof Ri;
}
function mi(e) {
	return qo(e.dataType);
}
function I(e, t, n, r = !0) {
	return new Ri(e, Gt(t), n, r);
}
function La(e, t) {
	return new Ri(t.value, e, t.origin, t.possibleSideEffects);
}
function oh(e, t) {
	return new Ri(e, t.dataType, t.origin, t.possibleSideEffects);
}
function ny(e, t) {
	return new Ri(t.value, t.dataType, t.origin, e);
}
function ry(e) {
	return ny(!1, e);
}
function iy(e) {
	return e?.[Ht];
}
function Ho(e) {
	return e?.resourceType === "slot";
}
function Xo(e) {
	return e?.resourceType === "lazy";
}
function xs(e) {
	return e?.[en] !== void 0;
}
function Bi(e) {
	return e?.resourceType === "accessor";
}
function Fi(e) {
	return e?.resourceType === "mutable-accessor";
}
var Vi = class {
	type = "normal";
}, sy = class {
	type = "codegen";
};
function ah(e) {
	return !!e?.[Ae];
}
function Na(e) {
	return e?.[Jn];
}
function ch(e) {
	return !!e?.[ot];
}
function oy(e) {
	return !!e?.[Oa];
}
function We(e) {
	return (typeof e.value != "string" || e.dataType === _e) && Na(e.value) === void 0;
}
function ay(e) {
	return typeof e == "number" || typeof e == "boolean" || ah(e) || Sr(e) || Ho(e) || Xo(e) || xs(e);
}
function On(e) {
	return !!e && typeof e == "object" && "getMappedRange" in e && "mapAsync" in e;
}
function Ii(e) {
	return e.resourceType === "buffer";
}
function uh(e) {
	return !!e.usableAsUniform;
}
function Bs(e) {
	return !!e?.usableAsStorage;
}
let bs = !1;
function cy(e) {
	if (bs) return e();
	try {
		return bs = !0, e();
	} finally {
		bs = !1;
	}
}
function Fs() {
	return bs;
}
let yr;
function uy(e, t) {
	if (yr === e) return t();
	const n = yr;
	yr = e;
	try {
		return t();
	} finally {
		yr = n;
	}
}
function lh() {
	return yr;
}
const hh = new Vi();
function xu() {
	return yr?.mode ?? hh;
}
function Zs() {
	return yr?.mode.type === "codegen";
}
function E(e, ...t) {
	const n = lh();
	function r(s) {
		return Va(s) ? n.resolveSnippet(s).value : s;
	}
	let i = "";
	for (let s = 0; s < e.length; ++s) {
		i += e[s];
		const o = t[s];
		Array.isArray(o) ? i += o.filter((c) => c !== void 0).map(r).join(", ") : o && (i += r(o));
	}
	return i;
}
const Po = "Invariant failed";
function De(e, t) {
	if (e) return;
	throw new Error(Po);
}
var Wr = class Ko extends Error {
	cause;
	trace;
	constructor(t, n) {
		let r = n.map((i) => `- ${Rs(i) ? `fn*:${k(i)}` : i}`);
		r.length > 20 && (r = [
			...r.slice(0, 11),
			"...",
			...r.slice(-10)
		]), super(`Resolution of the following tree failed:
${r.join(`
`)}: ${t && typeof t == "object" && "message" in t ? t.message : t}`), this.cause = t, this.trace = n, Object.setPrototypeOf(this, Ko.prototype);
	}
	appendToTrace(t) {
		const n = [t, ...this.trace];
		return new Ko(this.cause, n);
	}
}, bu = class Qo extends Error {
	cause;
	trace;
	constructor(t, n) {
		let r = n.map((i) => `- ${i}`);
		r.length > 20 && (r = [
			...r.slice(0, 11),
			"...",
			...r.slice(-10)
		]), super(`Execution of the following tree failed:
${r.join(`
`)}: ${t && typeof t == "object" && "message" in t ? t.message : t}`), this.cause = t, this.trace = n, Object.setPrototypeOf(this, Qo.prototype);
	}
	appendToTrace(t) {
		const n = [t, ...this.trace];
		return new Qo(this.cause, n);
	}
}, ly = class fh extends Error {
	slot;
	constructor(t) {
		super(`Missing value for '${t}'`), this.slot = t, Object.setPrototypeOf(this, fh.prototype);
	}
}, hy = class ph extends Error {
	constructor(t) {
		super(`Buffer '${k(t) ?? "<unnamed>"}' is not bindable as a uniform. Use .$usage('uniform') to allow it.`), Object.setPrototypeOf(this, ph.prototype);
	}
}, fy = class dh extends Error {
	constructor(t) {
		super(`Missing bind groups for layouts: '${[...t].map((n) => k(n) ?? "<unnamed>").join(", ")}'. Please provide it using pipeline.with(bindGroup).(...)`), Object.setPrototypeOf(this, dh.prototype);
	}
}, py = class mh extends Error {
	constructor(t) {
		super(`Missing vertex buffers for layouts: '${[...t].map((n) => k(n) ?? "<unnamed>").join(", ")}'. Please provide it using pipeline.with(layout, buffer).(...)`), Object.setPrototypeOf(this, mh.prototype);
	}
}, vu = class yh extends Error {
	constructor(t) {
		super(t), Object.setPrototypeOf(this, yh.prototype);
	}
}, Su = class gh extends Error {
	constructor(t) {
		super(t), Object.setPrototypeOf(this, gh.prototype);
	}
}, G = class wh extends Error {
	constructor(t) {
		super(t), Object.setPrototypeOf(this, wh.prototype);
	}
}, Ke = class xh extends Error {
	constructor(t, n) {
		super(`Unsupported data types: ${t.map((r) => r.type).join(", ")}. Supported types are: ${n.map((r) => r.type).join(", ")}.`), Object.setPrototypeOf(this, xh.prototype);
	}
}, Li = class bh extends Error {
	constructor(t, n) {
		super(`Cannot convert value '${t}' to type ${n.type} because of the Finite Math Assumption (see: https://www.w3.org/TR/WGSL/#finite-math-assumption)`), Object.setPrototypeOf(this, bh.prototype);
	}
};
function vh(e) {
	return Js("function", e, "read-write");
}
function Js(e, t, n, r = !1) {
	return {
		[y]: {},
		type: "ptr",
		addressSpace: e,
		inner: t,
		access: n,
		implicit: r,
		toString: () => `ptr<${e}, ${t}, ${n}>`
	};
}
function Da(e, t) {
	const n = ty[e];
	if (n) return Js(n.space, t, n.access);
}
function Sh(e) {
	return Js(e.addressSpace, e.inner, e.access, !0);
}
function dy(e) {
	return Js(e.addressSpace, e.inner, e.access, !1);
}
const my = (() => {
	const e = ((t) => yy(t));
	return ie(e, "ref"), e.toString = () => "ref", e[y] = !0, e[ot] = { call(t, [n]) {
		if (n.origin === "argument") throw new G(E`d.ref(${n}) is illegal, cannot take a reference of an argument. Copy the value first, and take a reference of the copy.`);
		if (n.origin === "constant-immutable-def" || n.origin === "runtime-immutable-def") throw new G(E`d.ref(${n}) is illegal, cannot take a reference to a constant.
-----
- Try 'd.ref(${t.resolve(n.dataType).value}(${n}));' instead to create a new referencable value.
-----`);
		if (hn(n) && Jt(n.dataType)) throw new G(E`d.ref(${n}) is illegal, cannot take a reference to a scalar value.
-----
- Try 'd.ref(${t.resolve(n.dataType).value}(${n}));' instead to create a new referencable scalar.
-----`);
		if (gt(n.dataType)) return La(dy(n.dataType), n);
		const r = Da(n.origin, n.dataType);
		return I(new Pn(n, r), r ?? _e, "runtime", n.possibleSideEffects);
	} }, e;
})();
function Th(e) {
	return e?.[y]?.type === "ref";
}
function yy(e) {
	const t = {
		[y]: { type: "ref" },
		get $() {
			return e;
		},
		set $(n) {
			if (n && typeof n == "object") for (const r of Object.keys(n)) e[r] = n[r];
			else e = n;
		}
	};
	if (e == null) throw new Error("Cannot create a ref from undefined or null");
	return typeof e == "object" ? new Proxy(t, {
		get(n, r) {
			return r in n ? n[r] : e[r];
		},
		set(n, r, i) {
			return r === y ? !1 : Reflect.set(r === "$" ? t : e, r, i);
		}
	}) : t;
}
var Pn = class {
	[y];
	snippet;
	#e;
	constructor(e, t) {
		this[y] = !0, this.snippet = e, this.#e = t;
	}
	get [Jn]() {
		if (!this.#e) throw new Error(E`Cannot take a reference of ${this.snippet}`);
		return I(this, this.#e, this.snippet.origin, this.snippet.possibleSideEffects);
	}
	[Ae]() {
		if (!this.#e) throw new Error(E`Cannot take a reference of ${this.snippet}`);
		return I(E`(&${this.snippet})`, this.#e, this.snippet.origin, this.snippet.possibleSideEffects);
	}
};
function Ga(e) {
	if (!gt(e.dataType)) return e;
	const t = e.dataType.inner;
	return e.value instanceof Pn ? I(E`${e.value.snippet}`, t, e.origin, e.possibleSideEffects) : I(E`(*${e})`, t, e.origin, e.possibleSideEffects);
}
function Qr(e, t) {
	const n = e;
	return oy(n) ? n[Oa](t) : typeof n != "function" ? t : t === void 0 ? n() : n(t);
}
function _h(e, t, n) {
	if (!ch(t)) return n;
	const r = t;
	return n === void 0 || n.value === void 0 ? r[ot].call(e, []) : r[ot].call(e, [n]);
}
function Mi(e, t) {
	throw new Error(`Failed to handle ${e} at ${t}`);
}
function $h(e, t) {
	De(Be(e.dataType) || Vn(e.dataType), "Expected snippet type to be struct/unstruct.");
	let n = e.dataType.propTypes[t];
	if (n) return n = Gt(n), I(E`${e}.${t}`, n, e.origin, e.possibleSideEffects);
}
const ja = {
	rank: Number.POSITIVE_INFINITY,
	action: "none"
};
function Vs(e, t) {
	const n = Gt(e), r = Gt(t);
	if (n.type === r.type) return n.type === "struct" && n !== r ? {
		rank: 1,
		action: "cast",
		targetType: t
	} : {
		rank: 0,
		action: "none"
	};
	if (n.type === "abstractFloat") {
		if (r.type === "f32") return {
			rank: 1,
			action: "none"
		};
		if (r.type === "f16") return {
			rank: 2,
			action: "none"
		};
	}
	if (n.type === "abstractInt") {
		if (r.type === "i32") return {
			rank: 3,
			action: "none"
		};
		if (r.type === "u32") return {
			rank: 4,
			action: "none"
		};
		if (r.type === "abstractFloat") return {
			rank: 5,
			action: "none"
		};
		if (r.type === "f32") return {
			rank: 6,
			action: "none"
		};
		if (r.type === "f16") return {
			rank: 7,
			action: "none"
		};
	}
	return Me(n) && Me(r) && n.type[3] === r.type[3] ? Vs(n.primitive, r.primitive) : yn(n) && yn(r) && n.type[3] === r.type[3] ? {
		rank: 0,
		action: "none"
	} : ja;
}
function gy(e, t) {
	const n = Gt(e), r = Gt(t);
	if (gt(n) && n.implicit && Vs(n.inner, r).rank < Number.POSITIVE_INFINITY) return {
		rank: 0,
		action: "deref"
	};
	if (gt(r) && Vs(n, r.inner).rank < Number.POSITIVE_INFINITY) return {
		rank: 1,
		action: "ref"
	};
	const i = {
		f32: 0,
		f16: 1,
		i32: 2,
		u32: 3,
		bool: 4
	};
	if (n.type in i && r.type in i) {
		const s = n.type, o = r.type;
		if (s !== o) {
			const c = i[s];
			return {
				rank: i[o] < c ? 10 : 20,
				action: "cast",
				targetType: r
			};
		}
	}
	if ((n.type === "u32" || n.type === "i32") && r.type === "abstractFloat") return {
		rank: 1,
		action: "cast",
		targetType: r.concretized
	};
	if (n.type === "abstractFloat") {
		if (r.type === "i32") return {
			rank: 2,
			action: "cast",
			targetType: r
		};
		if (r.type === "u32") return {
			rank: 3,
			action: "cast",
			targetType: r
		};
	}
	return ja;
}
function wy(e, t, n) {
	const r = Vs(e, t);
	return r.rank < Number.POSITIVE_INFINITY ? r : n ? gy(e, t) : ja;
}
function Zo(e, t, n) {
	let r;
	for (const s of t) {
		let o = s;
		const c = [];
		let u = 0;
		for (const a of e) {
			const l = wy(a, s, n);
			if (u += l.rank, l.rank === Number.POSITIVE_INFINITY) break;
			c.push(l), l.action === "cast" && (o = l.targetType);
		}
		u < (r?.sum ?? Number.POSITIVE_INFINITY) && (r = {
			type: o,
			details: c,
			sum: u
		});
	}
	if (!r) return;
	const i = r.details.map((s, o) => ({
		sourceIndex: o,
		action: s.action,
		...s.action === "cast" && { targetType: s.targetType }
	}));
	return {
		targetType: r.type,
		actions: i,
		hasImplicitConversions: i.some((s) => s.action === "cast")
	};
}
function Wa(e, t) {
	if (e.length === 0) return;
	const n = [...new Set((t || e).map(Gt))], r = Zo(e, n, !1);
	if (r) return r;
	const i = Zo(e, n, !0);
	if (i) return i;
}
function xy(e, t, n, r) {
	if (n.action === "none") return r === t.dataType ? t : La(r, t);
	switch (n.action) {
		case "ref": return I(new Pn(t, r), r, t.origin, t.possibleSideEffects);
		case "deref": return Ga(t);
		case "cast":
			if (Be(t.dataType) && Be(r)) {
				const i = k(t.dataType) ?? "<unnamed>", s = k(r) ?? "<unnamed>";
				if (t.possibleSideEffects) throw new Error(`Cannot resolve struct cast from '${i}' to '${s}'. Store the value to a variable first, then cast it.`);
				const o = Object.entries(r.propTypes).map(([u, a]) => {
					const l = $h(t, u);
					if (!l) throw new Error(`Cannot auto-convert struct '${i}' to '${s}' because the property '${u}' is missing.`);
					const h = Kn(e, [l], [a]);
					if (!h || !h[0]) throw new Error(`Cannot auto-convert struct '${i}' to '${s}' because type '${k(l.dataType) ?? "<unnamed>"}' is not convertible to '${k(Gt(a)) ?? "<unnamed>"}'.`);
					return h[0];
				});
				return I(`${e.resolve(r).value}(${o.map((u) => u.value).join(", ")})`, r, "runtime", !1);
			}
			return _h(e, r, t);
		default: Mi(n.action, "applyActionToSnippet");
	}
}
function wt(e, t) {
	if (e.some((r) => r === _e)) return;
	const n = Wa(e, t);
	if (n) return e.map((r) => Me(r) || yn(r) ? r : n.targetType);
}
function eo(e, t) {
	if (e.some((r) => r === _e)) return;
	const n = Zo(e, [...new Set((t || e).map(Gt))], !1);
	if (n) return e.map((r) => Me(r) || yn(r) ? r : n.targetType);
}
function Kn(e, t, n, r = !0) {
	const i = t.map((o) => o.dataType);
	if (i.some((o) => o === _e)) return;
	De(!(Array.isArray(n) && n.length === 0), "Internal error, expected 'restrictTo' to not be an empty array.");
	const s = Wa(i, n);
	if (s) return r && s.hasImplicitConversions && Pe.warn("implicit-conversion", `Implicit conversions from [
${t.map((o) => `  ${e.resolveSnippet(o).value}: ${wn(o.dataType)}`).join(`,
`)}
] to ${s.targetType.type} are supported, but not recommended.
Consider using explicit conversions instead.`), t.map((o, c) => {
		const u = s.actions[c];
		return De(u, "Action should not be undefined"), xy(e, o, u, s.targetType);
	});
}
function zt(e, t, n, r = !0) {
	const i = Array.isArray(n) ? n : [n], { value: s, dataType: o, origin: c, possibleSideEffects: u } = t;
	if (i.length === 1) {
		const l = i[0];
		if (l === o) return I(s, l, c, u);
		if (o === _e) return e.resolveSnippet(I(s, l, c, u));
	}
	const a = Kn(e, [t], i, r);
	if (a) return a[0];
	throw new G(`Cannot convert value of type '${String(o)}' to any of the target types: [${i.map((l) => l.type).join(", ")}]`);
}
function Tu(e, t, n) {
	return Object.entries(t.propTypes).map(([r, i]) => {
		const s = n[r];
		if (!s) throw new Error(`Missing property ${r}`);
		return Kn(e, [s], [i])?.[0] ?? s;
	});
}
function $r(e) {
	const t = ((...n) => e.normalImpl(...n));
	return ie(t, e.name), t.toString = () => e.name, t[ot] = {
		get strictSignature() {},
		call(n, r) {
			const i = e.argTypes(...r.map((c) => gt(c.dataType) && c.dataType.implicit ? c.dataType.inner : c.dataType)), s = r.map((c, u) => {
				const a = i[u];
				if (!a) throw new Error("Function called with invalid arguments");
				return zt(n, c, a, !1);
			});
			let o;
			if (s.every((c) => We(c))) {
				n.pushMode(new Vi());
				try {
					o = I(e.normalImpl(...s.map((c) => c.value)), e.schema(), "constant");
				} finally {
					n.popMode("normal");
				}
			} else o = e.codegenImpl(n, s);
			return r.some((c) => c.possibleSideEffects) ? o : ry(o);
		}
	}, t;
}
const by = $r({
	name: "bool",
	schema: () => he,
	argTypes: (e) => e ? [e] : [],
	normalImpl(e = !1) {
		if (typeof e == "boolean") return e;
		if (typeof e == "number") {
			if (!Number.isFinite(e)) throw new Li(e, he);
			return !!e;
		}
		throw new Error(`Invalid argument type for 'd.bool'. Got '${typeof e}', expected number or boolean`);
	},
	codegenImpl: (e, [t]) => {
		if (t === void 0) return e.gen.typeInstantiation(he, []);
		if (Xn(t.dataType) || mi(t)) return e.gen.typeInstantiation(he, [t]);
		throw t.dataType === _e ? new G("Unknown argument type for 'd.bool'.") : new Ke([t.dataType], [
			he,
			R,
			de,
			q,
			qe
		]);
	}
}), he = Object.assign(by, {
	[y]: {},
	type: "bool"
}), vy = $r({
	name: "u32",
	schema: () => R,
	argTypes: (e) => e ? [e] : [],
	normalImpl(e) {
		if (e === void 0) return 0;
		if (typeof e == "boolean") return e ? 1 : 0;
		if (!Number.isFinite(e)) throw new Li(e, R);
		if (!Number.isInteger(e)) {
			const t = Math.trunc(e);
			return t < 0 ? 0 : t > 0xffffffff ? 0xffffffff : t;
		}
		return (e & 0xffffffff) >>> 0;
	},
	codegenImpl: (e, [t]) => e.gen.typeInstantiation(R, t ? [t] : [])
}), R = Object.assign(vy, {
	[y]: {},
	type: "u32"
}), Sy = $r({
	name: "i32",
	schema: () => de,
	argTypes: (e) => e ? [e] : [],
	normalImpl(e) {
		if (e === void 0) return 0;
		if (typeof e == "boolean") return e ? 1 : 0;
		if (!Number.isFinite(e)) throw new Li(e, de);
		return e | 0;
	},
	codegenImpl: (e, [t]) => e.gen.typeInstantiation(de, t ? [t] : [])
}), de = Object.assign(Sy, {
	[y]: {},
	type: "i32"
}), Ty = $r({
	name: "f32",
	schema: () => q,
	argTypes: (e) => e ? [e] : [],
	normalImpl(e) {
		if (e === void 0) return 0;
		if (typeof e == "boolean") return e ? 1 : 0;
		if (!Number.isFinite(e)) throw new Li(e, q);
		return Math.fround(e);
	},
	codegenImpl: (e, [t]) => e.gen.typeInstantiation(q, t ? [t] : [])
}), q = Object.assign(Ty, {
	[y]: {},
	type: "f32"
}), Eh = /* @__PURE__ */ new ArrayBuffer(4), _y = new Float32Array(Eh), $y = new Uint32Array(Eh);
function Ls(e) {
	_y[0] = e;
	const t = $y[0], n = t >>> 31 & 1;
	let r = t >>> 23 & 255;
	const i = t & 8388607;
	if (r === 255) return n << 15 | 31744 | (i ? 512 : 0);
	if (r = r - 127 + 15, r <= 0) {
		if (r < -10) return n << 15;
		const u = i | 8388608, a = 14 - r, l = u >>> a - 1 & 1, h = u & (1 << a - 1) - 1 ? 1 : 0;
		let f = u >>> a;
		return l & (h | f & 1) && (f += 1), n << 15 | f;
	}
	if (r >= 31) return n << 15 | 31744;
	const s = i >>> 12 & 1, o = i & 4095 ? 1 : 0;
	let c = i >>> 13;
	return s & (o | c & 1) && (c += 1), c === 1024 && (c = 0, ++r, r >= 31) ? n << 15 | 31744 : n << 15 | r << 10 | c;
}
function qa(e) {
	const t = e & 32768 ? -1 : 1, n = e >> 10 & 31, r = e & 1023;
	return n === 0 ? r ? t * r * 2 ** -24 : t * 0 : n === 31 ? r ? NaN : t === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : t * (1 + r / 1024) * 2 ** (n - 15);
}
function Ey(e) {
	return qa(Ls(e));
}
const Iy = $r({
	name: "f16",
	schema: () => qe,
	argTypes: (e) => e ? [e] : [],
	normalImpl(e) {
		if (e === void 0) return 0;
		if (typeof e == "boolean") return e ? 1 : 0;
		if (!Number.isFinite(e)) throw new Li(e, qe);
		return Ey(e);
	},
	codegenImpl: (e, [t]) => e.gen.typeInstantiation(qe, t ? [t] : [])
}), qe = Object.assign(Iy, {
	[y]: {},
	type: "f16"
}), Ni = {
	[y]: {},
	type: "abstractInt",
	toString() {
		return "abstractInt";
	},
	concretized: de
}, br = {
	[y]: {},
	type: "abstractFloat",
	toString() {
		return "abstractFloat";
	},
	concretized: q
};
function bn(e) {
	return e >= 2 ** 63 || e < -(2 ** 63) ? I(e, br, "constant", !1) : Number.isInteger(e) ? (Number.isSafeInteger(e) || Pe.warn("precision-loss", `The integer ${e} exceeds the safe integer range and may have lost precision.`), I(e, Ni, "constant", !1)) : I(e, br, "constant", !1);
}
function Vt(e) {
	return e.type === "abstractFloat" ? q : e.type === "abstractInt" ? de : e;
}
function My(e) {
	return La(Vt(e.dataType), e);
}
function At(e) {
	if (Va(e)) return e;
	if (Th(e)) throw new Error("Cannot use refs (d.ref(...)) from the outer scope.");
	return Na(e) || (Ct(e) || tn(e) ? I(e, Hs(e), "constant", !1) : typeof e == "number" ? bn(e) : typeof e == "boolean" ? I(e, he, "constant", !1) : I(e, _e, "constant", !1));
}
var vi = class {
	[y] = !0;
	type;
	elements;
	constructor(e, t) {
		this.type = e, this.elements = t;
	}
	toString() {
		return "ArrayExpression";
	}
	[Ae](e) {
		for (const t of this.elements) if (hn(t) && !Jt(t.dataType)) {
			const n = e.resolveSnippet(t).value, r = e.resolve(Vt(t.dataType)).value;
			throw new G(`'${n}' reference cannot be used in an array constructor.
-----
Try '${r}(${n})' or 'arrayOf(${r}, count)([...])' to copy the value instead.
-----`);
		}
		return e.gen.typeInstantiation(this.type, this.elements);
	}
};
const zn = [
	"x",
	"y",
	"z",
	"w"
], kn = [
	"r",
	"g",
	"b",
	"a"
];
var fn = class fr extends Array {
	static {
		for (let t = 0; t < 4; t++) for (let n = 0; n < 4; n++) for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) {
			const s = `${zn[t]}${zn[n]}${zn[r]}${zn[i]}`, o = `${kn[t]}${kn[n]}${kn[r]}${kn[i]}`;
			Object.defineProperty(fr.prototype, s, { get() {
				return new this._Vec4(this[t], this[n], this[r], this[i]);
			} }), Object.defineProperty(fr.prototype, o, { get() {
				return new this._Vec4(this[t], this[n], this[r], this[i]);
			} });
		}
		for (let t = 0; t < 4; t++) for (let n = 0; n < 4; n++) for (let r = 0; r < 4; r++) {
			const i = `${zn[t]}${zn[n]}${zn[r]}`, s = `${kn[t]}${kn[n]}${kn[r]}`;
			Object.defineProperty(fr.prototype, i, { get() {
				return new this._Vec3(this[t], this[n], this[r]);
			} }), Object.defineProperty(fr.prototype, s, { get() {
				return new this._Vec3(this[t], this[n], this[r]);
			} });
		}
		for (let t = 0; t < 4; t++) for (let n = 0; n < 4; n++) {
			const r = `${zn[t]}${zn[n]}`, i = `${kn[t]}${kn[n]}`;
			Object.defineProperty(fr.prototype, r, { get() {
				return new this._Vec2(this[t], this[n]);
			} }), Object.defineProperty(fr.prototype, i, { get() {
				return new this._Vec2(this[t], this[n]);
			} });
		}
	}
	castElement() {
		return this[y].elementSchema;
	}
	[Ae](t) {
		const n = Hs(this);
		return this.every((r) => !r) ? t.gen.typeInstantiation(n, []) : this.every((r) => this[0] === r) ? t.gen.typeInstantiation(n, [bn(this[0])]) : t.gen.typeInstantiation(n, this.map((r) => bn(r)));
	}
	toString() {
		return `${this.kind}(${this.join(", ")})`;
	}
}, Di = class extends fn {
	e0;
	e1;
	constructor(e, t) {
		super(2), this.e0 = this.castElement()(e), this.e1 = this.castElement()(t ?? e);
	}
	get 0() {
		return this.e0;
	}
	get 1() {
		return this.e1;
	}
	set 0(e) {
		this.e0 = this.castElement()(e);
	}
	set 1(e) {
		this.e1 = this.castElement()(e);
	}
	get x() {
		return this[0];
	}
	get y() {
		return this[1];
	}
	set x(e) {
		this[0] = this.castElement()(e);
	}
	set y(e) {
		this[1] = this.castElement()(e);
	}
	get r() {
		return this[0];
	}
	get g() {
		return this[1];
	}
	set r(e) {
		this[0] = this.castElement()(e);
	}
	set g(e) {
		this[1] = this.castElement()(e);
	}
}, Gi = class extends fn {
	e0;
	e1;
	e2;
	constructor(e, t, n) {
		super(3), this.e0 = this.castElement()(e), this.e1 = this.castElement()(t ?? e), this.e2 = this.castElement()(n ?? e);
	}
	get 0() {
		return this.e0;
	}
	get 1() {
		return this.e1;
	}
	get 2() {
		return this.e2;
	}
	set 0(e) {
		this.e0 = this.castElement()(e);
	}
	set 1(e) {
		this.e1 = this.castElement()(e);
	}
	set 2(e) {
		this.e2 = this.castElement()(e);
	}
	get x() {
		return this[0];
	}
	get y() {
		return this[1];
	}
	get z() {
		return this[2];
	}
	set x(e) {
		this[0] = this.castElement()(e);
	}
	set y(e) {
		this[1] = this.castElement()(e);
	}
	set z(e) {
		this[2] = this.castElement()(e);
	}
	get r() {
		return this[0];
	}
	get g() {
		return this[1];
	}
	get b() {
		return this[2];
	}
	set r(e) {
		this[0] = this.castElement()(e);
	}
	set g(e) {
		this[1] = this.castElement()(e);
	}
	set b(e) {
		this[2] = this.castElement()(e);
	}
}, ji = class extends fn {
	e0;
	e1;
	e2;
	e3;
	constructor(e, t, n, r) {
		super(4), this.e0 = this.castElement()(e), this.e1 = this.castElement()(t ?? e), this.e2 = this.castElement()(n ?? e), this.e3 = this.castElement()(r ?? e);
	}
	get 0() {
		return this.e0;
	}
	get 1() {
		return this.e1;
	}
	get 2() {
		return this.e2;
	}
	get 3() {
		return this.e3;
	}
	set 0(e) {
		this.e0 = this.castElement()(e);
	}
	set 1(e) {
		this.e1 = this.castElement()(e);
	}
	set 2(e) {
		this.e2 = this.castElement()(e);
	}
	set 3(e) {
		this.e3 = this.castElement()(e);
	}
	get x() {
		return this[0];
	}
	get y() {
		return this[1];
	}
	get z() {
		return this[2];
	}
	get w() {
		return this[3];
	}
	set x(e) {
		this[0] = e;
	}
	set y(e) {
		this[1] = e;
	}
	set z(e) {
		this[2] = e;
	}
	set w(e) {
		this[3] = e;
	}
	get r() {
		return this[0];
	}
	get g() {
		return this[1];
	}
	get b() {
		return this[2];
	}
	get a() {
		return this[3];
	}
	set r(e) {
		this[0] = e;
	}
	set g(e) {
		this[1] = e;
	}
	set b(e) {
		this[2] = e;
	}
	set a(e) {
		this[3] = e;
	}
}, Ya = class Ih extends Di {
	get [y]() {
		return { elementSchema: q };
	}
	get kind() {
		return "vec2f";
	}
	get _Vec2() {
		return Ih;
	}
	get _Vec3() {
		return Za;
	}
	get _Vec4() {
		return rc;
	}
}, Ha = class Mh extends Di {
	get [y]() {
		return { elementSchema: qe };
	}
	get kind() {
		return "vec2h";
	}
	get _Vec2() {
		return Mh;
	}
	get _Vec3() {
		return Ja;
	}
	get _Vec4() {
		return ic;
	}
}, Xa = class zh extends Di {
	get [y]() {
		return { elementSchema: de };
	}
	get kind() {
		return "vec2i";
	}
	get _Vec2() {
		return zh;
	}
	get _Vec3() {
		return ec;
	}
	get _Vec4() {
		return sc;
	}
}, Ka = class kh extends Di {
	get [y]() {
		return { elementSchema: R };
	}
	get kind() {
		return "vec2u";
	}
	get _Vec2() {
		return kh;
	}
	get _Vec3() {
		return tc;
	}
	get _Vec4() {
		return oc;
	}
}, Qa = class Ah extends Di {
	get [y]() {
		return { elementSchema: he };
	}
	get kind() {
		return "vec2<bool>";
	}
	get _Vec2() {
		return Ah;
	}
	get _Vec3() {
		return nc;
	}
	get _Vec4() {
		return ac;
	}
}, Za = class Ph extends Gi {
	get [y]() {
		return { elementSchema: q };
	}
	get kind() {
		return "vec3f";
	}
	get _Vec2() {
		return Ya;
	}
	get _Vec3() {
		return Ph;
	}
	get _Vec4() {
		return rc;
	}
}, Ja = class Ch extends Gi {
	get [y]() {
		return { elementSchema: qe };
	}
	get kind() {
		return "vec3h";
	}
	get _Vec2() {
		return Ha;
	}
	get _Vec3() {
		return Ch;
	}
	get _Vec4() {
		return ic;
	}
}, ec = class Oh extends Gi {
	get [y]() {
		return { elementSchema: de };
	}
	get kind() {
		return "vec3i";
	}
	get _Vec2() {
		return Xa;
	}
	get _Vec3() {
		return Oh;
	}
	get _Vec4() {
		return sc;
	}
}, tc = class Uh extends Gi {
	get [y]() {
		return { elementSchema: R };
	}
	get kind() {
		return "vec3u";
	}
	get _Vec2() {
		return Ka;
	}
	get _Vec3() {
		return Uh;
	}
	get _Vec4() {
		return oc;
	}
}, nc = class Rh extends Gi {
	get [y]() {
		return { elementSchema: he };
	}
	get kind() {
		return "vec3<bool>";
	}
	get _Vec2() {
		return Qa;
	}
	get _Vec3() {
		return Rh;
	}
	get _Vec4() {
		return ac;
	}
}, rc = class Bh extends ji {
	get [y]() {
		return { elementSchema: q };
	}
	get kind() {
		return "vec4f";
	}
	get _Vec2() {
		return Ya;
	}
	get _Vec3() {
		return Za;
	}
	get _Vec4() {
		return Bh;
	}
}, ic = class Fh extends ji {
	get [y]() {
		return { elementSchema: qe };
	}
	get kind() {
		return "vec4h";
	}
	get _Vec2() {
		return Ha;
	}
	get _Vec3() {
		return Ja;
	}
	get _Vec4() {
		return Fh;
	}
}, sc = class Vh extends ji {
	get [y]() {
		return { elementSchema: de };
	}
	get kind() {
		return "vec4i";
	}
	get _Vec2() {
		return Xa;
	}
	get _Vec3() {
		return ec;
	}
	get _Vec4() {
		return Vh;
	}
}, oc = class Lh extends ji {
	get [y]() {
		return { elementSchema: R };
	}
	get kind() {
		return "vec4u";
	}
	get _Vec2() {
		return Ka;
	}
	get _Vec3() {
		return tc;
	}
	get _Vec4() {
		return Lh;
	}
}, ac = class Nh extends ji {
	get [y]() {
		return { elementSchema: he };
	}
	get kind() {
		return "vec4<bool>";
	}
	get _Vec2() {
		return Qa;
	}
	get _Vec3() {
		return nc;
	}
	get _Vec4() {
		return Nh;
	}
};
const ue = It(Ya, q), it = It(Ha, qe), Ce = It(Xa, de), Ie = It(Ka, R), Lt = It(Qa, he), ke = It(Za, q), $t = It(Ja, qe), Ge = It(ec, de), we = It(tc, R), Nt = It(nc, he), J = It(rc, q), st = It(ic, qe), Ue = It(sc, de), ze = It(oc, R), Dt = It(ac, he), zy = {
	vec2f: ue,
	vec2h: it,
	vec2i: Ce,
	vec2u: Ie,
	"vec2<bool>": Lt,
	vec3f: ke,
	vec3h: $t,
	vec3i: Ge,
	vec3u: we,
	"vec3<bool>": Nt,
	vec4f: J,
	vec4h: st,
	vec4i: Ue,
	vec4u: ze,
	"vec4<bool>": Dt
};
function It(e, t) {
	const { kind: n, length: r } = new e(), i = r, o = $r({
		name: n,
		schema: () => c,
		argTypes: (...u) => u.map((a) => Me(a) ? a : t),
		normalImpl: (...u) => {
			const a = Array.from({ length: u.length });
			let l = 0;
			for (const h of u) if (typeof h == "number" || typeof h == "boolean") a[l++] = h;
			else for (let f = 0; f < h.length; ++f) a[l++] = h[f];
			if (a.length <= 1 || a.length === i) return new e(...a);
			throw new Error(`'${n}' constructor called with invalid number of arguments.`);
		},
		codegenImpl: (u, a) => u.gen.typeInstantiation(c, a)
	}), c = Object.assign(o, {
		[y]: {},
		type: n,
		primitive: t,
		componentCount: i,
		[si]: void 0
	});
	return e.prototype.schema = c, c;
}
var pe = class {
	[y] = {};
	type;
	[ot];
	constructor(e) {
		this.type = e, this[ot] = { call: (t, [n]) => _h(t, Rn[this.type], n) };
	}
	[Oa](e) {
		return Qr(Rn[this.type], e);
	}
};
const Rn = {
	uint8: R,
	uint8x2: Ie,
	uint8x4: ze,
	sint8: de,
	sint8x2: Ce,
	sint8x4: Ue,
	unorm8: q,
	unorm8x2: ue,
	unorm8x4: J,
	snorm8: q,
	snorm8x2: ue,
	snorm8x4: J,
	uint16: R,
	uint16x2: Ie,
	uint16x4: ze,
	sint16: de,
	sint16x2: Ce,
	sint16x4: Ue,
	unorm16: q,
	unorm16x2: ue,
	unorm16x4: J,
	snorm16: q,
	snorm16x2: ue,
	snorm16x4: J,
	float16: q,
	float16x2: ue,
	float16x4: J,
	float32: q,
	float32x2: ue,
	float32x3: ke,
	float32x4: J,
	uint32: R,
	uint32x2: Ie,
	uint32x3: we,
	uint32x4: ze,
	sint32: de,
	sint32x2: Ce,
	sint32x3: Ge,
	sint32x4: Ue,
	"unorm10-10-10-2": J,
	"unorm8x4-bgra": J
}, Dh = new Set(Object.keys(Rn));
new pe("uint8");
new pe("uint8x2");
new pe("uint8x4");
new pe("sint8");
new pe("sint8x2");
new pe("sint8x4");
new pe("unorm8");
new pe("unorm8x2");
new pe("unorm8x4");
new pe("snorm8");
new pe("snorm8x2");
new pe("snorm8x4");
new pe("uint16");
new pe("uint16x2");
new pe("uint16x4");
new pe("sint16");
new pe("sint16x2");
new pe("sint16x4");
new pe("unorm16");
new pe("unorm16x2");
new pe("unorm16x4");
new pe("snorm16");
new pe("snorm16x2");
new pe("snorm16x4");
new pe("float16");
new pe("float16x2");
new pe("float16x4");
new pe("float32");
new pe("float32x2");
new pe("float32x3");
new pe("float32x4");
new pe("uint32");
new pe("uint32x2");
new pe("uint32x3");
new pe("uint32x4");
new pe("sint32");
new pe("sint32x2");
new pe("sint32x3");
new pe("sint32x4");
new pe("unorm10-10-10-2");
new pe("unorm8x4-bgra");
function ky(e) {
	return se(e) && Dh.has(e?.type);
}
const Ay = {
	f32: 4,
	f16: 2,
	i32: 4,
	u32: 4,
	bool: 4,
	u16: 2,
	vec2f: 8,
	vec2h: 4,
	vec2i: 8,
	vec2u: 8,
	"vec2<bool>": 8,
	vec3f: 16,
	vec3h: 8,
	vec3i: 16,
	vec3u: 16,
	"vec3<bool>": 16,
	vec4f: 16,
	vec4h: 8,
	vec4i: 16,
	vec4u: 16,
	"vec4<bool>": 16,
	mat2x2f: 8,
	mat3x3f: 16,
	mat4x4f: 16,
	atomic: 4
};
function Py(e) {
	const t = e?.type, n = Ay[t];
	if (n !== void 0) return n;
	if (Be(e)) return Object.values(e.propTypes).map(Ne).reduce((r, i) => r > i ? r : i);
	if (Ze(e)) return Ne(e.elementType);
	if (Vn(e)) {
		const r = Object.values(e.propTypes)[0];
		return r ? bi(r) ?? 1 : 1;
	}
	if (Tr(e)) return bi(e.elementType) ?? 1;
	if (rr(e) || _r(e)) return bi(e) ?? Ne(e.inner);
	if (Dh.has(t)) return 1;
	throw new Error(`Cannot determine alignment of data: ${wn(e)}`);
}
function Cy(e) {
	if (Vn(e)) {
		const t = Object.values(e.propTypes)[0];
		return t ? xn(t) : 1;
	}
	return Tr(e) ? xn(e.elementType) : _r(e) ? bi(e) ?? xn(e.inner) : bi(e) ?? 1;
}
const _u = /* @__PURE__ */ new WeakMap(), $u = /* @__PURE__ */ new WeakMap();
function Ne(e) {
	let t = _u.get(e);
	return t === void 0 && (t = Py(e), _u.set(e, t)), t;
}
function xn(e) {
	let t = $u.get(e);
	return t === void 0 && (t = Cy(e), $u.set(e, t)), t;
}
const Et = (e, t) => {
	const n = t - 1, r = ~n;
	return (e & n) === 0 ? e : (e & r) + t;
}, Oy = {
	bool: 4,
	f32: 4,
	f16: 2,
	i32: 4,
	u32: 4,
	u16: 2,
	vec2f: 8,
	vec2h: 4,
	vec2i: 8,
	vec2u: 8,
	"vec2<bool>": 8,
	vec3f: 12,
	vec3h: 6,
	vec3i: 12,
	vec3u: 12,
	"vec3<bool>": 12,
	vec4f: 16,
	vec4h: 8,
	vec4i: 16,
	vec4u: 16,
	"vec4<bool>": 16,
	mat2x2f: 16,
	mat3x3f: 48,
	mat4x4f: 64,
	uint8: 1,
	uint8x2: 2,
	uint8x4: 4,
	sint8: 1,
	sint8x2: 2,
	sint8x4: 4,
	unorm8: 1,
	unorm8x2: 2,
	unorm8x4: 4,
	snorm8: 1,
	snorm8x2: 2,
	snorm8x4: 4,
	uint16: 2,
	uint16x2: 4,
	uint16x4: 8,
	sint16: 2,
	sint16x2: 4,
	sint16x4: 8,
	unorm16: 2,
	unorm16x2: 4,
	unorm16x4: 8,
	snorm16: 2,
	snorm16x2: 4,
	snorm16x4: 8,
	float16: 2,
	float16x2: 4,
	float16x4: 8,
	float32: 4,
	float32x2: 8,
	float32x3: 12,
	float32x4: 16,
	uint32: 4,
	uint32x2: 8,
	uint32x3: 12,
	uint32x4: 16,
	sint32: 4,
	sint32x2: 8,
	sint32x3: 12,
	sint32x4: 16,
	"unorm10-10-10-2": 4,
	"unorm8x4-bgra": 4,
	atomic: 4
};
function Uy(e) {
	let t = 0, n = 0, r = !0, i = !1;
	for (const o of Object.values(e.propTypes)) {
		if (Number.isNaN(t)) throw new Error("Only the last property of a struct can be unbounded");
		const c = t;
		t = Et(t, Ne(o));
		const u = c !== t, a = vr(o);
		if (t += a.size, Number.isNaN(t) && o.type !== "array") throw new Error("Cannot nest unbounded struct within another struct");
		i || (!u && a.isContiguous ? n += a.size : (i = !0, r = !1, u || (n += a.longestContiguousPrefix)));
	}
	const s = Et(t, Ne(e));
	return {
		isContiguous: t === s && r,
		size: s,
		longestContiguousPrefix: n
	};
}
function Ry(e) {
	let t = 0, n = 0, r = !0, i = !1;
	for (const s of Object.values(e.propTypes)) {
		const o = xn(s), c = t;
		t = Et(t, o);
		const u = c !== t;
		u && (r = !1);
		const a = vr(s);
		t += a.size, !i && (!u && a.isContiguous ? n += a.size : (i = !0, r = !1, u || (n += a.longestContiguousPrefix)));
	}
	return {
		isContiguous: r,
		size: t,
		longestContiguousPrefix: n
	};
}
function By(e) {
	const t = e.elementType, n = vr(t), r = n.size, i = Et(r, Ne(t)), s = !(i > r) && n.isContiguous, o = e.elementCount === 0 ? NaN : e.elementCount * i;
	let c;
	return s ? c = o : c = n.longestContiguousPrefix, {
		size: o,
		isContiguous: s,
		longestContiguousPrefix: c
	};
}
function Fy(e) {
	const t = e.elementType, n = vr(t), r = n.size, i = Et(r, xn(t)), s = !(i > r) && n.isContiguous, o = e.elementCount * i;
	let c;
	return s ? c = o : c = n.longestContiguousPrefix, {
		size: o,
		isContiguous: s,
		longestContiguousPrefix: c
	};
}
function vr(e) {
	const t = Oy[e.type];
	if (t !== void 0) return {
		isContiguous: e.type !== "mat3x3f",
		size: t,
		longestContiguousPrefix: e.type === "mat3x3f" ? 12 : t
	};
	if (Be(e)) return Uy(e);
	if (Vn(e)) return Ry(e);
	if (Ze(e)) return By(e);
	if (Tr(e)) return Fy(e);
	if (rr(e) || _r(e)) {
		const n = Jm(e), r = vr(Gt(e));
		return n ? {
			isContiguous: n === r.size && r.isContiguous,
			size: n,
			longestContiguousPrefix: r.longestContiguousPrefix
		} : vr(e.inner);
	}
	throw new Error(`Cannot determine memory layout of data: ${e}`);
}
const Eu = /* @__PURE__ */ new WeakMap();
function cc(e, t) {
	let n = Eu.get(e);
	return n === void 0 && (n = vr(e), Eu.set(e, n)), n[t];
}
function le(e) {
	return cc(e, "size");
}
function Co(e) {
	return le(e);
}
function Gh(e, t) {
	return rr(e) ? new Iu(e.inner, [t, ...e.attribs]) : _r(e) ? new Mu(e.inner, [t, ...e.attribs]) : Ks(e) ? new Mu(e, [t]) : new Iu(e, [t]);
}
function Jo(e, t) {
	return Gh(t, {
		[y]: !0,
		type: "@location",
		params: [e]
	});
}
function vn(e) {
	return (rr(e) || _r(e)) && e.attribs.find(jm) !== void 0;
}
function zi(e) {
	return !rr(e) && !_r(e) ? "" : e.attribs.map((t) => t.params.length === 0 ? `${t.type} ` : `${t.type}(${t.params.join(", ")}) `).join("");
}
var jh = class {
	[y] = {};
	inner;
	attribs;
	constructor(e, t) {
		this.inner = e, this.attribs = t;
		const n = t.find(Jl)?.params[0], r = t.find(eh)?.params[0];
		if (n !== void 0) {
			if (n <= 0) throw new Error(`Custom data alignment must be a positive number, got: ${n}.`);
			if (Math.log2(n) % 1 !== 0) throw new Error(`Alignment has to be a power of 2, got: ${n}.`);
			if (Sr(this.inner) && n % Ne(this.inner) !== 0) throw new Error(`Custom alignment has to be a multiple of the standard data alignment. Got: ${n}, expected multiple of: ${Ne(this.inner)}.`);
		}
		if (r !== void 0) {
			if (r < le(this.inner)) throw new Error(`Custom data size cannot be smaller then the standard data size. Got: ${r}, expected at least: ${le(this.inner)}.`);
			if (r <= 0) throw new Error(`Custom data size must be a positive number. Got: ${r}.`);
		}
	}
}, Iu = class extends jh {
	[y] = {};
	type = "decorated";
}, Mu = class extends jh {
	[y] = {};
	type = "loose-decorated";
};
const uc = /* @__PURE__ */ new Set([
	"alias",
	"break",
	"case",
	"const",
	"const_assert",
	"continue",
	"continuing",
	"default",
	"diagnostic",
	"discard",
	"else",
	"enable",
	"false",
	"fn",
	"for",
	"if",
	"let",
	"loop",
	"override",
	"requires",
	"return",
	"struct",
	"switch",
	"true",
	"var",
	"while",
	"NULL",
	"Self",
	"abstract",
	"active",
	"alignas",
	"alignof",
	"as",
	"asm",
	"asm_fragment",
	"async",
	"attribute",
	"auto",
	"await",
	"become",
	"cast",
	"catch",
	"class",
	"co_await",
	"co_return",
	"co_yield",
	"coherent",
	"column_major",
	"common",
	"compile",
	"compile_fragment",
	"concept",
	"const_cast",
	"consteval",
	"constexpr",
	"constinit",
	"crate",
	"debugger",
	"decltype",
	"delete",
	"demote",
	"demote_to_helper",
	"do",
	"dynamic_cast",
	"enum",
	"explicit",
	"export",
	"extends",
	"extern",
	"external",
	"fallthrough",
	"filter",
	"final",
	"finally",
	"friend",
	"from",
	"fxgroup",
	"get",
	"goto",
	"groupshared",
	"highp",
	"impl",
	"implements",
	"import",
	"inline",
	"instanceof",
	"interface",
	"layout",
	"lowp",
	"macro",
	"macro_rules",
	"match",
	"mediump",
	"meta",
	"mod",
	"module",
	"move",
	"mut",
	"mutable",
	"namespace",
	"new",
	"nil",
	"noexcept",
	"noinline",
	"nointerpolation",
	"non_coherent",
	"noncoherent",
	"noperspective",
	"null",
	"nullptr",
	"of",
	"operator",
	"package",
	"packoffset",
	"partition",
	"pass",
	"patch",
	"pixelfragment",
	"precise",
	"precision",
	"premerge",
	"priv",
	"protected",
	"pub",
	"public",
	"readonly",
	"ref",
	"regardless",
	"register",
	"reinterpret_cast",
	"require",
	"resource",
	"restrict",
	"self",
	"set",
	"shared",
	"sizeof",
	"smooth",
	"snorm",
	"static",
	"static_assert",
	"static_cast",
	"std",
	"subroutine",
	"super",
	"target",
	"template",
	"this",
	"thread_local",
	"throw",
	"trait",
	"try",
	"type",
	"typedef",
	"typeid",
	"typename",
	"typeof",
	"union",
	"unless",
	"unorm",
	"unsafe",
	"unsized",
	"use",
	"using",
	"varying",
	"virtual",
	"volatile",
	"wgsl",
	"where",
	"with",
	"writeonly",
	"yield",
	"sampler",
	"uniform",
	"storage"
]), Vy = /* @__PURE__ */ new Set([
	"array",
	"bool",
	"f16",
	"f32",
	"i32",
	"u32",
	"mat2x2",
	"mat2x3",
	"mat2x4",
	"mat3x2",
	"mat3x3",
	"mat3x4",
	"mat4x2",
	"mat4x3",
	"mat4x4",
	"vec2",
	"vec3",
	"vec4",
	"bitcast",
	"all",
	"any",
	"select",
	"arrayLength",
	"abs",
	"acos",
	"acosh",
	"asin",
	"asinh",
	"atan",
	"atanh",
	"atan2",
	"ceil",
	"clamp",
	"cos",
	"cosh",
	"countLeadingZeros",
	"countOneBits",
	"countTrailingZeros",
	"cross",
	"degrees",
	"determinant",
	"distance",
	"dot",
	"dot4U8Packed",
	"dot4I8Packed",
	"exp",
	"exp2",
	"extractBits",
	"faceForward",
	"firstLeadingBit",
	"firstTrailingBit",
	"floor",
	"fma",
	"fract",
	"frexp",
	"insertBits",
	"inverseSqrt",
	"ldexp",
	"length",
	"log",
	"log2",
	"max",
	"min",
	"mix",
	"modf",
	"normalize",
	"pow",
	"quantizeToF16",
	"radians",
	"reflect",
	"refract",
	"reverseBits",
	"round",
	"saturate",
	"sign",
	"sin",
	"sinh",
	"smoothstep",
	"sqrt",
	"step",
	"tan",
	"tanh",
	"transpose",
	"trunc",
	"dpdx",
	"dpdxCoarse",
	"dpdxFine",
	"dpdy",
	"dpdyCoarse",
	"dpdyFine",
	"fwidth",
	"fwidthCoarse",
	"fwidthFine",
	"textureDimensions",
	"textureGather",
	"textureGatherCompare",
	"textureLoad",
	"textureNumLayers",
	"textureNumLevels",
	"textureNumSamples",
	"textureSample",
	"textureSampleBias",
	"textureSampleCompare",
	"textureSampleCompareLevel",
	"textureSampleGrad",
	"textureSampleLevel",
	"textureSampleBaseClampToEdge",
	"textureStore",
	"atomicLoad",
	"atomicStore",
	"atomicAdd",
	"atomicSub",
	"atomicMax",
	"atomicMin",
	"atomicAnd",
	"atomicOr",
	"atomicXor",
	"atomicExchange",
	"atomicCompareExchangeWeak",
	"pack4x8snorm",
	"pack4x8unorm",
	"pack4xI8",
	"pack4xU8",
	"pack4xI8Clamp",
	"pack4xU8Clamp",
	"pack2x16snorm",
	"pack2x16unorm",
	"pack2x16float",
	"unpack4x8snorm",
	"unpack4x8unorm",
	"unpack4xI8",
	"unpack4xU8",
	"unpack2x16snorm",
	"unpack2x16unorm",
	"unpack2x16float",
	"storageBarrier",
	"textureBarrier",
	"workgroupBarrier",
	"workgroupUniformLoad",
	"subgroupAdd",
	"subgroupExclusiveAdd",
	"subgroupInclusiveAdd",
	"subgroupAll",
	"subgroupAnd",
	"subgroupAny",
	"subgroupBallot",
	"subgroupBroadcast",
	"subgroupBroadcastFirst",
	"subgroupElect",
	"subgroupMax",
	"subgroupMin",
	"subgroupMul",
	"subgroupExclusiveMul",
	"subgroupInclusiveMul",
	"subgroupOr",
	"subgroupShuffle",
	"subgroupShuffleDown",
	"subgroupShuffleUp",
	"subgroupShuffleXor",
	"subgroupXor",
	"quadBroadcast",
	"quadSwapDiagonal",
	"quadSwapX",
	"quadSwapY"
]);
function Ly(e) {
	if (e) {
		const t = e.replaceAll(/\s/g, "_").replaceAll(/[^\w]/g, "");
		return to(t).success ? t : "item";
	}
	return "item";
}
function to(e) {
	return e === "_" || e === "" ? {
		success: !1,
		error: "Identifiers cannot be equal to '' or '_'"
	} : /\s/.test(e) ? {
		success: !1,
		error: "Identifiers cannot contain whitespace."
	} : e.startsWith("__") ? {
		success: !1,
		error: "Identifiers cannot start with double underscores."
	} : /^(([_\p{XID_Start}][\p{XID_Continue}]+)|([\p{XID_Start}]))$/u.test(e) ? { success: !0 } : {
		success: !1,
		error: "Not compliant with WGSL guidelines."
	};
}
function Wh(e) {
	const t = to(e);
	return t.success ? uc.has(e) ? {
		success: !1,
		error: "Identifiers cannot start with reserved keywords."
	} : { success: !0 } : t;
}
function no(e) {
	return ro(e, !1);
}
function lt(e) {
	return ro(e, !0);
}
function ro(e, t) {
	Object.keys(e).forEach((r) => {
		const i = Wh(r);
		if (!i.success) throw new Error(`Invalid property key '${r}'${i.error ? `: ${i.error}` : ""}`);
	});
	const n = (r) => Object.fromEntries(Object.entries(e).map(([i, s]) => [i, Qr(s, r?.[i])]));
	return Object.setPrototypeOf(n, Ny), n.propTypes = e, Object.defineProperty(n, y, { value: { isAbstruct: t } }), n;
}
const Ny = {
	type: "struct",
	$name(e) {
		return ie(this, e), this;
	},
	toString() {
		return `struct:${k(this) ?? "<unnamed>"}`;
	}
};
function qh(e, t = {}) {
	let n = 0;
	const r = /* @__PURE__ */ new Set();
	return Object.fromEntries(Object.entries(e ?? {}).map(([i, s]) => {
		const o = xr(s);
		if (o !== void 0) {
			if (r.has(o)) throw new Error("Duplicate custom location attributes found");
			r.add(o);
		}
		return [i, s];
	}).map(([i, s]) => {
		if (vn(s)) return [i, s];
		if (xr(s) !== void 0) return [i, s];
		if (t[i]) return [i, Jo(t[i], s)];
		for (; r.has(n);) n++;
		return [i, Jo(n++, s)];
	}));
}
function Dy(e, t = {}) {
	const n = [], r = {};
	for (const [i, s] of Object.entries(e)) vn(s) ? n.push({
		schemaKey: i,
		type: s
	}) : r[i] = s;
	return {
		dataSchema: Object.keys(r).length > 0 ? ro(qh(r, t), !1) : void 0,
		positionalArgs: n
	};
}
function Yh(e, t = {}) {
	return Qs(e) ? Ys(e) || vn(e) || xr(e) !== void 0 ? e : Jo(0, e) : ro(qh(e, t), !1);
}
var nn = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#s;
	constructor(e, t, n) {
		this.#e = e, this.#s = t, this.#t = {}, this.#r = n, this.#n = /* @__PURE__ */ new Set();
	}
	accessProp(e) {
		const t = this.#e[e] ?? this.#s;
		if (t) return this.provideProp(e, t);
	}
	provideProp(e, t) {
		let n = this.#t[e];
		if (!n) {
			const r = e.replaceAll("$", "");
			if (this.#n.has(r)) throw new Error(`Property name '${r}' causes naming clashes. Choose a different name.`);
			const i = Wh(r);
			if (!i.success) throw new Error(`Invalid property key '${e}'${i.error ? `: ${i.error}` : ""}`);
			this.#n.add(r), n = {
				prop: r,
				type: t
			}, this.#t[e] = n;
		}
		return n;
	}
	get completeStruct() {
		if (!this.#i) {
			this.#i = Yh(Object.fromEntries(Object.values(this.#t).map((t) => [t.prop, t.type])), this.#r);
			const e = k(this);
			e && ie(this.#i, e);
		}
		return this.#i;
	}
	[Ae](e) {
		return e.resolve(this.completeStruct);
	}
	toString() {
		return `auto-struct:${k(this) ?? "<unnamed>"}`;
	}
};
nn.prototype[y] = {};
nn.prototype.type = "auto-struct";
var Hh = class {
	[y] = {};
	type = "entry-input-router";
	structArg;
	positionalArgsMap;
	constructor(e, t) {
		this.structArg = e, this.positionalArgsMap = new Map(t.map((n) => [n.schemaKey, n.arg]));
	}
	toString() {
		return "entry-input-router";
	}
	accessProp(e) {
		const t = this.positionalArgsMap.get(e);
		if (t) return t();
		const n = this.structArg?.();
		if (n && Be(n.dataType)) return {
			target: n,
			prop: e
		};
	}
}, Sn = class extends Error {
	constructor(e) {
		super(e), this.name = this.constructor.name;
	}
};
function A(e) {
	const t = ((...n) => {
		if (typeof e.normalImpl == "string") throw new Sn(e.normalImpl);
		return e.normalImpl(...n);
	});
	return e.name && ie(t, e.name), t.toString = () => e.name ?? "<unknown>", t[ot] = {
		get strictSignature() {
			return typeof e.signature != "function" ? e.signature : void 0;
		},
		call(n, r) {
			const { argTypes: i, returnType: s } = typeof e.signature == "function" ? e.signature(...r.map((a) => gt(a.dataType) && a.dataType.implicit ? a.dataType.inner : a.dataType)) : e.signature, o = r.map((a, l) => {
				const h = i[l];
				if (!h) throw new Error("Function called with invalid arguments");
				return zt(n, a, h, !e.ignoreImplicitCastWarning);
			});
			if (!e.noComptime && o.every((a) => We(a)) && typeof e.normalImpl == "function") {
				n.pushMode(new Vi());
				try {
					return I(e.normalImpl(...o.map((a) => a.value)), s, "constant", e.sideEffects);
				} catch (a) {
					if (!(a instanceof Sn)) throw a;
				} finally {
					n.popMode("normal");
				}
			}
			const c = e.sideEffects || r.some((a) => a.possibleSideEffects), u = Vt(s);
			return I(e.codegenImpl(n, o, u), u, "runtime", c);
		}
	}, t;
}
function Bn(e) {
	const t = ((...n) => e(...n));
	return t.toString = () => "comptime", t[_t] = e, t[ot] = { call(n, r) {
		if (!r.every((i) => We(i))) throw new G(`Called comptime function with runtime-known values: ${r.filter((i) => !We(i)).map((i) => `'${i.value}'`).join(", ")}`);
		n.pushMode(new Vi());
		try {
			return At(e(...r.map((i) => i.value)));
		} finally {
			n.popMode();
		}
	} }, t.$name = (n) => (ie(e, n), t), Object.defineProperty(t, y, { value: { isComptime: !0 } }), t;
}
var Xr = class {};
function lc(e) {
	const t = $r({
		name: e.type,
		schema: () => n,
		normalImpl: (...r) => {
			const i = [];
			for (const s of r) if (typeof s == "number") i.push(s);
			else for (let o = 0; o < s.length; ++o) i.push(s[o]);
			if (i.length !== 0 && i.length !== e.columns * e.rows) throw new Error(`'${e.type}' constructor called with invalid number of arguments.`);
			for (let s = i.length; s < e.columns * e.rows; ++s) i.push(0);
			return new e.MatImpl(...i);
		},
		argTypes: (...r) => r.map((i) => Me(i) ? i : q),
		codegenImpl: (r, i) => r.gen.typeInstantiation(n, i)
	}), n = Object.assign(t, {
		[y]: {},
		type: e.type,
		primitive: q,
		identity: Zy[e.columns],
		translation: e.columns === 4 ? Jy : void 0,
		scaling: e.columns === 4 ? eg : void 0,
		rotationX: e.columns === 4 ? tg : void 0,
		rotationY: e.columns === 4 ? ng : void 0,
		rotationZ: e.columns === 4 ? rg : void 0
	});
	return e.MatImpl.prototype.schema = n, n;
}
const zu = [
	0,
	1,
	2,
	3
];
var Gy = class extends Xr {
	[y] = !0;
	columns;
	length = 4;
	constructor(...e) {
		super(), this.columns = [this.makeColumn(e[0], e[1]), this.makeColumn(e[2], e[3])];
	}
	get 0() {
		return this.columns[0].x;
	}
	get 1() {
		return this.columns[0].y;
	}
	get 2() {
		return this.columns[1].x;
	}
	get 3() {
		return this.columns[1].y;
	}
	set 0(e) {
		this.columns[0].x = e;
	}
	set 1(e) {
		this.columns[0].y = e;
	}
	set 2(e) {
		this.columns[1].x = e;
	}
	set 3(e) {
		this.columns[1].y = e;
	}
	*[Symbol.iterator]() {
		yield this[0], yield this[1], yield this[2], yield this[3];
	}
	[Ae](e) {
		return e.gen.typeInstantiation(Ln, zu.map((t) => bn(this[t])));
	}
	toString() {
		return `${this.kind}(${zu.map((e) => this[e]).join(", ")})`;
	}
}, jy = class extends Gy {
	kind = "mat2x2f";
	makeColumn(e, t) {
		return ue(e, t);
	}
};
const ku = [
	0,
	1,
	2,
	4,
	5,
	6,
	8,
	9,
	10
];
var Wy = class extends Xr {
	[y] = !0;
	columns;
	length = 12;
	constructor(...e) {
		super(), this.columns = [
			this.makeColumn(e[0], e[1], e[2]),
			this.makeColumn(e[3], e[4], e[5]),
			this.makeColumn(e[6], e[7], e[8])
		];
	}
	get 0() {
		return this.columns[0].x;
	}
	get 1() {
		return this.columns[0].y;
	}
	get 2() {
		return this.columns[0].z;
	}
	get 3() {
		return 0;
	}
	get 4() {
		return this.columns[1].x;
	}
	get 5() {
		return this.columns[1].y;
	}
	get 6() {
		return this.columns[1].z;
	}
	get 7() {
		return 0;
	}
	get 8() {
		return this.columns[2].x;
	}
	get 9() {
		return this.columns[2].y;
	}
	get 10() {
		return this.columns[2].z;
	}
	get 11() {
		return 0;
	}
	set 0(e) {
		this.columns[0].x = e;
	}
	set 1(e) {
		this.columns[0].y = e;
	}
	set 2(e) {
		this.columns[0].z = e;
	}
	set 3(e) {}
	set 4(e) {
		this.columns[1].x = e;
	}
	set 5(e) {
		this.columns[1].y = e;
	}
	set 6(e) {
		this.columns[1].z = e;
	}
	set 7(e) {}
	set 8(e) {
		this.columns[2].x = e;
	}
	set 9(e) {
		this.columns[2].y = e;
	}
	set 10(e) {
		this.columns[2].z = e;
	}
	set 11(e) {}
	*[Symbol.iterator]() {
		for (let e = 0; e < 12; e++) yield this[e];
	}
	[Ae](e) {
		return e.gen.typeInstantiation(Nn, ku.map((t) => bn(this[t])));
	}
	toString() {
		return `${this.kind}(${ku.map((e) => this[e]).join(", ")})`;
	}
}, qy = class extends Wy {
	kind = "mat3x3f";
	makeColumn(e, t, n) {
		return ke(e, t, n);
	}
};
const Au = Array.from({ length: 16 }, (e, t) => t);
var Yy = class extends Xr {
	[y] = !0;
	columns;
	constructor(...e) {
		super(), this.columns = [
			this.makeColumn(e[0], e[1], e[2], e[3]),
			this.makeColumn(e[4], e[5], e[6], e[7]),
			this.makeColumn(e[8], e[9], e[10], e[11]),
			this.makeColumn(e[12], e[13], e[14], e[15])
		];
	}
	length = 16;
	get 0() {
		return this.columns[0].x;
	}
	get 1() {
		return this.columns[0].y;
	}
	get 2() {
		return this.columns[0].z;
	}
	get 3() {
		return this.columns[0].w;
	}
	get 4() {
		return this.columns[1].x;
	}
	get 5() {
		return this.columns[1].y;
	}
	get 6() {
		return this.columns[1].z;
	}
	get 7() {
		return this.columns[1].w;
	}
	get 8() {
		return this.columns[2].x;
	}
	get 9() {
		return this.columns[2].y;
	}
	get 10() {
		return this.columns[2].z;
	}
	get 11() {
		return this.columns[2].w;
	}
	get 12() {
		return this.columns[3].x;
	}
	get 13() {
		return this.columns[3].y;
	}
	get 14() {
		return this.columns[3].z;
	}
	get 15() {
		return this.columns[3].w;
	}
	set 0(e) {
		this.columns[0].x = e;
	}
	set 1(e) {
		this.columns[0].y = e;
	}
	set 2(e) {
		this.columns[0].z = e;
	}
	set 3(e) {
		this.columns[0].w = e;
	}
	set 4(e) {
		this.columns[1].x = e;
	}
	set 5(e) {
		this.columns[1].y = e;
	}
	set 6(e) {
		this.columns[1].z = e;
	}
	set 7(e) {
		this.columns[1].w = e;
	}
	set 8(e) {
		this.columns[2].x = e;
	}
	set 9(e) {
		this.columns[2].y = e;
	}
	set 10(e) {
		this.columns[2].z = e;
	}
	set 11(e) {
		this.columns[2].w = e;
	}
	set 12(e) {
		this.columns[3].x = e;
	}
	set 13(e) {
		this.columns[3].y = e;
	}
	set 14(e) {
		this.columns[3].z = e;
	}
	set 15(e) {
		this.columns[3].w = e;
	}
	*[Symbol.iterator]() {
		for (let e = 0; e < 16; e++) yield this[e];
	}
	[Ae](e) {
		return e.gen.typeInstantiation(ct, Au.map((t) => bn(this[t])));
	}
	toString() {
		return `${this.kind}(${Au.map((e) => this[e]).join(", ")})`;
	}
}, Hy = class extends Yy {
	kind = "mat4x4f";
	makeColumn(e, t, n, r) {
		return J(e, t, n, r);
	}
};
const Zy = {
	2: Bn(() => Ln(1, 0, 0, 1)).$name("identity2"),
	3: Bn(() => Nn(1, 0, 0, 0, 1, 0, 0, 0, 1)).$name("identity3"),
	4: Bn(() => ct(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)).$name("identity4")
}, Jy = A({
	name: "translation4",
	normalImpl: (e) => ct(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, e.x, e.y, e.z, 1),
	get signature() {
		return {
			argTypes: [ke],
			returnType: ct
		};
	},
	codegenImpl: (e, [t]) => E`mat4x4f(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ${t}.x, ${t}.y, ${t}.z, 1)`,
	sideEffects: !1
}), eg = A({
	name: "scaling4",
	normalImpl: (e) => ct(e.x, 0, 0, 0, 0, e.y, 0, 0, 0, 0, e.z, 0, 0, 0, 0, 1),
	get signature() {
		return {
			argTypes: [ke],
			returnType: ct
		};
	},
	codegenImpl: (e, [t]) => E`mat4x4f(${t}.x, 0, 0, 0, 0, ${t}.y, 0, 0, 0, 0, ${t}.z, 0, 0, 0, 0, 1)`,
	sideEffects: !1
}), tg = A({
	name: "rotationX4",
	normalImpl: (e) => ct(1, 0, 0, 0, 0, Math.cos(e), Math.sin(e), 0, 0, -Math.sin(e), Math.cos(e), 0, 0, 0, 0, 1),
	get signature() {
		return {
			argTypes: [q],
			returnType: ct
		};
	},
	codegenImpl: (e, [t]) => E`mat4x4f(1, 0, 0, 0, 0, cos(${t}), sin(${t}), 0, 0, -sin(${t}), cos(${t}), 0, 0, 0, 0, 1)`,
	sideEffects: !1
}), ng = A({
	name: "rotationY4",
	normalImpl: (e) => ct(Math.cos(e), 0, -Math.sin(e), 0, 0, 1, 0, 0, Math.sin(e), 0, Math.cos(e), 0, 0, 0, 0, 1),
	get signature() {
		return {
			argTypes: [q],
			returnType: ct
		};
	},
	codegenImpl: (e, [t]) => E`mat4x4f(cos(${t}), 0, -sin(${t}), 0, 0, 1, 0, 0, sin(${t}), 0, cos(${t}), 0, 0, 0, 0, 1)`,
	sideEffects: !1
}), rg = A({
	name: "rotationZ4",
	normalImpl: (e) => ct(Math.cos(e), Math.sin(e), 0, 0, -Math.sin(e), Math.cos(e), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1),
	get signature() {
		return {
			argTypes: [q],
			returnType: ct
		};
	},
	codegenImpl: (e, [t]) => E`mat4x4f(cos(${t}), sin(${t}), 0, 0, -sin(${t}), cos(${t}), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)`,
	sideEffects: !1
}), Ln = lc({
	type: "mat2x2f",
	rows: 2,
	columns: 2,
	MatImpl: jy
}), Nn = lc({
	type: "mat3x3f",
	rows: 3,
	columns: 3,
	MatImpl: qy
}), ct = lc({
	type: "mat4x4f",
	rows: 4,
	columns: 4,
	MatImpl: Hy
}), ig = (e, t, n) => {
	if (e === t) return 0;
	const r = Xh((n - e) / (t - e), 0, 1);
	return r * r * (3 - 2 * r);
}, Xh = (e, t, n) => Math.min(Math.max(t, e), n), hc = /* @__PURE__ */ new ArrayBuffer(4), Kh = new Float32Array(hc), fc = new Uint32Array(hc), sg = new Int32Array(hc);
function cn(e) {
	return fc[0] = e, Kh[0];
}
function un(e) {
	return fc[0] = e, sg[0];
}
function ln(e) {
	return Kh[0] = e, fc[0];
}
const Pu = (e) => Math.sqrt(e.x ** 2 + e.y ** 2), Cu = (e) => Math.sqrt(e.x ** 2 + e.y ** 2 + e.z ** 2), Ou = (e) => Math.sqrt(e.x ** 2 + e.y ** 2 + e.z ** 2 + e.w ** 2), as = (e, t) => e.x * t.x + e.y * t.y, cs = (e, t) => e.x * t.x + e.y * t.y + e.z * t.z, us = (e, t) => e.x * t.x + e.y * t.y + e.z * t.z + e.w * t.w, Uu = (e) => (t, n) => Ie(e(t.x, n.x), e(t.y, n.y)), Ru = (e) => (t, n) => we(e(t.x, n.x), e(t.y, n.y), e(t.z, n.z)), Bu = (e) => (t, n) => ze(e(t.x, n.x), e(t.y, n.y), e(t.z, n.z), e(t.w, n.w)), Fu = (e) => (t, n) => Ce(e(t.x, n.x), e(t.y, n.y)), Vu = (e) => (t, n) => Ge(e(t.x, n.x), e(t.y, n.y), e(t.z, n.z)), Lu = (e) => (t, n) => Ue(e(t.x, n.x), e(t.y, n.y), e(t.z, n.z), e(t.w, n.w)), Ot = {
	all: {
		"vec2<bool>": (e) => e.x && e.y,
		"vec3<bool>": (e) => e.x && e.y && e.z,
		"vec4<bool>": (e) => e.x && e.y && e.z && e.w
	},
	length: {
		vec2f: Pu,
		vec2h: Pu,
		vec3f: Cu,
		vec3h: Cu,
		vec4f: Ou,
		vec4h: Ou
	},
	mulMxM: {
		mat2x2f: (e, t) => {
			const n = e.columns, r = t.columns;
			return Ln(n[0].x * r[0].x + n[1].x * r[0].y, n[0].y * r[0].x + n[1].y * r[0].y, n[0].x * r[1].x + n[1].x * r[1].y, n[0].y * r[1].x + n[1].y * r[1].y);
		},
		mat3x3f: (e, t) => {
			const n = e.columns, r = t.columns;
			return Nn(n[0].x * r[0].x + n[1].x * r[0].y + n[2].x * r[0].z, n[0].y * r[0].x + n[1].y * r[0].y + n[2].y * r[0].z, n[0].z * r[0].x + n[1].z * r[0].y + n[2].z * r[0].z, n[0].x * r[1].x + n[1].x * r[1].y + n[2].x * r[1].z, n[0].y * r[1].x + n[1].y * r[1].y + n[2].y * r[1].z, n[0].z * r[1].x + n[1].z * r[1].y + n[2].z * r[1].z, n[0].x * r[2].x + n[1].x * r[2].y + n[2].x * r[2].z, n[0].y * r[2].x + n[1].y * r[2].y + n[2].y * r[2].z, n[0].z * r[2].x + n[1].z * r[2].y + n[2].z * r[2].z);
		},
		mat4x4f: (e, t) => {
			const n = e.columns, r = t.columns;
			return ct(n[0].x * r[0].x + n[1].x * r[0].y + n[2].x * r[0].z + n[3].x * r[0].w, n[0].y * r[0].x + n[1].y * r[0].y + n[2].y * r[0].z + n[3].y * r[0].w, n[0].z * r[0].x + n[1].z * r[0].y + n[2].z * r[0].z + n[3].z * r[0].w, n[0].w * r[0].x + n[1].w * r[0].y + n[2].w * r[0].z + n[3].w * r[0].w, n[0].x * r[1].x + n[1].x * r[1].y + n[2].x * r[1].z + n[3].x * r[1].w, n[0].y * r[1].x + n[1].y * r[1].y + n[2].y * r[1].z + n[3].y * r[1].w, n[0].z * r[1].x + n[1].z * r[1].y + n[2].z * r[1].z + n[3].z * r[1].w, n[0].w * r[1].x + n[1].w * r[1].y + n[2].w * r[1].z + n[3].w * r[1].w, n[0].x * r[2].x + n[1].x * r[2].y + n[2].x * r[2].z + n[3].x * r[2].w, n[0].y * r[2].x + n[1].y * r[2].y + n[2].y * r[2].z + n[3].y * r[2].w, n[0].z * r[2].x + n[1].z * r[2].y + n[2].z * r[2].z + n[3].z * r[2].w, n[0].w * r[2].x + n[1].w * r[2].y + n[2].w * r[2].z + n[3].w * r[2].w, n[0].x * r[3].x + n[1].x * r[3].y + n[2].x * r[3].z + n[3].x * r[3].w, n[0].y * r[3].x + n[1].y * r[3].y + n[2].y * r[3].z + n[3].y * r[3].w, n[0].z * r[3].x + n[1].z * r[3].y + n[2].z * r[3].z + n[3].z * r[3].w, n[0].w * r[3].x + n[1].w * r[3].y + n[2].w * r[3].z + n[3].w * r[3].w);
		}
	},
	mulMxV: {
		mat2x2f: (e, t) => {
			const n = e.columns;
			return ue(n[0].x * t.x + n[1].x * t.y, n[0].y * t.x + n[1].y * t.y);
		},
		mat3x3f: (e, t) => {
			const n = e.columns;
			return ke(n[0].x * t.x + n[1].x * t.y + n[2].x * t.z, n[0].y * t.x + n[1].y * t.y + n[2].y * t.z, n[0].z * t.x + n[1].z * t.y + n[2].z * t.z);
		},
		mat4x4f: (e, t) => {
			const n = e.columns;
			return J(n[0].x * t.x + n[1].x * t.y + n[2].x * t.z + n[3].x * t.w, n[0].y * t.x + n[1].y * t.y + n[2].y * t.z + n[3].y * t.w, n[0].z * t.x + n[1].z * t.y + n[2].z * t.z + n[3].z * t.w, n[0].w * t.x + n[1].w * t.y + n[2].w * t.z + n[3].w * t.w);
		}
	},
	mulVxM: {
		mat2x2f: (e, t) => {
			const n = t.columns;
			return ue(e.x * n[0].x + e.y * n[0].y, e.x * n[1].x + e.y * n[1].y);
		},
		mat3x3f: (e, t) => {
			const n = t.columns;
			return ke(e.x * n[0].x + e.y * n[0].y + e.z * n[0].z, e.x * n[1].x + e.y * n[1].y + e.z * n[1].z, e.x * n[2].x + e.y * n[2].y + e.z * n[2].z);
		},
		mat4x4f: (e, t) => {
			const n = t.columns;
			return J(e.x * n[0].x + e.y * n[0].y + e.z * n[0].z + e.w * n[0].w, e.x * n[1].x + e.y * n[1].y + e.z * n[1].z + e.w * n[1].w, e.x * n[2].x + e.y * n[2].y + e.z * n[2].z + e.w * n[2].w, e.x * n[3].x + e.y * n[3].y + e.z * n[3].z + e.w * n[3].w);
		}
	},
	dot: {
		vec2f: as,
		vec2h: as,
		vec2i: as,
		vec2u: as,
		vec3f: cs,
		vec3h: cs,
		vec3i: cs,
		vec3u: cs,
		vec4f: us,
		vec4h: us,
		vec4i: us,
		vec4u: us
	},
	cross: {
		vec3f: (e, t) => ke(e.y * t.z - e.z * t.y, e.z * t.x - e.x * t.z, e.x * t.y - e.y * t.x),
		vec3h: (e, t) => $t(e.y * t.z - e.z * t.y, e.z * t.x - e.x * t.z, e.x * t.y - e.y * t.x)
	},
	bitShiftLeft: {
		vec2i: Fu((e, t) => e << t),
		vec2u: Uu((e, t) => e << t),
		vec3i: Vu((e, t) => e << t),
		vec3u: Ru((e, t) => e << t),
		vec4i: Lu((e, t) => e << t),
		vec4u: Bu((e, t) => e << t)
	},
	bitShiftRight: {
		vec2i: Fu((e, t) => e >> t),
		vec2u: Uu((e, t) => e >>> t),
		vec3i: Vu((e, t) => e >> t),
		vec3u: Ru((e, t) => e >>> t),
		vec4i: Lu((e, t) => e >> t),
		vec4u: Bu((e, t) => e >>> t)
	},
	bitcastU32toF32: {
		vec2u: (e) => ue(cn(e.x), cn(e.y)),
		vec3u: (e) => ke(cn(e.x), cn(e.y), cn(e.z)),
		vec4u: (e) => J(cn(e.x), cn(e.y), cn(e.z), cn(e.w))
	},
	bitcastU32toI32: {
		vec2u: (e) => Ce(un(e.x), un(e.y)),
		vec3u: (e) => Ge(un(e.x), un(e.y), un(e.z)),
		vec4u: (e) => Ue(un(e.x), un(e.y), un(e.z), un(e.w))
	},
	bitcastF32toU32: {
		vec2f: (e) => Ie(ln(e.x), ln(e.y)),
		vec3f: (e) => we(ln(e.x), ln(e.y), ln(e.z)),
		vec4f: (e) => ze(ln(e.x), ln(e.y), ln(e.z), ln(e.w))
	}
}, og = {
	vec2f: Lt,
	vec2h: Lt,
	vec2i: Lt,
	vec2u: Lt,
	"vec2<bool>": Lt,
	vec3f: Nt,
	vec3h: Nt,
	vec3i: Nt,
	vec3u: Nt,
	"vec3<bool>": Nt,
	vec4f: Dt,
	vec4h: Dt,
	vec4i: Dt,
	vec4u: Dt,
	"vec4<bool>": Dt
}, ea = {
	...zy,
	mat2x2f: Ln,
	mat3x3f: Nn,
	mat4x4f: ct
};
function ag(e, t) {
	const n = e === "boolean" ? og : ea;
	if (t in n) return n[t];
	throw new Error(`No corresponding vector/matrix type for '${t}' kind in '${e}' mode.`);
}
function cg(e) {
	return e.kind.startsWith("vec") ? e : e.columns.flat();
}
function Qh(e, t, n) {
	const r = t.map(qt);
	if (r.every((u) => u === "boolean" || u === "number")) return e(...t);
	const i = r[0];
	De(i, "Expected kind of the first argument to be present.");
	const s = ag(n, i), o = t.map(cg), c = o[0]?.length;
	return De(c !== void 0, "Expected constructor to have at least one argument."), s(...Array.from({ length: c }, (u, a) => e(...o.map((l) => l[a]))));
}
function Te(e, t) {
	return Qh(e, t, "first");
}
function Wi(e, t) {
	return Qh(e, t, "boolean");
}
function qt(e) {
	return typeof e == "number" ? "number" : typeof e == "boolean" ? "boolean" : e.kind;
}
const ug = /* @__PURE__ */ new Set([
	"number",
	"vec2i",
	"vec3i",
	"vec4i"
]), pc = /* @__PURE__ */ new Set([
	"number",
	"vec2u",
	"vec3u",
	"vec4u"
]), dc = /* @__PURE__ */ new Set([
	"number",
	"vec2f",
	"vec3f",
	"vec4f"
]), Zh = /* @__PURE__ */ new Set([
	"number",
	"vec2h",
	"vec3h",
	"vec4h"
]), Jh = /* @__PURE__ */ new Set([
	"mat2x2f",
	"mat3x3f",
	"mat4x4f"
]), qi = /* @__PURE__ */ new Set([
	"boolean",
	"vec2<bool>",
	"vec3<bool>",
	"vec4<bool>"
]), $e = /* @__PURE__ */ new Set([...dc, ...Zh]), mc = /* @__PURE__ */ new Set([
	...ug,
	...dc,
	...Zh
]), _n = /* @__PURE__ */ new Set([...mc, ...pc]), ef = /* @__PURE__ */ new Set([..._n, ...qi]), tf = /* @__PURE__ */ new Set([..._n, ...Jh]), lg = /* @__PURE__ */ new Set(["vec3f", "vec3h"]);
function Y(e, t, n = !1) {
	if (!Ct(e) && Array.isArray(e)) {
		e.forEach((i) => Y(i, t, n));
		return;
	}
	const r = qt(e);
	if (!t.has(r)) throw new G(`Unsupported signature. Expected one of '${[...t].join(", ")}', got '${r}'.`);
	if (n && (r === "number" || r === "boolean")) throw new G(`Unsupported signature. Expected kind to not be scalar, got '${r}'.`);
}
function je(...e) {
	const t = new Set(e.map(qt));
	if (t.size !== 1) throw new G(`Unsupported signature. Expected the following kinds to be equal: '${[...t].join(", ")}'.`);
}
function io(e) {
	const [t, n] = e;
	return typeof t == "number" && Ct(n) ? [(0, ea[n.kind])(t), n] : Ct(t) && typeof n == "number" ? [t, (0, ea[t.kind])(n)] : [t, n];
}
const Nu = (e) => "primitive" in e ? e.primitive : e, yc = (e) => (t, n) => {
	const { restrict: r } = e ?? {}, i = (l) => {
		throw r ? new Ke([t, n], r) : /* @__PURE__ */ new Error(`Cannot apply operator to ${t.type} and ${n.type}: ${l}`);
	};
	if (e?.noMat && (yn(t) || yn(n))) return i("matrices not supported");
	const s = Me(t) || yn(t), o = Me(n) || yn(n);
	if (!s && !o) {
		const l = wt([t, n], r);
		return l ? {
			argTypes: l,
			returnType: l[0]
		} : i("incompatible scalar types");
	}
	if (s && o) return e?.matVecProduct && Me(t) !== Me(n) ? {
		argTypes: [t, n],
		returnType: Me(t) ? t : n
	} : t.type !== n.type ? i("operands must have the same type") : {
		argTypes: [t, n],
		returnType: t
	};
	const [c, u] = s ? [n, t] : [t, n], a = wt([c], [Nu(u)]);
	return a ? {
		argTypes: s ? [t, a[0]] : [a[0], n],
		returnType: u
	} : i(`scalar not convertible to ${Nu(u).type}`);
}, nf = yc(), hg = yc({ matVecProduct: !0 }), rf = yc({
	noMat: !0,
	restrict: [
		q,
		qe,
		br
	]
});
function sf(e, t) {
	if (Y([e, t], tf), tn(e) !== tn(t)) throw new G("There is no matrix/non-matrix addition or subtraction in WGSL.");
	return typeof e == "number" == (typeof t == "number") && je(e, t), Te((n, r) => n + r, io([e, t]));
}
const ta = A({
	name: "add",
	signature: nf,
	normalImpl: sf,
	codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "+", n),
	sideEffects: !1
});
function fg(e, t) {
	return sf(e, of(-1, t));
}
const ki = A({
	name: "sub",
	signature: nf,
	normalImpl: fg,
	codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "-", n),
	sideEffects: !1
});
function of(e, t) {
	if (Y([e, t], tf), typeof e == "number" && typeof t == "number") return e * t;
	if (typeof e == "number" && (Ct(t) || tn(t))) return Te((n) => e * n, [t]);
	if ((Ct(e) || tn(e)) && typeof t == "number") return Te((n) => n * t, [e]);
	if (Ct(e) && Ct(t)) return je(e, t), Te((n, r) => n * r, [e, t]);
	if (gu(e) && tn(t)) {
		if (e.length !== t.columns.length) throw new G(`Unsupported signature. Kind '${qt(e)}' cannot be multiplied by '${qt(t)}'.`);
		return Ot.mulVxM[t.kind](e, t);
	}
	if (tn(e) && gu(t)) {
		if (e.columns.length !== t.length) throw new G(`Unsupported signature. Kind '${qt(e)}' cannot be multiplied by '${qt(t)}'.`);
		return Ot.mulMxV[e.kind](e, t);
	}
	if (tn(e) && tn(t)) return je(e, t), Ot.mulMxM[e.kind](e, t);
	throw new G(`Unsupported signature. Kind '${qt(e)}' cannot be multiplied by '${qt(t)}'.`);
}
const Ns = A({
	name: "mul",
	signature: hg,
	normalImpl: of,
	codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "*", n),
	sideEffects: !1
});
function pg(e, t) {
	Y([e, t], _n);
	const n = io([e, t]);
	return je(...n), Te((r, i) => r / i, n);
}
const na = A({
	name: "div",
	signature: rf,
	normalImpl: pg,
	codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "/", n),
	ignoreImplicitCastWarning: !0,
	sideEffects: !1
}), dg = A({
	name: "mod",
	signature: rf,
	normalImpl: ((e, t) => {
		Y([e, t], _n);
		const n = io([e, t]);
		return je(...n), Te((r, i) => r % i, n);
	}),
	codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "%", n),
	sideEffects: !1
});
function mg(e) {
	return Y(e, mc), Te((t) => -t, [e]);
}
const Du = A({
	name: "neg",
	signature: (e) => ({
		argTypes: [e],
		returnType: e
	}),
	normalImpl: mg,
	codegenImpl: (e, [t]) => E`-(${t})`,
	sideEffects: !1
}), af = {
	vec2i: Ie,
	vec2u: Ie,
	vec3i: we,
	vec3u: we,
	vec4i: ze,
	vec4u: ze
}, cf = (e, t) => {
	const n = wt([e], [
		Ce,
		Ge,
		Ue,
		Ie,
		we,
		ze
	])?.[0];
	if (!n || !Me(n)) throw new Ke([e], [
		Ce,
		Ge,
		Ue,
		Ie,
		we,
		ze
	]);
	const r = n.componentCount, i = r === 2 ? Ie : r === 3 ? we : ze, s = wt([t], [R, i])?.[0];
	if (!s) throw new Ke([t], [R, i]);
	return {
		argTypes: [n, s],
		returnType: n
	};
};
function yg(e, t) {
	if (Os(e) && Zl(t) && e.length == t.length) return Ot.bitShiftLeft[e.kind](e, t);
	if (Os(e) && typeof t == "number") {
		const n = af[e.kind](t);
		return Ot.bitShiftLeft[e.kind](e, n);
	}
	throw new Error("'bitShiftLeft' called with invalid arguments, expected: left-hand side to be an integer vector, right-hand side to be a number or unsigned integer vector of the same arity as the left-hand side.");
}
function wg(e, t) {
	if (Os(e) && Zl(t) && e.length == t.length) return Ot.bitShiftRight[e.kind](e, t);
	if (Os(e) && typeof t == "number") {
		const n = af[e.kind](t);
		return Ot.bitShiftRight[e.kind](e, n);
	}
	throw new Error("'bitShiftRight' called with invalid arguments, expected: left-hand side to be an integer vector, right-hand side to be a number or unsigned integer vector of the same arity as the left-hand side.");
}
const ra = {
	add: ta,
	sub: ki,
	mul: Ns,
	div: na,
	mod: dg,
	bitShiftLeft: A({
		name: "bitShiftLeft",
		signature: cf,
		normalImpl: yg,
		codegenImpl: (e, [t, n]) => {
			if (Me(t.dataType) && !Me(n.dataType)) {
				const r = t.dataType.componentCount, i = r === 2 ? Ie : r === 3 ? we : ze;
				return e.gen.emitBinaryOp(t, "<<", e.gen.typeInstantiation(i, [n]));
			}
			return e.gen.emitBinaryOp(t, "<<", n);
		},
		sideEffects: !1
	}),
	bitShiftRight: A({
		name: "bitShiftRight",
		signature: cf,
		normalImpl: wg,
		codegenImpl: (e, [t, n]) => {
			if (Me(t.dataType) && !Me(n.dataType)) {
				const r = t.dataType.componentCount, i = r === 2 ? Ie : r === 3 ? we : ze;
				return e.gen.emitBinaryOp(t, ">>", e.gen.typeInstantiation(i, [n]));
			}
			return e.gen.emitBinaryOp(t, ">>", n);
		},
		sideEffects: !1
	})
};
var gc = class {
	lhs;
	operator;
	constructor(e, t) {
		this.lhs = e, this.operator = t;
	}
};
function bg(e) {
	return e instanceof gc;
}
function on(e, t, n) {
	const r = ra[t];
	Object.defineProperty(e.prototype, n, { value: r });
	function i(s) {
		return r(this, s);
	}
	Object.defineProperty(e.prototype, t, { get() {
		return Zs() ? new gc(this, r) : i;
	} });
}
const vg = [
	"vec2f",
	"vec3f",
	"vec4f",
	"vec2h",
	"vec3h",
	"vec4h",
	"vec2i",
	"vec3i",
	"vec4i",
	"vec2u",
	"vec3u",
	"vec4u",
	"mat2x2f",
	"mat3x3f",
	"mat4x4f"
], Sg = {
	f: {
		1: q,
		2: ue,
		3: ke,
		4: J
	},
	h: {
		1: qe,
		2: it,
		3: $t,
		4: st
	},
	i: {
		1: de,
		2: Ce,
		3: Ge,
		4: Ue
	},
	u: {
		1: R,
		2: Ie,
		3: we,
		4: ze
	},
	b: {
		1: he,
		2: Lt,
		3: Nt,
		4: Dt
	}
};
function Zr(e, t) {
	if (vg.includes(e.dataType.type) && t in ra) return I(new gc(e, ra[t]), _e, e.origin, e.possibleSideEffects);
	if (Ze(e.dataType) && t === "length") return e.dataType.elementCount === 0 ? I(E`arrayLength(&${e})`, R, "runtime", e.possibleSideEffects) : bn(e.dataType.elementCount);
	if (yn(e.dataType) && t === "columns") return I(new sh(e), _e, e.origin, e.possibleSideEffects);
	if (Be(e.dataType) || Vn(e.dataType)) return $h(e, t);
	if (e.dataType instanceof nn) {
		const r = e.dataType.accessProp(t);
		return r ? I(E`${e}.${r.prop}`, r.type, "argument", e.possibleSideEffects) : void 0;
	}
	if (e.dataType instanceof Hh) {
		const r = e.dataType.accessProp(t);
		return Va(r) ? r : r ? Zr(r.target, r.prop) : void 0;
	}
	if (gt(e.dataType)) {
		const r = Ga(e);
		return t === "$" ? r : Zr(r, t);
	}
	if (Me(e.dataType) && t === "kind") return I(e.dataType.type, _e, "constant", !1);
	const n = t.length;
	if (Me(e.dataType) && n >= 1 && n <= 4 && /^[xyzw]+$|^[rgba]+$/.test(t)) {
		const r = e.dataType.type.includes("bool") ? "b" : e.dataType.type[4], i = Sg[r][n];
		return i ? I(We(e) ? e.value[t] : E`${e}.${t}`, i, n === 1 ? e.origin : e.origin === "constant" || e.origin === "constant-immutable-def" ? "constant" : "runtime", e.possibleSideEffects) : void 0;
	}
	if (We(e) || e.dataType === _e) {
		const r = e.value[t];
		return Xs(r) && k(r) === void 0 && ie(r, t), At(r);
	}
}
const Gu = {
	mat2x2f: ue,
	mat3x3f: ke,
	mat4x4f: J
};
function so(e, t) {
	const n = typeof t == "number" ? At(t) : t;
	if (Ze(e.dataType) || Tr(e.dataType)) {
		const r = e.dataType.elementType;
		let i;
		return e.origin === "constant-immutable-def" ? i = n.origin === "constant" || n.origin === "constant-immutable-def" ? "constant-immutable-def" : "runtime-immutable-def" : e.origin === "constant" ? i = n.origin === "constant" || n.origin === "constant-immutable-def" ? "constant" : "runtime" : i = e.origin, e.value instanceof vi && We(n) ? e.value.elements[n.value] : I(We(e) && We(n) ? e.value[n.value] : E`${e}[${n}]`, r, i, e.possibleSideEffects || n.possibleSideEffects);
	}
	if (Me(e.dataType)) return I(We(e) && We(n) ? e.value[n.value] : E`${e}[${n}]`, e.dataType.primitive, e.origin, e.possibleSideEffects || n.possibleSideEffects);
	if (gt(e.dataType)) return so(Ga(e), n);
	if (e.value instanceof sh) {
		const r = Gu[e.value.matrix.dataType.type];
		return I(E`${e.value.matrix}[${n}]`, r, e.origin, e.possibleSideEffects || n.possibleSideEffects);
	}
	if (e.dataType.type in Gu) throw new Error("The only way of accessing matrix elements in TypeGPU functions is through the 'columns' property.");
	if (We(e) && We(n)) return At(e.value[n.value]);
	if (Be(e.dataType) && We(n) && typeof n.value == "string") return Zr(e, n.value);
}
const Jr = { get(e, t) {
	if (t in e) return Reflect.get(e, t);
	if (t === "toString" || t === Symbol.toStringTag || t === Symbol.toPrimitive) return () => e.toString();
	if (typeof t == "symbol") return;
	const n = Na(e), r = Number(t);
	if (!Number.isNaN(r)) {
		const s = so(n, r);
		return s ? new Proxy({
			[y]: !0,
			[Ae]: (o) => o.resolveSnippet(s),
			[Jn]: s,
			toString: () => `${String(e)}[${t}]`
		}, Jr) : void 0;
	}
	const i = Zr(n, String(t));
	if (i) return new Proxy({
		[y]: !0,
		[Ae]: (s) => s.resolveSnippet(i),
		[Jn]: i,
		toString: () => `${String(e)}.${t}`
	}, Jr);
} };
function Tg(e) {
	let t = e;
	for (;;) {
		const n = iy(t);
		if (!n) break;
		t = n;
	}
	return t;
}
function ai(e, t) {
	return Object.defineProperty(e, Ht, { get() {
		if ("get" in t.codegenMode) return t.codegenMode.get.apply(this);
		const n = this;
		return new Proxy({
			[y]: !0,
			get [Jn]() {
				if (!("getBaseSnippet" in t.codegenMode)) throw new Error("Expected 'getBaseSnippet' to be defined.");
				return t.codegenMode.getBaseSnippet.apply(n, [this]);
			},
			[Ae]: (r) => r.resolve(n),
			toString: () => `${n.toString()}.$`
		}, Jr);
	} }), Object.defineProperty(e, "$", {
		get() {
			const n = xu();
			return n.type === "codegen" ? this[Ht] : n.type === "simulate" ? t.simulateMode?.get ? t.simulateMode.get.apply(this, [n]) : t.normalMode.get.apply(this) : n.type === "normal" ? t.normalMode.get.apply(this) : Mi(n, "makeDereferenceable.ts#$ (get)");
		},
		set(n) {
			const r = xu();
			if (r.type === "normal") {
				if (!t.normalMode.set) throw new Error(`'${this.toString()}' cannot be set in normal mode`);
				t.normalMode.set.apply(this, [n]);
				return;
			}
			if (r.type === "simulate") {
				if (t.simulateMode?.set) t.simulateMode.set.apply(this, [r, n]);
				else if (t.normalMode.set) t.normalMode.set.apply(this, [n]);
				else throw new Error(`'${this.toString()}' cannot be set in simulate mode`);
				return;
			}
			if (r.type === "codegen") throw new Error("Unreachable makeDerefenceable.ts#$ (set)");
			return Mi(r, "makeDereferenceable.ts#$ (set)");
		}
	}), e;
}
function ci(e, t) {
	return se(e) || Object.defineProperty(e, y, {
		value: !0,
		writable: !0
	}), Object.defineProperty(e, "toString", { value() {
		return t.asString.apply(this);
	} }), Object.defineProperty(e, Ae, { value(n) {
		return t.resolve.apply(this, [n]);
	} }), e;
}
function _g(e, t) {
	if (!Qs(e)) {
		if (!Array.isArray(t)) throw new Error(`Expected an array value for a partially-applied array schema, but received: ${typeof t}.`);
		return new ju(e(t.length), t);
	}
	return new ju(e, t);
}
function uf(e) {
	const t = Reflect.ownKeys(e);
	for (const n of t) {
		const r = e[n];
		(r && typeof r == "object" || typeof r == "function") && uf(r);
	}
	return Object.freeze(e);
}
var ju = class vs {
	[T];
	static {
		vs.prototype[y] = {}, vs.prototype.resourceType = "const", ai(ci(vs.prototype, {
			asString() {
				return `const:${k(this) ?? "<unnamed>"}`;
			},
			resolve(t) {
				const n = t.makeUniqueIdentifier(k(this), "global");
				return t.gen.declareGlobalConst({
					id: n,
					dataType: this.dataType,
					init: I(this[T].value, this.dataType, "constant")
				});
			}
		}), {
			codegenMode: { getBaseSnippet(t) {
				return I(t, this.dataType, "constant-immutable-def", !1);
			} },
			normalMode: { get() {
				return this[T].value;
			} }
		});
	}
	constructor(t, n) {
		this[T] = {
			type: "const",
			dataType: t,
			value: n && typeof n == "object" ? uf(n) : n,
			label: void 0
		};
	}
	get dataType() {
		return this[T].dataType;
	}
	$name(t) {
		return ie(this, t), this;
	}
};
function $g(e) {
	return ay(e) || Ks(e) || Rs(e);
}
function Wu(e) {
	const t = e.pluginProvided ?? e.userProvided ?? {}, n = Object.defineProperties({}, Object.getOwnPropertyDescriptors(t));
	for (const r of [e.args, e.out].filter((i) => i !== void 0)) for (const [i, s] of Object.entries(r)) {
		if (i in n && n[i] !== s) throw new Error(`Key '${i}' appears in externals despite already being used for argument/return type. Please rename this external.`);
		n[i] = s;
	}
	return n;
}
function Eg(e, t, n) {
	const r = [...e.matchAll(/:\s*(?<arg>.*?)\s*[,)]/g)].map((s) => s?.[1]), i = Object.fromEntries(t.flatMap((s, o) => {
		const c = r?.[o];
		return Be(s) && c !== void 0 ? [[c, s]] : [];
	}));
	n.setExternals("args", i);
}
function Ig(e, t, n) {
	const r = e.match(/->\s(?<output>[\w\d_]+)\s{/), i = r ? r[1]?.trim() : void 0;
	Be(t) && i && !/\s/g.test(i) && n.setExternals("out", { [i]: t });
}
const qu = /([$_\p{XID_Start}][$\p{XID_Continue}]*)/u, Mg = new RegExp(`(${qu.source})(\\.${qu.source})*`, "ug"), zg = new RegExp(`(?<![\\p{XID_Continue}\\$.])${Mg.source}(?![\\p{XID_Continue}\\$])`, "ug");
function lf(e, t, n) {
	const r = Object.keys(t);
	if (r.length === 0) return n;
	const i = r.find((s) => s.includes("."));
	if (i) throw new Error(`External key '${i}' contains invalid character '.'`);
	return n.replaceAll(zg, (s) => {
		const o = s.split(".");
		if (!Object.hasOwn(t, o.at(0))) return s;
		let c = t, u = "";
		for (const [a, l] of o.entries()) {
			if (c = c[l], $g(c) || typeof c == "string") {
				u = o.slice(a + 1).map((h) => `.${h}`).join(""), Xs(c) && k(c) === void 0 && ie(c, o.slice(0, a + 1).join("_"));
				break;
			}
			if (typeof c != "object" || c === null || a === o.length - 1) return Pe.warn("external-omitted", `During resolution, the external '${o.slice(0, a + 1).join(".")}' has been omitted. Only TGPU resources, 'use gpu' functions, primitives, and plain JS objects can be used as externals.`), s;
		}
		return e.resolve(c).value + u;
	});
}
var kg = class {
	[y] = !0;
	#e;
	constructor(e) {
		this.#e = e;
	}
	[Ae]() {
		return I(this.#e, _e, "runtime", !0);
	}
};
const wc = /* @__PURE__ */ new Set([
	`
`,
	"\v",
	"\f",
	"\r",
	"",
	"\u2028",
	"\u2029"
]), hf = /* @__PURE__ */ new Set([
	...wc,
	" ",
	"	",
	"‎",
	"‏"
]);
function Ag(e) {
	const { strippedCode: t, argRange: n } = Pg(e), r = new ff(t);
	r.consume("(");
	const i = [];
	for (; !r.isAt(")");) {
		const o = [];
		for (; r.isAt("@");) r.parseUntil(Yu, Hu), r.consume(")"), o.push(r.lastParsed);
		r.parseUntil(Cg);
		const c = r.lastParsed;
		let u;
		r.isAt(":") && (r.consume(":"), r.parseUntil(Og, Rg), u = r.lastParsed), i.push({
			identifier: c,
			attributes: o,
			type: u
		}), r.isAt(",") && r.consume(",");
	}
	r.consume(")");
	let s;
	if (r.isAt("->")) {
		r.consume("->");
		const o = [];
		for (; r.isAt("@");) r.parseUntil(Yu, Hu), r.consume(")"), o.push(r.lastParsed);
		s = {
			type: r.str.slice(r.pos),
			attributes: o
		};
	}
	return {
		args: i,
		ret: s,
		range: {
			begin: n[0],
			end: n[1]
		}
	};
}
function Pg(e) {
	const t = new ff(e);
	let n = "", r;
	for (; !t.isFinished();) {
		if (t.isAt(hf)) {
			t.advanceBy(1);
			continue;
		}
		if (t.isAt("//")) {
			t.consume("//"), t.parseUntil(wc), t.advanceBy(1);
			continue;
		}
		if (t.isAt("/*")) {
			t.parseUntil(Ug, Bg), t.consume("*/");
			continue;
		}
		if (t.isAt("{")) return {
			strippedCode: n,
			argRange: [r, t.pos]
		};
		t.isAt("(") && r === void 0 && (r = t.pos), r !== void 0 && (n += t.str[t.pos]), t.advanceBy(1);
	}
	throw new Error("Invalid wgsl code!");
}
var ff = class {
	str;
	#e;
	#t;
	constructor(e) {
		this.str = e, this.#t = 0;
	}
	get pos() {
		return this.#t;
	}
	get lastParsed() {
		if (this.#e === void 0) throw new Error("Parse was not called yet!");
		return this.str.slice(this.#e, this.pos);
	}
	isFinished() {
		return this.#t >= this.str.length;
	}
	isAt(e) {
		if (typeof e == "string") {
			for (let t = 0; t < e.length; t++) if (this.str[this.#t + t] !== e[t]) return !1;
			return !0;
		}
		for (const t of e) if (this.isAt(t)) return !0;
		return !1;
	}
	parseUntil(e, t) {
		this.#e = this.#t;
		let n = 0;
		for (; this.#t < this.str.length;) {
			if (t && this.isAt(t[0]) && (n += 1), t && this.isAt(t[1]) && (n -= 1), n === 0 && this.isAt(e)) return this.#t;
			this.#t += 1;
		}
		throw new Error("Reached the end of the string without finding a match!");
	}
	advanceBy(e) {
		this.#t += e;
	}
	consume(e) {
		if (!this.isAt(e)) throw new Error(`Expected '${e}' at position ${this.#t}, but found '${this.str.slice(this.#t, this.#t + e.length)}'`);
		this.advanceBy(e.length);
	}
};
const Yu = /* @__PURE__ */ new Set([")"]), Cg = /* @__PURE__ */ new Set([
	":",
	",",
	")"
]), Og = /* @__PURE__ */ new Set([",", ")"]), Ug = /* @__PURE__ */ new Set(["*/"]), Hu = ["(", ")"], Rg = ["<", ">"], Bg = ["/*", "*/"];
function Yi(e, t, n) {
	const r = {};
	return {
		[_t]: typeof e == "function" ? e : void 0,
		setExternals(i, s) {
			if (i === "userProvided" && "userProvided" in r) throw new Error("Cannot call '$uses' multiple times. If you wish to override dependencies, use slots or accessors instead.");
			if (r[i] = s, r.userProvided && r.pluginProvided) throw new Error("Cannot call '$uses' on functions whose metadata was provided by unplugin-typegpu.");
		},
		resolve(i, s, o, c) {
			let u = "";
			t === "compute" ? u = `@compute @workgroup_size(${n?.join(", ")}) ` : t === "vertex" ? u = "@vertex " : t === "fragment" && (u = "@fragment ");
			const a = i.makeUniqueIdentifier(k(this), "global");
			if (typeof e == "string") {
				if (!o) throw new Error("Explicit return type is required for string implementation");
				if (c) {
					for (const x of c.positionalArgs) {
						const b = to(x.schemaKey);
						if (!b.success) throw new Error(`Invalid argument name "${x.schemaKey}"${b.error ? `: ${b.error}` : ""}`);
						if (i.isIdentifierBanned(x.schemaKey)) throw new Error(`Invalid argument name "${x.schemaKey}", the identifier is a reserved keyword.`);
					}
					this.setExternals("args", { in: Object.fromEntries(c.positionalArgs.map((x) => [x.schemaKey, new kg(x.schemaKey)])) });
				}
				const w = lf(i, Wu(r), e);
				let g = "", v = "";
				if (t !== "normal" && c) {
					const { dataSchema: x, positionalArgs: b } = c, $ = [];
					x && Xu("in", w) && $.push(`in: ${i.resolve(x).value}`);
					for (const S of b) {
						const _ = S.schemaKey;
						Xu(_, w) && $.push(`${zi(S.type)}${_}: ${i.resolve(S.type).value}`);
					}
					const O = `(${$.join(", ")})`, F = Sr(o) ? zi(o) : "";
					g = `${O}${o !== at ? Be(o) ? ` -> ${i.resolve(o).value} ` : ` -> ${F !== "" ? F : "@location(0)"} ${i.resolve(o).value} ` : " "}`, v = w;
				} else {
					const x = Ag(w);
					if (x.args.length !== s.length) throw new Error(`WGSL implementation has ${x.args.length} arguments, while the shell has ${s.length} arguments.`);
					g = `(${x.args.map((b, $) => `${b.identifier}: ${Ku(i, `parameter ${b.identifier}`, b.type, s[$])}`).join(", ")})${o === at ? " " : ` -> ${Ku(i, "return type", x.ret?.type, o)} `}`, v = w.slice(x.range.end);
				}
				return i.addDeclaration(`${u}fn ${a}${g}${v}`, a), I(a, o, "runtime");
			}
			const l = Ba(e), h = l?.externals();
			h && this.setExternals("pluginProvided", h);
			const f = l?.ast;
			if (!f) throw new Error("Missing metadata for tgpu.fn function body (either missing 'use gpu' directive, or misconfigured `unplugin-typegpu`)");
			const p = f.params[1];
			p && p.type === "i" && t !== "normal" && this.setExternals("out", { [p.name]: Gt(o) });
			const { code: m, returnType: d } = i.resolveFunction({
				functionType: t,
				name: a,
				workgroupSize: n,
				argTypes: s,
				entryInput: c,
				params: f.params,
				returnType: o,
				body: f.body,
				externalMap: Wu(r)
			});
			return i.addDeclaration(m, a), I(a, d, "runtime");
		}
	};
}
function Xu(e, t) {
	return new RegExp(`\\b${e}\\b`).test(t);
}
function Ku(e, t, n, r) {
	const i = e.resolve(r).value.replace(/\s/g, "");
	if (!n) return i;
	const s = n.replace(/\s/g, "");
	if (s !== i) throw new Error(`Type mismatch between TGPU shell and WGSL code string: ${t}, JS type "${i}", WGSL type "${s}".`);
	return n;
}
function pf(e, ...t) {
	return Fg(e) ? Vg(e, ...t) : e;
}
function Fg(e) {
	return Array.isArray(e) && "raw" in e && Array.isArray(e.raw) && e.raw.every((t) => typeof t == "string");
}
function Vg(e, ...t) {
	return e.slice(1).reduce((n, r, i) => `${n}${t[i]}${r}`, e[0]);
}
function Re(e, t) {
	if (typeof e == "function") return mf(e, []);
	const n = e, r = {
		[y]: !0,
		argTypes: n,
		returnType: t ?? at
	};
	return Object.assign((s, ...o) => Ng(r, pf(s, ...o)), r);
}
function Lg(e) {
	return se(e) && e?.resourceType === "function";
}
function ia(e) {
	return se(e) && e?.resourceType === "generic-function";
}
function df([e, t]) {
	return `${k(e) ?? "<unnamed>"}=${t}`;
}
function Ng(e, t) {
	let n = [], r;
	ia(t) ? (n = t[en]?.pairs ?? [], r = t[y].inner) : r = t;
	const i = Yi(r, "normal"), s = {
		shell: e,
		resourceType: "function",
		[y]: { implementation: r },
		$uses(u) {
			return i.setExternals("userProvided", u), this;
		},
		[_t]: i,
		$name(u) {
			return ie(this, u), this;
		},
		with: Bn((u, a) => {
			const l = Bi(u) || Fi(u) ? u.slot : u;
			return sa(c, [[l, a]]);
		}),
		[Ae](u) {
			return typeof r == "string" && (Eg(r, e.argTypes, i), Ig(r, e.returnType, i)), i.resolve(u, e.argTypes, e.returnType);
		}
	}, o = A({
		name: void 0,
		noComptime: !0,
		signature: {
			argTypes: e.argTypes,
			returnType: e.returnType
		},
		normalImpl: (...u) => cy(() => {
			try {
				if (typeof r == "string") throw new Error("Cannot execute on the CPU functions constructed with raw WGSL");
				const a = u.map((h, f) => Qr(e.argTypes[f], h)), l = r(...a);
				return Qr(e.returnType, l);
			} catch (a) {
				throw a instanceof bu ? a.appendToTrace(c) : new bu(a, [c]);
			}
		}),
		codegenImpl: (u, a) => u.withResetIndentLevel(() => E`${u.resolve(c).value}(${a})`),
		sideEffects: !0
	}), c = Object.assign(o, s);
	return Object.defineProperty(c, "toString", { value() {
		return `fn:${k(i) ?? "<unnamed>"}`;
	} }), n.length > 0 ? sa(c, n) : c;
}
function sa(e, t) {
	const n = {
		resourceType: "function",
		shell: e.shell,
		[y]: { implementation: e[y].implementation },
		[en]: {
			inner: e,
			pairs: t
		},
		$uses(o) {
			return e.$uses(o), this;
		},
		$name(o) {
			return ie(this, o), this;
		},
		with: Bn((o, c) => {
			const u = Bi(o) || Fi(o) ? o.slot : o;
			return sa(e, [...t, [u, c]]);
		})
	}, r = A({
		name: void 0,
		noComptime: !0,
		signature: {
			argTypes: e.shell.argTypes,
			returnType: e.shell.returnType
		},
		normalImpl: e,
		codegenImpl: (o, c) => o.withResetIndentLevel(() => E`${o.resolve(i).value}(${c})`),
		sideEffects: !0
	}), i = Object.assign(r, n);
	Object.defineProperty(i, "toString", { value() {
		return `fn:${k(this) ?? "<unnamed>"}[${t.map(df).join(", ")}]`;
	} });
	const s = k(e);
	return s && ie(i, s), i;
}
function mf(e, t) {
	const n = {
		[y]: { inner: e },
		resourceType: "generic-function",
		[en]: t.length > 0 ? {
			inner: e,
			pairs: t
		} : void 0,
		$name(o) {
			return ie(this, o), k(e) || ie(e, o), this;
		},
		[Ae](o) {
			return o.resolve(e);
		},
		with(o, c) {
			const u = Bi(o) || Fi(o) ? o.slot : o;
			return mf(e, [...t, [u, c]]);
		}
	}, i = Object.assign((...o) => e(...o), n), s = k(e);
	return s && ie(i, s), Object.defineProperty(i, "toString", { value() {
		const o = k(i) ?? "<unnamed>";
		return t.length > 0 ? `fn*:${o}[${t.map(df).join(", ")}]` : `fn*:${o}`;
	} }), i;
}
const Dg = {
	block: 0,
	binaryExpr: 1,
	assignmentExpr: 2,
	logicalExpr: 3,
	unaryExpr: 4,
	numericLiteral: 5,
	call: 6,
	memberAccess: 7,
	indexAccess: 8,
	return: 10,
	if: 11,
	let: 12,
	const: 13,
	for: 14,
	while: 15,
	continue: 16,
	break: 17,
	forOf: 18,
	arrayExpr: 100,
	preUpdate: 101,
	postUpdate: 102,
	stringLiteral: 103,
	objectExpr: 104,
	conditionalExpr: 105,
	nullLiteral: 106
}, yi = {
	identifier: "i",
	destructuredObject: "d"
};
var yf = Xp({
	FuncParameterType: () => yi,
	NodeTypeCatalog: () => Dg
});
const Qn = Bn(((e, t) => {
	if (rr(e) && !e.attribs.every(th)) throw new Error("Arrays cannot hold decorated types other than @location. Wrap it in a struct instead, e.g. d.arrayOf(d.struct({ value: d.align(16, d.u32) }), n).");
	return t === void 0 ? Bn((n) => Qu(e, n)) : Qu(e, t);
})).$name("arrayOf");
function Qu(e, t) {
	const n = (r) => {
		if (r && r.length !== t) throw new Error(`Array schema of ${t} elements of type ${e.type} called with ${r.length} argument(s).`);
		return Array.from({ length: t }, (i, s) => Qr(e, r?.[s]));
	};
	if (Object.setPrototypeOf(n, Gg), Number.isNaN(le(e))) throw new Error("Cannot nest runtime sized arrays.");
	if (n.elementType = e, !Number.isInteger(t) || t < 0) throw new Error(`Cannot create array schema with invalid element count: ${t}.`);
	return n.elementCount = t, n;
}
const Gg = {
	[y]: !0,
	type: "array",
	toString() {
		return `arrayOf(${String(this.elementType)}, ${this.elementCount})`;
	}
}, xc = (e) => ({
	argTypes: [e],
	returnType: e
}), bc = (...e) => {
	const t = wt(e) ?? e;
	return {
		argTypes: t,
		returnType: t[0]
	};
}, be = (e) => (...t) => {
	const n = wt(t, e);
	if (!n) throw new Ke(t, e);
	return {
		argTypes: n,
		returnType: n[0]
	};
};
function gf(e) {
	return (t, ...n) => {
		let r = t;
		for (const i of n) r = e(r, i);
		return r;
	};
}
function wf(e) {
	return (t, [n, ...r]) => {
		let i = E`${n}`;
		for (const s of r) i = E`${e}(${i}, ${s})`;
		return i;
	};
}
const jg = [
	q,
	qe,
	br
], Ai = [
	ue,
	ke,
	J,
	it,
	$t,
	st
], xe = [...jg, ...Ai], Wg = [de, R], qg = [
	Ce,
	Ge,
	Ue,
	Ie,
	we,
	ze
], Fn = [...Wg, ...qg];
function Yg(e) {
	return Y(e, _n), Te(Math.abs, [e]);
}
const Hg = A({
	name: "abs",
	signature: xc,
	normalImpl: Yg,
	codegenImpl: (e, [t]) => E`abs(${t})`,
	sideEffects: !1
});
function Xg(e) {
	return Y(e, $e), Te(Math.acos, [e]);
}
const Kg = A({
	name: "acos",
	signature: be(xe),
	normalImpl: Xg,
	codegenImpl: (e, [t]) => E`acos(${t})`,
	sideEffects: !1
});
function Qg(e) {
	return Y(e, $e), Te(Math.acosh, [e]);
}
const Zg = A({
	name: "acosh",
	signature: be(xe),
	normalImpl: Qg,
	codegenImpl: (e, [t]) => E`acosh(${t})`,
	sideEffects: !1
});
function Jg(e) {
	return Y(e, $e), Te(Math.asin, [e]);
}
const ew = A({
	name: "asin",
	signature: be(xe),
	normalImpl: Jg,
	codegenImpl: (e, [t]) => E`asin(${t})`,
	sideEffects: !1
});
function tw(e) {
	return Y(e, $e), Te(Math.asinh, [e]);
}
const nw = A({
	name: "asinh",
	signature: be(xe),
	normalImpl: tw,
	codegenImpl: (e, [t]) => E`asinh(${t})`,
	sideEffects: !1
});
function rw(e) {
	return Y(e, $e), Te(Math.atan, [e]);
}
const iw = A({
	name: "atan",
	signature: be(xe),
	normalImpl: rw,
	codegenImpl: (e, [t]) => E`atan(${t})`,
	sideEffects: !1
});
function sw(e) {
	return Y(e, $e), Te(Math.atanh, [e]);
}
const ow = A({
	name: "atanh",
	signature: be(xe),
	normalImpl: sw,
	codegenImpl: (e, [t]) => E`atanh(${t})`,
	sideEffects: !1
});
function aw(e, t) {
	return Y([e, t], $e), je(e, t), Te(Math.atan2, [e, t]);
}
const cw = A({
	name: "atan2",
	signature: be(xe),
	normalImpl: aw,
	codegenImpl: (e, [t, n]) => E`atan2(${t}, ${n})`,
	sideEffects: !1
});
function uw(e) {
	return Y(e, $e), Te(Math.ceil, [e]);
}
const xf = A({
	name: "ceil",
	signature: be(xe),
	normalImpl: uw,
	codegenImpl: (e, [t]) => E`ceil(${t})`,
	sideEffects: !1
});
function lw(e, t, n) {
	return Y([
		e,
		t,
		n
	], _n), je(e, t, n), Te(Xh, [
		e,
		t,
		n
	]);
}
A({
	name: "clamp",
	signature: bc,
	normalImpl: lw,
	codegenImpl: (e, [t, n, r]) => E`clamp(${t}, ${n}, ${r})`,
	sideEffects: !1
});
function hw(e) {
	return Y(e, $e), Te(Math.cos, [e]);
}
const fw = A({
	name: "cos",
	signature: be(xe),
	normalImpl: hw,
	codegenImpl: (e, [t]) => E`cos(${t})`,
	sideEffects: !1
});
function pw(e) {
	return Y(e, $e), Te(Math.cosh, [e]);
}
const dw = A({
	name: "cosh",
	signature: be(xe),
	normalImpl: pw,
	codegenImpl: (e, [t]) => E`cosh(${t})`,
	sideEffects: !1
}), mw = A({
	name: "countLeadingZeros",
	signature: be(Fn),
	normalImpl: "CPU implementation for countLeadingZeros not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t]) => E`countLeadingZeros(${t})`,
	sideEffects: !1
});
A({
	name: "countOneBits",
	signature: be(Fn),
	normalImpl: "CPU implementation for countOneBits not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t]) => E`countOneBits(${t})`,
	sideEffects: !1
});
A({
	name: "countTrailingZeros",
	signature: be(Fn),
	normalImpl: "CPU implementation for countTrailingZeros not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t]) => E`countTrailingZeros(${t})`,
	sideEffects: !1
});
A({
	name: "cross",
	signature: be([ke, $t]),
	normalImpl: (e, t) => (Y([e, t], lg), je(e, t), Ot.cross[e.kind](e, t)),
	codegenImpl: (e, [t, n]) => E`cross(${t}, ${n})`,
	sideEffects: !1
});
function yw(e) {
	if (Y(e, $e), typeof e == "number") return e * 180 / Math.PI;
	throw new Sn("CPU implementation for degrees on vectors not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues");
}
A({
	name: "degrees",
	signature: be(xe),
	normalImpl: yw,
	codegenImpl: (e, [t]) => E`degrees(${t})`,
	sideEffects: !1
});
A({
	name: "determinant",
	signature: (e) => {
		if (!(e.type === "mat2x2f" || e.type === "mat3x3f" || e.type === "mat4x4f")) throw new Ke([e], [
			Ln,
			Nn,
			ct
		]);
		return {
			argTypes: [e],
			returnType: q
		};
	},
	normalImpl: "CPU implementation for determinant not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t]) => E`determinant(${t})`,
	sideEffects: !1
});
function gw(e, t) {
	return Y([e, t], $e), je(e, t), typeof e == "number" && typeof t == "number" ? Math.abs(e - t) : bf(ki(e, t));
}
A({
	name: "distance",
	signature: (...e) => {
		const t = wt(e, xe);
		if (!t) throw new Ke(e, xe);
		return {
			argTypes: t,
			returnType: Ra(t[0]) ? qe : q
		};
	},
	normalImpl: gw,
	codegenImpl: (e, [t, n]) => E`distance(${t}, ${n})`,
	sideEffects: !1
});
const ww = A({
	name: "dot",
	signature: (...e) => ({
		argTypes: e,
		returnType: e[0].primitive
	}),
	normalImpl: (e, t) => (Y([e, t], _n, !0), je(e, t), Ot.dot[e.kind](e, t)),
	codegenImpl: (e, [t, n]) => E`dot(${t}, ${n})`,
	sideEffects: !1
});
A({
	name: "dot4U8Packed",
	signature: {
		argTypes: [R, R],
		returnType: R
	},
	normalImpl: "CPU implementation for dot4U8Packed not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t, n]) => E`dot4U8Packed(${t}, ${n})`,
	sideEffects: !1
});
A({
	name: "dot4I8Packed",
	signature: {
		argTypes: [R, R],
		returnType: de
	},
	normalImpl: "CPU implementation for dot4I8Packed not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t, n]) => E`dot4I8Packed(${t}, ${n})`,
	sideEffects: !1
});
function xw(e) {
	return Y(e, $e), Te(Math.exp, [e]);
}
const bw = A({
	name: "exp",
	signature: be(xe),
	normalImpl: xw,
	codegenImpl: (e, [t]) => E`exp(${t})`,
	sideEffects: !1
});
function vw(e) {
	return Y(e, $e), Te((t) => 2 ** t, [e]);
}
A({
	name: "exp2",
	signature: be(xe),
	normalImpl: vw,
	codegenImpl: (e, [t]) => E`exp2(${t})`,
	sideEffects: !1
});
A({
	name: "extractBits",
	signature: (e, t, n) => {
		const r = wt([e], Fn)?.[0];
		if (!r) throw new Ke([e], Fn);
		return {
			argTypes: [
				r,
				R,
				R
			],
			returnType: r
		};
	},
	normalImpl: "CPU implementation for extractBits not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t, n, r]) => E`extractBits(${t}, ${n}, ${r})`,
	sideEffects: !1
});
A({
	name: "faceForward",
	signature: be(Ai),
	normalImpl: "CPU implementation for faceForward not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t, n, r]) => E`faceForward(${t}, ${n}, ${r})`,
	sideEffects: !1
});
A({
	name: "firstLeadingBit",
	signature: xc,
	normalImpl: "CPU implementation for firstLeadingBit not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t]) => E`firstLeadingBit(${t})`,
	sideEffects: !1
});
A({
	name: "firstTrailingBit",
	signature: be(Fn),
	normalImpl: "CPU implementation for firstTrailingBit not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t]) => E`firstTrailingBit(${t})`,
	sideEffects: !1
});
function Sw(e) {
	return Y(e, $e), Te(Math.floor, [e]);
}
const Tw = A({
	name: "floor",
	signature: be(xe),
	normalImpl: Sw,
	codegenImpl: (e, [t]) => E`floor(${t})`,
	sideEffects: !1
});
function _w(e, t, n) {
	if (Y([
		e,
		t,
		n
	], $e), je(e, t, n), typeof e == "number") return e * t + n;
	throw new Sn("CPU implementation for fma on vectors not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues");
}
A({
	name: "fma",
	signature: be(xe),
	normalImpl: _w,
	codegenImpl: (e, [t, n, r]) => E`fma(${t}, ${n}, ${r})`,
	sideEffects: !1
});
function $w(e) {
	return Y(e, $e), Te((t) => t - Math.floor(t), [e]);
}
A({
	name: "fract",
	signature: be(xe),
	normalImpl: $w,
	codegenImpl: (e, [t]) => E`fract(${t})`,
	sideEffects: !1
});
const Ew = {
	f32: lt({
		fract: q,
		exp: de
	}),
	f16: lt({
		fract: qe,
		exp: de
	}),
	abstractFloat: lt({
		fract: br,
		exp: Ni
	}),
	vec2f: lt({
		fract: ue,
		exp: Ce
	}),
	vec3f: lt({
		fract: ke,
		exp: Ge
	}),
	vec4f: lt({
		fract: J,
		exp: Ue
	}),
	vec2h: lt({
		fract: it,
		exp: Ce
	}),
	vec3h: lt({
		fract: $t,
		exp: Ge
	}),
	vec4h: lt({
		fract: st,
		exp: Ue
	})
};
A({
	name: "frexp",
	normalImpl: "CPU implementation for frexp not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	signature: (e) => {
		const t = Ew[e.type];
		if (!t) throw new Ke([e], xe);
		return {
			argTypes: [e],
			returnType: t
		};
	},
	codegenImpl: (e, [t]) => E`frexp(${t})`,
	sideEffects: !1
});
A({
	name: "insertBits",
	signature: (e, t, n, r) => {
		const i = wt([e, t], Fn);
		if (!i) throw new Ke([e, t], Fn);
		return {
			argTypes: [
				...i,
				R,
				R
			],
			returnType: i[0]
		};
	},
	normalImpl: "CPU implementation for insertBits not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t, n, r, i]) => E`insertBits(${t}, ${n}, ${r}, ${i})`,
	sideEffects: !1
});
function Iw(e) {
	if (Y(e, $e), typeof e == "number") return 1 / Math.sqrt(e);
	throw new Sn("CPU implementation for inverseSqrt on vectors not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues");
}
A({
	name: "inverseSqrt",
	signature: be(xe),
	normalImpl: Iw,
	codegenImpl: (e, [t]) => e.gen.emitCall("inverseSqrt", [], [t]),
	sideEffects: !1
});
A({
	name: "ldexp",
	signature: (e, t) => {
		switch (e.type) {
			case "abstractFloat": return {
				argTypes: [e, Ni],
				returnType: e
			};
			case "f32":
			case "f16": return {
				argTypes: [e, de],
				returnType: e
			};
			case "vec2f":
			case "vec2h": return {
				argTypes: [e, Ce],
				returnType: e
			};
			case "vec3f":
			case "vec3h": return {
				argTypes: [e, Ge],
				returnType: e
			};
			case "vec4f":
			case "vec4h": return {
				argTypes: [e, Ue],
				returnType: e
			};
			default: throw new Error(`Unsupported data type for ldexp: ${e.type}. Supported types are abstractFloat, f32, f16, vec2f, vec2h, vec3f, vec3h, vec4f, vec4h.`);
		}
	},
	normalImpl: "CPU implementation for ldexp not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t, n]) => E`ldexp(${t}, ${n})`,
	sideEffects: !1
});
function Mw(e) {
	return Y(e, $e), typeof e == "number" ? Math.abs(e) : Ot.length[e.kind](e);
}
const bf = A({
	name: "length",
	signature: (e) => {
		const t = wt([e], xe);
		if (!t) throw new Ke([e], xe);
		return {
			argTypes: t,
			returnType: Ra(t[0]) ? qe : q
		};
	},
	normalImpl: Mw,
	codegenImpl: (e, [t]) => E`length(${t})`,
	sideEffects: !1
});
function zw(e) {
	return Y(e, $e), Te(Math.log, [e]);
}
const kw = A({
	name: "log",
	signature: be(xe),
	normalImpl: zw,
	codegenImpl: (e, [t]) => E`log(${t})`,
	sideEffects: !1
});
function Aw(e) {
	return Y(e, $e), Te(Math.log2, [e]);
}
const Pw = A({
	name: "log2",
	signature: be(xe),
	normalImpl: Aw,
	codegenImpl: (e, [t]) => E`log2(${t})`,
	sideEffects: !1
});
function Cw(e, t) {
	return Y([e, t], _n), je(e, t), Te(Math.max, [e, t]);
}
const Ow = A({
	name: "max",
	signature: bc,
	normalImpl: gf(Cw),
	codegenImpl: wf("max"),
	sideEffects: !1
});
function Uw(e, t) {
	return Y([e, t], _n), je(e, t), Te(Math.min, [e, t]);
}
const Rw = A({
	name: "min",
	signature: bc,
	normalImpl: gf(Uw),
	codegenImpl: wf("min"),
	sideEffects: !1
});
function Bw(e, t, n) {
	return Y([
		e,
		t,
		n
	], $e), typeof n == "number" ? je(e, t) : je(e, t, n), Te((r, i, s) => r * (1 - s) + i * s, [e, ...io([t, n])]);
}
A({
	name: "mix",
	signature: (e, t, n) => {
		if (e.type.startsWith("vec") && !n.type.startsWith("vec")) {
			const i = wt([n], [e.primitive]);
			if (!i) throw new Ke([n], [e.primitive]);
			return {
				argTypes: [
					e,
					t,
					i[0]
				],
				returnType: e
			};
		}
		const r = wt([
			e,
			t,
			n
		], xe);
		if (!r) throw new Ke([
			e,
			t,
			n
		], xe);
		return {
			argTypes: r,
			returnType: r[0]
		};
	},
	normalImpl: Bw,
	codegenImpl: (e, [t, n, r]) => E`mix(${t}, ${n}, ${r})`,
	sideEffects: !1
});
const Fw = {
	f32: lt({
		fract: q,
		whole: q
	}),
	f16: lt({
		fract: qe,
		whole: qe
	}),
	abstractFloat: lt({
		fract: br,
		whole: br
	}),
	vec2f: lt({
		fract: ue,
		whole: ue
	}),
	vec3f: lt({
		fract: ke,
		whole: ke
	}),
	vec4f: lt({
		fract: J,
		whole: J
	}),
	vec2h: lt({
		fract: it,
		whole: it
	}),
	vec3h: lt({
		fract: $t,
		whole: $t
	}),
	vec4h: lt({
		fract: st,
		whole: st
	})
};
A({
	name: "modf",
	signature: (e) => {
		const t = Fw[e.type];
		if (!t) throw new Error(`Unsupported data type for modf: ${e.type}. Supported types are f32, f16, abstractFloat, vec2f, vec3f, vec4f, vec2h, vec3h, vec4h.`);
		return {
			argTypes: [e],
			returnType: t
		};
	},
	normalImpl: "CPU implementation for modf not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t]) => E`modf(${t})`,
	sideEffects: !1
});
A({
	name: "normalize",
	signature: be(Ai),
	normalImpl: (e) => {
		Y(e, $e);
		const t = bf(e);
		return Te((n) => n / t, [e]);
	},
	codegenImpl: (e, [t]) => E`normalize(${t})`,
	sideEffects: !1
});
function Vw(e, t) {
	return Y([e, t], $e), je(e, t), Te((n, r) => n ** r, [e, t]);
}
const oa = A({
	name: "pow",
	signature: be(xe),
	normalImpl: Vw,
	codegenImpl: (e, [t, n]) => E`pow(${t}, ${n})`,
	sideEffects: !1
});
A({
	name: "quantizeToF16",
	signature: (e) => {
		const t = [
			ue,
			ke,
			J,
			q
		], n = wt([e], t)?.[0];
		if (!n) throw new Ke([e], t);
		return {
			argTypes: [n],
			returnType: n
		};
	},
	normalImpl: "CPU implementation for quantizeToF16 not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t]) => E`quantizeToF16(${t})`,
	sideEffects: !1
});
function Lw(e) {
	if (Y(e, $e), typeof e == "number") return e * Math.PI / 180;
	throw new Sn("CPU implementation for radians on vectors not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues");
}
A({
	name: "radians",
	signature: be(xe),
	normalImpl: Lw,
	codegenImpl: (e, [t]) => E`radians(${t})`,
	sideEffects: !1
});
A({
	name: "reflect",
	signature: (...e) => {
		const t = wt(e, Ai);
		if (!t) throw new Ke(e, Ai);
		return {
			argTypes: t,
			returnType: t[0]
		};
	},
	normalImpl: (e, t) => (Y([e, t], $e, !0), je(e, t), ki(e, Ns(2 * ww(t, e), t))),
	codegenImpl: (e, [t, n]) => E`reflect(${t}, ${n})`,
	sideEffects: !1
});
A({
	name: "refract",
	normalImpl: "CPU implementation for refract not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t, n, r]) => E`refract(${t}, ${n}, ${r})`,
	signature: (e, t, n) => ({
		argTypes: [
			e,
			t,
			Ra(e) ? qe : q
		],
		returnType: e
	}),
	sideEffects: !1
});
A({
	name: "reverseBits",
	signature: be(Fn),
	normalImpl: "CPU implementation for reverseBits not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t]) => E`reverseBits(${t})`,
	sideEffects: !1
});
function Nw(e) {
	if (Y(e, $e), typeof e == "number") {
		const t = Math.floor(e);
		return e === t + .5 ? t % 2 === 0 ? t : t + 1 : Math.round(e);
	}
	throw new Sn("CPU implementation for round on vectors not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues");
}
A({
	name: "round",
	signature: be(xe),
	normalImpl: Nw,
	codegenImpl: (e, [t]) => E`round(${t})`,
	sideEffects: !1
});
function Dw(e) {
	if (Y(e, $e), typeof e == "number") return Math.max(0, Math.min(1, e));
	throw new Sn("CPU implementation for saturate on vectors not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues");
}
A({
	name: "saturate",
	signature: be(xe),
	normalImpl: Dw,
	codegenImpl: (e, [t]) => e.gen.emitCall("saturate", [], [t]),
	sideEffects: !1
});
function Gw(e) {
	return Y(e, mc), Te(Math.sign, [e]);
}
const jw = A({
	name: "sign",
	signature: (e) => {
		const t = [
			...xe,
			de,
			Ce,
			Ge,
			Ue
		], n = wt([e], t)?.[0];
		if (!n) throw new Ke([e], t);
		return {
			argTypes: [n],
			returnType: n
		};
	},
	normalImpl: Gw,
	codegenImpl: (e, [t]) => E`sign(${t})`,
	sideEffects: !1
});
function Ww(e) {
	return Y(e, $e), Te(Math.sin, [e]);
}
const qw = A({
	name: "sin",
	signature: be(xe),
	normalImpl: Ww,
	codegenImpl: (e, [t]) => E`sin(${t})`,
	sideEffects: !1
});
function Yw(e) {
	return Y(e, $e), Te(Math.sinh, [e]);
}
const Hw = A({
	name: "sinh",
	signature: be(xe),
	normalImpl: Yw,
	codegenImpl: (e, [t]) => E`sinh(${t})`,
	sideEffects: !1
});
function Xw(e, t, n) {
	return Y([
		e,
		t,
		n
	], $e), je(e, t, n), Te(ig, [
		e,
		t,
		n
	]);
}
A({
	name: "smoothstep",
	signature: be(xe),
	normalImpl: Xw,
	codegenImpl: (e, [t, n, r]) => E`smoothstep(${t}, ${n}, ${r})`,
	sideEffects: !1
});
function Kw(e) {
	return Y(e, $e), Te(Math.sqrt, [e]);
}
const Qw = A({
	name: "sqrt",
	signature: be(xe),
	normalImpl: Kw,
	codegenImpl: (e, [t]) => E`sqrt(${t})`,
	sideEffects: !1
});
function Zw(e, t) {
	if (Y([e, t], $e), je(e, t), typeof e == "number") return e <= t ? 1 : 0;
	throw new Sn("CPU implementation for step on vectors not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues");
}
A({
	name: "step",
	signature: be(xe),
	normalImpl: Zw,
	codegenImpl: (e, [t, n]) => E`step(${t}, ${n})`,
	sideEffects: !1
});
function Jw(e) {
	if (Y(e, $e), typeof e == "number") return Math.tan(e);
	throw new Sn("CPU implementation for tan on vectors not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues");
}
const ex = A({
	name: "tan",
	signature: be(xe),
	normalImpl: Jw,
	codegenImpl: (e, [t]) => E`tan(${t})`,
	sideEffects: !1
});
function tx(e) {
	return Y(e, $e), Te(Math.tanh, [e]);
}
const nx = A({
	name: "tanh",
	signature: be(xe),
	normalImpl: tx,
	codegenImpl: (e, [t]) => E`tanh(${t})`,
	sideEffects: !1
});
function rx(e) {
	Y(e, Jh);
	const t = Hs(e)(), n = e.columns, r = t.columns;
	if (n.length === 2) r[0][0] = n[0][0], r[0][1] = n[1][0], r[1][0] = n[0][1], r[1][1] = n[1][1];
	else if (n.length === 3) {
		r[0][0] = n[0][0], r[0][1] = n[1][0], r[0][2] = n[2][0], r[1][0] = n[0][1], r[1][1] = n[1][1], r[1][2] = n[2][1];
		const i = r[2];
		i[0] = n[0][2], i[1] = n[1][2], i[2] = n[2][2];
	} else if (n.length === 4) {
		r[0][0] = n[0][0], r[0][1] = n[1][0], r[0][2] = n[2][0], r[0][3] = n[3][0], r[1][0] = n[0][1], r[1][1] = n[1][1], r[1][2] = n[2][1], r[1][3] = n[3][1];
		const i = r[2];
		i[0] = n[0][2], i[1] = n[1][2], i[2] = n[2][2], i[3] = n[3][2];
		const s = r[3];
		s[0] = n[0][3], s[1] = n[1][3], s[2] = n[2][3], s[3] = n[3][3];
	} else Mi(n, "std/numeric.ts#cpuTranspose");
	return t;
}
A({
	name: "transpose",
	signature: xc,
	normalImpl: rx,
	codegenImpl: (e, [t]) => E`transpose(${t})`,
	sideEffects: !1
});
const ix = A({
	name: "trunc",
	signature: be(xe),
	normalImpl: "CPU implementation for trunc not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
	codegenImpl: (e, [t]) => E`trunc(${t})`,
	sideEffects: !1
});
function sx(e, t) {
	if (typeof e != "number" || typeof t != "number") throw new Error("std.intdiv called with invalid arguments.");
	return Math.trunc(Math.trunc(e) / Math.trunc(t));
}
A({
	name: "intdiv",
	signature: (e, t) => {
		const n = wt([e, t], [R, de]);
		if (!n) throw new Ke([e, t], [
			R,
			de,
			Ni
		]);
		return {
			argTypes: n,
			returnType: n[0]
		};
	},
	normalImpl: sx,
	codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "/", n),
	sideEffects: !1
});
function Ds(e) {
	return Ct(e) || tn(e) ? Hs(e)(e) : Array.isArray(e) ? e.map(Ds) : typeof e == "object" && e !== null ? Object.fromEntries(Object.entries(e).map(([t, n]) => [t, Ds(n)])) : e;
}
A({
	name: "copy",
	signature: (e) => ({
		argTypes: [e],
		returnType: e
	}),
	normalImpl: Ds,
	codegenImpl(e, [t]) {
		return E`${t}`;
	},
	sideEffects: !1
});
function ui(e) {
	return e.type.includes("2") ? Lt : e.type.includes("3") ? Nt : Dt;
}
const ox = A({
	name: "allEq",
	signature: (...e) => ({
		argTypes: e,
		returnType: he
	}),
	normalImpl: (e, t) => Sc(Hi(e, t)),
	codegenImpl: (e, [t, n]) => E`all(${t} == ${n})`,
	sideEffects: !1
}), Hi = (e, t) => (Y([e, t], ef), je(e, t), Wi((n, r) => n === r, [e, t])), ax = A({
	name: "eq",
	signature: (...e) => ({
		argTypes: e,
		returnType: ui(e[0])
	}),
	normalImpl: Hi,
	codegenImpl: (e, [t, n]) => E`(${t} == ${n})`,
	sideEffects: !1
}), cx = A({
	name: "ne",
	signature: (...e) => ({
		argTypes: e,
		returnType: ui(e[0])
	}),
	normalImpl: (e, t) => Un(Hi(e, t)),
	codegenImpl: (e, [t, n]) => E`(${t} != ${n})`,
	sideEffects: !1
}), oo = (e, t) => (Y([e, t], _n), je(e, t), Wi((n, r) => n < r, [e, t])), ux = A({
	name: "lt",
	signature: (...e) => ({
		argTypes: e,
		returnType: ui(e[0])
	}),
	normalImpl: oo,
	codegenImpl: (e, [t, n]) => E`(${t} < ${n})`,
	sideEffects: !1
}), lx = A({
	name: "le",
	signature: (...e) => ({
		argTypes: e,
		returnType: ui(e[0])
	}),
	normalImpl: (e, t) => vc(oo(e, t), Hi(e, t)),
	codegenImpl: (e, [t, n]) => E`(${t} <= ${n})`,
	sideEffects: !1
}), hx = A({
	name: "gt",
	signature: (...e) => ({
		argTypes: e,
		returnType: ui(e[0])
	}),
	normalImpl: (e, t) => vf(Un(oo(e, t)), Un(Hi(e, t))),
	codegenImpl: (e, [t, n]) => E`(${t} > ${n})`,
	sideEffects: !1
}), fx = A({
	name: "ge",
	signature: (...e) => ({
		argTypes: e,
		returnType: ui(e[0])
	}),
	normalImpl: (e, t) => Un(oo(e, t)),
	codegenImpl: (e, [t, n]) => E`(${t} >= ${n})`,
	sideEffects: !1
});
function Un(e) {
	return Y(e, qi), Wi((t) => !t, [e]);
}
const px = A({
	name: "not",
	signature: (e) => {
		if (!Xn(e) && !Ua(e)) throw new Ke([e], [
			he,
			Lt,
			Nt,
			Dt
		]);
		return {
			argTypes: [e],
			returnType: e
		};
	},
	normalImpl: Un,
	codegenImpl: (e, [t]) => E`!(${t})`,
	sideEffects: !1
}), vc = (e, t) => (Y([e, t], qi), je(e, t), Wi((n, r) => n || r, [e, t]));
A({
	name: "or",
	signature: (...e) => ({
		argTypes: e,
		returnType: e[0]
	}),
	normalImpl: vc,
	codegenImpl: (e, [t, n]) => E`(${t} | ${n})`,
	sideEffects: !1
});
const vf = (e, t) => Un(vc(Un(e), Un(t)));
A({
	name: "and",
	signature: (...e) => ({
		argTypes: e,
		returnType: e[0]
	}),
	normalImpl: vf,
	codegenImpl: (e, [t, n]) => E`(${t} & ${n})`,
	sideEffects: !1
});
const Sc = (e) => (Y(e, qi), typeof e == "boolean" ? e : Ot.all[e.kind](e)), dx = A({
	name: "all",
	signature: (...e) => ({
		argTypes: e,
		returnType: he
	}),
	normalImpl: Sc,
	codegenImpl: (e, [t]) => E`all(${t})`,
	sideEffects: !1
});
A({
	name: "any",
	signature: (...e) => ({
		argTypes: e,
		returnType: he
	}),
	normalImpl: (e) => !Sc(Un(e)),
	codegenImpl: (e, [t]) => E`any(${t})`,
	sideEffects: !1
});
A({
	name: "isCloseTo",
	signature: (...e) => ({
		argTypes: e,
		returnType: he
	}),
	normalImpl: (e, t, n = .01) => {
		Y([e, t], $e), je(e, t);
		const r = Wi((i, s) => Math.abs(i - s) < n, [e, t]);
		return typeof r == "boolean" ? r : dx(r);
	},
	codegenImpl: (e, [t, n, r = I(.01, q, "constant", !1)]) => mi(t) && mi(n) ? E`(abs(f32(${t}) - f32(${n})) <= ${r})` : !mi(t) && !mi(n) ? E`all(abs(${t} - ${n}) <= (${t} - ${t}) + ${r})` : "false",
	sideEffects: !1
});
function mx(e, t, n) {
	if (Y([e, t], ef), je(e, t), Y(n, qi), typeof n == "boolean") return Ds(n ? t : e);
	if (!Ct(e) || e.length !== n.length) throw new G(`Select shape '(${qt(e)}, ${qt(t)}, ${qt(n)})' is invalid.`);
	return Te((r, i, s) => s ? i : r, [
		e,
		t,
		n
	]);
}
const Ss = [
	q,
	qe,
	de,
	R,
	he,
	ue,
	ke,
	J,
	it,
	$t,
	st,
	Ce,
	Ge,
	Ue,
	Ie,
	we,
	ze,
	Lt,
	Nt,
	Dt
];
A({
	name: "select",
	signature: (e, t, n) => {
		const [r, i] = wt([e, t], Ss) ?? [e, t];
		return {
			argTypes: [
				r,
				i,
				n
			],
			returnType: r
		};
	},
	normalImpl: mx,
	codegenImpl: (e, [t, n, r]) => {
		const i = e.gen.emitCall("select", [], [
			t,
			n,
			r
		]);
		if (!Ss.includes(t.dataType) || !Ss.includes(n.dataType)) throw new Error(`'${i}' is invalid, std.select requires both branches to be either scalars or vectors.`);
		if (t.dataType !== n.dataType) {
			const s = e.resolve(t.dataType), o = e.resolve(n.dataType);
			throw new Error(`'${i}' is invalid, std.select requires both branches to be the same type, got [${s.value}, ${o.value}].`);
		}
		return i;
	},
	sideEffects: !1
});
function Sf() {
	return {
		[y]: {},
		type: "sampler",
		[si]: void 0
	};
}
function Tf() {
	return {
		[y]: {},
		type: "sampler_comparison",
		[si]: void 0
	};
}
function yx(e) {
	return !!e[y] && e.type === "sampler";
}
function gx(e) {
	return !!e[y] && e.type === "sampler_comparison";
}
function wx(e) {
	if ("multisampled" in e) {
		if (e.multisampled) {
			if (e.dimension === "2d") return vx(e.sampleType);
			throw new Error(`Multisampled textures only support '2d' dimension, got '${e.dimension}'`);
		}
		switch (e.dimension) {
			case "1d": return xx(e.sampleType);
			case "2d": return bx(e.sampleType);
			case "2d-array": return Sx(e.sampleType);
			case "3d": return $x(e.sampleType);
			case "cube": return Tx(e.sampleType);
			case "cube-array": return _x(e.sampleType);
			default: throw new Error(`Unsupported texture dimension: '${e.dimension}'`);
		}
	}
	if (!("access" in e)) throw new Error("Descriptor is neither a sampled nor a storage texture");
	switch (e.dimension) {
		case "1d": return Ex(e.format, e.access);
		case "2d": return Ix(e.format, e.access);
		case "2d-array": return Mx(e.format, e.access);
		case "3d": return zx(e.format, e.access);
		default: throw new Error(`Unsupported storage texture dimension: '${e.dimension}'`);
	}
}
function Er(e, t) {
	const n = e.startsWith("texture_depth") ? [
		"depth",
		"float",
		"unfilterable-float"
	] : t.sampleType.type === "i32" ? ["sint"] : t.sampleType.type === "u32" ? ["uint"] : ["float", "unfilterable-float"];
	return {
		[y]: {},
		[si]: void 0,
		type: e,
		bindingSampleType: n,
		...t
	};
}
function ao(e, t) {
	return {
		[y]: {},
		[si]: void 0,
		type: e,
		...t
	};
}
const Zu = /* @__PURE__ */ new Map(), Xi = {
	"write-only": "write",
	"read-only": "read",
	"read-write": "read_write"
};
function Xt(e, t) {
	let n = Zu.get(e);
	return n || (n = t(), Zu.set(e, n)), n;
}
function xx(e) {
	const t = e || q;
	return Xt(`texture_1d<${t.type}>`, () => Er("texture_1d", {
		dimension: "1d",
		sampleType: t,
		multisampled: !1
	}));
}
function bx(e) {
	const t = e || q;
	return Xt(`texture_2d<${t.type}>`, () => Er("texture_2d", {
		dimension: "2d",
		sampleType: t,
		multisampled: !1
	}));
}
function vx(e) {
	const t = e || q;
	return Xt(`texture_multisampled_2d<${t.type}>`, () => Er("texture_multisampled_2d", {
		dimension: "2d",
		sampleType: t,
		multisampled: !0
	}));
}
function Sx(e) {
	const t = e || q;
	return Xt(`texture_2d_array<${t.type}>`, () => Er("texture_2d_array", {
		dimension: "2d-array",
		sampleType: t,
		multisampled: !1
	}));
}
function Tx(e) {
	const t = e || q;
	return Xt(`texture_cube<${t.type}>`, () => Er("texture_cube", {
		dimension: "cube",
		sampleType: t,
		multisampled: !1
	}));
}
function _x(e) {
	const t = e || q;
	return Xt(`texture_cube_array<${t.type}>`, () => Er("texture_cube_array", {
		dimension: "cube-array",
		sampleType: t,
		multisampled: !1
	}));
}
function $x(e) {
	const t = e || q;
	return Xt(`texture_3d<${t.type}>`, () => Er("texture_3d", {
		dimension: "3d",
		sampleType: t,
		multisampled: !1
	}));
}
function Ex(e, t) {
	const n = t || "write-only";
	return Xt(`texture_storage_1d<${e}, ${Xi[n]}>`, () => ao("texture_storage_1d", {
		dimension: "1d",
		format: e,
		access: n
	}));
}
function Ix(e, t) {
	const n = t || "write-only";
	return Xt(`texture_storage_2d<${e}, ${Xi[n]}>`, () => ao("texture_storage_2d", {
		dimension: "2d",
		format: e,
		access: n
	}));
}
function Mx(e, t) {
	const n = t || "write-only";
	return Xt(`texture_storage_2d_array<${e}, ${Xi[n]}>`, () => ao("texture_storage_2d_array", {
		dimension: "2d-array",
		format: e,
		access: n
	}));
}
function zx(e, t) {
	const n = t || "write-only";
	return Xt(`texture_storage_3d<${e}, ${Xi[n]}>`, () => ao("texture_storage_3d", {
		dimension: "3d",
		format: e,
		access: n
	}));
}
function kx() {
	return Xt("texture_external", () => ({
		[y]: {},
		[si]: void 0,
		type: "texture_external",
		dimension: "2d"
	}));
}
function Ax(e) {
	return !!e[y] && typeof e.multisampled == "boolean";
}
function Ts(e) {
	return !!e[y] && typeof e.format == "string" && typeof e.access == "string";
}
function co(e) {
	return typeof e?.format == "string";
}
function Px(e, t) {
	const n = [];
	if (Qs(e)) {
		if (!co(t)) throw new Error("Shader expected a single attribute, not a record of attributes to be passed in.");
		return n.push(t._layout), {
			usedVertexLayouts: n,
			bufferDefinitions: [{
				arrayStride: t._layout.stride,
				stepMode: t._layout.stepMode,
				attributes: [{
					format: t.format,
					offset: t.offset,
					shaderLocation: xr(e) ?? 0
				}]
			}]
		};
	}
	const r = [], i = /* @__PURE__ */ new WeakMap();
	let s = 0;
	for (const [o, c] of Object.entries(e)) {
		if (vn(c)) continue;
		const u = t[o];
		if (!u) throw new Error(`An attribute by the name of '${o}' was not provided to the shader.`);
		const a = u._layout;
		let l = i.get(a);
		l || (n.push(a), l = [], r.push({
			arrayStride: a.stride,
			stepMode: a.stepMode,
			attributes: l
		}), i.set(a, l)), s = xr(c) ?? s, l.push({
			format: u.format,
			offset: u.offset,
			shaderLocation: s++
		});
	}
	return {
		usedVertexLayouts: n,
		bufferDefinitions: r
	};
}
const Cx = [
	"bool",
	"f32",
	"f16",
	"i32",
	"u32",
	"vec2f",
	"vec3f",
	"vec4f",
	"vec2h",
	"vec3h",
	"vec4h",
	"vec2i",
	"vec3i",
	"vec4i",
	"vec2u",
	"vec3u",
	"vec4u",
	"vec2<bool>",
	"vec3<bool>",
	"vec4<bool>",
	"mat2x2f",
	"mat3x3f",
	"mat4x4f",
	"texture_external"
];
function Ox(e) {
	return Cx.includes(e.type);
}
function aa(e, [t, n]) {
	return `  ${zi(n)}${t}: ${e.resolve(n).value},
`;
}
function Ux(e, t) {
	if (t[y].isAbstruct) throw new Error("Cannot resolve abstract struct types to WGSL.");
	const n = e.makeUniqueIdentifier(k(t), "global");
	return e.addDeclaration(`struct ${n} {
${Object.entries(t.propTypes).map((r) => aa(e, r)).join("")}}`, n), n;
}
function Rx(e, t) {
	const n = e.makeUniqueIdentifier(k(t), "global");
	return e.addDeclaration(`struct ${n} {
${Object.entries(t.propTypes).map((r) => co(r[1]) ? aa(e, [r[0], Rn[r[1].format]]) : aa(e, r)).join("")}
}`, n), n;
}
function Bx(e, t) {
	const n = e.resolve(t.elementType).value;
	return t.elementCount === 0 ? `array<${n}>` : `array<${n}, ${t.elementCount}>`;
}
function Fx(e, t) {
	const n = e.resolve(co(t.elementType) ? Rn[t.elementType.format] : t.elementType).value;
	return t.elementCount === 0 ? `array<${n}>` : `array<${n}, ${t.elementCount}>`;
}
function _f(e, t) {
	if (Ks(t)) return t.type === "unstruct" ? Rx(e, t) : t.type === "disarray" ? Fx(e, t) : t.type === "loose-decorated" ? e.resolve(co(t.inner) ? Rn[t.inner.format] : t.inner).value : e.resolve(Rn[t.type]).value;
	if (Ox(t)) return t.type;
	if (t.type === "struct") return Ux(e, t);
	if (t.type === "array") return Bx(e, t);
	if (t.type === "atomic") return `atomic<${_f(e, t.inner)}>`;
	if (t.type === "decorated") return e.resolve(t.inner).value;
	if (t.type === "ptr") return t.addressSpace === "storage" ? `ptr<storage, ${e.resolve(t.inner).value}, ${t.access === "read-write" ? "read_write" : t.access}>` : `ptr<${t.addressSpace}, ${e.resolve(t.inner).value}>`;
	if (t.type === "abstractInt" || t.type === "abstractFloat" || t.type === "void" || t.type === "u16") throw new Error(`${t.type} has no representation in WGSL`);
	if (Ts(t)) return `${t.type}<${t.format}, ${Xi[t.access]}>`;
	if (Ax(t)) return t.type.startsWith("texture_depth") ? t.type : `${t.type}<${t.sampleType.type}>`;
	if (gx(t) || yx(t)) return t.type;
	Mi(t, "resolveData");
}
var $f = class {
	[y] = !0;
	snippet;
	constructor(e) {
		this.snippet = e;
	}
	[Ae](e) {
		return e.resolveSnippet(this.snippet);
	}
};
const Vx = (() => {
	function e(n) {
		return n;
	}
	const t = e;
	return ie(t, "unroll"), t.toString = () => "unroll", t[y] = !0, t[ot] = { call(n, [r]) {
		return oh(new $f(r), r);
	} }, t;
})(), Ju = /* @__PURE__ */ new Map([
	[Math.abs, Hg],
	[Math.acos, Kg],
	[Math.acosh, Zg],
	[Math.asin, ew],
	[Math.asinh, nw],
	[Math.atan, iw],
	[Math.atan2, cw],
	[Math.atanh, ow],
	[Math.ceil, xf],
	[Math.cos, fw],
	[Math.cosh, dw],
	[Math.exp, bw],
	[Math.floor, Tw],
	[Math.fround, q],
	[Math.clz32, mw],
	[Math.trunc, ix],
	[Math.log, kw],
	[Math.log2, Pw],
	[Math.pow, oa],
	[Math.sign, jw],
	[Math.sin, qw],
	[Math.sinh, Hw],
	[Math.sqrt, Qw],
	[Math.tan, ex],
	[Math.tanh, nx],
	[Math.max, Ow],
	[Math.min, Rw]
]), Lx = () => [
	console.log,
	console.debug,
	console.info,
	console.warn,
	console.error,
	console.clear
], el = (e) => gt(e) && Ze(e.inner) ? e.inner.elementCount : 0, Nx = A({
	name: "arrayLength",
	signature: (e) => {
		const t = gt(e) ? e : vh(e);
		return {
			argTypes: [t],
			returnType: el(t) > 0 ? Ni : R
		};
	},
	normalImpl: (e) => Th(e) ? e.$.length : e.length,
	codegenImpl(e, [t]) {
		const n = el(t.dataType);
		return n > 0 ? `${n}` : e.gen.emitCall("arrayLength", [], [t]);
	},
	sideEffects: !1
});
Bn((e, t, n = 1) => {
	if (t === void 0 && (t = e, e = 0), !Number.isInteger(e)) throw new Error(`'start' must be an integer, got ${e}`);
	if (!Number.isInteger(t)) throw new Error(`'end' must be an integer, got ${t}`);
	if (!Number.isInteger(n) || n === 0) throw new Error(`'step' must be a non-zero integer, got ${n}`);
	const r = [];
	if (r.start = e, r.end = t, r.step = n, Math.sign(n) !== Math.sign(t - e)) return r;
	if (n > 0) for (let i = e; i < t; i += n) r.push(i);
	if (n < 0) for (let i = e; i > t; i += n) r.push(i);
	return r;
});
function ca(e) {
	return Array.isArray(e) && "start" in e && "end" in e && "step" in e;
}
function Dx(e) {
	return e.origin === "constant-immutable-def" ? "const" : "let";
}
function tl(e, t) {
	const n = so(e, t);
	if (!n) throw new G("`for ... of ...` loops only support array or vector iterables");
	return n;
}
function Gx(e, t) {
	let n = e.dataType;
	if (n === _e) throw new G(E`The elements in iterable ${t} are of unknown type`);
	if (Jt(e.dataType) || e.origin === "runtime" || e.origin === "constant" || e.origin === "constant-immutable-def" || e.origin === "runtime-immutable-def") return n;
	if (!gt(n)) {
		const r = Da(e.origin, Vt(n));
		De(r !== void 0, `Creating pointer type from origin ${e.origin}`), n = r;
	}
	return Sh(n);
}
function jx(e, t, n = !1) {
	const { value: r, dataType: i } = t;
	if (ca(r)) {
		const { start: o, end: c, step: u } = r, a = [
			o,
			c,
			u
		].every((l) => l >= 0) ? R : de;
		return {
			start: I(o, a, "constant", !1),
			end: I(c, a, "constant", !1),
			step: I(u, a, "constant", !1),
			comparison: u < 0 ? ">" : "<"
		};
	}
	if (!n && !hn(t)) throw new Error("`for ... of ...` loops only support std.range or iterables stored in variables.\n-----\nYou can wrap iterable with `tgpu.unroll(...)`. If iterable is known at comptime, the loop will be unrolled.\n-----");
	const s = {
		start: I(0, R, "constant", !1),
		step: I(1, R, "constant", !1),
		comparison: "<"
	};
	if (Ze(i)) return {
		...s,
		end: i.elementCount > 0 ? I(i.elementCount, R, "constant", !1) : Nx[ot].call(e, [t])
	};
	if (Me(i)) return {
		...s,
		end: I(i.componentCount, R, "constant", !1)
	};
	if (n) {
		if (Array.isArray(r)) return {
			...s,
			end: I(r.length, R, "constant", !1)
		};
		if (r instanceof vi) return {
			...s,
			end: I(r.elements.length, R, "constant", !1)
		};
	}
	throw new G("`for ... of ...` loops only support array or vector iterables");
}
const { NodeTypeCatalog: ne } = yf;
function Oe(e) {
	return If(e) ? yt(e, "") : An(e, "");
}
function An(e, t) {
	if (If(e)) return `${t}${yt(e, t)};`;
	if (e[0] === ne.block) return `{
${e[1].map((n) => An(n, t + "  ")).join(`
`)}
${t}}`;
	if (e[0] === ne.return) return `${t}return${e[1] === void 0 ? "" : ` ${yt(e[1], "")}`};`;
	if (e[0] === ne.if) {
		const n = `${t}if (${yt(e[1], t)}) ${An(e[2], t)}`;
		return e[3] !== void 0 ? `${n} else ${An(e[3], t)}` : n;
	}
	if (e[0] === ne.let) return e[2] !== void 0 ? `${t}let ${e[1]} = ${yt(e[2], t)};` : `${t}let ${e[1]};`;
	if (e[0] === ne.const) return e[2] !== void 0 ? `${t}const ${e[1]} = ${yt(e[2], t)};` : `${t}const ${e[1]};`;
	if (e[0] === ne.for) {
		const n = e[1] ? An(e[1], "") : ";", r = e[2] ? yt(e[2], t) : "", i = e[3] ? An(e[3], "") : "", s = An(e[4], t);
		return `${t}for (${n} ${r}; ${i.slice(0, -1)}) ${s}`;
	}
	if (e[0] === ne.while) return `${t}while (${yt(e[1], t)}) ${An(e[2], t)}`;
	if (e[0] === ne.continue) return `${t}continue;`;
	if (e[0] === ne.break) return `${t}break;`;
	if (e[0] === ne.forOf) return `${t}for (${e[1][0] === ne.const ? "const" : "let"} ${e[1][1]} of ${yt(e[2], t)}) ${An(e[3], t)}`;
	Ef(e);
}
function yt(e, t) {
	if (typeof e == "string") return e;
	if (typeof e == "boolean") return `${e}`;
	if (e[0] === ne.numericLiteral) return e[1];
	if (e[0] === ne.stringLiteral) return JSON.stringify(e[1]);
	if (e[0] === ne.arrayExpr) return `[${e[1].map((n) => yt(n, t)).join(", ")}]`;
	if (e[0] === ne.binaryExpr) return `${Bt(e[1], t)} ${e[2]} ${Bt(e[3], t)}`;
	if (e[0] === ne.assignmentExpr) return `${yt(e[1], t)} ${e[2]} ${yt(e[3], t)}`;
	if (e[0] === ne.logicalExpr) return `${Bt(e[1], t)} ${e[2]} ${Bt(e[3], t)}`;
	if (e[0] === ne.unaryExpr) {
		const n = e[1].length > 1 ? " " : "";
		return `${e[1]}${n}${Bt(e[2], t)}`;
	}
	if (e[0] === ne.call) return `${Bt(e[1], t)}(${e[2].map((n) => yt(n, t)).join(", ")})`;
	if (e[0] === ne.memberAccess) return Array.isArray(e[1]) && e[1][0] === ne.numericLiteral ? `(${yt(e[1], t)}).${e[2]}` : `${Bt(e[1], t)}.${e[2]}`;
	if (e[0] === ne.indexAccess) return `${Bt(e[1], t)}[${yt(e[2], t)}]`;
	if (e[0] === ne.preUpdate) return `${e[1]}${Bt(e[2], t)}`;
	if (e[0] === ne.postUpdate) return `${Bt(e[2], t)}${e[1]}`;
	if (e[0] === ne.objectExpr) return `{ ${Object.entries(e[1]).map(([n, r]) => `${n}: ${yt(r, t)}`).join(", ")} }`;
	if (e[0] === ne.conditionalExpr) return `${Bt(e[1], t)} ? ${Bt(e[2], t)} : ${Bt(e[3], t)}`;
	if (e[0] === ne.nullLiteral) return "null";
	Ef(e);
}
function Ef(e) {
	throw new Error(`'${JSON.stringify(e)}' was not handled by the stringify function.`);
}
function If(e) {
	return typeof e == "string" || typeof e == "boolean" || e[0] === ne.numericLiteral || e[0] === ne.stringLiteral || e[0] === ne.arrayExpr || e[0] === ne.binaryExpr || e[0] === ne.assignmentExpr || e[0] === ne.logicalExpr || e[0] === ne.unaryExpr || e[0] === ne.call || e[0] === ne.memberAccess || e[0] === ne.indexAccess || e[0] === ne.preUpdate || e[0] === ne.postUpdate || e[0] === ne.objectExpr || e[0] === ne.conditionalExpr || e[0] === ne.nullLiteral;
}
const Wx = [
	ne.memberAccess,
	ne.indexAccess,
	ne.call,
	ne.arrayExpr,
	ne.stringLiteral,
	ne.numericLiteral
];
function Bt(e, t) {
	const n = yt(e, t);
	return typeof e == "string" || typeof e == "boolean" || Wx.includes(e[0]) ? n : `(${n})`;
}
const { NodeTypeCatalog: Se } = yf, qx = [
	"==",
	"!=",
	"===",
	"!==",
	"<",
	"<=",
	">",
	">=",
	"<<",
	">>",
	">>>",
	"+",
	"-",
	"*",
	"/",
	"%",
	"|",
	"^",
	"&"
], Yx = [
	"&&",
	"||",
	"==",
	"!=",
	"===",
	"!==",
	"<",
	"<=",
	">",
	">="
], Hx = {
	"===": ax.toString(),
	"!==": cx.toString(),
	"<": ux.toString(),
	"<=": lx.toString(),
	">": hx.toString(),
	">=": fx.toString()
}, Xx = [
	"<<",
	">>",
	"<<=",
	">>=",
	">>>",
	">>>="
], Kx = {
	"===": "==",
	"!==": "!=",
	">>>": ">>",
	get in() {
		throw new Error("The `in` operator is unsupported in TypeGPU functions.");
	},
	get instanceof() {
		throw new Error("The `instanceof` operator is unsupported in TypeGPU functions.");
	},
	get "|>"() {
		throw new Error("The `|>` operator is unsupported in TypeGPU functions.");
	},
	get "??"() {
		throw new Error("The `??` operator is unsupported in TypeGPU functions.");
	},
	">>>=": ">>=",
	get "**="() {
		throw new Error("The `**=` operator is unsupported in TypeGPU functions.");
	},
	get "??="() {
		throw new Error("The `??=` operator is unsupported in TypeGPU functions.");
	},
	get "&&="() {
		throw new Error("The `&&=` operator is unsupported in TypeGPU functions.");
	},
	get "||="() {
		throw new Error("The `||=` operator is unsupported in TypeGPU functions.");
	}
};
function nl(e, t, n) {
	return n ? Yx.includes(t) ? he : t === "=" ? n : e : t === "!" ? he : e;
}
const Qx = {
	"-": Du[ot].call.bind(Du),
	void: () => I(void 0, at, "constant", !1),
	"!": (e, [t]) => {
		if (t === void 0) throw new Error("The unary operator `!` expects 1 argument, but 0 were provided.");
		if (We(t)) return I(!t.value, he, "constant", !1);
		const n = e.resolveSnippet(t).value;
		if (!Xn(t.dataType)) throw new G(`Unary operator ! requires boolean operand. Got ${String(t.dataType)}.${Ua(t.dataType) ? ` For component-wise negation, use 'std.${px.toString()}'.` : ""}`);
		return I(`!(${n})`, he, "runtime", t.possibleSideEffects);
	}
}, Zx = {
	"+": ta[ot].call.bind(ta),
	"-": ki[ot].call.bind(ki),
	"*": Ns[ot].call.bind(Ns),
	"/": na[ot].call.bind(na),
	"**": oa[ot].call.bind(oa)
}, rl = {
	private: "private",
	workgroup: "workgroup",
	uniform: "uniform",
	mutable: "storage, read_write",
	readonly: "storage, read"
}, Jx = 2;
var e0 = class Mf {
	#e = void 0;
	#t = [];
	static {
		Mf.prototype.languageKey = "wgsl";
	}
	initGenerator(t) {
		if (this.#e !== void 0) throw new Error("Cannot initialize shader generators twice. Create one generator per resolution.");
		this.#e = t;
	}
	get ctx() {
		if (!this.#e) throw new Error("WGSL Generator has not yet been initialized. Please call initialize(ctx) before using the generator.");
		return this.#e;
	}
	_block([t, n], r, i) {
		this.ctx.pushBlockScope();
		try {
			if (i) {
				const a = Object.fromEntries(Object.entries(i).map(([l, h]) => [l, At(h)]));
				this.ctx.setBlockExternals(a);
			}
			let s = "", o = !1, c;
			this.ctx.indent();
			for (const a of n) {
				const l = this._statement(a);
				if (l.code.length > 0 && (s += `${l.code}
`), o ||= l.definesInNearestScope ?? !1, l.endsWithControlFlow !== void 0) {
					c = l.endsWithControlFlow;
					break;
				}
			}
			this.ctx.dedent();
			const u = r && !o;
			return this.ctx.blockDepth === Jx && (s = s.replace(/[ ]*return\s*;\s*$/u, "")), s === "" ? {
				code: "",
				endsWithControlFlow: c,
				definesInNearestScope: !1
			} : u ? {
				code: this.ctx.getDedented(s.trim()),
				endsWithControlFlow: c,
				definesInNearestScope: o
			} : {
				code: `{
${s}${this.ctx.pre}}`,
				endsWithControlFlow: c,
				definesInNearestScope: !1
			};
		} finally {
			this.ctx.popBlockScope();
		}
	}
	_blockStatement(t, n) {
		const { code: r, ...i } = this._block(t, !0, n);
		return r === "" ? {
			...i,
			code: ""
		} : {
			...i,
			code: `${this.ctx.pre}${r}`
		};
	}
	refVariable(t, n) {
		const r = this.ctx.makeUniqueIdentifier(t, "block"), i = vh(n), s = I(new Pn(I(r, n, "function", !1), i), i, "function", !1);
		return this.ctx.defineVariable(t, s), r;
	}
	_emitVarDecl(t, n, r, i) {
		return `${this.ctx.pre}${t} ${n} = ${i};`;
	}
	_identifier(t) {
		if (!t) throw new Error("Cannot resolve an empty identifier");
		if (t === "undefined") return I(void 0, at, "constant", !1);
		const n = this.ctx.getById(t);
		if (!n) throw new Error(`Identifier ${t} not found`);
		return n;
	}
	_callShellless(t, n) {
		const r = ia(t), i = r ? t[en]?.pairs ?? [] : [], s = r ? t[y].inner : t;
		return this.ctx.withRenamed(s, k(t), () => this.ctx.withSlots(i, () => {
			const o = this.ctx.shelllessRepo.get(s, n);
			if (!o) return;
			const c = n.map((u, a) => {
				const l = o.argTypes[a];
				return zt(this.ctx, u, l, !1);
			});
			return this.ctx.withResetIndentLevel(() => {
				const u = this.ctx.resolve(o);
				return I(E`${u.value}(${c})`, u.dataType, "runtime");
			});
		}));
	}
	_typedExpression(t, n) {
		const r = this.ctx.expectedType;
		this.ctx.expectedType = n;
		try {
			const i = this._expression(t);
			return n instanceof nn ? i : zt(this.ctx, i, n);
		} finally {
			this.ctx.expectedType = r;
		}
	}
	_expression(t) {
		if (typeof t == "string") return this._identifier(t);
		if (typeof t == "boolean") return I(t, he, "constant", !1);
		if (t[0] === Se.logicalExpr) {
			const [n, r, i, s] = t, o = this._expression(r);
			if (We(o)) {
				const l = Xn(this.ctx.expectedType);
				if (!(i === "&&" ? o.value : !o.value)) return l ? I(i === "||", he, "constant", !1) : At(o.value);
				const h = this._expression(s);
				if (We(h)) {
					const f = At(h.value);
					return l ? zt(this.ctx, f, he, !1) : f;
				}
				if (h.dataType === _e) throw new G(`Right-hand side of '${i}' is of unknown type`);
				return l ? zt(this.ctx, h, he, !1) : h;
			}
			const c = this._expression(s);
			if (o.dataType === _e) throw new G(`Left-hand side of '${i}' is of unknown type`);
			if (!We(c) && c.dataType === _e) throw new G(`Right-hand side of '${i}' is of unknown type`);
			if (!Xn(o.dataType) || !Xn(c.dataType)) throw new G(`Logical expression '${i}' requires boolean operands. Got '${String(o.dataType)}' and '${String(c.dataType)}'.`);
			return I(`(${this.ctx.resolveSnippet(o).value} ${i} ${this.ctx.resolveSnippet(c).value})`, he, "runtime", o.possibleSideEffects || c.possibleSideEffects);
		}
		if (t[0] === Se.binaryExpr || t[0] === Se.assignmentExpr) {
			const [n, r, i, s] = t, o = this._expression(r), c = this._expression(s);
			if (c.value instanceof Pn) throw new G(E`Cannot assign a ref to an existing variable '${Oe(r)}', define a new variable instead.`);
			if (i === "==") throw new Error("Please use the === operator instead of ==");
			if (i === "!=") throw new Error("Please use the !== operator instead of !=");
			const u = Hx[i];
			if (u && We(o) && We(c)) {
				const p = o.value, m = c.value;
				switch (i) {
					case "===": return I(p === m, he, "constant", !1);
					case "!==": return I(p !== m, he, "constant", !1);
				}
				if (typeof p != "number" || typeof m != "number") throw new G(`Comparison '${i}' requires numeric operands.${Me(o.dataType) && Me(c.dataType) ? ` For component-wise comparison, use 'std.${u}'.` : ""}`);
				switch (i) {
					case "<": return I(p < m, he, "constant", !1);
					case "<=": return I(p <= m, he, "constant", !1);
					case ">": return I(p > m, he, "constant", !1);
					case ">=": return I(p >= m, he, "constant", !1);
				}
			}
			if (o.dataType === _e) throw new G(`Left-hand side of '${i}' is of unknown type`);
			if (c.dataType === _e) throw new G(`Right-hand side of '${i}' is of unknown type`);
			const a = Zx[i];
			if (a) return a(this.ctx, [o, c]);
			let l, h;
			if (Xx.includes(i)) {
				const p = o.dataType;
				if (!Ql(p) && !Dm(p)) throw new G(`Expression: ${Oe(t)}
Left-hand side of '${i}' must be an integer or vector of integers.
Got ${this.ctx.resolve(p).value}.`);
				const m = Me(p) ? p.primitive : p;
				if ([">>>", ">>>="].includes(i) && m.type !== "u32") throw new G(`Expression: ${Oe(t)}
Left-hand side of '${i}' must be an unsigned integer or vector of unsigned integers.
Got ${this.ctx.resolve(p).value}.
Use ${i.slice(1)} instead.`);
				[">>", ">>="].includes(i) && m.type === "u32" && Pe.warn("deprecated", `
Expression: ${Oe(t)}
Using u32 or vecN<u32> as left-hand side of ${i} is deprecated.
Use >${i} instead.`);
				let d;
				if (Me(p)) {
					const w = p.componentCount;
					d = w === 2 ? Ie : w === 3 ? we : ze;
				} else d = R;
				h = zt(this.ctx, c, d, !1), l = o;
			} else {
				const p = n === Se.assignmentExpr ? [o.dataType] : void 0;
				[l, h] = Kn(this.ctx, [o, c], p) ?? [o, c];
			}
			const f = nl(l.dataType, i, h.dataType);
			if (n === Se.assignmentExpr && (il(l, t), this.tryMarkModified(r), i === "=" && hn(c) && !Jt(c.dataType))) throw new G(`'${Oe(t)}' is invalid, because references cannot be assigned.
-----
Try '${Oe(r)} = ${this.ctx.resolve(pr(c.dataType)).value}(${Oe(s)})' to copy the value instead.
-----`);
			if (u) {
				const p = ["===", "!=="].includes(i);
				if (!(qo(l.dataType) && qo(h.dataType) || p && Xn(l.dataType) && Xn(h.dataType))) {
					const m = Me(l.dataType) && Me(h.dataType);
					throw new G(`Comparison '${i}' requires numeric${p ? " or boolean" : ""} operands. Got '${String(l.dataType)}' and '${String(h.dataType)}'.${m ? ` For component-wise comparison, use 'std.${u}'.` : ""}`);
				}
			}
			return I(this.emitBinaryOp(l, Kx[i] ?? i, h), f, "runtime", n === Se.assignmentExpr || o.possibleSideEffects || c.possibleSideEffects);
		}
		if (t[0] === Se.postUpdate) throw new Error(`'${Oe(t)}' is invalid because update is only allowed as a statement.`);
		if (t[0] === Se.unaryExpr) {
			const [n, r, i] = t, s = this._expression(i), o = Qx[r];
			if (o) return o(this.ctx, [s]);
			const c = this.ctx.resolveSnippet(s).value, u = nl(s.dataType, r);
			return I(`${r}${c}`, u, "runtime", s.possibleSideEffects);
		}
		if (t[0] === Se.memberAccess) {
			const [n, r, i] = t, o = Zr(this._expression(r), i);
			if (!o) throw new Error(`Property '${i}' not found on '${Oe(r)}'`);
			return o;
		}
		if (t[0] === Se.indexAccess) {
			const [n, r, i] = t, s = this._expression(r), o = this._expression(i), u = so(s, Kn(this.ctx, [o], [R, de], !1)?.[0] ?? o);
			if (!u) throw new Error(`Index access '${Oe(t)}' is invalid. If the value is an array, to address this, consider one of the following approaches: (1) declare the array using 'tgpu.const', (2) store the array in a buffer, or (3) define the array within the GPU function scope.`);
			return u;
		}
		if (t[0] === Se.numericLiteral) {
			const n = typeof t[1] == "string" ? bn(n0(t[1])) : bn(t[1]);
			return De(n, `Expected ${Oe(t)} to be valid numeric literal`), n;
		}
		if (t[0] === Se.call) {
			const [n, r, i] = t, s = this._expression(r), o = Ju.has(s.value) ? I(Ju.get(s.value), _e, "runtime", s.possibleSideEffects) : s;
			if (Lx().includes(o.value)) return this.ctx.generateLog(o.value, i.map((a) => this._expression(a)));
			if (Be(o.value)) {
				if (i.length > 1) throw new G("Struct schemas should always be called with at most 1 argument");
				if (!i[0]) return I(`${this.ctx.resolve(o.value).value}()`, o.value, "runtime", !1);
				const a = this._typedExpression(i[0], o.value);
				return I(this.ctx.resolveSnippet(a).value, o.value, "runtime", a.possibleSideEffects);
			}
			if (Ze(o.value)) {
				if (i.length > 1) throw new G("Array schemas should always be called with at most 1 argument");
				if (!i[0]) return this.typeInstantiation(o.value, []);
				const a = this._typedExpression(i[0], o.value);
				return a.value instanceof vi ? this.typeInstantiation(o.value, a.value.elements) : I(this.ctx.resolveSnippet(a).value, o.value, "runtime", a.possibleSideEffects);
			}
			if (o.value === _g) throw new Error("Constants cannot be defined within TypeGPU function scope. To address this, move the constant definition outside the function scope.");
			if (bg(o.value)) {
				if (!i[0]) throw new G(`An infix operator '${k(o.value.operator)}' was called without any arguments`);
				const a = At(o.value.lhs), l = this._expression(i[0]);
				return o.value.operator[ot].call(this.ctx, [a, l]);
			}
			if ((o.value === my || o.value === Vx) && i[0] && this.tryMarkModified(i[0]), ch(o.value)) {
				const a = o.value[ot], l = a.strictSignature;
				let h;
				l ? h = i.map((f, p) => {
					const m = l.argTypes[p];
					if (!m) throw new G(`Call '${Oe(t)}' is invalid since the function expected fewer arguments`);
					return this._typedExpression(f, m);
				}) : h = i.map((f) => this._expression(f));
				try {
					return a.call(this.ctx, h);
				} catch (f) {
					throw f instanceof Wr ? f : new Wr(f, [{ toString: () => `fn:${k(o.value)}` }]);
				}
			}
			if (!se(o.value) || ia(o.value)) {
				const a = i.map((h) => this._expression(h)), l = this._callShellless(o.value, a);
				if (l) return l;
			}
			const c = Object.getOwnPropertyNames(Math).find((a) => Math[a] === o.value);
			if (c) throw new Error(`Unsupported Math functionality 'Math.${c}()'. Use an std alternative, or implement the function manually.`);
			const u = Object.getOwnPropertyNames(console).find((a) => console[a] === o.value);
			throw u ? /* @__PURE__ */ new Error(`Unsupported console functionality 'console.${u}()'.`) : /* @__PURE__ */ new Error(`Function '${k(o.value) ?? String(o.value)}' is not marked with the 'use gpu' directive and cannot be used in a shader`);
		}
		if (t[0] === Se.objectExpr) {
			const n = t[1], r = this.ctx.expectedType;
			if (r instanceof nn) {
				const i = Object.fromEntries(Object.entries(n).map(([c, u]) => {
					let a = r.accessProp(c), l;
					if (a) l = this._typedExpression(u, a.type);
					else {
						if (l = this._expression(u), l.dataType === _e) throw new G(E`Property ${c} in object literal has a value of unknown type: '${l}'`);
						a = r.provideProp(c, pr(Vt(l.dataType)));
					}
					return [a.prop, l];
				})), s = r.completeStruct, o = Tu(this.ctx, s, i);
				return I(E`${this.ctx.resolve(r).value}(${o})`, s, "runtime");
			}
			if (Be(r)) {
				const i = Object.fromEntries(Object.entries(r.propTypes).map(([o, c]) => {
					const u = n[o];
					if (u === void 0) throw new G(`Missing property ${o} in object literal for struct ${r}`);
					return [o, this._typedExpression(u, c)];
				})), s = Tu(this.ctx, r, i);
				return I(E`${this.ctx.resolve(r).value}(${s})`, r, "runtime", s.some((o) => o.possibleSideEffects));
			}
			throw new G(`No target type could be inferred for object '${Oe(t)}', please wrap the object in the corresponding schema.`);
		}
		if (t[0] === Se.arrayExpr) {
			const [n, r] = t, i = this.ctx.expectedType;
			let s, o;
			if (Ze(i)) {
				if (s = i.elementType, o = r.map((a) => this._typedExpression(a, s)), o.length !== i.elementCount) throw new G(`Cannot create value of type '${i}' from an array of length: ${o.length}`);
			} else {
				const a = r.map((h) => this._expression(h));
				if (a.length === 0) throw new G("Cannot infer the type of an empty array literal.");
				const l = Kn(this.ctx, a);
				if (!l) throw new G(`Values '${Oe(t)}' cannot be automatically converted to a common type. Consider wrapping the array in an appropriate schema`);
				o = l, s = Vt(o[0]?.dataType);
			}
			const c = Qn(s, o.length), u = o.every((a) => a.origin === "constant");
			return I(new vi(c, o), c, u ? "constant" : "runtime", o.some((a) => a.possibleSideEffects));
		}
		if (t[0] === Se.conditionalExpr) {
			const [n, r, i, s] = t, o = this._expression(r);
			if (We(o)) return o.value ? this._expression(i) : this._expression(s);
			{
				const c = zt(this.ctx, o, he, !1), u = this._expression(i), a = this._expression(s), [l, h] = Kn(this.ctx, [u, a], Ss) ?? [];
				if (!l || !h || u.possibleSideEffects || a.possibleSideEffects || hn(u) && !Jt(u.dataType) || hn(a) && !Jt(a.dataType)) throw new Error(`Ternary operator '${Oe(t)}' is invalid. For more complex branching, please use 'std.select' or if/else statements.`);
				return I(E`select(${h}, ${l}, ${c})`, l.dataType, "runtime", o.possibleSideEffects);
			}
		}
		if (t[0] === Se.stringLiteral) return I(t[1], _e, "constant", !1);
		if (t[0] === Se.preUpdate) throw new Error("Cannot use pre-updates in TypeGPU functions.");
		if (t[0] === Se.nullLiteral) return I(null, _e, "constant", !1);
		t0(t);
	}
	declareGlobalConst(t) {
		const n = this.ctx.resolve(t.dataType).value, r = this.ctx.resolveSnippet(t.init).value;
		return this.ctx.addDeclaration(`const ${t.id}: ${n} = ${r};`, t.id), I(t.id, t.dataType, "constant-immutable-def");
	}
	declareGlobalVar(t) {
		let n = "";
		return t.group !== void 0 && (n += `@group(${t.group}) `), t.binding !== void 0 && (n += `@binding(${t.binding}) `), t.scope in rl ? n += `var<${rl[t.scope]}> ` : n += "var ", n += `${t.id}: ${this.ctx.resolve(t.dataType).value}`, this.ctx.addDeclaration(t.init ? `${n} = ${this.ctx.resolveSnippet(t.init).value};` : `${n};`, t.id), I(t.id, t.dataType, t.scope);
	}
	functionDefinition(t) {
		De(this.ctx.blockDepth === 1, "Expecting exactly 1 block(s) before going into the first function block scope");
		let n = this._block(t.body, !1);
		const r = this.ctx.topFunctionScope;
		De(r, "Expected function scope to be present");
		const i = Object.fromEntries([...r.placeholderForVariable.entries()].map(([a, l]) => [l, r.modifiedVariables.has(a) ? "var" : "let"]));
		if (Object.keys(i).length > 0) {
			const a = new RegExp(Object.keys(i).join("|"), "gi");
			n.code = n.code.replace(a, (l) => i[l] ?? "#ERR");
		}
		const s = t.determineReturnType(), o = t.args.filter((a) => a.used || t.functionType === "normal").map((a) => `${zi(a.decoratedType)}${a.name}: ${this.ctx.resolve(a.decoratedType).value}`).join(", "), c = s.type !== "void" ? `(${o}) -> ${zi(s)}${this.ctx.resolve(s).value} ` : `(${o}) `;
		let u = "";
		if (t.functionType === "compute") {
			if (!t.workgroupSize) throw new Error("Compute shaders must have a workgroup size");
			u = `@compute @workgroup_size(${t.workgroupSize.join(", ")}) `;
		} else t.functionType === "vertex" ? u = "@vertex " : t.functionType === "fragment" && (u = "@fragment ");
		return `${u}fn ${t.name}${c}${n.code || "{}"}`;
	}
	emitTypeAnnotation(t) {
		return _f(this.ctx, t);
	}
	typeInstantiation(t, n) {
		return n.length === 1 && n[0]?.dataType === t ? I(E`${n[0]}`, t, ey(n[0].origin), n[0].possibleSideEffects) : I(E`${this.ctx.resolve(t).value}(${n})`, t, "runtime", n.some((r) => r.possibleSideEffects));
	}
	numericLiteral(t, n) {
		if (!Number.isFinite(t)) throw new Error(`Value '${t}' (${n.type}) cannot be resolved due to WGSL's Finite Math Assumption (see: https://www.w3.org/TR/WGSL/#finite-math-assumption). This value might be a result of a comptime-evaluated operation.`);
		if (n.type === "abstractInt") return I(`${t}`, n, "constant", !1);
		if (n.type === "u32") return I(`${t}u`, n, "constant", !1);
		if (n.type === "i32") return I(`${t}i`, n, "constant", !1);
		const r = t.toExponential(), i = n.type === "abstractFloat" && Number.isInteger(t) ? `${t}.` : `${t}`, s = r.length < i.length ? r : i;
		return n.type === "f32" ? I(`${s}f`, n, "constant", !1) : n.type === "f16" ? I(`${s}h`, n, "constant", !1) : I(s, n, "constant", !1);
	}
	emitCall(t, n, r) {
		const i = n.map((o) => this.ctx.resolveSnippet(o).value).join(", "), s = r.map((o) => this.ctx.resolveSnippet(o).value).join(", ");
		return i.length > 0 ? `${t}<${i}>(${s})` : `${t}(${s})`;
	}
	emitBinaryOp(t, n, r) {
		const i = this.ctx.resolveSnippet(t).value, s = this.ctx.resolveSnippet(r).value;
		return qx.includes(n) ? `(${i} ${n} ${s})` : `${i} ${n} ${s}`;
	}
	_return(t) {
		const n = t[1];
		if (n !== void 0) {
			const r = this.ctx.topFunctionReturnType;
			let i = r ? this._typedExpression(n, r) : this._expression(n);
			if (i.value === void 0 && Ys(i.dataType)) return this.ctx.reportReturnType(at), `${this.ctx.pre}return;`;
			if (i.value instanceof Pn) throw new G(`Cannot return '${Oe(n)}' because it is a d.ref`);
			if (i.origin === "argument" && !Jt(i.dataType) && this.ctx.topFunctionScope?.functionType === "normal") throw new G(`'${Oe(t)}' is invalid, cannot return references to arguments. Copy the argument before returning it.`);
			if (!r && hn(i) && !Jt(i.dataType) && i.origin !== "local-def") {
				const s = Oe(n);
				throw new G(`'return ${s};' is invalid, cannot return references.
-----
Try 'return ${this.ctx.resolve(pr(i.dataType)).value}(${s});' instead.
-----`);
			}
			return i = zt(this.ctx, i, pr(i.dataType), !1), De(i.dataType !== _e, "Return type should be known"), this.ctx.reportReturnType(i.dataType), E`${this.ctx.pre}return ${i};`;
		}
		return this.ctx.reportReturnType(at), `${this.ctx.pre}return;`;
	}
	_letStatement(t) {
		const [n, r, i] = t;
		if (i === void 0) throw new Error(`'${Oe(t)}' is invalid because all variables need initializers.`);
		const s = this._expression(i);
		if (s.value instanceof Pn) {
			const p = Oe(i);
			throw new G(`'let ${r} = ${p}' is invalid, cannot initialize 'let' variables with d.ref()
-----
- Try 'const ${r} = ${p}'.
-----`);
		}
		const o = s.dataType;
		if (o === _e) {
			const p = Oe(i);
			throw new G(`'let ${r} = ${p}' is invalid, cannot determine WGSL type of '${p}'
-----
- Try using or defining a schema that matches your desired value the most, and wrap the value with it: 'let ${r} = Schema(${p})'
-----`);
		}
		if (hn(s) && !Jt(s.dataType)) {
			const p = Oe(i);
			throw new G(`'let ${r} = ${p}' is invalid, because references cannot be assigned to 'let' variable declarations.
-----
- Try 'let ${r} = ${this.ctx.resolve(pr(s.dataType)).value}(${p})' if you need to reassign '${r}' later
- Try 'const ${r} = ${p}' if you won't reassign '${r}' later.
-----`);
		}
		const c = Vt(o), u = I(this.ctx.makeUniqueIdentifier(r, "block"), c, "local-def", !1);
		this.ctx.defineVariable(r, u);
		const a = zt(this.ctx, s, o, !1), l = this.ctx.resolveSnippet(a).value, h = this.ctx.topFunctionScope;
		De(h, `Expected function scope to be present for ${r}`);
		const f = `#VAR_${h.placeholderForVariable.size}#`;
		return h.placeholderForVariable.set(u, f), {
			code: this._emitVarDecl(f, u.value, c, l),
			definesInNearestScope: !0
		};
	}
	_constStatement(t) {
		const [n, r, i] = t;
		if (i === void 0) throw new Error(`'${Oe(t)}' is invalid because all variables need initializers.`);
		const s = this._expression(i);
		if (s.value instanceof Pn) {
			if (s.dataType !== _e) throw new G("Cannot store d.ref() in a variable if it references another value. Copy the value passed into d.ref() instead.");
			const d = s.value.snippet, w = this.refVariable(r, Vt(d.dataType));
			return {
				code: E`${this.ctx.pre}var ${w} = ${zt(this.ctx, d, d.dataType, !1)};`,
				definesInNearestScope: !0
			};
		}
		const o = Jt(s.dataType);
		let c = "local-def", u = "<deferred>", a = s.dataType;
		if (a === _e) {
			const d = Oe(i);
			throw new G(`'const ${r} = ${d}' is invalid, cannot determine WGSL type of '${d}'
-----
- Try using or defining a schema that matches your desired value the most, and wrap the value with it: 'const ${r} = Schema(${d})'
-----`);
		}
		if (s.origin === "argument") u = "let", c = o ? "local-def" : "argument";
		else if (s.origin === "constant-immutable-def") u = "const", c = "constant-immutable-def";
		else if (s.origin === "runtime-immutable-def") u = "let", c = "runtime-immutable-def";
		else if (o) u = s.origin === "constant" ? "const" : "let", c = "local-def";
		else if (!hn(s)) u = "<deferred>", c = "local-def";
		else return this._aliasConstStatement(r, i, s);
		const l = Vt(a), h = I(this.ctx.makeUniqueIdentifier(r, "block"), l, c, !1);
		this.ctx.defineVariable(r, h);
		const f = zt(this.ctx, s, a, !1), p = this.ctx.resolveSnippet(f).value;
		let m;
		if (u === "<deferred>") {
			const d = this.ctx.topFunctionScope;
			De(d, `Expected function scope to be present for ${r}`), m = `#VAR_${d.placeholderForVariable.size}#`, d.placeholderForVariable.set(h, m);
		} else m = u;
		return {
			code: this._emitVarDecl(m, h.value, l, p),
			definesInNearestScope: !0
		};
	}
	_aliasConstStatement(t, n, r) {
		let i = r.dataType;
		if (!gt(i)) {
			const a = Da(r.origin, Vt(i));
			De(a !== void 0, `Creating pointer type from origin ${r.origin}`), i = a;
		}
		i = Sh(i), this.tryMarkModified(n);
		const s = Vt(i), o = I(this.ctx.makeUniqueIdentifier(t, "block"), s, r.origin, !1);
		this.ctx.defineVariable(t, o);
		const c = zt(this.ctx, r, i, !1), u = this.ctx.resolveSnippet(c).value;
		return {
			code: this._emitVarDecl("let", o.value, s, u),
			definesInNearestScope: !0
		};
	}
	_statement(t) {
		if (typeof t == "string") {
			const i = this._identifier(t), s = i.value !== void 0 && i.value !== null ? this.ctx.resolveSnippet(i).value : "";
			return {
				code: s ? `${this.ctx.pre}${s};` : "",
				definesInNearestScope: !1
			};
		}
		if (typeof t == "boolean") return {
			code: `${this.ctx.pre}${t ? "true" : "false"};`,
			definesInNearestScope: !1
		};
		if (t[0] === Se.return) return {
			code: this._return(t),
			endsWithControlFlow: "return",
			definesInNearestScope: !1
		};
		if (t[0] === Se.if) {
			const [i, s, o, c] = t, u = this._typedExpression(s, he);
			if (typeof u.value == "boolean") {
				let h = u.value ? o : c;
				return h === void 0 ? {
					code: "",
					definesInNearestScope: !1
				} : (Array.isArray(h) || (h = hr(h)), h[0] === Se.block && h[1].length === 1 && h[1][0][0] === Se.if ? this._statement(h[1][0]) : h[0] === Se.if ? this._statement(h) : this._blockStatement(hr(h)));
			}
			const a = this._block(hr(o), !1), l = c ? this._block(hr(c), !1).code : void 0;
			return l ? {
				code: E`\
${this.ctx.pre}if (${u}) ${a.code || "{}"}
${this.ctx.pre}else ${l}`,
				definesInNearestScope: !1
			} : {
				code: E`${this.ctx.pre}if (${u}) ${a.code || "{}"}`,
				definesInNearestScope: !1
			};
		}
		if (t[0] === Se.let) return this._letStatement(t);
		if (t[0] === Se.const) return this._constStatement(t);
		if (t[0] === Se.block) return this._blockStatement(t);
		if (t[0] === Se.for) {
			const [i, s, o, c, u] = t, a = this.#t;
			this.#t = [];
			try {
				this.ctx.pushBlockScope();
				const [l, h, f] = this.ctx.withResetIndentLevel(() => [
					s ? this._statement(s).code : void 0,
					o ? this._typedExpression(o, he) : void 0,
					c ? this._statement(c).code : void 0
				]), p = l ? l.slice(0, -1) : "", m = f ? f.slice(0, -1) : "", d = this._block(hr(u), !1).code;
				return {
					code: E`${this.ctx.pre}for (${p}; ${h}; ${m}) ${d || "{}"}`,
					definesInNearestScope: !1
				};
			} finally {
				this.#t = a, this.ctx.popBlockScope();
			}
		}
		if (t[0] === Se.while) {
			const i = this.#t;
			this.#t = [];
			try {
				const [s, o, c] = t, u = this._typedExpression(o, he), a = this.ctx.resolveSnippet(u).value, l = this._block(hr(c), !1).code;
				return {
					code: `${this.ctx.pre}while (${a}) ${l || "{}"}`,
					definesInNearestScope: !1
				};
			} finally {
				this.#t = i;
			}
		}
		if (t[0] === Se.forOf) {
			const [i, s, o, c] = t;
			if (s[0] !== Se.const) throw new G("Only `for (const ... of ... )` loops are supported");
			this.tryMarkModified(o);
			let u = !1;
			const a = this.#t;
			try {
				this.ctx.pushBlockScope();
				const l = this._expression(o), h = l.value instanceof $f, f = h ? l.value.snippet : l, p = jx(this.ctx, f, h), m = s[1], d = hr(c);
				if (h) {
					if (!We(p.end)) throw new Error("Cannot unroll loop. Length of iterable is unknown at comptime.");
					const x = p.end.value;
					if (x === 0) return {
						code: "",
						definesInNearestScope: !1
					};
					const { value: b } = f, $ = ca(b) ? b.map((C) => At(C)) : b instanceof vi ? b.elements : Array.from({ length: x }, (C, M) => tl(f, I(M, R, "constant"))), O = $[0];
					if (!hn(O) && !Jt(O.dataType)) throw new G(`Cannot unroll '${Oe(o)}'. The elements of iterable are constructed in place but are not value types.`);
					let F = "", S, _ = !1;
					for (let C = 0; C < $.length; C++) {
						const M = $[C];
						this.#t = [...a, C];
						const P = this._blockStatement(d, { [m]: M });
						if (_ ||= P.definesInNearestScope, F += `${this.ctx.pre}// unrolled iteration ${this.#t.map((N) => `#${N}`).join(" / ")}
${P.code}
`, P.endsWithControlFlow !== void 0) {
							S = P.endsWithControlFlow;
							break;
						}
					}
					return {
						code: `${F}${this.ctx.pre}// ---`,
						endsWithControlFlow: S,
						definesInNearestScope: _
					};
				}
				this.#t = [];
				const w = this.ctx.makeUniqueIdentifier("i", "block"), g = E`${this.ctx.pre}for (var ${w} = ${p.start}; ${w} ${p.comparison} ${p.end}; ${w} += ${p.step})`;
				let v = "";
				if (ca(f.value)) v = this._block(d, !1, { [m]: I(w, p.start.dataType, "runtime", !1) }).code;
				else {
					this.ctx.indent(), u = !0;
					const x = this.ctx.makeUniqueIdentifier(m, "block"), b = tl(f, I(w, R, "runtime")), $ = Dx(b), O = Gx(b, f);
					v = `{
${E`${this.ctx.pre}${$} ${x} = ${zt(this.ctx, b, O, !1)};`}
${this._blockStatement(d, { [m]: I(x, O, b.origin, !1) }).code}
`, this.ctx.dedent(), v += `${this.ctx.pre}}`, u = !1;
				}
				return {
					code: E`${g} ${v.trim() || "{}"}`,
					definesInNearestScope: !1
				};
			} finally {
				u && this.ctx.dedent(), this.#t = a, this.ctx.popBlockScope();
			}
		}
		if (t[0] === Se.postUpdate) {
			const [i, s, o] = t, c = this._expression(o), u = this.ctx.resolveSnippet(c).value;
			return il(c, t), this.tryMarkModified(o), {
				code: `${this.ctx.pre}${u}${s};`,
				definesInNearestScope: !1
			};
		}
		if (t[0] === Se.continue) {
			if (this.#t.length > 0) throw new G("Cannot unroll loop containing `continue`");
			return {
				code: `${this.ctx.pre}continue;`,
				endsWithControlFlow: "continue",
				definesInNearestScope: !1
			};
		}
		if (t[0] === Se.break) {
			if (this.#t.length > 0) throw new G("Cannot unroll loop containing `break`");
			return {
				code: `${this.ctx.pre}break;`,
				endsWithControlFlow: "break",
				definesInNearestScope: !1
			};
		}
		const n = this._expression(t), r = n.value !== void 0 && n.value !== null ? this.ctx.resolveSnippet(n).value : "";
		return {
			code: r ? `${this.ctx.pre}${r};` : "",
			definesInNearestScope: !1
		};
	}
	tryMarkModified(t) {
		if (!t) return;
		const n = r0(t);
		if (n !== void 0) {
			const r = this.ctx.getById(n), i = this.ctx.topFunctionScope;
			r && i && i.placeholderForVariable.has(r) && i.modifiedVariables.add(r);
		}
	}
};
function il(e, t) {
	if (e.origin === "constant" || e.origin === "constant-immutable-def" || e.origin === "runtime-immutable-def") throw We(e) ? new G(`'${Oe(t)}' is invalid, because the left side is defined outside of the shader, and therefore is immutable during its execution. Try using tgpu.privateVar or buffers.`) : new G(`'${Oe(t)}' is invalid, because the left side is a constant.`);
	if (e.origin === "uniform") throw new G(`'${Oe(t)}' is invalid, because uniform buffers cannot be mutated.`);
	if (e.origin === "readonly") throw new G(`'${Oe(t)}' is invalid, because readonly buffers cannot be mutated.`);
	if (e.origin === "argument") throw new G(`'${Oe(t)}' is invalid, because non-pointer arguments cannot be mutated.`);
}
function t0(e) {
	throw new Error(`'${wn(e)}' was not handled by the WGSL generator.`);
}
function n0(e) {
	return /^0x[0-9a-f]+$/i.test(e) ? Number.parseInt(e) : /^0b[01]+$/i.test(e) ? Number.parseInt(e.slice(2), 2) : Number.parseFloat(e);
}
function hr(e) {
	return typeof e != "object" || e[0] !== Se.block ? [Se.block, [e]] : e;
}
function r0(e) {
	let t = e;
	for (; Array.isArray(t) && (t[0] === Se.memberAccess || t[0] === Se.indexAccess);) t = t[1];
	if (typeof t == "string") return t;
}
var zf = Object.defineProperty, i0 = (e, t, n) => t in e ? zf(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, s0 = (e, t) => {
	for (var n in t) zf(e, n, {
		get: t[n],
		enumerable: !0
	});
}, ve = (e, t, n) => i0(e, typeof t != "symbol" ? t + "" : t, n);
s0({}, {
	BufferReader: () => li,
	BufferWriter: () => Ir,
	MaxValue: () => Qe,
	Measurer: () => Ye,
	UnresolvedReferenceError: () => dr,
	ValidationError: () => uo,
	arrayOf: () => h0,
	bool: () => p0,
	byte: () => x0,
	chars: () => C0,
	concat: () => B0,
	dynamicArrayOf: () => V0,
	f16: () => z0,
	f32: () => A0,
	f32Array: () => tb,
	f64Array: () => nb,
	generic: () => U0,
	genericEnum: () => R0,
	i16: () => v0,
	i16Array: () => J0,
	i32: () => $0,
	i32Array: () => eb,
	i8: () => g0,
	i8Array: () => Z0,
	keyed: () => D0,
	object: () => O0,
	optional: () => j0,
	string: () => m0,
	tupleOf: () => Y0,
	u16: () => T0,
	u16Array: () => K0,
	u32: () => I0,
	u32Array: () => Q0,
	u8: () => Of,
	u8Array: () => H0,
	u8ClampedArray: () => X0
});
var dr = class kf extends Error {
	constructor(t) {
		super(t), Object.setPrototypeOf(this, kf.prototype);
	}
}, uo = class Af extends Error {
	constructor(t) {
		super(t), Object.setPrototypeOf(this, Af.prototype);
	}
}, a0 = class {
	constructor() {
		ve(this, "size", NaN), ve(this, "unbounded", this), ve(this, "isUnbounded", !0);
	}
	add() {
		return this;
	}
	fork() {
		return this;
	}
}, c0 = new a0(), Ye = class Pf {
	constructor() {
		ve(this, "size", 0), ve(this, "unbounded", c0), ve(this, "isUnbounded", !1);
	}
	add(t) {
		return this.size += t, this;
	}
	fork() {
		const t = new Pf();
		return t.size = this.size, t;
	}
}, Qe = Symbol("The biggest (in amount of bytes needed) value a schema can represent"), ht = class {
	constructor() {
		ve(this, "__unwrapped");
	}
	resolveReferences(e) {}
	seekProperty(e, t) {
		return null;
	}
}, u0 = class {
	constructor(e) {
		this.key = e;
	}
}, Si = {
	STRING: "string",
	ENUM: "enum"
}, l0 = class extends ht {
	constructor(e, t) {
		super(), this._unstableElementSchema = e, this.length = t, ve(this, "elementSchema"), this.elementSchema = e;
	}
	resolveReferences(e) {
		this.elementSchema = e.resolve(this._unstableElementSchema);
	}
	write(e, t) {
		if (t.length !== this.length) throw new uo(`Expected array of length ${this.length}, got ${t.length}`);
		for (const n of t) this.elementSchema.write(e, n);
	}
	read(e) {
		const t = [];
		for (let n = 0; n < this.length; ++n) t.push(this.elementSchema.read(e));
		return t;
	}
	get maxSize() {
		return this.elementSchema.measure(Qe).size * this.length;
	}
	measure(e, t = new Ye()) {
		for (let n = 0; n < this.length; ++n) this.elementSchema.measure(e === Qe ? Qe : e[n], t);
		return t;
	}
};
function h0(e, t) {
	return new l0(e, t);
}
var f0 = class extends ht {
	constructor() {
		super(...arguments), ve(this, "maxSize", 1);
	}
	read(e) {
		return e.readBool();
	}
	write(e, t) {
		e.writeBool(t);
	}
	measure(e, t = new Ye()) {
		return t.add(1);
	}
}, p0 = new f0(), Cf = class gi extends ht {
	static get _encoder() {
		return gi._cachedEncoder || (gi._cachedEncoder = new TextEncoder()), gi._cachedEncoder;
	}
	read(t) {
		return t.readString();
	}
	write(t, n) {
		t.writeString(n);
	}
	measure(t, n = new Ye()) {
		if (t === Qe) return n.unbounded;
		const r = gi._encoder.encode(t);
		return n.add(r.byteLength + 1);
	}
};
ve(Cf, "_cachedEncoder");
var m0 = new Cf(), y0 = class extends ht {
	constructor() {
		super(...arguments), ve(this, "maxSize", 1);
	}
	read(e) {
		return e.readInt8();
	}
	write(e, t) {
		e.writeInt8(t);
	}
	measure(e, t = new Ye()) {
		return t.add(1);
	}
}, g0 = new y0(), w0 = class extends ht {
	constructor() {
		super(...arguments), ve(this, "maxSize", 1);
	}
	read(e) {
		return e.readUint8();
	}
	write(e, t) {
		e.writeUint8(t);
	}
	measure(e, t = new Ye()) {
		return t.add(1);
	}
}, Of = new w0(), x0 = Of, b0 = class extends ht {
	constructor() {
		super(...arguments), ve(this, "maxSize", 2);
	}
	read(e) {
		return e.readInt16();
	}
	write(e, t) {
		e.writeInt16(t);
	}
	measure(e, t = new Ye()) {
		return t.add(2);
	}
}, v0 = new b0(), S0 = class extends ht {
	constructor() {
		super(...arguments), ve(this, "maxSize", 2);
	}
	read(e) {
		return e.readUint16();
	}
	write(e, t) {
		e.writeUint16(t);
	}
	measure(e, t = new Ye()) {
		return t.add(2);
	}
}, T0 = new S0(), _0 = class extends ht {
	constructor() {
		super(...arguments), ve(this, "maxSize", 4);
	}
	read(e) {
		return e.readInt32();
	}
	write(e, t) {
		e.writeInt32(t);
	}
	measure(e, t = new Ye()) {
		return t.add(4);
	}
}, $0 = new _0(), E0 = class extends ht {
	constructor() {
		super(...arguments), ve(this, "maxSize", 4);
	}
	read(e) {
		return e.readUint32();
	}
	write(e, t) {
		e.writeUint32(t);
	}
	measure(e, t = new Ye()) {
		return t.add(4);
	}
}, I0 = new E0(), M0 = class extends ht {
	constructor() {
		super(...arguments), ve(this, "maxSize", 2);
	}
	read(e) {
		return e.readFloat16();
	}
	write(e, t) {
		e.writeFloat16(t);
	}
	measure(e, t = new Ye()) {
		return t.add(2);
	}
}, z0 = new M0(), k0 = class extends ht {
	constructor() {
		super(...arguments), ve(this, "maxSize", 4);
	}
	read(e) {
		return e.readFloat32();
	}
	write(e, t) {
		e.writeFloat32(t);
	}
	measure(e, t = new Ye()) {
		return t.add(4);
	}
}, A0 = new k0(), P0 = class extends ht {
	constructor(e) {
		super(), this.length = e;
	}
	write(e, t) {
		if (t.length !== this.length) throw new uo(`Expected char-string of length ${this.length}, got ${t.length}`);
		for (let n = 0; n < t.length; ++n) e.writeUint8(t.charCodeAt(n));
	}
	read(e) {
		let t = "";
		for (let n = 0; n < this.length; ++n) t += String.fromCharCode(e.readByte());
		return t;
	}
	measure(e, t = new Ye()) {
		return t.add(this.length);
	}
};
function C0(e) {
	return new P0(e);
}
function Zn(e) {
	return Object.entries(e);
}
function Uf(e, t) {
	const n = {};
	for (const [r, i] of Zn(t)) n[r] = e.resolve(i);
	return n;
}
var Tc = class extends ht {
	constructor(e) {
		super(), this._properties = e, ve(this, "properties"), this.properties = e;
	}
	resolveReferences(e) {
		this.properties = Uf(e, this._properties);
	}
	write(e, t) {
		for (const [n, r] of Zn(this.properties)) r.write(e, t[n]);
	}
	read(e) {
		const t = {};
		for (const [n, r] of Zn(this.properties)) t[n] = r.read(e);
		return t;
	}
	get maxSize() {
		const e = new Ye();
		for (const t of Object.values(this.properties)) t.measure(Qe, e);
		return e.size;
	}
	measure(e, t = new Ye()) {
		for (const [n, r] of Zn(this.properties)) r.measure(e === Qe ? Qe : e[n], t);
		return t;
	}
	seekProperty(e, t) {
		let n = 0;
		for (const [r, i] of Zn(this.properties)) {
			if (r === t) return {
				bufferOffset: n,
				schema: i
			};
			n += i.measure(e).size;
		}
		return null;
	}
};
function O0(e) {
	return new Tc(e);
}
var Rf = class extends ht {
	constructor(e, t, n) {
		super(), this.keyedBy = e, this._subTypeMap = n, ve(this, "_baseObject"), ve(this, "subTypeMap"), this._baseObject = new Tc(t), this.subTypeMap = n;
	}
	resolveReferences(e) {
		this._baseObject.resolveReferences(e), this.subTypeMap = Uf(e, this._subTypeMap);
	}
	write(e, t) {
		const n = t.type, r = this.subTypeMap[n] || null;
		if (r === null) throw new Error(`Unknown sub-type '${n.toString()}' in among '${JSON.stringify(Object.keys(this.subTypeMap))}'`);
		this.keyedBy === Si.ENUM ? e.writeUint8(t.type) : e.writeString(t.type), this._baseObject.write(e, t);
		for (const [i, s] of Zn(r.properties)) s.write(e, t[i]);
	}
	read(e) {
		const t = this.keyedBy === Si.ENUM ? e.readByte() : e.readString(), n = this.subTypeMap[t] || null;
		if (n === null) throw new Error(`Unknown sub-type '${t}' in among '${JSON.stringify(Object.keys(this.subTypeMap))}'`);
		const r = this._baseObject.read(e);
		if (r.type = t, n !== null) for (const [i, s] of Zn(n.properties)) r[i] = s.read(e);
		return r;
	}
	measure(e, t = new Ye()) {
		if (this._baseObject.measure(e, t), this.keyedBy === Si.ENUM) t.add(1);
		else if (e !== Qe) t.add(e.type.length + 1);
		else return t.unbounded;
		if (e === Qe) {
			const n = Object.values(this.subTypeMap).map((r) => {
				const i = t.fork();
				for (const s of Object.values(r.properties)) s.measure(Qe, i);
				return [r, i.size];
			}).reduce((r, i) => r[1] > i[1] ? r : i)[0];
			for (const r of Object.values(n.properties)) r.measure(Qe, t);
		} else {
			const n = e.type, r = this.subTypeMap[n] || null;
			if (r === null) throw new Error(`Unknown sub-type '${n.toString()}', expected one of '${JSON.stringify(Object.keys(this.subTypeMap))}'`);
			for (const [i, s] of Zn(r.properties)) s.measure(e[i], t);
		}
		return t;
	}
};
function U0(e, t) {
	return new Rf(Si.STRING, e, t);
}
function R0(e, t) {
	return new Rf(Si.ENUM, e, t);
}
function B0(e) {
	return new Tc(Object.fromEntries(e.flatMap(({ properties: t }) => Object.entries(t))));
}
var F0 = class extends ht {
	constructor(e) {
		super(), this._unstableElementType = e, ve(this, "elementType"), this.elementType = e;
	}
	resolveReferences(e) {
		this.elementType = e.resolve(this._unstableElementType);
	}
	write(e, t) {
		e.writeUint32(t.length);
		for (const n of t) this.elementType.write(e, n);
	}
	read(e) {
		const t = [], n = e.readUint32();
		for (let r = 0; r < n; ++r) t.push(this.elementType.read(e));
		return t;
	}
	get maxSize() {
		return this.measure(Qe).size;
	}
	measure(e, t = new Ye()) {
		if (e === Qe) return t.unbounded;
		t.add(4);
		for (const n of e) this.elementType.measure(n, t);
		return t;
	}
	seekProperty(e, t) {
		if (typeof t == "symbol") return null;
		const n = Number.parseInt(String(t), 10);
		if (Number.isNaN(n)) return null;
		if (e === Qe) return {
			bufferOffset: this.elementType.measure(Qe).size * n,
			schema: this.elementType
		};
		if (n >= e.length) return null;
		const r = new Ye();
		for (let i = 0; i < n; ++i) this.elementType.measure(e[i], r);
		return {
			bufferOffset: r.size,
			schema: this.elementType
		};
	}
};
function V0(e) {
	return new F0(e);
}
var Bf = class {
	constructor(e) {
		ve(this, "__unwrapped"), ve(this, "ref"), this.ref = new u0(e);
	}
	resolveReferences() {
		throw new dr("Tried to resolve a reference directly. Do it through a RefResolver instead.");
	}
	read() {
		throw new dr("Tried to read a reference directly. Resolve it instead.");
	}
	write() {
		throw new dr("Tried to write a reference directly. Resolve it instead.");
	}
	measure() {
		throw new dr("Tried to measure size of a reference directly. Resolve it instead.");
	}
	seekProperty() {
		throw new dr("Tried to seek property of a reference directly. Resolve it instead.");
	}
}, L0 = class {
	constructor() {
		ve(this, "registry", {});
	}
	hasKey(e) {
		return this.registry[e] !== void 0;
	}
	register(e, t) {
		this.registry[e] = t;
	}
	resolve(e) {
		if (e instanceof Bf) {
			const t = e.ref.key;
			if (this.registry[t] !== void 0) return this.registry[t];
			throw new dr(`Couldn't resolve reference to ${t}. Unknown key.`);
		}
		return e.resolveReferences(this), e;
	}
}, N0 = class {
	constructor(e, t) {
		this.key = e, ve(this, "__unwrapped"), ve(this, "__keyDefinition"), ve(this, "innerType"), this.innerType = t(new Bf(e)), this.resolveReferences(new L0());
	}
	resolveReferences(e) {
		e.hasKey(this.key) || (e.register(this.key, this.innerType), this.innerType.resolveReferences(e));
	}
	read(e) {
		return this.innerType.read(e);
	}
	write(e, t) {
		this.innerType.write(e, t);
	}
	get maxSize() {
		return this.measure(Qe).size;
	}
	measure(e, t = new Ye()) {
		return this.innerType.measure(e, t);
	}
	seekProperty(e, t) {
		return this.innerType.seekProperty(e, t);
	}
};
function D0(e, t) {
	return new N0(e, t);
}
var G0 = class extends ht {
	constructor(e) {
		super(), this._innerUnstableSchema = e, ve(this, "innerSchema"), this.innerSchema = e;
	}
	resolveReferences(e) {
		this.innerSchema = e.resolve(this._innerUnstableSchema);
	}
	write(e, t) {
		t != null ? (e.writeBool(!0), this.innerSchema.write(e, t)) : e.writeBool(!1);
	}
	read(e) {
		if (e.readBool()) return this.innerSchema.read(e);
	}
	get maxSize() {
		return this.measure(Qe).size;
	}
	measure(e, t = new Ye()) {
		return e !== void 0 && this.innerSchema.measure(e, t), t.add(1);
	}
};
function j0(e) {
	return new G0(e);
}
function W0(e, t) {
	return t.map((n) => e.resolve(n));
}
var q0 = class extends ht {
	constructor(e) {
		super(), this._unstableSchemas = e, ve(this, "schemas"), this.schemas = e;
	}
	resolveReferences(e) {
		this.schemas = W0(e, this._unstableSchemas);
	}
	write(e, t) {
		if (t.length !== this.schemas.length) throw new uo(`Expected tuple of length ${this.schemas.length}, got ${t.length}`);
		for (let n = 0; n < this.schemas.length; ++n) this.schemas[n].write(e, t[n]);
	}
	read(e) {
		const t = [];
		for (let n = 0; n < this.schemas.length; ++n) t.push(this.schemas[n].read(e));
		return t;
	}
	get maxSize() {
		return this.measure(Qe).size;
	}
	measure(e, t = new Ye()) {
		for (let n = 0; n < this.schemas.length; ++n) this.schemas[n].measure(e === Qe ? Qe : e[n], t);
		return t;
	}
};
function Y0(e) {
	return new q0(e);
}
var Dn = class extends ht {
	constructor(e, t) {
		super(), this.length = e, this._arrayConstructor = t, ve(this, "byteLength"), this.byteLength = e * t.BYTES_PER_ELEMENT;
	}
	write(e, t) {
		e.writeSlice(t);
	}
	read(e) {
		const t = new ArrayBuffer(this.byteLength), n = new this._arrayConstructor(t, 0, this.length);
		return e.readSlice(n, 0, this.byteLength), n;
	}
	measure(e, t = new Ye()) {
		return t.add(this.byteLength);
	}
}, H0 = (e) => new Dn(e, Uint8Array), X0 = (e) => new Dn(e, Uint8ClampedArray), K0 = (e) => new Dn(e, Uint16Array), Q0 = (e) => new Dn(e, Uint32Array), Z0 = (e) => new Dn(e, Int8Array), J0 = (e) => new Dn(e, Int16Array), eb = (e) => new Dn(e, Int32Array), tb = (e) => new Dn(e, Float32Array), nb = (e) => new Dn(e, Float64Array);
function rb() {
	const e = /* @__PURE__ */ new Uint8Array(4), t = new Uint32Array(e.buffer);
	return t[0] = 1, e[0] === 0;
}
function _c() {
	return rb() ? "big" : "little";
}
function $c(e) {
	let t = 0, n = e;
	return n && "buffer" in n && "byteOffset" in n && (t += n.byteOffset, n = n.buffer), {
		buffer: n,
		byteOffset: t,
		byteLength: e.byteLength
	};
}
var Ff = class {
	constructor(e, t) {
		ve(this, "dataView"), ve(this, "littleEndian"), ve(this, "needsByteSwap"), ve(this, "byteOffset", 0), ve(this, "endianness");
		const { byteOffset: n = 0, endianness: r = "system" } = t ?? {};
		this.byteOffset = n;
		const i = _c();
		this.endianness = r === "system" ? i : r, this.littleEndian = this.endianness === "little", this.needsByteSwap = this.endianness !== i;
		const s = $c(e);
		this.byteOffset += s.byteOffset, this.dataView = new DataView(s.buffer);
	}
	get currentByteOffset() {
		return this.byteOffset;
	}
	seekTo(e) {
		this.byteOffset = e;
	}
	skipBytes(e) {
		this.byteOffset += e;
	}
}, li = class extends Ff {
	constructor() {
		super(...arguments), ve(this, "_cachedTextDecoder");
	}
	get _textDecoder() {
		return this._cachedTextDecoder || (this._cachedTextDecoder = new TextDecoder(void 0, { fatal: !0 })), this._cachedTextDecoder;
	}
	readBool() {
		return this.dataView.getUint8(this.byteOffset++) !== 0;
	}
	readByte() {
		return this.dataView.getUint8(this.byteOffset++);
	}
	readInt8() {
		return this.dataView.getInt8(this.byteOffset++);
	}
	readUint8() {
		return this.dataView.getUint8(this.byteOffset++);
	}
	readInt16() {
		const e = this.dataView.getInt16(this.byteOffset, this.littleEndian);
		return this.byteOffset += 2, e;
	}
	readUint16() {
		const e = this.dataView.getUint16(this.byteOffset, this.littleEndian);
		return this.byteOffset += 2, e;
	}
	readInt32() {
		const e = this.dataView.getInt32(this.byteOffset, this.littleEndian);
		return this.byteOffset += 4, e;
	}
	readUint32() {
		const e = this.dataView.getUint32(this.byteOffset, this.littleEndian);
		return this.byteOffset += 4, e;
	}
	readFloat16() {
		const e = this.dataView.getFloat16(this.byteOffset, this.littleEndian);
		return this.byteOffset += 2, e;
	}
	readFloat32() {
		const e = this.dataView.getFloat32(this.byteOffset, this.littleEndian);
		return this.byteOffset += 4, e;
	}
	readString() {
		let e = 0;
		for (; this.byteOffset + e < this.dataView.byteLength && this.dataView.getUint8(this.byteOffset + e++) !== 0;);
		const t = this._textDecoder.decode(new Uint8Array(this.dataView.buffer, this.byteOffset, e - 1));
		return this.byteOffset += e, t;
	}
	readSlice(e, t, n) {
		const r = $c(e), i = new Uint8Array(r.buffer, r.byteOffset + t), s = e.BYTES_PER_ELEMENT;
		if (this.needsByteSwap && s > 1) for (let o = 0; o < n; o += s) for (let c = s - 1; c >= 0; c--) i[o + c] = this.dataView.getUint8(this.byteOffset++);
		else i.set(new Uint8Array(this.dataView.buffer, this.byteOffset, n)), this.byteOffset += n;
	}
}, Ir = class extends Ff {
	constructor() {
		super(...arguments), ve(this, "_cachedTextEncoder");
	}
	get _textEncoder() {
		return this._cachedTextEncoder || (this._cachedTextEncoder = new TextEncoder()), this._cachedTextEncoder;
	}
	writeBool(e) {
		this.dataView.setUint8(this.byteOffset++, e ? 1 : 0);
	}
	writeByte(e) {
		this.dataView.setUint8(this.byteOffset++, e);
	}
	writeInt8(e) {
		this.dataView.setInt8(this.byteOffset++, e);
	}
	writeUint8(e) {
		this.dataView.setUint8(this.byteOffset++, e);
	}
	writeInt16(e) {
		this.dataView.setInt16(this.byteOffset, e, this.littleEndian), this.byteOffset += 2;
	}
	writeUint16(e) {
		this.dataView.setUint16(this.byteOffset, e, this.littleEndian), this.byteOffset += 2;
	}
	writeInt32(e) {
		this.dataView.setInt32(this.byteOffset, e, this.littleEndian), this.byteOffset += 4;
	}
	writeUint32(e) {
		this.dataView.setUint32(this.byteOffset, e, this.littleEndian), this.byteOffset += 4;
	}
	writeFloat16(e) {
		this.dataView.setFloat16(this.byteOffset, e, this.littleEndian), this.byteOffset += 2;
	}
	writeFloat32(e) {
		this.dataView.setFloat32(this.byteOffset, e, this.littleEndian), this.byteOffset += 4;
	}
	writeString(e) {
		const t = this._textEncoder.encodeInto(e, new Uint8Array(this.dataView.buffer, this.byteOffset));
		this.byteOffset += t.written, this.dataView.setUint8(this.byteOffset++, 0);
	}
	writeSlice(e) {
		const t = $c(e), n = new Uint8Array(t.buffer, t.byteOffset, t.byteLength), r = e.BYTES_PER_ELEMENT;
		if (this.needsByteSwap && r > 1) for (let i = 0; i < n.length; i += r) for (let s = r - 1; s >= 0; s--) this.dataView.setUint8(this.byteOffset++, n[i + s]);
		else new Uint8Array(this.dataView.buffer, this.byteOffset).set(n), this.byteOffset += n.length;
	}
};
function rt(e, t) {
	const n = "size" in e ? e.size : e.currentByteOffset, r = t - 1, i = n & r;
	"skipBytes" in e ? e.skipBytes(t - i & r) : e.add(t - i & r);
}
const sl = /* @__PURE__ */ new WeakMap();
function lo(e) {
	const t = sl.get(e);
	if (t) return t;
	const n = new Ye(), r = {};
	let i;
	for (const s in e.propTypes) {
		const o = e.propTypes[s];
		if (o === void 0) throw new Error(`Property ${s} is undefined in struct`);
		const c = n.size;
		rt(n, Vn(e) ? xn(o) : Ne(o)), i && (i.padding = n.size - c);
		const u = le(o);
		r[s] = {
			offset: n.size,
			size: u
		}, i = r[s], n.add(u);
	}
	return i && (i.padding = Et(le(e), Ne(e)) - n.size), sl.set(e, r), r;
}
const ib = (() => {
	try {
		return new Function("return true"), !0;
	} catch {
		return !1;
	}
})(), ol = /* @__PURE__ */ new WeakMap();
let al = !1;
const ls = {
	u32: "u32",
	vec2u: "u32",
	vec3u: "u32",
	vec4u: "u32",
	u16: "u16",
	i32: "i32",
	vec2i: "i32",
	vec3i: "i32",
	vec4i: "i32",
	f32: "f32",
	vec2f: "f32",
	vec3f: "f32",
	vec4f: "f32",
	f16: "f16",
	vec2h: "f16",
	vec3h: "f16",
	vec4h: "f16",
	mat2x2f: "f32",
	mat3x3f: "f32",
	mat4x4f: "f32"
}, sb = {
	uint8: "u8",
	uint8x2: "u8",
	uint8x4: "u8",
	sint8: "i8",
	sint8x2: "i8",
	sint8x4: "i8",
	unorm8: "u8",
	unorm8x2: "u8",
	unorm8x4: "u8",
	snorm8: "i8",
	snorm8x2: "i8",
	snorm8x4: "i8",
	uint16: "u16",
	uint16x2: "u16",
	uint16x4: "u16",
	sint16: "i16",
	sint16x2: "i16",
	sint16x4: "i16",
	unorm16: "u16",
	unorm16x2: "u16",
	unorm16x4: "u16",
	snorm16: "i16",
	snorm16x2: "i16",
	snorm16x4: "i16",
	float16: "f16",
	float16x2: "f16",
	float16x4: "f16",
	float32: "f32",
	float32x2: "f32",
	float32x3: "f32",
	float32x4: "f32",
	uint32: "u32",
	uint32x2: "u32",
	uint32x3: "u32",
	uint32x4: "u32",
	sint32: "i32",
	sint32x2: "i32",
	sint32x3: "i32",
	sint32x4: "i32"
}, hs = {
	u32: "setUint32",
	i32: "setInt32",
	f32: "setFloat32",
	u16: "setUint16",
	i16: "setInt16",
	f16: "setFloat16",
	u8: "setUint8",
	i8: "setInt8"
}, ob = {
	unorm8: (e) => `Math.round(${e} * 255)`,
	unorm8x2: (e) => `Math.round(${e} * 255)`,
	unorm8x4: (e) => `Math.round(${e} * 255)`,
	snorm8: (e) => `Math.round(${e} * 127)`,
	snorm8x2: (e) => `Math.round(${e} * 127)`,
	snorm8x4: (e) => `Math.round(${e} * 127)`,
	unorm16: (e) => `Math.round(${e} * 65535)`,
	unorm16x2: (e) => `Math.round(${e} * 65535)`,
	unorm16x4: (e) => `Math.round(${e} * 65535)`,
	snorm16: (e) => `Math.round(${e} * 32767)`,
	snorm16x2: (e) => `Math.round(${e} * 32767)`,
	snorm16x4: (e) => `Math.round(${e} * 32767)`
}, cl = {
	"unorm10-10-10-2": {
		writeFunction: "setUint32",
		generator: (e, t) => `output.setUint32(${e}, ((${t}.x*1023&0x3FF)<<22)|((${t}.y*1023&0x3FF)<<12)|((${t}.z*1023&0x3FF)<<2)|(${t}.w*3&3), littleEndian);
`
	},
	"unorm8x4-bgra": {
		writeFunction: "setUint8",
		generator: (e, t) => [
			"z",
			"y",
			"x",
			"w"
		].map((n, r) => `output.setUint8((${e} + ${r}), Math.round(${t}.${n} * 255), littleEndian);
`).join("")
	}
};
function ul(e, t, n, r = 0, i = !1) {
	const s = (u, a, l) => i ? `if (${a} < endOffset) { output.${u}(${a}, ${l}, littleEndian); }
` : `output.${u}(${a}, ${l}, littleEndian);
`, o = (u, a) => i ? `if (${u} < endOffset) {
${a}}
` : a;
	function c(u, a, l, h) {
		const f = [
			"i",
			"j",
			"k"
		][h] || `i${h}`;
		if (Gm(u) || rr(u)) return c(u.inner, a, l, h);
		if (Be(u) || Vn(u)) return Object.entries(lo(u)).map(([m, d]) => {
			const w = u.propTypes[m];
			return w ? c(w, `(${a} + ${d.offset})`, `${l}.${m}`, h) : "";
		}).join("");
		if (Ze(u) || Tr(u)) {
			if (u.elementCount === 0) throw new Error("Cannot write using a runtime-sized schema.");
			const m = Et(le(u.elementType), Ne(u)), d = u.elementCount * m, w = i ? `Math.min(${l}.byteLength, Math.max(0, endOffset - (${a})))` : `Math.min(${l}.byteLength, ${d})`;
			let g = `if (ArrayBuffer.isView(${l})) {
`;
			return g += `  new Uint8Array(output.buffer).set(new Uint8Array(${l}.buffer, ${l}.byteOffset, ${w}), output.byteOffset + (${a}));
`, g += `} else {
`, g += `for (let ${f} = 0; ${f} < ${u.elementCount}; ${f}++) {
`, i && (g += `if ((${a} + ${f} * ${m}) >= endOffset) return;
`), g += c(u.elementType, `(${a} + ${f} * ${m})`, `${l}[${f}]`, h + 1), g += `}
`, g += `}
`, g;
		}
		if (Me(u)) {
			if (Ua(u)) throw new Error("Compiled writers do not support boolean vectors");
			const m = ls[u.type], d = le(u.primitive), w = hs[m];
			return Array.from({ length: u.componentCount }, (g, v) => s(w, `(${a} + ${v * d})`, `${l}[${v}]`)).join("");
		}
		if (yn(u)) {
			const m = ls[u.type], d = hs[m], w = Xl(u) ? 2 : Kl(u) ? 3 : 4, g = Et(w * 4, 8), v = [
				"x",
				"y",
				"z",
				"w"
			], x = g / 4;
			return Array.from({ length: w * w }, (b, $) => {
				const O = Math.floor($ / w), F = $ % w, S = O * w + F, _ = O * x + F;
				return s(d, `(${a} + ${O * g + F * 4})`, `ArrayBuffer.isView(${l}) ? ${l}[${_}] : Array.isArray(${l}) ? ${l}[${S}] : ${l}.columns[${O}].${v[F]}`);
			}).join("");
		}
		if (ky(u)) {
			const m = u.type;
			if (m in cl) {
				const O = cl[m];
				return o(`(${a})`, O.generator(a, l));
			}
			const d = sb[m], w = hs[d], g = Rn[m], v = Me(g) ? g.componentCount : 1, x = d === "u8" || d === "i8" ? 1 : d === "u16" || d === "i16" || d === "f16" ? 2 : 4, b = [
				"x",
				"y",
				"z",
				"w"
			], $ = ob[m];
			return Array.from({ length: v }, (O, F) => {
				const S = v === 1 ? l : `${l}.${b[F]}`, _ = $ ? $(S) : S;
				return s(w, `(${a} + ${F * x})`, _);
			}).join("");
		}
		if (!Object.hasOwn(ls, u.type)) throw new Error(`Primitive ${u.type} is unsupported by compiled writer`);
		const p = ls[u.type];
		return s(hs[p], a, l);
	}
	return c(e, t, n, r);
}
function Ec(e) {
	if (!ib) {
		al || (Pe.warn("fallback", "This environment does not allow eval - using default writer as fallback"), al = !0);
		return;
	}
	const t = ol.get(e);
	if (t) return t;
	try {
		const n = ul(e, "offset", "value", 0, !1), r = `if (offset > 0 || endOffset < output.byteLength) {
${ul(e, "offset", "value", 0, !0)}} else {
${n}}
`, i = new Function("output", "offset", "value", "littleEndian=true", "endOffset=output.byteLength", r);
		return ol.set(e, i), i;
	} catch (n) {
		Pe.warn("fallback", `Failed to compile writer for schema: ${e}
Reason: ${n instanceof Error ? n.message : String(n)}
Falling back to default writer`);
	}
}
function tt(e, t) {
	e.writeUint16(Ls(t));
}
function nt(e) {
	return qa(e.readUint16());
}
const Gr = {
	bool() {
		throw new Error("Booleans are not host-shareable");
	},
	f32(e, t, n) {
		e.writeFloat32(n);
	},
	f16(e, t, n) {
		tt(e, n);
	},
	i32(e, t, n) {
		e.writeInt32(n);
	},
	u32(e, t, n) {
		e.writeUint32(n);
	},
	u16(e, t, n) {
		e.writeUint16(n);
	},
	vec2f(e, t, n) {
		e.writeFloat32(n[0]), e.writeFloat32(n[1]);
	},
	vec2h(e, t, n) {
		tt(e, n[0]), tt(e, n[1]);
	},
	vec2i(e, t, n) {
		e.writeInt32(n[0]), e.writeInt32(n[1]);
	},
	vec2u(e, t, n) {
		e.writeUint32(n[0]), e.writeUint32(n[1]);
	},
	"vec2<bool>"() {
		throw new Error("Booleans are not host-shareable");
	},
	vec3f(e, t, n) {
		e.writeFloat32(n[0]), e.writeFloat32(n[1]), e.writeFloat32(n[2]);
	},
	vec3h(e, t, n) {
		tt(e, n[0]), tt(e, n[1]), tt(e, n[2]);
	},
	vec3i(e, t, n) {
		e.writeInt32(n[0]), e.writeInt32(n[1]), e.writeInt32(n[2]);
	},
	vec3u(e, t, n) {
		e.writeUint32(n[0]), e.writeUint32(n[1]), e.writeUint32(n[2]);
	},
	"vec3<bool>"() {
		throw new Error("Booleans are not host-shareable");
	},
	vec4f(e, t, n) {
		e.writeFloat32(n[0]), e.writeFloat32(n[1]), e.writeFloat32(n[2]), e.writeFloat32(n[3]);
	},
	vec4h(e, t, n) {
		tt(e, n[0]), tt(e, n[1]), tt(e, n[2]), tt(e, n[3]);
	},
	vec4i(e, t, n) {
		e.writeInt32(n[0]), e.writeInt32(n[1]), e.writeInt32(n[2]), e.writeInt32(n[3]);
	},
	vec4u(e, t, n) {
		e.writeUint32(n[0]), e.writeUint32(n[1]), e.writeUint32(n[2]), e.writeUint32(n[3]);
	},
	"vec4<bool>"() {
		throw new Error("Booleans are not host-shareable");
	},
	mat2x2f(e, t, n) {
		for (let r = 0; r < n.length; ++r) e.writeFloat32(n[r]);
	},
	mat3x3f(e, t, n) {
		for (let r = 0; r < n.length; ++r) e.writeFloat32(n[r]);
	},
	mat4x4f(e, t, n) {
		for (let r = 0; r < n.length; ++r) e.writeFloat32(n[r]);
	},
	struct(e, t, n) {
		const r = Ne(t);
		rt(e, r);
		for (const [i, s] of Object.entries(t.propTypes)) rt(e, Ne(s)), Gs(e, s, n[i]);
		rt(e, r);
	},
	array(e, t, n) {
		if (t.elementCount === 0) throw new Error("Cannot write using a runtime-sized schema.");
		const r = Ne(t);
		rt(e, r);
		const i = e.currentByteOffset;
		for (let s = 0; s < Math.min(t.elementCount, n.length); s++) rt(e, r), Gs(e, t.elementType, n[s]);
		e.seekTo(i + le(t));
	},
	ptr() {
		throw new Error("Pointers are not host-shareable");
	},
	atomic(e, t, n) {
		Gr[t.inner.type]?.(e, t, n);
	},
	decorated(e, t, n) {
		rt(e, xn(t));
		const i = e.currentByteOffset;
		Gr[t.inner?.type]?.(e, t.inner, n), e.seekTo(i + le(t));
	},
	uint8(e, t, n) {
		e.writeUint8(n);
	},
	uint8x2(e, t, n) {
		e.writeUint8(n.x), e.writeUint8(n.y);
	},
	uint8x4(e, t, n) {
		e.writeUint8(n.x), e.writeUint8(n.y), e.writeUint8(n.z), e.writeUint8(n.w);
	},
	sint8(e, t, n) {
		e.writeInt8(n);
	},
	sint8x2(e, t, n) {
		e.writeInt8(n.x), e.writeInt8(n.y);
	},
	sint8x4(e, t, n) {
		e.writeInt8(n.x), e.writeInt8(n.y), e.writeInt8(n.z), e.writeInt8(n.w);
	},
	unorm8(e, t, n) {
		e.writeUint8(Math.round(n * 255));
	},
	unorm8x2(e, t, n) {
		e.writeUint8(Math.round(n.x * 255)), e.writeUint8(Math.round(n.y * 255));
	},
	unorm8x4(e, t, n) {
		e.writeUint8(Math.round(n.x * 255)), e.writeUint8(Math.round(n.y * 255)), e.writeUint8(Math.round(n.z * 255)), e.writeUint8(Math.round(n.w * 255));
	},
	snorm8(e, t, n) {
		e.writeInt8(Math.round(n * 127));
	},
	snorm8x2(e, t, n) {
		e.writeInt8(Math.round(n.x * 127)), e.writeInt8(Math.round(n.y * 127));
	},
	snorm8x4(e, t, n) {
		e.writeInt8(Math.round(n.x * 127)), e.writeInt8(Math.round(n.y * 127)), e.writeInt8(Math.round(n.z * 127)), e.writeInt8(Math.round(n.w * 127));
	},
	uint16(e, t, n) {
		e.writeUint16(n);
	},
	uint16x2(e, t, n) {
		e.writeUint16(n.x), e.writeUint16(n.y);
	},
	uint16x4(e, t, n) {
		e.writeUint16(n.x), e.writeUint16(n.y), e.writeUint16(n.z), e.writeUint16(n.w);
	},
	sint16(e, t, n) {
		e.writeInt16(n);
	},
	sint16x2(e, t, n) {
		e.writeInt16(n.x), e.writeInt16(n.y);
	},
	sint16x4(e, t, n) {
		e.writeInt16(n.x), e.writeInt16(n.y), e.writeInt16(n.z), e.writeInt16(n.w);
	},
	unorm16(e, t, n) {
		e.writeUint16(n * 65535);
	},
	unorm16x2(e, t, n) {
		e.writeUint16(n.x * 65535), e.writeUint16(n.y * 65535);
	},
	unorm16x4(e, t, n) {
		e.writeUint16(n.x * 65535), e.writeUint16(n.y * 65535), e.writeUint16(n.z * 65535), e.writeUint16(n.w * 65535);
	},
	snorm16(e, t, n) {
		e.writeInt16(Math.round(n * 32767));
	},
	snorm16x2(e, t, n) {
		e.writeInt16(Math.round(n.x * 32767)), e.writeInt16(Math.round(n.y * 32767));
	},
	snorm16x4(e, t, n) {
		e.writeInt16(Math.round(n.x * 32767)), e.writeInt16(Math.round(n.y * 32767)), e.writeInt16(Math.round(n.z * 32767)), e.writeInt16(Math.round(n.w * 32767));
	},
	float16(e, t, n) {
		tt(e, n);
	},
	float16x2(e, t, n) {
		tt(e, n.x), tt(e, n.y);
	},
	float16x4(e, t, n) {
		tt(e, n.x), tt(e, n.y), tt(e, n.z), tt(e, n.w);
	},
	float32(e, t, n) {
		e.writeFloat32(n);
	},
	float32x2(e, t, n) {
		e.writeFloat32(n.x), e.writeFloat32(n.y);
	},
	float32x3(e, t, n) {
		e.writeFloat32(n.x), e.writeFloat32(n.y), e.writeFloat32(n.z);
	},
	float32x4(e, t, n) {
		e.writeFloat32(n.x), e.writeFloat32(n.y), e.writeFloat32(n.z), e.writeFloat32(n.w);
	},
	uint32(e, t, n) {
		e.writeUint32(n);
	},
	uint32x2(e, t, n) {
		e.writeUint32(n.x), e.writeUint32(n.y);
	},
	uint32x3(e, t, n) {
		e.writeUint32(n.x), e.writeUint32(n.y), e.writeUint32(n.z);
	},
	uint32x4(e, t, n) {
		e.writeUint32(n.x), e.writeUint32(n.y), e.writeUint32(n.z), e.writeUint32(n.w);
	},
	sint32(e, t, n) {
		e.writeInt32(n);
	},
	sint32x2(e, t, n) {
		e.writeInt32(n.x), e.writeInt32(n.y);
	},
	sint32x3(e, t, n) {
		e.writeInt32(n.x), e.writeInt32(n.y), e.writeInt32(n.z);
	},
	sint32x4(e, t, n) {
		e.writeInt32(n.x), e.writeInt32(n.y), e.writeInt32(n.z), e.writeInt32(n.w);
	},
	"unorm10-10-10-2"(e, t, n) {
		let r = 0;
		r |= (n.x * 1023 & 1023) << 22, r |= (n.y * 1023 & 1023) << 12, r |= (n.z * 1023 & 1023) << 2, r |= n.w * 3 & 3, e.writeUint32(r);
	},
	"unorm8x4-bgra"(e, t, n) {
		e.writeUint8(n.z * 255), e.writeUint8(n.y * 255), e.writeUint8(n.x * 255), e.writeUint8(n.w * 255);
	},
	disarray(e, t, n) {
		const r = Ne(t);
		rt(e, r);
		const i = e.currentByteOffset;
		for (let s = 0; s < Math.min(t.elementCount, n.length); s++) rt(e, r), Gr[t.elementType?.type]?.(e, t.elementType, n[s]);
		e.seekTo(i + le(t));
	},
	unstruct(e, t, n) {
		const r = t.propTypes;
		for (const [i, s] of Object.entries(r)) Gr[s.type]?.(e, s, n[i]);
	},
	"loose-decorated"(e, t, n) {
		rt(e, xn(t));
		const i = e.currentByteOffset;
		return (0, Gr[t.inner?.type])?.(e, t.inner, n), e.seekTo(i + le(t)), n;
	}
};
function Gs(e, t, n) {
	if (ArrayBuffer.isView(n)) {
		const i = n, s = le(t);
		i.byteLength !== s && Pe.warn("suspicious", `TypedArray size mismatch: schema expects ${s} bytes, got ${i.byteLength}. ` + (i.byteLength < s ? "Data truncated." : "Excess ignored."));
		const o = e.currentByteOffset;
		e.writeSlice(new Uint8Array(i.buffer, i.byteOffset, Math.min(i.byteLength, s))), e.seekTo(o + s);
		return;
	}
	const r = Gr[t.type];
	if (!r) throw new Error(`Cannot write data of type '${t.type}'.`);
	r(e, t, n);
}
const ab = {
	bool() {
		throw new Error("Booleans are not host-shareable");
	},
	f32(e) {
		return e.readFloat32();
	},
	f16(e) {
		return nt(e);
	},
	i32(e) {
		return e.readInt32();
	},
	u32(e) {
		return e.readUint32();
	},
	u16(e) {
		return e.readUint16();
	},
	vec2f(e) {
		return ue(e.readFloat32(), e.readFloat32());
	},
	vec3f(e) {
		return ke(e.readFloat32(), e.readFloat32(), e.readFloat32());
	},
	vec4f(e) {
		return J(e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32());
	},
	vec2h(e) {
		return it(nt(e), nt(e));
	},
	vec3h(e) {
		return $t(nt(e), nt(e), nt(e));
	},
	vec4h(e) {
		return st(nt(e), nt(e), nt(e), nt(e));
	},
	vec2i(e) {
		return Ce(e.readInt32(), e.readInt32());
	},
	vec3i(e) {
		return Ge(e.readInt32(), e.readInt32(), e.readInt32());
	},
	vec4i(e) {
		return Ue(e.readInt32(), e.readInt32(), e.readInt32(), e.readInt32());
	},
	vec2u(e) {
		return Ie(e.readUint32(), e.readUint32());
	},
	vec3u(e) {
		return we(e.readUint32(), e.readUint32(), e.readUint32());
	},
	vec4u(e) {
		return ze(e.readUint32(), e.readUint32(), e.readUint32(), e.readUint32());
	},
	"vec2<bool>"() {
		throw new Error("Booleans are not host-shareable");
	},
	"vec3<bool>"() {
		throw new Error("Booleans are not host-shareable");
	},
	"vec4<bool>"() {
		throw new Error("Booleans are not host-shareable");
	},
	mat2x2f(e) {
		return Ln(e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32());
	},
	mat3x3f(e) {
		const t = () => {
			const n = e.readFloat32();
			return e.readFloat32(), n;
		};
		return Nn(e.readFloat32(), e.readFloat32(), t(), e.readFloat32(), e.readFloat32(), t(), e.readFloat32(), e.readFloat32(), t());
	},
	mat4x4f(e) {
		return ct(e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32());
	},
	struct(e, t) {
		const n = Ne(t);
		rt(e, n);
		const r = {}, i = t.propTypes;
		for (const [s, o] of Object.entries(i)) rt(e, Ne(o)), r[s] = Hn(e, o);
		return rt(e, n), r;
	},
	array(e, t) {
		if (t.elementCount === 0) throw new Error("Cannot read using a runtime-sized schema.");
		const n = Ne(t), r = [];
		for (let i = 0; i < t.elementCount; i++) {
			rt(e, n);
			const s = Hn(e, t.elementType);
			r.push(s);
		}
		return rt(e, n), r;
	},
	ptr() {
		throw new Error("Pointers are not host-shareable");
	},
	atomic(e, t) {
		return Hn(e, t.inner);
	},
	decorated(e, t) {
		rt(e, xn(t));
		const r = e.currentByteOffset, i = Hn(e, t.inner);
		return e.seekTo(r + le(t)), i;
	},
	uint8: (e) => e.readUint8(),
	uint8x2: (e) => Ie(e.readUint8(), e.readUint8()),
	uint8x4: (e) => ze(e.readUint8(), e.readUint8(), e.readUint8(), e.readUint8()),
	sint8: (e) => e.readInt8(),
	sint8x2: (e) => Ce(e.readInt8(), e.readInt8()),
	sint8x4: (e) => Ue(e.readInt8(), e.readInt8(), e.readInt8(), e.readInt8()),
	unorm8: (e) => e.readUint8() / 255,
	unorm8x2: (e) => ue(e.readUint8() / 255, e.readUint8() / 255),
	unorm8x4: (e) => J(e.readUint8() / 255, e.readUint8() / 255, e.readUint8() / 255, e.readUint8() / 255),
	snorm8: (e) => e.readInt8() / 127,
	snorm8x2: (e) => ue(e.readInt8() / 127, e.readInt8() / 127),
	snorm8x4: (e) => J(e.readInt8() / 127, e.readInt8() / 127, e.readInt8() / 127, e.readInt8() / 127),
	uint16: (e) => e.readUint16(),
	uint16x2: (e) => Ie(e.readUint16(), e.readUint16()),
	uint16x4: (e) => ze(e.readUint16(), e.readUint16(), e.readUint16(), e.readUint16()),
	sint16: (e) => e.readInt16(),
	sint16x2: (e) => Ce(e.readInt16(), e.readInt16()),
	sint16x4: (e) => Ue(e.readInt16(), e.readInt16(), e.readInt16(), e.readInt16()),
	unorm16: (e) => e.readUint16() / 65535,
	unorm16x2: (e) => ue(e.readUint16() / 65535, e.readUint16() / 65535),
	unorm16x4: (e) => J(e.readUint16() / 65535, e.readUint16() / 65535, e.readUint16() / 65535, e.readUint16() / 65535),
	snorm16: (e) => e.readInt16() / 32767,
	snorm16x2: (e) => ue(e.readInt16() / 32767, e.readInt16() / 32767),
	snorm16x4: (e) => J(e.readInt16() / 32767, e.readInt16() / 32767, e.readInt16() / 32767, e.readInt16() / 32767),
	float16(e) {
		return nt(e);
	},
	float16x2: (e) => ue(nt(e), nt(e)),
	float16x4: (e) => J(nt(e), nt(e), nt(e), nt(e)),
	float32: (e) => e.readFloat32(),
	float32x2: (e) => ue(e.readFloat32(), e.readFloat32()),
	float32x3: (e) => ke(e.readFloat32(), e.readFloat32(), e.readFloat32()),
	float32x4: (e) => J(e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32()),
	uint32: (e) => e.readUint32(),
	uint32x2: (e) => Ie(e.readUint32(), e.readUint32()),
	uint32x3: (e) => we(e.readUint32(), e.readUint32(), e.readUint32()),
	uint32x4: (e) => ze(e.readUint32(), e.readUint32(), e.readUint32(), e.readUint32()),
	sint32: (e) => e.readInt32(),
	sint32x2: (e) => Ce(e.readInt32(), e.readInt32()),
	sint32x3: (e) => Ge(e.readInt32(), e.readInt32(), e.readInt32()),
	sint32x4: (e) => Ue(e.readInt32(), e.readInt32(), e.readInt32(), e.readInt32()),
	"unorm10-10-10-2"(e) {
		const t = e.readUint32(), n = (t >> 22) / 1023, r = (t >> 12 & 1023) / 1023, i = (t >> 2 & 1023) / 1023, s = (t & 3) / 3;
		return J(n, r, i, s);
	},
	"unorm8x4-bgra"(e) {
		const t = e.readByte() / 255, n = e.readByte() / 255, r = e.readByte() / 255, i = e.readByte() / 255;
		return J(r, n, t, i);
	},
	unstruct(e, t) {
		const n = {}, r = t.propTypes;
		for (const [i, s] of Object.entries(r)) n[i] = Hn(e, s);
		return n;
	},
	disarray(e, t) {
		const n = Ne(t), r = [];
		for (let i = 0; i < t.elementCount; i++) rt(e, n), r.push(Hn(e, t.elementType));
		return rt(e, n), r;
	},
	"loose-decorated"(e, t) {
		rt(e, xn(t));
		const n = e.currentByteOffset, r = Hn(e, t.inner);
		return e.seekTo(n + le(t)), r;
	}
};
function Hn(e, t) {
	const n = ab[t.type];
	if (!n) throw new Error(`Cannot read data of type '${t.type}'.`);
	return n(e, t);
}
const cb = _c();
function Vf(e, t, n) {
	const r = le(t), i = e?.startOffset ?? 0;
	let s;
	Ze(t) && Array.isArray(n) ? s = n.length * Et(le(t.elementType), Ne(t.elementType)) : (ArrayBuffer.isView(n) || n instanceof ArrayBuffer) && (s = n.byteLength);
	const o = s !== void 0 ? Math.min(i + s, r) : void 0;
	return {
		startOffset: i,
		endOffset: e?.endOffset ?? o ?? r
	};
}
function Oo(e, t, n, r) {
	const { startOffset: i, endOffset: s } = Vf(r, t, n);
	if (n instanceof ArrayBuffer || ArrayBuffer.isView(n)) {
		const l = n instanceof ArrayBuffer ? new Uint8Array(n) : new Uint8Array(n.buffer, n.byteOffset, n.byteLength), h = s - i;
		l.byteLength !== h && Pe.warn("suspicious", `Buffer size mismatch: expected ${h} bytes, got ${l.byteLength}. ` + (l.byteLength < h ? "Data truncated." : "Excess ignored."));
		const f = Math.min(l.byteLength, h);
		new Uint8Array(e).set(l.subarray(0, f), i);
		return;
	}
	const o = new DataView(e), c = cb === "little", u = Ec(t);
	if (u) try {
		u(o, i, n, c, s);
		return;
	} catch (l) {
		Pe.warn("fallback", `Error when using compiled writer for data type '${t.type}' (${k(t) ?? "unnamed"}) - this is likely a bug, please submit an issue at https://github.com/software-mansion/TypeGPU/issues
Using fallback writer instead.`, l);
	}
	const a = new Ir(e);
	a.seekTo(i), Gs(a, t, n);
}
function Uo(e, t) {
	return Hn(new li(e), t);
}
function ua(e, t) {
	if (t == null) return t;
	if (Be(e) || Vn(e)) {
		const n = {}, r = t;
		for (const i of Object.keys(e.propTypes)) {
			const s = e.propTypes[i], o = r[i];
			o !== void 0 && s && (n[i] = ua(s, o));
		}
		return n;
	}
	if (Ze(e) || Tr(e)) {
		const n = e, r = {};
		for (const { idx: i, value: s } of t) r[i] = ua(n.elementType, s);
		return r;
	}
	return t;
}
const ub = _c() === "little";
function Lf(e, t, n) {
	const r = le(e);
	if (r === 0 || t === void 0 || t === null) return [];
	const i = n ?? new ArrayBuffer(r), s = new Ir(i), o = new DataView(i), c = [];
	function u(h, f, p, m) {
		if (f == null) return;
		if (Be(h) || Vn(h)) {
			const g = lo(h);
			for (const [v, x] of Object.entries(g)) {
				const b = f[v], $ = h.propTypes[v];
				b !== void 0 && $ && u($, b, p + x.offset, x.padding ?? m);
			}
			return;
		}
		if (Ze(h) || Tr(h)) {
			const g = h, v = Et(le(g.elementType), Ne(g.elementType)), x = v - le(g.elementType);
			if (ArrayBuffer.isView(f)) {
				const $ = Math.min(f.byteLength, g.elementCount * v);
				new Uint8Array(i, p, $).set(new Uint8Array(f.buffer, f.byteOffset, $)), c.push({
					start: p,
					end: p + $,
					padding: m
				});
				return;
			}
			if (Array.isArray(f)) {
				for (let $ = 0; $ < Math.min(g.elementCount, f.length); $++) u(g.elementType, f[$], p + $ * v, x);
				return;
			}
			const b = f;
			for (const $ of Object.keys(b)) {
				const O = Number($);
				Number.isNaN(O) || u(g.elementType, b[$], p + O * v, x);
			}
			return;
		}
		const d = le(h), w = Ec(h);
		w ? w(o, p, f, ub, p + d) : (s.seekTo(p), Gs(s, h, f)), c.push({
			start: p,
			end: p + d,
			padding: m
		});
	}
	u(e, t, 0);
	const a = [];
	let l = null;
	for (const h of c) l && h.start === l.end + (l.padding ?? 0) ? l = {
		start: l.start,
		end: h.end,
		padding: h.padding
	} : (l && a.push({
		gpuOffset: l.start,
		data: new Uint8Array(i, l.start, l.end - l.start).slice()
	}), l = h);
	return l && a.push({
		gpuOffset: l.start,
		data: new Uint8Array(i, l.start, l.end - l.start).slice()
	}), a;
}
function lb(e, t, n) {
	const r = Lf(t, n, e), i = new Uint8Array(e);
	for (const { data: s, gpuOffset: o } of r) i.set(s, o);
}
var ll = class Nf extends Error {
	constructor(t) {
		super(`Resource '${k(t) ?? "<unnamed>"}' cannot be bound as 'storage'. Use .$usage('storage') to allow it.`), Object.setPrototypeOf(this, Nf.prototype);
	}
};
function Ki(e) {
	return e instanceof gr;
}
function hb(e) {
	return Ki(e) && e.resourceType === "uniform";
}
function fb(e) {
	return Ki(e) && e.resourceType === "mutable";
}
function pb(e) {
	return Ki(e) && e.resourceType === "readonly";
}
var gr = class la {
	[T];
	[_t];
	resourceType;
	static {
		la.prototype[y] = !0, ai(ci(la.prototype, {
			asString() {
				return `${this.resourceType}BufferBinding:${k(this) ?? "<unnamed>"}`;
			},
			resolve(t) {
				const n = this.buffer.dataType, r = t.makeUniqueIdentifier(k(this), "global"), { group: i, binding: s } = t.allocateFixedEntry(this.resourceType === "uniform" ? { uniform: n } : {
					storage: n,
					access: this.resourceType
				}, this.buffer);
				return t.gen.declareGlobalVar({
					group: i,
					binding: s,
					scope: this.resourceType,
					id: r,
					dataType: n,
					init: void 0
				});
			}
		}), {
			codegenMode: { getBaseSnippet(t) {
				return I(t, this.buffer.dataType, this.resourceType, !1);
			} },
			simulateMode: {
				get(t) {
					return t.buffers.has(this.buffer) || t.buffers.set(this.buffer, Qr(this.buffer.dataType, this.buffer.initial)), t.buffers.get(this.buffer);
				},
				set(t, n) {
					t.buffers.set(this.buffer, n);
				}
			},
			normalMode: {
				get() {
					throw new Su(Fs() ? `Cannot access ${String(this.buffer)}. TypeGPU functions that depends on GPU resources need to be part of a compute dispatch, draw call or simulation` : ".$ is inaccessible during normal JS execution. Try `.read()`");
				},
				set() {
					throw new Su(Fs() ? `Cannot access ${String(this.buffer)}. TypeGPU functions that depends on GPU resources need to be part of a compute dispatch, draw call or simulation` : ".$ is inaccessible during normal JS execution. Try `.write()`");
				}
			}
		});
	}
	constructor(t, n) {
		this.resourceType = t, this[_t] = n, this[T] = {
			type: t,
			buffer: n,
			label: void 0
		};
	}
	get buffer() {
		return this[T].buffer;
	}
	$name(t) {
		return ie(this, t), this;
	}
	write(t, n) {
		this.buffer.write(t, n);
	}
	writePartial(t) {
		this.buffer.writePartial(t);
	}
	patch(t) {
		this.buffer.patch(t);
	}
	read() {
		return this.buffer.read();
	}
};
const hl = /* @__PURE__ */ new WeakMap();
function db(e) {
	if (!Bs(e)) throw new Error(`Cannot call as('mutable') on ${e}, as it is not allowed to be used as storage. To allow it, call .$usage('storage') when creating the buffer.`);
	let t = hl.get(e);
	return t || (t = new gr("mutable", e), hl.set(e, t)), t;
}
const fl = /* @__PURE__ */ new WeakMap();
function mb(e) {
	if (!Bs(e)) throw new Error(`Cannot call as('readonly') on ${e}, as it is not allowed to be used as storage. To allow it, call .$usage('storage') when creating the buffer.`);
	let t = fl.get(e);
	return t || (t = new gr("readonly", e), fl.set(e, t)), t;
}
const pl = /* @__PURE__ */ new WeakMap();
function yb(e) {
	if (!uh(e)) throw new Error(`Cannot call as('uniform') on ${e}, as it is not allowed to be used as a uniform. To allow it, call .$usage('uniform') when creating the buffer.`);
	let t = pl.get(e);
	return t || (t = new gr("uniform", e), pl.set(e, t)), t;
}
function Df(e) {
	return cc(e, "isContiguous");
}
function Gf(e) {
	return cc(e, "longestContiguousPrefix");
}
const er = Symbol("indirectOffset"), tr = Symbol("indirectContiguous");
function gb(e) {
	return typeof e == "object" && e !== null && er in e && tr in e;
}
function wi(e, t) {
	return {
		[er]: e,
		[tr]: t
	};
}
function Ic(e, t) {
	if (t === er) return e[er];
	if (t === tr) return e[tr];
}
function Mc(e, t, n = le(e)) {
	const r = Gt(e), i = Me(r) ? r.componentCount : void 0;
	if (i !== void 0) {
		const s = le(r.primitive);
		return xb(wi(t, n), s, i);
	}
	return Be(r) ? vb(r, wi(t, n)) : Ze(r) ? bb(r, wi(t, n)) : wi(t, n);
}
function wb(e, t = 0) {
	return Mc(e, t, le(e));
}
function xb(e, t, n) {
	const r = e[er];
	return new Proxy(e, { get(i, s) {
		const o = Ic(i, s);
		if (o !== void 0) return o;
		const c = s === "x" || s === "0" ? 0 : s === "y" || s === "1" ? 1 : s === "z" || s === "2" ? 2 : s === "w" || s === "3" ? 3 : -1;
		if (c < 0 || c >= n) return;
		const u = c * t, a = Math.max(0, i[tr] - u);
		return wi(r + u, a);
	} });
}
function bb(e, t) {
	const n = e.elementType, r = le(n), i = Et(r, Ne(n)), s = i > r;
	return new Proxy(t, { get(o, c) {
		const u = Ic(o, c);
		if (u !== void 0) return u;
		if (c === "length") return e.elementCount;
		if (typeof c != "string") return;
		const a = Number(c);
		if (!Number.isInteger(a) || a < 0 || a >= e.elementCount) return;
		const l = a * i, h = Df(n) ? Math.max(0, o[tr] - l) : r + Gf(n), f = s ? Math.min(h, r) : h;
		return Mc(n, o[er] + l, f);
	} });
}
function vb(e, t) {
	const n = lo(e), r = e.propTypes, i = Object.keys(r), s = /* @__PURE__ */ new Map();
	let o = 0;
	for (let c = 0; c < i.length; c++) {
		const u = i[c];
		if (!u) continue;
		const a = r[u];
		if (!a) continue;
		const l = n[u], h = l.padding ?? 0, f = Df(a);
		if (!(c === i.length - 1 || h > 0 || !f)) continue;
		const p = l.offset + (f ? l.size : Gf(a));
		for (let m = o; m <= c; m++) {
			const d = i[m];
			if (!d) continue;
			const w = n[d];
			s.set(d, {
				offset: w.offset,
				runEnd: p
			});
		}
		o = c + 1;
	}
	return new Proxy(t, { get(c, u) {
		const a = Ic(c, u);
		if (a !== void 0) return a;
		if (typeof u != "string") return;
		const l = s.get(u);
		if (!l) return;
		const h = Math.max(0, c[tr] - l.offset), f = Math.max(0, l.runEnd - l.offset), p = r[u];
		if (p) return Mc(p, c[er] + l.offset, le(e) === l.runEnd ? h : f);
	} });
}
function Sb(e) {
	const t = Gt(e);
	if (Be(t)) {
		const n = lo(t), r = t.propTypes, i = Object.keys(r);
		for (let s = 0; s < i.length; s++) {
			const o = i[s];
			if (!o) continue;
			const c = n[o], u = c.padding ?? 0, a = c.offset + c.size;
			if (s === i.length - 1 || u > 0) return a;
		}
		return 0;
	}
	if (Ze(t)) {
		const n = t.elementType, r = le(n), i = Et(r, Ne(n)), s = le(e);
		return Number.isFinite(s) ? i > r ? r : s : r;
	}
	return le(e);
}
function _s(e, t) {
	if (!t) return {
		offset: 0,
		contiguous: Sb(e)
	};
	const n = t(wb(e));
	if (gb(n)) return {
		offset: n[er],
		contiguous: n[tr]
	};
	throw new Error("memoryLayoutOf: accessor did not return a schema element. Make sure the accessor navigates to a field or element of the schema (e.g. `(s) => s.position.x`).");
}
function jf(e, t) {
	const n = Object.values(e).flatMap((s) => Object.values(s.entries)).filter((s) => s !== null), r = n.filter((s) => "uniform" in s).length, i = n.filter((s) => "storage" in s).length;
	r > t.maxUniformBuffersPerShaderStage && Pe.warn("webgpu-limits-exceeded", `Total number of uniform buffers (${r}) exceeds maxUniformBuffersPerShaderStage (${t.maxUniformBuffersPerShaderStage}). Consider:
1. Grouping some of the uniforms into one using 'd.struct',
2. Increasing the limit when requesting a device or creating a root.`), i > t.maxStorageBuffersPerShaderStage && Pe.warn("webgpu-limits-exceeded", `Total number of storage buffers (${i}) exceeds maxStorageBuffersPerShaderStage (${t.maxStorageBuffersPerShaderStage}).`);
}
function Tb(e) {
	return Be(e) || Ze(e) ? Et(Ne(e), 16) : Ne(e);
}
function ha(e) {
	if (Ze(e)) {
		ha(e.elementType);
		const t = Et(le(e.elementType), Ne(e.elementType));
		t % 16 !== 0 && Pe.warn("uniform-schema-misaligned", `Schema '${k(e.elementType) ?? "<unnamed>"}' is used in an array in a uniform buffer, and its stride (${t}) is not a multiple of 16.
This is not portable (see https://www.w3.org/TR/WGSL/#address-space-layout-constraints), and will break on some devices.
To address this, put the element schema in a struct and wrap the prop in 'd.align(16, ...)', or use a different schema like 'vec4f'.`);
	}
	if (Be(e)) {
		Object.values(e.propTypes).forEach(ha), Object.entries(e.propTypes).forEach(([n, r]) => {
			const i = _s(e, (o) => o[n]).offset, s = Tb(r);
			i % s && Pe.warn("uniform-schema-misaligned", `Schema '${k(e) ?? "<unnamed>"}' is used in a uniform buffer, and its property '${n}' does not meet required alignment (offset is ${i}, required alignment is ${s}).
This is not portable (see https://www.w3.org/TR/WGSL/#address-space-layout-constraints), and will break on some devices.
To address this, wrap the property '${n}' in 'd.align(${s}, ...)'.`);
		});
		const t = Object.keys(e.propTypes);
		for (let n = 0; n < t.length - 1; n++) {
			const r = t[n], i = t[n + 1];
			De(r && i);
			const s = e.propTypes[r];
			if (De(s), !Be(s)) continue;
			const o = Et(le(s), 16), c = _s(e, (a) => a[r]).offset, u = _s(e, (a) => a[i]).offset - c;
			o > u && Pe.warn("uniform-schema-misaligned", `Schema '${k(e) ?? "<unnamed>"}' is used in a uniform buffer, and the difference between memory offsets of '${r}' and '${i}' props (${u}) is less than recommended (${o}).
This is not portable (see https://www.w3.org/TR/WGSL/#address-space-layout-constraints), and will break on some devices.
To address this, wrap the '${r}' prop in 'd.size(${o}, ...)'.`);
		}
	}
}
const _b = {
	uniform: yb,
	mutable: db,
	readonly: mb
};
function fs(e, t, n) {
	return Sr(t) ? new dl(e, t, n) : new dl(e, t, n, ["storage", "uniform"]);
}
var dl = class {
	[y];
	[T];
	resourceType = "buffer";
	#e;
	#t = !1;
	#n;
	get #r() {
		return this.#n ??= new ArrayBuffer(le(this.dataType));
	}
	#i;
	#s;
	#a;
	initial;
	usableAsUniform = !1;
	usableAsStorage = !1;
	usableAsVertex = !1;
	usableAsIndex = !1;
	usableAsIndirect = !1;
	constructor(e, t, n, r) {
		this[T] = {
			type: "buffer",
			device: e.device,
			dataType: t,
			flags: GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
			usages: [],
			raw: void 0,
			label: void 0
		}, this.#a = r, On(n) ? (this.#e = !1, this[T].raw = n) : (this.#e = !0, typeof n == "function" ? this.#s = n : this.initial = n), this[y] = {
			root: e,
			materialize: () => {
				if (this.#t) throw new Error("This buffer has been destroyed");
				const i = this[T];
				return i.raw || (i.raw = i.device.createBuffer({
					size: le(i.dataType),
					usage: i.flags,
					mappedAtCreation: !!this.initial || !!this.#s,
					label: k(this) ?? "<unnamed>"
				}), (this.initial || this.#s) && (this.#s ? this.#s(this) : this.initial && Oo(this.#o(), this.dataType, this.initial), this.#c())), i.raw;
			}
		};
	}
	get dataType() {
		return this[T].dataType;
	}
	get flags() {
		return this[T].flags;
	}
	set flags(e) {
		this[T].flags = e;
	}
	get buffer() {
		return this[y].materialize();
	}
	get destroyed() {
		return this.#t;
	}
	get arrayBuffer() {
		return this.buffer.mapState === "mapped" ? this.#o() : this.#r;
	}
	#o() {
		const e = this[T].raw;
		if (!e || e.mapState !== "mapped") throw new Error("Buffer is not mapped.");
		return this.#i ??= e.getMappedRange(), this.#i;
	}
	#c() {
		const e = this[T].raw;
		!e || e.mapState !== "mapped" || (this.#i = void 0, e.unmap());
	}
	$name(e) {
		ie(this, e);
		const t = this[T].raw;
		return t && (t.label = e), this;
	}
	$usage(...e) {
		for (const t of e) {
			if (this.#a?.includes(t)) throw new Error(`Buffer of type ${this.dataType.type} cannot be used as ${t}`);
			t === "uniform" && ha(this.dataType), this.flags |= t === "uniform" ? GPUBufferUsage.UNIFORM : 0, this.flags |= t === "storage" ? GPUBufferUsage.STORAGE : 0, this.flags |= t === "vertex" ? GPUBufferUsage.VERTEX : 0, this.flags |= t === "index" ? GPUBufferUsage.INDEX : 0, this.flags |= t === "indirect" ? GPUBufferUsage.INDIRECT : 0, this.usableAsUniform = this.usableAsUniform || t === "uniform", this.usableAsStorage = this.usableAsStorage || t === "storage", this.usableAsVertex = this.usableAsVertex || t === "vertex", this.usableAsIndex = this.usableAsIndex || t === "index", this.usableAsIndirect = this.usableAsIndirect || t === "indirect", this[T].usages.includes(t) || this[T].usages.push(t);
		}
		return this;
	}
	$addFlags(e) {
		if (!this.#e) throw new Error("Cannot add flags to a buffer that is not managed by TypeGPU.");
		return e & GPUBufferUsage.MAP_READ ? (this.flags = GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ, this) : e & GPUBufferUsage.MAP_WRITE ? (this.flags = GPUBufferUsage.COPY_SRC | GPUBufferUsage.MAP_WRITE, this) : (this.flags |= e, this);
	}
	compileWriter() {
		Ec(this.dataType);
	}
	write(e, t) {
		const n = this.buffer;
		if (n.mapState === "mapped") {
			const o = this.#o();
			if (e instanceof ArrayBuffer && e === o) return;
			Oo(o, this.dataType, e, t);
			return;
		}
		e instanceof ArrayBuffer && e === this.#r || Oo(this.#r, this.dataType, e, t);
		const { startOffset: r, endOffset: i } = Vf(t, this.dataType, e), s = i - r;
		this[T].device.queue.writeBuffer(n, r, this.#r, r, s);
	}
	writePartial(e) {
		this.patch(ua(this.dataType, e));
	}
	patch(e) {
		const t = this.buffer;
		if (t.mapState === "mapped") lb(this.#o(), this.dataType, e);
		else {
			const n = Lf(this.dataType, e, this.#r);
			for (const { data: r, gpuOffset: i } of n) this[T].device.queue.writeBuffer(t, i, r);
		}
	}
	clear(e) {
		const t = this.buffer;
		if (e) {
			e[y].rawEncoder.clearBuffer(t);
			return;
		}
		if (t.mapState === "mapped") {
			new Uint8Array(this.#o()).fill(0);
			return;
		}
		const n = this[T].device.createCommandEncoder();
		n.clearBuffer(t), this[T].device.queue.submit([n.finish()]);
	}
	copyFrom(e, t) {
		if (this.buffer.mapState === "mapped") throw new Error("Cannot copy to a mapped buffer.");
		const n = le(this.dataType);
		if (t) {
			t[y].rawEncoder.copyBufferToBuffer(e.buffer, 0, this.buffer, 0, n);
			return;
		}
		const r = this[T].device.createCommandEncoder();
		r.copyBufferToBuffer(e.buffer, 0, this.buffer, 0, n), this[T].device.queue.submit([r.finish()]);
	}
	async read() {
		const e = this.buffer;
		if (e.mapState === "mapped") return Uo(this.#o(), this.dataType);
		if (e.usage & GPUBufferUsage.MAP_READ) {
			await e.mapAsync(GPUMapMode.READ);
			const i = Uo(this.#o(), this.dataType);
			return this.#c(), i;
		}
		const t = this[T].device.createBuffer({
			size: le(this.dataType),
			usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
		}), n = this[T].device.createCommandEncoder();
		n.copyBufferToBuffer(e, 0, t, 0, le(this.dataType)), this[T].device.queue.submit([n.finish()]), await t.mapAsync(GPUMapMode.READ, 0, le(this.dataType));
		const r = Uo(t.getMappedRange(), this.dataType);
		return t.unmap(), t.destroy(), r;
	}
	as(e) {
		return _b[e](this);
	}
	destroy() {
		this.#t || (this.#t = !0, this.#i = void 0, this.#e && this[T].raw?.destroy());
	}
	toString() {
		return `buffer:${k(this) ?? "<unnamed>"}`;
	}
}, Wf = class fa {
	bindings;
	constructor(t) {
		this.bindings = t;
	}
	with(t, n) {
		return new fa([...this.bindings, [Bi(t) || Fi(t) ? t.slot : t, n]]);
	}
	pipe(t) {
		const n = t(this);
		return new fa([...this.bindings, ...n.bindings]);
	}
};
function* $b(e) {
	let t = 0;
	for (;;) e.has(t) || (yield t), t++;
}
function Eb(e, t) {
	return new Yf(Sf(), e, t);
}
function Ib(e, t) {
	return new Yf(Tf(), e, t);
}
function zc(e) {
	const t = e;
	return t?.resourceType === "sampler" && !!t[y];
}
function kc(e) {
	const t = e;
	return t?.resourceType === "sampler-comparison" && !!t[y];
}
var Mb = class qf {
	[y] = { materialize: void 0 };
	resourceType;
	schema;
	#e;
	static {
		ai(ci(qf.prototype, {
			asString() {
				return `${this.resourceType}:${k(this) ?? "<unnamed>"}`;
			},
			resolve(t) {
				const n = t.makeUniqueIdentifier(k(this), "global"), r = t.allocateLayoutEntry(this.#e.layout);
				return t.addDeclaration(`@group(${r}) @binding(${this.#e.idx}) var ${n}: ${t.resolve(this.schema).value};`, n), I(n, this.schema, "handle");
			}
		}), {
			codegenMode: { getBaseSnippet(t) {
				return I(t, this.schema, "handle", !1);
			} },
			normalMode: { get() {
				throw new Error("Direct access to sampler values is possible only as part of a compute dispatch or draw call.");
			} }
		});
	}
	constructor(t, n) {
		this.schema = t, this.#e = n, this.resourceType = t.type === "sampler_comparison" ? "sampler-comparison" : "sampler", ie(this, n.key);
	}
}, Yf = class Hf {
	[y];
	[T];
	resourceType;
	schema;
	#e;
	static {
		ai(ci(Hf.prototype, {
			asString() {
				return `${this.resourceType}:${k(this) ?? "<unnamed>"}`;
			},
			resolve(t) {
				const n = t.makeUniqueIdentifier(k(this), "global"), { group: r, binding: i } = t.allocateFixedEntry(this.schema.type === "sampler_comparison" ? { sampler: "comparison" } : { sampler: this.#e ? "filtering" : "non-filtering" }, this);
				return t.addDeclaration(`@group(${r}) @binding(${i}) var ${n}: ${t.resolve(this.schema).value};`, n), I(n, this.schema, "handle");
			}
		}), {
			codegenMode: { getBaseSnippet(t) {
				return I(t, this.schema, "handle", !1);
			} },
			normalMode: { get() {
				throw new Error("Direct access to sampler values is possible only as part of a compute dispatch or draw call.");
			} }
		});
	}
	constructor(t, n, r) {
		this.schema = t, this.resourceType = t.type === "sampler_comparison" ? "sampler-comparison" : "sampler", this[T] = {
			type: this.resourceType,
			device: r.device,
			props: n,
			raw: void 0,
			label: void 0
		}, this[y] = {
			root: r,
			materialize: () => {
				const i = this[T];
				return i.raw || (i.raw = i.device.createSampler({
					...i.props,
					label: k(this) ?? "<unnamed>"
				})), i.raw;
			}
		}, this.#e = n.minFilter === "linear" || n.magFilter === "linear" || n.mipmapFilter === "linear";
	}
	$name(t) {
		return ie(this, t), this;
	}
}, zb = class {
	resourceType = "external-texture";
	[y] = !0;
	schema;
	#e;
	constructor(e, t) {
		this.schema = e, this.#e = t, ie(this, t.key);
	}
	[Ae](e) {
		const t = e.makeUniqueIdentifier(k(this), "global"), n = e.allocateLayoutEntry(this.#e.layout);
		return e.addDeclaration(`@group(${n}) @binding(${this.#e.idx}) var ${t}: ${e.resolve(this.schema).value};`, t), I(t, kx(), "handle");
	}
	get [Ht]() {
		const e = this.schema;
		return new Proxy({
			[y]: !0,
			get [Jn]() {
				return I(this, e, "handle", !1);
			},
			[Ae]: (t) => t.resolve(this),
			toString: () => `textureExternal:${k(this) ?? "<unnamed>"}.$`
		}, Jr);
	}
	get $() {
		if (Zs()) return this[Ht];
		throw new Error("Direct access to texture views values is possible only as part of a compute dispatch or draw call. Try .read() or .write() instead");
	}
	toString() {
		return `textureExternal:${k(this) ?? "<unnamed>"}`;
	}
};
const kb = {
	channelType: q,
	vectorType: J,
	sampleTypes: ["depth", "unfilterable-float"],
	texelSize: "non-copyable"
}, Ab = {
	channelType: q,
	vectorType: J,
	sampleTypes: ["depth", "unfilterable-float"],
	texelSize: 2
}, Pb = {
	channelType: q,
	vectorType: J,
	sampleTypes: ["depth", "unfilterable-float"],
	texelSize: 4
}, Cb = {
	channelType: R,
	vectorType: ze,
	sampleTypes: ["uint"],
	texelSize: 1
}, ml = /* @__PURE__ */ new Map();
function ho(e) {
	let t = ml.get(e);
	return t === void 0 && (t = Ob(e), ml.set(e, t)), t;
}
function Ob(e) {
	const t = Bb(e), n = Ub(e), r = e.includes("stencil");
	return {
		channelType: t,
		vectorType: t === R ? ze : t === de ? Ue : J,
		texelSize: Fb(e),
		sampleTypes: Vb(e),
		canRenderAttachment: Rb(e),
		...n && { depthAspect: n },
		...r && { stencilAspect: Cb }
	};
}
function Ub(e) {
	if (e === "depth16unorm") return Ab;
	if (e === "depth32float" || e === "depth32float-stencil8") return Pb;
	if (e === "depth24plus" || e === "depth24plus-stencil8") return kb;
}
function Rb(e) {
	return !(e.startsWith("bc") || e.startsWith("etc2") || e.startsWith("eac") || e.startsWith("astc") || e === "rgb9e5ufloat");
}
function Bb(e) {
	return e === "stencil8" || e.includes("uint") ? R : e.includes("sint") ? de : q;
}
function Fb(e) {
	const [, t, n] = e.match(/^(rgba|bgra|rg|r)(8|16|32)/) ?? [];
	return t && n ? t.length * Number(n) / 8 : e === "stencil8" ? 1 : e === "depth16unorm" ? 2 : e === "depth32float" ? 4 : e === "depth32float-stencil8" ? 5 : e === "depth24plus" || e === "depth24plus-stencil8" ? "non-copyable" : /^(bc[14]-|etc2-rgb8|eac-r11)/.test(e) ? 8 : /^(bc|astc-|etc2-rgba|eac-rg)/.test(e) ? 16 : 4;
}
function Vb(e) {
	return e === "stencil8" ? ["uint"] : e.includes("uint") ? ["uint"] : e.includes("sint") ? ["sint"] : e.includes("depth") ? ["depth", "unfilterable-float"] : /^(r|rg|rgba)16(u|s)norm$/.test(e) ? ["unfilterable-float"] : ["float", "unfilterable-float"];
}
const Lb = /* @__PURE__ */ new Set([
	"r32float",
	"rg32float",
	"rgba32float"
]);
function Nb(e, t) {
	return Lb.has(t) && !e.features.has("float32-filterable") ? ["unfilterable-float"] : ho(t).sampleTypes;
}
function Xf(e) {
	const { videoWidth: t, videoHeight: n } = e;
	if (t && n) return {
		width: t,
		height: n
	};
	const { naturalWidth: r, naturalHeight: i } = e;
	if (r && i) return {
		width: r,
		height: i
	};
	const { codedWidth: s, codedHeight: o } = e;
	if (s && o) return {
		width: s,
		height: o
	};
	const { width: c, height: u } = e;
	if (c && u) return {
		width: c,
		height: u
	};
	throw new Error("Cannot determine dimensions of the provided image source.");
}
const Db = `
struct VertexOutput {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
}

@vertex
fn vs_main(@builtin(vertex_index) i: u32) -> VertexOutput {
  const pos = array(vec2f(-1, -1), vec2f(3, -1), vec2f(-1, 3));
  const uv = array(vec2f(0, 1), vec2f(2, 1), vec2f(0, -1));
  return VertexOutput(vec4f(pos[i], 0, 1), uv[i]);
}`, Gb = `
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var samp: sampler;

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  return textureSample(src, samp, uv);
}`, jb = `
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var samp: sampler;

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let r = textureGather(0, src, samp, uv);
  let g = textureGather(1, src, samp, uv);
  let b = textureGather(2, src, samp, uv);
  let a = textureGather(3, src, samp, uv);
  return vec4f(dot(r, vec4f(0.25)), dot(g, vec4f(0.25)), dot(b, vec4f(0.25)), dot(a, vec4f(0.25)));
}`, pa = /* @__PURE__ */ new WeakMap();
function Wb(e) {
	let t = pa.get(e);
	return t || (t = {
		vertexModule: e.createShaderModule({ code: Db }),
		filterableResources: /* @__PURE__ */ new Map(),
		layoutResources: /* @__PURE__ */ new Map()
	}, pa.set(e, t)), t;
}
function qb(e, t, n) {
	const r = Wb(e);
	let i = r.filterableResources.get(t);
	i || (i = {
		fragmentModule: e.createShaderModule({ code: t ? Gb : jb }),
		sampler: e.createSampler(t ? {
			magFilter: "linear",
			minFilter: "linear"
		} : {})
	}, r.filterableResources.set(t, i));
	const s = `${t}:${n}`;
	let o = r.layoutResources.get(s);
	if (!o) {
		const c = e.createBindGroupLayout({ entries: [{
			binding: 0,
			visibility: GPUShaderStage.FRAGMENT,
			texture: { sampleType: n }
		}, {
			binding: 1,
			visibility: GPUShaderStage.FRAGMENT,
			sampler: { type: t ? "filtering" : "non-filtering" }
		}] });
		o = {
			bindGroupLayout: c,
			pipelineLayout: e.createPipelineLayout({ bindGroupLayouts: [c] })
		}, r.layoutResources.set(s, o);
	}
	return {
		vertexModule: r.vertexModule,
		...i,
		...o
	};
}
function Kf(e) {
	const { device: t, source: n, destination: r, format: i, filterable: s, sampleType: o } = e, c = qb(t, s, o), u = t.createRenderPipeline({
		layout: c.pipelineLayout,
		vertex: { module: c.vertexModule },
		fragment: {
			module: c.fragmentModule,
			targets: [{ format: i }]
		},
		primitive: { topology: "triangle-list" }
	}), a = t.createBindGroup({
		layout: c.bindGroupLayout,
		entries: [{
			binding: 0,
			resource: n
		}, {
			binding: 1,
			resource: c.sampler
		}]
	}), l = !e.encoder, h = e.encoder ?? t.createCommandEncoder(), f = h.beginRenderPass({ colorAttachments: [{
		view: r,
		loadOp: "clear",
		storeOp: "store"
	}] });
	f.setPipeline(u), f.setBindGroup(0, a), f.draw(3), f.end(), l && t.queue.submit([h.finish()]);
}
function Yb(e) {
	pa.delete(e);
}
function Qf(e, t, n) {
	const r = ho(t), i = Nb(e, t), s = i.includes("float"), o = i.includes("unfilterable-float");
	if (!s && !o) throw new Error(`Cannot ${n} for format '${t}': only float formats are supported.`);
	if (!r.canRenderAttachment) throw new Error(`Cannot ${n} for format '${t}': format does not support render attachments.`);
	return {
		filterable: s,
		sampleType: s ? "float" : "unfilterable-float"
	};
}
function Hb(e, t, n = 0, r) {
	if (t.dimension !== "2d") throw new Error("Mipmap generation only supports 2D textures.");
	const { filterable: i, sampleType: s } = Qf(e, t.format, "generate mipmaps"), o = r ?? t.mipLevelCount - n;
	for (let c = 0; c < t.depthOrArrayLayers; c++) for (let u = n; u < n + o - 1; u++) {
		const a = (l) => ({
			dimension: "2d",
			baseMipLevel: l,
			mipLevelCount: 1,
			baseArrayLayer: c,
			arrayLayerCount: 1
		});
		Kf({
			device: e,
			source: t.createView(a(u)),
			destination: t.createView(a(u + 1)),
			format: t.format,
			filterable: i,
			sampleType: s
		});
	}
}
function Xb(e, t, n, r = 0) {
	if (t.dimension !== "2d") throw new Error("Resampling only supports 2D textures.");
	const { filterable: i } = Qf(e, t.format, "resample"), { width: s, height: o } = Xf(n), c = e.createTexture({
		size: [s, o],
		format: "rgba8unorm",
		usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
	});
	e.queue.copyExternalImageToTexture({ source: n }, { texture: c }, [s, o]);
	const u = e.createTexture({
		size: [t.width, t.height],
		format: t.format,
		usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
	}), a = e.createCommandEncoder();
	Kf({
		device: e,
		source: c.createView(),
		destination: u.createView(),
		format: t.format,
		filterable: i,
		sampleType: "float",
		encoder: a
	}), a.copyTextureToTexture({ texture: u }, {
		texture: t,
		origin: {
			x: 0,
			y: 0,
			z: r
		}
	}, {
		width: t.width,
		height: t.height,
		depthOrArrayLayers: 1
	}), e.queue.submit([a.finish()]), c.destroy(), u.destroy();
}
function Kb(e) {
	return {
		dimension: e.dimension ?? "2d",
		sampleType: ho(e.format).channelType,
		multisampled: (e.sampleCount ?? 1) !== 1
	};
}
function Qb(e, t, n) {
	return new Zb(e, t, n);
}
function Pi(e) {
	return e?.resourceType === "texture" && !!e[y];
}
function ei(e) {
	return e?.resourceType === "texture-view" && !!e[y];
}
var Zb = class {
	[y];
	[T];
	resourceType = "texture";
	usableAsSampled = !1;
	usableAsStorage = !1;
	usableAsRender = !1;
	#e;
	#t = !1;
	#n;
	constructor(e, t, n) {
		this.#n = n === void 0, this[T] = {
			type: "texture",
			device: t.device,
			props: e,
			flags: GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC,
			flagsOverridden: !1,
			usages: [],
			raw: n,
			label: void 0
		}, this.#e = ho(e.format), this[y] = {
			root: t,
			materialize: () => {
				if (this.#t) throw new Error("This texture has been destroyed");
				const r = this[T];
				if (!r.raw) {
					const i = r.props;
					r.raw = r.device.createTexture({
						label: k(this) ?? "<unnamed>",
						format: i.format,
						size: i.size,
						usage: r.flags,
						dimension: i.dimension ?? "2d",
						viewFormats: i.viewFormats ?? [],
						mipLevelCount: i.mipLevelCount ?? 1,
						sampleCount: i.sampleCount ?? 1
					});
				}
				return r.raw;
			}
		};
	}
	get props() {
		return this[T].props;
	}
	$name(e) {
		return ie(this, e), this;
	}
	$usage(...e) {
		const t = this[T];
		if (t.flagsOverridden) throw new Error("Cannot call $usage() after $overrideFlags().");
		const n = e.includes("storage"), r = e.includes("sampled"), i = e.includes("render"), s = e.includes("transient"), o = (r ? GPUTextureUsage.TEXTURE_BINDING : 0) | (n ? GPUTextureUsage.STORAGE_BINDING : 0), c = GPUTextureUsage.TRANSIENT_ATTACHMENT | GPUTextureUsage.RENDER_ATTACHMENT, u = t.flags | o | (i ? GPUTextureUsage.RENDER_ATTACHMENT : 0), a = s || !!(t.flags & GPUTextureUsage.TRANSIENT_ATTACHMENT), l = !!(u & (GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING));
		if (a && l) throw new Error("Transient texture usage cannot be combined with 'sampled' or 'storage'.");
		t.flags = s ? c : u, this.usableAsStorage ||= n, this.usableAsSampled ||= r, this.usableAsRender ||= i || s;
		for (const h of e) t.usages.includes(h) || t.usages.push(h);
		return this;
	}
	$overrideFlags(e) {
		const t = this[T];
		return t.flags = e, t.flagsOverridden = !0, this.usableAsSampled = !0, this.usableAsStorage = !0, this.usableAsRender = !0, this;
	}
	createView(e, t) {
		return e === "render" ? new e1(this, t) : new Jb(e ?? wx(Kb(this.props)), this, t);
	}
	#r(e = 0) {
		const t = 2 ** e, [n, r, i] = [
			Math.max(1, Math.floor((this.props.size[0] ?? 1) / t)),
			Math.max(1, Math.floor((this.props.size[1] ?? 1) / t)),
			Math.max(1, Math.floor((this.props.size[2] ?? 1) / t))
		], s = this.#e.texelSize;
		if (s === "non-copyable") throw new Error(`Cannot clear texture with format '${this.props.format}': this format does not support copy operations.`);
		this[T].device.queue.writeTexture({
			texture: this[y].materialize(),
			mipLevel: e
		}, new Uint8Array(n * r * i * s), {
			bytesPerRow: s * n,
			rowsPerImage: r
		}, [
			n,
			r,
			i
		]);
	}
	clear(e = "all") {
		if (e === "all") {
			const t = this.props.mipLevelCount ?? 1;
			for (let n = 0; n < t; n++) this.#r(n);
		} else this.#r(e);
	}
	generateMipmaps(e = 0, t) {
		if (!this.usableAsRender) throw new Error("generateMipmaps called without specifying 'render' usage. Add it via the $usage('render') method.");
		const n = t ?? (this.props.mipLevelCount ?? 1) - e;
		if (n <= 1) {
			Pe.warn("suspicious", `generateMipmaps is a no-op: would generate ${n} mip levels (base: ${e}, total: ${this.props.mipLevelCount ?? 1})`);
			return;
		}
		if (e >= (this.props.mipLevelCount ?? 1)) throw new Error(`Base mip level ${e} is out of range. Texture has ${this.props.mipLevelCount ?? 1} mip levels.`);
		Hb(this[T].device, this[y].materialize(), e, n);
	}
	write(e, t = 0) {
		if (e instanceof ArrayBuffer || ArrayBuffer.isView(e)) {
			this.#i(e, typeof t == "number" ? t : 0);
			return;
		}
		if (!this.usableAsRender) throw new Error("texture.write(...) with image sources requires 'render' usage. Add it via the $usage('render') method.");
		const n = typeof t == "number" ? void 0 : t, r = this.props.dimension ?? "2d";
		if (!Array.isArray(e)) {
			this.#s(e, r === "3d" ? 0 : void 0, n);
			return;
		}
		const i = this.props.size[2] ?? 1;
		e.length > i && Pe.warn("suspicious", `Too many image sources provided. Expected ${i} layers, got ${e.length}. Extra sources will be ignored.`);
		for (let s = 0; s < Math.min(e.length, i); s++) {
			const o = e[s];
			o && this.#s(o, s, n);
		}
	}
	#i(e, t) {
		const n = Math.max(1, this.props.size[0] >> t), r = Math.max(1, (this.props.size[1] ?? 1) >> t), i = Math.max(1, (this.props.size[2] ?? 1) >> t), s = this.#e.texelSize;
		if (s === "non-copyable") throw new Error(`Cannot write to texture with format '${this.props.format}': this format does not support copy operations.`);
		const o = n * r * i * s, c = e.byteLength ?? e.byteLength;
		if (c !== o) throw new Error(`Buffer size mismatch. Expected ${o} bytes for mip level ${t}, got ${c} bytes.`);
		this[T].device.queue.writeTexture({
			texture: this[y].materialize(),
			mipLevel: t
		}, "buffer" in e ? e.buffer : e, {
			bytesPerRow: s * n,
			rowsPerImage: r
		}, [
			n,
			r,
			i
		]);
	}
	#s(e, t, n) {
		const r = this.props.size[0], i = this.props.size[1] ?? 1, { width: s, height: o } = Xf(e);
		if (s !== r || o !== i) {
			if (n?.fit !== "stretch") throw new Error(`Texture write source size ${s}x${o} does not match target size ${r}x${i}. Pass fit: 'stretch' to resize explicitly.`);
			Xb(this[T].device, this[y].materialize(), e, t);
			return;
		}
		this[T].device.queue.copyExternalImageToTexture({ source: e }, {
			texture: this[y].materialize(),
			...t !== void 0 && { origin: {
				x: 0,
				y: 0,
				z: t
			} }
		}, t !== void 0 ? [
			r,
			i,
			1
		] : this.props.size);
	}
	copyFrom(e) {
		if (e.props.format !== this.props.format) throw new Error(`Texture format mismatch. Source texture has format ${e.props.format}, target texture has format ${this.props.format}`);
		if (e.props.size[0] !== this.props.size[0] || (e.props.size[1] ?? 1) !== (this.props.size[1] ?? 1) || (e.props.size[2] ?? 1) !== (this.props.size[2] ?? 1)) throw new Error(`Texture size mismatch. Source texture has size ${e.props.size.join("x")}, target texture has size ${this.props.size.join("x")}`);
		const t = this[T].device.createCommandEncoder();
		t.copyTextureToTexture({ texture: e[y].materialize() }, { texture: this[y].materialize() }, e.props.size), this[T].device.queue.submit([t.finish()]);
	}
	toString() {
		return `${this.resourceType}:${k(this) ?? "<unnamed>"}`;
	}
	get destroyed() {
		return this.#t;
	}
	destroy() {
		this.#t || (this.#t = !0, this.#n && this[T].raw?.destroy());
	}
}, Jb = class {
	[y];
	[T];
	resourceType = "texture-view";
	constructor(e, t, n) {
		this[T] = {
			type: "texture-view",
			texture: t,
			schema: e,
			descriptor: n,
			raw: void 0,
			label: void 0
		}, this[y] = {
			unwrap: () => {
				const r = this[T];
				if (!r.raw) {
					const i = r.schema, s = Ts(i) ? i.format : r.texture.props.format;
					r.raw = r.texture[y].materialize().createView({
						...r.descriptor,
						label: k(this) ?? "<unnamed>",
						format: r.descriptor?.format ?? s,
						dimension: i.dimension
					});
				}
				return r.raw;
			},
			format: n?.format ?? (Ts(e) ? e.format : t.props.format),
			aspect: n?.aspect
		};
	}
	get schema() {
		return this[T].schema;
	}
	$name(e) {
		return ie(this, e), this[T].raw && (this[T].raw.label = e), this;
	}
	get [Ht]() {
		const e = this.schema;
		return new Proxy({
			[y]: !0,
			get [Jn]() {
				return I(this, e, "handle", !1);
			},
			[Ae]: (t) => t.resolve(this),
			toString: () => `${this.toString()}.$`
		}, Jr);
	}
	get $() {
		if (Zs()) return this[Ht];
		throw new Error("Direct access to texture view values is possible only as part of a compute dispatch or draw call. Try .read() or .write() instead");
	}
	get size() {
		return this[T].texture.props.size;
	}
	toString() {
		return `textureView:${k(this) ?? "<unnamed>"}`;
	}
	[Ae](e) {
		const t = e.makeUniqueIdentifier(k(this), "global"), { group: n, binding: r } = e.allocateFixedEntry(Ts(this.schema) ? { storageTexture: this.schema } : {
			texture: this.schema,
			sampleType: this[T].descriptor?.sampleType ?? this.schema.bindingSampleType[0]
		}, this);
		return e.gen.declareGlobalVar({
			group: n,
			binding: r,
			id: t,
			dataType: this.schema,
			scope: "handle",
			init: void 0
		});
	}
}, yl = class {
	[y] = { unwrap: void 0 };
	resourceType = "texture-view";
	#e;
	schema;
	constructor(e, t) {
		this.schema = e, this.#e = t, ie(this, t.key);
	}
	toString() {
		return `textureView:${k(this) ?? "<unnamed>"}`;
	}
	[Ae](e) {
		const t = e.makeUniqueIdentifier(k(this), "global"), n = e.allocateLayoutEntry(this.#e.layout);
		return e.addDeclaration(`@group(${n}) @binding(${this.#e.idx}) var ${t}: ${e.resolve(this.schema).value};`, t), I(t, this.schema, "handle");
	}
	get [Ht]() {
		const e = this.schema;
		return new Proxy({
			[y]: !0,
			get [Jn]() {
				return I(this, e, "handle", !1);
			},
			[Ae]: (t) => t.resolve(this),
			toString: () => `${this.toString()}.$`
		}, Jr);
	}
	get $() {
		if (Zs()) return this[Ht];
		throw new Error(`Accessed view '${k(this) ?? "<unnamed>"}' outside of codegen mode. Direct access to texture views values is possible only as part of a compute dispatch or draw call. Try .read() or .write() instead`);
	}
	$name(e) {
		return ie(this, e), this;
	}
}, e1 = class {
	[y];
	[T];
	resourceType = "texture-view";
	constructor(e, t = {}) {
		this[T] = {
			type: "texture-view",
			texture: e,
			schema: "render",
			descriptor: t,
			raw: void 0,
			label: void 0
		}, this[y] = {
			unwrap: () => e[y].materialize().createView({
				label: k(this) ?? "<unnamed>",
				...this.descriptor
			}),
			format: t.format ?? e.props.format,
			aspect: t.aspect
		};
	}
	get descriptor() {
		return this[T].descriptor ?? {};
	}
};
function t1(e) {
	return !!e?.usableAsSampled;
}
var n1 = class Zf extends Error {
	constructor(t) {
		super(`Resource '${k(t) ?? "<unnamed>"}' cannot be bound as 'sampled'. Use .$usage('sampled') to allow it.`), Object.setPrototypeOf(this, Zf.prototype);
	}
}, gl = class da {
	[y];
	usage;
	dataType;
	#e;
	static {
		da.prototype.resourceType = "laid-out-buffer", ai(ci(da.prototype, {
			asString() {
				return `${this.usage}:${k(this) ?? "<unnamed>"}`;
			},
			resolve(t) {
				const n = t.makeUniqueIdentifier(k(this), "global"), r = t.allocateLayoutEntry(this.#e.layout);
				return t.gen.declareGlobalVar({
					group: r,
					binding: this.#e.idx,
					scope: this.usage,
					id: n,
					dataType: this.dataType,
					init: void 0
				});
			}
		}), {
			codegenMode: { getBaseSnippet(t) {
				return I(t, this.dataType, this.usage, !1);
			} },
			normalMode: { get() {
				throw new Error("Direct access to buffer values is possible only as part of a compute dispatch or draw call. Try .read() or .write() instead");
			} }
		});
	}
	constructor(t, n, r) {
		this[y] = { dataType: n }, this.usage = t, this.dataType = n, this.#e = r, ie(this, r.key);
	}
};
function r1(e) {
	return new s1({ ...e });
}
function fo(e) {
	return !!e && e.resourceType === "bind-group-layout";
}
function nr(e) {
	return !!e && e.resourceType === "bind-group";
}
var i1 = class Jf extends Error {
	constructor(t, n) {
		super(`Bind group '${t ?? "<unnamed>"}' is missing a required binding '${n}'`), Object.setPrototypeOf(this, Jf.prototype);
	}
};
const wl = ["compute", "fragment"], di = [
	"compute",
	"vertex",
	"fragment"
];
var s1 = class {
	[y];
	[T];
	resourceType = "bind-group-layout";
	$ = {};
	entries;
	get [Ht]() {
		return this.$;
	}
	constructor(e) {
		this.entries = e, this[y] = [];
		const t = {};
		this[T] = {
			type: "bind-group-layout",
			entries: t,
			index: void 0,
			label: void 0
		};
		let n = 0;
		for (const [r, i] of Object.entries(e)) {
			if (i === null) {
				t[r] = null, n++;
				continue;
			}
			const s = {
				layout: this,
				key: r,
				idx: n
			};
			let o;
			if (t[r] = i, "uniform" in i && (o = new gl("uniform", i.uniform, s)), "storage" in i) {
				const c = "type" in i.storage ? i.storage : i.storage(0);
				o = new gl(i.access ?? "readonly", c, s), t[r] = {
					...i,
					storage: c
				};
			}
			"texture" in i && (o = new yl(i.texture, s)), "storageTexture" in i && (o = new yl(i.storageTexture, s)), "externalTexture" in i && (o = new zb(i.externalTexture, s)), "sampler" in i && (o = new Mb(i.sampler === "comparison" ? Tf() : Sf(), s)), De(o !== void 0, "Internal error, expected item to be defined"), Object.defineProperty(this.$, r, { get: () => o.$ }), this[y].push(o), n++;
		}
	}
	toString() {
		return `bindGroupLayout:${k(this) ?? "<unnamed>"}`;
	}
	get index() {
		return this[T].index;
	}
	$name(e) {
		return ie(this, e), this;
	}
	$idx(e) {
		return this[T].index = e, this;
	}
	unwrap(e) {
		return e.device.createBindGroupLayout({
			label: k(this) ?? "<unnamed>",
			entries: Object.values(this.entries).map((t, n) => {
				if (t === null) return null;
				let r = t.visibility;
				const i = {
					binding: n,
					visibility: 0
				};
				if ("uniform" in t) r = r ?? di, i.buffer = { type: "uniform" };
				else if ("storage" in t) r = r ?? (t.access === "mutable" ? wl : di), i.buffer = { type: t.access === "mutable" ? "storage" : "read-only-storage" };
				else if ("sampler" in t) r = r ?? di, i.sampler = { type: t.sampler };
				else if ("texture" in t) {
					r = r ?? di;
					const { multisampled: s, dimension: o, bindingSampleType: c } = t.texture;
					i.texture = {
						sampleType: t.sampleType ?? c[0],
						viewDimension: o,
						multisampled: s
					};
				} else if ("storageTexture" in t) {
					r = r ?? wl;
					const { dimension: s, access: o, format: c } = t.storageTexture;
					i.storageTexture = {
						access: o,
						format: c,
						viewDimension: s
					};
				} else "externalTexture" in t && (r = r ?? di, i.externalTexture = {});
				return r?.includes("compute") && (i.visibility |= GPUShaderStage.COMPUTE), r?.includes("vertex") && (i.visibility |= GPUShaderStage.VERTEX), r?.includes("fragment") && (i.visibility |= GPUShaderStage.FRAGMENT), i;
			}).filter((t) => t !== null)
		});
	}
}, ep = class {
	[y];
	[T];
	resourceType = "bind-group";
	#e;
	constructor(e, t, n, r) {
		if (this.#e = n, this[T] = {
			type: "bind-group",
			device: e?.device,
			layout: t,
			raw: r,
			label: void 0
		}, this[y] = { materialize: () => {
			const i = this[T];
			return i.raw || (De(e, "Cannot unwrap a bind group created outside of a root."), i.raw = e.unwrap(this)), i.raw;
		} }, !r) {
			for (const i of Object.keys(t.entries)) if (t.entries[i] !== null && !(i in n)) throw new i1(k(t), i);
		}
	}
	get layout() {
		return this[T].layout;
	}
	get entries() {
		return this.#e;
	}
	unwrap(e) {
		return this[T].raw || e.device.createBindGroup({
			label: k(this.layout) ?? "<unnamed>",
			layout: e.unwrap(this.layout),
			entries: Object.entries(this.layout.entries).map(([n, r], i) => {
				if (r === null) return null;
				const s = this.entries[n];
				if (s === void 0) throw new Error(`'${n}' is a resource required to populate bind group layout '${k(this.layout) ?? "<unnamed>"}'.`);
				if ("uniform" in r) {
					let o;
					if (Ii(s)) {
						if (!uh(s)) throw new hy(s);
						o = { buffer: e.unwrap(s) };
					} else hb(s) ? o = { buffer: e.unwrap(s) } : o = { buffer: s };
					return {
						binding: i,
						resource: o
					};
				}
				if ("storage" in r) {
					let o;
					if (Ii(s)) {
						if (!Bs(s)) throw new ll(s);
						o = { buffer: e.unwrap(s) };
					} else fb(s) || pb(s) ? (De(r.access === "mutable" == (s.resourceType === "mutable"), "Invalid buffer access mode."), o = { buffer: e.unwrap(s) }) : o = { buffer: s };
					return {
						binding: i,
						resource: o
					};
				}
				if ("texture" in r) {
					let o;
					if (Pi(s)) {
						if (!t1(s)) throw new n1(s);
						o = e.unwrap(s.createView(r.texture));
					} else ei(s) ? o = e.unwrap(s) : o = s;
					return {
						binding: i,
						resource: o
					};
				}
				if ("storageTexture" in r) {
					let o;
					if (Pi(s)) {
						if (!Bs(s)) throw new ll(s);
						o = e.unwrap(s.createView(r.storageTexture));
					} else ei(s) ? o = e.unwrap(s) : o = s;
					return {
						binding: i,
						resource: o
					};
				}
				if ("sampler" in r) return kc(s) || zc(s) ? {
					binding: i,
					resource: e.unwrap(s)
				} : {
					binding: i,
					resource: s
				};
				if ("externalTexture" in r) return {
					binding: i,
					resource: s
				};
				throw new Error(`Malformed bind group entry: ${wn(s)}`);
			}).filter((n) => n !== null)
		});
	}
};
function tp(e) {
	return new o1(e);
}
var o1 = class {
	[y] = !0;
	[T];
	resourceType = "slot";
	constructor(e = void 0) {
		this[T] = {
			type: "slot",
			defaultValue: e,
			label: void 0
		};
	}
	get defaultValue() {
		return this[T].defaultValue;
	}
	$name(e) {
		return ie(this, e), this;
	}
	areEqual(e, t) {
		return Object.is(e, t);
	}
	toString() {
		return `slot:${k(this) ?? "<unnamed>"}`;
	}
	get [Ht]() {
		const e = lh();
		if (!e) throw new Error("Cannot access tgpu.slot's value outside of resolution.");
		return Tg(e.unwrap(this));
	}
	get $() {
		return this[Ht];
	}
};
const po = tp(null);
function a1(e) {
	return new c1(e);
}
var c1 = class {
	[y] = {};
	type = "atomic";
	inner;
	constructor(e) {
		this.inner = e;
	}
};
function np(e, t) {
	return new u1("private", e, t);
}
var u1 = class rp {
	[T];
	static {
		const t = rp.prototype;
		t.resourceType = "var", t[y] = {}, ai(ci(t, {
			asString() {
				return `var:${k(this) ?? "<unnamed>"}`;
			},
			resolve(n) {
				const r = n.makeUniqueIdentifier(k(this), "global"), i = this[T].initialValue ? I(this[T].initialValue, this[T].dataType, "constant") : void 0;
				return n.gen.declareGlobalVar({
					scope: this[T].scope,
					id: r,
					dataType: this[T].dataType,
					init: i
				});
			}
		}), {
			codegenMode: { getBaseSnippet(n) {
				return I(n, this[T].dataType, this[T].scope, !1);
			} },
			simulateMode: {
				get(n) {
					return n.vars[this[T].scope].has(this) || n.vars[this[T].scope].set(this, this[T].initialValue), n.vars[this[T].scope].get(this);
				},
				set(n, r) {
					n.vars[this[T].scope].set(this, r);
				}
			},
			normalMode: {
				get() {
					throw new vu(Fs() ? `Cannot access variable '${k(this) ?? "<unnamed>"}'. TypeGPU functions that depends on GPU resources need to be part of a compute dispatch, draw call or simulation` : "TypeGPU variables are inaccessible during normal JS execution. If you wanted to simulate GPU behavior, try `tgpu.simulate()`");
				},
				set(n) {
					throw new vu(Fs() ? `Cannot access variable ${k(this) ?? "<unnamed>"}. TypeGPU functions that depends on GPU resources need to be part of a compute dispatch, draw call or simulation` : "TypeGPU variables are inaccessible during normal JS execution. If you wanted to simulate GPU behavior, try `tgpu.simulate()`");
				}
			}
		});
	}
	constructor(t, n, r) {
		this[T] = {
			type: "var",
			scope: t,
			dataType: n,
			initialValue: r,
			label: void 0
		};
	}
	$name(t) {
		return ie(this, t), this;
	}
};
const ip = np(R, 0).$name("dataBlockIndex"), sp = np(R, 0).$name("dataByteIndex"), op = tp().$name("dataBuffer"), l1 = Re([], R)`() {
  let i = dataByteIndex;
  dataByteIndex = dataByteIndex + 1u;
  return i;
}`.$uses({ dataByteIndex: sp }).$name("nextByteIndex"), V = "dataBuffer[dataBlockIndex].serializedData[nextByteIndex()]", ap = {
	f32: Re([q])`(n) {
  ${V} = bitcast<u32>(n);
}`,
	f16: Re([qe])`(n) {
  ${V} = pack2x16float(vec2f(f32(n), 0.0));
}`,
	i32: Re([de])`(n) {
  ${V} = bitcast<u32>(n);
}`,
	u32: Re([R])`(n) {
  ${V} = n;
}`,
	bool: Re([he])`(b) {
  ${V} = u32(b);
}`,
	vec2f: Re([ue])`(v) {
  ${V} = bitcast<u32>(v.x);
  ${V} = bitcast<u32>(v.y);
}`,
	vec3f: Re([ke])`(v) {
  ${V} = bitcast<u32>(v.x);
  ${V} = bitcast<u32>(v.y);
  ${V} = bitcast<u32>(v.z);
}`,
	vec4f: Re([J])`(v) {
  ${V} = bitcast<u32>(v.x);
  ${V} = bitcast<u32>(v.y);
  ${V} = bitcast<u32>(v.z);
  ${V} = bitcast<u32>(v.w);
}`,
	vec2h: Re([it])`(v) {
  ${V} = pack2x16float(vec2f(f32(v.x), f32(v.y)));
}`,
	vec3h: Re([$t])`(v) {
  ${V} = pack2x16float(vec2f(f32(v.x), f32(v.y)));
  ${V} = pack2x16float(vec2f(f32(v.z), 0.0));
}`,
	vec4h: Re([st])`(v) {
  ${V} = pack2x16float(vec2f(f32(v.x), f32(v.y)));
  ${V} = pack2x16float(vec2f(f32(v.z), f32(v.w)));
}`,
	vec2i: Re([Ce])`(v) {
  ${V} = bitcast<u32>(v.x);
  ${V} = bitcast<u32>(v.y);
}`,
	vec3i: Re([Ge])`(v) {
  ${V} = bitcast<u32>(v.x);
  ${V} = bitcast<u32>(v.y);
  ${V} = bitcast<u32>(v.z);
}`,
	vec4i: Re([Ue])`(v) {
  ${V} = bitcast<u32>(v.x);
  ${V} = bitcast<u32>(v.y);
  ${V} = bitcast<u32>(v.z);
  ${V} = bitcast<u32>(v.w);
}`,
	vec2u: Re([Ie])`(v) {
  ${V} = v.x;
  ${V} = v.y;
}`,
	vec3u: Re([we])`(v) {
  ${V} = v.x;
  ${V} = v.y;
  ${V} = v.z;
}`,
	vec4u: Re([ze])`(v) {
  ${V} = v.x;
  ${V} = v.y;
  ${V} = v.z;
  ${V} = v.w;
}`,
	"vec2<bool>": Re([Lt])`(v) {
  ${V} = u32(v.x);
  ${V} = u32(v.y);
}`,
	"vec3<bool>": Re([Nt])`(v) {
  ${V} = u32(v.x);
  ${V} = u32(v.y);
  ${V} = u32(v.z);
}`,
	"vec4<bool>": Re([Dt])`(v) {
  ${V} = u32(v.x);
  ${V} = u32(v.y);
  ${V} = u32(v.z);
  ${V} = u32(v.w);
}`,
	mat2x2f: Re([Ln])`(m) {
  ${V} = bitcast<u32>(m[0][0]);
  ${V} = bitcast<u32>(m[0][1]);
  ${V} = bitcast<u32>(m[1][0]);
  ${V} = bitcast<u32>(m[1][1]);
}`,
	mat3x3f: Re([Nn])`(m) {
  ${V} = bitcast<u32>(m[0][0]);
  ${V} = bitcast<u32>(m[0][1]);
  ${V} = bitcast<u32>(m[0][2]);
  ${V} = 0u;
  ${V} = bitcast<u32>(m[1][0]);
  ${V} = bitcast<u32>(m[1][1]);
  ${V} = bitcast<u32>(m[1][2]);
  ${V} = 0u;
  ${V} = bitcast<u32>(m[2][0]);
  ${V} = bitcast<u32>(m[2][1]);
  ${V} = bitcast<u32>(m[2][2]);
  ${V} = 0u;
}`,
	mat4x4f: Re([ct])`(m) {
  ${V} = bitcast<u32>(m[0][0]);
  ${V} = bitcast<u32>(m[0][1]);
  ${V} = bitcast<u32>(m[0][2]);
  ${V} = bitcast<u32>(m[0][3]);
  ${V} = bitcast<u32>(m[1][0]);
  ${V} = bitcast<u32>(m[1][1]);
  ${V} = bitcast<u32>(m[1][2]);
  ${V} = bitcast<u32>(m[1][3]);
  ${V} = bitcast<u32>(m[2][0]);
  ${V} = bitcast<u32>(m[2][1]);
  ${V} = bitcast<u32>(m[2][2]);
  ${V} = bitcast<u32>(m[2][3]);
  ${V} = bitcast<u32>(m[3][0]);
  ${V} = bitcast<u32>(m[3][1]);
  ${V} = bitcast<u32>(m[3][2]);
  ${V} = bitcast<u32>(m[3][3]);
}`
};
for (const [e, t] of Object.entries(ap)) t.$name(`serialize${e[0].toLocaleUpperCase()}${e.slice(1)}`).$uses({
	dataBlockIndex: ip,
	nextByteIndex: l1,
	dataBuffer: op
});
function cp(e) {
	return `(${e.map((t, n) => `_arg_${n}`).join(", ")})`;
}
function up(e, t) {
	const n = ap[e.type];
	if (n) return n.with(op, t);
	if (Be(e)) {
		const r = Object.keys(e.propTypes), i = lp(Object.values(e.propTypes), t);
		return Re([e])`(arg) {\n  propsSerializer(${r.map((s) => `arg.${s}`).join(", ")});\n}`.$uses({ propsSerializer: i }).$name(`${k(e) ?? "struct"}Serializer`);
	}
	if (Ze(e)) {
		const r = e.elementType, i = e.elementCount, s = up(r, t);
		return Re([e])`(arg) {\n${Array.from({ length: i }, (o, c) => `  elementSerializer(arg[${c}]);`).join(`
`)}\n}`.$uses({ elementSerializer: s }).$name("arraySerializer");
	}
	throw new Error(`Cannot serialize data of type ${e.type}`);
}
function lp(e, t) {
	const n = {};
	return Re(e)`${cp(e)} {\n${e.map((r, i) => (n[`serializer${i}`] = up(r, t), `  serializer${i}(_arg_${i});`)).join(`
`)}\n}`.$uses(n).$name("compoundSerializer");
}
function h1(e, t, n, r, i) {
	const s = t.map(le).reduce((u, a) => u + a, 0);
	if (s > i.logSizeLimit) throw new Error(`Logged data needs to fit in ${i.logSizeLimit} bytes (one of the logs requires ${s} bytes). Consider increasing the limit by passing appropriate options to tgpu.init().`);
	const o = lp(t, n).$name(`log${e}serializer`), c = cp(t);
	return Re(t)`${c} {
  dataBlockIndex = atomicAdd(&indexBuffer, 1);
  if (dataBlockIndex >= ${i.logCountLimit}) {
    return;
  }
  dataBuffer[dataBlockIndex].id = ${e};
  dataByteIndex = 0;

  compoundSerializer${c};
}`.$uses({
		indexBuffer: r,
		dataBuffer: n,
		dataBlockIndex: ip,
		dataByteIndex: sp,
		compoundSerializer: o
	}).$name(`log${e}`);
}
const f1 = {
	logCountLimit: 64,
	logSizeLimit: 252,
	messagePrefix: " GPU "
}, hp = I("/* console.log() */", at, "runtime");
var p1 = class {
	get logResources() {}
	generateLog() {
		return Pe.warn("fallback", "'console.log' is only supported when resolving pipelines."), hp;
	}
}, d1 = class {
	#e;
	#t;
	#n = 1;
	#r;
	#i;
	constructor(e) {
		this.#e = {
			...f1,
			...e[y].logOptions
		}, this.#t = /* @__PURE__ */ new Map();
		const t = no({
			id: R,
			serializedData: Qn(R, Math.ceil(this.#e.logSizeLimit / 4))
		}).$name("SerializedLogData");
		this.#i = e.createMutable(Qn(t, this.#e.logCountLimit)).$name("dataBuffer"), this.#r = e.createMutable(a1(R)).$name("indexBuffer");
	}
	generateLog(e, t, n) {
		if (po.$ === "vertex") return Pe.warn("suspicious", "'console' operations are not supported in vertex shaders."), hp;
		const r = this.#n++, i = n.map((u) => {
			if (u.dataType === _e) return u;
			const a = Kn(e, [u], [pr(u.dataType)])?.[0];
			return De(a, `Internal error. Expected type ${u.dataType} to be convertible to ${pr(u.dataType)}`), a;
		}).map(My), s = i.filter((u) => u.dataType !== _e), o = h1(r, s.map((u) => u.dataType), this.#i, this.#r, this.#e), c = I(E`${e.resolve(o).value}(${s})`, at, "runtime");
		return this.#t.set(r, {
			op: t,
			argTypes: i.map((u) => u?.dataType === _e ? u?.value : u?.dataType)
		}), c;
	}
	get logResources() {
		return this.#n === 1 ? void 0 : {
			dataBuffer: this.#i,
			indexBuffer: this.#r,
			options: this.#e,
			logIdToMeta: this.#t
		};
	}
};
function m1(e) {
	return e?.resourceType === "shellless-impl";
}
function y1(e, t) {
	const n = Yi(t, "normal");
	return {
		[y]: !0,
		[_t]: n,
		resourceType: "shellless-impl",
		argTypes: e,
		[Ae](r) {
			return n.resolve(r, e, void 0);
		},
		toString() {
			return `fn*:${k(n) ?? "<unnamed>"}(${e.map((r) => r.toString()).join(", ")})`;
		}
	};
}
const g1 = new RegExp(`[${[...hf].join("")}]+`, "ug"), xl = /[.\p{XID_Continue}]/u;
function bl(e) {
	const t = x1(e).split(g1).filter((r) => r !== "");
	let n = "";
	for (let r = 0; r < t.length; r++) {
		const i = t[r], s = t[r + 1];
		De(i), n += i, w1(i, s) && (n += " ");
	}
	return n;
}
function w1(e, t) {
	if (t === void 0) return !1;
	const n = e.at(-1), r = t.at(0);
	return De(n?.length === 1 && r?.length === 1, "Expected tokens during minification to not be empty."), !!(xl.test(n) && xl.test(r) || [
		"//",
		"/*",
		"*/"
	].includes(`${n}${r}`));
}
function x1(e) {
	let t = "", n = 0, r = 0;
	for (; r < e.length;) {
		if (e.startsWith("//", r)) {
			for (t += `${e.slice(n, r)} `, r += 2; r < e.length && !wc.has(e.charAt(r));) r += 1;
			n = r;
			continue;
		}
		if (e.startsWith("/*", r)) {
			t += `${e.slice(n, r)} `;
			let i = 1;
			for (r += 2; r < e.length && i > 0;) e.startsWith("/*", r) ? (i += 1, r += 2) : e.startsWith("*/", r) ? (i -= 1, r += 2) : r += 1;
			if (i > 0) throw new SyntaxError("Block comment opening without corresponding closing found during minification.");
			n = r;
			continue;
		}
		if (e.startsWith("*/", r)) throw new SyntaxError("Block comment closing without corresponding opening found during minification.");
		r += 1;
	}
	return t + e.slice(n);
}
const ma = "#CATCHALL#";
var b1 = class {
	_stack = [];
	_itemDepth = 0;
	get itemDepth() {
		return this._itemDepth;
	}
	get topItem() {
		const e = this._stack[this._stack.length - 1];
		if (!e || e.type !== "item") throw new Error("Internal error, expected item layer to be on top.");
		return e;
	}
	get topFunctionScope() {
		return this._stack.findLast((e) => e.type === "functionScope");
	}
	get topBlockScope() {
		return this._stack.findLast((e) => e.type === "blockScope");
	}
	get blockDepth() {
		let e = 0;
		for (let t = this._stack.length - 1; t >= 0; --t) {
			const n = this._stack[t];
			if (n?.type === "functionScope") break;
			n?.type === "blockScope" && e++;
		}
		return e;
	}
	pushItem() {
		this._itemDepth++, this._stack.push({
			type: "item",
			usedSlots: /* @__PURE__ */ new Set()
		});
	}
	pushSlotBindings(e) {
		this._stack.push({
			type: "slotBinding",
			bindingMap: new WeakMap(e)
		});
	}
	pushFunctionScope(e, t, n, r) {
		const i = {
			type: "functionScope",
			functionType: e,
			argAccess: t,
			returnType: n,
			externalMap: r,
			reportedReturnTypes: /* @__PURE__ */ new Set(),
			placeholderForVariable: /* @__PURE__ */ new Map(),
			modifiedVariables: /* @__PURE__ */ new Set()
		};
		return this._stack.push(i), i;
	}
	pushBlockScope() {
		this._stack.push({
			type: "blockScope",
			takenLocalIdentifiers: /* @__PURE__ */ new Set(),
			declarations: /* @__PURE__ */ new Map(),
			externals: /* @__PURE__ */ new Map()
		});
	}
	pop(e) {
		const t = this._stack[this._stack.length - 1];
		if (!t || e && t.type !== e) throw new Error(`Internal error, expected a ${e} layer to be on top.`);
		const n = this._stack.pop();
		return e === "item" && this._itemDepth--, n;
	}
	readSlot(e) {
		for (let t = this._stack.length - 1; t >= 0; --t) {
			const n = this._stack[t];
			if (n?.type === "item") n.usedSlots.add(e);
			else if (n?.type === "slotBinding") {
				const r = n.bindingMap.get(e);
				if (r !== void 0) return r;
			} else if (!(n?.type === "functionScope" || n?.type === "blockScope")) throw new Error("Unknown layer type.");
		}
		return e.defaultValue;
	}
	getSnippetById(e) {
		for (let t = this._stack.length - 1; t >= 0; --t) {
			const n = this._stack[t];
			if (n?.type === "functionScope") {
				const r = n.argAccess[e];
				if (r) return r();
				if (Object.hasOwn(n.externalMap, e)) {
					const i = n.externalMap[e];
					return Xs(i) && k(i) === void 0 && ie(i, e.replaceAll(".", "_")), At(i);
				}
				return;
			}
			if (n?.type === "blockScope") {
				const r = n.declarations.get(e) ?? n.externals.get(e);
				if (r !== void 0) return r;
			}
		}
	}
	isIdentifierTakenLocally(e) {
		for (let t = this._stack.length - 1; t >= 0; --t) {
			const n = this._stack[t];
			if (n?.type === "functionScope") return !1;
			if (n?.type === "blockScope" && n.takenLocalIdentifiers.has(e)) return !0;
		}
		return !1;
	}
	isIdentifierTakenInCallStack(e) {
		for (let t = this._stack.length - 1; t >= 0; --t) {
			const n = this._stack[t];
			if (n?.type === "blockScope" && n.takenLocalIdentifiers.has(e)) return !0;
		}
		return !1;
	}
	defineBlockVariable(e, t) {
		if (t.dataType === _e) throw Error(`Tried to define variable '${e}' of unknown type`);
		for (let n = this._stack.length - 1; n >= 0; --n) {
			const r = this._stack[n];
			if (r?.type === "blockScope") {
				r.declarations.set(e, t);
				return;
			}
		}
		throw new Error("No block scope found to define a variable in.");
	}
	setBlockExternals(e) {
		for (let t = this._stack.length - 1; t >= 0; --t) {
			const n = this._stack[t];
			if (n?.type === "blockScope") {
				Object.entries(e).forEach(([r, i]) => {
					n.externals.set(r, i);
				});
				return;
			}
		}
		throw new Error("No block scope found to set externals in.");
	}
	clearBlockExternals() {
		for (let e = this._stack.length - 1; e >= 0; --e) {
			const t = this._stack[e];
			if (t?.type === "blockScope") {
				t.externals.clear();
				return;
			}
		}
		throw new Error("No block scope found to clear externals in.");
	}
};
const Ti = [
	"",
	"  ",
	"    ",
	"      ",
	"        ",
	"          ",
	"            ",
	"              ",
	"                "
], Ro = Ti.length - 1;
var v1 = class {
	identLevel = 0;
	get pre() {
		return Ti[this.identLevel] ?? Ti[Ro].repeat(this.identLevel / Ro) + Ti[this.identLevel % Ro];
	}
	indent() {
		const e = this.pre;
		return this.identLevel++, e;
	}
	dedent() {
		return this.identLevel--, this.pre;
	}
	withResetLevel(e) {
		const t = this.identLevel;
		this.identLevel = 0;
		try {
			return e();
		} finally {
			this.identLevel = t;
		}
	}
};
function Vr(e, t, n = "argument") {
	let r = !1;
	return {
		name: e,
		access: () => (r = !0, I(e, t, n, !1)),
		decoratedType: t,
		get used() {
			return r;
		}
	};
}
function vl(e, t) {
	return () => {
		const n = e();
		if (n) return Zr(n, t);
	};
}
var S1 = class {
	#e;
	_indentController = new v1();
	_itemStateStack = new b1();
	#t = [];
	_declarations = [];
	_varyingLocations;
	#n = /* @__PURE__ */ new WeakSet();
	#r;
	gen;
	get varyingLocations() {
		return this._varyingLocations;
	}
	[y] = { itemStateStack: this._itemStateStack };
	bindGroupLayoutsToPlaceholderMap = /* @__PURE__ */ new Map();
	_nextFreeLayoutPlaceholderIdx = 0;
	fixedBindings = [];
	enableExtensions;
	expectedType;
	#i = 0;
	constructor(e) {
		this.enableExtensions = e.enableExtensions, this.#r = e.root ? new d1(e.root) : new p1(), this.#e = e.namespace[y], this.gen = e.shaderGenerator ?? new e0(), this.gen.initGenerator(this);
	}
	isIdentifierBanned(e) {
		return uc.has(e);
	}
	isIdentifierTaken(e, t) {
		return this.#e.takenGlobalIdentifiers.has(e) || (t === "block" ? this._itemStateStack.isIdentifierTakenLocally(e) : this._itemStateStack.isIdentifierTakenInCallStack(e));
	}
	makeUniqueIdentifier(e = "item", t) {
		if (t === "block" && to(e).success && !this.isIdentifierTaken(e, t)) return this.reserveIdentifier(e, "block"), e;
		const n = Ly(e);
		let r = 0;
		const i = this.#e.strategy === "random";
		let s = i ? `${n}_${this.#i++}` : n;
		for (; this.isIdentifierTaken(s, t);) s = i ? `${n}_${this.#i++}` : `${n}_${++r}`;
		return this.reserveIdentifier(s, t), s;
	}
	reserveIdentifier(e, t) {
		if (t === "block") {
			const n = this._itemStateStack.topBlockScope;
			if (n) {
				n.takenLocalIdentifiers.add(e);
				return;
			}
		}
		this.#e.takenGlobalIdentifiers.add(e);
	}
	get pre() {
		return this._indentController.pre;
	}
	get topFunctionScope() {
		return this._itemStateStack.topFunctionScope;
	}
	get topFunctionReturnType() {
		const e = this._itemStateStack.topFunctionScope;
		return De(e, "Internal error, expected function scope to be present."), e.returnType;
	}
	get shelllessRepo() {
		return this.#e.shelllessRepo;
	}
	get blockDepth() {
		return this._itemStateStack.blockDepth;
	}
	indent() {
		return this._indentController.indent();
	}
	dedent() {
		return this._indentController.dedent();
	}
	getDedented(e) {
		return e.replaceAll(`
${Ti[1]}`, `
`);
	}
	withResetIndentLevel(e) {
		return this._indentController.withResetLevel(e);
	}
	getById(e) {
		const t = this._itemStateStack.getSnippetById(e);
		return t === void 0 ? null : t;
	}
	defineVariable(e, t) {
		this._itemStateStack.defineBlockVariable(e, t);
	}
	reportReturnType(e) {
		const t = this._itemStateStack.topFunctionScope;
		De(t, "Internal error, expected function scope to be present."), t.reportedReturnTypes.add(e);
	}
	pushBlockScope() {
		this._itemStateStack.pushBlockScope();
	}
	popBlockScope() {
		this._itemStateStack.pop("blockScope");
	}
	setBlockExternals(e) {
		this._itemStateStack.setBlockExternals(e);
	}
	clearBlockExternals() {
		this._itemStateStack.clearBlockExternals();
	}
	generateLog(e, t) {
		return this.#r.generateLog(this, e, t);
	}
	get logResources() {
		return this.#r.logResources;
	}
	resolveFunction(e) {
		try {
			const t = this._itemStateStack.pushFunctionScope(e.functionType, {}, e.returnType, e.externalMap);
			this._itemStateStack.pushBlockScope();
			const n = [];
			if (e.entryInput) {
				const { dataSchema: s, positionalArgs: o } = e.entryInput, c = e.params[0], u = s ? Vr(this.makeUniqueIdentifier("_arg_0", "block"), s) : void 0;
				if (u && n.push(u), c?.type === yi.destructuredObject) for (const { name: a, alias: l } of c.props) {
					const h = o.find((f) => f.schemaKey === a);
					if (h) {
						const f = Vr(this.makeUniqueIdentifier(l, "block"), h.type);
						n.push(f), t.argAccess[l] = f.access;
					} else u && (t.argAccess[l] = vl(u.access, a));
				}
				else if (c?.type === yi.identifier) {
					const a = [];
					for (const h of o) {
						const f = Vr(this.makeUniqueIdentifier(h.schemaKey, "block"), h.type);
						n.push(f), a.push({
							schemaKey: h.schemaKey,
							arg: f.access
						});
					}
					const l = new Hh(u?.access, a);
					t.argAccess[c.name] = () => I("N/A", l, "argument");
				} else for (const a of o) {
					const l = this.makeUniqueIdentifier(`_arg_${a.schemaKey}`, "block"), h = Vr(l, a.type);
					n.push(h), t.argAccess[l] = h.access;
				}
			} else for (const [s, o] of e.argTypes.entries()) {
				const c = e.params[s], u = gt(o) ? o.addressSpace === "storage" ? o.access === "read" ? "readonly" : "mutable" : o.addressSpace : "argument";
				switch (c?.type) {
					case yi.identifier: {
						const a = Vr(this.makeUniqueIdentifier(c.name, "block"), o, u);
						n.push(a), t.argAccess[c.name] = a.access;
						break;
					}
					case yi.destructuredObject: {
						const a = Vr(this.makeUniqueIdentifier(`_arg_${s}`, "block"), o, u);
						n.push(a);
						for (const { name: l, alias: h } of c.props) t.argAccess[h] = vl(a.access, l);
						break;
					}
					case void 0: o instanceof nn || n.push({
						name: this.makeUniqueIdentifier(`_arg_${s}`, "block"),
						access: () => {
							throw new Error("Unreachable: Accessing an argument that wasn't named in the function signature");
						},
						decoratedType: o,
						used: !1
					});
				}
			}
			let r;
			const i = this.gen.functionDefinition({
				functionType: e.functionType,
				name: e.name,
				workgroupSize: e.workgroupSize,
				args: n,
				body: e.body,
				determineReturnType: () => {
					if (r) return r;
					if (r = e.returnType, r instanceof nn && (Be(t.reportedReturnTypes.values().next().value) ? r = r.completeStruct : r = void 0), !r) {
						const s = [...t.reportedReturnTypes];
						if (s.length === 0) r = at;
						else {
							const o = Wa(s);
							o && !o.hasImplicitConversions && (r = o.targetType);
						}
						if (!r) throw new Error(`Expected function to have a single return type, got [${s.join(", ")}]. Cast explicitly to the desired type.`);
						r = Vt(r), (e.functionType === "vertex" || e.functionType === "fragment") && (r = Yh(r));
					}
					return r;
				}
			});
			if (!r) throw new Error("Failed to determine return type");
			return {
				code: i,
				returnType: r
			};
		} finally {
			this._itemStateStack.pop("blockScope"), this._itemStateStack.pop("functionScope");
		}
	}
	addDeclaration(e, t) {
		this._declarations.push({
			name: t,
			code: e
		});
	}
	get declarations() {
		return this._declarations;
	}
	allocateLayoutEntry(e) {
		const t = this.bindGroupLayoutsToPlaceholderMap;
		let n = t.get(e);
		return n || (n = `#BIND_GROUP_LAYOUT_${this._nextFreeLayoutPlaceholderIdx++}#`, t.set(e, n)), n;
	}
	allocateFixedEntry(e, t) {
		const n = this.fixedBindings.length;
		return this.fixedBindings.push({
			layoutEntry: e,
			resource: t
		}), {
			group: ma,
			binding: n
		};
	}
	readSlot(e) {
		const t = this._itemStateStack.readSlot(e);
		if (t === void 0) throw new ly(e);
		return t;
	}
	withSlots(e, t) {
		if (e.length === 0) return t();
		this._itemStateStack.pushSlotBindings(e);
		try {
			return t();
		} finally {
			this._itemStateStack.pop("slotBinding");
		}
	}
	withVaryingLocations(e, t) {
		this._varyingLocations = e;
		try {
			return t();
		} finally {
			this._varyingLocations = void 0;
		}
	}
	withRenamed(e, t, n) {
		if (!t) return n();
		const r = k(e);
		try {
			return ie(e, t), n();
		} finally {
			r && ie(e, r);
		}
	}
	unwrap(e) {
		if (xs(e)) return this.withRenamed(e[en].inner, k(e), () => this.withSlots(e[en].pairs, () => this.unwrap(e[en].inner)));
		let t = e;
		for (;;) if (Ho(t)) t = this.readSlot(t);
		else if (Xo(t)) t = this._getOrCompute(t);
		else break;
		return t;
	}
	_getOrCompute(e) {
		const t = this.#e.memoizedLazy.get(e) ?? [];
		this._itemStateStack.pushItem();
		try {
			for (const i of t) if ([...i.slotToValueMap.entries()].every(([s, o]) => s.areEqual(this._itemStateStack.readSlot(s), o))) return i.result;
			this.pushMode(new Vi());
			let n;
			try {
				n = e[y].compute();
			} finally {
				this.popMode("normal");
			}
			const r = /* @__PURE__ */ new Map();
			for (const i of this._itemStateStack.topItem.usedSlots) r.set(i, this._itemStateStack.readSlot(i));
			return t.push({
				slotToValueMap: r,
				result: n
			}), this.#e.memoizedLazy.set(e, t), n;
		} catch (n) {
			throw n instanceof Wr ? n.appendToTrace(e) : new Wr(n, [e]);
		} finally {
			this._itemStateStack.pop("item");
		}
	}
	_getOrInstantiate(e) {
		const t = this.#e.memoizedResolves.get(e) ?? [];
		this._itemStateStack.pushItem();
		try {
			for (const i of t) if ([...i.slotToValueMap.entries()].every(([s, o]) => s.areEqual(this._itemStateStack.readSlot(s), o))) return i.result;
			let n;
			if (Qs(e)) n = I(this.gen.emitTypeAnnotation(e), at, "runtime");
			else if (Xo(e) || Ho(e)) n = this.resolve(this.unwrap(e));
			else if (ah(e)) n = e[Ae](this);
			else if (Rs(e)) {
				const i = this.#e.shelllessRepo.get(e, void 0);
				if (!i) throw new Error(`Couldn't resolve ${e.name}. Make sure it's a function that accepts no arguments, or call it from another TypeGPU function.`);
				return this.withResetIndentLevel(() => this.resolve(i));
			} else throw new TypeError(`Unresolvable internal value: ${wn(e)}`);
			const r = /* @__PURE__ */ new Map();
			for (const i of this._itemStateStack.topItem.usedSlots) r.set(i, this._itemStateStack.readSlot(i));
			return t.push({
				slotToValueMap: r,
				result: n
			}), this.#e.memoizedResolves.set(e, t), n;
		} catch (n) {
			throw n instanceof Wr ? n.appendToTrace(e) : new Wr(n, [e]);
		} finally {
			this._itemStateStack.pop("item");
		}
	}
	resolve(e, t) {
		if (typeof e == "string") {
			if (!t || t === _e) throw new Error(`Strings cannot be injected into WGSL directly (tried to inject '${e}'). Look for TypeGPU APIs that cover your use-case, or resort to using tgpu['~unstable'].rawCodeSnippet for raw code injection.`);
			return I(e, t, "runtime");
		}
		if ((Lg(e) || m1(e)) && !xs(e)) {
			if (this.#n.has(e) && !this.#e.memoizedResolves.has(e)) throw new Error(`Recursive function ${e} detected. Recursion is not allowed on the GPU.`);
			this.#n.add(e);
		}
		if (xs(e)) return this.withRenamed(e[en].inner, k(e), () => this.withSlots(e[en].pairs, () => this.resolve(e[en].inner, t)));
		if (se(e) || Rs(e)) {
			if (this._itemStateStack.itemDepth === 0) try {
				this.pushMode(new sy());
				const n = uy(this, () => this._getOrInstantiate(e));
				return I(`${this._declarations.map((r) => r.code).join(`

`)}${n.value}`, at, "runtime");
			} finally {
				this.popMode("codegen");
			}
			return this._getOrInstantiate(e);
		}
		if (typeof e == "number") {
			const n = t ?? bn(e).dataType;
			return De(n !== _e, "Schema has to be known for resolving numbers"), this.gen.numericLiteral(e, n);
		}
		if (typeof e == "boolean") return I(e ? "true" : "false", he, "constant", !1);
		if (t && Ze(t)) {
			if (!Array.isArray(e)) throw new G(`Cannot coerce ${e} into value of type '${t}'`);
			if (t.elementCount !== e.length) throw new G(`Cannot create value of type '${t}' from an array of length: ${e.length}`);
			return this.gen.typeInstantiation(t, e.map((n) => I(n, t.elementType, "runtime")));
		}
		if (t && Be(t)) return this.gen.typeInstantiation(t, Object.entries(t.propTypes).map(([n, r]) => I(e[n], r, "runtime")));
		throw e === null ? new G("'null' is not resolvable. 'null' is only allowed in comptime checks.") : new G(`Value ${wn(e)} is not resolvable${t && t !== _e ? ` to type ${wn(t)}` : ""}`);
	}
	resolveSnippet(e) {
		return oh(this.resolve(e.value, e.dataType).value, e);
	}
	pushMode(e) {
		this.#t.push(e);
	}
	popMode(e) {
		const t = this.#t.pop();
		e !== void 0 && De(t?.type === e, "Unexpected mode");
	}
	get mode() {
		return this.#t[this.#t.length - 1] ?? hh;
	}
};
function mo(e, t) {
	const n = new S1(t);
	let r = (t.config ? n.withSlots(t.config(new Wf([])).bindings, () => n.resolve(e)) : n.resolve(e)).value;
	const i = n.bindGroupLayoutsToPlaceholderMap, s = [], c = $b(new Set([...i.keys()].map((p) => p.index).filter((p) => p !== void 0))), u = n.fixedBindings.map((p, m) => [String(m), p.layoutEntry]), a = [], l = () => {
		const p = c.next().value, m = r1(Object.fromEntries(u));
		return s[p] = m, r = r.replaceAll(ma, String(p)), a.push([ma, String(p)]), [p, new ep(t.root, m, Object.fromEntries(n.fixedBindings.map((d, w) => [String(w), d.resource])))];
	}, h = u.length > 0 ? l() : void 0;
	for (const [p, m] of i.entries()) {
		const d = p.index ?? c.next().value;
		s[d] = p, r = r.replaceAll(m, String(d)), a.push([m, String(d)]);
	}
	t.enableExtensions && t.enableExtensions.length > 0 && (r = `${t.enableExtensions.map((p) => `enable ${p};`).join(`
`)}

${r}`);
	let f = n.declarations.map(({ name: p, code: m }) => ({
		name: p,
		code: a.reduce((d, [w, g]) => d.replaceAll(w, g), m)
	}));
	return t.minify && (r = bl(r), f = f.map((p) => ({
		...p,
		code: bl(p.code)
	}))), {
		code: r,
		declarations: f,
		usedBindGroupLayouts: s,
		catchall: h,
		logResources: n.logResources
	};
}
function fp(e, t, n) {
	return e.flatMap((r, i) => {
		const s = t && i === t[0] ? t[1] : n?.get(r);
		return s ? [[r, s]] : [];
	});
}
function T1(e, t) {
	return e.flatMap((n) => {
		const r = t?.get(n);
		return r ? [[n, r]] : [];
	});
}
const _1 = {
	dispatchWorkgroupsIndirect: "3 x u32",
	drawIndirect: "4 x u32",
	drawIndexedIndirect: "3 x u32, i32, u32"
};
function Sl(e, t, n, r) {
	if (t + n > e) throw new Error(`Buffer too small for ${r}. Required: ${n} bytes at offset ${t}, but buffer is only ${e} bytes.`);
	if (t % 4 !== 0) throw new Error(`Indirect buffer offset must be a multiple of 4. Got: ${t}`);
}
function ti(e, t, n, r) {
	if (On(e)) {
		const o = typeof t == "number" ? t : t?.offset ?? 0;
		return Sl(e.size, o, n, r), o;
	}
	const { offset: i, contiguous: s } = t ? typeof t == "number" ? {
		offset: t,
		contiguous: n
	} : t : _s(e.dataType);
	return Sl(le(e.dataType), i, n, r), s < n && Pe.warn("suspicious", `${r}: Starting at offset ${i}, only ${s} contiguous bytes are available before padding. '${r}' requires ${n} bytes (${_1[r]}). Reading across padding may result in undefined behavior.`), i;
}
const js = [
	R,
	Ie,
	we,
	ze
];
A({
	name: "bitcastU32toF32",
	normalImpl: ((e) => (Y(e, pc), typeof e == "number" ? cn(e) : Ot.bitcastU32toF32[e.kind](e))),
	codegenImpl: (e, [t], n) => e.gen.emitCall("bitcast", [At(n)], [t]),
	signature: (...e) => {
		const t = eo(e, js);
		if (!t) throw new Ke(e, js);
		return {
			argTypes: t,
			returnType: Me(t[0]) ? t[0].type === "vec2u" ? ue : t[0].type === "vec3u" ? ke : J : q
		};
	},
	sideEffects: !1
});
A({
	name: "bitcastU32toI32",
	normalImpl: ((e) => (Y(e, pc), typeof e == "number" ? un(e) : Ot.bitcastU32toI32[e.kind](e))),
	codegenImpl: (e, [t], n) => e.gen.emitCall("bitcast", [At(n)], [t]),
	signature: (...e) => {
		const t = eo(e, js);
		if (!t) throw new Ke(e, js);
		return {
			argTypes: t,
			returnType: Me(t[0]) ? t[0].type === "vec2u" ? Ce : t[0].type === "vec3u" ? Ge : Ue : de
		};
	},
	sideEffects: !1
});
const Tl = [
	q,
	ue,
	ke,
	J
];
A({
	name: "bitcastF32toU32",
	normalImpl: ((e) => (Y(e, dc), typeof e == "number" ? ln(e) : Ot.bitcastF32toU32[e.kind](e))),
	codegenImpl: (e, [t], n) => e.gen.emitCall("bitcast", [At(n)], [t]),
	signature: (...e) => {
		const t = eo(e, Tl);
		if (!t) throw new Ke(e, Tl);
		return {
			argTypes: t,
			returnType: Me(t[0]) ? t[0].type === "vec2f" ? Ie : t[0].type === "vec3f" ? we : ze : R
		};
	},
	sideEffects: !1
});
const ps = /* @__PURE__ */ new ArrayBuffer(16), ds = {
	f32: new Float32Array(ps),
	u32: new Uint32Array(ps),
	i32: new Int32Array(ps),
	u16: new Uint16Array(ps)
};
function $1(e, t) {
	if (typeof e == "number") t[0] = e;
	else for (let n = 0; n < e.length; n++) t[n] = e[n];
}
function E1(e, t) {
	if (typeof e == "number") t[0] = Ls(e);
	else for (let n = 0; n < e.length; n++) t[n] = Ls(e[n]);
}
function I1(e, t) {
	const n = "componentCount" in t ? t.componentCount : 1, r = [];
	for (let i = 0; i < n; i++) r.push(e[i]);
	return t(...r);
}
function M1(e, t) {
	const n = "componentCount" in t ? t.componentCount : 1, r = [];
	for (let i = 0; i < n; i++) r.push(qa(e[i]));
	return t(...r);
}
const z1 = (e, t) => {
	const n = "primitive" in e ? e.primitive : e, r = "primitive" in t ? t.primitive : t;
	return (i) => (n.type === "f16" ? E1(i, ds.u16) : $1(i, ds[n.type]), r.type === "f16" ? M1(ds.u16, t) : I1(ds[r.type], t));
};
function Q(e, t) {
	return A({
		name: "bitcast",
		normalImpl: z1(e, t),
		codegenImpl: (n, [r]) => n.gen.emitCall("bitcast", [At(t)], [r]),
		signature: (n) => {
			const r = eo([n], [e]);
			if (!r) throw new Ke([n], [e]);
			return {
				argTypes: r,
				returnType: t
			};
		},
		sideEffects: !1
	});
}
const _l = {
	f16: { f16: Q(qe, qe) },
	f32: {
		f32: Q(q, q),
		i32: Q(q, de),
		u32: Q(q, R),
		vec2h: Q(q, it)
	},
	i32: {
		f32: Q(de, q),
		i32: Q(de, de),
		u32: Q(de, R),
		vec2h: Q(de, it)
	},
	u32: {
		f32: Q(R, q),
		i32: Q(R, de),
		u32: Q(R, R),
		vec2h: Q(R, it)
	},
	vec2h: {
		f32: Q(it, q),
		i32: Q(it, de),
		u32: Q(it, R),
		vec2h: Q(it, it)
	},
	vec3h: { vec3h: Q($t, $t) },
	vec2f: {
		vec2f: Q(ue, ue),
		vec2i: Q(ue, Ce),
		vec2u: Q(ue, Ie),
		vec4h: Q(ue, st)
	},
	vec2i: {
		vec2f: Q(Ce, ue),
		vec2i: Q(Ce, Ce),
		vec2u: Q(Ce, Ie),
		vec4h: Q(Ce, st)
	},
	vec2u: {
		vec2f: Q(Ie, ue),
		vec2i: Q(Ie, Ce),
		vec2u: Q(Ie, Ie),
		vec4h: Q(Ie, st)
	},
	vec4h: {
		vec2f: Q(st, ue),
		vec2i: Q(st, Ce),
		vec2u: Q(st, Ie),
		vec4h: Q(st, st)
	},
	vec3f: {
		vec3f: Q(ke, ke),
		vec3i: Q(ke, Ge),
		vec3u: Q(ke, we)
	},
	vec3i: {
		vec3f: Q(Ge, ke),
		vec3i: Q(Ge, Ge),
		vec3u: Q(Ge, we)
	},
	vec3u: {
		vec3f: Q(we, ke),
		vec3i: Q(we, Ge),
		vec3u: Q(we, we)
	},
	vec4f: {
		vec4f: Q(J, J),
		vec4i: Q(J, Ue),
		vec4u: Q(J, ze)
	},
	vec4i: {
		vec4f: Q(Ue, J),
		vec4i: Q(Ue, Ue),
		vec4u: Q(Ue, ze)
	},
	vec4u: {
		vec4f: Q(ze, J),
		vec4i: Q(ze, Ue),
		vec4u: Q(ze, ze)
	}
};
function k1(e, t) {
	if ("type" in e && e.type in _l) {
		const n = _l[e.type];
		if ("type" in t && t.type in n) return n[t.type];
	}
	throw new Error(`Incorrect bitcast from ${k(e)} to ${k(t)}.`);
}
const pp = Bn(k1), A1 = A({
	name: "unpack2x16float",
	normalImpl: (e) => {
		const t = /* @__PURE__ */ new ArrayBuffer(4);
		new Ir(t).writeUint32(e);
		const n = new li(t);
		return ue(nt(n), nt(n));
	},
	signature: {
		argTypes: [R],
		returnType: ue
	},
	codegenImpl: (e, [t]) => E`unpack2x16float(${t})`,
	sideEffects: !1
});
A({
	name: "pack2x16float",
	normalImpl: (e) => {
		const t = /* @__PURE__ */ new ArrayBuffer(4), n = new Ir(t);
		tt(n, e.x), tt(n, e.y);
		const r = new li(t);
		return R(r.readUint32());
	},
	signature: {
		argTypes: [ue],
		returnType: R
	},
	codegenImpl: (e, [t]) => E`pack2x16float(${t})`,
	sideEffects: !1
});
A({
	name: "unpack4x8unorm",
	normalImpl: (e) => {
		const t = /* @__PURE__ */ new ArrayBuffer(4);
		new Ir(t).writeUint32(e);
		const n = new li(t);
		return J(n.readUint8() / 255, n.readUint8() / 255, n.readUint8() / 255, n.readUint8() / 255);
	},
	signature: {
		argTypes: [R],
		returnType: J
	},
	codegenImpl: (e, [t]) => E`unpack4x8unorm(${t})`,
	sideEffects: !1
});
A({
	name: "pack4x8unorm",
	normalImpl: (e) => {
		const t = /* @__PURE__ */ new ArrayBuffer(4), n = new Ir(t);
		n.writeUint8(e.x * 255), n.writeUint8(e.y * 255), n.writeUint8(e.z * 255), n.writeUint8(e.w * 255);
		const r = new li(t);
		return R(r.readUint32());
	},
	signature: {
		argTypes: [J],
		returnType: R
	},
	codegenImpl: (e, [t]) => E`pack4x8unorm(${t})`,
	sideEffects: !1
});
const ge = (e) => pp(R, q)(e ?? 0), an = (e) => pp(R, de)(e ?? 0), Lr = (e) => A1(e ?? 0), P1 = {
	f32: (e) => ge(e[0]),
	f16: (e) => Lr(e[0]).x,
	i32: (e) => an(e[0]),
	u32: (e) => e[0] ?? 0,
	bool: (e) => !!e[0],
	vec2f: (e) => ue(ge(e[0]), ge(e[1])),
	vec3f: (e) => ke(ge(e[0]), ge(e[1]), ge(e[2])),
	vec4f: (e) => J(ge(e[0]), ge(e[1]), ge(e[2]), ge(e[3])),
	vec2h(e) {
		const t = Lr(e[0]);
		return it(t.x, t.y);
	},
	vec3h(e) {
		const t = Lr(e[0]), n = Lr(e[1]);
		return $t(t.x, t.y, n.x);
	},
	vec4h(e) {
		const t = Lr(e[0]), n = Lr(e[1]);
		return st(t.x, t.y, n.x, n.y);
	},
	vec2i: (e) => Ce(an(e[0]), an(e[1])),
	vec3i: (e) => Ge(an(e[0]), an(e[1]), an(e[2])),
	vec4i: (e) => Ue(an(e[0]), an(e[1]), an(e[2]), an(e[3])),
	vec2u: (e) => Ie(e[0] ?? 0, e[1] ?? 0),
	vec3u: (e) => we(e[0] ?? 0, e[1] ?? 0, e[2] ?? 0),
	vec4u: (e) => ze(e[0] ?? 0, e[1] ?? 0, e[2] ?? 0, e[3] ?? 0),
	"vec2<bool>": (e) => Lt(!!e[0], !!e[1]),
	"vec3<bool>": (e) => Nt(!!e[0], !!e[1], !!e[2]),
	"vec4<bool>": (e) => Dt(!!e[0], !!e[1], !!e[2], !!e[3]),
	mat2x2f: (e) => Ln(ge(e[0]), ge(e[1]), ge(e[2]), ge(e[3])),
	mat3x3f: (e) => Nn(ge(e[0]), ge(e[1]), ge(e[2]), ge(e[4]), ge(e[5]), ge(e[6]), ge(e[8]), ge(e[9]), ge(e[10])),
	mat4x4f: (e) => ct(ge(e[0]), ge(e[1]), ge(e[2]), ge(e[3]), ge(e[4]), ge(e[5]), ge(e[6]), ge(e[7]), ge(e[8]), ge(e[9]), ge(e[10]), ge(e[11]), ge(e[12]), ge(e[13]), ge(e[14]), ge(e[15]))
};
function C1(e, t) {
	const n = P1[t.type];
	if (n) return n(e);
	if (Be(t)) {
		const r = Object.keys(t.propTypes), i = ya(e, Object.values(t.propTypes));
		return Object.fromEntries(r.map((s, o) => [s, i[o]]));
	}
	if (Ze(t)) {
		const r = t.elementType, i = t.elementCount;
		return ya(e, Array.from({ length: i }, () => r));
	}
	throw new Error(`Cannot deserialize data of type ${t.type}`);
}
function ya(e, t) {
	let n = 0;
	return t.map((r) => {
		if (!Sr(r)) return r;
		const i = Math.ceil(le(r) / 4), s = C1(e.subarray(n, n + i), r);
		return n += i, s;
	});
}
function O1(e, t) {
	return ya(e, t).map(Yo);
}
function U1(e) {
	const { indexBuffer: t, dataBuffer: n, logIdToMeta: r, options: i } = e;
	n.read().then((s) => {
		s.filter((o) => o.id).forEach(({ id: o, serializedData: c }) => {
			const { argTypes: u, op: a } = r.get(o), l = O1(new Uint32Array(c), u);
			l.length === 0 && l.push(""), a.bind(console)(`%c${i.messagePrefix}%c ${l[0]}`, "background: #936ff5; color: white;", "color: inherit; background: none", ...l.slice(1));
		});
	}), t.read().then((s) => {
		s > i.logCountLimit && Pe.warn("log-limit-exceeded", `Log count limit per dispatch (${i.logCountLimit}) exceeded by ${s - i.logCountLimit} calls. Consider increasing the limit by passing appropriate options to tgpu.init().`);
	}), n.buffer.clear(), t.buffer.clear();
}
function R1(e, t, n, r) {
	return new B1(e, t, n, r);
}
function Ac(e) {
	const t = e;
	return t?.resourceType === "query-set" && !!t[y];
}
var B1 = class {
	resourceType = "query-set";
	#e;
	#t = !1;
	#n = !0;
	#r = void 0;
	#i = void 0;
	[T];
	[y];
	constructor(e, t, n, r) {
		this.#e = !r, this[T] = {
			type: "query-set",
			device: e.device,
			queryType: t,
			count: n,
			raw: r,
			label: void 0
		};
		const i = this;
		this[y] = {
			get readBuffer() {
				return i.#r || (i.#r = i[T].device.createBuffer({
					size: i.count * BigUint64Array.BYTES_PER_ELEMENT,
					usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
				})), i.#r;
			},
			get resolveBuffer() {
				return i.#i || (i.#i = i[T].device.createBuffer({
					size: i.count * BigUint64Array.BYTES_PER_ELEMENT,
					usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
				})), i.#i;
			},
			materialize: () => {
				if (this.#t) throw new Error("This QuerySet has been destroyed.");
				const s = this[T];
				return s.raw || (s.raw = s.device.createQuerySet({
					type: s.queryType,
					count: s.count
				})), s.raw;
			}
		};
	}
	get type() {
		return this[T].queryType;
	}
	get count() {
		return this[T].count;
	}
	get querySet() {
		return this[y].materialize();
	}
	get destroyed() {
		return this.#t;
	}
	get available() {
		return this.#n;
	}
	$name(e) {
		ie(this, e);
		const t = this[T].raw;
		return t && (t.label = e), this;
	}
	resolve() {
		if (this.#t) throw new Error("This QuerySet has been destroyed.");
		if (!this.#n) throw new Error("This QuerySet is busy resolving or reading.");
		const e = this[T].device.createCommandEncoder();
		e.resolveQuerySet(this.querySet, 0, this.count, this[y].resolveBuffer, 0), this[T].device.queue.submit([e.finish()]);
	}
	async read() {
		if (!this.#i) throw new Error("QuerySet must be resolved before reading.");
		this.#n = !1;
		try {
			const e = this[T].device.createCommandEncoder();
			e.copyBufferToBuffer(this[y].resolveBuffer, 0, this[y].readBuffer, 0, this.count * BigUint64Array.BYTES_PER_ELEMENT), this[T].device.queue.submit([e.finish()]);
			const t = this[y].readBuffer;
			await t.mapAsync(GPUMapMode.READ);
			const n = new BigUint64Array(t.getMappedRange().slice());
			return t.unmap(), Array.from(n);
		} finally {
			this.#n = !0;
		}
	}
	destroy() {
		this.#t || (this.#t = !0, this[T].raw && this.#e && this[T].raw.destroy(), this.#r?.destroy(), this.#i?.destroy(), this.#r = this.#i = void 0);
	}
};
function dp(e, t, n) {
	return e.timestampWrites ? {
		...e,
		performanceCallback: t
	} : {
		...e,
		performanceCallback: t,
		timestampWrites: {
			querySet: n,
			beginningOfPassWriteIndex: 0,
			endOfPassWriteIndex: 1
		}
	};
}
function mp(e, t, n) {
	if (!n.enabledFeatures.has("timestamp-query")) throw new Error("Timestamp writes require the \"timestamp-query\" feature to be enabled on GPU device.");
	const r = { querySet: t.querySet };
	return t.beginningOfPassWriteIndex !== void 0 && (r.beginningOfPassWriteIndex = t.beginningOfPassWriteIndex), t.endOfPassWriteIndex !== void 0 && (r.endOfPassWriteIndex = t.endOfPassWriteIndex), {
		...e,
		timestampWrites: r
	};
}
const $l = /* @__PURE__ */ new WeakMap();
async function F1(e, t) {
	if (!e.available) return;
	const n = await e.read();
	for (const { priors: r, callback: i } of t) {
		const s = n[r.timestampWrites?.beginningOfPassWriteIndex ?? 0], o = n[r.timestampWrites?.endOfPassWriteIndex ?? 1];
		if (s === void 0 || o === void 0) throw new Error("QuerySet did not return valid timestamps.");
		await i(s, o);
	}
}
function V1(e, t) {
	const n = t.timestampWrites?.querySet, r = t.performanceCallback;
	if (!n) throw new Error("Cannot dispatch workgroups with performance callback without a query set.");
	if (!Ac(n)) throw new Error("Performance callback with raw GPUQuerySet is not supported. Use TgpuQuerySet instead.");
	const i = e[y];
	if (i.adopted) return !1;
	const { root: s } = i;
	i.beforeFinish.set(n, (u) => {
		u.resolveQuerySet(s.unwrap(n), 0, n.count, n[y].resolveBuffer, 0);
	});
	let o = $l.get(e);
	o || (o = /* @__PURE__ */ new Map(), $l.set(e, o));
	let c = o.get(n);
	if (!c) {
		const u = [];
		c = u, o.set(n, u), i.afterSubmit.set(n, () => {
			o.delete(n), F1(n, u);
		});
	}
	return c.some((u) => u.priors === t) ? Pe.warnOnce("suspicious", n, "repeated-timed-execution", "Repeated executions of a timed pipeline within one command encoder write to the same query set indices, so the performance callback reports only the last execution.") : c.push({
		priors: t,
		callback: r
	}), !0;
}
var L1 = class {
	bindGroups = /* @__PURE__ */ new Map();
	vertexBuffers = /* @__PURE__ */ new Map();
	currentPipeline;
	indexBuffer;
	stencilReference;
	appliedStencilReference = 0;
	version = 0;
	rawAccessed = !1;
}, N1 = class {
	bindGroups = /* @__PURE__ */ new Map();
	currentPipeline;
	version = 0;
	rawAccessed = !1;
};
function yp(e, t, n) {
	nr(t) ? e.bindGroups.set(t.layout, t) : e.bindGroups.set(t, n), e.version++;
}
function gp(e, t) {
	const { priors: n } = t[y];
	if (e.currentPipeline = t, n.bindGroupLayoutMap) for (const [r, i] of n.bindGroupLayoutMap) e.bindGroups.set(r, i);
	if (n.vertexLayoutMap) for (const [r, i] of n.vertexLayoutMap) e.vertexBuffers.set(r, {
		buffer: i,
		offset: void 0,
		size: void 0
	});
	n.indexBuffer && (e.indexBuffer = n.indexBuffer), n.stencilReference !== void 0 && (e.stencilReference = n.stencilReference), e.version++;
}
function wp(e, t) {
	const { priors: n } = t[y];
	if (e.currentPipeline = t, n.bindGroupLayoutMap) for (const [r, i] of n.bindGroupLayoutMap) e.bindGroups.set(r, i);
	e.version++;
}
function D1(e, t, n) {
	const { buffer: r, indexFormat: i, offsetBytes: s, sizeBytes: o } = n;
	Ii(r) ? e.setIndexBuffer(t.unwrap(r), i, s, o) : e.setIndexBuffer(r, i, s, o);
}
function xp(e, t, n, r, i) {
	const s = new Set(n);
	if (n.forEach((o, c) => {
		if (r && c === r[0]) e.setBindGroup(c, t.unwrap(r[1])), s.delete(o);
		else {
			const u = i(o);
			u !== void 0 && (s.delete(o), nr(u) ? e.setBindGroup(c, t.unwrap(u)) : e.setBindGroup(c, u));
		}
	}), s.size > 0) throw new fy(s);
}
function G1(e, t, n, r) {
	const i = /* @__PURE__ */ new Set();
	if (n.forEach((s, o) => {
		const c = r(s);
		!c || !c.buffer ? i.add(s) : Ii(c.buffer) ? e.setVertexBuffer(o, t.unwrap(c.buffer), c.offset, c.size) : e.setVertexBuffer(o, c.buffer, c.offset, c.size);
	}), i.size > 0) throw new py(i);
}
function j1(e, t, n, r) {
	const i = n[y].core.unwrap();
	e.setPipeline(i.pipeline), xp(e, t, i.usedBindGroupLayouts, i.catchall, (s) => r.bindGroups.get(s)), G1(e, t, i.usedVertexLayouts, (s) => r.vertexBuffers.get(s)), r.indexBuffer !== void 0 && D1(e, t, r.indexBuffer), typeof e.setStencilReference == "function" && r.stencilReference !== void 0 && (r.rawAccessed || r.stencilReference !== r.appliedStencilReference) && (e.setStencilReference(r.stencilReference), r.appliedStencilReference = r.stencilReference);
}
function W1(e, t, n, r) {
	const i = n[y].core.unwrap();
	e.setPipeline(i.pipeline), xp(e, t, i.usedBindGroupLayouts, i.catchall, (s) => r.bindGroups.get(s));
}
function bp(e) {
	if (!e) throw new Error("No index buffer is set. Call pipeline.withIndexBuffer or pass.setIndexBuffer before drawing indexed geometry.");
}
function El(e, t) {
	Pe.warnOnce("suspicious", e, t, `${t} is ignored when recording into a raw GPUCommandEncoder, since there is no submission to report after. Use root['~unstable'].createCommandEncoder() instead.`);
}
function vp(e, t) {
	return !e || e[y].adopted ? !1 : (e[y].afterSubmit.set(t, () => U1(t)), !0);
}
function Sp(e, t, n, r) {
	n && !vp(e, n) && El(t, "Shader console.log output"), r.performanceCallback && !V1(e, r) && El(t, "The performance callback"), r.encoder === void 0 && e.submit();
}
const q1 = {
	render: {
		into: "drawing into a render pass",
		intoRaw: "drawing into a raw render pass",
		begin: "beginRenderPass"
	},
	compute: {
		into: "dispatching into a compute pass",
		intoRaw: "dispatching into a raw compute pass",
		begin: "beginComputePass"
	}
};
function Tp(e, t, n, r, i, s = !1) {
	const o = q1[i];
	s && Pe.warnOnce("suspicious", e, "attachments", `Pipeline-level attachments are ignored when ${o.into}. Pass \`colorAttachments\` and \`depthStencilAttachment\` to encoder.${o.begin} instead.`), n && Pe.warnOnce("suspicious", e, "timestampWrites", `Pipeline-level timestamp writes are ignored when ${o.into}. Pass \`timestampWrites\` to encoder.${o.begin} instead.`), r && !vp(t, r) && Pe.warnOnce("suspicious", e, "logs", `Shader console.log output is ignored when ${o.intoRaw} encoder, since there is no submission to read it back after.`);
}
function ga(e, t, n, r, i, s = !1) {
	const { state: o, rawPass: c } = t, { core: u, priors: a } = n[y];
	o.currentPipeline !== n && gp(o, n), r && bp(o.indexBuffer);
	const l = u.unwrap();
	s || Tp(u, t.owner, !!a.timestampWrites, l.logResources, "render", !!a.colorAttachment || !!a.depthStencilAttachment), (o.rawAccessed || t.appliedVersion !== o.version) && (j1(c, e, n, o), t.appliedVersion = o.version), i(c);
}
function wa(e, t, n, r, i = !1) {
	const { state: s, rawPass: o } = t, { core: c, priors: u } = n[y];
	s.currentPipeline !== n && wp(s, n);
	const a = c.unwrap();
	i || Tp(c, t.owner, !!u.timestampWrites, a.logResources, "compute"), (s.rawAccessed || t.appliedVersion !== s.version) && (W1(o, e, n, s), t.appliedVersion = s.version), r(o);
}
function Y1(e) {
	const t = e;
	return t?.resourceType === "compute-pipeline" && se(t);
}
function H1(e) {
	const t = e;
	return t?.resourceType === "render-pipeline" && se(t);
}
function X1(e) {
	return H1(e) || Y1(e);
}
function Pc(e) {
	const t = e;
	return t?.resourceType === "command-encoder" && se(t);
}
function _p(e) {
	const t = e;
	return (t?.resourceType === "render-pass" || t?.resourceType === "render-bundle-encoder") && se(t);
}
function $p(e) {
	const t = e;
	return t?.resourceType === "compute-pass" && se(t);
}
function K1(e) {
	return typeof e?.getCurrentTexture == "function";
}
function Ep(e) {
	const t = e;
	return !se(t) && typeof t?.beginRenderPass == "function" && typeof t?.beginComputePass == "function";
}
function Q1(e) {
	const t = e;
	return !se(t) && typeof t?.dispatchWorkgroups == "function" && t?.beginRenderPass === void 0;
}
function Z1(e) {
	const t = e;
	return !se(t) && typeof t?.executeBundles == "function" && typeof t?.draw == "function";
}
function J1(e) {
	const t = e;
	return !se(t) && typeof t?.draw == "function" && typeof t?.finish == "function" && t?.executeBundles === void 0 && t?.beginRenderPass === void 0 && t?.dispatchWorkgroups === void 0;
}
function Bo(e, t) {
	return Pi(t) ? e.unwrap(t).createView() : ei(t) ? e.unwrap(t) : K1(t) ? t.getCurrentTexture().createView() : t;
}
function Ip(e, t) {
	const { querySet: n, beginningOfPassWriteIndex: r, endOfPassWriteIndex: i } = t, s = { querySet: Ac(n) ? e.unwrap(n) : n };
	return r !== void 0 && (s.beginningOfPassWriteIndex = r), i !== void 0 && (s.endOfPassWriteIndex = i), s;
}
function e2(e, t) {
	const { rawEncoder: n, root: r } = e[y], i = {};
	return t?.label !== void 0 && (i.label = t.label), t?.timestampWrites !== void 0 && (i.timestampWrites = Ip(r, t.timestampWrites)), new Mp(r, n.beginComputePass(i), e);
}
function t2(e, t) {
	const n = new Mp(e, t, void 0);
	return n[y].state.rawAccessed = !0, n;
}
var Mp = class {
	[y];
	resourceType = "compute-pass";
	#e;
	constructor(e, t, n) {
		this.#e = e, this[y] = {
			rawPass: t,
			state: new N1(),
			owner: n,
			appliedVersion: void 0
		};
	}
	#t(e) {
		const t = this[y], n = t.state.currentPipeline;
		if (!n) throw new Error("Cannot dispatch without a call to pass.setPipeline");
		wa(this.#e, t, n, e);
	}
	setPipeline(e) {
		wp(this[y].state, e);
	}
	setBindGroup(e, t) {
		yp(this[y].state, e, t);
	}
	dispatchWorkgroups(e, t, n) {
		this.#t((r) => r.dispatchWorkgroups(e, t, n));
	}
	dispatchWorkgroupsIndirect(e, t) {
		const n = On(e) ? e : e.buffer, r = ti(e, t, 12, "dispatchWorkgroupsIndirect");
		this.#t((i) => i.dispatchWorkgroupsIndirect(n, r));
	}
	end() {
		this[y].rawPass.end();
	}
};
function n2(e) {
	let t, n = "all";
	if (Pi(e) ? t = e.props.format : ei(e) && (t = e[y].format, n = e[y].aspect ?? "all"), t !== void 0) return {
		hasDepth: t.includes("depth") && n !== "stencil-only",
		hasStencil: t.includes("stencil") && n !== "depth-only"
	};
}
function r2(e, t) {
	const n = {
		...e,
		view: t
	}, r = n2(e.view);
	if (r === void 0 && (e.depthLoadOp !== void 0 || e.depthStoreOp !== void 0 || e.stencilLoadOp !== void 0 || e.stencilStoreOp !== void 0)) return n;
	const { hasDepth: i, hasStencil: s } = r ?? {
		hasDepth: !0,
		hasStencil: !1
	};
	return i && !e.depthReadOnly && (n.depthLoadOp ??= "clear", n.depthStoreOp ??= "store", n.depthClearValue ??= 1), s && !e.stencilReadOnly && (n.stencilLoadOp ??= "clear", n.stencilStoreOp ??= "store"), n;
}
function i2(e, t) {
	const { rawEncoder: n, root: r } = e[y], i = { colorAttachments: (t.colorAttachments === void 0 ? [] : Array.isArray(t.colorAttachments) ? t.colorAttachments : [t.colorAttachments]).map((s) => {
		if (s === null) return null;
		const o = {
			...s,
			loadOp: s.loadOp ?? "clear",
			storeOp: s.storeOp ?? "store",
			view: Bo(r, s.view)
		};
		return s.resolveTarget !== void 0 && (o.resolveTarget = Bo(r, s.resolveTarget)), o;
	}) };
	return t.label !== void 0 && (i.label = t.label), t.depthStencilAttachment !== void 0 && (i.depthStencilAttachment = r2(t.depthStencilAttachment, Bo(r, t.depthStencilAttachment.view))), t.occlusionQuerySet !== void 0 && (i.occlusionQuerySet = Ac(t.occlusionQuerySet) ? r.unwrap(t.occlusionQuerySet) : t.occlusionQuerySet), t.timestampWrites !== void 0 && (i.timestampWrites = Ip(r, t.timestampWrites)), t.maxDrawCount !== void 0 && (i.maxDrawCount = t.maxDrawCount), new zp(r, n.beginRenderPass(i), e);
}
function s2(e, t) {
	return new a2(e, e.device.createRenderBundleEncoder(t), void 0);
}
function o2(e, t) {
	const n = typeof t.executeBundles == "function" ? new zp(e, t, void 0) : new Cc(e, t, void 0);
	return n[y].state.rawAccessed = !0, n;
}
var Cc = class {
	[y];
	resourceType = "render-bundle-encoder";
	#e;
	constructor(e, t, n) {
		this.#e = e, this[y] = {
			rawPass: t,
			state: new L1(),
			owner: n,
			appliedVersion: void 0
		};
	}
	#t(e, t) {
		const n = this[y], r = n.state.currentPipeline;
		if (!r) throw new Error("Cannot draw without a call to pass.setPipeline");
		ga(this.#e, n, r, e, t);
	}
	setPipeline(e) {
		gp(this[y].state, e);
	}
	setBindGroup(e, t) {
		yp(this[y].state, e, t);
	}
	setVertexBuffer(e, t, n, r) {
		const { state: i } = this[y];
		i.vertexBuffers.set(e, {
			buffer: t,
			offset: n,
			size: r
		}), i.version++;
	}
	setIndexBuffer(e, t, n, r) {
		const { state: i } = this[y];
		i.indexBuffer = {
			buffer: e,
			indexFormat: t,
			offsetBytes: n,
			sizeBytes: r
		}, i.version++;
	}
	draw(e, t, n, r) {
		this.#t(!1, (i) => i.draw(e, t, n, r));
	}
	drawIndexed(e, t, n, r, i) {
		this.#t(!0, (s) => s.drawIndexed(e, t, n, r, i));
	}
	drawIndirect(e, t) {
		const n = On(e) ? e : e.buffer, r = ti(e, t, 16, "drawIndirect");
		this.#t(!1, (i) => i.drawIndirect(n, r));
	}
	drawIndexedIndirect(e, t) {
		const n = On(e) ? e : e.buffer, r = ti(e, t, 20, "drawIndexedIndirect");
		this.#t(!0, (i) => i.drawIndexedIndirect(n, r));
	}
}, a2 = class extends Cc {
	resourceType = "render-bundle-encoder";
	finish(e) {
		return this[y].rawPass.finish(e);
	}
}, zp = class extends Cc {
	resourceType = "render-pass";
	setViewport(e, t, n, r, i, s) {
		this[y].rawPass.setViewport(e, t, n, r, i, s);
	}
	setScissorRect(e, t, n, r) {
		this[y].rawPass.setScissorRect(e, t, n, r);
	}
	setBlendConstant(e) {
		this[y].rawPass.setBlendConstant(e);
	}
	setStencilReference(e) {
		const { state: t } = this[y];
		t.stencilReference = e, t.version++;
	}
	beginOcclusionQuery(e) {
		this[y].rawPass.beginOcclusionQuery(e);
	}
	endOcclusionQuery() {
		this[y].rawPass.endOcclusionQuery();
	}
	executeBundles(e) {
		const t = this[y];
		t.rawPass.executeBundles(e), t.appliedVersion = void 0;
	}
	end() {
		this[y].rawPass.end();
	}
};
function Oc(e, t) {
	return new Ap(e, e.device.createCommandEncoder(t), !1);
}
function kp(e, t) {
	return new Ap(e, t, !0);
}
var Ap = class {
	[y];
	resourceType = "command-encoder";
	constructor(e, t, n) {
		this[y] = {
			rawEncoder: t,
			root: e,
			adopted: n,
			beforeFinish: /* @__PURE__ */ new Map(),
			afterSubmit: /* @__PURE__ */ new Map()
		};
	}
	beginRenderPass(e) {
		return i2(this, e);
	}
	beginComputePass(e) {
		return e2(this, e);
	}
	#e() {
		const { rawEncoder: e, beforeFinish: t } = this[y];
		for (const n of t.values()) n(e);
		t.clear();
	}
	submit() {
		const { rawEncoder: e, root: t, afterSubmit: n } = this[y];
		this.#e(), t.device.queue.submit([e.finish()]);
		for (const r of n.values()) r();
		n.clear();
	}
	finish(e) {
		const { rawEncoder: t, root: n, afterSubmit: r } = this[y];
		return this.#e(), r.size > 0 && Pe.warnOnce("suspicious", n, "finishWithPendingWork", "Shader console.log output and performance callbacks do not fire for command buffers produced by encoder.finish(). Use encoder.submit() instead."), t.finish(e);
	}
};
const Pp = [
	"f16",
	"clip_distances",
	"dual_source_blending",
	"subgroups",
	"primitive_index"
], Cp = {
	f16: "shader-f16",
	clip_distances: "clip-distances",
	dual_source_blending: "dual-source-blending",
	subgroups: "subgroups",
	primitive_index: "primitive-index"
};
function xa(e, t) {
	return e.type !== t.type ? !1 : gt(e) && gt(t) ? e.access === t.access && e.addressSpace === t.addressSpace && e.implicit === t.implicit && xa(e.inner, t.inner) : Ze(e) && Ze(t) ? e.elementCount === t.elementCount && xa(e.elementType, t.elementType) : Be(e) && Be(t) ? e === t : !0;
}
var c2 = class {
	cache = /* @__PURE__ */ new Map();
	get(e, t) {
		const n = Ba(e);
		if (!n) return;
		if (!t && n.ast.params.length > 0) throw new Error(`Cannot resolve '${k(e)}' directly, because it expects arguments. Either call it from another function, or wrap it in a shell`);
		const r = (t ?? []).map((o, c) => {
			if (o.value instanceof Pn) {
				if (o.dataType === _e) throw new G("d.ref() created with primitive types must be stored in a variable before use");
				return o.dataType;
			}
			if (o.dataType === _e) throw new Error(`Passed illegal value ${o.value} as the #${c} argument to ${k(e) ?? "<unnamed>"}(...)
Shellless functions can only accept arguments representing WGSL resources: constructible WGSL types, d.refs, samplers or texture views.
Remember, that arguments such as samplers, texture views, accessors, slots etc. should be dereferenced via '.$' first.`);
			let u = Vt(o.dataType);
			return gt(u) && u.implicit && (u = u.inner), u;
		});
		let i = this.cache.get(e);
		if (i) {
			const o = i.find((c) => c.argTypes.length === r.length && c.argTypes.every((u, a) => xa(u, r[a])));
			if (o) return o;
		} else i = [], this.cache.set(e, i);
		const s = y1(r, e);
		return i.push(s), s;
	}
}, u2 = class {
	[y];
	constructor(e) {
		this[y] = {
			strategy: e,
			takenGlobalIdentifiers: /* @__PURE__ */ new Set([...uc, ...Vy]),
			shelllessRepo: new c2(),
			memoizedResolves: /* @__PURE__ */ new WeakMap(),
			memoizedLazy: /* @__PURE__ */ new WeakMap()
		};
	}
};
function yo(e) {
	const { names: t = "strict" } = e ?? {};
	return new u2(t);
}
const l2 = /* @__PURE__ */ new Set([
	"bindGroupLayoutMap",
	"vertexLayoutMap",
	"indexBuffer",
	"stencilReference",
	"timestampWrites",
	"performanceCallback"
]);
function Op(e) {
	return Object.keys(e).filter((t) => !l2.has(t) && e[t] !== void 0);
}
var Rp = class {
	measureResolve(e) {
		return e();
	}
	measureCompile() {}
};
function h2(e, t, n) {
	return new f2(new p2(e, t, n), {});
}
var f2 = class Bp {
	[y];
	[T];
	resourceType = "compute-pipeline";
	[_t];
	constructor(t, n) {
		this[T] = {
			type: "compute-pipeline",
			device: t.root.device,
			raw: void 0,
			label: void 0
		}, this[y] = {
			core: t,
			priors: n,
			root: t.root,
			materialize: () => {
				const r = this[T];
				if (!r.raw) {
					const i = t.unwrap();
					r.raw = i.pipeline, r.usedBindGroupLayouts = i.usedBindGroupLayouts, r.bindGroups = fp(i.usedBindGroupLayouts, i.catchall, n.bindGroupLayoutMap), r.timestampWrites = n.timestampWrites, r.performanceCallback = n.performanceCallback, r.nonTransferablePriors = Op(n);
				}
				return r.raw;
			}
		}, this[_t] = t;
	}
	[Ae](t) {
		return t.resolve(this[y].core);
	}
	toString() {
		return `computePipeline:${k(this) ?? "<unnamed>"}`;
	}
	#e(t) {
		const { core: n, priors: r } = this[y];
		return new Bp(n, {
			...r,
			...t
		});
	}
	with(t, n) {
		const r = this[y];
		if ($p(t)) return this.#e({
			pass: t,
			encoder: void 0
		});
		if (Pc(t)) return this.#e({
			pass: void 0,
			encoder: t
		});
		if (Q1(t)) return this.#e({
			pass: t2(r.root, t),
			encoder: void 0
		});
		if (Ep(t)) return this.#e({
			pass: void 0,
			encoder: kp(r.root, t)
		});
		if (nr(t) || fo(t)) {
			const [i, s] = nr(t) ? [t.layout, t] : [t, n];
			return this.#e({ bindGroupLayoutMap: new Map([...r.priors.bindGroupLayoutMap ?? [], [i, s]]) });
		}
		throw new Error("Unsupported value passed into .with()");
	}
	pipe(t) {
		return t(this);
	}
	withPerformanceCallback(t) {
		const n = this[y];
		if (n.priors.timestampWrites) return this.#e({ performanceCallback: t });
		const r = n.core.performanceCallbackQuerySet;
		return r ? this.#e(dp(n.priors, t, r)) : (Pe.warn("webgpu-feature-missing", "Performance callback cannot be used because the timestamp-query feature is not enabled on the root."), this);
	}
	withTimestampWrites(t) {
		const n = this[y];
		return this.#e(mp(n.priors, t, n.root));
	}
	dispatchWorkgroups(t, n, r) {
		this.#t((i) => i.dispatchWorkgroups(t, n, r));
	}
	dispatchWorkgroupsIndirect(t, n) {
		const r = On(t) ? t : t.buffer, i = ti(t, n, 12, "dispatchWorkgroupsIndirect");
		this.#t((s) => s.dispatchWorkgroupsIndirect(r, i));
	}
	initAsync() {
		return this[y].core.initAsync();
	}
	initSync() {
		this[y].core.initSync();
	}
	#t(t) {
		const { core: n, priors: r, root: i } = this[y];
		if (r.pass) {
			wa(i, r.pass[y], this, t);
			return;
		}
		const s = r.encoder ?? Oc(i), o = s.beginComputePass({
			label: k(n) ?? "<unnamed>",
			timestampWrites: r.timestampWrites
		});
		wa(i, o[y], this, t, !0), o.end(), Sp(s, n, n.unwrap().logResources, r);
	}
	$name(t) {
		return ie(this, t), this;
	}
}, p2 = class Fp {
	[y] = !0;
	root;
	#e;
	#t;
	#n;
	#r;
	#i;
	#s;
	constructor(t, n, r) {
		this.root = t, this.#r = n, this.#i = r, this.#e = new Rp();
	}
	static precompiled(t, n) {
		const r = new Fp(t, [], void 0);
		return r.#n = n, r;
	}
	[Ae](t) {
		const n = this.#i;
		return n ? t.withSlots(this.#r, () => (t.resolve(n.compute), I("", at, "runtime"))) : I("", at, "runtime");
	}
	toString() {
		return "computePipelineCore";
	}
	get performanceCallbackQuerySet() {
		if (this.root.enabledFeatures.has("timestamp-query")) return this.#s ??= this.root.createQuerySet("timestamp", 2);
	}
	initAsync() {
		if (this.#n !== void 0) return Promise.resolve();
		if (this.#t === void 0) {
			const t = this.root.device, { resolutionResult: n, module: r } = this.resolveAndCreateShaderModule(), { usedBindGroupLayouts: i, catchall: s, logResources: o } = n;
			this.#t = t.createComputePipelineAsync({
				label: k(this) ?? "<unnamed>",
				layout: t.createPipelineLayout({
					label: `${k(this) ?? "<unnamed>"} - Pipeline Layout`,
					bindGroupLayouts: i.map((c) => this.root.unwrap(c))
				}),
				compute: { module: r }
			}).then((c) => {
				this.#n = {
					pipeline: c,
					usedBindGroupLayouts: i,
					catchall: s,
					logResources: o
				}, this.#e.measureCompile(t);
			}).finally(() => {
				this.#t = void 0;
			});
		}
		return this.#t;
	}
	initSync() {
		if (this.#n !== void 0) return;
		if (this.#t !== void 0) throw new Error("'pipeline.initAsync()' was called and is not yet resolved.");
		const t = this.root.device, { resolutionResult: n, module: r } = this.resolveAndCreateShaderModule(), { usedBindGroupLayouts: i, catchall: s, logResources: o } = n;
		this.#n = {
			pipeline: t.createComputePipeline({
				label: k(this) ?? "<unnamed>",
				layout: t.createPipelineLayout({
					label: `${k(this) ?? "<unnamed>"} - Pipeline Layout`,
					bindGroupLayouts: i.map((c) => this.root.unwrap(c))
				}),
				compute: { module: r }
			}),
			usedBindGroupLayouts: i,
			catchall: s,
			logResources: o
		}, this.#e.measureCompile(t);
	}
	unwrap() {
		return this.initSync(), this.#n;
	}
	resolveAndCreateShaderModule() {
		const t = this.root.device, n = Pp.filter((u) => this.root.enabledFeatures.has(Cp[u])), r = yo({ names: this.root.nameRegistrySetting }), i = this.#e.measureResolve(() => mo(this, {
			namespace: r,
			minify: this.root.minify,
			enableExtensions: n,
			shaderGenerator: this.root.shaderGeneratorClass ? new this.root.shaderGeneratorClass() : void 0,
			root: this.root
		})), { code: s, usedBindGroupLayouts: o, catchall: c } = i;
		return c !== void 0 && o[c[0]]?.$name(`${k(this) ?? "<unnamed>"} - Automatic Bind Group & Layout`), jf(o, t.limits), {
			resolutionResult: i,
			module: t.createShaderModule({
				label: `${k(this) ?? "<unnamed>"} - Shader`,
				code: s
			})
		};
	}
};
function Je(e, t) {
	return Gh(e, {
		[y]: !0,
		type: "@builtin",
		params: [t]
	});
}
const kt = {
	vertexIndex: Je(R, "vertex_index"),
	instanceIndex: Je(R, "instance_index"),
	clipDistances: Je(Qn(R, 8), "clip_distances"),
	position: Je(J, "position"),
	frontFacing: Je(he, "front_facing"),
	fragDepth: Je(q, "frag_depth"),
	primitiveIndex: Je(R, "primitive_index"),
	sampleIndex: Je(R, "sample_index"),
	sampleMask: Je(R, "sample_mask"),
	localInvocationId: Je(we, "local_invocation_id"),
	localInvocationIndex: Je(R, "local_invocation_index"),
	globalInvocationId: Je(we, "global_invocation_id"),
	globalInvocationIndex: Je(R, "global_invocation_index"),
	workgroupId: Je(we, "workgroup_id"),
	workgroupIndex: Je(R, "workgroup_index"),
	numWorkgroups: Je(we, "num_workgroups"),
	subgroupInvocationId: Je(R, "subgroup_invocation_id"),
	subgroupSize: Je(R, "subgroup_size"),
	subgroupId: Je(R, "subgroup_id"),
	numSubgroups: Je(R, "num_subgroups")
}, d2 = {
	$vertexIndex: kt.vertexIndex,
	$instanceIndex: kt.instanceIndex
}, m2 = {
	$clipDistances: kt.clipDistances,
	$position: kt.position
}, y2 = {
	$position: kt.position,
	$frontFacing: kt.frontFacing,
	$primitiveIndex: kt.primitiveIndex,
	$sampleIndex: kt.sampleIndex,
	$sampleMask: kt.sampleMask,
	$subgroupInvocationId: kt.subgroupInvocationId,
	$subgroupSize: kt.subgroupSize
}, g2 = {
	$fragDepth: kt.fragDepth,
	$sampleMask: kt.sampleMask
};
var Uc = class {
	#e;
	autoIn;
	autoOut;
	constructor(e, t, n) {
		k(e) || ie(e, "fragmentFn"), this.#e = Yi(e, "fragment"), this.autoIn = new nn({
			...y2,
			...t
		}, void 0, n), ie(this.autoIn, "FragmentIn"), this.autoOut = new nn(g2, J), ie(this.autoOut, "FragmentOut");
	}
	toString() {
		return "autoFragmentFn";
	}
	[Ae](e) {
		return e.withSlots([[po, "fragment"]], () => this.#e.resolve(e, [this.autoIn], this.autoOut));
	}
};
Uc.prototype[y] = !0;
Uc.prototype.resourceType = "auto-fragment-fn";
var Rc = class {
	#e;
	autoIn;
	autoOut;
	constructor(e, t, n) {
		k(e) || ie(e, "vertexFn"), this.#e = Yi(e, "vertex"), this.autoIn = new nn({
			...d2,
			...t
		}, void 0, n), ie(this.autoIn, "VertexIn"), this.autoOut = new nn(m2, void 0), ie(this.autoOut, "VertexOut");
	}
	toString() {
		return "autoVertexFn";
	}
	[Ae](e) {
		return e.withSlots([[po, "vertex"]], () => this.#e.resolve(e, [this.autoIn], this.autoOut));
	}
};
Rc.prototype[y] = !0;
Rc.prototype.resourceType = "auto-vertex-fn";
function Vp(e) {
	return e?.resourceType === "vertex-layout";
}
function w2(e) {
	return !!e?.view;
}
function x2(e, t) {
	if (Ys(e) || vn(e)) return [];
	if (Be(e)) {
		const n = [];
		for (const r of Object.keys(e.propTypes)) {
			if (vn(e.propTypes[r])) continue;
			const s = t[r];
			if (!s) throw new Error(`A color attachment by the name of '${r}' was not provided to the shader.`);
			n.push(s);
		}
		return n;
	}
	if (!w2(t)) throw new Error("Expected a single color attachment, not a record.");
	return [t];
}
function b2(e, t) {
	let n;
	if (Ys(e) || vn(e)) return [];
	if (Be(e)) {
		const i = [];
		for (const s of Object.keys(e.propTypes)) {
			if (vn(e.propTypes[s])) continue;
			const c = t[s];
			i.push({
				...c,
				format: c?.format ?? (n ??= navigator.gpu.getPreferredCanvasFormat())
			});
		}
		return i;
	}
	const r = t;
	return [{
		...r,
		format: r?.format ?? (n ??= navigator.gpu.getPreferredCanvasFormat())
	}];
}
function v2(e) {
	return new S2(new T2(e), {});
}
var S2 = class Lp {
	[y];
	[T];
	resourceType = "render-pipeline";
	[_t];
	constructor(t, n) {
		this[T] = {
			type: "render-pipeline",
			device: t.options.root.device,
			raw: void 0,
			label: void 0
		}, this[y] = {
			core: t,
			priors: n,
			root: t.options.root,
			materialize: () => {
				const r = this[T];
				if (!r.raw) {
					const i = t.unwrap();
					r.raw = i.pipeline, r.usedBindGroupLayouts = i.usedBindGroupLayouts, r.usedVertexLayouts = i.usedVertexLayouts, r.fragmentOut = i.fragmentOut, r.bindGroups = fp(i.usedBindGroupLayouts, i.catchall, n.bindGroupLayoutMap), r.vertexBuffers = T1(i.usedVertexLayouts, n.vertexLayoutMap), r.indexBuffer = n.indexBuffer, r.stencilReference = n.stencilReference, r.timestampWrites = n.timestampWrites, r.performanceCallback = n.performanceCallback, r.nonTransferablePriors = Op(n);
				}
				return r.raw;
			}
		}, this[_t] = t;
	}
	[Ae](t) {
		return t.resolve(this[y].core);
	}
	toString() {
		return `renderPipeline:${k(this) ?? "<unnamed>"}`;
	}
	$name(t) {
		return ie(this, t), this;
	}
	#e(t) {
		const { core: n, priors: r } = this[y];
		return new Lp(n, {
			...r,
			...t
		});
	}
	with(t, n) {
		const r = this[y];
		if (_p(t)) return this.#e({
			pass: t,
			encoder: void 0
		});
		if (Pc(t)) return this.#e({
			pass: void 0,
			encoder: t
		});
		if (Z1(t) || J1(t)) return this.#e({
			pass: o2(r.root, t),
			encoder: void 0
		});
		if (Ep(t)) return this.#e({
			pass: void 0,
			encoder: kp(r.root, t)
		});
		if (nr(t) || fo(t)) {
			const [i, s] = nr(t) ? [t.layout, t] : [t, n];
			return this.#e({ bindGroupLayoutMap: new Map([...r.priors.bindGroupLayoutMap ?? [], [i, s]]) });
		}
		if (Vp(t)) return this.#e({ vertexLayoutMap: new Map([...r.priors.vertexLayoutMap ?? [], [t, n]]) });
		throw new Error("Unsupported value passed into .with()");
	}
	pipe(t) {
		return t(this);
	}
	withPerformanceCallback(t) {
		const n = this[y];
		if (n.priors.timestampWrites) return this.#e({ performanceCallback: t });
		const r = n.core.performanceCallbackQuerySet;
		return r ? this.#e(dp(n.priors, t, r)) : (Pe.warn("webgpu-feature-missing", "Performance callback cannot be used because the timestamp-query feature is not enabled on the root."), this);
	}
	withTimestampWrites(t) {
		const n = this[y];
		return this.#e(mp(n.priors, t, n.root));
	}
	withColorAttachment(t) {
		return this.#e({ colorAttachment: t });
	}
	withDepthStencilAttachment(t) {
		return this.#e({ depthStencilAttachment: t });
	}
	withStencilReference(t) {
		return this.#e({ stencilReference: t });
	}
	withIndexBuffer(t, n, r, i) {
		if (On(t)) {
			if (typeof n != "string") throw new Error("If a GPUBuffer is passed, indexFormat must be provided.");
			return this.#e({ indexBuffer: {
				buffer: t,
				indexFormat: n,
				offsetBytes: r,
				sizeBytes: i
			} });
		}
		const s = {
			u32: "uint32",
			u16: "uint16"
		}, o = t.dataType.elementType;
		return this.#e({ indexBuffer: {
			buffer: t,
			indexFormat: s[o.type],
			offsetBytes: n !== void 0 ? n * le(o) : void 0,
			sizeBytes: i !== void 0 ? i * le(o) : void 0
		} });
	}
	initAsync() {
		return this[y].core.initAsync();
	}
	initSync() {
		this[y].core.initSync();
	}
	get hasIndexBuffer() {
		return this[y].priors.indexBuffer !== void 0;
	}
	#t() {
		const { core: t, priors: n } = this[y], { fragmentOut: r } = t.unwrap();
		return {
			label: k(t) ?? "<unnamed>",
			colorAttachments: r ? x2(r, n.colorAttachment ?? {}) : [],
			depthStencilAttachment: n.depthStencilAttachment,
			timestampWrites: n.timestampWrites
		};
	}
	#n(t, n) {
		const { core: r, priors: i, root: s } = this[y];
		if (i.pass) {
			ga(s, i.pass[y], this, t, n);
			return;
		}
		t && bp(i.indexBuffer);
		const o = i.encoder ?? Oc(s), c = o.beginRenderPass(this.#t());
		ga(s, c[y], this, t, n, !0), c.end(), Sp(o, r, r.unwrap().logResources, i);
	}
	draw(t, n, r, i) {
		this.#n(!1, (s) => s.draw(t, n, r, i));
	}
	drawIndexed(t, n, r, i, s) {
		this.#n(!0, (o) => o.drawIndexed(t, n, r, i, s));
	}
	drawIndirect(t, n) {
		const r = On(t) ? t : t.buffer, i = ti(t, n, 16, "drawIndirect");
		this.#n(!1, (s) => s.drawIndirect(r, i));
	}
	drawIndexedIndirect(t, n) {
		const r = On(t) ? t : t.buffer, i = ti(t, n, 20, "drawIndexedIndirect");
		this.#n(!0, (s) => s.drawIndexedIndirect(r, i));
	}
}, T2 = class Np {
	[y] = !0;
	options;
	#e;
	#t;
	#n;
	#r;
	#i;
	#s;
	constructor(t) {
		this.options = t, this.#e = new Rp();
	}
	static precompiled(t, n) {
		const r = new Np({
			root: t,
			slotBindings: [],
			descriptor: void 0
		});
		return r.#n = n, r;
	}
	[Ae](t) {
		const { slotBindings: n } = this.options, { vertex: r, fragment: i, attribs: s = {} } = this.options.descriptor ?? {};
		if (!r) return I("", at, "runtime");
		this.#r = void 0, this.#i = void 0;
		const o = _2(r?.shell?.out, i?.shell?.in, k(r) ?? "<unnamed>", k(i) ?? "<unnamed>");
		return t.withVaryingLocations(o, () => t.withSlots(n, () => {
			let c;
			if (typeof r == "function") {
				const u = Object.fromEntries(Object.entries(s).map(([l, h]) => [l, Rn[h.format]])), a = new Rc(r, u, o);
				t.resolve(a), this.#r = a.autoIn.completeStruct.propTypes, c = a.autoOut.completeStruct;
			} else c = t.resolve(r).dataType;
			if (i) if (typeof i == "function") {
				const u = Object.fromEntries(Object.entries(c.propTypes).filter(([, l]) => !vn(l))), a = t.resolve(new Uc(i, u, o));
				this.#i = a.dataType;
			} else t.resolve(i);
			return I("", at, "runtime");
		}));
	}
	toString() {
		return "renderPipelineCore";
	}
	get performanceCallbackQuerySet() {
		if (this.options.root.enabledFeatures.has("timestamp-query")) return this.#s ??= this.options.root.createQuerySet("timestamp", 2);
	}
	initAsync() {
		if (this.#n !== void 0) return Promise.resolve();
		if (this.#t === void 0) {
			const t = this.options.root.device, { resolutionResult: n, descriptor: r, connectedAttribs: i, fragmentOut: s } = this.resolveAndCreateShaderModule(), { usedBindGroupLayouts: o, catchall: c, logResources: u } = n;
			this.#t = t.createRenderPipelineAsync(r).then((a) => {
				this.#n = {
					pipeline: a,
					usedBindGroupLayouts: o,
					catchall: c,
					logResources: u,
					usedVertexLayouts: i.usedVertexLayouts,
					fragmentOut: s
				}, this.#e.measureCompile(t);
			}).finally(() => {
				this.#t = void 0;
			});
		}
		return this.#t;
	}
	initSync() {
		if (this.#n !== void 0) return;
		if (this.#t !== void 0) throw new Error("'pipeline.initAsync()' was called and is not yet resolved.");
		const t = this.options.root.device, { resolutionResult: n, descriptor: r, connectedAttribs: i, fragmentOut: s } = this.resolveAndCreateShaderModule(), { usedBindGroupLayouts: o, catchall: c, logResources: u } = n;
		this.#n = {
			pipeline: t.createRenderPipeline(r),
			usedBindGroupLayouts: o,
			catchall: c,
			logResources: u,
			usedVertexLayouts: i.usedVertexLayouts,
			fragmentOut: s
		}, this.#e.measureCompile(t);
	}
	unwrap() {
		return this.initSync(), this.#n;
	}
	resolveAndCreateShaderModule() {
		const { root: t, descriptor: n } = this.options;
		if (!n) throw new Error("Precompiled pipelines are never resolved again.");
		const r = t.device, i = Pp.filter((b) => t.enabledFeatures.has(Cp[b])), s = yo({ names: t.nameRegistrySetting }), o = this.#e.measureResolve(() => mo(this, {
			namespace: s,
			minify: t.minify,
			enableExtensions: i,
			shaderGenerator: t.shaderGeneratorClass ? new t.shaderGeneratorClass() : void 0,
			root: t
		})), { code: c, usedBindGroupLayouts: u, catchall: a } = o;
		a !== void 0 && u[a[0]]?.$name(`${k(this) ?? "<unnamed>"} - Automatic Bind Group & Layout`), jf(u, r.limits);
		const l = r.createShaderModule({
			label: `${k(this) ?? "<unnamed>"} - Shader`,
			code: c
		}), { vertex: h, fragment: f, attribs: p = {}, targets: m } = n, d = Px(h?.shell?.in ?? this.#r ?? {}, p), w = f?.shell?.returnType ?? this.#i, g = w ? b2(w, m) : [], v = {
			layout: r.createPipelineLayout({
				label: `${k(this) ?? "<unnamed>"} - Pipeline Layout`,
				bindGroupLayouts: u.map((b) => t.unwrap(b))
			}),
			vertex: {
				module: l,
				buffers: d.bufferDefinitions
			}
		}, x = k(this);
		return x !== void 0 && (v.label = x), n.fragment && (v.fragment = {
			module: l,
			targets: g
		}), n.primitive && (Sr(n.primitive.stripIndexFormat) ? v.primitive = {
			...n.primitive,
			stripIndexFormat: {
				u32: "uint32",
				u16: "uint16"
			}[n.primitive.stripIndexFormat.type]
		} : v.primitive = n.primitive), n.depthStencil && (v.depthStencil = n.depthStencil), n.multisample && (v.multisample = n.multisample), {
			resolutionResult: o,
			descriptor: v,
			connectedAttribs: d,
			fragmentOut: w
		};
	}
};
function _2(e = {}, t = {}, n, r) {
	const i = {}, s = /* @__PURE__ */ new Set();
	function o(u, a) {
		i[u] = a, s.add(a);
	}
	for (const [u, a] of Object.entries(e)) {
		const l = xr(a);
		l !== void 0 && o(u, l);
	}
	for (const [u, a] of Object.entries(t)) {
		const l = xr(a);
		l !== void 0 && (i[u] === void 0 ? o(u, l) : i[u] !== l && Pe.warn("locations-mismatched", `Mismatched location between vertexFn (${n}) output (${i[u]}) and fragmentFn (${r}) input (${l}) for the key "${u}", using the location set on vertex output.`));
	}
	let c = 0;
	for (const u of Object.keys(e ?? {})) if (!(vn(e[u]) || i[u] !== void 0)) {
		for (; s.has(c);) c++;
		o(u, c);
	}
	return i;
}
var Il = class {
	#e = /* @__PURE__ */ new WeakMap();
	#t;
	constructor(e) {
		this.#t = e;
	}
	getOrMake(e, ...t) {
		if (this.#e.has(e)) return this.#e.get(e);
		const n = this.#t(e, ...t);
		return this.#e.set(e, n), n;
	}
};
function $2(e) {
	const t = {
		argTypes: Object.values(e.in ?? {}),
		returnType: at,
		workgroupSize: e.workgroupSize,
		entryPoint: "compute"
	}, n = Dy(e.in ?? {});
	return Object.assign((i, ...s) => E2(t, e.workgroupSize, pf(i, ...s), n), t);
}
function E2(e, t, n, r) {
	const i = Yi(n, "compute", t);
	return {
		shell: e,
		$uses(s) {
			return i.setExternals("userProvided", s), this;
		},
		[y]: !0,
		[_t]: i,
		$name(s) {
			return ie(this, s), this;
		},
		[Ae](s) {
			return s.withSlots([[po, "compute"]], () => i.resolve(s, [], e.returnType, r));
		},
		toString() {
			return `computeFn:${k(i) ?? "<unnamed>"}`;
		}
	};
}
function I2(e) {
	if (e.includes(0)) throw new Error("Size and workgroupSize cannot contain zeroes.");
	return we(e[0] ?? 1, e[1] ?? 1, e[2] ?? 1);
}
const M2 = [
	we(1, 1, 1),
	we(256, 1, 1),
	we(16, 16, 1),
	we(8, 8, 4)
];
var z2 = class $s {
	resourceType = "guarded-compute-pipeline";
	[T];
	#e;
	#t;
	constructor(t, n, r, i) {
		this.#e = t, this.#t = we(), this[T] = {
			type: "guarded-compute-pipeline",
			device: t.device,
			pipeline: n,
			sizeUniform: r,
			workgroupSize: i,
			label: void 0
		};
	}
	with(t) {
		if (!nr(t)) throw new Error("Guarded pipelines only accept bind groups in .with(). To record into passes or encoders, use a regular compute pipeline.");
		return new $s(this.#e, this[T].pipeline.with(t), this[T].sizeUniform, this[T].workgroupSize);
	}
	withPerformanceCallback(t) {
		return new $s(this.#e, this[T].pipeline.withPerformanceCallback(t), this[T].sizeUniform, this[T].workgroupSize);
	}
	withTimestampWrites(t) {
		return new $s(this.#e, this[T].pipeline.withTimestampWrites(t), this[T].sizeUniform, this[T].workgroupSize);
	}
	dispatchThreads(...t) {
		const n = I2(t), r = xf(ke(n).div(ke(this[T].workgroupSize)));
		ox(n, this.#t) || (this.#t = n, this[T].sizeUniform.write(n)), this[T].pipeline.dispatchWorkgroups(r.x, r.y, r.z);
	}
	initAsync() {
		return this[T].pipeline.initAsync();
	}
	initSync() {
		this[T].pipeline.initSync();
	}
	get pipeline() {
		return this[T].pipeline;
	}
	get sizeUniform() {
		return this[T].sizeUniform;
	}
	[y] = !0;
	get [_t]() {
		return this[T].pipeline;
	}
	$name(t) {
		return ie(this, t), this;
	}
}, k2 = class ba {
	#e;
	#t;
	constructor(t, n) {
		this.#e = t, this.#t = n;
	}
	with(t, n) {
		return new ba(this.#e, [...this.#t, [Bi(t) || Fi(t) ? t.slot : t, n]]);
	}
	createComputePipeline(t) {
		return h2(this.#e(), this.#t, t);
	}
	createRenderPipeline(t) {
		return v2({
			root: this.#e(),
			slotBindings: this.#t,
			descriptor: t
		});
	}
	createGuardedComputePipeline(t) {
		const n = this.#e();
		if (t.length >= 4) throw new Error("Guarded compute callback only supports up to three dimensions.");
		const r = M2[t.length], i = Re([
			R,
			R,
			R
		])(t);
		k(i) === void 0 && i.$name("wrappedCallback");
		const s = n.createUniform(we), o = $2({
			workgroupSize: r,
			in: { id: kt.globalInvocationId }
		})`{
  if (any(in.id >= sizeUniform)) {
    return;
  }
  wrappedCallback(in.id.x, in.id.y, in.id.z);
}`.$uses({
			sizeUniform: s,
			wrappedCallback: i
		});
		return new z2(n, this.createComputePipeline({ compute: o }), s, r);
	}
	pipe(t) {
		const n = t(new Wf([]));
		return new ba(this.#e, [...this.#t, ...n.bindings]);
	}
}, A2 = class extends k2 {
	"~unstable";
	resourceType = "root";
	[T];
	device;
	nameRegistrySetting;
	shaderGeneratorClass;
	#e = new Il((e) => e.unwrap(this));
	#t = new Il((e) => e.unwrap(this));
	#n;
	[y];
	constructor(e, t, n, r, i, s) {
		super(() => this, []), this.device = e, this.nameRegistrySetting = t, this.#n = r, this.shaderGeneratorClass = s, this["~unstable"] = this, this[T] = {
			type: "root",
			device: e,
			nameRegistrySetting: t,
			logOptions: i,
			minify: n,
			nonTransferablePriors: s ? ["shaderGeneratorClass"] : void 0,
			label: void 0
		}, this[y] = { logOptions: i };
	}
	configureContext(e) {
		const t = e.canvas.getContext("webgpu");
		if (!t) throw new Error("Unable to initialize 'webgpu' context on the provided canvas.");
		return t.configure({
			...e,
			device: this.device,
			format: e.format ?? navigator.gpu.getPreferredCanvasFormat()
		}), t;
	}
	get enabledFeatures() {
		return new Set(this.device.features);
	}
	get minify() {
		return this[T].minify;
	}
	createBuffer(e, t) {
		return fs(this, e, t);
	}
	createUniform(e, t) {
		return new gr("uniform", fs(this, e, t).$usage("uniform"));
	}
	createMutable(e, t) {
		return new gr("mutable", fs(this, e, t).$usage("storage"));
	}
	createReadonly(e, t) {
		return new gr("readonly", fs(this, e, t).$usage("storage"));
	}
	createQuerySet(e, t, n) {
		return R1(this, e, t, n);
	}
	createBindGroup(e, t) {
		return new ep(this, e, t);
	}
	destroy() {
		Yb(this.device), this.#n && this.device.destroy();
	}
	createTexture(e) {
		return Qb(e, this);
	}
	createSampler(e) {
		return Eb(e, this);
	}
	createComparisonSampler(e) {
		return Ib(e, this);
	}
	unwrap(e) {
		if (Pc(e)) return e[y].rawEncoder;
		if (_p(e) || $p(e)) return e[y].state.rawAccessed = !0, e[y].rawPass;
		if (fo(e)) return this.#e.getOrMake(e);
		if (nr(e)) return this.#t.getOrMake(e);
		if (Ki(e)) return e.buffer.buffer;
		if (ei(e)) {
			if (!e[y].unwrap) throw new Error("Cannot unwrap laid-out texture view as it has no underlying resource.");
			return e[y].unwrap();
		}
		if (Vp(e)) return e.vertexLayout;
		const t = e[y];
		if (t?.materialize) return t.materialize();
		throw zc(e) || kc(e) ? /* @__PURE__ */ new Error("Cannot unwrap laid-out sampler.") : /* @__PURE__ */ new Error(`Unknown resource type: ${wn(e)}`);
	}
	createCommandEncoder(e) {
		return Oc(this, e);
	}
	createRenderBundleEncoder(e) {
		return s2(this, e);
	}
};
async function P2(e) {
	const { adapter: t, device: n, unstable_names: r = "strict", unstable_minify: i = !1, unstable_logOptions: s, unstable_shaderGeneratorClass: o } = e ?? {}, { optionalFeatures: c, ...u } = n ?? {};
	if (!navigator.gpu) throw new Error("WebGPU is not supported by this browser.");
	const a = await navigator.gpu.requestAdapter(t);
	if (!a) throw new Error("Could not find a compatible GPU");
	const l = [];
	for (const f of u.requiredFeatures ?? []) {
		if (!a.features.has(f)) throw new Error(`Requested feature "${f}" is not supported by the adapter.`);
		l.push(f);
	}
	for (const f of c ?? []) a.features.has(f) ? l.push(f) : Pe.warn("webgpu-feature-missing", `Optional feature "${f}" is not supported by the adapter.`);
	return new A2(await a.requestDevice({
		...u,
		requiredFeatures: l
	}), r, i, !0, s ?? {}, o);
}
let Ml = !1;
function ft() {
	Ml || (Ml = !0, on(fn, "add", mt.plus), on(Xr, "add", mt.plus), on(fn, "sub", mt.minus), on(Xr, "sub", mt.minus), on(fn, "mul", mt.star), on(Xr, "mul", mt.star), on(fn, "div", mt.slash), on(fn, "mod", mt.percent), on(fn, "bitShiftLeft", Symbol()), on(fn, "bitShiftRight", Symbol()));
}
ft();
ft();
ft();
ft();
ft();
ft();
ft();
ft();
ft();
ft();
ft();
const gn = (ft(), J);
ft();
ft();
ft();
ft();
ft();
const C2 = (ft(), ct);
function zl(e, t) {
	return Array.isArray(e) ? R2(e, t) : U2(e);
}
function O2(e, t) {
	return Array.isArray(e) ? zl(e, t).code : zl(e).code;
}
function U2(e) {
	const { template: t, externals: n, unstable_shaderGenerator: r, names: i = "strict", unstable_minify: s, config: o, enableExtensions: c } = e;
	t || Pe.warn("deprecated", "Calling resolve with an empty template is deprecated and will soon return an empty string. Consider using the 'tgpu.resolve(resolvableArray, options)' API instead.");
	const u = {
		[y]: !0,
		[Ae](l) {
			return I(lf(l, n, t ?? ""), at, "runtime");
		},
		toString: () => "<root>"
	}, a = Dp(Object.values(n));
	return mo(u, {
		namespace: typeof i == "string" ? yo({ names: i }) : i,
		minify: s ?? a?.minify ?? !1,
		enableExtensions: c,
		shaderGenerator: r,
		config: o,
		root: a
	});
}
function R2(e, t) {
	const { unstable_shaderGenerator: n, names: r = "strict", unstable_minify: i, config: s, enableExtensions: o } = t ?? {}, c = {
		[y]: !0,
		[Ae](a) {
			for (const l of e) if (fo(l)) for (const h of Object.values(l[y])) a.resolve(h);
			else a.resolve(l);
			return I("", at, "runtime");
		},
		toString: () => "<root>"
	}, u = Dp(e);
	return mo(c, {
		namespace: typeof r == "string" ? yo({ names: r }) : r,
		minify: i ?? u?.minify ?? !1,
		enableExtensions: o,
		shaderGenerator: n,
		config: s,
		root: u
	});
}
function Dp(e) {
	const t = /* @__PURE__ */ new Map();
	for (const n of e) {
		const r = va(n);
		if (r) {
			const i = t.get(r) ?? /* @__PURE__ */ new Set();
			t.set(r, i), i.add(n);
		}
	}
	if (t.size > 1) {
		const n = [...t.values()].map((r, i) => `root ${i + 1}: ${[...r].map((s) => k(s) ?? "<unnamed>").join(", ")}`).join("; ");
		throw new Error(`Found resources originating from different roots in a single resolve (${n}).`);
	}
	return [...t.keys()][0];
}
function va(e) {
	if (X1(e) || Ii(e) || Pi(e) || zc(e) || kc(e)) return e[y].root;
	if (Ki(e)) return va(e.buffer);
	if (ei(e)) return va(e?.[T]?.texture);
}
const Es = no({
	position: gn,
	parameters: gn,
	stroke: gn,
	fill: gn
}), Is = no({
	origin: gn,
	axisU: gn,
	axisV: gn
}), Sa = no({
	matrix: C2,
	display: gn,
	viewport: gn,
	depthRange: gn
}), B2 = O2({
	externals: {
		DiagnosticPrimitive: Es,
		DiagnosticPlane: Is,
		DiagnosticUniforms: Sa
	},
	template: `
@group(0) @binding(0) var<uniform> u: DiagnosticUniforms;
@group(0) @binding(1) var<storage, read> instances: array<DiagnosticPrimitive>;
@group(0) @binding(2) var<storage, read> planes: array<DiagnosticPlane>;
struct Vertex {
  @builtin(position) position: vec4f,
  @location(0) local: vec2f,
  @location(1) @interpolate(flat) halfSize: vec2f,
  @location(2) @interpolate(flat) parameters: vec4f,
  @location(3) @interpolate(flat) stroke: vec4f,
  @location(4) @interpolate(flat) fill: vec4f,
};
@vertex fn vertexMain(@builtin(vertex_index) vertex: u32, @builtin(instance_index) instance: u32) -> Vertex {
  let corners = array<vec2f, 6>(vec2f(-1,-1),vec2f(1,-1),vec2f(-1,1),vec2f(-1,1),vec2f(1,-1),vec2f(1,1));
  let item = instances[instance];
  let kind = item.parameters.x;
  let scale = max(u.display.x, .000001);
  var padding = 3.0 / scale;
  // A tapered line is as wide as its widest end, so its quad has to hold it.
  if (kind == 5.0) { padding = (3.0 + max(item.parameters.z, item.parameters.w)) / scale; }
  var center = item.position.xy;
  var halfSize = item.position.zw;
  var axis = vec2f(1,0);
  if (kind == 4.0 || kind == 7.0) { halfSize = halfSize / scale; }

  if (kind == 3.0 || kind == 5.0) {
    let delta = item.position.zw - item.position.xy;
    let length = length(delta);
    axis = delta / max(length, .000001);
    center = (item.position.xy + item.position.zw) * .5;
    halfSize = vec2f(length * .5, 0);
  }
  if (kind == 1.0 || kind == 2.0) {
    halfSize = max(vec2f(0), halfSize - max(vec2f(.5 / scale), halfSize * .16));
  }
  var out: Vertex;
  // Surface cuts end at their box/frustum intersections. Extending their
  // depth along rounded caps can clip almost vertical projected segments.
  let cut = kind == 5.0 || (kind == 3.0 && item.parameters.z == 1.0);
  let quadPadding = select(vec2f(padding), vec2f(0.0, padding), cut);
  out.local = corners[vertex] * (halfSize + quadPadding);
  let world = center + axis * out.local.x + vec2f(-axis.y, axis.x) * out.local.y;
  let plane = planes[instance];
  let homogeneous = plane.origin + plane.axisU * world.x + plane.axisV * world.y;
  out.position = u.matrix * homogeneous;
  out.position.z = (homogeneous.z - u.depthRange.x * homogeneous.w) / max(u.depthRange.y - u.depthRange.x, .000001);
  out.halfSize = halfSize;
  out.parameters = item.parameters;
  out.stroke = item.stroke;
  if ((kind == 1.0 || kind == 2.0) && min(item.position.z, item.position.w) * 2.0 * scale < 4.0) {
    out.stroke.a = 0.0;
  }
  out.fill = item.fill;
  return out;
}
fn primitiveColor(input: Vertex) -> vec4f {
  let p = input.local;
  let kind = input.parameters.x;
  let q = abs(p) - input.halfSize;
  var outer = length(max(q, vec2f(0))) + min(max(q.x,q.y),0.0);
  var distance = abs(outer);
  if (kind == 1.0 || kind == 2.0) {
    var radial = max(abs(p.x), abs(p.y));
    if (kind == 1.0) { radial = length(p); }
    let radius = max(input.halfSize.x, .000001);
    outer = radial - radius;
    let count = max(input.parameters.z,1.0);
    let step = radius / count;
    let nearest = clamp(round(radial / step),1.0,count) * step;
    distance = abs(radial - nearest);
  }
  if (kind == 3.0 || kind == 5.0) {
    distance = length(vec2f(max(abs(p.x) - input.halfSize.x,0.0),p.y));
  }
  if (kind == 4.0) {
    distance = length(p) - input.halfSize.x;
  }
  // Derivatives stay outside non-uniform control flow. Widths are CSS pixels.
  // Decision: full gradients keep vertical edges visible; selecting only the
  // diagonal derivatives collapses at 90 degrees. See TILE_DIAGNOSTICS.md#frustum-markers.
  let worldPixel = max(max(length(dpdx(p)), length(dpdy(p))), .000001);
  let cssPixel = worldPixel * u.display.y;
  let contrast = u.display.z > .5;
  var width = select(input.parameters.y, 2.5, contrast);
  // Perspective cue: the near end of a frustum edge is drawn wider than the
  // far one, interpolated along the segment instead of per sub-segment.
  if (kind == 5.0 && !contrast) {
    let along = clamp(p.x / max(input.halfSize.x, .000001) * .5 + .5, 0.0, 1.0);
    width = mix(input.parameters.z, input.parameters.w, along);
  }
  let strokeCoverage = clamp((width * cssPixel * .5 - distance) / worldPixel + .5,0.0,1.0);
  var stroke = input.stroke;
  var fillAlpha = 0.0;
  let inside = clamp(.5 - outer / worldPixel,0.0,1.0);
  if (kind == 0.0 && u.viewport.z > .5) { fillAlpha = inside * input.fill.a; }
  // One wedge of a tile's processing pie: the slice between two angles,
  // swept clockwise from twelve o'clock, in the step's own colour.
  if (kind == 7.0) {
    let direction = input.parameters.zw;
    let along = dot(p, direction);
    let across = abs(dot(p, vec2f(-direction.y, direction.x)));
    let radius = input.halfSize.x;
    let edge = max(-radius * .5 - along, (along + 2.0 * across - radius) / sqrt(5.0));
    let alpha = clamp(.5 - edge / worldPixel, 0.0, 1.0) * input.stroke.a;
    return vec4f(input.stroke.rgb * alpha, alpha) * u.display.w;
  }
  if (kind == 6.0) {
    let radius = max(input.halfSize.x, .000001);
    let radial = length(p);
    let angle = fract(atan2(p.x, -p.y) / 6.28318530718 + 1.0);
    let inside = clamp((radius - radial) / worldPixel, 0.0, 1.0);
    let within = select(0.0, 1.0, angle >= input.parameters.z && angle < input.parameters.w);
    let wedgeAlpha = inside * within * input.stroke.a;
    return vec4f(input.stroke.rgb * wedgeAlpha, wedgeAlpha) * u.display.w;
  }
  if (contrast) { stroke = vec4f(vec3f(64.0 / 255.0),input.stroke.a); fillAlpha = 0.0; }
  let strokeAlpha = select(strokeCoverage * stroke.a, 0.0, kind == 0.0 && input.parameters.y <= 0.0);
  let alpha = strokeAlpha + fillAlpha * (1.0 - strokeAlpha);
  let rgb = stroke.rgb * strokeAlpha + input.fill.rgb * fillAlpha * (1.0 - strokeAlpha);
  return vec4f(rgb,alpha) * u.display.w;
}
struct OpaqueFragment {
  @location(0) color: vec4f,
  @builtin(frag_depth) depth: f32,
};
@fragment fn opaqueMain(input: Vertex) -> OpaqueFragment {
  let color = primitiveColor(input);
  if (color.a < .98) { discard; }
  var out: OpaqueFragment;
  out.color = color;
  // Opaque marks win over a translucent fill on the same face.
  out.depth = max(0.0, input.position.z - .0000001);
  return out;
}
struct TransparentFragment {
  @location(0) accumulation: vec4f,
  @location(1) revealage: vec4f,
};
@fragment fn fragmentMain(input: Vertex) -> TransparentFragment {
  let color = primitiveColor(input);
  if (color.a <= .000001 || color.a >= .98) { discard; }
  let depth = clamp(input.position.z, 0.0, 1.0);
  let weight = clamp((color.a * 8.0 + .01) * pow(1.0 - depth * .95, 3.0), .01, 8.0) * u.viewport.w;
  var out: TransparentFragment;
  out.accumulation = color * weight;
  out.revealage = vec4f(color.a);
  return out;
}
`
}), F2 = `
@group(0) @binding(0) var accumulation: texture_2d<f32>;
@group(0) @binding(1) var revealage: texture_2d<f32>;
@group(0) @binding(2) var opaque: texture_2d<f32>;
@vertex fn vertexMain(@builtin(vertex_index) vertex: u32) -> @builtin(position) vec4f {
  let positions = array<vec2f, 3>(vec2f(-1,-1), vec2f(3,-1), vec2f(-1,3));
  return vec4f(positions[vertex], 0.0, 1.0);
}
@fragment fn fragmentMain(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let pixel = vec2i(position.xy);
  let sum = textureLoad(accumulation, pixel, 0);
  let transmission = clamp(textureLoad(revealage, pixel, 0).r, 0.0, 1.0);
  let background = textureLoad(opaque, pixel, 0);
  let alpha = 1.0 - transmission;
  let color = sum.rgb / max(sum.a, .000001) * alpha;
  return vec4f(color + background.rgb * transmission, alpha + background.a * transmission);
}
`, Ta = 12, Nr = "rgba16float", Fo = "r16float", ms = "depth24plus", V2 = (e) => {
	const t = new Float32Array(e * Ta);
	for (let n = 0; n < e; n++) {
		const r = n * Ta;
		t[r + 3] = 1, t[r + 4] = 1, t[r + 9] = 1;
	}
	return t;
}, kl = (e, t) => {
	const n = e.length / 16;
	if (!Number.isInteger(n) || t && t.length !== n * Ta) throw new Error("Diagnostic primitive/plane layout mismatch.");
	return t ?? V2(n);
}, Vo = (e) => {
	e && (e.opaque.destroy(), e.accumulation.destroy(), e.revealage.destroy(), e.depth.destroy());
}, L2 = async (e) => {
	if (!navigator.gpu) throw new Error("WebGPU is unavailable; tile diagnostics are disabled.");
	const t = await P2(), n = t.device, r = navigator.gpu.getPreferredCanvasFormat();
	let i = !1, s = "";
	n.lost.then((a) => {
		i || (s = a.message || "GPU device lost");
	});
	const o = (a) => {
		s = a.error.message;
	};
	n.addEventListener("uncapturederror", o);
	const c = [], u = [];
	try {
		for (const U of e) {
			const L = U.getContext("webgpu");
			if (!L) throw new Error("Cannot create the diagnostic WebGPU canvas.");
			L.configure({
				device: n,
				format: r,
				alphaMode: "premultiplied"
			}), c.push(L);
		}
		const a = n.createShaderModule({ code: B2 }), l = n.createShaderModule({ code: F2 });
		for (const U of [a, l]) {
			const L = (await U.getCompilationInfo()).messages.filter((Z) => Z.type === "error");
			if (L.length) throw new Error(L.map((Z) => Z.message).join(`
`));
		}
		const h = n.createBindGroupLayout({ entries: [
			{
				binding: 0,
				visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
				buffer: { type: "uniform" }
			},
			{
				binding: 1,
				visibility: GPUShaderStage.VERTEX,
				buffer: { type: "read-only-storage" }
			},
			{
				binding: 2,
				visibility: GPUShaderStage.VERTEX,
				buffer: { type: "read-only-storage" }
			}
		] }), f = n.createPipelineLayout({ bindGroupLayouts: [h] }), p = {
			module: a,
			entryPoint: "vertexMain"
		}, m = { topology: "triangle-list" }, [d, w, g] = await Promise.all([
			n.createRenderPipelineAsync({
				layout: f,
				vertex: p,
				primitive: m,
				fragment: {
					module: a,
					entryPoint: "opaqueMain",
					targets: [{ format: Nr }]
				},
				depthStencil: {
					format: ms,
					depthWriteEnabled: !0,
					depthCompare: "less-equal"
				}
			}),
			n.createRenderPipelineAsync({
				layout: f,
				vertex: p,
				primitive: m,
				fragment: {
					module: a,
					entryPoint: "fragmentMain",
					targets: [{
						format: Nr,
						blend: {
							color: {
								srcFactor: "one",
								dstFactor: "one"
							},
							alpha: {
								srcFactor: "one",
								dstFactor: "one"
							}
						}
					}, {
						format: Fo,
						blend: {
							color: {
								srcFactor: "zero",
								dstFactor: "one-minus-src"
							},
							alpha: {
								srcFactor: "zero",
								dstFactor: "one-minus-src-alpha"
							}
						}
					}]
				},
				depthStencil: {
					format: ms,
					depthWriteEnabled: !1,
					depthCompare: "less-equal"
				}
			}),
			n.createRenderPipelineAsync({
				layout: "auto",
				primitive: m,
				vertex: {
					module: l,
					entryPoint: "vertexMain"
				},
				fragment: {
					module: l,
					entryPoint: "fragmentMain",
					targets: [{ format: r }]
				}
			})
		]), v = (U, L) => {
			const Z = (re) => n.createTexture({
				size: [U, L],
				format: re,
				usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
			}), W = Z(Nr), ye = Z(Nr), ee = Z(Fo);
			return {
				width: U,
				height: L,
				opaque: W,
				accumulation: ye,
				revealage: ee,
				depth: Z(ms),
				resolve: n.createBindGroup({
					layout: g.getBindGroupLayout(0),
					entries: [
						{
							binding: 0,
							resource: ye.createView()
						},
						{
							binding: 1,
							resource: ee.createView()
						},
						{
							binding: 2,
							resource: W.createView()
						}
					]
				})
			};
		}, x = c.map(() => t.createBuffer(Sa).$usage("uniform"));
		let b = 1, $ = t.createBuffer(Qn(Es, b)).$usage("storage"), O = t.createBuffer(Qn(Is, b)).$usage("storage"), F = [], S = [], _ = [], C = /* @__PURE__ */ new Float32Array(), M = /* @__PURE__ */ new Float32Array(), P = /* @__PURE__ */ new Float32Array(), N = /* @__PURE__ */ new Float32Array(), D = -1, j = 0;
		const me = Co(Es), oe = Co(Is);
		if (me !== 64 || oe !== 48) throw new Error("Diagnostic instance layout mismatch.");
		const H = new Float32Array(Co(Sa) / 4);
		return {
			setScene(U, L) {
				M = kl(U, L), C = U, D = -1;
			},
			async render(U, L, Z) {
				if (i || s) throw new Error(s || "Diagnostic renderer disposed");
				const W = (C.length + L.length) / 16, ye = kl(L, Z), ee = W > b;
				if (ee) {
					if (b = 2 ** Math.ceil(Math.log2(W)), b * Math.max(me, oe) > n.limits.maxStorageBufferBindingSize) throw new Error("Diagnostic instance buffer exceeds the device limit.");
					$.destroy(), O.destroy(), $ = t.createBuffer(Qn(Es, b)).$usage("storage"), O = t.createBuffer(Qn(Is, b)).$usage("storage");
				}
				const re = D < 0 || ee, ae = t.unwrap($), Ee = t.unwrap(O);
				re && C.byteLength && (n.queue.writeBuffer(ae, 0, C), n.queue.writeBuffer(Ee, 0, M), j += 2);
				const He = re || L.length !== P.length || L.some((B, ce) => B !== P[ce]), X = re || ye.length !== N.length || ye.some((B, ce) => B !== N[ce]);
				if (He && L.byteLength && (n.queue.writeBuffer(ae, C.byteLength, L), j++), X && ye.byteLength && (n.queue.writeBuffer(Ee, M.byteLength, ye), j++), P = L, N = ye, (ee || !F.length) && (F = x.map((B) => n.createBindGroup({
					layout: h,
					entries: [
						{
							binding: 0,
							resource: { buffer: t.unwrap(B) }
						},
						{
							binding: 1,
							resource: { buffer: ae }
						},
						{
							binding: 2,
							resource: { buffer: Ee }
						}
					]
				}))), re || D !== W || !S.length) {
					const B = (ce, et) => {
						const pt = n.createRenderBundleEncoder({
							colorFormats: et ? [Nr, Fo] : [Nr],
							depthStencilFormat: ms,
							depthReadOnly: et
						});
						return pt.setPipeline(et ? w : d), pt.setBindGroup(0, ce), pt.draw(6, W), pt.finish();
					};
					S = F.map((ce) => B(ce, !1)), _ = F.map((ce) => B(ce, !0));
				}
				D = W;
				const { scale: te, matrix: K } = Ia(U.view, U.width, U.height);
				H.set(K), H.set([
					te,
					U.pixelRatio,
					0,
					U.opacity
				], 16), H.set([
					U.width,
					U.height,
					Number(U.popout),
					Math.min(1, 4096 / Math.max(1, W))
				], 20), H.set([
					...U.depthRange ?? [-1, 1],
					0,
					0
				], 24);
				for (let B = 0; B < c.length; B++) {
					if (B === 1 && U.popout) continue;
					const ce = Math.max(1, Math.round(U.width * U.pixelRatio)), et = Math.max(1, Math.round(U.height * U.pixelRatio));
					if (ce > n.limits.maxTextureDimension2D || et > n.limits.maxTextureDimension2D) throw new Error("Diagnostic canvas exceeds the device texture limit.");
					const pt = e[B];
					(pt.width !== ce || pt.height !== et || !pt.width) && (pt.width = ce, pt.height = et), (u[B]?.width !== ce || u[B]?.height !== et) && (Vo(u[B]), u[B] = v(ce, et));
					const jt = u[B];
					H[18] = B, n.queue.writeBuffer(t.unwrap(x[B]), 0, H);
					const rn = n.createCommandEncoder(), sn = rn.beginRenderPass({
						colorAttachments: [{
							view: jt.opaque.createView(),
							clearValue: [
								0,
								0,
								0,
								0
							],
							loadOp: "clear",
							storeOp: "store"
						}],
						depthStencilAttachment: {
							view: jt.depth.createView(),
							depthClearValue: 1,
							depthLoadOp: "clear",
							depthStoreOp: "store"
						}
					});
					sn.executeBundles([S[B]]), sn.end();
					const Mr = rn.beginRenderPass({
						colorAttachments: [{
							view: jt.accumulation.createView(),
							clearValue: [
								0,
								0,
								0,
								0
							],
							loadOp: "clear",
							storeOp: "store"
						}, {
							view: jt.revealage.createView(),
							clearValue: [
								1,
								1,
								1,
								1
							],
							loadOp: "clear",
							storeOp: "store"
						}],
						depthStencilAttachment: {
							view: jt.depth.createView(),
							depthReadOnly: !0
						}
					});
					Mr.executeBundles([_[B]]), Mr.end();
					const $n = rn.beginRenderPass({ colorAttachments: [{
						view: c[B].getCurrentTexture().createView(),
						clearValue: [
							0,
							0,
							0,
							0
						],
						loadOp: "clear",
						storeOp: "store"
					}] });
					$n.setPipeline(g), $n.setBindGroup(0, jt.resolve), $n.draw(3), $n.end(), n.queue.submit([rn.finish()]);
				}
				if (await n.queue.onSubmittedWorkDone(), s) throw new Error(s);
				return {
					instances: W,
					bufferBytes: b * (me + oe),
					uploads: j
				};
			},
			dispose() {
				i = !0, n.removeEventListener("uncapturederror", o);
				for (const U of u) Vo(U);
				for (const U of c) U.unconfigure();
				t.destroy();
			}
		};
	} catch (a) {
		n.removeEventListener("uncapturederror", o);
		for (const l of u) Vo(l);
		for (const l of c) l.unconfigure();
		throw t.destroy(), a;
	}
}, _i = self;
let Yt = null, Ft = null, mr = null, Ws = null, ni = !1, Ms = !1, Lo = !1, $i = null, St = null, qr = null, qs = [], jr = !1, Yn = null, _a = null, $a = null, No = "", Tt = null, zs = [];
const Gp = (e) => {
	Yt?.dispose(), Yt = null, ni || _i.postMessage({
		type: As.ERROR,
		message: e instanceof Error ? e.message : String(e)
	});
}, Ea = () => {
	if (ni || Ms || Lo) return;
	Lo = !0;
	const e = () => {
		Lo = !1, N2();
	};
	typeof requestAnimationFrame == "function" ? requestAnimationFrame(e) : setTimeout(e, 1e3 / 60);
}, N2 = async () => {
	if (ni || Ms || !Yt || !mr || !Ws) return;
	Ms = !0;
	const e = performance.now(), t = $i;
	$i = null;
	try {
		if (t && (t.snapshot && (Ft = t.snapshot, jr = !0, No = ""), (St?.followPaddingPercent !== t.frame.followPaddingPercent || St?.cameraFocus !== t.frame.cameraFocus || St?.orbit?.yaw !== t.frame.orbit?.yaw || St?.orbit?.pitch !== t.frame.orbit?.pitch) && (jr = !0), St = t.frame), !Ft || !St) return;
		jr && (Yn = qr && Ft.viewportBasis ? _m(Ft.viewportBasis, [qr, ...qs], St.cameraFocus, St.followPaddingPercent, St.orbit) : null, jr = !1);
		const n = Yn?.basis ?? Ft.viewportBasis, r = n?.worldToOverview.join(",") ?? "";
		($a !== Ft || No !== r) && ($a = Ft, No = r, Tt = n ? tm(Ft, n, qr ?? void 0) : null, _a = Tt?.annotationSnapshot ?? Ft, Tt ? (zs = Tt.legend, Yt.setScene(Tt.primitives, Tt.planes)) : Yt.setScene(Do(Ft, (_) => {
			zs = _;
		})));
		const i = _a ?? Ft, s = {
			...St,
			view: St.followCamera && Yn ? Yn.view : St.view,
			depthRange: Tt?.depthRange ?? [-1, 1]
		}, o = Math.max(1, Math.round(s.width * s.pixelRatio)), c = Math.max(1, Math.round(s.height * s.pixelRatio));
		(mr.width !== o || mr.height !== c) && (mr.width = o, mr.height = c);
		const u = [];
		nd(Ws, i, s, Tt?.labelFaces, (_) => u.push(_));
		const a = [], l = [];
		if (Tt) for (const [_, C] of s.selection) {
			const M = Tt.edgeRanges.get(_);
			if (M) for (let P = M.start; P < M.start + M.count; P++) {
				const N = Array.from(Tt.primitives.subarray(P * 16, (P + 1) * 16));
				N[5] = 2, N.splice(8, 4, ...Kr(C ? "#fff05a" : "#ff974f")), a.push(...N), l.push(...Tt.planes.subarray(P * 12, (P + 1) * 12));
			}
		}
		const h = Tt ? new Float32Array(a) : rm(i, s.selection), f = Tt ? new Float32Array(l) : new Float32Array(Array.from({ length: h.length / 16 }, () => [
			0,
			0,
			0,
			1,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0
		]).flat()), p = [...zs], m = (_, C, M) => {
			if (!_.length) return;
			const P = Array.from(_.subarray(0, 16));
			P[4] === 3 || P[4] === 5 ? P.splice(0, 4, 1, 9, 11, 2) : P.splice(0, 4, 6, 6, 4, 4);
			for (let N = 16; N < _.length; N += 16) {
				if (_[N + 4] !== 7) continue;
				const D = Array.from(_.subarray(N, N + 16));
				D.splice(0, 4, 6, 6, 4, 4), P.push(...D);
				break;
			}
			P.every(Number.isFinite) && p.push({
				id: C,
				label: M,
				primitives: P
			});
		};
		m(h, "selection", "Selection");
		const d = [
			"#ffffff",
			"#ffbf69",
			"#7bffb2",
			"#c7a0ff"
		], w = St.showFrustum === !1 ? [] : Yn ? Yn.views.map((_, C) => {
			const M = (C === 0 ? qr : qs[C - 1])?.role === Hl.GEOMETRY, P = pu(_, M ? "rgba(246, 250, 164, 0.6)" : d[C % d.length], M);
			return m(P.primitives, `camera-${C}`, M ? "Sun cuts / light" : C === 0 ? "Camera cuts" : `Camera ${C + 1} cuts`), P;
		}) : [pu(Ft)];
		!Yn && w.length && m(w[0].primitives, "camera-0", "Camera cuts");
		const g = new Float32Array(h.length + w.reduce((_, C) => _ + C.primitives.length, 0)), v = new Float32Array(g.length / 16 * 12);
		g.set(h), v.set(f);
		let x = h.length;
		for (const _ of w) g.set(_.primitives, x), v.set(_.planes, x / 16 * 12), x += _.primitives.length;
		const b = Yn?.views.flatMap((_) => [..._.edgeDepths, ..._.nearDepth === void 0 ? [] : [_.nearDepth]]) ?? [];
		let [$, O] = s.depthRange;
		for (const _ of b) Number.isFinite(_) && ($ = Math.min($, _), O = Math.max(O, _));
		const F = Math.max(1e-6, (O - $) * .001);
		s.depthRange = [$ - F, O + F];
		const S = await Yt.render(s, g, v);
		ni || _i.postMessage({
			type: As.FRAME,
			completed: !!t,
			legend: p,
			labelHits: u,
			...S,
			workerMs: performance.now() - e,
			view: [
				s.view.x,
				s.view.y,
				s.view.w,
				s.view.h
			]
		});
	} catch (n) {
		Gp(n);
	} finally {
		Ms = !1, Yt && ($i || jr) && St && Ea();
	}
};
_i.onmessage = async ({ data: e }) => {
	try {
		if (e.type === wo.DISPOSE) ni = !0, $i = null, qr = null, qs = [], Yt?.dispose(), Yt = null, Ft = null, zs = [], Tt = null, _a = null, $a = null, _i.postMessage({ type: As.DISPOSED });
		else if (e.type === wo.CAMERA) qr = e.camera, qs = e.cameras ?? [], jr = !0, St && Ea();
		else if (e.type === wo.INIT) {
			if (mr = e.text, Ws = mr.getContext("2d"), !Ws) throw new Error("Diagnostic text canvas is unavailable.");
			if (Yt = await L2([e.foreground, e.contrast]), ni) {
				Yt.dispose(), Yt = null;
				return;
			}
			_i.postMessage({ type: As.READY });
		} else $i = e, Ea();
	} catch (t) {
		Gp(t);
	}
};
