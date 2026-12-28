var Zr = Object.create, wi = Object.defineProperty, ts = Object.getOwnPropertyDescriptor, es = Object.getOwnPropertyNames, as = Object.getPrototypeOf, bi = Object.prototype.hasOwnProperty, Ma = (t, e) => () => (e || (t((e = { exports: {} }).exports, e, e.exports), t = null), e.exports), is = (t, e, a, i) => {
	if (e && typeof e == "object" || typeof e == "function") for (let r of es(e)) !bi.call(t, r) && r !== a && (i = ts(e, r), wi(t, r, {
		get: i && i.get && !i.configurable ? i.get : () => e[r],
		enumerable: !i || i.enumerable
	}));
	return t;
}, rs = (t, e, a) => (a = t != null ? Zr(as(t)) : {}, is(e || !t || !t.__esModule || !bi.call(t, "default") ? wi(a, "default", {
	value: t,
	enumerable: !0
}) : a, t)), we = ((t) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(t, { get: (e, a) => (typeof require < "u" ? require : e)[a] }) : t)(function(t) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + t + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
const ss = (t, { allowAlpha: e = !1 } = {}) => {
	let a = t.startsWith("#") ? t.slice(1) : t;
	if ((a.length === 3 || e && a.length === 4) && (a = a.split("").map((i) => i + i).join("")), !(e ? a.length === 6 || a.length === 8 : a.length === 6) || !/^[0-9a-fA-F]+$/.test(a)) throw new Error(`Invalid hex color "${t}"`);
	return a;
}, Ye = {
	TRANSPARENT: 0,
	MIN_8BIT: 1 / 255,
	OPAQUE: 1
}, it = (t) => {
	const e = ss(t, { allowAlpha: !0 }), a = parseInt(e.slice(0, 2), 16), i = parseInt(e.slice(2, 4), 16), r = parseInt(e.slice(4, 6), 16), s = e.length === 8 ? parseInt(e.slice(6, 8), 16) : 255;
	return [
		a / 255,
		i / 255,
		r / 255,
		s / 255
	];
}, rt = {
	LIGHTGRAY: "#d3d3d3",
	GRAY: "#808080",
	DARKGRAY: "#a9a9a9",
	AXIS_EAST: "#dc2626",
	AXIS_NORTH: "#16a34a",
	AXIS_UP: "#2563eb",
	NEUTRAL_WHITE: "#ffffff",
	NEUTRAL_BLACK: "#000000",
	NEUTRAL_SURFACE_SUBTLE: "#f5f5f5",
	NEUTRAL_BORDER_SUBTLE: "#e3e3e3",
	NEUTRAL_TEXT_PRIMARY: "#212529",
	NEUTRAL_TEXT_MUTED: "#6b7280",
	NEUTRAL_TEXT_STRONG: "#111827",
	NEUTRAL_BORDER_DEFAULT: "#d1d5db",
	NEUTRAL_BORDER_INPUT: "#ced4da",
	STATE_FOCUS_BACKGROUND_WARM: "#fef3c7",
	STATE_FOCUS_OUTLINE: "#1677ff",
	ACCENT_MEASUREMENTS: "#3b82f6",
	ACCENT_NEUTRALS: "#888987",
	ACCENT_NEUTRALS_HOVER: "#a0a0a0",
	LEAFLET_BLUE: "#3388ff",
	WUPP_BLUE: "#0078a8",
	WUPP_BLUE_DARK: "#123c6a"
};
it(rt.LIGHTGRAY), it(rt.GRAY), it(rt.DARKGRAY), it(rt.AXIS_EAST), it(rt.AXIS_NORTH), it(rt.AXIS_UP), it(rt.NEUTRAL_WHITE), it(rt.NEUTRAL_BLACK), it(rt.NEUTRAL_SURFACE_SUBTLE), it(rt.NEUTRAL_BORDER_SUBTLE), it(rt.NEUTRAL_TEXT_PRIMARY), it(rt.NEUTRAL_TEXT_MUTED), it(rt.NEUTRAL_TEXT_STRONG), it(rt.NEUTRAL_BORDER_DEFAULT), it(rt.NEUTRAL_BORDER_INPUT), it(rt.STATE_FOCUS_BACKGROUND_WARM), it(rt.STATE_FOCUS_OUTLINE), it(rt.ACCENT_MEASUREMENTS), it(rt.ACCENT_NEUTRALS), it(rt.ACCENT_NEUTRALS_HOVER), it(rt.LEAFLET_BLUE), it(rt.WUPP_BLUE), it(rt.WUPP_BLUE_DARK), Ye.MIN_8BIT, Ye.MIN_8BIT, Ye.MIN_8BIT;
var ns = Ma(((t) => {
	var e = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, a = Object.assign, i = {};
	function r(h, c, d) {
		this.props = h, this.context = c, this.refs = i, this.updater = d || e;
	}
	r.prototype.isReactComponent = {}, r.prototype.setState = function(h, c) {
		if (typeof h != "object" && typeof h != "function" && h != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, h, c, "setState");
	}, r.prototype.forceUpdate = function(h) {
		this.updater.enqueueForceUpdate(this, h, "forceUpdate");
	};
	function s() {}
	s.prototype = r.prototype;
	function o(h, c, d) {
		this.props = h, this.context = c, this.refs = i, this.updater = d || e;
	}
	var n = o.prototype = new s();
	n.constructor = o, a(n, r.prototype), n.isPureReactComponent = !0;
}));
Ma(((t, e) => {
	e.exports = ns();
}))();
const Qe = {
	LOCAL_DEV: "localDev",
	DEV: "dev",
	PR: "pr",
	LIVE: "live"
};
Qe.LOCAL_DEV, Qe.DEV, Qe.PR;
const ha = (t) => t !== null && typeof t == "object" && [t.identity, t.node].every((e) => typeof e == "string" && e.length > 0) && (t.parent === null || typeof t.parent == "string" && t.parent.length > 0 && t.parent !== t.node) && Number.isSafeInteger(t.level) && t.level >= 0 && (t.protected === void 0 || typeof t.protected == "boolean"), he = (t, e) => t.namespace === e.namespace && t.version === e.version && t.tree !== void 0 && e.tree !== void 0 && t.tree.identity === e.tree.identity, Ea = (t, e) => {
	if (!e.tree || !ha(e.tree)) return null;
	const a = /* @__PURE__ */ new Map();
	for (const o of t.filter((n) => he(n, e))) {
		if (!o.tree || !ha(o.tree) || a.has(o.tree.node)) return null;
		a.set(o.tree.node, o);
	}
	const i = [], r = /* @__PURE__ */ new Set([e.tree.node]);
	let s = e;
	for (; s.tree?.parent !== null;) {
		const o = s.tree?.parent;
		if (!o || r.has(o)) return null;
		const n = a.get(o);
		if (!n?.tree || n.tree.level >= s.tree.level) return null;
		r.add(o), i.push(n), s = n;
	}
	return i;
}, hs = (t, e) => {
	const a = t.find((i) => i.namespace === e.namespace && i.key === e.key);
	return a?.tree && (!e.tree || !he(a, e) || a.tree.node !== e.tree.node || a.tree.parent !== e.tree.parent || a.tree.level !== e.tree.level) ? !1 : e.tree ? t.some((i) => he(i, e) && i.tree?.node === e.tree.node && i.key !== e.key) ? !1 : Ea(t, e) !== null : !0;
}, fa = (t, e, a) => !e.tree || !e.tree.protected && !t.some((i) => he(i, e) && i.tree?.parent === e.tree.node) && !(a && he(a, e) && a.tree?.parent === e.tree.node), Qa = (t) => t.recomputeMs === void 0 || t.restoreMs === void 0 ? 0 : Math.max(0, t.recomputeMs - t.restoreMs) / t.bytes, pi = (t, e, a) => t.filter((i) => fa(t, i, a)).sort((i, r) => !i.tree && !r.tree ? e(i, r) : !i.tree || !r.tree ? +(r.tree !== void 0) - +(i.tree !== void 0) : r.tree.level - i.tree.level || (i.hits ?? 0) - (r.hits ?? 0) || i.lastAccess - r.lastAccess || Qa(i) - Qa(r) || i.key.localeCompare(r.key))[0] ?? null, Ja = (t, e, a) => (!a || e.tree?.identity === a.identity && e.tree.node === a.node) && (!e.tree || Ea(t, e) !== null), fs = (t, e, a, i, r, s) => {
	if (!i || r.length === 0 || r.some((h) => !h)) return null;
	const o = t.filter((h) => h.namespace === e && h.version === a && h.tree?.identity === i), n = /* @__PURE__ */ new Set();
	for (const h of r) {
		const c = o.find((f) => f.tree?.node === h);
		if (!c) return null;
		const d = Ea(o, c);
		if (!d) return null;
		n.add(h);
		for (const f of d) n.add(f.tree.node);
	}
	return o.map((h) => ({
		...h,
		tree: {
			...h.tree,
			protected: n.has(h.tree.node) || !s && h.tree.protected === !0
		}
	}));
}, St = {
	databaseName: "carma-derived-buffer-cache",
	maxEntries: 4096,
	lowWaterRatio: .8,
	minimumSavingRatio: .05
}, Pi = (t) => {
	const e = t.maxEntries ?? St.maxEntries, a = t.lowWaterRatio ?? St.lowWaterRatio, i = t.minimumSavingRatio ?? St.minimumSavingRatio;
	return !Number.isSafeInteger(t.capacityBytes) || t.capacityBytes <= 0 || !Number.isSafeInteger(e) || e <= 0 || !(a > 0 && a <= 1) || !(i >= 0 && i <= 1) ? null : {
		capacityBytes: t.capacityBytes,
		maxEntries: Math.min(e, St.maxEntries),
		lowWaterRatio: a,
		minimumSavingRatio: i
	};
}, Ft = (t) => t.recomputeMs === void 0 || t.restoreMs === void 0 ? null : Math.max(0, t.recomputeMs - t.restoreMs), Ai = (t, e = St.minimumSavingRatio) => {
	const a = Ft(t);
	return a === null || a > 0 && t.restoreMs <= t.recomputeMs * (1 - e);
}, Te = (t) => [
	t.namespace,
	t.key,
	t.version
].every((e) => typeof e == "string" && e.length > 0) && Number.isSafeInteger(t.bytes) && t.bytes > 0 && [t.recomputeMs, t.restoreMs].every((e) => e === void 0 || Number.isFinite(e) && e >= 0) && (t.tree === void 0 || ha(t.tree)), la = (t, e, a) => ({
	...t,
	priority: e + (Ft(t) ?? 0) / t.bytes,
	lastAccess: a
}), xi = (t, e) => +(Ft(e) === null) - +(Ft(t) === null) || t.priority - e.priority || t.lastAccess - e.lastAccess, ls = (t, e) => {
	let a = t.reduce((h, c) => h + c.bytes, 0), i = t.length, r = e;
	const s = [], o = Math.floor(a * St.lowWaterRatio), n = Math.floor(i * St.lowWaterRatio);
	if (Number.isFinite(r) && r >= 0) {
		const h = [...t];
		for (; h.length && !(a <= o && i <= n);) {
			const c = pi(h, xi);
			if (!c) break;
			h.splice(h.indexOf(c), 1), s.push(c), a -= c.bytes, i -= 1, r = Math.max(r, c.priority);
		}
	}
	return {
		evicted: s,
		age: r,
		bytes: a,
		count: i
	};
}, Za = (t, e, a) => {
	const i = t.reduce((w, b) => w + b.bytes, 0), r = {
		record: null,
		evicted: [],
		age: a.age,
		bytes: i,
		count: t.length
	}, s = Pi(a);
	if (!s || !Te(e) || !hs(t, e) || e.bytes > s.capacityBytes || !Number.isFinite(a.age) || a.age < 0 || !Number.isFinite(a.nowMs)) return r;
	const o = Ft(e);
	if (!Ai(e, s.minimumSavingRatio)) return r;
	const n = a.age + (o ?? 0) / e.bytes;
	if (!Number.isFinite(n)) return r;
	const h = t.filter((w) => w.namespace !== e.namespace || w.key !== e.key);
	let c = h.reduce((w, b) => w + b.bytes, e.bytes), d = h.length + 1, f = a.age;
	const _ = [];
	if (c > s.capacityBytes || d > s.maxEntries) {
		if (o === null) return r;
		const w = Math.max(e.bytes, Math.floor(s.capacityBytes * s.lowWaterRatio)), b = d > s.maxEntries ? Math.max(1, Math.floor(s.maxEntries * s.lowWaterRatio)) : s.maxEntries, S = [...h];
		for (; S.length && !(c <= w && d <= b);) {
			const P = pi(S, xi, e);
			if (!P) break;
			if (!P.tree && Ft(P) !== null && P.priority >= n) return r;
			S.splice(S.indexOf(P), 1), _.push(P), c -= P.bytes, d -= 1, f = Math.max(f, P.priority);
		}
		if (c > w || d > b) return r;
	}
	const m = f + (o ?? 0) / e.bytes;
	if (!Number.isFinite(m)) return r;
	const g = t.find((w) => w.namespace === e.namespace && w.key === e.key);
	return {
		record: {
			...e,
			...e.tree ? { tree: {
				...e.tree,
				protected: e.tree.protected || t.some((w) => w.namespace === e.namespace && w.key === e.key && w.tree?.protected)
			} } : {},
			writtenMs: a.nowMs,
			lastAccess: e.tree && g?.tree ? g.lastAccess : a.nowMs,
			...e.tree && g?.tree ? { hits: g.hits } : {},
			priority: m
		},
		evicted: _,
		age: f,
		bytes: c,
		count: d
	};
}, cs = (t) => {
	const { transaction: e, read: a, allMetadata: i, physicalNamespace: r, publicMetadata: s } = t;
	return {
		get(o, n, h, c) {
			const d = r(o);
			return d === null ? Promise.resolve(null) : e(null, (f, _, m) => a(f, f.objectStore("metadata").get([d, n]), (g) => {
				if (!g || g.version !== h || !Te(g)) return;
				const w = () => a(f, f.objectStore("payload").get([d, n]), (b) => {
					if (b === void 0) return;
					const S = c?.touch === !1 ? g : {
						...la(g, _, Date.now()),
						hits: (g.hits ?? 0) + 1
					};
					c?.touch !== !1 && f.objectStore("metadata").put(S), m({
						value: b,
						metadata: s(S)
					});
				});
				g.tree || c?.tree ? i(f, (b) => {
					Ja(b, g, c?.tree) && w();
				}, d) : w();
			}), c?.touch === !1);
		},
		markTreeUsed(o, n, h, c) {
			const d = r(o);
			if (d === null || !h) return Promise.resolve(0);
			const f = new Set(c);
			return e(0, (_, m, g) => i(_, (w) => {
				const b = Date.now();
				let S = 0;
				for (const P of w) P.namespace !== d || P.version !== n || !P.tree || !f.has(P.tree.node) || !Te(P) || !Ja(w, P, {
					identity: h,
					node: P.tree.node
				}) || (_.objectStore("metadata").put({
					...la(P, m, b),
					hits: (P.hits ?? 0) + 1
				}), S += 1);
				g(S);
			}, d));
		}
	};
}, be = (t) => {
	if (!t.startsWith("[")) return null;
	try {
		const e = JSON.parse(t);
		return Array.isArray(e) && e.length === 2 && e.every((a) => typeof a == "string" && a.length > 0) && JSON.stringify(e) === t ? e : null;
	} catch {
		return null;
	}
}, us = (t, e, a) => {
	let i = !1, r;
	try {
		a && typeof navigator < "u" && (r = navigator.locks);
	} catch {}
	typeof r?.request != "function" && (r = void 0);
	const s = (c) => `carma-derived-cache-epoch:${JSON.stringify([t, c])}`;
	let o = null, n = null, h = null;
	return {
		locks: r,
		leaseName: s,
		acquire() {
			return i || !a ? Promise.resolve(!1) : r ? (o ??= new Promise((c) => {
				const d = new AbortController();
				n = d;
				try {
					r.request(s(e), {
						mode: "shared",
						signal: d.signal
					}, async () => {
						if (n = null, i) {
							c(!1);
							return;
						}
						const f = new Promise((_) => {
							h = _;
						});
						c(!0), await f, h = null;
					}).catch(() => c(!1));
				} catch {
					c(!1);
				}
			}), o) : Promise.resolve(!0);
		},
		close() {
			i = !0, n?.abort(), n = null, h?.(), h = null;
		}
	};
}, Ce = {
	minimumHeadroomBytes: 256 * 1024 ** 2,
	headroomRatio: .1,
	refreshIntervalMs: 6e4,
	estimateDeadlineMs: 2e3
}, ca = {
	CONFIGURED_FALLBACK: "configured-fallback",
	ORIGIN_QUOTA: "origin-quota"
}, _s = { ORIGIN_QUOTA: "origin-quota" }, Je = (t) => t !== void 0 && Number.isFinite(t) && t >= 0 && t <= Number.MAX_SAFE_INTEGER, ds = (t, e) => {
	const a = {
		capacityBytes: t,
		capacitySource: ca.CONFIGURED_FALLBACK,
		quotaBytes: null,
		usageBytes: null,
		otherUsageBytes: null,
		headroomBytes: null
	};
	if (!e || !Je(e.quota) || e.quota <= 0 || !Je(e.usage)) return a;
	const i = Je(e.managedBytes) ? Math.min(e.managedBytes, e.usage) : 0, r = e.usage - i, s = Math.max(Ce.minimumHeadroomBytes, Math.ceil(e.quota * Ce.headroomRatio));
	return {
		capacityBytes: Math.max(0, Math.floor(e.quota - r - s)),
		capacitySource: ca.ORIGIN_QUOTA,
		quotaBytes: e.quota,
		usageBytes: e.usage,
		otherUsageBytes: r,
		headroomBytes: s
	};
}, vs = (t = {}) => {
	const e = t.now ?? Date.now, a = t.estimate ?? (() => {
		const d = typeof navigator > "u" ? void 0 : navigator.storage;
		return typeof d?.estimate == "function" ? d.estimate() : Promise.resolve({});
	});
	let i, r = -1, s = !1, o = 0, n = !1, h;
	const c = (d) => {
		s = !0;
		const f = o, _ = e();
		let m = !1;
		const g = (b = {}) => {
			m || (m = !0, clearTimeout(w), h = void 0, s = !1, !(n || o !== f) && (i = {
				sampledAt: _,
				quota: b?.quota,
				usage: b?.usage,
				managedBytes: d
			}));
		}, w = setTimeout(g, Ce.estimateDeadlineMs);
		h = () => {
			m = !0, s = !1, clearTimeout(w);
		}, Promise.resolve().then(a).then(g, () => g());
	};
	return {
		read(d, f, _ = -1) {
			_ > r && (r = _, i = void 0, o++, h?.()), f && Number.isFinite(f.sampledAt) && f.sampledAt > r && f.sampledAt <= e() && (!i || f.sampledAt > i.sampledAt) && (i = f);
			const m = i && i.sampledAt >= r && e() - i.sampledAt < Ce.refreshIntervalMs;
			return !n && !s && !m && c(d), m || s ? i : void 0;
		},
		invalidate() {
			return r = e(), i = void 0, o++, h?.(), r;
		},
		get invalidatedAt() {
			return r;
		},
		close() {
			n = !0, o++, h?.();
		}
	};
}, st = {
	metadata: "metadata",
	payload: "payload",
	state: "state"
}, Rt = "budget", gs = "readwrite", pe = (t) => typeof t == "object" && t !== null && "name" in t && t.name === "QuotaExceededError", ys = (t) => {
	const e = Pi(t), a = t.adaptiveCapacity ? vs() : null, i = t.producerEpoch ?? null, r = t.enabled !== !1 && (t.producerEpoch === void 0 || typeof t.producerEpoch == "string" && t.producerEpoch.length > 0), s = t.databaseName ?? St.databaseName, o = (N) => typeof N != "string" || N.length === 0 ? null : i !== null ? JSON.stringify([i, N]) : be(N) ? null : N, n = (N) => {
		const T = be(N);
		return T ? T[0] === i ? T[1] : null : i === null ? N : null;
	}, h = (N) => n(N.namespace) !== null, c = (N) => ({
		...N,
		namespace: n(N.namespace)
	});
	let d = null, f = null, _ = !1;
	const m = us(s, i, r), { locks: g, leaseName: w } = m, b = /* @__PURE__ */ new WeakSet(), S = async () => _ || !r || !e || typeof indexedDB > "u" || !await m.acquire() || _ ? null : d || (f ??= new Promise((N) => {
		let T = !1;
		const L = (O) => {
			if (T) {
				O?.close();
				return;
			}
			T = !0, N(O);
		};
		try {
			const O = indexedDB.open(s, 1);
			O.onupgradeneeded = () => {
				const F = O.result;
				F.objectStoreNames.contains(st.metadata) || F.createObjectStore(st.metadata, { keyPath: ["namespace", "key"] });
				for (const W of [st.payload, st.state]) F.objectStoreNames.contains(W) || F.createObjectStore(W);
			}, O.onerror = O.onblocked = () => L(null), O.onsuccess = () => {
				if (_ || T) {
					O.result.close(), L(null);
					return;
				}
				const F = O.result;
				d = F, F.onversionchange = () => {
					F.close(), d === F && (d = null);
				}, L(d);
			};
		} catch {
			L(null);
		}
	}).finally(() => {
		f = null;
	}), f), P = async (N, T, L, O = !0, F = !1) => {
		const W = await S();
		return !W || !e || _ ? N : new Promise((K) => {
			let Q = N;
			try {
				const H = W.transaction(Object.values(st), F ? "readonly" : gs);
				H.oncomplete = () => K(Q), H.onerror = (at) => {
					pe(at.target?.error) && b.add(H);
				}, H.onabort = () => {
					(pe(H.error) || b.has(H)) && (a?.invalidate(), L?.()), K(N);
				}, I(H, H.objectStore(st.state).get(Rt), (at) => {
					let et = at ?? {
						...e,
						age: 0,
						bytes: 0,
						count: 0
					};
					if (!((et.configuredCapacityBytes ?? et.capacityBytes) !== e.capacityBytes || et.capacityMode !== void 0 && !a || et.maxEntries !== e.maxEntries || et.lowWaterRatio !== e.lowWaterRatio || et.minimumSavingRatio !== e.minimumSavingRatio)) {
						if (a) {
							const lt = a.read(et.bytes, et.quotaSample, et.quotaInvalidatedAt);
							et = {
								...et,
								...ds(e.capacityBytes, lt),
								configuredCapacityBytes: e.capacityBytes,
								capacityMode: _s.ORIGIN_QUOTA,
								quotaSample: lt,
								quotaInvalidatedAt: a.invalidatedAt
							};
						}
						O && (!at || et.capacityBytes !== at.capacityBytes || et.capacityMode !== at.capacityMode || et.capacitySource !== at.capacitySource || et.quotaSample?.sampledAt !== at.quotaSample?.sampledAt || et.quotaInvalidatedAt !== at.quotaInvalidatedAt) && H.objectStore(st.state).put(et, Rt), T(H, et, (lt) => {
							Q = lt;
						});
					}
				});
			} catch (H) {
				pe(H) && (a?.invalidate(), L?.()), K(N);
			}
		});
	}, I = (N, T, L) => {
		T.onsuccess = () => {
			try {
				L(T.result);
			} catch (O) {
				pe(O) && b.add(N), N.abort();
			}
		};
	}, q = (N, T, L) => I(N, N.objectStore(st.metadata).getAll(L !== void 0 && typeof IDBKeyRange < "u" ? IDBKeyRange.bound([L], [L, []]) : void 0, St.maxEntries + 1), (O) => {
		if (O.length > St.maxEntries) {
			N.abort();
			return;
		}
		T(O);
	}), U = (N, T) => {
		const L = [T.namespace, T.key];
		N.objectStore(st.metadata).delete(L), N.objectStore(st.payload).delete(L);
	}, A = (N) => P(0, (T, L, O) => q(T, (F) => {
		let W = 0, K = 0, Q = 0;
		for (const H of F) N(H) ? (U(T, H), W += 1) : (K += H.bytes, Q += 1);
		T.objectStore(st.state).put({
			...L,
			bytes: K,
			count: Q
		}, Rt), O(W);
	})), B = () => P(0, (N, T, L) => q(N, (O) => {
		const F = ls(O.filter(h), T.age);
		for (const Q of F.evicted) U(N, Q);
		const W = new Set(F.evicted), K = O.filter((Q) => !W.has(Q));
		N.objectStore(st.state).put({
			...T,
			age: F.age,
			bytes: K.reduce((Q, H) => Q + H.bytes, 0),
			count: K.length
		}, Rt), L(F.evicted.length);
	})), k = async () => {
		if (!r || _ || !g) return 0;
		const N = await P(null, (L, O, F) => q(L, (W) => F([...new Set(W.map((K) => be(K.namespace)?.[0] ?? null))].filter((K) => K !== i))));
		let T = 0;
		for (const L of N ?? []) {
			if (_) break;
			try {
				await g.request(w(L), {
					mode: "exclusive",
					ifAvailable: !0
				}, async (O) => {
					!O || _ || (T += await A((F) => (be(F.namespace)?.[0] ?? null) === L));
				});
			} catch {}
		}
		return T;
	}, j = {
		...cs({
			transaction: (N, T, L) => P(N, (O, F, W) => T(O, F.age, W), void 0, !1, L),
			read: I,
			allMetadata: q,
			physicalNamespace: o,
			publicMetadata: c
		}),
		async put(N, T) {
			const L = o(N.namespace);
			if (L === null) return !1;
			const O = {
				...N,
				namespace: L
			};
			let F = !1;
			const W = () => P(!1, (Q, H, at) => {
				a && H.capacitySource === ca.CONFIGURED_FALLBACK && H.bytes > H.capacityBytes || q(Q, (et) => {
					const lt = Za(et, O, {
						...H,
						nowMs: Date.now()
					});
					if (lt.record) {
						for (const ht of lt.evicted) U(Q, ht);
						Q.objectStore(st.payload).put(T, [L, N.key]), Q.objectStore(st.metadata).put(lt.record), Q.objectStore(st.state).put({
							...H,
							age: lt.age,
							bytes: lt.bytes,
							count: lt.count
						}, Rt), at(!0);
					}
				});
			}, () => {
				F = !0;
			}), K = await W();
			return K || !F || Ft(N) === null || await B() === 0 ? K : W();
		},
		updateCosts(N, T, L, O) {
			const F = o(N);
			return F === null ? Promise.resolve(!1) : P(!1, (W, K, Q) => I(W, W.objectStore(st.metadata).get([F, T]), (H) => {
				if (!H || H.version !== L) return;
				const at = {
					...H,
					recomputeMs: O.recomputeMs ?? H.recomputeMs,
					restoreMs: O.restoreMs ?? H.restoreMs
				};
				Te(at) && (Ai(at, K.minimumSavingRatio) ? (W.objectStore(st.metadata).put({
					...la(at, K.age, Date.now()),
					lastAccess: H.lastAccess
				}), Q(!0)) : q(W, (et) => {
					fa(et, H) && (U(W, H), W.objectStore(st.state).put({
						...K,
						bytes: K.bytes - H.bytes,
						count: K.count - 1
					}, Rt), Q(!0));
				}));
			}));
		},
		async remove(N, T, L) {
			const O = o(N);
			return O === null ? !1 : P(!1, (F, W, K) => q(F, (Q) => {
				const H = Q.find((at) => at.namespace === O && at.key === T && (L === void 0 || at.version === L));
				!H || !fa(Q, H) || (U(F, H), F.objectStore(st.state).put({
					...W,
					bytes: W.bytes - H.bytes,
					count: W.count - 1
				}, Rt), K(!0));
			}));
		},
		protectTree(N, T, L, O, F) {
			const W = o(N);
			return W === null ? Promise.resolve(!1) : P(!1, (K, Q, H) => q(K, (at) => {
				const et = fs(at, W, T, L, O, F?.replace === !0);
				if (!et) return;
				const lt = /* @__PURE__ */ new Set();
				if (F?.manifest) {
					const ht = new Map(et.map((yt) => [yt.key, yt])), me = at.map((yt) => yt.namespace === W && yt.version === T ? ht.get(yt.key) ?? yt : yt), Ut = F.manifest, xt = Za(me, {
						namespace: W,
						version: T,
						key: Ut.key,
						bytes: Ut.bytes,
						tree: {
							identity: L,
							node: JSON.stringify(["manifest", Ut.key]),
							parent: null,
							level: 0,
							protected: !0
						}
					}, {
						...Q,
						nowMs: Date.now()
					});
					if (!xt.record) return;
					for (const yt of xt.evicted) U(K, yt), lt.add(yt);
					K.objectStore(st.metadata).put(xt.record), K.objectStore(st.payload).put(Ut.value, [W, Ut.key]), K.objectStore(st.state).put({
						...Q,
						age: xt.age,
						bytes: xt.bytes,
						count: xt.count
					}, Rt);
				}
				for (const ht of et) !lt.has(ht) && ht.key !== F?.manifest?.key && K.objectStore(st.metadata).put(ht);
				H(!0);
			}));
		},
		invalidateNamespace(N) {
			const T = o(N);
			return T === null ? Promise.resolve(0) : A((L) => L.namespace === T);
		},
		invalidateTree(N, T, L) {
			const O = o(N);
			return O === null || !L ? Promise.resolve(0) : A((F) => F.namespace === O && F.version === T && F.tree?.identity === L);
		},
		trim: B,
		cleanupObsoleteEpochs: k,
		stats() {
			return P(null, (N, T, L) => L(T), void 0, !1);
		},
		inspect(N) {
			return P(null, (T, L, O) => q(T, (F) => O(F.filter(h).map(c).filter((W) => N === void 0 || W.namespace === N))), void 0, !1);
		},
		close() {
			_ = !0, a?.close(), d?.close(), d = null, m.close();
		}
	};
	return {
		...j,
		register(N, T) {
			const L = [N, T].every((O) => typeof O == "string" && O.length > 0);
			return Object.freeze({
				namespace: N,
				version: T,
				get(O, F) {
					return L ? j.get(N, O, T, F) : Promise.resolve(null);
				},
				put(O, F, W) {
					return L ? j.put({
						namespace: N,
						key: O,
						version: T,
						bytes: W.bytes,
						recomputeMs: W.recomputeMs,
						restoreMs: W.restoreMs,
						tree: W.tree
					}, F) : Promise.resolve(!1);
				},
				remove(O) {
					return L ? j.remove(N, O, T) : Promise.resolve(!1);
				},
				protectTree(O, F, W) {
					return L ? j.protectTree(N, T, O, F, W) : Promise.resolve(!1);
				},
				markTreeUsed(O, F) {
					return L ? j.markTreeUsed(N, T, O, F) : Promise.resolve(0);
				},
				invalidateTree(O) {
					return L ? j.invalidateTree(N, T, O) : Promise.resolve(0);
				},
				updateCosts(O, F) {
					return L ? j.updateCosts(N, O, T, F) : Promise.resolve(!1);
				},
				async inspect() {
					return L ? (await j.inspect(N))?.filter((O) => O.version === T) ?? null : null;
				}
			});
		}
	};
}, ms = /\/[A-Za-z0-9_.-]+-[A-Za-z0-9_-]{8,}\.js$/, ti = (t) => {
	if (t?.production !== !0 || typeof t.assetUrl != "string" || /[\s\\?#]/.test(t.assetUrl) || Array.from(t.assetUrl).some((a) => {
		const i = a.charCodeAt(0);
		return i < 32 || i === 127;
	})) return null;
	const e = /^https?:\/\/([^/]+)/i.exec(t.assetUrl)?.[1];
	if (!e || e.includes("@")) return null;
	try {
		const a = new URL(t.assetUrl);
		return a.username || a.password || a.search || a.hash || !ms.test(a.pathname) ? null : a.href;
	} catch {
		return null;
	}
}, Gi = new Uint8Array([
	67,
	65,
	82,
	77,
	65,
	84,
	66,
	82
]), Ni = 1, It = 32, Ms = 64 * 1024 ** 2, ua = 1024 ** 2, _a = 4096, Ht = 65536, Ri = 128, Es = /* @__PURE__ */ new Set([
	"__proto__",
	"prototype",
	"constructor"
]), Ss = [
	"Int8Array",
	"Uint8Array",
	"Uint8ClampedArray",
	"Int16Array",
	"Uint16Array",
	"Int32Array",
	"Uint32Array",
	"Float16Array",
	"Float32Array",
	"Float64Array",
	"BigInt64Array",
	"BigUint64Array"
], Sa = /* @__PURE__ */ new Map();
for (const t of Ss) {
	const e = globalThis[t];
	typeof e == "function" && Sa.set(t, e);
}
const Y = (t) => {
	throw new TypeError(`Invalid typed binary record: ${t}`);
}, Oe = (t) => Math.ceil(t / 8) * 8, Ii = (t) => {
	const e = t.maxBytes ?? Ms;
	if (!Number.isSafeInteger(e) || e < It || e > 0xffffffff) throw new RangeError("Typed binary record maxBytes must be an integer from 32 through 4294967295");
	return e;
}, Ti = (t) => typeof t == "string" && !Es.has(t), ws = (t, e = {}) => {
	const a = Ii(e), i = [], r = /* @__PURE__ */ new WeakSet();
	let s = 0, o = 0, n = 0, h = 0;
	const c = (S) => {
		if (h += S.length, h > ua) throw new RangeError("Typed binary record metadata exceeds 1 MiB");
	}, d = (S, P, I, q) => {
		if (++o > _a) throw new RangeError("Typed binary record exceeds 4096 binary parts");
		const U = Oe(s);
		if (!Number.isSafeInteger(I) || I < 0 || U + I > a) throw new RangeError("Typed binary record exceeds maxBytes");
		return U !== s && i.push(new Uint8Array(U - s)), i.push(new Uint8Array(S, P, I)), s = U + I, q ? [
			"t",
			q,
			U,
			I
		] : [
			"b",
			U,
			I
		];
	}, f = (S, P) => {
		if (++n > Ht || P > Ri) throw new RangeError("Typed binary record exceeds node or depth limit");
		if (S === null) return null;
		if (typeof S == "boolean") return S;
		if (typeof S == "string") return c(S), S;
		if (typeof S == "number") return Number.isFinite(S) ? Object.is(S, -0) ? ["z"] : S : Y("non-finite primitive number");
		if (typeof S != "object") return Y(`unsupported ${typeof S} value`);
		if (S instanceof ArrayBuffer) return d(S, 0, S.byteLength);
		if (ArrayBuffer.isView(S)) {
			if (S instanceof DataView) return Y("DataView is unsupported");
			if (!(S.buffer instanceof ArrayBuffer)) return Y("SharedArrayBuffer views are unsupported");
			const U = [...Sa].find(([, A]) => Object.getPrototypeOf(S) === A.prototype);
			return U ? d(S.buffer, S.byteOffset, S.byteLength, U[0]) : Y("unsupported TypedArray subclass or type");
		}
		const I = Object.getPrototypeOf(S), q = Array.isArray(S);
		if (q ? I !== Array.prototype : I !== Object.prototype && I !== null) return Y("only plain objects and standard dense arrays are supported");
		if (r.has(S)) return Y("cyclic value tree");
		if (q && S.length > Ht) throw new RangeError("Typed binary record array exceeds node limit");
		r.add(S);
		try {
			const U = Reflect.ownKeys(S);
			if (U.some((B) => typeof B != "string")) return Y("symbol property key");
			if (U.length > Ht + (q ? 1 : 0)) throw new RangeError("Typed binary record object exceeds node limit");
			const A = Object.getOwnPropertyDescriptors(S);
			return q ? U.length !== S.length + 1 ? Y("sparse array or extra array property") : ["a", Array.from({ length: S.length }, (B, k) => {
				const j = A[String(k)];
				return !j || !("value" in j) || !j.enumerable ? Y("sparse array, accessor or non-enumerable array element") : f(j.value, P + 1);
			})] : [
				"o",
				I === null,
				U.map((B) => {
					if (!Ti(B)) return Y("unsafe object property key");
					c(B);
					const k = A[B];
					return !("value" in k) || !k.enumerable ? Y("accessor or non-enumerable object property") : [B, f(k.value, P + 1)];
				})
			];
		} finally {
			r.delete(S);
		}
	}, _ = new TextEncoder().encode(JSON.stringify(f(t, 0)));
	if (_.byteLength > ua) throw new RangeError("Typed binary record metadata exceeds 1 MiB");
	const m = Oe(It + _.byteLength), g = m + s;
	if (g > a) throw new RangeError("Typed binary record exceeds maxBytes");
	const w = new ArrayBuffer(It);
	new Uint8Array(w).set(Gi);
	const b = new DataView(w);
	return b.setUint32(8, Ni, !0), b.setUint32(12, _.byteLength, !0), b.setUint32(16, m, !0), b.setUint32(20, o, !0), b.setUint32(24, g, !0), new Blob([
		w,
		_,
		new Uint8Array(m - It - _.byteLength),
		...i
	], { type: "application/vnd.carma.typed-binary-record" });
}, bs = async (t, e = {}) => {
	const a = Ii(e);
	if (!(t instanceof Blob)) return Y("expected native Blob");
	if (t.size < It || t.size > a) throw new RangeError("Typed binary record is truncated or exceeds maxBytes");
	const i = await t.arrayBuffer(), r = new Uint8Array(i), s = new DataView(i);
	if (!Gi.every((S, P) => r[P] === S)) return Y("magic mismatch");
	if (s.getUint32(8, !0) !== Ni) return Y("unsupported version");
	const o = s.getUint32(12, !0), n = s.getUint32(16, !0), h = s.getUint32(20, !0);
	if (o === 0 || o > ua || n !== Oe(It + o) || n > i.byteLength || h > _a || s.getUint32(24, !0) !== i.byteLength || s.getUint32(28, !0) !== 0) return Y("invalid header, bounds or count");
	const c = (S, P) => {
		for (let I = S; I < P; I++) if (r[I] !== 0) return Y("nonzero alignment padding");
	};
	c(It + o, n);
	let d;
	try {
		d = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(new Uint8Array(i, It, o)));
	} catch {
		return Y("invalid UTF-8 or metadata JSON");
	}
	let f = 0, _ = 0, m = 0;
	const g = (S, P) => typeof S != "number" || typeof P != "number" || !Number.isSafeInteger(S) || !Number.isSafeInteger(P) || S < 0 || P < 0 || S !== Oe(_) || S > i.byteLength - n || P > i.byteLength - n - S || ++f > _a ? Y("unsafe, overlapping or out-of-bounds binary descriptor") : (c(n + _, n + S), _ = S + P, {
		offset: n + S,
		length: P
	}), w = (S, P) => {
		if (++m > Ht || P > Ri) return Y("node or depth limit exceeded");
		if (S === null || typeof S == "boolean" || typeof S == "string") return S;
		if (typeof S == "number") return Number.isFinite(S) ? S : Y("non-finite metadata number");
		if (!Array.isArray(S)) return Y("invalid metadata node");
		switch (S[0]) {
			case "z": return S.length !== 1 ? Y("invalid negative-zero descriptor") : -0;
			case "a": return S.length !== 2 || !Array.isArray(S[1]) || S[1].length > Ht ? Y("invalid array descriptor") : S[1].map((I) => w(I, P + 1));
			case "o": {
				if (S.length !== 3 || typeof S[1] != "boolean" || !Array.isArray(S[2]) || S[2].length > Ht) return Y("invalid object descriptor");
				const I = Object.create(S[1] ? null : Object.prototype), q = /* @__PURE__ */ new Set();
				for (const U of S[2]) {
					if (!Array.isArray(U) || U.length !== 2 || !Ti(U[0]) || q.has(U[0])) return Y("duplicate or unsafe object property key");
					q.add(U[0]), I[U[0]] = w(U[1], P + 1);
				}
				return I;
			}
			case "b": {
				if (S.length !== 3) return Y("invalid ArrayBuffer descriptor");
				const I = g(S[1], S[2]);
				return i.slice(I.offset, I.offset + I.length);
			}
			case "t": {
				if (S.length !== 4 || typeof S[1] != "string") return Y("invalid TypedArray descriptor");
				const I = Sa.get(S[1]);
				if (!I) return Y("unknown or natively unsupported TypedArray type");
				const q = g(S[2], S[3]);
				return q.offset % I.BYTES_PER_ELEMENT || q.length % I.BYTES_PER_ELEMENT ? Y("misaligned TypedArray descriptor") : new I(i, q.offset, q.length / I.BYTES_PER_ELEMENT);
			}
			default: return Y("unknown metadata descriptor");
		}
	}, b = w(d, 0);
	return f !== h || n + _ !== i.byteLength ? Y("binary count mismatch or trailing payload") : b;
};
St.minimumSavingRatio;
const Ci = (() => {
	const t = /* @__PURE__ */ new Set();
	return (e) => {
		t.has(e) || (console.info(e), t.add(e));
	};
})();
rs(Ma(((t, e) => {
	var a;
	(function(i) {
		if (typeof t == "object" && typeof e < "u") e.exports = i();
		else if (typeof a == "function" && a.amd) a([], i);
		else {
			var r;
			typeof window < "u" ? r = window : typeof global < "u" ? r = global : typeof self < "u" ? r = self : r = this, r.localforage = i();
		}
	})(function() {
		return (function i(r, s, o) {
			function n(d, f) {
				if (!s[d]) {
					if (!r[d]) {
						var _ = typeof we == "function" && we;
						if (!f && _) return _(d, !0);
						if (h) return h(d, !0);
						var m = /* @__PURE__ */ new Error("Cannot find module '" + d + "'");
						throw m.code = "MODULE_NOT_FOUND", m;
					}
					var g = s[d] = { exports: {} };
					r[d][0].call(g.exports, function(w) {
						return n(r[d][1][w] || w);
					}, g, g.exports, i, r, s, o);
				}
				return s[d].exports;
			}
			for (var h = typeof we == "function" && we, c = 0; c < o.length; c++) n(o[c]);
			return n;
		})({
			1: [function(i, r, s) {
				(function(o) {
					"use strict";
					var n = o.MutationObserver || o.WebKitMutationObserver, h;
					if (n) {
						var c = 0, d = new n(w), f = o.document.createTextNode("");
						d.observe(f, { characterData: !0 }), h = function() {
							f.data = c = ++c % 2;
						};
					} else if (!o.setImmediate && typeof o.MessageChannel < "u") {
						var _ = new o.MessageChannel();
						_.port1.onmessage = w, h = function() {
							_.port2.postMessage(0);
						};
					} else "document" in o && "onreadystatechange" in o.document.createElement("script") ? h = function() {
						var S = o.document.createElement("script");
						S.onreadystatechange = function() {
							w(), S.onreadystatechange = null, S.parentNode.removeChild(S), S = null;
						}, o.document.documentElement.appendChild(S);
					} : h = function() {
						setTimeout(w, 0);
					};
					var m, g = [];
					function w() {
						m = !0;
						for (var S, P, I = g.length; I;) {
							for (P = g, g = [], S = -1; ++S < I;) P[S]();
							I = g.length;
						}
						m = !1;
					}
					r.exports = b;
					function b(S) {
						g.push(S) === 1 && !m && h();
					}
				}).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {});
			}, {}],
			2: [function(i, r, s) {
				"use strict";
				var o = i(1);
				function n() {}
				var h = {}, c = ["REJECTED"], d = ["FULFILLED"], f = ["PENDING"];
				r.exports = _;
				function _(A) {
					if (typeof A != "function") throw new TypeError("resolver must be a function");
					this.state = f, this.queue = [], this.outcome = void 0, A !== n && b(this, A);
				}
				_.prototype.catch = function(A) {
					return this.then(null, A);
				}, _.prototype.then = function(A, B) {
					if (typeof A != "function" && this.state === d || typeof B != "function" && this.state === c) return this;
					var k = new this.constructor(n);
					return this.state !== f ? g(k, this.state === d ? A : B, this.outcome) : this.queue.push(new m(k, A, B)), k;
				};
				function m(A, B, k) {
					this.promise = A, typeof B == "function" && (this.onFulfilled = B, this.callFulfilled = this.otherCallFulfilled), typeof k == "function" && (this.onRejected = k, this.callRejected = this.otherCallRejected);
				}
				m.prototype.callFulfilled = function(A) {
					h.resolve(this.promise, A);
				}, m.prototype.otherCallFulfilled = function(A) {
					g(this.promise, this.onFulfilled, A);
				}, m.prototype.callRejected = function(A) {
					h.reject(this.promise, A);
				}, m.prototype.otherCallRejected = function(A) {
					g(this.promise, this.onRejected, A);
				};
				function g(A, B, k) {
					o(function() {
						var j;
						try {
							j = B(k);
						} catch (N) {
							return h.reject(A, N);
						}
						j === A ? h.reject(A, /* @__PURE__ */ new TypeError("Cannot resolve promise with itself")) : h.resolve(A, j);
					});
				}
				h.resolve = function(A, B) {
					var k = S(w, B);
					if (k.status === "error") return h.reject(A, k.value);
					var j = k.value;
					if (j) b(A, j);
					else {
						A.state = d, A.outcome = B;
						for (var N = -1, T = A.queue.length; ++N < T;) A.queue[N].callFulfilled(B);
					}
					return A;
				}, h.reject = function(A, B) {
					A.state = c, A.outcome = B;
					for (var k = -1, j = A.queue.length; ++k < j;) A.queue[k].callRejected(B);
					return A;
				};
				function w(A) {
					var B = A && A.then;
					if (A && (typeof A == "object" || typeof A == "function") && typeof B == "function") return function() {
						B.apply(A, arguments);
					};
				}
				function b(A, B) {
					var k = !1;
					function j(O) {
						k || (k = !0, h.reject(A, O));
					}
					function N(O) {
						k || (k = !0, h.resolve(A, O));
					}
					function T() {
						B(N, j);
					}
					var L = S(T);
					L.status === "error" && j(L.value);
				}
				function S(A, B) {
					var k = {};
					try {
						k.value = A(B), k.status = "success";
					} catch (j) {
						k.status = "error", k.value = j;
					}
					return k;
				}
				_.resolve = P;
				function P(A) {
					return A instanceof this ? A : h.resolve(new this(n), A);
				}
				_.reject = I;
				function I(A) {
					var B = new this(n);
					return h.reject(B, A);
				}
				_.all = q;
				function q(A) {
					var B = this;
					if (Object.prototype.toString.call(A) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
					var k = A.length, j = !1;
					if (!k) return this.resolve([]);
					for (var N = new Array(k), T = 0, L = -1, O = new this(n); ++L < k;) F(A[L], L);
					return O;
					function F(W, K) {
						B.resolve(W).then(Q, function(H) {
							j || (j = !0, h.reject(O, H));
						});
						function Q(H) {
							N[K] = H, ++T === k && !j && (j = !0, h.resolve(O, N));
						}
					}
				}
				_.race = U;
				function U(A) {
					var B = this;
					if (Object.prototype.toString.call(A) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
					var k = A.length, j = !1;
					if (!k) return this.resolve([]);
					for (var N = -1, T = new this(n); ++N < k;) L(A[N]);
					return T;
					function L(O) {
						B.resolve(O).then(function(F) {
							j || (j = !0, h.resolve(T, F));
						}, function(F) {
							j || (j = !0, h.reject(T, F));
						});
					}
				}
			}, { 1: 1 }],
			3: [function(i, r, s) {
				(function(o) {
					"use strict";
					typeof o.Promise != "function" && (o.Promise = i(2));
				}).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {});
			}, { 2: 2 }],
			4: [function(i, r, s) {
				"use strict";
				var o = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(l) {
					return typeof l;
				} : function(l) {
					return l && typeof Symbol == "function" && l.constructor === Symbol && l !== Symbol.prototype ? "symbol" : typeof l;
				};
				function n(l, v) {
					if (!(l instanceof v)) throw new TypeError("Cannot call a class as a function");
				}
				function h() {
					try {
						if (typeof indexedDB < "u") return indexedDB;
						if (typeof webkitIndexedDB < "u") return webkitIndexedDB;
						if (typeof mozIndexedDB < "u") return mozIndexedDB;
						if (typeof OIndexedDB < "u") return OIndexedDB;
						if (typeof msIndexedDB < "u") return msIndexedDB;
					} catch {
						return;
					}
				}
				var c = h();
				function d() {
					try {
						if (!c || !c.open) return !1;
						var l = typeof openDatabase < "u" && /(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) && !/BlackBerry/.test(navigator.platform), v = typeof fetch == "function" && fetch.toString().indexOf("[native code") !== -1;
						return (!l || v) && typeof indexedDB < "u" && typeof IDBKeyRange < "u";
					} catch {
						return !1;
					}
				}
				function f(l, v) {
					l = l || [], v = v || {};
					try {
						return new Blob(l, v);
					} catch (E) {
						if (E.name !== "TypeError") throw E;
						for (var u = new (typeof BlobBuilder < "u" ? BlobBuilder : typeof MSBlobBuilder < "u" ? MSBlobBuilder : typeof MozBlobBuilder < "u" ? MozBlobBuilder : WebKitBlobBuilder)(), M = 0; M < l.length; M += 1) u.append(l[M]);
						return u.getBlob(v.type);
					}
				}
				typeof Promise > "u" && i(3);
				var _ = Promise;
				function m(l, v) {
					v && l.then(function(u) {
						v(null, u);
					}, function(u) {
						v(u);
					});
				}
				function g(l, v, u) {
					typeof v == "function" && l.then(v), typeof u == "function" && l.catch(u);
				}
				function w(l) {
					return typeof l != "string" && (console.warn(l + " used as a key, but it is not a string."), l = String(l)), l;
				}
				function b() {
					if (arguments.length && typeof arguments[arguments.length - 1] == "function") return arguments[arguments.length - 1];
				}
				var S = "local-forage-detect-blob-support", P = void 0, I = {}, q = Object.prototype.toString, U = "readonly", A = "readwrite";
				function B(l) {
					for (var v = l.length, u = new ArrayBuffer(v), M = new Uint8Array(u), E = 0; E < v; E++) M[E] = l.charCodeAt(E);
					return u;
				}
				function k(l) {
					return new _(function(v) {
						var u = l.transaction(S, A), M = f([""]);
						u.objectStore(S).put(M, "key"), u.onabort = function(E) {
							E.preventDefault(), E.stopPropagation(), v(!1);
						}, u.oncomplete = function() {
							var E = navigator.userAgent.match(/Chrome\/(\d+)/);
							v(navigator.userAgent.match(/Edge\//) || !E || parseInt(E[1], 10) >= 43);
						};
					}).catch(function() {
						return !1;
					});
				}
				function j(l) {
					return typeof P == "boolean" ? _.resolve(P) : k(l).then(function(v) {
						return P = v, P;
					});
				}
				function N(l) {
					var v = I[l.name], u = {};
					u.promise = new _(function(M, E) {
						u.resolve = M, u.reject = E;
					}), v.deferredOperations.push(u), v.dbReady ? v.dbReady = v.dbReady.then(function() {
						return u.promise;
					}) : v.dbReady = u.promise;
				}
				function T(l) {
					var v = I[l.name].deferredOperations.pop();
					if (v) return v.resolve(), v.promise;
				}
				function L(l, v) {
					var u = I[l.name].deferredOperations.pop();
					if (u) return u.reject(v), u.promise;
				}
				function O(l, v) {
					return new _(function(u, M) {
						if (I[l.name] = I[l.name] || me(), l.db) if (v) N(l), l.db.close();
						else return u(l.db);
						var E = [l.name];
						v && E.push(l.version);
						var y = c.open.apply(c, E);
						v && (y.onupgradeneeded = function(p) {
							var x = y.result;
							try {
								x.createObjectStore(l.storeName), p.oldVersion <= 1 && x.createObjectStore(S);
							} catch (R) {
								if (R.name === "ConstraintError") console.warn("The database \"" + l.name + "\" has been upgraded from version " + p.oldVersion + " to version " + p.newVersion + ", but the storage \"" + l.storeName + "\" already exists.");
								else throw R;
							}
						}), y.onerror = function(p) {
							p.preventDefault(), M(y.error);
						}, y.onsuccess = function() {
							var p = y.result;
							p.onversionchange = function(x) {
								x.target.close();
							}, u(p), T(l);
						};
					});
				}
				function F(l) {
					return O(l, !1);
				}
				function W(l) {
					return O(l, !0);
				}
				function K(l, v) {
					if (!l.db) return !0;
					var u = !l.db.objectStoreNames.contains(l.storeName), M = l.version < l.db.version, E = l.version > l.db.version;
					if (M && (l.version !== v && console.warn("The database \"" + l.name + `" can't be downgraded from version ` + l.db.version + " to version " + l.version + "."), l.version = l.db.version), E || u) {
						if (u) {
							var y = l.db.version + 1;
							y > l.version && (l.version = y);
						}
						return !0;
					}
					return !1;
				}
				function Q(l) {
					return new _(function(v, u) {
						var M = new FileReader();
						M.onerror = u, M.onloadend = function(E) {
							v({
								__local_forage_encoded_blob: !0,
								data: btoa(E.target.result || ""),
								type: l.type
							});
						}, M.readAsBinaryString(l);
					});
				}
				function H(l) {
					return f([B(atob(l.data))], { type: l.type });
				}
				function at(l) {
					return l && l.__local_forage_encoded_blob;
				}
				function et(l) {
					var v = this, u = v._initReady().then(function() {
						var M = I[v._dbInfo.name];
						if (M && M.dbReady) return M.dbReady;
					});
					return g(u, l, l), u;
				}
				function lt(l) {
					N(l);
					for (var v = I[l.name], u = v.forages, M = 0; M < u.length; M++) {
						var E = u[M];
						E._dbInfo.db && (E._dbInfo.db.close(), E._dbInfo.db = null);
					}
					return l.db = null, F(l).then(function(y) {
						return l.db = y, K(l) ? W(l) : y;
					}).then(function(y) {
						l.db = v.db = y;
						for (var p = 0; p < u.length; p++) u[p]._dbInfo.db = y;
					}).catch(function(y) {
						throw L(l, y), y;
					});
				}
				function ht(l, v, u, M) {
					M === void 0 && (M = 1);
					try {
						u(null, l.db.transaction(l.storeName, v));
					} catch (E) {
						if (M > 0 && (!l.db || E.name === "InvalidStateError" || E.name === "NotFoundError")) return _.resolve().then(function() {
							if (!l.db || E.name === "NotFoundError" && !l.db.objectStoreNames.contains(l.storeName) && l.version <= l.db.version) return l.db && (l.version = l.db.version + 1), W(l);
						}).then(function() {
							return lt(l).then(function() {
								ht(l, v, u, M - 1);
							});
						}).catch(u);
						u(E);
					}
				}
				function me() {
					return {
						forages: [],
						db: null,
						dbReady: null,
						deferredOperations: []
					};
				}
				function Ut(l) {
					var v = this, u = { db: null };
					if (l) for (var M in l) u[M] = l[M];
					var E = I[u.name];
					E || (E = me(), I[u.name] = E), E.forages.push(v), v._initReady || (v._initReady = v.ready, v.ready = et);
					var y = [];
					function p() {
						return _.resolve();
					}
					for (var x = 0; x < E.forages.length; x++) {
						var R = E.forages[x];
						R !== v && y.push(R._initReady().catch(p));
					}
					var C = E.forages.slice(0);
					return _.all(y).then(function() {
						return u.db = E.db, F(u);
					}).then(function(z) {
						return u.db = z, K(u, v._defaultConfig.version) ? W(u) : z;
					}).then(function(z) {
						u.db = E.db = z, v._dbInfo = u;
						for (var $ = 0; $ < C.length; $++) {
							var V = C[$];
							V !== v && (V._dbInfo.db = u.db, V._dbInfo.version = u.version);
						}
					});
				}
				function xt(l, v) {
					var u = this;
					l = w(l);
					var M = new _(function(E, y) {
						u.ready().then(function() {
							ht(u._dbInfo, U, function(p, x) {
								if (p) return y(p);
								try {
									var R = x.objectStore(u._dbInfo.storeName).get(l);
									R.onsuccess = function() {
										var C = R.result;
										C === void 0 && (C = null), at(C) && (C = H(C)), E(C);
									}, R.onerror = function() {
										y(R.error);
									};
								} catch (C) {
									y(C);
								}
							});
						}).catch(y);
					});
					return m(M, v), M;
				}
				function yt(l, v) {
					var u = this, M = new _(function(E, y) {
						u.ready().then(function() {
							ht(u._dbInfo, U, function(p, x) {
								if (p) return y(p);
								try {
									var R = x.objectStore(u._dbInfo.storeName).openCursor(), C = 1;
									R.onsuccess = function() {
										var z = R.result;
										if (z) {
											var $ = z.value;
											at($) && ($ = H($));
											var V = l($, z.key, C++);
											V !== void 0 ? E(V) : z.continue();
										} else E();
									}, R.onerror = function() {
										y(R.error);
									};
								} catch (z) {
									y(z);
								}
							});
						}).catch(y);
					});
					return m(M, v), M;
				}
				function or(l, v, u) {
					var M = this;
					l = w(l);
					var E = new _(function(y, p) {
						var x;
						M.ready().then(function() {
							return x = M._dbInfo, q.call(v) === "[object Blob]" ? j(x.db).then(function(R) {
								return R ? v : Q(v);
							}) : v;
						}).then(function(R) {
							ht(M._dbInfo, A, function(C, z) {
								if (C) return p(C);
								try {
									var $ = z.objectStore(M._dbInfo.storeName);
									R === null && (R = void 0);
									var V = $.put(R, l);
									z.oncomplete = function() {
										R === void 0 && (R = null), y(R);
									}, z.onabort = z.onerror = function() {
										p(V.error ? V.error : V.transaction.error);
									};
								} catch (tt) {
									p(tt);
								}
							});
						}).catch(p);
					});
					return m(E, u), E;
				}
				function hr(l, v) {
					var u = this;
					l = w(l);
					var M = new _(function(E, y) {
						u.ready().then(function() {
							ht(u._dbInfo, A, function(p, x) {
								if (p) return y(p);
								try {
									var R = x.objectStore(u._dbInfo.storeName).delete(l);
									x.oncomplete = function() {
										E();
									}, x.onerror = function() {
										y(R.error);
									}, x.onabort = function() {
										y(R.error ? R.error : R.transaction.error);
									};
								} catch (C) {
									y(C);
								}
							});
						}).catch(y);
					});
					return m(M, v), M;
				}
				function fr(l) {
					var v = this, u = new _(function(M, E) {
						v.ready().then(function() {
							ht(v._dbInfo, A, function(y, p) {
								if (y) return E(y);
								try {
									var x = p.objectStore(v._dbInfo.storeName).clear();
									p.oncomplete = function() {
										M();
									}, p.onabort = p.onerror = function() {
										E(x.error ? x.error : x.transaction.error);
									};
								} catch (R) {
									E(R);
								}
							});
						}).catch(E);
					});
					return m(u, l), u;
				}
				function lr(l) {
					var v = this, u = new _(function(M, E) {
						v.ready().then(function() {
							ht(v._dbInfo, U, function(y, p) {
								if (y) return E(y);
								try {
									var x = p.objectStore(v._dbInfo.storeName).count();
									x.onsuccess = function() {
										M(x.result);
									}, x.onerror = function() {
										E(x.error);
									};
								} catch (R) {
									E(R);
								}
							});
						}).catch(E);
					});
					return m(u, l), u;
				}
				function cr(l, v) {
					var u = this, M = new _(function(E, y) {
						if (l < 0) {
							E(null);
							return;
						}
						u.ready().then(function() {
							ht(u._dbInfo, U, function(p, x) {
								if (p) return y(p);
								try {
									var R = x.objectStore(u._dbInfo.storeName), C = !1, z = R.openKeyCursor();
									z.onsuccess = function() {
										var $ = z.result;
										if (!$) {
											E(null);
											return;
										}
										l === 0 || C ? E($.key) : (C = !0, $.advance(l));
									}, z.onerror = function() {
										y(z.error);
									};
								} catch ($) {
									y($);
								}
							});
						}).catch(y);
					});
					return m(M, v), M;
				}
				function ur(l) {
					var v = this, u = new _(function(M, E) {
						v.ready().then(function() {
							ht(v._dbInfo, U, function(y, p) {
								if (y) return E(y);
								try {
									var x = p.objectStore(v._dbInfo.storeName).openKeyCursor(), R = [];
									x.onsuccess = function() {
										var C = x.result;
										if (!C) {
											M(R);
											return;
										}
										R.push(C.key), C.continue();
									}, x.onerror = function() {
										E(x.error);
									};
								} catch (C) {
									E(C);
								}
							});
						}).catch(E);
					});
					return m(u, l), u;
				}
				function _r(l, v) {
					v = b.apply(this, arguments);
					var u = this.config();
					l = typeof l != "function" && l || {}, l.name || (l.name = l.name || u.name, l.storeName = l.storeName || u.storeName);
					var M = this, E;
					if (!l.name) E = _.reject("Invalid arguments");
					else {
						var y = l.name === u.name && M._dbInfo.db ? _.resolve(M._dbInfo.db) : F(l).then(function(p) {
							var x = I[l.name], R = x.forages;
							x.db = p;
							for (var C = 0; C < R.length; C++) R[C]._dbInfo.db = p;
							return p;
						});
						l.storeName ? E = y.then(function(p) {
							if (p.objectStoreNames.contains(l.storeName)) {
								var x = p.version + 1;
								N(l);
								var R = I[l.name], C = R.forages;
								p.close();
								for (var z = 0; z < C.length; z++) {
									var $ = C[z];
									$._dbInfo.db = null, $._dbInfo.version = x;
								}
								return new _(function(V, tt) {
									var X = c.open(l.name, x);
									X.onerror = function(mt) {
										X.result.close(), tt(mt);
									}, X.onupgradeneeded = function() {
										X.result.deleteObjectStore(l.storeName);
									}, X.onsuccess = function() {
										var mt = X.result;
										mt.close(), V(mt);
									};
								}).then(function(V) {
									R.db = V;
									for (var tt = 0; tt < C.length; tt++) {
										var X = C[tt];
										X._dbInfo.db = V, T(X._dbInfo);
									}
								}).catch(function(V) {
									throw (L(l, V) || _.resolve()).catch(function() {}), V;
								});
							}
						}) : E = y.then(function(p) {
							N(l);
							var x = I[l.name], R = x.forages;
							p.close();
							for (var C = 0; C < R.length; C++) {
								var z = R[C];
								z._dbInfo.db = null;
							}
							return new _(function($, V) {
								var tt = c.deleteDatabase(l.name);
								tt.onerror = function() {
									var X = tt.result;
									X && X.close(), V(tt.error);
								}, tt.onblocked = function() {
									console.warn("dropInstance blocked for database \"" + l.name + "\" until all open connections are closed");
								}, tt.onsuccess = function() {
									var X = tt.result;
									X && X.close(), $(X);
								};
							}).then(function($) {
								x.db = $;
								for (var V = 0; V < R.length; V++) T(R[V]._dbInfo);
							}).catch(function($) {
								throw (L(l, $) || _.resolve()).catch(function() {}), $;
							});
						});
					}
					return m(E, v), E;
				}
				var dr = {
					_driver: "asyncStorage",
					_initStorage: Ut,
					_support: d(),
					iterate: yt,
					getItem: xt,
					setItem: or,
					removeItem: hr,
					clear: fr,
					length: lr,
					key: cr,
					keys: ur,
					dropInstance: _r
				};
				function vr() {
					return typeof openDatabase == "function";
				}
				var Gt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", gr = "~~local_forage_type~", Ta = /^~~local_forage_type~([^~]+)~/, Me = "__lfsc__:", $e = Me.length, je = "arbf", ze = "blob", Ca = "si08", Oa = "ui08", La = "uic8", Da = "si16", Ua = "si32", Ba = "ur16", Fa = "ui32", qa = "fl32", ka = "fl64", $a = $e + je.length, ja = Object.prototype.toString;
				function za(l) {
					var v = l.length * .75, u = l.length, M, E = 0, y, p, x, R;
					l[l.length - 1] === "=" && (v--, l[l.length - 2] === "=" && v--);
					var C = new ArrayBuffer(v), z = new Uint8Array(C);
					for (M = 0; M < u; M += 4) y = Gt.indexOf(l[M]), p = Gt.indexOf(l[M + 1]), x = Gt.indexOf(l[M + 2]), R = Gt.indexOf(l[M + 3]), z[E++] = y << 2 | p >> 4, z[E++] = (p & 15) << 4 | x >> 2, z[E++] = (x & 3) << 6 | R & 63;
					return C;
				}
				function We(l) {
					for (var v = new Uint8Array(l), u = "", M = 0; M < v.length; M += 3) u += Gt[v[M] >> 2], u += Gt[(v[M] & 3) << 4 | v[M + 1] >> 4], u += Gt[(v[M + 1] & 15) << 2 | v[M + 2] >> 6], u += Gt[v[M + 2] & 63];
					return v.length % 3 === 2 ? u = u.substring(0, u.length - 1) + "=" : v.length % 3 === 1 && (u = u.substring(0, u.length - 2) + "=="), u;
				}
				function yr(l, v) {
					var u = "";
					if (l && (u = ja.call(l)), l && (u === "[object ArrayBuffer]" || l.buffer && ja.call(l.buffer) === "[object ArrayBuffer]")) {
						var M, E = Me;
						l instanceof ArrayBuffer ? (M = l, E += je) : (M = l.buffer, u === "[object Int8Array]" ? E += Ca : u === "[object Uint8Array]" ? E += Oa : u === "[object Uint8ClampedArray]" ? E += La : u === "[object Int16Array]" ? E += Da : u === "[object Uint16Array]" ? E += Ba : u === "[object Int32Array]" ? E += Ua : u === "[object Uint32Array]" ? E += Fa : u === "[object Float32Array]" ? E += qa : u === "[object Float64Array]" ? E += ka : v(/* @__PURE__ */ new Error("Failed to get type for BinaryArray"))), v(E + We(M));
					} else if (u === "[object Blob]") {
						var y = new FileReader();
						y.onload = function() {
							var p = gr + l.type + "~" + We(this.result);
							v(Me + ze + p);
						}, y.readAsArrayBuffer(l);
					} else try {
						v(JSON.stringify(l));
					} catch (p) {
						console.error("Couldn't convert value into a JSON string: ", l), v(null, p);
					}
				}
				function mr(l) {
					if (l.substring(0, $e) !== Me) return JSON.parse(l);
					var v = l.substring($a), u = l.substring($e, $a), M;
					if (u === ze && Ta.test(v)) {
						var E = v.match(Ta);
						M = E[1], v = v.substring(E[0].length);
					}
					var y = za(v);
					switch (u) {
						case je: return y;
						case ze: return f([y], { type: M });
						case Ca: return new Int8Array(y);
						case Oa: return new Uint8Array(y);
						case La: return new Uint8ClampedArray(y);
						case Da: return new Int16Array(y);
						case Ba: return new Uint16Array(y);
						case Ua: return new Int32Array(y);
						case Fa: return new Uint32Array(y);
						case qa: return new Float32Array(y);
						case ka: return new Float64Array(y);
						default: throw new Error("Unkown type: " + u);
					}
				}
				var He = {
					serialize: yr,
					deserialize: mr,
					stringToBuffer: za,
					bufferToString: We
				};
				function Wa(l, v, u, M) {
					l.executeSql("CREATE TABLE IF NOT EXISTS " + v.storeName + " (id INTEGER PRIMARY KEY, key unique, value)", [], u, M);
				}
				function Mr(l) {
					var v = this, u = { db: null };
					if (l) for (var M in l) u[M] = typeof l[M] != "string" ? l[M].toString() : l[M];
					var E = new _(function(y, p) {
						try {
							u.db = openDatabase(u.name, String(u.version), u.description, u.size);
						} catch (x) {
							return p(x);
						}
						u.db.transaction(function(x) {
							Wa(x, u, function() {
								v._dbInfo = u, y();
							}, function(R, C) {
								p(C);
							});
						}, p);
					});
					return u.serializer = He, E;
				}
				function Nt(l, v, u, M, E, y) {
					l.executeSql(u, M, E, function(p, x) {
						x.code === x.SYNTAX_ERR ? p.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name = ?", [v.storeName], function(R, C) {
							C.rows.length ? y(R, x) : Wa(R, v, function() {
								R.executeSql(u, M, E, y);
							}, y);
						}, y) : y(p, x);
					}, y);
				}
				function Er(l, v) {
					var u = this;
					l = w(l);
					var M = new _(function(E, y) {
						u.ready().then(function() {
							var p = u._dbInfo;
							p.db.transaction(function(x) {
								Nt(x, p, "SELECT * FROM " + p.storeName + " WHERE key = ? LIMIT 1", [l], function(R, C) {
									var z = C.rows.length ? C.rows.item(0).value : null;
									z && (z = p.serializer.deserialize(z)), E(z);
								}, function(R, C) {
									y(C);
								});
							});
						}).catch(y);
					});
					return m(M, v), M;
				}
				function Sr(l, v) {
					var u = this, M = new _(function(E, y) {
						u.ready().then(function() {
							var p = u._dbInfo;
							p.db.transaction(function(x) {
								Nt(x, p, "SELECT * FROM " + p.storeName, [], function(R, C) {
									for (var z = C.rows, $ = z.length, V = 0; V < $; V++) {
										var tt = z.item(V), X = tt.value;
										if (X && (X = p.serializer.deserialize(X)), X = l(X, tt.key, V + 1), X !== void 0) {
											E(X);
											return;
										}
									}
									E();
								}, function(R, C) {
									y(C);
								});
							});
						}).catch(y);
					});
					return m(M, v), M;
				}
				function Ha(l, v, u, M) {
					var E = this;
					l = w(l);
					var y = new _(function(p, x) {
						E.ready().then(function() {
							v === void 0 && (v = null);
							var R = v, C = E._dbInfo;
							C.serializer.serialize(v, function(z, $) {
								$ ? x($) : C.db.transaction(function(V) {
									Nt(V, C, "INSERT OR REPLACE INTO " + C.storeName + " (key, value) VALUES (?, ?)", [l, z], function() {
										p(R);
									}, function(tt, X) {
										x(X);
									});
								}, function(V) {
									if (V.code === V.QUOTA_ERR) {
										if (M > 0) {
											p(Ha.apply(E, [
												l,
												R,
												u,
												M - 1
											]));
											return;
										}
										x(V);
									}
								});
							});
						}).catch(x);
					});
					return m(y, u), y;
				}
				function wr(l, v, u) {
					return Ha.apply(this, [
						l,
						v,
						u,
						1
					]);
				}
				function br(l, v) {
					var u = this;
					l = w(l);
					var M = new _(function(E, y) {
						u.ready().then(function() {
							var p = u._dbInfo;
							p.db.transaction(function(x) {
								Nt(x, p, "DELETE FROM " + p.storeName + " WHERE key = ?", [l], function() {
									E();
								}, function(R, C) {
									y(C);
								});
							});
						}).catch(y);
					});
					return m(M, v), M;
				}
				function pr(l) {
					var v = this, u = new _(function(M, E) {
						v.ready().then(function() {
							var y = v._dbInfo;
							y.db.transaction(function(p) {
								Nt(p, y, "DELETE FROM " + y.storeName, [], function() {
									M();
								}, function(x, R) {
									E(R);
								});
							});
						}).catch(E);
					});
					return m(u, l), u;
				}
				function Pr(l) {
					var v = this, u = new _(function(M, E) {
						v.ready().then(function() {
							var y = v._dbInfo;
							y.db.transaction(function(p) {
								Nt(p, y, "SELECT COUNT(key) as c FROM " + y.storeName, [], function(x, R) {
									M(R.rows.item(0).c);
								}, function(x, R) {
									E(R);
								});
							});
						}).catch(E);
					});
					return m(u, l), u;
				}
				function Ar(l, v) {
					var u = this, M = new _(function(E, y) {
						u.ready().then(function() {
							var p = u._dbInfo;
							p.db.transaction(function(x) {
								Nt(x, p, "SELECT key FROM " + p.storeName + " WHERE id = ? LIMIT 1", [l + 1], function(R, C) {
									E(C.rows.length ? C.rows.item(0).key : null);
								}, function(R, C) {
									y(C);
								});
							});
						}).catch(y);
					});
					return m(M, v), M;
				}
				function xr(l) {
					var v = this, u = new _(function(M, E) {
						v.ready().then(function() {
							var y = v._dbInfo;
							y.db.transaction(function(p) {
								Nt(p, y, "SELECT key FROM " + y.storeName, [], function(x, R) {
									for (var C = [], z = 0; z < R.rows.length; z++) C.push(R.rows.item(z).key);
									M(C);
								}, function(x, R) {
									E(R);
								});
							});
						}).catch(E);
					});
					return m(u, l), u;
				}
				function Gr(l) {
					return new _(function(v, u) {
						l.transaction(function(M) {
							M.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'", [], function(E, y) {
								for (var p = [], x = 0; x < y.rows.length; x++) p.push(y.rows.item(x).name);
								v({
									db: l,
									storeNames: p
								});
							}, function(E, y) {
								u(y);
							});
						}, function(M) {
							u(M);
						});
					});
				}
				function Nr(l, v) {
					v = b.apply(this, arguments);
					var u = this.config();
					l = typeof l != "function" && l || {}, l.name || (l.name = l.name || u.name, l.storeName = l.storeName || u.storeName);
					var M = this, E;
					return l.name ? E = new _(function(y) {
						var p;
						l.name === u.name ? p = M._dbInfo.db : p = openDatabase(l.name, "", "", 0), l.storeName ? y({
							db: p,
							storeNames: [l.storeName]
						}) : y(Gr(p));
					}).then(function(y) {
						return new _(function(p, x) {
							y.db.transaction(function(R) {
								function C(tt) {
									return new _(function(X, mt) {
										R.executeSql("DROP TABLE IF EXISTS " + tt, [], function() {
											X();
										}, function(Se, Jt) {
											mt(Jt);
										});
									});
								}
								for (var z = [], $ = 0, V = y.storeNames.length; $ < V; $++) z.push(C(y.storeNames[$]));
								_.all(z).then(function() {
									p();
								}).catch(function(tt) {
									x(tt);
								});
							}, function(R) {
								x(R);
							});
						});
					}) : E = _.reject("Invalid arguments"), m(E, v), E;
				}
				var Rr = {
					_driver: "webSQLStorage",
					_initStorage: Mr,
					_support: vr(),
					iterate: Sr,
					getItem: Er,
					setItem: wr,
					removeItem: br,
					clear: pr,
					length: Pr,
					key: Ar,
					keys: xr,
					dropInstance: Nr
				};
				function Ir() {
					try {
						return typeof localStorage < "u" && "setItem" in localStorage && !!localStorage.setItem;
					} catch {
						return !1;
					}
				}
				function Va(l, v) {
					var u = l.name + "/";
					return l.storeName !== v.storeName && (u += l.storeName + "/"), u;
				}
				function Tr() {
					var l = "_localforage_support_test";
					try {
						return localStorage.setItem(l, !0), localStorage.removeItem(l), !1;
					} catch {
						return !0;
					}
				}
				function Cr() {
					return !Tr() || localStorage.length > 0;
				}
				function Or(l) {
					var v = this, u = {};
					if (l) for (var M in l) u[M] = l[M];
					return u.keyPrefix = Va(l, v._defaultConfig), Cr() ? (v._dbInfo = u, u.serializer = He, _.resolve()) : _.reject();
				}
				function Lr(l) {
					var v = this, u = v.ready().then(function() {
						for (var M = v._dbInfo.keyPrefix, E = localStorage.length - 1; E >= 0; E--) {
							var y = localStorage.key(E);
							y.indexOf(M) === 0 && localStorage.removeItem(y);
						}
					});
					return m(u, l), u;
				}
				function Dr(l, v) {
					var u = this;
					l = w(l);
					var M = u.ready().then(function() {
						var E = u._dbInfo, y = localStorage.getItem(E.keyPrefix + l);
						return y && (y = E.serializer.deserialize(y)), y;
					});
					return m(M, v), M;
				}
				function Ur(l, v) {
					var u = this, M = u.ready().then(function() {
						for (var E = u._dbInfo, y = E.keyPrefix, p = y.length, x = localStorage.length, R = 1, C = 0; C < x; C++) {
							var z = localStorage.key(C);
							if (z.indexOf(y) === 0) {
								var $ = localStorage.getItem(z);
								if ($ && ($ = E.serializer.deserialize($)), $ = l($, z.substring(p), R++), $ !== void 0) return $;
							}
						}
					});
					return m(M, v), M;
				}
				function Br(l, v) {
					var u = this, M = u.ready().then(function() {
						var E = u._dbInfo, y;
						try {
							y = localStorage.key(l);
						} catch {
							y = null;
						}
						return y && (y = y.substring(E.keyPrefix.length)), y;
					});
					return m(M, v), M;
				}
				function Fr(l) {
					var v = this, u = v.ready().then(function() {
						for (var M = v._dbInfo, E = localStorage.length, y = [], p = 0; p < E; p++) {
							var x = localStorage.key(p);
							x.indexOf(M.keyPrefix) === 0 && y.push(x.substring(M.keyPrefix.length));
						}
						return y;
					});
					return m(u, l), u;
				}
				function qr(l) {
					var v = this.keys().then(function(u) {
						return u.length;
					});
					return m(v, l), v;
				}
				function kr(l, v) {
					var u = this;
					l = w(l);
					var M = u.ready().then(function() {
						var E = u._dbInfo;
						localStorage.removeItem(E.keyPrefix + l);
					});
					return m(M, v), M;
				}
				function $r(l, v, u) {
					var M = this;
					l = w(l);
					var E = M.ready().then(function() {
						v === void 0 && (v = null);
						var y = v;
						return new _(function(p, x) {
							var R = M._dbInfo;
							R.serializer.serialize(v, function(C, z) {
								if (z) x(z);
								else try {
									localStorage.setItem(R.keyPrefix + l, C), p(y);
								} catch ($) {
									($.name === "QuotaExceededError" || $.name === "NS_ERROR_DOM_QUOTA_REACHED") && x($), x($);
								}
							});
						});
					});
					return m(E, u), E;
				}
				function jr(l, v) {
					if (v = b.apply(this, arguments), l = typeof l != "function" && l || {}, !l.name) {
						var u = this.config();
						l.name = l.name || u.name, l.storeName = l.storeName || u.storeName;
					}
					var M = this, E;
					return l.name ? E = new _(function(y) {
						l.storeName ? y(Va(l, M._defaultConfig)) : y(l.name + "/");
					}).then(function(y) {
						for (var p = localStorage.length - 1; p >= 0; p--) {
							var x = localStorage.key(p);
							x.indexOf(y) === 0 && localStorage.removeItem(x);
						}
					}) : E = _.reject("Invalid arguments"), m(E, v), E;
				}
				var zr = {
					_driver: "localStorageWrapper",
					_initStorage: Or,
					_support: Ir(),
					iterate: Ur,
					getItem: Dr,
					setItem: $r,
					removeItem: kr,
					clear: Lr,
					length: qr,
					key: Br,
					keys: Fr,
					dropInstance: jr
				}, Wr = function(v, u) {
					return v === u || typeof v == "number" && typeof u == "number" && isNaN(v) && isNaN(u);
				}, Hr = function(v, u) {
					for (var M = v.length, E = 0; E < M;) {
						if (Wr(v[E], u)) return !0;
						E++;
					}
					return !1;
				}, Ka = Array.isArray || function(l) {
					return Object.prototype.toString.call(l) === "[object Array]";
				}, Qt = {}, Xa = {}, qt = {
					INDEXEDDB: dr,
					WEBSQL: Rr,
					LOCALSTORAGE: zr
				}, Vr = [
					qt.INDEXEDDB._driver,
					qt.WEBSQL._driver,
					qt.LOCALSTORAGE._driver
				], Ee = ["dropInstance"], Ve = [
					"clear",
					"getItem",
					"iterate",
					"key",
					"keys",
					"length",
					"removeItem",
					"setItem"
				].concat(Ee), Kr = {
					description: "",
					driver: Vr.slice(),
					name: "localforage",
					size: 4980736,
					storeName: "keyvaluepairs",
					version: 1
				};
				function Xr(l, v) {
					l[v] = function() {
						var u = arguments;
						return l.ready().then(function() {
							return l[v].apply(l, u);
						});
					};
				}
				function Ke() {
					for (var l = 1; l < arguments.length; l++) {
						var v = arguments[l];
						if (v) for (var u in v) v.hasOwnProperty(u) && (Ka(v[u]) ? arguments[0][u] = v[u].slice() : arguments[0][u] = v[u]);
					}
					return arguments[0];
				}
				r.exports = new ((function() {
					function l(v) {
						n(this, l);
						for (var u in qt) if (qt.hasOwnProperty(u)) {
							var M = qt[u], E = M._driver;
							this[u] = E, Qt[E] || this.defineDriver(M);
						}
						this._defaultConfig = Ke({}, Kr), this._config = Ke({}, this._defaultConfig, v), this._driverSet = null, this._initDriver = null, this._ready = !1, this._dbInfo = null, this._wrapLibraryMethodsWithReady(), this.setDriver(this._config.driver).catch(function() {});
					}
					return l.prototype.config = function(u) {
						if ((typeof u > "u" ? "undefined" : o(u)) === "object") {
							if (this._ready) return /* @__PURE__ */ new Error("Can't call config() after localforage has been used.");
							for (var M in u) {
								if (M === "storeName" && (u[M] = u[M].replace(/\W/g, "_")), M === "version" && typeof u[M] != "number") return /* @__PURE__ */ new Error("Database version must be a number.");
								this._config[M] = u[M];
							}
							return "driver" in u && u.driver ? this.setDriver(this._config.driver) : !0;
						} else return typeof u == "string" ? this._config[u] : this._config;
					}, l.prototype.defineDriver = function(u, M, E) {
						var y = new _(function(p, x) {
							try {
								var R = u._driver, C = /* @__PURE__ */ new Error("Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver");
								if (!u._driver) {
									x(C);
									return;
								}
								for (var z = Ve.concat("_initStorage"), $ = 0, V = z.length; $ < V; $++) {
									var tt = z[$];
									if ((!Hr(Ee, tt) || u[tt]) && typeof u[tt] != "function") {
										x(C);
										return;
									}
								}
								(function() {
									for (var Se = function(Qr) {
										return function() {
											var Jr = /* @__PURE__ */ new Error("Method " + Qr + " is not implemented by the current driver"), Ya = _.reject(Jr);
											return m(Ya, arguments[arguments.length - 1]), Ya;
										};
									}, Jt = 0, Yr = Ee.length; Jt < Yr; Jt++) {
										var Xe = Ee[Jt];
										u[Xe] || (u[Xe] = Se(Xe));
									}
								})();
								var X = function(Se) {
									Qt[R] && console.info("Redefining LocalForage driver: " + R), Qt[R] = u, Xa[R] = Se, p();
								};
								"_support" in u ? u._support && typeof u._support == "function" ? u._support().then(X, x) : X(!!u._support) : X(!0);
							} catch (mt) {
								x(mt);
							}
						});
						return g(y, M, E), y;
					}, l.prototype.driver = function() {
						return this._driver || null;
					}, l.prototype.getDriver = function(u, M, E) {
						var y = Qt[u] ? _.resolve(Qt[u]) : _.reject(/* @__PURE__ */ new Error("Driver not found."));
						return g(y, M, E), y;
					}, l.prototype.getSerializer = function(u) {
						var M = _.resolve(He);
						return g(M, u), M;
					}, l.prototype.ready = function(u) {
						var M = this, E = M._driverSet.then(function() {
							return M._ready === null && (M._ready = M._initDriver()), M._ready;
						});
						return g(E, u, u), E;
					}, l.prototype.setDriver = function(u, M, E) {
						var y = this;
						Ka(u) || (u = [u]);
						var p = this._getSupportedDrivers(u);
						function x() {
							y._config.driver = y.driver();
						}
						function R($) {
							return y._extend($), x(), y._ready = y._initStorage(y._config), y._ready;
						}
						function C($) {
							return function() {
								var V = 0;
								function tt() {
									for (; V < $.length;) {
										var X = $[V];
										return V++, y._dbInfo = null, y._ready = null, y.getDriver(X).then(R).catch(tt);
									}
									x();
									var mt = /* @__PURE__ */ new Error("No available storage method found.");
									return y._driverSet = _.reject(mt), y._driverSet;
								}
								return tt();
							};
						}
						var z = this._driverSet !== null ? this._driverSet.catch(function() {
							return _.resolve();
						}) : _.resolve();
						return this._driverSet = z.then(function() {
							var $ = p[0];
							return y._dbInfo = null, y._ready = null, y.getDriver($).then(function(V) {
								y._driver = V._driver, x(), y._wrapLibraryMethodsWithReady(), y._initDriver = C(p);
							});
						}).catch(function() {
							x();
							var $ = /* @__PURE__ */ new Error("No available storage method found.");
							return y._driverSet = _.reject($), y._driverSet;
						}), g(this._driverSet, M, E), this._driverSet;
					}, l.prototype.supports = function(u) {
						return !!Xa[u];
					}, l.prototype._extend = function(u) {
						Ke(this, u);
					}, l.prototype._getSupportedDrivers = function(u) {
						for (var M = [], E = 0, y = u.length; E < y; E++) {
							var p = u[E];
							this.supports(p) && M.push(p);
						}
						return M;
					}, l.prototype._wrapLibraryMethodsWithReady = function() {
						for (var u = 0, M = Ve.length; u < M; u++) Xr(this, Ve[u]);
					}, l.prototype.createInstance = function(u) {
						return new l(u);
					}, l;
				})())();
			}, { 3: 3 }]
		}, {}, [4])(4);
	});
}))());
new Headers();
const Ps = Math.PI, As = Math.PI * 2, xs = Math.PI / 2, Gs = Math.PI / 3, Ns = Math.PI / 4, Rs = Math.PI / 6, Is = Math.PI * 3 / 2, Ts = 1 / (Math.PI * 2);
-Ps;
-As;
-xs;
-Gs;
-Ns;
-Rs;
-Is;
-Ts;
Object.freeze({
	epsilon: 1e-6,
	polylabelPrecision: .5,
	polylabelMaxCells: 2e4,
	interiorSampleGrid: 18,
	minInteriorSampleGrid: 6
});
function Cs(t) {
	t("EPSG:4326", "+title=WGS 84 (long/lat) +proj=longlat +ellps=WGS84 +datum=WGS84 +units=degrees"), t("EPSG:4269", "+title=NAD83 (long/lat) +proj=longlat +a=6378137.0 +b=6356752.31414036 +ellps=GRS80 +datum=NAD83 +units=degrees"), t("EPSG:3857", "+title=WGS 84 / Pseudo-Mercator +proj=merc +a=6378137 +b=6378137 +lat_ts=0.0 +lon_0=0.0 +x_0=0.0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +no_defs");
	for (var e = 1; e <= 60; ++e) t("EPSG:" + (32600 + e), "+proj=utm +zone=" + e + " +datum=WGS84 +units=m"), t("EPSG:" + (32700 + e), "+proj=utm +zone=" + e + " +south +datum=WGS84 +units=m");
	t.WGS84 = t["EPSG:4326"], t["EPSG:3785"] = t["EPSG:3857"], t.GOOGLE = t["EPSG:3857"], t["EPSG:900913"] = t["EPSG:3857"], t["EPSG:102113"] = t["EPSG:3857"];
}
var ei = 6378137, Os = 6356752.314, ai = .0066943799901413165, ie = 484813681109536e-20, G = Math.PI / 2, Ls = .16666666666666666, Ds = .04722222222222222, Us = .022156084656084655, Oi = 1e-10, ft = .017453292519943295, Kt = 57.29577951308232, J = Math.PI / 4, fe = Math.PI * 2, ot = 3.14159265359, gt = {};
gt.greenwich = 0;
gt.lisbon = -9.131906111111;
gt.paris = 2.337229166667;
gt.bogota = -74.080916666667;
gt.madrid = -3.687938888889;
gt.rome = 12.452333333333;
gt.bern = 7.439583333333;
gt.jakarta = 106.807719444444;
gt.ferro = -17.666666666667;
gt.brussels = 4.367975;
gt.stockholm = 18.058277777778;
gt.athens = 23.7163375;
gt.oslo = 10.722916666667;
var Bs = {
	mm: { to_meter: .001 },
	cm: { to_meter: .01 },
	ft: { to_meter: .3048 },
	"us-ft": { to_meter: 1200 / 3937 },
	fath: { to_meter: 1.8288 },
	kmi: { to_meter: 1852 },
	"us-ch": { to_meter: 20.1168402336805 },
	"us-mi": { to_meter: 1609.34721869444 },
	km: { to_meter: 1e3 },
	"ind-ft": { to_meter: .30479841 },
	"ind-yd": { to_meter: .91439523 },
	mi: { to_meter: 1609.344 },
	yd: { to_meter: .9144 },
	ch: { to_meter: 20.1168 },
	link: { to_meter: .201168 },
	dm: { to_meter: .1 },
	in: { to_meter: .0254 },
	"ind-ch": { to_meter: 20.11669506 },
	"us-in": { to_meter: .025400050800101 },
	"us-yd": { to_meter: .914401828803658 }
}, ii = /[\s_\-\/\(\)]/g;
function Ot(t, e) {
	if (t[e]) return t[e];
	for (var a = Object.keys(t), i = e.toLowerCase().replace(ii, ""), r = -1, s, o; ++r < a.length;) if (s = a[r], o = s.toLowerCase().replace(ii, ""), o === i) return t[s];
}
function da(t) {
	var e = {}, a = t.split("+").map(function(n) {
		return n.trim();
	}).filter(function(n) {
		return n;
	}).reduce(function(n, h) {
		var c = h.split("=");
		return c.push(!0), n[c[0].toLowerCase()] = c[1], n;
	}, {}), i, r, s, o = {
		proj: "projName",
		datum: "datumCode",
		rf: function(n) {
			e.rf = parseFloat(n);
		},
		lat_0: function(n) {
			e.lat0 = n * ft;
		},
		lat_1: function(n) {
			e.lat1 = n * ft;
		},
		lat_2: function(n) {
			e.lat2 = n * ft;
		},
		lat_ts: function(n) {
			e.lat_ts = n * ft;
		},
		lon_0: function(n) {
			e.long0 = n * ft;
		},
		lon_1: function(n) {
			e.long1 = n * ft;
		},
		lon_2: function(n) {
			e.long2 = n * ft;
		},
		alpha: function(n) {
			e.alpha = parseFloat(n) * ft;
		},
		gamma: function(n) {
			e.rectified_grid_angle = parseFloat(n) * ft;
		},
		lonc: function(n) {
			e.longc = n * ft;
		},
		x_0: function(n) {
			e.x0 = parseFloat(n);
		},
		y_0: function(n) {
			e.y0 = parseFloat(n);
		},
		k_0: function(n) {
			e.k0 = parseFloat(n);
		},
		k: function(n) {
			e.k0 = parseFloat(n);
		},
		a: function(n) {
			e.a = parseFloat(n);
		},
		b: function(n) {
			e.b = parseFloat(n);
		},
		r: function(n) {
			e.a = e.b = parseFloat(n);
		},
		r_a: function() {
			e.R_A = !0;
		},
		zone: function(n) {
			e.zone = parseInt(n, 10);
		},
		south: function() {
			e.utmSouth = !0;
		},
		towgs84: function(n) {
			e.datum_params = n.split(",").map(function(h) {
				return parseFloat(h);
			});
		},
		to_meter: function(n) {
			e.to_meter = parseFloat(n);
		},
		units: function(n) {
			e.units = n;
			var h = Ot(Bs, n);
			h && (e.to_meter = h.to_meter);
		},
		from_greenwich: function(n) {
			e.from_greenwich = n * ft;
		},
		pm: function(n) {
			e.from_greenwich = (Ot(gt, n) || parseFloat(n)) * ft;
		},
		nadgrids: function(n) {
			n === "@null" ? e.datumCode = "none" : e.nadgrids = n;
		},
		axis: function(n) {
			var h = "ewnsud";
			n.length === 3 && h.indexOf(n.substr(0, 1)) !== -1 && h.indexOf(n.substr(1, 1)) !== -1 && h.indexOf(n.substr(2, 1)) !== -1 && (e.axis = n);
		},
		approx: function() {
			e.approx = !0;
		}
	};
	for (i in a) r = a[i], i in o ? (s = o[i], typeof s == "function" ? s(r) : e[s] = r) : e[i] = r;
	return typeof e.datumCode == "string" && e.datumCode !== "WGS84" && (e.datumCode = e.datumCode.toLowerCase()), e;
}
var Li = class {
	static getId(t) {
		const e = t.find((a) => Array.isArray(a) && a[0] === "ID");
		return e && e.length >= 3 ? {
			authority: e[1],
			code: parseInt(e[2], 10)
		} : null;
	}
	static convertUnit(t, e = "unit") {
		if (!t || t.length < 3) return {
			type: e,
			name: "unknown",
			conversion_factor: null
		};
		const a = t[1], i = parseFloat(t[2]) || null, r = t.find((s) => Array.isArray(s) && s[0] === "ID");
		return {
			type: e,
			name: a,
			conversion_factor: i,
			id: r ? {
				authority: r[1],
				code: parseInt(r[2], 10)
			} : null
		};
	}
	static convertAxis(t) {
		const e = t[1] || "Unknown";
		let a;
		const i = e.match(/^\((.)\)$/);
		if (i) {
			const h = i[1].toUpperCase();
			if (h === "E") a = "east";
			else if (h === "N") a = "north";
			else if (h === "U") a = "up";
			else throw new Error(`Unknown axis abbreviation: ${h}`);
		} else a = t[2] ? t[2].toLowerCase() : "unknown";
		const r = t.find((h) => Array.isArray(h) && h[0] === "ORDER"), s = r ? parseInt(r[1], 10) : null, o = t.find((h) => Array.isArray(h) && (h[0] === "LENGTHUNIT" || h[0] === "ANGLEUNIT" || h[0] === "SCALEUNIT")), n = this.convertUnit(o);
		return {
			name: e,
			direction: a,
			unit: n,
			order: s
		};
	}
	static extractAxes(t) {
		return t.filter((e) => Array.isArray(e) && e[0] === "AXIS").map((e) => this.convertAxis(e)).sort((e, a) => (e.order || 0) - (a.order || 0));
	}
	static convert(t, e = {}) {
		switch (t[0]) {
			case "PROJCRS":
				e.type = "ProjectedCRS", e.name = t[1], e.base_crs = t.find((f) => Array.isArray(f) && f[0] === "BASEGEOGCRS") ? this.convert(t.find((f) => Array.isArray(f) && f[0] === "BASEGEOGCRS")) : null, e.conversion = t.find((f) => Array.isArray(f) && f[0] === "CONVERSION") ? this.convert(t.find((f) => Array.isArray(f) && f[0] === "CONVERSION")) : null;
				const a = t.find((f) => Array.isArray(f) && f[0] === "CS");
				a && (e.coordinate_system = {
					type: a[1],
					axis: this.extractAxes(t)
				});
				const i = t.find((f) => Array.isArray(f) && f[0] === "LENGTHUNIT");
				if (i) {
					const f = this.convertUnit(i);
					e.coordinate_system.unit = f;
				}
				e.id = this.getId(t);
				break;
			case "BASEGEOGCRS":
			case "GEOGCRS":
				e.type = "GeographicCRS", e.name = t[1];
				const r = t.find((f) => Array.isArray(f) && (f[0] === "DATUM" || f[0] === "ENSEMBLE"));
				if (r) {
					const f = this.convert(r);
					r[0] === "ENSEMBLE" ? e.datum_ensemble = f : e.datum = f;
					const _ = t.find((m) => Array.isArray(m) && m[0] === "PRIMEM");
					_ && _[1] !== "Greenwich" && (f.prime_meridian = {
						name: _[1],
						longitude: parseFloat(_[2])
					});
				}
				e.coordinate_system = {
					type: "ellipsoidal",
					axis: this.extractAxes(t)
				}, e.id = this.getId(t);
				break;
			case "DATUM":
				e.type = "GeodeticReferenceFrame", e.name = t[1], e.ellipsoid = t.find((f) => Array.isArray(f) && f[0] === "ELLIPSOID") ? this.convert(t.find((f) => Array.isArray(f) && f[0] === "ELLIPSOID")) : null;
				break;
			case "ENSEMBLE":
				e.type = "DatumEnsemble", e.name = t[1], e.members = t.filter((f) => Array.isArray(f) && f[0] === "MEMBER").map((f) => ({
					type: "DatumEnsembleMember",
					name: f[1],
					id: this.getId(f)
				}));
				const s = t.find((f) => Array.isArray(f) && f[0] === "ENSEMBLEACCURACY");
				s && (e.accuracy = parseFloat(s[1]));
				const o = t.find((f) => Array.isArray(f) && f[0] === "ELLIPSOID");
				o && (e.ellipsoid = this.convert(o)), e.id = this.getId(t);
				break;
			case "ELLIPSOID":
				e.type = "Ellipsoid", e.name = t[1], e.semi_major_axis = parseFloat(t[2]), e.inverse_flattening = parseFloat(t[3]), t.find((f) => Array.isArray(f) && f[0] === "LENGTHUNIT") && this.convert(t.find((f) => Array.isArray(f) && f[0] === "LENGTHUNIT"), e);
				break;
			case "CONVERSION":
				e.type = "Conversion", e.name = t[1], e.method = t.find((f) => Array.isArray(f) && f[0] === "METHOD") ? this.convert(t.find((f) => Array.isArray(f) && f[0] === "METHOD")) : null, e.parameters = t.filter((f) => Array.isArray(f) && f[0] === "PARAMETER").map((f) => this.convert(f));
				break;
			case "METHOD":
				e.type = "Method", e.name = t[1], e.id = this.getId(t);
				break;
			case "PARAMETER":
				e.type = "Parameter", e.name = t[1], e.value = parseFloat(t[2]), e.unit = this.convertUnit(t.find((f) => Array.isArray(f) && (f[0] === "LENGTHUNIT" || f[0] === "ANGLEUNIT" || f[0] === "SCALEUNIT"))), e.id = this.getId(t);
				break;
			case "BOUNDCRS":
				e.type = "BoundCRS";
				const n = t.find((f) => Array.isArray(f) && f[0] === "SOURCECRS");
				if (n) {
					const f = n.find((_) => Array.isArray(_));
					e.source_crs = f ? this.convert(f) : null;
				}
				const h = t.find((f) => Array.isArray(f) && f[0] === "TARGETCRS");
				if (h) {
					const f = h.find((_) => Array.isArray(_));
					e.target_crs = f ? this.convert(f) : null;
				}
				const c = t.find((f) => Array.isArray(f) && f[0] === "ABRIDGEDTRANSFORMATION");
				c ? e.transformation = this.convert(c) : e.transformation = null;
				break;
			case "ABRIDGEDTRANSFORMATION":
				if (e.type = "Transformation", e.name = t[1], e.method = t.find((f) => Array.isArray(f) && f[0] === "METHOD") ? this.convert(t.find((f) => Array.isArray(f) && f[0] === "METHOD")) : null, e.parameters = t.filter((f) => Array.isArray(f) && (f[0] === "PARAMETER" || f[0] === "PARAMETERFILE")).map((f) => {
					if (f[0] === "PARAMETER") return this.convert(f);
					if (f[0] === "PARAMETERFILE") return {
						name: f[1],
						value: f[2],
						id: {
							authority: "EPSG",
							code: 8656
						}
					};
				}), e.parameters.length === 7) {
					const f = e.parameters[6];
					f.name === "Scale difference" && (f.value = Math.round((f.value - 1) * 1e12) / 1e6);
				}
				e.id = this.getId(t);
				break;
			case "AXIS":
				e.coordinate_system || (e.coordinate_system = {
					type: "unspecified",
					axis: []
				}), e.coordinate_system.axis.push(this.convertAxis(t));
				break;
			case "LENGTHUNIT":
				const d = this.convertUnit(t, "LinearUnit");
				e.coordinate_system && e.coordinate_system.axis && e.coordinate_system.axis.forEach((f) => {
					f.unit || (f.unit = d);
				}), d.conversion_factor && d.conversion_factor !== 1 && e.semi_major_axis && (e.semi_major_axis = {
					value: e.semi_major_axis,
					unit: d
				});
				break;
			default: e.keyword = t[0];
		}
		return e;
	}
}, Fs = class extends Li {
	static convert(t, e = {}) {
		return super.convert(t, e), e.coordinate_system && e.coordinate_system.subtype === "Cartesian" && delete e.coordinate_system, e.usage && delete e.usage, e;
	}
}, qs = class extends Li {
	static convert(t, e = {}) {
		super.convert(t, e);
		const a = t.find((r) => Array.isArray(r) && r[0] === "CS");
		a && (e.coordinate_system = {
			subtype: a[1],
			axis: this.extractAxes(t)
		});
		const i = t.find((r) => Array.isArray(r) && r[0] === "USAGE");
		if (i) {
			const r = i.find((n) => Array.isArray(n) && n[0] === "SCOPE"), s = i.find((n) => Array.isArray(n) && n[0] === "AREA"), o = i.find((n) => Array.isArray(n) && n[0] === "BBOX");
			e.usage = {}, r && (e.usage.scope = r[1]), s && (e.usage.area = s[1]), o && (e.usage.bbox = o.slice(1));
		}
		return e;
	}
};
function ks(t) {
	return t.find((e) => Array.isArray(e) && e[0] === "USAGE") ? "2019" : (t.find((e) => Array.isArray(e) && e[0] === "CS") || t[0] === "BOUNDCRS" || t[0] === "PROJCRS" || t[0], "2015");
}
function $s(t) {
	return (ks(t) === "2019" ? qs : Fs).convert(t);
}
function js(t) {
	const e = t.toUpperCase();
	return e.includes("PROJCRS") || e.includes("GEOGCRS") || e.includes("BOUNDCRS") || e.includes("VERTCRS") || e.includes("LENGTHUNIT") || e.includes("ANGLEUNIT") || e.includes("SCALEUNIT") ? "WKT2" : (e.includes("PROJCS") || e.includes("GEOGCS") || e.includes("LOCAL_CS") || e.includes("VERT_CS") || e.includes("UNIT"), "WKT1");
}
var zs = Ks, le = 1, Di = 2, Ui = 3, Le = 4, Bi = 5, wa = -1, Ws = /\s/, Hs = /[A-Za-z]/, Vs = /[A-Za-z84_]/, ke = /[,\]]/, Fi = /[\d\.E\-\+]/;
function At(t) {
	if (typeof t != "string") throw new Error("not a string");
	this.text = t.trim(), this.level = 0, this.place = 0, this.root = null, this.stack = [], this.currentObject = null, this.state = le;
}
At.prototype.readCharicter = function() {
	var t = this.text[this.place++];
	if (this.state !== Le) for (; Ws.test(t);) {
		if (this.place >= this.text.length) return;
		t = this.text[this.place++];
	}
	switch (this.state) {
		case le: return this.neutral(t);
		case Di: return this.keyword(t);
		case Le: return this.quoted(t);
		case Bi: return this.afterquote(t);
		case Ui: return this.number(t);
		case wa: return;
	}
};
At.prototype.afterquote = function(t) {
	if (t === "\"") {
		this.word += "\"", this.state = Le;
		return;
	}
	if (ke.test(t)) {
		this.word = this.word.trim(), this.afterItem(t);
		return;
	}
	throw new Error(`havn't handled "` + t + "\" in afterquote yet, index " + this.place);
};
At.prototype.afterItem = function(t) {
	if (t === ",") {
		this.word !== null && this.currentObject.push(this.word), this.word = null, this.state = le;
		return;
	}
	if (t === "]") {
		this.level--, this.word !== null && (this.currentObject.push(this.word), this.word = null), this.state = le, this.currentObject = this.stack.pop(), this.currentObject || (this.state = wa);
		return;
	}
};
At.prototype.number = function(t) {
	if (Fi.test(t)) {
		this.word += t;
		return;
	}
	if (ke.test(t)) {
		this.word = parseFloat(this.word), this.afterItem(t);
		return;
	}
	throw new Error(`havn't handled "` + t + "\" in number yet, index " + this.place);
};
At.prototype.quoted = function(t) {
	if (t === "\"") {
		this.state = Bi;
		return;
	}
	this.word += t;
};
At.prototype.keyword = function(t) {
	if (Vs.test(t)) {
		this.word += t;
		return;
	}
	if (t === "[") {
		var e = [];
		e.push(this.word), this.level++, this.root === null ? this.root = e : this.currentObject.push(e), this.stack.push(this.currentObject), this.currentObject = e, this.state = le;
		return;
	}
	if (ke.test(t)) {
		this.afterItem(t);
		return;
	}
	throw new Error(`havn't handled "` + t + "\" in keyword yet, index " + this.place);
};
At.prototype.neutral = function(t) {
	if (Hs.test(t)) {
		this.word = t, this.state = Di;
		return;
	}
	if (t === "\"") {
		this.word = "", this.state = Le;
		return;
	}
	if (Fi.test(t)) {
		this.word = t, this.state = Ui;
		return;
	}
	if (ke.test(t)) {
		this.afterItem(t);
		return;
	}
	throw new Error(`havn't handled "` + t + "\" in neutral yet, index " + this.place);
};
At.prototype.output = function() {
	for (; this.place < this.text.length;) this.readCharicter();
	if (this.state === wa) return this.root;
	throw new Error("unable to parse string \"" + this.text + "\". State is " + this.state);
};
function Ks(t) {
	return new At(t).output();
}
function Ze(t, e, a) {
	Array.isArray(e) && (a.unshift(e), e = null);
	var i = e ? {} : t, r = a.reduce(function(s, o) {
		return $t(o, s), s;
	}, i);
	e && (t[e] = r);
}
function $t(t, e) {
	if (!Array.isArray(t)) {
		e[t] = !0;
		return;
	}
	var a = t.shift();
	if (a === "PARAMETER" && (a = t.shift()), t.length === 1) {
		if (Array.isArray(t[0])) {
			e[a] = {}, $t(t[0], e[a]);
			return;
		}
		e[a] = t[0];
		return;
	}
	if (!t.length) {
		e[a] = !0;
		return;
	}
	if (a === "TOWGS84") {
		e[a] = t;
		return;
	}
	if (a === "AXIS") {
		a in e || (e[a] = []), e[a].push(t);
		return;
	}
	Array.isArray(a) || (e[a] = {});
	var i;
	switch (a) {
		case "UNIT":
		case "PRIMEM":
		case "VERT_DATUM":
			e[a] = {
				name: t[0].toLowerCase(),
				convert: t[1]
			}, t.length === 3 && $t(t[2], e[a]);
			return;
		case "SPHEROID":
		case "ELLIPSOID":
			e[a] = {
				name: t[0],
				a: t[1],
				rf: t[2]
			}, t.length === 4 && $t(t[3], e[a]);
			return;
		case "EDATUM":
		case "ENGINEERINGDATUM":
		case "LOCAL_DATUM":
		case "DATUM":
		case "VERT_CS":
		case "VERTCRS":
		case "VERTICALCRS":
			t[0] = ["name", t[0]], Ze(e, a, t);
			return;
		case "COMPD_CS":
		case "COMPOUNDCRS":
		case "FITTED_CS":
		case "PROJECTEDCRS":
		case "PROJCRS":
		case "GEOGCS":
		case "GEOCCS":
		case "PROJCS":
		case "LOCAL_CS":
		case "GEODCRS":
		case "GEODETICCRS":
		case "GEODETICDATUM":
		case "ENGCRS":
		case "ENGINEERINGCRS":
			t[0] = ["name", t[0]], Ze(e, a, t), e[a].type = a;
			return;
		default:
			for (i = -1; ++i < t.length;) if (!Array.isArray(t[i])) return $t(t, e[a]);
			return Ze(e, a, t);
	}
}
var Xs = .017453292519943295;
function Et(t) {
	return t * Xs;
}
function qi(t) {
	const e = (t.projName || "").toLowerCase().replace(/_/g, " ");
	!t.long0 && t.longc && (e === "albers conic equal area" || e === "lambert azimuthal equal area") && (t.long0 = t.longc), !t.lat_ts && t.lat1 && (e === "stereographic south pole" || e === "polar stereographic (variant b)") ? (t.lat0 = Et(t.lat1 > 0 ? 90 : -90), t.lat_ts = t.lat1, delete t.lat1) : !t.lat_ts && t.lat0 && (e === "polar stereographic" || e === "polar stereographic (variant a)") && (t.lat_ts = t.lat0, t.lat0 = Et(t.lat0 > 0 ? 90 : -90), delete t.lat1);
}
function ri(t) {
	let e = {
		units: null,
		to_meter: void 0
	};
	return typeof t == "string" ? (e.units = t.toLowerCase(), e.units === "metre" && (e.units = "meter"), e.units === "meter" && (e.to_meter = 1)) : t && t.name && (e.units = t.name.toLowerCase(), e.units === "metre" && (e.units = "meter"), e.to_meter = t.conversion_factor), e;
}
function si(t) {
	return typeof t == "object" ? t.value * t.unit.conversion_factor : t;
}
function ni(t, e) {
	t.ellipsoid.radius ? (e.a = t.ellipsoid.radius, e.rf = 0) : (e.a = si(t.ellipsoid.semi_major_axis), t.ellipsoid.inverse_flattening !== void 0 ? e.rf = t.ellipsoid.inverse_flattening : t.ellipsoid.semi_major_axis !== void 0 && t.ellipsoid.semi_minor_axis !== void 0 && (e.rf = e.a / (e.a - si(t.ellipsoid.semi_minor_axis))));
}
function De(t, e = {}) {
	return !t || typeof t != "object" ? t : t.type === "BoundCRS" ? (De(t.source_crs, e), t.transformation && (t.transformation.method && t.transformation.method.name === "NTv2" ? e.nadgrids = t.transformation.parameters[0].value : e.datum_params = t.transformation.parameters.map((a) => a.value)), e) : (Object.keys(t).forEach((a) => {
		const i = t[a];
		if (i !== null) switch (a) {
			case "name":
				if (e.srsCode) break;
				e.name = i, e.srsCode = i;
				break;
			case "type":
				i === "GeographicCRS" ? e.projName = "longlat" : i === "ProjectedCRS" && t.conversion && t.conversion.method && (e.projName = t.conversion.method.name);
				break;
			case "datum":
			case "datum_ensemble":
				i.ellipsoid && (e.ellps = i.ellipsoid.name, ni(i, e)), i.prime_meridian && (e.from_greenwich = i.prime_meridian.longitude * Math.PI / 180);
				break;
			case "ellipsoid":
				e.ellps = i.name, ni(i, e);
				break;
			case "prime_meridian":
				e.long0 = (i.longitude || 0) * Math.PI / 180;
				break;
			case "coordinate_system":
				if (i.axis) {
					if (e.axis = i.axis.map((r) => {
						const s = r.direction;
						if (s === "east") return "e";
						if (s === "north") return "n";
						if (s === "west") return "w";
						if (s === "south") return "s";
						throw new Error(`Unknown axis direction: ${s}`);
					}).join("") + "u", i.unit) {
						const { units: r, to_meter: s } = ri(i.unit);
						e.units = r, e.to_meter = s;
					} else if (i.axis[0] && i.axis[0].unit) {
						const { units: r, to_meter: s } = ri(i.axis[0].unit);
						e.units = r, e.to_meter = s;
					}
				}
				break;
			case "id":
				i.authority && i.code && (e.title = i.authority + ":" + i.code);
				break;
			case "conversion":
				i.method && i.method.name && (e.projName = i.method.name), i.parameters && i.parameters.forEach((r) => {
					const s = r.name.toLowerCase().replace(/\s+/g, "_"), o = r.value;
					r.unit && r.unit.conversion_factor ? e[s] = o * r.unit.conversion_factor : r.unit === "degree" ? e[s] = o * Math.PI / 180 : e[s] = o;
				});
				break;
			case "unit":
				i.name && (e.units = i.name.toLowerCase(), e.units === "metre" && (e.units = "meter")), i.conversion_factor && (e.to_meter = i.conversion_factor);
				break;
			case "base_crs": De(i, e), e.datumCode = i.id ? i.id.authority + "_" + i.id.code : i.name;
		}
	}), e.latitude_of_false_origin !== void 0 && (e.lat0 = e.latitude_of_false_origin), e.longitude_of_false_origin !== void 0 && (e.long0 = e.longitude_of_false_origin), e.latitude_of_standard_parallel !== void 0 && (e.lat0 = e.latitude_of_standard_parallel, e.lat1 = e.latitude_of_standard_parallel), e.latitude_of_1st_standard_parallel !== void 0 && (e.lat1 = e.latitude_of_1st_standard_parallel), e.latitude_of_2nd_standard_parallel !== void 0 && (e.lat2 = e.latitude_of_2nd_standard_parallel), e.latitude_of_projection_centre !== void 0 && (e.lat0 = e.latitude_of_projection_centre), e.longitude_of_projection_centre !== void 0 && (e.longc = e.longitude_of_projection_centre), e.easting_at_false_origin !== void 0 && (e.x0 = e.easting_at_false_origin), e.northing_at_false_origin !== void 0 && (e.y0 = e.northing_at_false_origin), e.latitude_of_natural_origin !== void 0 && (e.lat0 = e.latitude_of_natural_origin), e.longitude_of_natural_origin !== void 0 && (e.long0 = e.longitude_of_natural_origin), e.longitude_of_origin !== void 0 && (e.long0 = e.longitude_of_origin), e.false_easting !== void 0 && (e.x0 = e.false_easting), e.easting_at_projection_centre && (e.x0 = e.easting_at_projection_centre), e.false_northing !== void 0 && (e.y0 = e.false_northing), e.northing_at_projection_centre && (e.y0 = e.northing_at_projection_centre), e.standard_parallel_1 !== void 0 && (e.lat1 = e.standard_parallel_1), e.standard_parallel_2 !== void 0 && (e.lat2 = e.standard_parallel_2), e.scale_factor_at_natural_origin !== void 0 && (e.k0 = e.scale_factor_at_natural_origin), e.scale_factor_at_projection_centre !== void 0 && (e.k0 = e.scale_factor_at_projection_centre), e.scale_factor_on_pseudo_standard_parallel !== void 0 && (e.k0 = e.scale_factor_on_pseudo_standard_parallel), e.azimuth !== void 0 && (e.alpha = e.azimuth), e.azimuth_at_projection_centre !== void 0 && (e.alpha = e.azimuth_at_projection_centre), e.angle_from_rectified_to_skew_grid && (e.rectified_grid_angle = e.angle_from_rectified_to_skew_grid), qi(e), e);
}
var Ys = [
	"PROJECTEDCRS",
	"PROJCRS",
	"GEOGCS",
	"GEOCCS",
	"PROJCS",
	"LOCAL_CS",
	"GEODCRS",
	"GEODETICCRS",
	"GEODETICDATUM",
	"ENGCRS",
	"ENGINEERINGCRS"
];
function Qs(t, e) {
	var a = e[0], i = e[1];
	!(a in t) && i in t && (t[a] = t[i], e.length === 3 && (t[a] = e[2](t[a])));
}
function ki(t) {
	for (var e = Object.keys(t), a = 0, i = e.length; a < i; ++a) {
		var r = e[a];
		Ys.indexOf(r) !== -1 && Js(t[r]), typeof t[r] == "object" && ki(t[r]);
	}
}
function Js(t) {
	if (t.AUTHORITY) {
		var e = Object.keys(t.AUTHORITY)[0];
		e && e in t.AUTHORITY && (t.title = e + ":" + t.AUTHORITY[e]);
	}
	if (t.type === "GEOGCS" ? t.projName = "longlat" : t.type === "LOCAL_CS" ? (t.projName = "identity", t.local = !0) : typeof t.PROJECTION == "object" ? t.projName = Object.keys(t.PROJECTION)[0] : t.projName = t.PROJECTION, t.AXIS) {
		for (var a = "", i = 0, r = t.AXIS.length; i < r; ++i) {
			var s = [t.AXIS[i][0].toLowerCase(), t.AXIS[i][1].toLowerCase()];
			s[0].indexOf("north") !== -1 || (s[0] === "y" || s[0] === "lat") && s[1] === "north" ? a += "n" : s[0].indexOf("south") !== -1 || (s[0] === "y" || s[0] === "lat") && s[1] === "south" ? a += "s" : s[0].indexOf("east") !== -1 || (s[0] === "x" || s[0] === "lon") && s[1] === "east" ? a += "e" : (s[0].indexOf("west") !== -1 || (s[0] === "x" || s[0] === "lon") && s[1] === "west") && (a += "w");
		}
		a.length === 2 && (a += "u"), a.length === 3 && (t.axis = a);
	}
	t.UNIT && (t.units = t.UNIT.name.toLowerCase(), t.units === "metre" && (t.units = "meter"), t.UNIT.convert && (t.type === "GEOGCS" ? t.DATUM && t.DATUM.SPHEROID && (t.to_meter = t.UNIT.convert * t.DATUM.SPHEROID.a) : t.to_meter = t.UNIT.convert));
	var o = t.GEOGCS;
	t.type === "GEOGCS" && (o = t), o && (o.DATUM ? t.datumCode = o.DATUM.name.toLowerCase() : t.datumCode = o.name.toLowerCase(), t.datumCode.slice(0, 2) === "d_" && (t.datumCode = t.datumCode.slice(2)), t.datumCode === "new_zealand_1949" && (t.datumCode = "nzgd49"), (t.datumCode === "wgs_1984" || t.datumCode === "world_geodetic_system_1984") && (t.PROJECTION === "Mercator_Auxiliary_Sphere" && (t.sphere = !0), t.datumCode = "wgs84"), t.datumCode === "belge_1972" && (t.datumCode = "rnb72"), o.DATUM && o.DATUM.SPHEROID && (t.ellps = o.DATUM.SPHEROID.name.replace("_19", "").replace(/[Cc]larke\_18/, "clrk"), t.ellps.toLowerCase().slice(0, 13) === "international" && (t.ellps = "intl"), t.a = o.DATUM.SPHEROID.a, t.rf = parseFloat(o.DATUM.SPHEROID.rf, 10)), o.DATUM && o.DATUM.TOWGS84 && (t.datum_params = o.DATUM.TOWGS84), ~t.datumCode.indexOf("osgb_1936") && (t.datumCode = "osgb36"), ~t.datumCode.indexOf("osni_1952") && (t.datumCode = "osni52"), (~t.datumCode.indexOf("tm65") || ~t.datumCode.indexOf("geodetic_datum_of_1965")) && (t.datumCode = "ire65"), t.datumCode === "ch1903+" && (t.datumCode = "ch1903"), ~t.datumCode.indexOf("israel") && (t.datumCode = "isr93")), t.b && !isFinite(t.b) && (t.b = t.a), t.rectified_grid_angle && (t.rectified_grid_angle = Et(t.rectified_grid_angle));
	function n(c) {
		return c * (t.to_meter || 1);
	}
	var h = function(c) {
		return Qs(t, c);
	};
	[
		["standard_parallel_1", "Standard_Parallel_1"],
		["standard_parallel_1", "Latitude of 1st standard parallel"],
		["standard_parallel_2", "Standard_Parallel_2"],
		["standard_parallel_2", "Latitude of 2nd standard parallel"],
		["false_easting", "False_Easting"],
		["false_easting", "False easting"],
		["false-easting", "Easting at false origin"],
		["false_northing", "False_Northing"],
		["false_northing", "False northing"],
		["false_northing", "Northing at false origin"],
		["central_meridian", "Central_Meridian"],
		["central_meridian", "Longitude of natural origin"],
		["central_meridian", "Longitude of false origin"],
		["latitude_of_origin", "Latitude_Of_Origin"],
		["latitude_of_origin", "Central_Parallel"],
		["latitude_of_origin", "Latitude of natural origin"],
		["latitude_of_origin", "Latitude of false origin"],
		["scale_factor", "Scale_Factor"],
		["k0", "scale_factor"],
		["latitude_of_center", "Latitude_Of_Center"],
		["latitude_of_center", "Latitude_of_center"],
		[
			"lat0",
			"latitude_of_center",
			Et
		],
		["longitude_of_center", "Longitude_Of_Center"],
		["longitude_of_center", "Longitude_of_center"],
		[
			"longc",
			"longitude_of_center",
			Et
		],
		[
			"x0",
			"false_easting",
			n
		],
		[
			"y0",
			"false_northing",
			n
		],
		[
			"long0",
			"central_meridian",
			Et
		],
		[
			"lat0",
			"latitude_of_origin",
			Et
		],
		[
			"lat0",
			"standard_parallel_1",
			Et
		],
		[
			"lat1",
			"standard_parallel_1",
			Et
		],
		[
			"lat2",
			"standard_parallel_2",
			Et
		],
		["azimuth", "Azimuth"],
		[
			"alpha",
			"azimuth",
			Et
		],
		["srsCode", "name"]
	].forEach(h), qi(t);
}
function va(t) {
	if (typeof t == "object") return De(t);
	const e = js(t);
	var a = zs(t);
	if (e === "WKT2") return De($s(a));
	var i = a[0], r = {};
	return $t(a, r), ki(r), r[i];
}
function ut(t) {
	var e = this;
	if (arguments.length === 2) {
		var a = arguments[1];
		typeof a == "string" ? a.charAt(0) === "+" ? ut[t] = da(arguments[1]) : ut[t] = va(arguments[1]) : ut[t] = a;
	} else if (arguments.length === 1) {
		if (Array.isArray(t)) return t.map(function(i) {
			return Array.isArray(i) ? ut.apply(e, i) : ut(i);
		});
		if (typeof t == "string") {
			if (t in ut) return ut[t];
		} else "EPSG" in t ? ut["EPSG:" + t.EPSG] = t : "ESRI" in t ? ut["ESRI:" + t.ESRI] = t : "IAU2000" in t ? ut["IAU2000:" + t.IAU2000] = t : console.log(t);
		return;
	}
}
Cs(ut);
function Zs(t) {
	return typeof t == "string";
}
function tn(t) {
	return t in ut;
}
function en(t) {
	return t.indexOf("+") !== 0 && t.indexOf("[") !== -1 || typeof t == "object" && !("srsCode" in t);
}
var an = [
	"3857",
	"900913",
	"3785",
	"102113"
];
function rn(t) {
	var e = Ot(t, "authority");
	if (e) {
		var a = Ot(e, "epsg");
		return a && an.indexOf(a) > -1;
	}
}
function sn(t) {
	var e = Ot(t, "extension");
	if (e) return Ot(e, "proj4");
}
function nn(t) {
	return t[0] === "+";
}
function on(t) {
	if (Zs(t)) {
		if (tn(t)) return ut[t];
		if (en(t)) {
			var e = va(t);
			if (rn(e)) return ut["EPSG:3857"];
			var a = sn(e);
			return a ? da(a) : e;
		}
		if (nn(t)) return da(t);
	} else return "projName" in t ? t : va(t);
}
function oi(t, e) {
	t = t || {};
	var a, i;
	if (!e) return t;
	for (i in e) a = e[i], a !== void 0 && (t[i] = a);
	return t;
}
function pt(t, e, a) {
	var i = t * e;
	return a / Math.sqrt(1 - i * i);
}
function _e(t) {
	return t < 0 ? -1 : 1;
}
function D(t) {
	return Math.abs(t) <= 3.14159265359 ? t : t - _e(t) * fe;
}
function wt(t, e, a) {
	var i = t * a, r = .5 * t;
	return i = Math.pow((1 - i) / (1 + i), r), Math.tan(.5 * (G - e)) / i;
}
function ce(t, e) {
	for (var a = .5 * t, i, r, s = G - 2 * Math.atan(e), o = 0; o <= 15; o++) if (i = t * Math.sin(s), r = G - 2 * Math.atan(e * Math.pow((1 - i) / (1 + i), a)) - s, s += r, Math.abs(r) <= 1e-10) return s;
	return -9999;
}
function hn() {
	var t = this.b / this.a;
	this.es = 1 - t * t, "x0" in this || (this.x0 = 0), "y0" in this || (this.y0 = 0), this.e = Math.sqrt(this.es), this.lat_ts ? this.sphere ? this.k0 = Math.cos(this.lat_ts) : this.k0 = pt(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) : this.k0 || (this.k ? this.k0 = this.k : this.k0 = 1);
}
function fn(t) {
	var e = t.x, a = t.y;
	if (a * 57.29577951308232 > 90 && a * 57.29577951308232 < -90 && e * 57.29577951308232 > 180 && e * 57.29577951308232 < -180) return null;
	var i, r;
	if (Math.abs(Math.abs(a) - G) <= 1e-10) return null;
	if (this.sphere) i = this.x0 + this.a * this.k0 * D(e - this.long0), r = this.y0 + this.a * this.k0 * Math.log(Math.tan(J + .5 * a));
	else {
		var s = Math.sin(a), o = wt(this.e, a, s);
		i = this.x0 + this.a * this.k0 * D(e - this.long0), r = this.y0 - this.a * this.k0 * Math.log(o);
	}
	return t.x = i, t.y = r, t;
}
function ln(t) {
	var e = t.x - this.x0, a = t.y - this.y0, i, r;
	if (this.sphere) r = G - 2 * Math.atan(Math.exp(-a / (this.a * this.k0)));
	else {
		var s = Math.exp(-a / (this.a * this.k0));
		if (r = ce(this.e, s), r === -9999) return null;
	}
	return i = D(this.long0 + e / (this.a * this.k0)), t.x = i, t.y = r, t;
}
function _n() {}
function hi(t) {
	return t;
}
var gn = [{
	init: hn,
	forward: fn,
	inverse: ln,
	names: [
		"Mercator",
		"Popular Visualisation Pseudo Mercator",
		"Mercator_1SP",
		"Mercator_Auxiliary_Sphere",
		"Mercator_Variant_A",
		"merc"
	]
}, {
	init: _n,
	forward: hi,
	inverse: hi,
	names: ["longlat", "identity"]
}], Bt = {}, jt = [];
function $i(t, e) {
	var a = jt.length;
	return t.names ? (jt[a] = t, t.names.forEach(function(i) {
		Bt[i.toLowerCase()] = a;
	}), this) : (console.log(e), !0);
}
function ji(t) {
	return t.replace(/[-\(\)\s]+/g, " ").trim().replace(/ /g, "_");
}
function yn(t) {
	if (!t) return !1;
	var e = t.toLowerCase();
	if (typeof Bt[e] < "u" && jt[Bt[e]] || (e = ji(e), e in Bt && jt[Bt[e]])) return jt[Bt[e]];
}
function mn() {
	gn.forEach($i);
}
var Mn = {
	start: mn,
	add: $i,
	get: yn
}, zi = {
	MERIT: {
		a: 6378137,
		rf: 298.257,
		ellipseName: "MERIT 1983"
	},
	SGS85: {
		a: 6378136,
		rf: 298.257,
		ellipseName: "Soviet Geodetic System 85"
	},
	GRS80: {
		a: 6378137,
		rf: 298.257222101,
		ellipseName: "GRS 1980(IUGG, 1980)"
	},
	IAU76: {
		a: 6378140,
		rf: 298.257,
		ellipseName: "IAU 1976"
	},
	airy: {
		a: 6377563.396,
		b: 6356256.91,
		ellipseName: "Airy 1830"
	},
	APL4: {
		a: 6378137,
		rf: 298.25,
		ellipseName: "Appl. Physics. 1965"
	},
	NWL9D: {
		a: 6378145,
		rf: 298.25,
		ellipseName: "Naval Weapons Lab., 1965"
	},
	mod_airy: {
		a: 6377340.189,
		b: 6356034.446,
		ellipseName: "Modified Airy"
	},
	andrae: {
		a: 6377104.43,
		rf: 300,
		ellipseName: "Andrae 1876 (Den., Iclnd.)"
	},
	aust_SA: {
		a: 6378160,
		rf: 298.25,
		ellipseName: "Australian Natl & S. Amer. 1969"
	},
	GRS67: {
		a: 6378160,
		rf: 298.247167427,
		ellipseName: "GRS 67(IUGG 1967)"
	},
	bessel: {
		a: 6377397.155,
		rf: 299.1528128,
		ellipseName: "Bessel 1841"
	},
	bess_nam: {
		a: 6377483.865,
		rf: 299.1528128,
		ellipseName: "Bessel 1841 (Namibia)"
	},
	clrk66: {
		a: 6378206.4,
		b: 6356583.8,
		ellipseName: "Clarke 1866"
	},
	clrk80: {
		a: 6378249.145,
		rf: 293.4663,
		ellipseName: "Clarke 1880 mod."
	},
	clrk80ign: {
		a: 6378249.2,
		b: 6356515,
		rf: 293.4660213,
		ellipseName: "Clarke 1880 (IGN)"
	},
	clrk58: {
		a: 6378293.645208759,
		rf: 294.2606763692654,
		ellipseName: "Clarke 1858"
	},
	CPM: {
		a: 6375738.7,
		rf: 334.29,
		ellipseName: "Comm. des Poids et Mesures 1799"
	},
	delmbr: {
		a: 6376428,
		rf: 311.5,
		ellipseName: "Delambre 1810 (Belgium)"
	},
	engelis: {
		a: 6378136.05,
		rf: 298.2566,
		ellipseName: "Engelis 1985"
	},
	evrst30: {
		a: 6377276.345,
		rf: 300.8017,
		ellipseName: "Everest 1830"
	},
	evrst48: {
		a: 6377304.063,
		rf: 300.8017,
		ellipseName: "Everest 1948"
	},
	evrst56: {
		a: 6377301.243,
		rf: 300.8017,
		ellipseName: "Everest 1956"
	},
	evrst69: {
		a: 6377295.664,
		rf: 300.8017,
		ellipseName: "Everest 1969"
	},
	evrstSS: {
		a: 6377298.556,
		rf: 300.8017,
		ellipseName: "Everest (Sabah & Sarawak)"
	},
	fschr60: {
		a: 6378166,
		rf: 298.3,
		ellipseName: "Fischer (Mercury Datum) 1960"
	},
	fschr60m: {
		a: 6378155,
		rf: 298.3,
		ellipseName: "Fischer 1960"
	},
	fschr68: {
		a: 6378150,
		rf: 298.3,
		ellipseName: "Fischer 1968"
	},
	helmert: {
		a: 6378200,
		rf: 298.3,
		ellipseName: "Helmert 1906"
	},
	hough: {
		a: 6378270,
		rf: 297,
		ellipseName: "Hough"
	},
	intl: {
		a: 6378388,
		rf: 297,
		ellipseName: "International 1909 (Hayford)"
	},
	kaula: {
		a: 6378163,
		rf: 298.24,
		ellipseName: "Kaula 1961"
	},
	lerch: {
		a: 6378139,
		rf: 298.257,
		ellipseName: "Lerch 1979"
	},
	mprts: {
		a: 6397300,
		rf: 191,
		ellipseName: "Maupertius 1738"
	},
	new_intl: {
		a: 6378157.5,
		b: 6356772.2,
		ellipseName: "New International 1967"
	},
	plessis: {
		a: 6376523,
		rf: 6355863,
		ellipseName: "Plessis 1817 (France)"
	},
	krass: {
		a: 6378245,
		rf: 298.3,
		ellipseName: "Krassovsky, 1942"
	},
	SEasia: {
		a: 6378155,
		b: 6356773.3205,
		ellipseName: "Southeast Asia"
	},
	walbeck: {
		a: 6376896,
		b: 6355834.8467,
		ellipseName: "Walbeck"
	},
	WGS60: {
		a: 6378165,
		rf: 298.3,
		ellipseName: "WGS 60"
	},
	WGS66: {
		a: 6378145,
		rf: 298.25,
		ellipseName: "WGS 66"
	},
	WGS7: {
		a: 6378135,
		rf: 298.26,
		ellipseName: "WGS 72"
	},
	WGS84: {
		a: 6378137,
		rf: 298.257223563,
		ellipseName: "WGS 84"
	},
	sphere: {
		a: 6370997,
		b: 6370997,
		ellipseName: "Normal Sphere (r=6370997)"
	}
};
const En = zi.WGS84;
function Sn(t, e, a, i) {
	var r = t * t, s = e * e, o = (r - s) / r, n = 0;
	i ? (t *= 1 - o * (Ls + o * (Ds + o * Us)), r = t * t, o = 0) : n = Math.sqrt(o);
	var h = (r - s) / s;
	return {
		es: o,
		e: n,
		ep2: h
	};
}
function wn(t, e, a, i, r) {
	if (!t) {
		var s = Ot(zi, i);
		s || (s = En), t = s.a, e = s.b, a = s.rf;
	}
	return a && !e && (e = (1 - 1 / a) * t), (a === 0 || Math.abs(t - e) < 1e-10) && (r = !0, e = t), {
		a: t,
		b: e,
		rf: a,
		sphere: r
	};
}
var Ge = {
	wgs84: {
		towgs84: "0,0,0",
		ellipse: "WGS84",
		datumName: "WGS84"
	},
	ch1903: {
		towgs84: "674.374,15.056,405.346",
		ellipse: "bessel",
		datumName: "swiss"
	},
	ggrs87: {
		towgs84: "-199.87,74.79,246.62",
		ellipse: "GRS80",
		datumName: "Greek_Geodetic_Reference_System_1987"
	},
	nad83: {
		towgs84: "0,0,0",
		ellipse: "GRS80",
		datumName: "North_American_Datum_1983"
	},
	nad27: {
		nadgrids: "@conus,@alaska,@ntv2_0.gsb,@ntv1_can.dat",
		ellipse: "clrk66",
		datumName: "North_American_Datum_1927"
	},
	potsdam: {
		towgs84: "598.1,73.7,418.2,0.202,0.045,-2.455,6.7",
		ellipse: "bessel",
		datumName: "Potsdam Rauenberg 1950 DHDN"
	},
	carthage: {
		towgs84: "-263.0,6.0,431.0",
		ellipse: "clark80",
		datumName: "Carthage 1934 Tunisia"
	},
	hermannskogel: {
		towgs84: "577.326,90.129,463.919,5.137,1.474,5.297,2.4232",
		ellipse: "bessel",
		datumName: "Hermannskogel"
	},
	mgi: {
		towgs84: "577.326,90.129,463.919,5.137,1.474,5.297,2.4232",
		ellipse: "bessel",
		datumName: "Militar-Geographische Institut"
	},
	osni52: {
		towgs84: "482.530,-130.596,564.557,-1.042,-0.214,-0.631,8.15",
		ellipse: "airy",
		datumName: "Irish National"
	},
	ire65: {
		towgs84: "482.530,-130.596,564.557,-1.042,-0.214,-0.631,8.15",
		ellipse: "mod_airy",
		datumName: "Ireland 1965"
	},
	rassadiran: {
		towgs84: "-133.63,-157.5,-158.62",
		ellipse: "intl",
		datumName: "Rassadiran"
	},
	nzgd49: {
		towgs84: "59.47,-5.04,187.44,0.47,-0.1,1.024,-4.5993",
		ellipse: "intl",
		datumName: "New Zealand Geodetic Datum 1949"
	},
	osgb36: {
		towgs84: "446.448,-125.157,542.060,0.1502,0.2470,0.8421,-20.4894",
		ellipse: "airy",
		datumName: "Ordnance Survey of Great Britain 1936"
	},
	s_jtsk: {
		towgs84: "589,76,480",
		ellipse: "bessel",
		datumName: "S-JTSK (Ferro)"
	},
	beduaram: {
		towgs84: "-106,-87,188",
		ellipse: "clrk80",
		datumName: "Beduaram"
	},
	gunung_segara: {
		towgs84: "-403,684,41",
		ellipse: "bessel",
		datumName: "Gunung Segara Jakarta"
	},
	rnb72: {
		towgs84: "106.869,-52.2978,103.724,-0.33657,0.456955,-1.84218,1",
		ellipse: "intl",
		datumName: "Reseau National Belge 1972"
	},
	EPSG_5451: { towgs84: "6.41,-49.05,-11.28,1.5657,0.5242,6.9718,-5.7649" },
	IGNF_LURESG: { towgs84: "-192.986,13.673,-39.309,-0.4099,-2.9332,2.6881,0.43" },
	EPSG_4614: { towgs84: "-119.4248,-303.65872,-11.00061,1.164298,0.174458,1.096259,3.657065" },
	EPSG_4615: { towgs84: "-494.088,-312.129,279.877,-1.423,-1.013,1.59,-0.748" },
	ESRI_37241: { towgs84: "-76.822,257.457,-12.817,2.136,-0.033,-2.392,-0.031" },
	ESRI_37249: { towgs84: "-440.296,58.548,296.265,1.128,10.202,4.559,-0.438" },
	ESRI_37245: { towgs84: "-511.151,-181.269,139.609,1.05,2.703,1.798,3.071" },
	EPSG_4178: { towgs84: "24.9,-126.4,-93.2,-0.063,-0.247,-0.041,1.01" },
	EPSG_4622: { towgs84: "-472.29,-5.63,-304.12,0.4362,-0.8374,0.2563,1.8984" },
	EPSG_4625: { towgs84: "126.93,547.94,130.41,-2.7867,5.1612,-0.8584,13.8227" },
	EPSG_5252: { towgs84: "0.023,0.036,-0.068,0.00176,0.00912,-0.01136,0.00439" },
	EPSG_4314: { towgs84: "597.1,71.4,412.1,0.894,0.068,-1.563,7.58" },
	EPSG_4282: { towgs84: "-178.3,-316.7,-131.5,5.278,6.077,10.979,19.166" },
	EPSG_4231: { towgs84: "-83.11,-97.38,-117.22,0.0276,-0.2167,0.2147,0.1218" },
	EPSG_4274: { towgs84: "-230.994,102.591,25.199,0.633,-0.239,0.9,1.95" },
	EPSG_4134: { towgs84: "-180.624,-225.516,173.919,-0.81,-1.898,8.336,16.71006" },
	EPSG_4254: { towgs84: "18.38,192.45,96.82,0.056,-0.142,-0.2,-0.0013" },
	EPSG_4159: { towgs84: "-194.513,-63.978,-25.759,-3.4027,3.756,-3.352,-0.9175" },
	EPSG_4687: { towgs84: "0.072,-0.507,-0.245,0.0183,-0.0003,0.007,-0.0093" },
	EPSG_4227: { towgs84: "-83.58,-397.54,458.78,-17.595,-2.847,4.256,3.225" },
	EPSG_4746: { towgs84: "599.4,72.4,419.2,-0.062,-0.022,-2.723,6.46" },
	EPSG_4745: { towgs84: "612.4,77,440.2,-0.054,0.057,-2.797,2.55" },
	EPSG_6311: { towgs84: "8.846,-4.394,-1.122,-0.00237,-0.146528,0.130428,0.783926" },
	EPSG_4289: { towgs84: "565.7381,50.4018,465.2904,-1.91514,1.60363,-9.09546,4.07244" },
	EPSG_4230: { towgs84: "-68.863,-134.888,-111.49,-0.53,-0.14,0.57,-3.4" },
	EPSG_4154: { towgs84: "-123.02,-158.95,-168.47" },
	EPSG_4156: { towgs84: "570.8,85.7,462.8,4.998,1.587,5.261,3.56" },
	EPSG_4299: { towgs84: "482.5,-130.6,564.6,-1.042,-0.214,-0.631,8.15" },
	EPSG_4179: { towgs84: "33.4,-146.6,-76.3,-0.359,-0.053,0.844,-0.84" },
	EPSG_4313: { towgs84: "-106.8686,52.2978,-103.7239,0.3366,-0.457,1.8422,-1.2747" },
	EPSG_4194: { towgs84: "163.511,127.533,-159.789" },
	EPSG_4195: { towgs84: "105,326,-102.5" },
	EPSG_4196: { towgs84: "-45,417,-3.5" },
	EPSG_4611: { towgs84: "-162.619,-276.959,-161.764,0.067753,-2.243649,-1.158827,-1.094246" },
	EPSG_4633: { towgs84: "137.092,131.66,91.475,-1.9436,-11.5993,-4.3321,-7.4824" },
	EPSG_4641: { towgs84: "-408.809,366.856,-412.987,1.8842,-0.5308,2.1655,-121.0993" },
	EPSG_4643: { towgs84: "-480.26,-438.32,-643.429,16.3119,20.1721,-4.0349,-111.7002" },
	EPSG_4300: { towgs84: "482.5,-130.6,564.6,-1.042,-0.214,-0.631,8.15" },
	EPSG_4188: { towgs84: "482.5,-130.6,564.6,-1.042,-0.214,-0.631,8.15" },
	EPSG_4660: { towgs84: "982.6087,552.753,-540.873,32.39344,-153.25684,-96.2266,16.805" },
	EPSG_4662: { towgs84: "97.295,-263.247,310.882,-1.5999,0.8386,3.1409,13.3259" },
	EPSG_3906: { towgs84: "577.88891,165.22205,391.18289,4.9145,-0.94729,-13.05098,7.78664" },
	EPSG_4307: { towgs84: "-209.3622,-87.8162,404.6198,0.0046,3.4784,0.5805,-1.4547" },
	EPSG_6892: { towgs84: "-76.269,-16.683,68.562,-6.275,10.536,-4.286,-13.686" },
	EPSG_4690: { towgs84: "221.597,152.441,176.523,2.403,1.3893,0.884,11.4648" },
	EPSG_4691: { towgs84: "218.769,150.75,176.75,3.5231,2.0037,1.288,10.9817" },
	EPSG_4629: { towgs84: "72.51,345.411,79.241,-1.5862,-0.8826,-0.5495,1.3653" },
	EPSG_4630: { towgs84: "165.804,216.213,180.26,-0.6251,-0.4515,-0.0721,7.4111" },
	EPSG_4692: { towgs84: "217.109,86.452,23.711,0.0183,-0.0003,0.007,-0.0093" },
	EPSG_9333: { towgs84: "0,0,0,-8.393,0.749,-10.276,0" },
	EPSG_9059: { towgs84: "0,0,0" },
	EPSG_4312: { towgs84: "601.705,84.263,485.227,4.7354,1.3145,5.393,-2.3887" },
	EPSG_4123: { towgs84: "-96.062,-82.428,-121.753,4.801,0.345,-1.376,1.496" },
	EPSG_4309: { towgs84: "-124.45,183.74,44.64,-0.4384,0.5446,-0.9706,-2.1365" },
	ESRI_104106: { towgs84: "-283.088,-70.693,117.445,-1.157,0.059,-0.652,-4.058" },
	EPSG_4281: { towgs84: "-219.247,-73.802,269.529" },
	EPSG_4322: { towgs84: "0,0,4.5" },
	EPSG_4324: { towgs84: "0,0,1.9" },
	EPSG_4284: { towgs84: "43.822,-108.842,-119.585,1.455,-0.761,0.737,0.549" },
	EPSG_4277: { towgs84: "446.448,-125.157,542.06,0.15,0.247,0.842,-20.489" },
	EPSG_4207: { towgs84: "-282.1,-72.2,120,-1.529,0.145,-0.89,-4.46" },
	EPSG_4688: { towgs84: "347.175,1077.618,2623.677,33.9058,-70.6776,9.4013,186.0647" },
	EPSG_4689: { towgs84: "410.793,54.542,80.501,-2.5596,-2.3517,-0.6594,17.3218" },
	EPSG_4720: { towgs84: "0,0,4.5" },
	EPSG_4273: { towgs84: "278.3,93,474.5,7.889,0.05,-6.61,6.21" },
	EPSG_4240: { towgs84: "204.64,834.74,293.8" },
	EPSG_4817: { towgs84: "278.3,93,474.5,7.889,0.05,-6.61,6.21" },
	ESRI_104131: { towgs84: "426.62,142.62,460.09,4.98,4.49,-12.42,-17.1" },
	EPSG_4265: { towgs84: "-104.1,-49.1,-9.9,0.971,-2.917,0.714,-11.68" },
	EPSG_4263: { towgs84: "-111.92,-87.85,114.5,1.875,0.202,0.219,0.032" },
	EPSG_4298: { towgs84: "-689.5937,623.84046,-65.93566,-0.02331,1.17094,-0.80054,5.88536" },
	EPSG_4270: { towgs84: "-253.4392,-148.452,386.5267,0.15605,0.43,-0.1013,-0.0424" },
	EPSG_4229: { towgs84: "-121.8,98.1,-10.7" },
	EPSG_4220: { towgs84: "-55.5,-348,-229.2" },
	EPSG_4214: { towgs84: "12.646,-155.176,-80.863" },
	EPSG_4232: { towgs84: "-345,3,223" },
	EPSG_4238: { towgs84: "-1.977,-13.06,-9.993,0.364,0.254,0.689,-1.037" },
	EPSG_4168: { towgs84: "-170,33,326" },
	EPSG_4131: { towgs84: "199,931,318.9" },
	EPSG_4152: { towgs84: "-0.9102,2.0141,0.5602,0.029039,0.010065,0.010101,0" },
	EPSG_5228: { towgs84: "572.213,85.334,461.94,4.9732,1.529,5.2484,3.5378" },
	EPSG_8351: { towgs84: "485.021,169.465,483.839,7.786342,4.397554,4.102655,0" },
	EPSG_4683: { towgs84: "-127.62,-67.24,-47.04,-3.068,4.903,1.578,-1.06" },
	EPSG_4133: { towgs84: "0,0,0" },
	EPSG_7373: { towgs84: "0.819,-0.5762,-1.6446,-0.00378,-0.03317,0.00318,0.0693" },
	EPSG_9075: { towgs84: "-0.9102,2.0141,0.5602,0.029039,0.010065,0.010101,0" },
	EPSG_9072: { towgs84: "-0.9102,2.0141,0.5602,0.029039,0.010065,0.010101,0" },
	EPSG_9294: { towgs84: "1.16835,-1.42001,-2.24431,-0.00822,-0.05508,0.01818,0.23388" },
	EPSG_4212: { towgs84: "-267.434,173.496,181.814,-13.4704,8.7154,7.3926,14.7492" },
	EPSG_4191: { towgs84: "-44.183,-0.58,-38.489,2.3867,2.7072,-3.5196,-8.2703" },
	EPSG_4237: { towgs84: "52.684,-71.194,-13.975,-0.312,-0.1063,-0.3729,1.0191" },
	EPSG_4740: { towgs84: "-1.08,-0.27,-0.9" },
	EPSG_4124: { towgs84: "419.3836,99.3335,591.3451,0.850389,1.817277,-7.862238,-0.99496" },
	EPSG_5681: { towgs84: "584.9636,107.7175,413.8067,1.1155,0.2824,-3.1384,7.9922" },
	EPSG_4141: { towgs84: "23.772,17.49,17.859,-0.3132,-1.85274,1.67299,-5.4262" },
	EPSG_4204: { towgs84: "-85.645,-273.077,-79.708,2.289,-1.421,2.532,3.194" },
	EPSG_4319: { towgs84: "226.702,-193.337,-35.371,-2.229,-4.391,9.238,0.9798" },
	EPSG_4200: { towgs84: "24.82,-131.21,-82.66" },
	EPSG_4130: { towgs84: "0,0,0" },
	EPSG_4127: { towgs84: "-82.875,-57.097,-156.768,-2.158,1.524,-0.982,-0.359" },
	EPSG_4149: { towgs84: "674.374,15.056,405.346" },
	EPSG_4617: { towgs84: "-0.991,1.9072,0.5129,1.25033e-7,4.6785e-8,5.6529e-8,0" },
	EPSG_4663: { towgs84: "-210.502,-66.902,-48.476,2.094,-15.067,-5.817,0.485" },
	EPSG_4664: { towgs84: "-211.939,137.626,58.3,-0.089,0.251,0.079,0.384" },
	EPSG_4665: { towgs84: "-105.854,165.589,-38.312,-0.003,-0.026,0.024,-0.048" },
	EPSG_4666: { towgs84: "631.392,-66.551,481.442,1.09,-4.445,-4.487,-4.43" },
	EPSG_4756: { towgs84: "-192.873,-39.382,-111.202,-0.00205,-0.0005,0.00335,0.0188" },
	EPSG_4723: { towgs84: "-179.483,-69.379,-27.584,-7.862,8.163,6.042,-13.925" },
	EPSG_4726: { towgs84: "8.853,-52.644,180.304,-0.393,-2.323,2.96,-24.081" },
	EPSG_4267: { towgs84: "-8.0,160.0,176.0" },
	EPSG_5365: { towgs84: "-0.16959,0.35312,0.51846,0.03385,-0.16325,0.03446,0.03693" },
	EPSG_4218: { towgs84: "304.5,306.5,-318.1" },
	EPSG_4242: { towgs84: "-33.722,153.789,94.959,-8.581,-4.478,4.54,8.95" },
	EPSG_4216: { towgs84: "-292.295,248.758,429.447,4.9971,2.99,6.6906,1.0289" },
	ESRI_104105: { towgs84: "631.392,-66.551,481.442,1.09,-4.445,-4.487,-4.43" },
	ESRI_104129: { towgs84: "0,0,0" },
	EPSG_4673: { towgs84: "174.05,-25.49,112.57" },
	EPSG_4202: { towgs84: "-124,-60,154" },
	EPSG_4203: { towgs84: "-117.763,-51.51,139.061,0.292,0.443,0.277,-0.191" },
	EPSG_3819: { towgs84: "595.48,121.69,515.35,4.115,-2.9383,0.853,-3.408" },
	EPSG_8694: { towgs84: "-93.799,-132.737,-219.073,-1.844,0.648,-6.37,-0.169" },
	EPSG_4145: { towgs84: "275.57,676.78,229.6" },
	EPSG_4283: { towgs84: "61.55,-10.87,-40.19,39.4924,32.7221,32.8979,-9.994" },
	EPSG_4317: { towgs84: "2.3287,-147.0425,-92.0802,-0.3092483,0.32482185,0.49729934,5.68906266" },
	EPSG_4272: { towgs84: "59.47,-5.04,187.44,0.47,-0.1,1.024,-4.5993" },
	EPSG_4248: { towgs84: "-307.7,265.3,-363.5" },
	EPSG_5561: { towgs84: "24,-121,-76" },
	EPSG_5233: { towgs84: "-0.293,766.95,87.713,0.195704,1.695068,3.473016,-0.039338" },
	ESRI_104130: { towgs84: "-86,-98,-119" },
	ESRI_104102: { towgs84: "682,-203,480" },
	ESRI_37207: { towgs84: "7,-10,-26" },
	EPSG_4675: { towgs84: "59.935,118.4,-10.871" },
	ESRI_104109: { towgs84: "-89.121,-348.182,260.871" },
	ESRI_104112: { towgs84: "-185.583,-230.096,281.361" },
	ESRI_104113: { towgs84: "25.1,-275.6,222.6" },
	IGNF_WGS72G: { towgs84: "0,12,6" },
	IGNF_NTFG: { towgs84: "-168,-60,320" },
	IGNF_EFATE57G: { towgs84: "-127,-769,472" },
	IGNF_PGP50G: { towgs84: "324.8,153.6,172.1" },
	IGNF_REUN47G: { towgs84: "94,-948,-1262" },
	IGNF_CSG67G: { towgs84: "-186,230,110" },
	IGNF_GUAD48G: { towgs84: "-467,-16,-300" },
	IGNF_TAHI51G: { towgs84: "162,117,154" },
	IGNF_TAHAAG: { towgs84: "65,342,77" },
	IGNF_NUKU72G: { towgs84: "84,274,65" },
	IGNF_PETRELS72G: { towgs84: "365,194,166" },
	IGNF_WALL78G: { towgs84: "253,-133,-127" },
	IGNF_MAYO50G: { towgs84: "-382,-59,-262" },
	IGNF_TANNAG: { towgs84: "-139,-967,436" },
	IGNF_IGN72G: { towgs84: "-13,-348,292" },
	IGNF_ATIGG: { towgs84: "1118,23,66" },
	IGNF_FANGA84G: { towgs84: "150.57,158.33,118.32" },
	IGNF_RUSAT84G: { towgs84: "202.13,174.6,-15.74" },
	IGNF_KAUE70G: { towgs84: "126.74,300.1,-75.49" },
	IGNF_MOP90G: { towgs84: "-10.8,-1.8,12.77" },
	IGNF_MHPF67G: { towgs84: "338.08,212.58,-296.17" },
	IGNF_TAHI79G: { towgs84: "160.61,116.05,153.69" },
	IGNF_ANAA92G: { towgs84: "1.5,3.84,4.81" },
	IGNF_MARQUI72G: { towgs84: "330.91,-13.92,58.56" },
	IGNF_APAT86G: { towgs84: "143.6,197.82,74.05" },
	IGNF_TUBU69G: { towgs84: "237.17,171.61,-77.84" },
	IGNF_STPM50G: { towgs84: "11.363,424.148,373.13" },
	EPSG_4150: { towgs84: "674.374,15.056,405.346" },
	EPSG_4754: { towgs84: "-208.4058,-109.8777,-2.5764" },
	ESRI_104101: { towgs84: "374,150,588" },
	EPSG_4693: { towgs84: "0,-0.15,0.68" },
	EPSG_6207: { towgs84: "293.17,726.18,245.36" },
	EPSG_4153: { towgs84: "-133.63,-157.5,-158.62" },
	EPSG_4132: { towgs84: "-241.54,-163.64,396.06" },
	EPSG_4221: { towgs84: "-154.5,150.7,100.4" },
	EPSG_4266: { towgs84: "-80.7,-132.5,41.1" },
	EPSG_4193: { towgs84: "-70.9,-151.8,-41.4" },
	EPSG_5340: { towgs84: "-0.41,0.46,-0.35" },
	EPSG_4246: { towgs84: "-294.7,-200.1,525.5" },
	EPSG_4318: { towgs84: "-3.2,-5.7,2.8" },
	EPSG_4121: { towgs84: "-199.87,74.79,246.62" },
	EPSG_4223: { towgs84: "-260.1,5.5,432.2" },
	EPSG_4158: { towgs84: "-0.465,372.095,171.736" },
	EPSG_4285: { towgs84: "-128.16,-282.42,21.93" },
	EPSG_4613: { towgs84: "-404.78,685.68,45.47" },
	EPSG_4607: { towgs84: "195.671,332.517,274.607" },
	EPSG_4475: { towgs84: "-381.788,-57.501,-256.673" },
	EPSG_4208: { towgs84: "-157.84,308.54,-146.6" },
	EPSG_4743: { towgs84: "70.995,-335.916,262.898" },
	EPSG_4710: { towgs84: "-323.65,551.39,-491.22" },
	EPSG_7881: { towgs84: "-0.077,0.079,0.086" },
	EPSG_4682: { towgs84: "283.729,735.942,261.143" },
	EPSG_4739: { towgs84: "-156,-271,-189" },
	EPSG_4679: { towgs84: "-80.01,253.26,291.19" },
	EPSG_4750: { towgs84: "-56.263,16.136,-22.856" },
	EPSG_4644: { towgs84: "-10.18,-350.43,291.37" },
	EPSG_4695: { towgs84: "-103.746,-9.614,-255.95" },
	EPSG_4292: { towgs84: "-355,21,72" },
	EPSG_4302: { towgs84: "-61.702,284.488,472.052" },
	EPSG_4143: { towgs84: "-124.76,53,466.79" },
	EPSG_4606: { towgs84: "-153,153,307" },
	EPSG_4699: { towgs84: "-770.1,158.4,-498.2" },
	EPSG_4247: { towgs84: "-273.5,110.6,-357.9" },
	EPSG_4160: { towgs84: "8.88,184.86,106.69" },
	EPSG_4161: { towgs84: "-233.43,6.65,173.64" },
	EPSG_9251: { towgs84: "-9.5,122.9,138.2" },
	EPSG_9253: { towgs84: "-78.1,101.6,133.3" },
	EPSG_4297: { towgs84: "-198.383,-240.517,-107.909" },
	EPSG_4269: { towgs84: "0,0,0" },
	EPSG_4301: { towgs84: "-147,506,687" },
	EPSG_4618: { towgs84: "-59,-11,-52" },
	EPSG_4612: { towgs84: "0,0,0" },
	EPSG_4678: { towgs84: "44.585,-131.212,-39.544" },
	EPSG_4250: { towgs84: "-130,29,364" },
	EPSG_4144: { towgs84: "214,804,268" },
	EPSG_4147: { towgs84: "-17.51,-108.32,-62.39" },
	EPSG_4259: { towgs84: "-254.1,-5.36,-100.29" },
	EPSG_4164: { towgs84: "-76,-138,67" },
	EPSG_4211: { towgs84: "-378.873,676.002,-46.255" },
	EPSG_4182: { towgs84: "-422.651,-172.995,84.02" },
	EPSG_4224: { towgs84: "-143.87,243.37,-33.52" },
	EPSG_4225: { towgs84: "-205.57,168.77,-4.12" },
	EPSG_5527: { towgs84: "-67.35,3.88,-38.22" },
	EPSG_4752: { towgs84: "98,390,-22" },
	EPSG_4310: { towgs84: "-30,190,89" },
	EPSG_9248: { towgs84: "-192.26,65.72,132.08" },
	EPSG_4680: { towgs84: "124.5,-63.5,-281" },
	EPSG_4701: { towgs84: "-79.9,-158,-168.9" },
	EPSG_4706: { towgs84: "-146.21,112.63,4.05" },
	EPSG_4805: { towgs84: "682,-203,480" },
	EPSG_4201: { towgs84: "-165,-11,206" },
	EPSG_4210: { towgs84: "-157,-2,-299" },
	EPSG_4183: { towgs84: "-104,167,-38" },
	EPSG_4139: { towgs84: "11,72,-101" },
	EPSG_4668: { towgs84: "-86,-98,-119" },
	EPSG_4717: { towgs84: "-2,151,181" },
	EPSG_4732: { towgs84: "102,52,-38" },
	EPSG_4280: { towgs84: "-377,681,-50" },
	EPSG_4209: { towgs84: "-138,-105,-289" },
	EPSG_4261: { towgs84: "31,146,47" },
	EPSG_4658: { towgs84: "-73,46,-86" },
	EPSG_4721: { towgs84: "265.025,384.929,-194.046" },
	EPSG_4222: { towgs84: "-136,-108,-292" },
	EPSG_4601: { towgs84: "-255,-15,71" },
	EPSG_4602: { towgs84: "725,685,536" },
	EPSG_4603: { towgs84: "72,213.7,93" },
	EPSG_4605: { towgs84: "9,183,236" },
	EPSG_4621: { towgs84: "137,248,-430" },
	EPSG_4657: { towgs84: "-28,199,5" },
	EPSG_4316: { towgs84: "103.25,-100.4,-307.19" },
	EPSG_4642: { towgs84: "-13,-348,292" },
	EPSG_4698: { towgs84: "145,-187,103" },
	EPSG_4192: { towgs84: "-206.1,-174.7,-87.7" },
	EPSG_4311: { towgs84: "-265,120,-358" },
	EPSG_4135: { towgs84: "58,-283,-182" },
	ESRI_104138: { towgs84: "198,-226,-347" },
	EPSG_4245: { towgs84: "-11,851,5" },
	EPSG_4142: { towgs84: "-125,53,467" },
	EPSG_4213: { towgs84: "-106,-87,188" },
	EPSG_4253: { towgs84: "-133,-77,-51" },
	EPSG_4129: { towgs84: "-132,-110,-335" },
	EPSG_4713: { towgs84: "-77,-128,142" },
	EPSG_4239: { towgs84: "217,823,299" },
	EPSG_4146: { towgs84: "295,736,257" },
	EPSG_4155: { towgs84: "-83,37,124" },
	EPSG_4165: { towgs84: "-173,253,27" },
	EPSG_4672: { towgs84: "175,-38,113" },
	EPSG_4236: { towgs84: "-637,-549,-203" },
	EPSG_4251: { towgs84: "-90,40,88" },
	EPSG_4271: { towgs84: "-2,374,172" },
	EPSG_4175: { towgs84: "-88,4,101" },
	EPSG_4716: { towgs84: "298,-304,-375" },
	EPSG_4315: { towgs84: "-23,259,-9" },
	EPSG_4744: { towgs84: "-242.2,-144.9,370.3" },
	EPSG_4244: { towgs84: "-97,787,86" },
	EPSG_4293: { towgs84: "616,97,-251" },
	EPSG_4714: { towgs84: "-127,-769,472" },
	EPSG_4736: { towgs84: "260,12,-147" },
	EPSG_6883: { towgs84: "-235,-110,393" },
	EPSG_6894: { towgs84: "-63,176,185" },
	EPSG_4205: { towgs84: "-43,-163,45" },
	EPSG_4256: { towgs84: "41,-220,-134" },
	EPSG_4262: { towgs84: "639,405,60" },
	EPSG_4604: { towgs84: "174,359,365" },
	EPSG_4169: { towgs84: "-115,118,426" },
	EPSG_4620: { towgs84: "-106,-129,165" },
	EPSG_4184: { towgs84: "-203,141,53" },
	EPSG_4616: { towgs84: "-289,-124,60" },
	EPSG_9403: { towgs84: "-307,-92,127" },
	EPSG_4684: { towgs84: "-133,-321,50" },
	EPSG_4708: { towgs84: "-491,-22,435" },
	EPSG_4707: { towgs84: "114,-116,-333" },
	EPSG_4709: { towgs84: "145,75,-272" },
	EPSG_4712: { towgs84: "-205,107,53" },
	EPSG_4711: { towgs84: "124,-234,-25" },
	EPSG_4718: { towgs84: "230,-199,-752" },
	EPSG_4719: { towgs84: "211,147,111" },
	EPSG_4724: { towgs84: "208,-435,-229" },
	EPSG_4725: { towgs84: "189,-79,-202" },
	EPSG_4735: { towgs84: "647,1777,-1124" },
	EPSG_4722: { towgs84: "-794,119,-298" },
	EPSG_4728: { towgs84: "-307,-92,127" },
	EPSG_4734: { towgs84: "-632,438,-609" },
	EPSG_4727: { towgs84: "912,-58,1227" },
	EPSG_4729: { towgs84: "185,165,42" },
	EPSG_4730: { towgs84: "170,42,84" },
	EPSG_4733: { towgs84: "276,-57,149" },
	ESRI_37218: { towgs84: "230,-199,-752" },
	ESRI_37240: { towgs84: "-7,215,225" },
	ESRI_37221: { towgs84: "252,-209,-751" },
	ESRI_4305: { towgs84: "-123,-206,219" },
	ESRI_104139: { towgs84: "-73,-247,227" },
	EPSG_4748: { towgs84: "51,391,-36" },
	EPSG_4219: { towgs84: "-384,664,-48" },
	EPSG_4255: { towgs84: "-333,-222,114" },
	EPSG_4257: { towgs84: "-587.8,519.75,145.76" },
	EPSG_4646: { towgs84: "-963,510,-359" },
	EPSG_6881: { towgs84: "-24,-203,268" },
	EPSG_6882: { towgs84: "-183,-15,273" },
	EPSG_4715: { towgs84: "-104,-129,239" },
	IGNF_RGF93GDD: { towgs84: "0,0,0" },
	IGNF_RGM04GDD: { towgs84: "0,0,0" },
	IGNF_RGSPM06GDD: { towgs84: "0,0,0" },
	IGNF_RGTAAF07GDD: { towgs84: "0,0,0" },
	IGNF_RGFG95GDD: { towgs84: "0,0,0" },
	IGNF_RGNCG: { towgs84: "0,0,0" },
	IGNF_RGPFGDD: { towgs84: "0,0,0" },
	IGNF_ETRS89G: { towgs84: "0,0,0" },
	IGNF_RGR92GDD: { towgs84: "0,0,0" },
	EPSG_4173: { towgs84: "0,0,0" },
	EPSG_4180: { towgs84: "0,0,0" },
	EPSG_4619: { towgs84: "0,0,0" },
	EPSG_4667: { towgs84: "0,0,0" },
	EPSG_4075: { towgs84: "0,0,0" },
	EPSG_6706: { towgs84: "0,0,0" },
	EPSG_7798: { towgs84: "0,0,0" },
	EPSG_4661: { towgs84: "0,0,0" },
	EPSG_4669: { towgs84: "0,0,0" },
	EPSG_8685: { towgs84: "0,0,0" },
	EPSG_4151: { towgs84: "0,0,0" },
	EPSG_9702: { towgs84: "0,0,0" },
	EPSG_4758: { towgs84: "0,0,0" },
	EPSG_4761: { towgs84: "0,0,0" },
	EPSG_4765: { towgs84: "0,0,0" },
	EPSG_8997: { towgs84: "0,0,0" },
	EPSG_4023: { towgs84: "0,0,0" },
	EPSG_4670: { towgs84: "0,0,0" },
	EPSG_4694: { towgs84: "0,0,0" },
	EPSG_4148: { towgs84: "0,0,0" },
	EPSG_4163: { towgs84: "0,0,0" },
	EPSG_4167: { towgs84: "0,0,0" },
	EPSG_4189: { towgs84: "0,0,0" },
	EPSG_4190: { towgs84: "0,0,0" },
	EPSG_4176: { towgs84: "0,0,0" },
	EPSG_4659: { towgs84: "0,0,0" },
	EPSG_3824: { towgs84: "0,0,0" },
	EPSG_3889: { towgs84: "0,0,0" },
	EPSG_4046: { towgs84: "0,0,0" },
	EPSG_4081: { towgs84: "0,0,0" },
	EPSG_4558: { towgs84: "0,0,0" },
	EPSG_4483: { towgs84: "0,0,0" },
	EPSG_5013: { towgs84: "0,0,0" },
	EPSG_5264: { towgs84: "0,0,0" },
	EPSG_5324: { towgs84: "0,0,0" },
	EPSG_5354: { towgs84: "0,0,0" },
	EPSG_5371: { towgs84: "0,0,0" },
	EPSG_5373: { towgs84: "0,0,0" },
	EPSG_5381: { towgs84: "0,0,0" },
	EPSG_5393: { towgs84: "0,0,0" },
	EPSG_5489: { towgs84: "0,0,0" },
	EPSG_5593: { towgs84: "0,0,0" },
	EPSG_6135: { towgs84: "0,0,0" },
	EPSG_6365: { towgs84: "0,0,0" },
	EPSG_5246: { towgs84: "0,0,0" },
	EPSG_7886: { towgs84: "0,0,0" },
	EPSG_8431: { towgs84: "0,0,0" },
	EPSG_8427: { towgs84: "0,0,0" },
	EPSG_8699: { towgs84: "0,0,0" },
	EPSG_8818: { towgs84: "0,0,0" },
	EPSG_4757: { towgs84: "0,0,0" },
	EPSG_9140: { towgs84: "0,0,0" },
	EPSG_8086: { towgs84: "0,0,0" },
	EPSG_4686: { towgs84: "0,0,0" },
	EPSG_4737: { towgs84: "0,0,0" },
	EPSG_4702: { towgs84: "0,0,0" },
	EPSG_4747: { towgs84: "0,0,0" },
	EPSG_4749: { towgs84: "0,0,0" },
	EPSG_4674: { towgs84: "0,0,0" },
	EPSG_4755: { towgs84: "0,0,0" },
	EPSG_4759: { towgs84: "0,0,0" },
	EPSG_4762: { towgs84: "0,0,0" },
	EPSG_4763: { towgs84: "0,0,0" },
	EPSG_4764: { towgs84: "0,0,0" },
	EPSG_4166: { towgs84: "0,0,0" },
	EPSG_4170: { towgs84: "0,0,0" },
	EPSG_5546: { towgs84: "0,0,0" },
	EPSG_7844: { towgs84: "0,0,0" },
	EPSG_4818: { towgs84: "589,76,480" }
};
for (var bn in Ge) {
	var ta = Ge[bn];
	ta.datumName && (Ge[ta.datumName] = ta);
}
function pn(t, e, a, i, r, s, o) {
	var n = {};
	return t === void 0 || t === "none" ? n.datum_type = 5 : n.datum_type = 4, e && (n.datum_params = e.map(parseFloat), (n.datum_params[0] !== 0 || n.datum_params[1] !== 0 || n.datum_params[2] !== 0) && (n.datum_type = 1), n.datum_params.length > 3 && (n.datum_params[3] !== 0 || n.datum_params[4] !== 0 || n.datum_params[5] !== 0 || n.datum_params[6] !== 0) && (n.datum_type = 2, n.datum_params[3] *= ie, n.datum_params[4] *= ie, n.datum_params[5] *= ie, n.datum_params[6] = n.datum_params[6] / 1e6 + 1)), o && (n.datum_type = 3, n.grids = o), n.a = a, n.b = i, n.es = r, n.ep2 = s, n;
}
var ba = {};
function Pn(t, e, a) {
	return e instanceof ArrayBuffer ? An(t, e, a) : { ready: xn(t, e) };
}
function An(t, e, a) {
	var i = !0;
	a !== void 0 && a.includeErrorFields === !1 && (i = !1);
	var r = new DataView(e), s = Rn(r), o = In(r, s), n = {
		header: o,
		subgrids: Tn(r, o, s, i)
	};
	return ba[t] = n, n;
}
async function xn(t, e) {
	for (var a = [], i = await e.getImageCount(), r = i - 1; r >= 0; r--) {
		var s = await e.getImage(r), o = await s.readRasters(), n = [s.getWidth(), s.getHeight()], h = s.getBoundingBox().map(fi), c = [s.fileDirectory.ModelPixelScale[0], s.fileDirectory.ModelPixelScale[1]].map(fi), d = h[0] + (n[0] - 1) * c[0], f = h[3] - (n[1] - 1) * c[1], _ = o[0], m = o[1], g = [];
		for (let S = n[1] - 1; S >= 0; S--) for (let P = n[0] - 1; P >= 0; P--) {
			var w = S * n[0] + P;
			g.push([-Tt(m[w]), Tt(_[w])]);
		}
		a.push({
			del: c,
			lim: n,
			ll: [-d, f],
			cvs: g
		});
	}
	var b = {
		header: { nSubgrids: i },
		subgrids: a
	};
	return ba[t] = b, b;
}
function Gn(t) {
	return t === void 0 ? null : t.split(",").map(Nn);
}
function Nn(t) {
	if (t.length === 0) return null;
	var e = t[0] === "@";
	return e && (t = t.slice(1)), t === "null" ? {
		name: "null",
		mandatory: !e,
		grid: null,
		isNull: !0
	} : {
		name: t,
		mandatory: !e,
		grid: ba[t] || null,
		isNull: !1
	};
}
function fi(t) {
	return t * Math.PI / 180;
}
function Tt(t) {
	return t / 3600 * Math.PI / 180;
}
function Rn(t) {
	var e = t.getInt32(8, !1);
	return e === 11 ? !1 : (e = t.getInt32(8, !0), e !== 11 && console.warn("Failed to detect nadgrid endian-ness, defaulting to little-endian"), !0);
}
function In(t, e) {
	return {
		nFields: t.getInt32(8, e),
		nSubgridFields: t.getInt32(24, e),
		nSubgrids: t.getInt32(40, e),
		shiftType: ga(t, 56, 64).trim(),
		fromSemiMajorAxis: t.getFloat64(120, e),
		fromSemiMinorAxis: t.getFloat64(136, e),
		toSemiMajorAxis: t.getFloat64(152, e),
		toSemiMinorAxis: t.getFloat64(168, e)
	};
}
function ga(t, e, a) {
	return String.fromCharCode.apply(null, new Uint8Array(t.buffer.slice(e, a)));
}
function Tn(t, e, a, i) {
	for (var r = 176, s = [], o = 0; o < e.nSubgrids; o++) {
		var n = On(t, r, a), h = Ln(t, r, n, a, i), c = Math.round(1 + (n.upperLongitude - n.lowerLongitude) / n.longitudeInterval), d = Math.round(1 + (n.upperLatitude - n.lowerLatitude) / n.latitudeInterval);
		s.push({
			ll: [Tt(n.lowerLongitude), Tt(n.lowerLatitude)],
			del: [Tt(n.longitudeInterval), Tt(n.latitudeInterval)],
			lim: [c, d],
			count: n.gridNodeCount,
			cvs: Cn(h)
		});
		var f = 16;
		i === !1 && (f = 8), r += 176 + n.gridNodeCount * f;
	}
	return s;
}
function Cn(t) {
	return t.map(function(e) {
		return [Tt(e.longitudeShift), Tt(e.latitudeShift)];
	});
}
function On(t, e, a) {
	return {
		name: ga(t, e + 8, e + 16).trim(),
		parent: ga(t, e + 24, e + 24 + 8).trim(),
		lowerLatitude: t.getFloat64(e + 72, a),
		upperLatitude: t.getFloat64(e + 88, a),
		lowerLongitude: t.getFloat64(e + 104, a),
		upperLongitude: t.getFloat64(e + 120, a),
		latitudeInterval: t.getFloat64(e + 136, a),
		longitudeInterval: t.getFloat64(e + 152, a),
		gridNodeCount: t.getInt32(e + 168, a)
	};
}
function Ln(t, e, a, i, r) {
	var s = e + 176, o = 16;
	r === !1 && (o = 8);
	for (var n = [], h = 0; h < a.gridNodeCount; h++) {
		var c = {
			latitudeShift: t.getFloat32(s + h * o, i),
			longitudeShift: t.getFloat32(s + h * o + 4, i)
		};
		r !== !1 && (c.latitudeAccuracy = t.getFloat32(s + h * o + 8, i), c.longitudeAccuracy = t.getFloat32(s + h * o + 12, i)), n.push(c);
	}
	return n;
}
function bt(t, e) {
	if (!(this instanceof bt)) return new bt(t);
	this.forward = null, this.inverse = null, this.name, this.title, e = e || function(c) {
		if (c) throw c;
	};
	var a = on(t);
	if (typeof a != "object") {
		e("Could not parse to valid json: " + t);
		return;
	}
	var i = bt.projections.get(a.projName);
	if (!i) {
		e("Could not get projection name from: " + t);
		return;
	}
	if (a.datumCode && a.datumCode !== "none") {
		var r = Ot(Ge, a.datumCode);
		r && (a.datum_params = a.datum_params || (r.towgs84 ? r.towgs84.split(",") : null), a.ellps = r.ellipse, a.datumName = r.datumName ? r.datumName : a.datumCode);
	}
	a.k0 = a.k0 || 1, a.axis = a.axis || "enu", a.ellps = a.ellps || "wgs84", a.lat1 = a.lat1 || a.lat0;
	var s = wn(a.a, a.b, a.rf, a.ellps, a.sphere), o = Sn(s.a, s.b, s.rf, a.R_A), n = Gn(a.nadgrids), h = a.datum || pn(a.datumCode, a.datum_params, s.a, s.b, o.es, o.ep2, n);
	oi(this, a), oi(this, i), this.a = s.a, this.b = s.b, this.rf = s.rf, this.sphere = s.sphere, this.es = o.es, this.e = o.e, this.ep2 = o.ep2, this.datum = h, "init" in this && typeof this.init == "function" && this.init(), e(null, this);
}
bt.projections = Mn;
bt.projections.start();
function Dn(t, e) {
	return t.datum_type !== e.datum_type || t.a !== e.a || Math.abs(t.es - e.es) > 5e-11 ? !1 : t.datum_type === 1 ? t.datum_params[0] === e.datum_params[0] && t.datum_params[1] === e.datum_params[1] && t.datum_params[2] === e.datum_params[2] : t.datum_type === 2 ? t.datum_params[0] === e.datum_params[0] && t.datum_params[1] === e.datum_params[1] && t.datum_params[2] === e.datum_params[2] && t.datum_params[3] === e.datum_params[3] && t.datum_params[4] === e.datum_params[4] && t.datum_params[5] === e.datum_params[5] && t.datum_params[6] === e.datum_params[6] : !0;
}
function Wi(t, e, a) {
	var i = t.x, r = t.y, s = t.z ? t.z : 0, o, n, h, c;
	if (r < -G && r > -1.001 * G) r = -G;
	else if (r > G && r < 1.001 * G) r = G;
	else {
		if (r < -G) return {
			x: -1 / 0,
			y: -1 / 0,
			z: t.z
		};
		if (r > G) return {
			x: 1 / 0,
			y: 1 / 0,
			z: t.z
		};
	}
	return i > Math.PI && (i -= 2 * Math.PI), n = Math.sin(r), c = Math.cos(r), h = n * n, o = a / Math.sqrt(1 - e * h), {
		x: (o + s) * c * Math.cos(i),
		y: (o + s) * c * Math.sin(i),
		z: (o * (1 - e) + s) * n
	};
}
function Hi(t, e, a, i) {
	var r = 1e-12, s = r * r, o = 30, n, h, c, d, f, _, m, g, w, b, S, P, I, q = t.x, U = t.y, A = t.z ? t.z : 0, B, k, j;
	if (n = Math.sqrt(q * q + U * U), h = Math.sqrt(q * q + U * U + A * A), n / a < r) {
		if (B = 0, h / a < r) return k = G, j = -i, {
			x: t.x,
			y: t.y,
			z: t.z
		};
	} else B = Math.atan2(U, q);
	c = A / h, d = n / h, f = 1 / Math.sqrt(1 - e * (2 - e) * d * d), g = d * (1 - e) * f, w = c * f, I = 0;
	do
		I++, m = a / Math.sqrt(1 - e * w * w), j = n * g + A * w - m * (1 - e * w * w), _ = e * m / (m + j), f = 1 / Math.sqrt(1 - _ * (2 - _) * d * d), b = d * (1 - _) * f, S = c * f, P = S * g - b * w, g = b, w = S;
	while (P * P > s && I < o);
	return k = Math.atan(S / Math.abs(b)), {
		x: B,
		y: k,
		z: j
	};
}
function Un(t, e, a) {
	if (e === 1) return {
		x: t.x + a[0],
		y: t.y + a[1],
		z: t.z + a[2]
	};
	if (e === 2) {
		var i = a[0], r = a[1], s = a[2], o = a[3], n = a[4], h = a[5], c = a[6];
		return {
			x: c * (t.x - h * t.y + n * t.z) + i,
			y: c * (h * t.x + t.y - o * t.z) + r,
			z: c * (-n * t.x + o * t.y + t.z) + s
		};
	}
}
function Bn(t, e, a) {
	if (e === 1) return {
		x: t.x - a[0],
		y: t.y - a[1],
		z: t.z - a[2]
	};
	if (e === 2) {
		var i = a[0], r = a[1], s = a[2], o = a[3], n = a[4], h = a[5], c = a[6], d = (t.x - i) / c, f = (t.y - r) / c, _ = (t.z - s) / c;
		return {
			x: d + h * f - n * _,
			y: -h * d + f + o * _,
			z: n * d - o * f + _
		};
	}
}
function Pe(t) {
	return t === 1 || t === 2;
}
function Fn(t, e, a) {
	if (Dn(t, e) || t.datum_type === 5 || e.datum_type === 5) return a;
	var i = t.a, r = t.es;
	if (t.datum_type === 3) {
		if (li(t, !1, a) !== 0) return;
		i = ei, r = ai;
	}
	var s = e.a, o = e.b, n = e.es;
	if (e.datum_type === 3 && (s = ei, o = Os, n = ai), r === n && i === s && !Pe(t.datum_type) && !Pe(e.datum_type)) return a;
	if (a = Wi(a, r, i), Pe(t.datum_type) && (a = Un(a, t.datum_type, t.datum_params)), Pe(e.datum_type) && (a = Bn(a, e.datum_type, e.datum_params)), a = Hi(a, n, s, o), !(e.datum_type === 3 && li(e, !0, a) !== 0)) return a;
}
function li(t, e, a) {
	if (t.grids === null || t.grids.length === 0) return console.log("Grid shift grids not found"), -1;
	var i = {
		x: -a.x,
		y: a.y
	}, r = {
		x: NaN,
		y: NaN
	}, s = [];
	t: for (var o = 0; o < t.grids.length; o++) {
		var n = t.grids[o];
		if (s.push(n.name), n.isNull) {
			r = i;
			break;
		}
		if (n.grid === null) {
			if (n.mandatory) return console.log("Unable to find mandatory grid '" + n.name + "'"), -1;
			continue;
		}
		for (var h = n.grid.subgrids, c = 0, d = h.length; c < d; c++) {
			var f = h[c], _ = (Math.abs(f.del[1]) + Math.abs(f.del[0])) / 1e4, m = f.ll[0] - _, g = f.ll[1] - _, w = f.ll[0] + (f.lim[0] - 1) * f.del[0] + _, b = f.ll[1] + (f.lim[1] - 1) * f.del[1] + _;
			if (!(g > i.y || m > i.x || b < i.y || w < i.x) && (r = qn(i, e, f), !isNaN(r.x))) break t;
		}
	}
	return isNaN(r.x) ? (console.log("Failed to find a grid shift table for location '" + -i.x * Kt + " " + i.y * Kt + " tried: '" + s + "'"), -1) : (a.x = -r.x, a.y = r.y, 0);
}
function qn(t, e, a) {
	var i = {
		x: NaN,
		y: NaN
	};
	if (isNaN(t.x)) return i;
	var r = {
		x: t.x,
		y: t.y
	};
	r.x -= a.ll[0], r.y -= a.ll[1], r.x = D(r.x - Math.PI) + Math.PI;
	var s = ci(r, a);
	if (e) {
		if (isNaN(s.x)) return i;
		s.x = r.x - s.x, s.y = r.y - s.y;
		var o = 9, n = 1e-12, h, c;
		do {
			if (c = ci(s, a), isNaN(c.x)) {
				console.log("Inverse grid shift iteration failed, presumably at grid edge.  Using first approximation.");
				break;
			}
			h = {
				x: r.x - (c.x + s.x),
				y: r.y - (c.y + s.y)
			}, s.x += h.x, s.y += h.y;
		} while (o-- && Math.abs(h.x) > n && Math.abs(h.y) > n);
		if (o < 0) return console.log("Inverse grid shift iterator failed to converge."), i;
		i.x = D(s.x + a.ll[0]), i.y = s.y + a.ll[1];
	} else isNaN(s.x) || (i.x = t.x + s.x, i.y = t.y + s.y);
	return i;
}
function ci(t, e) {
	var a = {
		x: t.x / e.del[0],
		y: t.y / e.del[1]
	}, i = {
		x: Math.floor(a.x),
		y: Math.floor(a.y)
	}, r = {
		x: a.x - 1 * i.x,
		y: a.y - 1 * i.y
	}, s = {
		x: NaN,
		y: NaN
	}, o;
	if (i.x < 0 || i.x >= e.lim[0] || i.y < 0 || i.y >= e.lim[1]) return s;
	o = i.y * e.lim[0] + i.x;
	var n = {
		x: e.cvs[o][0],
		y: e.cvs[o][1]
	};
	o++;
	var h = {
		x: e.cvs[o][0],
		y: e.cvs[o][1]
	};
	o += e.lim[0];
	var c = {
		x: e.cvs[o][0],
		y: e.cvs[o][1]
	};
	o--;
	var d = {
		x: e.cvs[o][0],
		y: e.cvs[o][1]
	}, f = r.x * r.y, _ = r.x * (1 - r.y), m = (1 - r.x) * (1 - r.y), g = (1 - r.x) * r.y;
	return s.x = m * n.x + _ * h.x + g * d.x + f * c.x, s.y = m * n.y + _ * h.y + g * d.y + f * c.y, s;
}
function ui(t, e, a) {
	var i = a.x, r = a.y, s = a.z || 0, o, n, h, c = {};
	for (h = 0; h < 3; h++) if (!(e && h === 2 && a.z === void 0)) switch (h === 0 ? (o = i, "ew".indexOf(t.axis[h]) !== -1 ? n = "x" : n = "y") : h === 1 ? (o = r, "ns".indexOf(t.axis[h]) !== -1 ? n = "y" : n = "x") : (o = s, n = "z"), t.axis[h]) {
		case "e":
			c[n] = o;
			break;
		case "w":
			c[n] = -o;
			break;
		case "n":
			c[n] = o;
			break;
		case "s":
			c[n] = -o;
			break;
		case "u":
			a[n] !== void 0 && (c.z = o);
			break;
		case "d":
			a[n] !== void 0 && (c.z = -o);
			break;
		default: return null;
	}
	return c;
}
function Vi(t) {
	var e = {
		x: t[0],
		y: t[1]
	};
	return t.length > 2 && (e.z = t[2]), t.length > 3 && (e.m = t[3]), e;
}
function kn(t) {
	_i(t.x), _i(t.y);
}
function _i(t) {
	if (typeof Number.isFinite == "function") {
		if (Number.isFinite(t)) return;
		throw new TypeError("coordinates must be finite numbers");
	}
	if (typeof t != "number" || t !== t || !isFinite(t)) throw new TypeError("coordinates must be finite numbers");
}
function $n(t, e) {
	return (t.datum.datum_type === 1 || t.datum.datum_type === 2 || t.datum.datum_type === 3) && e.datumCode !== "WGS84" || (e.datum.datum_type === 1 || e.datum.datum_type === 2 || e.datum.datum_type === 3) && t.datumCode !== "WGS84";
}
function Ue(t, e, a, i) {
	var r;
	Array.isArray(a) ? a = Vi(a) : a = {
		x: a.x,
		y: a.y,
		z: a.z,
		m: a.m
	};
	var s = a.z !== void 0;
	if (kn(a), t.datum && e.datum && $n(t, e) && (r = new bt("WGS84"), a = Ue(t, r, a, i), t = r), i && t.axis !== "enu" && (a = ui(t, !1, a)), t.projName === "longlat") a = {
		x: a.x * ft,
		y: a.y * ft,
		z: a.z || 0
	};
	else if (t.to_meter && (a = {
		x: a.x * t.to_meter,
		y: a.y * t.to_meter,
		z: a.z || 0
	}), a = t.inverse(a), !a) return;
	if (t.from_greenwich && (a.x += t.from_greenwich), a = Fn(t.datum, e.datum, a), !!a) return a = a, e.from_greenwich && (a = {
		x: a.x - e.from_greenwich,
		y: a.y,
		z: a.z || 0
	}), e.projName === "longlat" ? a = {
		x: a.x * Kt,
		y: a.y * Kt,
		z: a.z || 0
	} : (a = e.forward(a), e.to_meter && (a = {
		x: a.x / e.to_meter,
		y: a.y / e.to_meter,
		z: a.z || 0
	})), i && e.axis !== "enu" ? ui(e, !0, a) : (a && !s && delete a.z, a);
}
var di = bt("WGS84");
function ea(t, e, a, i) {
	var r, s, o;
	return Array.isArray(a) ? (r = Ue(t, e, a, i) || {
		x: NaN,
		y: NaN
	}, a.length > 2 ? typeof t.name < "u" && t.name === "geocent" || typeof e.name < "u" && e.name === "geocent" ? typeof r.z == "number" ? [
		r.x,
		r.y,
		r.z
	].concat(a.slice(3)) : [
		r.x,
		r.y,
		a[2]
	].concat(a.slice(3)) : [r.x, r.y].concat(a.slice(2)) : [r.x, r.y]) : (s = Ue(t, e, a, i), o = Object.keys(a), o.length === 2 || o.forEach(function(n) {
		if (typeof t.name < "u" && t.name === "geocent" || typeof e.name < "u" && e.name === "geocent") {
			if (n === "x" || n === "y" || n === "z") return;
		} else if (n === "x" || n === "y") return;
		s[n] = a[n];
	}), s);
}
function Ae(t) {
	return t instanceof bt ? t : typeof t == "object" && "oProj" in t ? t.oProj : bt(t);
}
function jn(t, e, a) {
	var i, r, s = !1, o;
	return typeof e > "u" ? (r = Ae(t), i = di, s = !0) : (typeof e.x < "u" || Array.isArray(e)) && (a = e, r = Ae(t), i = di, s = !0), i || (i = Ae(t)), r || (r = Ae(e)), a ? ea(i, r, a) : (o = {
		forward: function(n, h) {
			return ea(i, r, n, h);
		},
		inverse: function(n, h) {
			return ea(r, i, n, h);
		}
	}, s && (o.oProj = r), o);
}
var vi = 6, Ki = "AJSAJS", Xi = "AFAFAF", zt = 65, dt = 73, Mt = 79, te = 86, ee = 90, zn = {
	forward: Yi,
	inverse: Wn,
	toPoint: Qi
};
function Yi(t, e) {
	return e = e || 5, Kn(Hn({
		lat: t[1],
		lon: t[0]
	}), e);
}
function Wn(t) {
	var e = pa(Zi(t.toUpperCase()));
	return e.lat && e.lon ? [
		e.lon,
		e.lat,
		e.lon,
		e.lat
	] : [
		e.left,
		e.bottom,
		e.right,
		e.top
	];
}
function Qi(t) {
	var e = pa(Zi(t.toUpperCase()));
	return e.lat && e.lon ? [e.lon, e.lat] : [(e.left + e.right) / 2, (e.top + e.bottom) / 2];
}
function aa(t) {
	return t * (Math.PI / 180);
}
function gi(t) {
	return 180 * (t / Math.PI);
}
function Hn(t) {
	var e = t.lat, a = t.lon, i = 6378137, r = .00669438, s = .9996, o, n, h, c, d, f, _, m = aa(e), g = aa(a), w, b = Math.floor((a + 180) / 6) + 1;
	a === 180 && (b = 60), e >= 56 && e < 64 && a >= 3 && a < 12 && (b = 32), e >= 72 && e < 84 && (a >= 0 && a < 9 ? b = 31 : a >= 9 && a < 21 ? b = 33 : a >= 21 && a < 33 ? b = 35 : a >= 33 && a < 42 && (b = 37)), o = (b - 1) * 6 - 180 + 3, w = aa(o), n = r / (1 - r), h = i / Math.sqrt(1 - r * Math.sin(m) * Math.sin(m)), c = Math.tan(m) * Math.tan(m), d = n * Math.cos(m) * Math.cos(m), f = Math.cos(m) * (g - w), _ = i * ((1 - r / 4 - 3 * r * r / 64 - 5 * r * r * r / 256) * m - (3 * r / 8 + 3 * r * r / 32 + 45 * r * r * r / 1024) * Math.sin(2 * m) + (15 * r * r / 256 + 45 * r * r * r / 1024) * Math.sin(4 * m) - 35 * r * r * r / 3072 * Math.sin(6 * m));
	var S = s * h * (f + (1 - c + d) * f * f * f / 6 + (5 - 18 * c + c * c + 72 * d - 58 * n) * f * f * f * f * f / 120) + 5e5, P = s * (_ + h * Math.tan(m) * (f * f / 2 + (5 - c + 9 * d + 4 * d * d) * f * f * f * f / 24 + (61 - 58 * c + c * c + 600 * d - 330 * n) * f * f * f * f * f * f / 720));
	return e < 0 && (P += 1e7), {
		northing: Math.round(P),
		easting: Math.round(S),
		zoneNumber: b,
		zoneLetter: Vn(e)
	};
}
function pa(t) {
	var e = t.northing, a = t.easting, i = t.zoneLetter, r = t.zoneNumber;
	if (r < 0 || r > 60) return null;
	var s = .9996, o = 6378137, n = .00669438, h, c = (1 - Math.sqrt(1 - n)) / (1 + Math.sqrt(1 - n)), d, f, _, m, g, w, b, S, P, I = a - 5e5, q = e;
	i < "N" && (q -= 1e7), b = (r - 1) * 6 - 180 + 3, h = n / (1 - n), w = q / s, S = w / (o * (1 - n / 4 - 3 * n * n / 64 - 5 * n * n * n / 256)), P = S + (3 * c / 2 - 27 * c * c * c / 32) * Math.sin(2 * S) + (21 * c * c / 16 - 55 * c * c * c * c / 32) * Math.sin(4 * S) + 151 * c * c * c / 96 * Math.sin(6 * S), d = o / Math.sqrt(1 - n * Math.sin(P) * Math.sin(P)), f = Math.tan(P) * Math.tan(P), _ = h * Math.cos(P) * Math.cos(P), m = o * (1 - n) / Math.pow(1 - n * Math.sin(P) * Math.sin(P), 1.5), g = I / (d * s);
	var U = P - d * Math.tan(P) / m * (g * g / 2 - (5 + 3 * f + 10 * _ - 4 * _ * _ - 9 * h) * g * g * g * g / 24 + (61 + 90 * f + 298 * _ + 45 * f * f - 252 * h - 3 * _ * _) * g * g * g * g * g * g / 720);
	U = gi(U);
	var A = (g - (1 + 2 * f + _) * g * g * g / 6 + (5 - 2 * _ + 28 * f - 3 * _ * _ + 8 * h + 24 * f * f) * g * g * g * g * g / 120) / Math.cos(P);
	A = b + gi(A);
	var B;
	if (t.accuracy) {
		var k = pa({
			northing: t.northing + t.accuracy,
			easting: t.easting + t.accuracy,
			zoneLetter: t.zoneLetter,
			zoneNumber: t.zoneNumber
		});
		B = {
			top: k.lat,
			right: k.lon,
			bottom: U,
			left: A
		};
	} else B = {
		lat: U,
		lon: A
	};
	return B;
}
function Vn(t) {
	var e = "Z";
	return 84 >= t && t >= 72 ? e = "X" : 72 > t && t >= 64 ? e = "W" : 64 > t && t >= 56 ? e = "V" : 56 > t && t >= 48 ? e = "U" : 48 > t && t >= 40 ? e = "T" : 40 > t && t >= 32 ? e = "S" : 32 > t && t >= 24 ? e = "R" : 24 > t && t >= 16 ? e = "Q" : 16 > t && t >= 8 ? e = "P" : 8 > t && t >= 0 ? e = "N" : 0 > t && t >= -8 ? e = "M" : -8 > t && t >= -16 ? e = "L" : -16 > t && t >= -24 ? e = "K" : -24 > t && t >= -32 ? e = "J" : -32 > t && t >= -40 ? e = "H" : -40 > t && t >= -48 ? e = "G" : -48 > t && t >= -56 ? e = "F" : -56 > t && t >= -64 ? e = "E" : -64 > t && t >= -72 ? e = "D" : -72 > t && t >= -80 && (e = "C"), e;
}
function Kn(t, e) {
	var a = "00000" + t.easting, i = "00000" + t.northing;
	return t.zoneNumber + t.zoneLetter + Xn(t.easting, t.northing, t.zoneNumber) + a.substr(a.length - 5, e) + i.substr(i.length - 5, e);
}
function Xn(t, e, a) {
	var i = Ji(a);
	return Yn(Math.floor(t / 1e5), Math.floor(e / 1e5) % 20, i);
}
function Ji(t) {
	var e = t % vi;
	return e === 0 && (e = vi), e;
}
function Yn(t, e, a) {
	var i = a - 1, r = Ki.charCodeAt(i), s = Xi.charCodeAt(i), o = r + t - 1, n = s + e, h = !1;
	return o > ee && (o = o - ee + zt - 1, h = !0), (o === dt || r < dt && o > dt || (o > dt || r < dt) && h) && o++, (o === Mt || r < Mt && o > Mt || (o > Mt || r < Mt) && h) && (o++, o === dt && o++), o > ee && (o = o - ee + zt - 1), n > te ? (n = n - te + zt - 1, h = !0) : h = !1, (n === dt || s < dt && n > dt || (n > dt || s < dt) && h) && n++, (n === Mt || s < Mt && n > Mt || (n > Mt || s < Mt) && h) && (n++, n === dt && n++), n > te && (n = n - te + zt - 1), String.fromCharCode(o) + String.fromCharCode(n);
}
function Zi(t) {
	if (t && t.length === 0) throw "MGRSPoint coverting from nothing";
	for (var e = t.length, a = null, i = "", r, s = 0; !/[A-Z]/.test(r = t.charAt(s));) {
		if (s >= 2) throw "MGRSPoint bad conversion from: " + t;
		i += r, s++;
	}
	var o = parseInt(i, 10);
	if (s === 0 || s + 3 > e) throw "MGRSPoint bad conversion from: " + t;
	var n = t.charAt(s++);
	if (n <= "A" || n === "B" || n === "Y" || n >= "Z" || n === "I" || n === "O") throw "MGRSPoint zone letter " + n + " not handled: " + t;
	a = t.substring(s, s += 2);
	for (var h = Ji(o), c = Qn(a.charAt(0), h), d = Jn(a.charAt(1), h); d < Zn(n);) d += 2e6;
	var f = e - s;
	if (f % 2 !== 0) throw `MGRSPoint has to have an even number 
of digits after the zone letter and two 100km letters - front 
half for easting meters, second half for 
northing meters` + t;
	var _ = f / 2, m = 0, g = 0, w, b, S, P, I;
	return _ > 0 && (w = 1e5 / Math.pow(10, _), b = t.substring(s, s + _), m = parseFloat(b) * w, S = t.substring(s + _), g = parseFloat(S) * w), P = m + c, I = g + d, {
		easting: P,
		northing: I,
		zoneLetter: n,
		zoneNumber: o,
		accuracy: w
	};
}
function Qn(t, e) {
	for (var a = Ki.charCodeAt(e - 1), i = 1e5, r = !1; a !== t.charCodeAt(0);) {
		if (a++, a === dt && a++, a === Mt && a++, a > ee) {
			if (r) throw "Bad character: " + t;
			a = zt, r = !0;
		}
		i += 1e5;
	}
	return i;
}
function Jn(t, e) {
	if (t > "V") throw "MGRSPoint given invalid Northing " + t;
	for (var a = Xi.charCodeAt(e - 1), i = 0, r = !1; a !== t.charCodeAt(0);) {
		if (a++, a === dt && a++, a === Mt && a++, a > te) {
			if (r) throw "Bad character: " + t;
			a = zt, r = !0;
		}
		i += 1e5;
	}
	return i;
}
function Zn(t) {
	var e;
	switch (t) {
		case "C":
			e = 11e5;
			break;
		case "D":
			e = 2e6;
			break;
		case "E":
			e = 28e5;
			break;
		case "F":
			e = 37e5;
			break;
		case "G":
			e = 46e5;
			break;
		case "H":
			e = 55e5;
			break;
		case "J":
			e = 64e5;
			break;
		case "K":
			e = 73e5;
			break;
		case "L":
			e = 82e5;
			break;
		case "M":
			e = 91e5;
			break;
		case "N":
			e = 0;
			break;
		case "P":
			e = 8e5;
			break;
		case "Q":
			e = 17e5;
			break;
		case "R":
			e = 26e5;
			break;
		case "S":
			e = 35e5;
			break;
		case "T":
			e = 44e5;
			break;
		case "U":
			e = 53e5;
			break;
		case "V":
			e = 62e5;
			break;
		case "W":
			e = 7e6;
			break;
		case "X":
			e = 79e5;
			break;
		default: e = -1;
	}
	if (e >= 0) return e;
	throw "Invalid zone letter: " + t;
}
function Xt(t, e, a) {
	if (!(this instanceof Xt)) return new Xt(t, e, a);
	if (Array.isArray(t)) this.x = t[0], this.y = t[1], this.z = t[2] || 0;
	else if (typeof t == "object") this.x = t.x, this.y = t.y, this.z = t.z || 0;
	else if (typeof t == "string" && typeof e > "u") {
		var i = t.split(",");
		this.x = parseFloat(i[0]), this.y = parseFloat(i[1]), this.z = parseFloat(i[2]) || 0;
	} else this.x = t, this.y = e, this.z = a || 0;
	console.warn("proj4.Point will be removed in version 3, use proj4.toPoint");
}
Xt.fromMGRS = function(t) {
	return new Xt(Qi(t));
};
Xt.prototype.toMGRS = function(t) {
	return Yi([this.x, this.y], t);
};
var to = 1, eo = .25, yi = .046875, mi = .01953125, Mi = .01068115234375, ao = .75, io = .46875, ro = .013020833333333334, so = .007120768229166667, no = .3645833333333333, oo = .005696614583333333, ho = .3076171875;
function Pa(t) {
	var e = [];
	e[0] = to - t * (eo + t * (yi + t * (mi + t * Mi))), e[1] = t * (ao - t * (yi + t * (mi + t * Mi)));
	var a = t * t;
	return e[2] = a * (io - t * (ro + t * so)), a *= t, e[3] = a * (no - t * oo), e[4] = a * t * ho, e;
}
function Yt(t, e, a, i) {
	return a *= e, e *= e, i[0] * t - a * (i[1] + e * (i[2] + e * (i[3] + e * i[4])));
}
var fo = 20;
function Aa(t, e, a) {
	for (var i = 1 / (1 - e), r = t, s = fo; s; --s) {
		var o = Math.sin(r), n = 1 - e * o * o;
		if (n = (Yt(r, o, Math.cos(r), a) - t) * (n * Math.sqrt(n)) * i, r -= n, Math.abs(n) < 1e-10) return r;
	}
	return r;
}
function lo() {
	this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.lat0 = this.lat0 !== void 0 ? this.lat0 : 0, this.es && (this.en = Pa(this.es), this.ml0 = Yt(this.lat0, Math.sin(this.lat0), Math.cos(this.lat0), this.en));
}
function co(t) {
	var e = t.x, a = t.y, i = D(e - this.long0), r, s, o, n = Math.sin(a), h = Math.cos(a);
	if (this.es) {
		var d = h * i, f = Math.pow(d, 2), _ = this.ep2 * Math.pow(h, 2), m = Math.pow(_, 2), g = Math.pow(Math.abs(h) > 1e-10 ? Math.tan(a) : 0, 2), w = Math.pow(g, 2);
		r = 1 - this.es * Math.pow(n, 2), d = d / Math.sqrt(r);
		var b = Yt(a, n, h, this.en);
		s = this.a * (this.k0 * d * (1 + f / 6 * (1 - g + _ + f / 20 * (5 - 18 * g + w + 14 * _ - 58 * g * _ + f / 42 * (61 + 179 * w - w * g - 479 * g))))) + this.x0, o = this.a * (this.k0 * (b - this.ml0 + n * i * d / 2 * (1 + f / 12 * (5 - g + 9 * _ + 4 * m + f / 30 * (61 + w - 58 * g + 270 * _ - 330 * g * _ + f / 56 * (1385 + 543 * w - w * g - 3111 * g)))))) + this.y0;
	} else {
		var c = h * Math.sin(i);
		if (Math.abs(Math.abs(c) - 1) < 1e-10) return 93;
		if (s = .5 * this.a * this.k0 * Math.log((1 + c) / (1 - c)) + this.x0, o = h * Math.cos(i) / Math.sqrt(1 - Math.pow(c, 2)), c = Math.abs(o), c >= 1) {
			if (c - 1 > 1e-10) return 93;
			o = 0;
		} else o = Math.acos(o);
		a < 0 && (o = -o), o = this.a * this.k0 * (o - this.lat0) + this.y0;
	}
	return t.x = s, t.y = o, t;
}
function uo(t) {
	var e, a, i, r, s = (t.x - this.x0) * (1 / this.a), o = (t.y - this.y0) * (1 / this.a);
	if (this.es) if (e = this.ml0 + o / this.k0, a = Aa(e, this.es, this.en), Math.abs(a) < G) {
		var f = Math.sin(a), _ = Math.cos(a), m = Math.abs(_) > 1e-10 ? Math.tan(a) : 0, g = this.ep2 * Math.pow(_, 2), w = Math.pow(g, 2), b = Math.pow(m, 2), S = Math.pow(b, 2);
		e = 1 - this.es * Math.pow(f, 2);
		var P = s * Math.sqrt(e) / this.k0, I = Math.pow(P, 2);
		e = e * m, i = a - e * I / (1 - this.es) * .5 * (1 - I / 12 * (5 + 3 * b - 9 * g * b + g - 4 * w - I / 30 * (61 + 90 * b - 252 * g * b + 45 * S + 46 * g - I / 56 * (1385 + 3633 * b + 4095 * S + 1574 * S * b)))), r = D(this.long0 + P * (1 - I / 6 * (1 + 2 * b + g - I / 20 * (5 + 28 * b + 24 * S + 8 * g * b + 6 * g - I / 42 * (61 + 662 * b + 1320 * S + 720 * S * b)))) / _);
	} else i = G * _e(o), r = 0;
	else {
		var n = Math.exp(s / this.k0), h = .5 * (n - 1 / n), c = this.lat0 + o / this.k0, d = Math.cos(c);
		e = Math.sqrt((1 - Math.pow(d, 2)) / (1 + Math.pow(h, 2))), i = Math.asin(e), o < 0 && (i = -i), h === 0 && d === 0 ? r = 0 : r = D(Math.atan2(h, d) + this.long0);
	}
	return t.x = r, t.y = i, t;
}
var Ne = {
	init: lo,
	forward: co,
	inverse: uo,
	names: ["Fast_Transverse_Mercator", "Fast Transverse Mercator"]
};
function tr(t) {
	var e = Math.exp(t);
	return e = (e - 1 / e) / 2, e;
}
function vt(t, e) {
	t = Math.abs(t), e = Math.abs(e);
	var a = Math.max(t, e), i = Math.min(t, e) / (a || 1);
	return a * Math.sqrt(1 + Math.pow(i, 2));
}
function vo(t) {
	var e = 1 + t, a = e - 1;
	return a === 0 ? t : t * Math.log(e) / a;
}
function go(t) {
	var e = Math.abs(t);
	return e = vo(e * (1 + e / (vt(1, e) + 1))), t < 0 ? -e : e;
}
function xa(t, e) {
	for (var a = 2 * Math.cos(2 * e), i = t.length - 1, r = t[i], s = 0, o; --i >= 0;) o = -s + a * r + t[i], s = r, r = o;
	return e + o * Math.sin(2 * e);
}
function yo(t, e) {
	for (var a = 2 * Math.cos(e), i = t.length - 1, r = t[i], s = 0, o; --i >= 0;) o = -s + a * r + t[i], s = r, r = o;
	return Math.sin(e) * o;
}
function mo(t) {
	var e = Math.exp(t);
	return e = (e + 1 / e) / 2, e;
}
function er(t, e, a) {
	for (var i = Math.sin(e), r = Math.cos(e), s = tr(a), o = mo(a), n = 2 * r * o, h = -2 * i * s, c = t.length - 1, d = t[c], f = 0, _ = 0, m = 0, g, w; --c >= 0;) g = _, w = f, _ = d, f = m, d = -g + n * _ - h * f + t[c], m = -w + h * _ + n * f;
	return n = i * o, h = r * s, [n * d - h * m, n * m + h * d];
}
function Mo() {
	if (!this.approx && (isNaN(this.es) || this.es <= 0)) throw new Error("Incorrect elliptical usage. Try using the +approx option in the proj string, or PROJECTION[\"Fast_Transverse_Mercator\"] in the WKT.");
	this.approx && (Ne.init.apply(this), this.forward = Ne.forward, this.inverse = Ne.inverse), this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.lat0 = this.lat0 !== void 0 ? this.lat0 : 0, this.cgb = [], this.cbg = [], this.utg = [], this.gtu = [];
	var t = this.es / (1 + Math.sqrt(1 - this.es)), e = t / (2 - t), a = e;
	this.cgb[0] = e * (2 + e * (-2 / 3 + e * (-2 + e * (116 / 45 + e * (26 / 45 + e * (-2854 / 675)))))), this.cbg[0] = e * (-2 + e * (2 / 3 + e * (4 / 3 + e * (-82 / 45 + e * (32 / 45 + e * (4642 / 4725)))))), a = a * e, this.cgb[1] = a * (7 / 3 + e * (-1.6 + e * (-227 / 45 + e * (2704 / 315 + e * (2323 / 945))))), this.cbg[1] = a * (5 / 3 + e * (-16 / 15 + e * (-13 / 9 + e * (904 / 315 + e * (-1522 / 945))))), a = a * e, this.cgb[2] = a * (56 / 15 + e * (-136 / 35 + e * (-1262 / 105 + e * (73814 / 2835)))), this.cbg[2] = a * (-26 / 15 + e * (34 / 21 + e * (1.6 + e * (-12686 / 2835)))), a = a * e, this.cgb[3] = a * (4279 / 630 + e * (-332 / 35 + e * (-399572 / 14175))), this.cbg[3] = a * (1237 / 630 + e * (-2.4 + e * (-24832 / 14175))), a = a * e, this.cgb[4] = a * (4174 / 315 + e * (-144838 / 6237)), this.cbg[4] = a * (-734 / 315 + e * (109598 / 31185)), a = a * e, this.cgb[5] = a * (601676 / 22275), this.cbg[5] = a * (444337 / 155925), a = Math.pow(e, 2), this.Qn = this.k0 / (1 + e) * (1 + a * (.25 + a * (1 / 64 + a / 256))), this.utg[0] = e * (-.5 + e * (2 / 3 + e * (-37 / 96 + e * (1 / 360 + e * (81 / 512 + e * (-96199 / 604800)))))), this.gtu[0] = e * (.5 + e * (-2 / 3 + e * (5 / 16 + e * (41 / 180 + e * (-127 / 288 + e * (7891 / 37800)))))), this.utg[1] = a * (-1 / 48 + e * (-1 / 15 + e * (437 / 1440 + e * (-46 / 105 + e * (1118711 / 3870720))))), this.gtu[1] = a * (13 / 48 + e * (-.6 + e * (557 / 1440 + e * (281 / 630 + e * (-1983433 / 1935360))))), a = a * e, this.utg[2] = a * (-17 / 480 + e * (37 / 840 + e * (209 / 4480 + e * (-5569 / 90720)))), this.gtu[2] = a * (61 / 240 + e * (-103 / 140 + e * (15061 / 26880 + e * (167603 / 181440)))), a = a * e, this.utg[3] = a * (-4397 / 161280 + e * (11 / 504 + e * (830251 / 7257600))), this.gtu[3] = a * (49561 / 161280 + e * (-179 / 168 + e * (6601661 / 7257600))), a = a * e, this.utg[4] = a * (-4583 / 161280 + e * (108847 / 3991680)), this.gtu[4] = a * (34729 / 80640 + e * (-3418889 / 1995840)), a = a * e, this.utg[5] = a * -.03233083094085698, this.gtu[5] = a * .6650675310896665;
	var i = xa(this.cbg, this.lat0);
	this.Zb = -this.Qn * (i + yo(this.gtu, 2 * i));
}
function Eo(t) {
	var e = D(t.x - this.long0), a = t.y;
	a = xa(this.cbg, a);
	var i = Math.sin(a), r = Math.cos(a), s = Math.sin(e), o = Math.cos(e);
	a = Math.atan2(i, o * r), e = Math.atan2(s * r, vt(i, r * o)), e = go(Math.tan(e));
	var n = er(this.gtu, 2 * a, 2 * e);
	a = a + n[0], e = e + n[1];
	var h, c;
	return Math.abs(e) <= 2.623395162778 ? (h = this.a * (this.Qn * e) + this.x0, c = this.a * (this.Qn * a + this.Zb) + this.y0) : (h = 1 / 0, c = 1 / 0), t.x = h, t.y = c, t;
}
function So(t) {
	var e = (t.x - this.x0) * (1 / this.a), a = (t.y - this.y0) * (1 / this.a);
	a = (a - this.Zb) / this.Qn, e = e / this.Qn;
	var i, r;
	if (Math.abs(e) <= 2.623395162778) {
		var s = er(this.utg, 2 * a, 2 * e);
		a = a + s[0], e = e + s[1], e = Math.atan(tr(e));
		var o = Math.sin(a), n = Math.cos(a), h = Math.sin(e), c = Math.cos(e);
		a = Math.atan2(o * c, vt(h, c * n)), e = Math.atan2(h, c * n), i = D(e + this.long0), r = xa(this.cgb, a);
	} else i = 1 / 0, r = 1 / 0;
	return t.x = i, t.y = r, t;
}
var Re = {
	init: Mo,
	forward: Eo,
	inverse: So,
	names: [
		"Extended_Transverse_Mercator",
		"Extended Transverse Mercator",
		"etmerc",
		"Transverse_Mercator",
		"Transverse Mercator",
		"Gauss Kruger",
		"Gauss_Kruger",
		"tmerc"
	]
};
function bo(t, e) {
	if (t === void 0) {
		if (t = Math.floor((D(e) + Math.PI) * 30 / Math.PI) + 1, t < 0) return 0;
		if (t > 60) return 60;
	}
	return t;
}
function Po() {
	var t = bo(this.zone, this.long0);
	if (t === void 0) throw new Error("unknown utm zone");
	this.lat0 = 0, this.long0 = (6 * Math.abs(t) - 183) * ft, this.x0 = 5e5, this.y0 = this.utmSouth ? 1e7 : 0, this.k0 = .9996, Re.init.apply(this), this.forward = Re.forward, this.inverse = Re.inverse;
}
var xo = {
	init: Po,
	names: ["Universal Transverse Mercator System", "utm"],
	dependsOn: "etmerc"
};
function Ga(t, e) {
	return Math.pow((1 - t) / (1 + t), e);
}
var Go = 20;
function No() {
	var t = Math.sin(this.lat0), e = Math.cos(this.lat0);
	e *= e, this.rc = Math.sqrt(1 - this.es) / (1 - this.es * t * t), this.C = Math.sqrt(1 + this.es * e * e / (1 - this.es)), this.phic0 = Math.asin(t / this.C), this.ratexp = .5 * this.C * this.e, this.K = Math.tan(.5 * this.phic0 + J) / (Math.pow(Math.tan(.5 * this.lat0 + J), this.C) * Ga(this.e * t, this.ratexp));
}
function Ro(t) {
	var e = t.x, a = t.y;
	return t.y = 2 * Math.atan(this.K * Math.pow(Math.tan(.5 * a + J), this.C) * Ga(this.e * Math.sin(a), this.ratexp)) - G, t.x = this.C * e, t;
}
function Io(t) {
	for (var e = 1e-14, a = t.x / this.C, i = t.y, r = Math.pow(Math.tan(.5 * i + J) / this.K, 1 / this.C), s = Go; s > 0 && (i = 2 * Math.atan(r * Ga(this.e * Math.sin(t.y), -.5 * this.e)) - G, !(Math.abs(i - t.y) < e)); --s) t.y = i;
	return s ? (t.x = a, t.y = i, t) : null;
}
var Na = {
	init: No,
	forward: Ro,
	inverse: Io,
	names: ["gauss"]
};
function Co() {
	Na.init.apply(this), this.rc && (this.sinc0 = Math.sin(this.phic0), this.cosc0 = Math.cos(this.phic0), this.R2 = 2 * this.rc, this.title || (this.title = "Oblique Stereographic Alternative"));
}
function Oo(t) {
	var e, a, i, r;
	return t.x = D(t.x - this.long0), Na.forward.apply(this, [t]), e = Math.sin(t.y), a = Math.cos(t.y), i = Math.cos(t.x), r = this.k0 * this.R2 / (1 + this.sinc0 * e + this.cosc0 * a * i), t.x = r * a * Math.sin(t.x), t.y = r * (this.cosc0 * e - this.sinc0 * a * i), t.x = this.a * t.x + this.x0, t.y = this.a * t.y + this.y0, t;
}
function Lo(t) {
	var e, a, i, r, s;
	if (t.x = (t.x - this.x0) / this.a, t.y = (t.y - this.y0) / this.a, t.x /= this.k0, t.y /= this.k0, s = vt(t.x, t.y)) {
		var o = 2 * Math.atan2(s, this.R2);
		e = Math.sin(o), a = Math.cos(o), r = Math.asin(a * this.sinc0 + t.y * e * this.cosc0 / s), i = Math.atan2(t.x * e, s * this.cosc0 * a - t.y * this.sinc0 * e);
	} else r = this.phic0, i = 0;
	return t.x = i, t.y = r, Na.inverse.apply(this, [t]), t.x = D(t.x + this.long0), t;
}
var Uo = {
	init: Co,
	forward: Oo,
	inverse: Lo,
	names: [
		"Stereographic_North_Pole",
		"Oblique_Stereographic",
		"sterea",
		"Oblique Stereographic Alternative",
		"Double_Stereographic"
	]
};
function Ra(t, e, a) {
	return e *= a, Math.tan(.5 * (G + t)) * Math.pow((1 - e) / (1 + e), .5 * a);
}
function Bo() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.coslat0 = Math.cos(this.lat0), this.sinlat0 = Math.sin(this.lat0), this.sphere ? this.k0 === 1 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= 1e-10 && (this.k0 = .5 * (1 + _e(this.lat0) * Math.sin(this.lat_ts))) : (Math.abs(this.coslat0) <= 1e-10 && (this.lat0 > 0 ? this.con = 1 : this.con = -1), this.cons = Math.sqrt(Math.pow(1 + this.e, 1 + this.e) * Math.pow(1 - this.e, 1 - this.e)), this.k0 === 1 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= 1e-10 && Math.abs(Math.cos(this.lat_ts)) > 1e-10 && (this.k0 = .5 * this.cons * pt(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) / wt(this.e, this.con * this.lat_ts, this.con * Math.sin(this.lat_ts))), this.ms1 = pt(this.e, this.sinlat0, this.coslat0), this.X0 = 2 * Math.atan(Ra(this.lat0, this.sinlat0, this.e)) - G, this.cosX0 = Math.cos(this.X0), this.sinX0 = Math.sin(this.X0));
}
function Fo(t) {
	var e = t.x, a = t.y, i = Math.sin(a), r = Math.cos(a), s, o, n, h, c, d, f = D(e - this.long0);
	return Math.abs(Math.abs(e - this.long0) - Math.PI) <= 1e-10 && Math.abs(a + this.lat0) <= 1e-10 ? (t.x = NaN, t.y = NaN, t) : this.sphere ? (s = 2 * this.k0 / (1 + this.sinlat0 * i + this.coslat0 * r * Math.cos(f)), t.x = this.a * s * r * Math.sin(f) + this.x0, t.y = this.a * s * (this.coslat0 * i - this.sinlat0 * r * Math.cos(f)) + this.y0, t) : (o = 2 * Math.atan(Ra(a, i, this.e)) - G, h = Math.cos(o), n = Math.sin(o), Math.abs(this.coslat0) <= 1e-10 ? (c = wt(this.e, a * this.con, this.con * i), d = 2 * this.a * this.k0 * c / this.cons, t.x = this.x0 + d * Math.sin(e - this.long0), t.y = this.y0 - this.con * d * Math.cos(e - this.long0), t) : (Math.abs(this.sinlat0) < 1e-10 ? (s = 2 * this.a * this.k0 / (1 + h * Math.cos(f)), t.y = s * n) : (s = 2 * this.a * this.k0 * this.ms1 / (this.cosX0 * (1 + this.sinX0 * n + this.cosX0 * h * Math.cos(f))), t.y = s * (this.cosX0 * n - this.sinX0 * h * Math.cos(f)) + this.y0), t.x = s * h * Math.sin(f) + this.x0, t));
}
function qo(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e, a, i, r, s, o = Math.sqrt(t.x * t.x + t.y * t.y);
	if (this.sphere) {
		var n = 2 * Math.atan(o / (2 * this.a * this.k0));
		return e = this.long0, a = this.lat0, o <= 1e-10 ? (t.x = e, t.y = a, t) : (a = Math.asin(Math.cos(n) * this.sinlat0 + t.y * Math.sin(n) * this.coslat0 / o), Math.abs(this.coslat0) < 1e-10 ? this.lat0 > 0 ? e = D(this.long0 + Math.atan2(t.x, -1 * t.y)) : e = D(this.long0 + Math.atan2(t.x, t.y)) : e = D(this.long0 + Math.atan2(t.x * Math.sin(n), o * this.coslat0 * Math.cos(n) - t.y * this.sinlat0 * Math.sin(n))), t.x = e, t.y = a, t);
	} else if (Math.abs(this.coslat0) <= 1e-10) {
		if (o <= 1e-10) return a = this.lat0, e = this.long0, t.x = e, t.y = a, t;
		t.x *= this.con, t.y *= this.con, i = o * this.cons / (2 * this.a * this.k0), a = this.con * ce(this.e, i), e = this.con * D(this.con * this.long0 + Math.atan2(t.x, -1 * t.y));
	} else r = 2 * Math.atan(o * this.cosX0 / (2 * this.a * this.k0 * this.ms1)), e = this.long0, o <= 1e-10 ? s = this.X0 : (s = Math.asin(Math.cos(r) * this.sinX0 + t.y * Math.sin(r) * this.cosX0 / o), e = D(this.long0 + Math.atan2(t.x * Math.sin(r), o * this.cosX0 * Math.cos(r) - t.y * this.sinX0 * Math.sin(r)))), a = -1 * ce(this.e, Math.tan(.5 * (G + s)));
	return t.x = e, t.y = a, t;
}
var $o = {
	init: Bo,
	forward: Fo,
	inverse: qo,
	names: [
		"stere",
		"Stereographic_South_Pole",
		"Polar_Stereographic_variant_A",
		"Polar_Stereographic_variant_B",
		"Polar_Stereographic"
	],
	ssfn_: Ra
};
function jo() {
	var t = this.lat0;
	this.lambda0 = this.long0;
	var e = Math.sin(t), a = this.a, i = 1 / this.rf, r = 2 * i - Math.pow(i, 2), s = this.e = Math.sqrt(r);
	this.R = this.k0 * a * Math.sqrt(1 - r) / (1 - r * Math.pow(e, 2)), this.alpha = Math.sqrt(1 + r / (1 - r) * Math.pow(Math.cos(t), 4)), this.b0 = Math.asin(e / this.alpha);
	var o = Math.log(Math.tan(Math.PI / 4 + this.b0 / 2)), n = Math.log(Math.tan(Math.PI / 4 + t / 2)), h = Math.log((1 + s * e) / (1 - s * e));
	this.K = o - this.alpha * n + this.alpha * s / 2 * h;
}
function zo(t) {
	var e = Math.log(Math.tan(Math.PI / 4 - t.y / 2)), a = this.e / 2 * Math.log((1 + this.e * Math.sin(t.y)) / (1 - this.e * Math.sin(t.y))), i = -this.alpha * (e + a) + this.K, r = 2 * (Math.atan(Math.exp(i)) - Math.PI / 4), s = this.alpha * (t.x - this.lambda0), o = Math.atan(Math.sin(s) / (Math.sin(this.b0) * Math.tan(r) + Math.cos(this.b0) * Math.cos(s))), n = Math.asin(Math.cos(this.b0) * Math.sin(r) - Math.sin(this.b0) * Math.cos(r) * Math.cos(s));
	return t.y = this.R / 2 * Math.log((1 + Math.sin(n)) / (1 - Math.sin(n))) + this.y0, t.x = this.R * o + this.x0, t;
}
function Wo(t) {
	for (var e = t.x - this.x0, a = t.y - this.y0, i = e / this.R, r = 2 * (Math.atan(Math.exp(a / this.R)) - Math.PI / 4), s = Math.asin(Math.cos(this.b0) * Math.sin(r) + Math.sin(this.b0) * Math.cos(r) * Math.cos(i)), o = Math.atan(Math.sin(i) / (Math.cos(this.b0) * Math.cos(i) - Math.sin(this.b0) * Math.tan(r))), n = this.lambda0 + o / this.alpha, h = 0, c = s, d = -1e3, f = 0; Math.abs(c - d) > 1e-7;) {
		if (++f > 20) return;
		h = 1 / this.alpha * (Math.log(Math.tan(Math.PI / 4 + s / 2)) - this.K) + this.e * Math.log(Math.tan(Math.PI / 4 + Math.asin(this.e * Math.sin(c)) / 2)), d = c, c = 2 * Math.atan(Math.exp(h)) - Math.PI / 2;
	}
	return t.x = n, t.y = c, t;
}
var Vo = {
	init: jo,
	forward: zo,
	inverse: Wo,
	names: ["somerc"]
}, kt = 1e-7;
function Ko(t) {
	var e = [
		"Hotine_Oblique_Mercator",
		"Hotine_Oblique_Mercator_variant_A",
		"Hotine_Oblique_Mercator_Azimuth_Natural_Origin"
	], a = typeof t.projName == "object" ? Object.keys(t.projName)[0] : t.projName;
	return "no_uoff" in t || "no_off" in t || e.indexOf(a) !== -1 || e.indexOf(ji(a)) !== -1;
}
function Xo() {
	var t, e, a, i, r, s, o, n, h, c, d = 0, f, _ = 0, m = 0, g = 0, w = 0, b = 0, S = 0;
	this.no_off = Ko(this), this.no_rot = "no_rot" in this;
	var P = !1;
	"alpha" in this && (P = !0);
	var I = !1;
	if ("rectified_grid_angle" in this && (I = !0), P && (S = this.alpha), I && (d = this.rectified_grid_angle), P || I) _ = this.longc;
	else if (m = this.long1, w = this.lat1, g = this.long2, b = this.lat2, Math.abs(w - b) <= kt || (t = Math.abs(w)) <= kt || Math.abs(t - G) <= kt || Math.abs(Math.abs(this.lat0) - G) <= kt || Math.abs(Math.abs(b) - G) <= kt) throw new Error();
	var q = 1 - this.es;
	e = Math.sqrt(q), Math.abs(this.lat0) > 1e-10 ? (n = Math.sin(this.lat0), a = Math.cos(this.lat0), t = 1 - this.es * n * n, this.B = a * a, this.B = Math.sqrt(1 + this.es * this.B * this.B / q), this.A = this.B * this.k0 * e / t, i = this.B * e / (a * Math.sqrt(t)), r = i * i - 1, r <= 0 ? r = 0 : (r = Math.sqrt(r), this.lat0 < 0 && (r = -r)), this.E = r += i, this.E *= Math.pow(wt(this.e, this.lat0, n), this.B)) : (this.B = 1 / e, this.A = this.k0, this.E = i = r = 1), P || I ? (P ? (f = Math.asin(Math.sin(S) / i), I || (d = S)) : (f = d, S = Math.asin(i * Math.sin(f))), this.lam0 = _ - Math.asin(.5 * (r - 1 / r) * Math.tan(f)) / this.B) : (s = Math.pow(wt(this.e, w, Math.sin(w)), this.B), o = Math.pow(wt(this.e, b, Math.sin(b)), this.B), r = this.E / s, h = (o - s) / (o + s), c = this.E * this.E, c = (c - o * s) / (c + o * s), t = m - g, t < -Math.PI ? g -= fe : t > Math.PI && (g += fe), this.lam0 = D(.5 * (m + g) - Math.atan(c * Math.tan(.5 * this.B * (m - g)) / h) / this.B), f = Math.atan(2 * Math.sin(this.B * D(m - this.lam0)) / (r - 1 / r)), d = S = Math.asin(i * Math.sin(f))), this.singam = Math.sin(f), this.cosgam = Math.cos(f), this.sinrot = Math.sin(d), this.cosrot = Math.cos(d), this.rB = 1 / this.B, this.ArB = this.A * this.rB, this.BrA = 1 / this.ArB, this.no_off ? this.u_0 = 0 : (this.u_0 = Math.abs(this.ArB * Math.atan(Math.sqrt(i * i - 1) / Math.cos(S))), this.lat0 < 0 && (this.u_0 = -this.u_0)), r = .5 * f, this.v_pole_n = this.ArB * Math.log(Math.tan(J - r)), this.v_pole_s = this.ArB * Math.log(Math.tan(J + r));
}
function Yo(t) {
	var e = {}, a, i, r, s, o, n, h, c;
	if (t.x = t.x - this.lam0, Math.abs(Math.abs(t.y) - G) > 1e-10) {
		if (o = this.E / Math.pow(wt(this.e, t.y, Math.sin(t.y)), this.B), n = 1 / o, a = .5 * (o - n), i = .5 * (o + n), s = Math.sin(this.B * t.x), r = (a * this.singam - s * this.cosgam) / i, Math.abs(Math.abs(r) - 1) < 1e-10) throw new Error();
		c = .5 * this.ArB * Math.log((1 - r) / (1 + r)), n = Math.cos(this.B * t.x), Math.abs(n) < kt ? h = this.A * t.x : h = this.ArB * Math.atan2(a * this.cosgam + s * this.singam, n);
	} else c = t.y > 0 ? this.v_pole_n : this.v_pole_s, h = this.ArB * t.y;
	return this.no_rot ? (e.x = h, e.y = c) : (h -= this.u_0, e.x = c * this.cosrot + h * this.sinrot, e.y = h * this.cosrot - c * this.sinrot), e.x = this.a * e.x + this.x0, e.y = this.a * e.y + this.y0, e;
}
function Qo(t) {
	var e, a, i, r, s, o, n, h = {};
	if (t.x = (t.x - this.x0) * (1 / this.a), t.y = (t.y - this.y0) * (1 / this.a), this.no_rot ? (a = t.y, e = t.x) : (a = t.x * this.cosrot - t.y * this.sinrot, e = t.y * this.cosrot + t.x * this.sinrot + this.u_0), i = Math.exp(-this.BrA * a), r = .5 * (i - 1 / i), s = .5 * (i + 1 / i), o = Math.sin(this.BrA * e), n = (o * this.cosgam + r * this.singam) / s, Math.abs(Math.abs(n) - 1) < 1e-10) h.x = 0, h.y = n < 0 ? -G : G;
	else {
		if (h.y = this.E / Math.sqrt((1 + n) / (1 - n)), h.y = ce(this.e, Math.pow(h.y, 1 / this.B)), h.y === 1 / 0) throw new Error();
		h.x = -this.rB * Math.atan2(r * this.cosgam - o * this.singam, Math.cos(this.BrA * e));
	}
	return h.x += this.lam0, h;
}
var Zo = {
	init: Xo,
	forward: Yo,
	inverse: Qo,
	names: [
		"Hotine_Oblique_Mercator",
		"Hotine Oblique Mercator",
		"Hotine_Oblique_Mercator_variant_A",
		"Hotine_Oblique_Mercator_Variant_B",
		"Hotine_Oblique_Mercator_Azimuth_Natural_Origin",
		"Hotine_Oblique_Mercator_Two_Point_Natural_Origin",
		"Hotine_Oblique_Mercator_Azimuth_Center",
		"Oblique_Mercator",
		"omerc"
	]
};
function th() {
	if (this.lat2 || (this.lat2 = this.lat1), this.k0 || (this.k0 = 1), this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, !(Math.abs(this.lat1 + this.lat2) < 1e-10)) {
		var t = this.b / this.a;
		this.e = Math.sqrt(1 - t * t);
		var e = Math.sin(this.lat1), a = Math.cos(this.lat1), i = pt(this.e, e, a), r = wt(this.e, this.lat1, e), s = Math.sin(this.lat2), o = Math.cos(this.lat2), n = pt(this.e, s, o), h = wt(this.e, this.lat2, s), c = Math.abs(Math.abs(this.lat0) - G) < 1e-10 ? 0 : wt(this.e, this.lat0, Math.sin(this.lat0));
		Math.abs(this.lat1 - this.lat2) > 1e-10 ? this.ns = Math.log(i / n) / Math.log(r / h) : this.ns = e, isNaN(this.ns) && (this.ns = e), this.f0 = i / (this.ns * Math.pow(r, this.ns)), this.rh = this.a * this.f0 * Math.pow(c, this.ns), this.title || (this.title = "Lambert Conformal Conic");
	}
}
function eh(t) {
	var e = t.x, a = t.y;
	Math.abs(2 * Math.abs(a) - Math.PI) <= 1e-10 && (a = _e(a) * (G - 2 * Oi));
	var i = Math.abs(Math.abs(a) - G), r, s;
	if (i > 1e-10) r = wt(this.e, a, Math.sin(a)), s = this.a * this.f0 * Math.pow(r, this.ns);
	else {
		if (i = a * this.ns, i <= 0) return null;
		s = 0;
	}
	var o = this.ns * D(e - this.long0);
	return t.x = this.k0 * (s * Math.sin(o)) + this.x0, t.y = this.k0 * (this.rh - s * Math.cos(o)) + this.y0, t;
}
function ah(t) {
	var e, a, i, r, s, o = (t.x - this.x0) / this.k0, n = this.rh - (t.y - this.y0) / this.k0;
	this.ns > 0 ? (e = Math.sqrt(o * o + n * n), a = 1) : (e = -Math.sqrt(o * o + n * n), a = -1);
	var h = 0;
	if (e !== 0 && (h = Math.atan2(a * o, a * n)), e !== 0 || this.ns > 0) {
		if (a = 1 / this.ns, i = Math.pow(e / (this.a * this.f0), a), r = ce(this.e, i), r === -9999) return null;
	} else r = -G;
	return s = D(h / this.ns + this.long0), t.x = s, t.y = r, t;
}
var rh = {
	init: th,
	forward: eh,
	inverse: ah,
	names: [
		"Lambert Tangential Conformal Conic Projection",
		"Lambert_Conformal_Conic",
		"Lambert_Conformal_Conic_1SP",
		"Lambert_Conformal_Conic_2SP",
		"lcc",
		"Lambert Conic Conformal (1SP)",
		"Lambert Conic Conformal (2SP)"
	]
};
function sh() {
	this.a = 6377397.155, this.es = .006674372230614, this.e = Math.sqrt(this.es), this.lat0 || (this.lat0 = .863937979737193), this.long0 || (this.long0 = .4334234309119251), this.k0 || (this.k0 = .9999), this.s45 = .785398163397448, this.s90 = 2 * this.s45, this.fi0 = this.lat0, this.e2 = this.es, this.e = Math.sqrt(this.e2), this.alfa = Math.sqrt(1 + this.e2 * Math.pow(Math.cos(this.fi0), 4) / (1 - this.e2)), this.uq = 1.04216856380474, this.u0 = Math.asin(Math.sin(this.fi0) / this.alfa), this.g = Math.pow((1 + this.e * Math.sin(this.fi0)) / (1 - this.e * Math.sin(this.fi0)), this.alfa * this.e / 2), this.k = Math.tan(this.u0 / 2 + this.s45) / Math.pow(Math.tan(this.fi0 / 2 + this.s45), this.alfa) * this.g, this.k1 = this.k0, this.n0 = this.a * Math.sqrt(1 - this.e2) / (1 - this.e2 * Math.pow(Math.sin(this.fi0), 2)), this.s0 = 1.37008346281555, this.n = Math.sin(this.s0), this.ro0 = this.k1 * this.n0 / Math.tan(this.s0), this.ad = this.s90 - this.uq;
}
function nh(t) {
	var e, a, i, r, s, o, n, h = t.x, c = t.y, d = D(h - this.long0);
	return e = Math.pow((1 + this.e * Math.sin(c)) / (1 - this.e * Math.sin(c)), this.alfa * this.e / 2), a = 2 * (Math.atan(this.k * Math.pow(Math.tan(c / 2 + this.s45), this.alfa) / e) - this.s45), i = -d * this.alfa, r = Math.asin(Math.cos(this.ad) * Math.sin(a) + Math.sin(this.ad) * Math.cos(a) * Math.cos(i)), s = Math.asin(Math.cos(a) * Math.sin(i) / Math.cos(r)), o = this.n * s, n = this.ro0 * Math.pow(Math.tan(this.s0 / 2 + this.s45), this.n) / Math.pow(Math.tan(r / 2 + this.s45), this.n), t.y = n * Math.cos(o) / 1, t.x = n * Math.sin(o) / 1, this.czech || (t.y *= -1, t.x *= -1), t;
}
function oh(t) {
	var e, a, i, r, s, o, n, h, c = t.x;
	t.x = t.y, t.y = c, this.czech || (t.y *= -1, t.x *= -1), o = Math.sqrt(t.x * t.x + t.y * t.y), s = Math.atan2(t.y, t.x), r = s / Math.sin(this.s0), i = 2 * (Math.atan(Math.pow(this.ro0 / o, 1 / this.n) * Math.tan(this.s0 / 2 + this.s45)) - this.s45), e = Math.asin(Math.cos(this.ad) * Math.sin(i) - Math.sin(this.ad) * Math.cos(i) * Math.cos(r)), a = Math.asin(Math.cos(i) * Math.sin(r) / Math.cos(e)), t.x = this.long0 - a / this.alfa, n = e, h = 0;
	var d = 0;
	do
		t.y = 2 * (Math.atan(Math.pow(this.k, -1 / this.alfa) * Math.pow(Math.tan(e / 2 + this.s45), 1 / this.alfa) * Math.pow((1 + this.e * Math.sin(n)) / (1 - this.e * Math.sin(n)), this.e / 2)) - this.s45), Math.abs(n - t.y) < 1e-10 && (h = 1), n = t.y, d += 1;
	while (h === 0 && d < 15);
	return d >= 15 ? null : t;
}
var fh = {
	init: sh,
	forward: nh,
	inverse: oh,
	names: ["Krovak", "krovak"]
};
function _t(t, e, a, i, r) {
	return t * r - e * Math.sin(2 * r) + a * Math.sin(4 * r) - i * Math.sin(6 * r);
}
function de(t) {
	return 1 - .25 * t * (1 + t / 16 * (3 + 1.25 * t));
}
function ve(t) {
	return .375 * t * (1 + .25 * t * (1 + .46875 * t));
}
function ge(t) {
	return .05859375 * t * t * (1 + .75 * t);
}
function ye(t) {
	return t * t * t * (35 / 3072);
}
function Ia(t, e, a) {
	var i = e * a;
	return t / Math.sqrt(1 - i * i);
}
function Dt(t) {
	return Math.abs(t) < G ? t : t - _e(t) * Math.PI;
}
function Be(t, e, a, i, r) {
	var s = t / e, o;
	for (var n = 0; n < 15; n++) if (o = (t - (e * s - a * Math.sin(2 * s) + i * Math.sin(4 * s) - r * Math.sin(6 * s))) / (e - 2 * a * Math.cos(2 * s) + 4 * i * Math.cos(4 * s) - 6 * r * Math.cos(6 * s)), s += o, Math.abs(o) <= 1e-10) return s;
	return NaN;
}
function lh() {
	this.sphere || (this.e0 = de(this.es), this.e1 = ve(this.es), this.e2 = ge(this.es), this.e3 = ye(this.es), this.ml0 = this.a * _t(this.e0, this.e1, this.e2, this.e3, this.lat0));
}
function ch(t) {
	var e, a, i = t.x, r = t.y;
	if (i = D(i - this.long0), this.sphere) e = this.a * Math.asin(Math.cos(r) * Math.sin(i)), a = this.a * (Math.atan2(Math.tan(r), Math.cos(i)) - this.lat0);
	else {
		var s = Math.sin(r), o = Math.cos(r), n = Ia(this.a, this.e, s), h = Math.tan(r) * Math.tan(r), c = i * Math.cos(r), d = c * c, f = this.es * o * o / (1 - this.es), _ = this.a * _t(this.e0, this.e1, this.e2, this.e3, r);
		e = n * c * (1 - d * h * (1 / 6 - (8 - h + 8 * f) * d / 120)), a = _ - this.ml0 + n * s / o * d * (.5 + (5 - h + 6 * f) * d / 24);
	}
	return t.x = e + this.x0, t.y = a + this.y0, t;
}
function uh(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e = t.x / this.a, a = t.y / this.a, i, r;
	if (this.sphere) {
		var s = a + this.lat0;
		i = Math.asin(Math.sin(s) * Math.cos(e)), r = Math.atan2(Math.tan(e), Math.cos(s));
	} else {
		var n = Be(this.ml0 / this.a + a, this.e0, this.e1, this.e2, this.e3);
		if (Math.abs(Math.abs(n) - G) <= 1e-10) return t.x = this.long0, t.y = G, a < 0 && (t.y *= -1), t;
		var h = Ia(this.a, this.e, Math.sin(n)), c = h * h * h / this.a / this.a * (1 - this.es), d = Math.pow(Math.tan(n), 2), f = e * this.a / h, _ = f * f;
		i = n - h * Math.tan(n) / c * f * f * (.5 - (1 + 3 * d) * f * f / 24), r = f * (1 - _ * (d / 3 + (1 + 3 * d) * d * _ / 15)) / Math.cos(n);
	}
	return t.x = D(r + this.long0), t.y = Dt(i), t;
}
var dh = {
	init: lh,
	forward: ch,
	inverse: uh,
	names: [
		"Cassini",
		"Cassini_Soldner",
		"cass"
	]
};
function Ct(t, e) {
	var a;
	return t > 1e-7 ? (a = t * e, (1 - t * t) * (e / (1 - a * a) - .5 / t * Math.log((1 - a) / (1 + a)))) : 2 * e;
}
function vh() {
	var t = Math.abs(this.lat0);
	if (Math.abs(t - G) < 1e-10 ? this.mode = this.lat0 < 0 ? 1 : 2 : Math.abs(t) < 1e-10 ? this.mode = 3 : this.mode = 4, this.es > 0) {
		var e;
		switch (this.qp = Ct(this.e, 1), this.mmf = .5 / (1 - this.es), this.apa = ph(this.es), this.mode) {
			case 2:
				this.dd = 1;
				break;
			case 1:
				this.dd = 1;
				break;
			case 3:
				this.rq = Math.sqrt(.5 * this.qp), this.dd = 1 / this.rq, this.xmf = 1, this.ymf = .5 * this.qp;
				break;
			case 4: this.rq = Math.sqrt(.5 * this.qp), e = Math.sin(this.lat0), this.sinb1 = Ct(this.e, e) / this.qp, this.cosb1 = Math.sqrt(1 - this.sinb1 * this.sinb1), this.dd = Math.cos(this.lat0) / (Math.sqrt(1 - this.es * e * e) * this.rq * this.cosb1), this.ymf = (this.xmf = this.rq) / this.dd, this.xmf *= this.dd;
		}
	} else this.mode === 4 && (this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0));
}
function gh(t) {
	var e, a, i, r, s, o, n, h, c, d, f = t.x, _ = t.y;
	if (f = D(f - this.long0), this.sphere) {
		if (s = Math.sin(_), d = Math.cos(_), i = Math.cos(f), this.mode === this.OBLIQ || this.mode === this.EQUIT) {
			if (a = this.mode === this.EQUIT ? 1 + d * i : 1 + this.sinph0 * s + this.cosph0 * d * i, a <= 1e-10) return null;
			a = Math.sqrt(2 / a), e = a * d * Math.sin(f), a *= this.mode === this.EQUIT ? s : this.cosph0 * s - this.sinph0 * d * i;
		} else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
			if (this.mode === this.N_POLE && (i = -i), Math.abs(_ + this.lat0) < 1e-10) return null;
			a = J - _ * .5, a = 2 * (this.mode === this.S_POLE ? Math.cos(a) : Math.sin(a)), e = a * Math.sin(f), a *= i;
		}
	} else {
		switch (n = 0, h = 0, c = 0, i = Math.cos(f), r = Math.sin(f), s = Math.sin(_), o = Ct(this.e, s), (this.mode === this.OBLIQ || this.mode === this.EQUIT) && (n = o / this.qp, h = Math.sqrt(1 - n * n)), this.mode) {
			case this.OBLIQ:
				c = 1 + this.sinb1 * n + this.cosb1 * h * i;
				break;
			case this.EQUIT:
				c = 1 + h * i;
				break;
			case this.N_POLE:
				c = G + _, o = this.qp - o;
				break;
			case this.S_POLE: c = _ - G, o = this.qp + o;
		}
		if (Math.abs(c) < 1e-10) return null;
		switch (this.mode) {
			case this.OBLIQ:
			case this.EQUIT:
				c = Math.sqrt(2 / c), this.mode === this.OBLIQ ? a = this.ymf * c * (this.cosb1 * n - this.sinb1 * h * i) : a = (c = Math.sqrt(2 / (1 + h * i))) * n * this.ymf, e = this.xmf * c * h * r;
				break;
			case this.N_POLE:
			case this.S_POLE: o >= 0 ? (e = (c = Math.sqrt(o)) * r, a = i * (this.mode === this.S_POLE ? c : -c)) : e = a = 0;
		}
	}
	return t.x = this.a * e + this.x0, t.y = this.a * a + this.y0, t;
}
function yh(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e = t.x / this.a, a = t.y / this.a, i, r, s, o, n, h, c;
	if (this.sphere) {
		var d = 0, f, _ = 0;
		if (f = Math.sqrt(e * e + a * a), r = f * .5, r > 1) return null;
		switch (r = 2 * Math.asin(r), (this.mode === this.OBLIQ || this.mode === this.EQUIT) && (_ = Math.sin(r), d = Math.cos(r)), this.mode) {
			case this.EQUIT:
				r = Math.abs(f) <= 1e-10 ? 0 : Math.asin(a * _ / f), e *= _, a = d * f;
				break;
			case this.OBLIQ:
				r = Math.abs(f) <= 1e-10 ? this.lat0 : Math.asin(d * this.sinph0 + a * _ * this.cosph0 / f), e *= _ * this.cosph0, a = (d - Math.sin(r) * this.sinph0) * f;
				break;
			case this.N_POLE:
				a = -a, r = G - r;
				break;
			case this.S_POLE: r -= G;
		}
		i = a === 0 && (this.mode === this.EQUIT || this.mode === this.OBLIQ) ? 0 : Math.atan2(e, a);
	} else {
		if (c = 0, this.mode === this.OBLIQ || this.mode === this.EQUIT) {
			if (e /= this.dd, a *= this.dd, h = Math.sqrt(e * e + a * a), h < 1e-10) return t.x = this.long0, t.y = this.lat0, t;
			o = 2 * Math.asin(.5 * h / this.rq), s = Math.cos(o), e *= o = Math.sin(o), this.mode === this.OBLIQ ? (c = s * this.sinb1 + a * o * this.cosb1 / h, n = this.qp * c, a = h * this.cosb1 * s - a * this.sinb1 * o) : (c = a * o / h, n = this.qp * c, a = h * s);
		} else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
			if (this.mode === this.N_POLE && (a = -a), n = e * e + a * a, !n) return t.x = this.long0, t.y = this.lat0, t;
			c = 1 - n / this.qp, this.mode === this.S_POLE && (c = -c);
		}
		i = Math.atan2(e, a), r = Ph(Math.asin(c), this.apa);
	}
	return t.x = D(this.long0 + i), t.y = r, t;
}
var mh = .3333333333333333, Mh = .17222222222222222, Eh = .10257936507936508, Sh = .06388888888888888, wh = .0664021164021164, bh = .016415012942191543;
function ph(t) {
	var e, a = [];
	return a[0] = t * mh, e = t * t, a[0] += e * Mh, a[1] = e * Sh, e *= t, a[0] += e * Eh, a[1] += e * wh, a[2] = e * bh, a;
}
function Ph(t, e) {
	var a = t + t;
	return t + e[0] * Math.sin(a) + e[1] * Math.sin(a + a) + e[2] * Math.sin(a + a + a);
}
var xh = {
	init: vh,
	forward: gh,
	inverse: yh,
	names: [
		"Lambert Azimuthal Equal Area",
		"Lambert_Azimuthal_Equal_Area",
		"laea"
	],
	S_POLE: 1,
	N_POLE: 2,
	EQUIT: 3,
	OBLIQ: 4
};
function Lt(t) {
	return Math.abs(t) > 1 && (t = t > 1 ? 1 : -1), Math.asin(t);
}
function Gh() {
	Math.abs(this.lat1 + this.lat2) < 1e-10 || (this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e3 = Math.sqrt(this.es), this.sin_po = Math.sin(this.lat1), this.cos_po = Math.cos(this.lat1), this.t1 = this.sin_po, this.con = this.sin_po, this.ms1 = pt(this.e3, this.sin_po, this.cos_po), this.qs1 = Ct(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat2), this.cos_po = Math.cos(this.lat2), this.t2 = this.sin_po, this.ms2 = pt(this.e3, this.sin_po, this.cos_po), this.qs2 = Ct(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat0), this.cos_po = Math.cos(this.lat0), this.t3 = this.sin_po, this.qs0 = Ct(this.e3, this.sin_po), Math.abs(this.lat1 - this.lat2) > 1e-10 ? this.ns0 = (this.ms1 * this.ms1 - this.ms2 * this.ms2) / (this.qs2 - this.qs1) : this.ns0 = this.con, this.c = this.ms1 * this.ms1 + this.ns0 * this.qs1, this.rh = this.a * Math.sqrt(this.c - this.ns0 * this.qs0) / this.ns0);
}
function Nh(t) {
	var e = t.x, a = t.y;
	this.sin_phi = Math.sin(a), this.cos_phi = Math.cos(a);
	var i = Ct(this.e3, this.sin_phi), r = this.a * Math.sqrt(this.c - this.ns0 * i) / this.ns0, s = this.ns0 * D(e - this.long0), o = r * Math.sin(s) + this.x0, n = this.rh - r * Math.cos(s) + this.y0;
	return t.x = o, t.y = n, t;
}
function Rh(t) {
	var e, a, i, r, s, o;
	return t.x -= this.x0, t.y = this.rh - t.y + this.y0, this.ns0 >= 0 ? (e = Math.sqrt(t.x * t.x + t.y * t.y), i = 1) : (e = -Math.sqrt(t.x * t.x + t.y * t.y), i = -1), r = 0, e !== 0 && (r = Math.atan2(i * t.x, i * t.y)), i = e * this.ns0 / this.a, this.sphere ? o = Math.asin((this.c - i * i) / (2 * this.ns0)) : (a = (this.c - i * i) / this.ns0, o = this.phi1z(this.e3, a)), s = D(r / this.ns0 + this.long0), t.x = s, t.y = o, t;
}
function Ih(t, e) {
	var a, i, r, s, o, n = Lt(.5 * e);
	if (t < 1e-10) return n;
	for (var h = t * t, c = 1; c <= 25; c++) if (a = Math.sin(n), i = Math.cos(n), r = t * a, s = 1 - r * r, o = .5 * s * s / i * (e / (1 - h) - a / s + .5 / t * Math.log((1 - r) / (1 + r))), n = n + o, Math.abs(o) <= 1e-7) return n;
	return null;
}
var Ch = {
	init: Gh,
	forward: Nh,
	inverse: Rh,
	names: [
		"Albers_Conic_Equal_Area",
		"Albers_Equal_Area",
		"Albers",
		"aea"
	],
	phi1z: Ih
};
function Oh() {
	this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0), this.infinity_dist = 1e3 * this.a, this.rc = 1;
}
function Lh(t) {
	var e, a, i, r, s, o, n, h, c = t.x, d = t.y;
	return i = D(c - this.long0), e = Math.sin(d), a = Math.cos(d), r = Math.cos(i), o = this.sin_p14 * e + this.cos_p14 * a * r, s = 1, o > 0 || Math.abs(o) <= 1e-10 ? (n = this.x0 + this.a * s * a * Math.sin(i) / o, h = this.y0 + this.a * s * (this.cos_p14 * e - this.sin_p14 * a * r) / o) : (n = this.x0 + this.infinity_dist * a * Math.sin(i), h = this.y0 + this.infinity_dist * (this.cos_p14 * e - this.sin_p14 * a * r)), t.x = n, t.y = h, t;
}
function Dh(t) {
	var e, a, i, r, s, o;
	return t.x = (t.x - this.x0) / this.a, t.y = (t.y - this.y0) / this.a, t.x /= this.k0, t.y /= this.k0, (e = Math.sqrt(t.x * t.x + t.y * t.y)) ? (r = Math.atan2(e, this.rc), a = Math.sin(r), i = Math.cos(r), o = Lt(i * this.sin_p14 + t.y * a * this.cos_p14 / e), s = Math.atan2(t.x * a, e * this.cos_p14 * i - t.y * this.sin_p14 * a), s = D(this.long0 + s)) : (o = this.phic0, s = 0), t.x = s, t.y = o, t;
}
var Bh = {
	init: Oh,
	forward: Lh,
	inverse: Dh,
	names: ["gnom"]
};
function Fh(t, e) {
	var a = 1 - (1 - t * t) / (2 * t) * Math.log((1 - t) / (1 + t));
	if (Math.abs(Math.abs(e) - a) < 1e-6) return e < 0 ? -1 * G : G;
	for (var i = Math.asin(.5 * e), r, s, o, n, h = 0; h < 30; h++) if (s = Math.sin(i), o = Math.cos(i), n = t * s, r = Math.pow(1 - n * n, 2) / (2 * o) * (e / (1 - t * t) - s / (1 - n * n) + .5 / t * Math.log((1 - n) / (1 + n))), i += r, Math.abs(r) <= 1e-10) return i;
	return NaN;
}
function qh() {
	this.sphere || (this.k0 = pt(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)));
}
function kh(t) {
	var e = t.x, a = t.y, i, r, s = D(e - this.long0);
	if (this.sphere) i = this.x0 + this.a * s * Math.cos(this.lat_ts), r = this.y0 + this.a * Math.sin(a) / Math.cos(this.lat_ts);
	else {
		var o = Ct(this.e, Math.sin(a));
		i = this.x0 + this.a * this.k0 * s, r = this.y0 + this.a * o * .5 / this.k0;
	}
	return t.x = i, t.y = r, t;
}
function $h(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e, a;
	return this.sphere ? (e = D(this.long0 + t.x / this.a / Math.cos(this.lat_ts)), a = Math.asin(t.y / this.a * Math.cos(this.lat_ts))) : (a = Fh(this.e, 2 * t.y * this.k0 / this.a), e = D(this.long0 + t.x / (this.a * this.k0))), t.x = e, t.y = a, t;
}
var zh = {
	init: qh,
	forward: kh,
	inverse: $h,
	names: ["cea"]
};
function Wh() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Equidistant Cylindrical (Plate Carre)", this.rc = Math.cos(this.lat_ts);
}
function Hh(t) {
	var e = t.x, a = t.y, i = D(e - this.long0), r = Dt(a - this.lat0);
	return t.x = this.x0 + this.a * i * this.rc, t.y = this.y0 + this.a * r, t;
}
function Vh(t) {
	var e = t.x, a = t.y;
	return t.x = D(this.long0 + (e - this.x0) / (this.a * this.rc)), t.y = Dt(this.lat0 + (a - this.y0) / this.a), t;
}
var Xh = {
	init: Wh,
	forward: Hh,
	inverse: Vh,
	names: [
		"Equirectangular",
		"Equidistant_Cylindrical",
		"Equidistant_Cylindrical_Spherical",
		"eqc"
	]
}, Ei = 20;
function Yh() {
	this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = de(this.es), this.e1 = ve(this.es), this.e2 = ge(this.es), this.e3 = ye(this.es), this.ml0 = this.a * _t(this.e0, this.e1, this.e2, this.e3, this.lat0);
}
function Qh(t) {
	var e = t.x, a = t.y, i, r, s, o = D(e - this.long0);
	if (s = o * Math.sin(a), this.sphere) Math.abs(a) <= 1e-10 ? (i = this.a * o, r = -1 * this.a * this.lat0) : (i = this.a * Math.sin(s) / Math.tan(a), r = this.a * (Dt(a - this.lat0) + (1 - Math.cos(s)) / Math.tan(a)));
	else if (Math.abs(a) <= 1e-10) i = this.a * o, r = -1 * this.ml0;
	else {
		var n = Ia(this.a, this.e, Math.sin(a)) / Math.tan(a);
		i = n * Math.sin(s), r = this.a * _t(this.e0, this.e1, this.e2, this.e3, a) - this.ml0 + n * (1 - Math.cos(s));
	}
	return t.x = i + this.x0, t.y = r + this.y0, t;
}
function Jh(t) {
	var e, a, i = t.x - this.x0, r = t.y - this.y0, s, o, n, h, c;
	if (this.sphere) if (Math.abs(r + this.a * this.lat0) <= 1e-10) e = D(i / this.a + this.long0), a = 0;
	else {
		o = this.lat0 + r / this.a, n = i * i / this.a / this.a + o * o, h = o;
		var d;
		for (s = Ei; s; --s) if (d = Math.tan(h), c = -1 * (o * (h * d + 1) - h - .5 * (h * h + n) * d) / ((h - o) / d - 1), h += c, Math.abs(c) <= 1e-10) {
			a = h;
			break;
		}
		e = D(this.long0 + Math.asin(i * Math.tan(h) / this.a) / Math.sin(a));
	}
	else if (Math.abs(r + this.ml0) <= 1e-10) a = 0, e = D(this.long0 + i / this.a);
	else {
		o = (this.ml0 + r) / this.a, n = i * i / this.a / this.a + o * o, h = o;
		var f, _, m, g, w;
		for (s = Ei; s; --s) if (w = this.e * Math.sin(h), f = Math.sqrt(1 - w * w) * Math.tan(h), _ = this.a * _t(this.e0, this.e1, this.e2, this.e3, h), m = this.e0 - 2 * this.e1 * Math.cos(2 * h) + 4 * this.e2 * Math.cos(4 * h) - 6 * this.e3 * Math.cos(6 * h), g = _ / this.a, c = (o * (f * g + 1) - g - .5 * f * (g * g + n)) / (this.es * Math.sin(2 * h) * (g * g + n - 2 * o * g) / (4 * f) + (o - g) * (f * m - 2 / Math.sin(2 * h)) - m), h -= c, Math.abs(c) <= 1e-10) {
			a = h;
			break;
		}
		f = Math.sqrt(1 - this.es * Math.pow(Math.sin(a), 2)) * Math.tan(a), e = D(this.long0 + Math.asin(i * f / this.a) / Math.sin(a));
	}
	return t.x = e, t.y = a, t;
}
var t0 = {
	init: Yh,
	forward: Qh,
	inverse: Jh,
	names: [
		"Polyconic",
		"American_Polyconic",
		"poly"
	]
};
function e0() {
	this.A = [], this.A[1] = .6399175073, this.A[2] = -.1358797613, this.A[3] = .063294409, this.A[4] = -.02526853, this.A[5] = .0117879, this.A[6] = -.0055161, this.A[7] = .0026906, this.A[8] = -.001333, this.A[9] = 67e-5, this.A[10] = -34e-5, this.B_re = [], this.B_im = [], this.B_re[1] = .7557853228, this.B_im[1] = 0, this.B_re[2] = .249204646, this.B_im[2] = .003371507, this.B_re[3] = -.001541739, this.B_im[3] = .04105856, this.B_re[4] = -.10162907, this.B_im[4] = .01727609, this.B_re[5] = -.26623489, this.B_im[5] = -.36249218, this.B_re[6] = -.6870983, this.B_im[6] = -1.1651967, this.C_re = [], this.C_im = [], this.C_re[1] = 1.3231270439, this.C_im[1] = 0, this.C_re[2] = -.577245789, this.C_im[2] = -.007809598, this.C_re[3] = .508307513, this.C_im[3] = -.112208952, this.C_re[4] = -.15094762, this.C_im[4] = .18200602, this.C_re[5] = 1.01418179, this.C_im[5] = 1.64497696, this.C_re[6] = 1.9660549, this.C_im[6] = 2.5127645, this.D = [], this.D[1] = 1.5627014243, this.D[2] = .5185406398, this.D[3] = -.03333098, this.D[4] = -.1052906, this.D[5] = -.0368594, this.D[6] = .007317, this.D[7] = .0122, this.D[8] = .00394, this.D[9] = -.0013;
}
function a0(t) {
	var e, a = t.x, i = t.y - this.lat0, r = a - this.long0, s = i / ie * 1e-5, o = r, n = 1, h = 0;
	for (e = 1; e <= 10; e++) n = n * s, h = h + this.A[e] * n;
	var c = h, d = o, f = 1, _ = 0, m, g, w = 0, b = 0;
	for (e = 1; e <= 6; e++) m = f * c - _ * d, g = _ * c + f * d, f = m, _ = g, w = w + this.B_re[e] * f - this.B_im[e] * _, b = b + this.B_im[e] * f + this.B_re[e] * _;
	return t.x = b * this.a + this.x0, t.y = w * this.a + this.y0, t;
}
function i0(t) {
	var e, a = t.x, i = t.y, r = a - this.x0, s = (i - this.y0) / this.a, o = r / this.a, n = 1, h = 0, c, d, f = 0, _ = 0;
	for (e = 1; e <= 6; e++) c = n * s - h * o, d = h * s + n * o, n = c, h = d, f = f + this.C_re[e] * n - this.C_im[e] * h, _ = _ + this.C_im[e] * n + this.C_re[e] * h;
	for (var m = 0; m < this.iterations; m++) {
		var g = f, w = _, b, S, P = s, I = o;
		for (e = 2; e <= 6; e++) b = g * f - w * _, S = w * f + g * _, g = b, w = S, P = P + (e - 1) * (this.B_re[e] * g - this.B_im[e] * w), I = I + (e - 1) * (this.B_im[e] * g + this.B_re[e] * w);
		g = 1, w = 0;
		var q = this.B_re[1], U = this.B_im[1];
		for (e = 2; e <= 6; e++) b = g * f - w * _, S = w * f + g * _, g = b, w = S, q = q + e * (this.B_re[e] * g - this.B_im[e] * w), U = U + e * (this.B_im[e] * g + this.B_re[e] * w);
		var A = q * q + U * U;
		f = (P * q + I * U) / A, _ = (I * q - P * U) / A;
	}
	var B = f, k = _, j = 1, N = 0;
	for (e = 1; e <= 9; e++) j = j * B, N = N + this.D[e] * j;
	var T = this.lat0 + N * ie * 1e5;
	return t.x = this.long0 + k, t.y = T, t;
}
var s0 = {
	init: e0,
	forward: a0,
	inverse: i0,
	names: ["New_Zealand_Map_Grid", "nzmg"]
};
function n0() {}
function o0(t) {
	var e = t.x, a = t.y, i = D(e - this.long0), r = this.x0 + this.a * i, s = this.y0 + this.a * Math.log(Math.tan(Math.PI / 4 + a / 2.5)) * 1.25;
	return t.x = r, t.y = s, t;
}
function h0(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e = D(this.long0 + t.x / this.a), a = 2.5 * (Math.atan(Math.exp(.8 * t.y / this.a)) - Math.PI / 4);
	return t.x = e, t.y = a, t;
}
var l0 = {
	init: n0,
	forward: o0,
	inverse: h0,
	names: ["Miller_Cylindrical", "mill"]
}, c0 = 20;
function u0() {
	this.sphere ? (this.n = 1, this.m = 0, this.es = 0, this.C_y = Math.sqrt((this.m + 1) / this.n), this.C_x = this.C_y / (this.m + 1)) : this.en = Pa(this.es);
}
function _0(t) {
	var e, a, i = t.x, r = t.y;
	if (i = D(i - this.long0), this.sphere) {
		if (!this.m) r = this.n !== 1 ? Math.asin(this.n * Math.sin(r)) : r;
		else for (var s = this.n * Math.sin(r), o = c0; o; --o) {
			var n = (this.m * r + Math.sin(r) - s) / (this.m + Math.cos(r));
			if (r -= n, Math.abs(n) < 1e-10) break;
		}
		e = this.a * this.C_x * i * (this.m + Math.cos(r)), a = this.a * this.C_y * r;
	} else {
		var h = Math.sin(r), c = Math.cos(r);
		a = this.a * Yt(r, h, c, this.en), e = this.a * i * c / Math.sqrt(1 - this.es * h * h);
	}
	return t.x = e, t.y = a, t;
}
function d0(t) {
	var e, a, i, r;
	return t.x -= this.x0, i = t.x / this.a, t.y -= this.y0, e = t.y / this.a, this.sphere ? (e /= this.C_y, i = i / (this.C_x * (this.m + Math.cos(e))), this.m ? e = Lt((this.m * e + Math.sin(e)) / this.n) : this.n !== 1 && (e = Lt(Math.sin(e) / this.n)), i = D(i + this.long0), e = Dt(e)) : (e = Aa(t.y / this.a, this.es, this.en), r = Math.abs(e), r < G ? (r = Math.sin(e), a = this.long0 + t.x * Math.sqrt(1 - this.es * r * r) / (this.a * Math.cos(e)), i = D(a)) : r - 1e-10 < G && (i = this.long0)), t.x = i, t.y = e, t;
}
var g0 = {
	init: u0,
	forward: _0,
	inverse: d0,
	names: ["Sinusoidal", "sinu"]
};
function y0() {}
function m0(t) {
	for (var e = t.x, a = t.y, i = D(e - this.long0), r = a, s = Math.PI * Math.sin(a);;) {
		var o = -(r + Math.sin(r) - s) / (1 + Math.cos(r));
		if (r += o, Math.abs(o) < 1e-10) break;
	}
	r /= 2, Math.PI / 2 - Math.abs(a) < 1e-10 && (i = 0);
	var n = .900316316158 * this.a * i * Math.cos(r) + this.x0, h = 1.4142135623731 * this.a * Math.sin(r) + this.y0;
	return t.x = n, t.y = h, t;
}
function M0(t) {
	var e, a;
	t.x -= this.x0, t.y -= this.y0, a = t.y / (1.4142135623731 * this.a), Math.abs(a) > .999999999999 && (a = .999999999999), e = Math.asin(a);
	var i = D(this.long0 + t.x / (.900316316158 * this.a * Math.cos(e)));
	i < -Math.PI && (i = -Math.PI), i > Math.PI && (i = Math.PI), a = (2 * e + Math.sin(2 * e)) / Math.PI, Math.abs(a) > 1 && (a = 1);
	var r = Math.asin(a);
	return t.x = i, t.y = r, t;
}
var S0 = {
	init: y0,
	forward: m0,
	inverse: M0,
	names: ["Mollweide", "moll"]
};
function w0() {
	Math.abs(this.lat1 + this.lat2) < 1e-10 || (this.lat2 = this.lat2 || this.lat1, this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = de(this.es), this.e1 = ve(this.es), this.e2 = ge(this.es), this.e3 = ye(this.es), this.sin_phi = Math.sin(this.lat1), this.cos_phi = Math.cos(this.lat1), this.ms1 = pt(this.e, this.sin_phi, this.cos_phi), this.ml1 = _t(this.e0, this.e1, this.e2, this.e3, this.lat1), Math.abs(this.lat1 - this.lat2) < 1e-10 ? this.ns = this.sin_phi : (this.sin_phi = Math.sin(this.lat2), this.cos_phi = Math.cos(this.lat2), this.ms2 = pt(this.e, this.sin_phi, this.cos_phi), this.ml2 = _t(this.e0, this.e1, this.e2, this.e3, this.lat2), this.ns = (this.ms1 - this.ms2) / (this.ml2 - this.ml1)), this.g = this.ml1 + this.ms1 / this.ns, this.ml0 = _t(this.e0, this.e1, this.e2, this.e3, this.lat0), this.rh = this.a * (this.g - this.ml0));
}
function b0(t) {
	var e = t.x, a = t.y, i;
	if (this.sphere) i = this.a * (this.g - a);
	else {
		var r = _t(this.e0, this.e1, this.e2, this.e3, a);
		i = this.a * (this.g - r);
	}
	var s = this.ns * D(e - this.long0), o = this.x0 + i * Math.sin(s), n = this.y0 + this.rh - i * Math.cos(s);
	return t.x = o, t.y = n, t;
}
function p0(t) {
	t.x -= this.x0, t.y = this.rh - t.y + this.y0;
	var e, a, i, r;
	this.ns >= 0 ? (a = Math.sqrt(t.x * t.x + t.y * t.y), e = 1) : (a = -Math.sqrt(t.x * t.x + t.y * t.y), e = -1);
	var s = 0;
	if (a !== 0 && (s = Math.atan2(e * t.x, e * t.y)), this.sphere) return r = D(this.long0 + s / this.ns), i = Dt(this.g - a / this.a), t.x = r, t.y = i, t;
	return i = Be(this.g - a / this.a, this.e0, this.e1, this.e2, this.e3), r = D(this.long0 + s / this.ns), t.x = r, t.y = i, t;
}
var A0 = {
	init: w0,
	forward: b0,
	inverse: p0,
	names: ["Equidistant_Conic", "eqdc"]
};
function x0() {
	this.R = this.a;
}
function G0(t) {
	var e = t.x, a = t.y, i = D(e - this.long0), r, s;
	Math.abs(a) <= 1e-10 && (r = this.x0 + this.R * i, s = this.y0);
	var o = Lt(2 * Math.abs(a / Math.PI));
	(Math.abs(i) <= 1e-10 || Math.abs(Math.abs(a) - G) <= 1e-10) && (r = this.x0, a >= 0 ? s = this.y0 + Math.PI * this.R * Math.tan(.5 * o) : s = this.y0 + Math.PI * this.R * -Math.tan(.5 * o));
	var n = .5 * Math.abs(Math.PI / i - i / Math.PI), h = n * n, c = Math.sin(o), d = Math.cos(o), f = d / (c + d - 1), _ = f * f, m = f * (2 / c - 1), g = m * m, w = Math.PI * this.R * (n * (f - g) + Math.sqrt(h * (f - g) * (f - g) - (g + h) * (_ - g))) / (g + h);
	i < 0 && (w = -w), r = this.x0 + w;
	var b = h + f;
	return w = Math.PI * this.R * (m * b - n * Math.sqrt((g + h) * (h + 1) - b * b)) / (g + h), a >= 0 ? s = this.y0 + w : s = this.y0 - w, t.x = r, t.y = s, t;
}
function N0(t) {
	var e, a, i, r, s, o, n, h, c, d, f, _, m;
	return t.x -= this.x0, t.y -= this.y0, f = Math.PI * this.R, i = t.x / f, r = t.y / f, s = i * i + r * r, o = -Math.abs(r) * (1 + s), n = o - 2 * r * r + i * i, h = -2 * o + 1 + 2 * r * r + s * s, m = r * r / h + (2 * n * n * n / h / h / h - 9 * o * n / h / h) / 27, c = (o - n * n / 3 / h) / h, d = 2 * Math.sqrt(-c / 3), f = 3 * m / c / d, Math.abs(f) > 1 && (f >= 0 ? f = 1 : f = -1), _ = Math.acos(f) / 3, t.y >= 0 ? a = (-d * Math.cos(_ + Math.PI / 3) - n / 3 / h) * Math.PI : a = -(-d * Math.cos(_ + Math.PI / 3) - n / 3 / h) * Math.PI, Math.abs(i) < 1e-10 ? e = this.long0 : e = D(this.long0 + Math.PI * (s - 1 + Math.sqrt(1 + 2 * (i * i - r * r) + s * s)) / 2 / i), t.x = e, t.y = a, t;
}
var I0 = {
	init: x0,
	forward: G0,
	inverse: N0,
	names: [
		"Van_der_Grinten_I",
		"VanDerGrinten",
		"Van_der_Grinten",
		"vandg"
	]
};
function T0(t, e, a, i, r, s) {
	const o = i - e, n = Math.atan((1 - s) * Math.tan(t)), h = Math.atan((1 - s) * Math.tan(a)), c = Math.sin(n), d = Math.cos(n), f = Math.sin(h), _ = Math.cos(h);
	let m = o, g, w = 100, b, S, P, I, q, U, A, B, k, j, N, T, L, O;
	do {
		if (b = Math.sin(m), S = Math.cos(m), P = Math.sqrt(_ * b * (_ * b) + (d * f - c * _ * S) * (d * f - c * _ * S)), P === 0) return {
			azi1: 0,
			s12: 0
		};
		I = c * f + d * _ * S, q = Math.atan2(P, I), U = d * _ * b / P, A = 1 - U * U, B = A !== 0 ? I - 2 * c * f / A : 0, k = s / 16 * A * (4 + s * (4 - 3 * A)), g = m, m = o + (1 - k) * s * U * (q + k * P * (B + k * I * (-1 + 2 * B * B)));
	} while (Math.abs(m - g) > 1e-12 && --w > 0);
	return w === 0 ? {
		azi1: NaN,
		s12: NaN
	} : (j = A * (r * r - r * (1 - s) * (r * (1 - s))) / (r * (1 - s) * (r * (1 - s))), N = 1 + j / 16384 * (4096 + j * (-768 + j * (320 - 175 * j))), T = j / 1024 * (256 + j * (-128 + j * (74 - 47 * j))), L = T * P * (B + T / 4 * (I * (-1 + 2 * B * B) - T / 6 * B * (-3 + 4 * P * P) * (-3 + 4 * B * B))), O = r * (1 - s) * N * (q - L), {
		azi1: Math.atan2(_ * b, d * f - c * _ * S),
		s12: O
	});
}
function C0(t, e, a, i, r, s) {
	const o = Math.atan((1 - s) * Math.tan(t)), n = Math.sin(o), h = Math.cos(o), c = Math.sin(a), d = Math.cos(a), f = Math.atan2(n, h * d), _ = h * c, m = 1 - _ * _, g = m * (r * r - r * (1 - s) * (r * (1 - s))) / (r * (1 - s) * (r * (1 - s))), w = 1 + g / 16384 * (4096 + g * (-768 + g * (320 - 175 * g))), b = g / 1024 * (256 + g * (-128 + g * (74 - 47 * g)));
	let S = i / (r * (1 - s) * w), P, I = 100, q, U, A, B;
	do
		q = Math.cos(2 * f + S), U = Math.sin(S), A = Math.cos(S), B = b * U * (q + b / 4 * (A * (-1 + 2 * q * q) - b / 6 * q * (-3 + 4 * U * U) * (-3 + 4 * q * q))), P = S, S = i / (r * (1 - s) * w) + B;
	while (Math.abs(S - P) > 1e-12 && --I > 0);
	if (I === 0) return {
		lat2: NaN,
		lon2: NaN
	};
	const k = n * U - h * A * d, j = Math.atan2(n * A + h * U * d, (1 - s) * Math.sqrt(_ * _ + k * k)), N = Math.atan2(U * c, h * A - n * U * d), T = s / 16 * m * (4 + s * (4 - 3 * m));
	return {
		lat2: j,
		lon2: e + (N - (1 - T) * s * _ * (S + T * U * (q + T * A * (-1 + 2 * q * q))))
	};
}
function O0() {
	this.sin_p12 = Math.sin(this.lat0), this.cos_p12 = Math.cos(this.lat0), this.f = this.es / (1 + Math.sqrt(1 - this.es));
}
function L0(t) {
	var e = t.x, a = t.y, i = Math.sin(t.y), r = Math.cos(t.y), s = D(e - this.long0), o, n, h, c, d, f, _, m, g, w, b;
	return this.sphere ? Math.abs(this.sin_p12 - 1) <= 1e-10 ? (t.x = this.x0 + this.a * (G - a) * Math.sin(s), t.y = this.y0 - this.a * (G - a) * Math.cos(s), t) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (t.x = this.x0 + this.a * (G + a) * Math.sin(s), t.y = this.y0 + this.a * (G + a) * Math.cos(s), t) : (g = this.sin_p12 * i + this.cos_p12 * r * Math.cos(s), _ = Math.acos(g), m = _ ? _ / Math.sin(_) : 1, t.x = this.x0 + this.a * m * r * Math.sin(s), t.y = this.y0 + this.a * m * (this.cos_p12 * i - this.sin_p12 * r * Math.cos(s)), t) : (o = de(this.es), n = ve(this.es), h = ge(this.es), c = ye(this.es), Math.abs(this.sin_p12 - 1) <= 1e-10 ? (d = this.a * _t(o, n, h, c, G), f = this.a * _t(o, n, h, c, a), t.x = this.x0 + (d - f) * Math.sin(s), t.y = this.y0 - (d - f) * Math.cos(s), t) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (d = this.a * _t(o, n, h, c, G), f = this.a * _t(o, n, h, c, a), t.x = this.x0 + (d + f) * Math.sin(s), t.y = this.y0 + (d + f) * Math.cos(s), t) : Math.abs(e) < 1e-10 && Math.abs(a - this.lat0) < 1e-10 ? (t.x = t.y = 0, t) : (w = T0(this.lat0, this.long0, a, e, this.a, this.f), b = w.azi1, t.x = w.s12 * Math.sin(b), t.y = w.s12 * Math.cos(b), t));
}
function D0(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e, a, i, r, s, o, n, h, c, d, f, _, m, g, w, b;
	return this.sphere ? (e = Math.sqrt(t.x * t.x + t.y * t.y), e > 2 * G * this.a ? void 0 : (a = e / this.a, i = Math.sin(a), r = Math.cos(a), s = this.long0, Math.abs(e) <= 1e-10 ? o = this.lat0 : (o = Lt(r * this.sin_p12 + t.y * i * this.cos_p12 / e), n = Math.abs(this.lat0) - G, Math.abs(n) <= 1e-10 ? this.lat0 >= 0 ? s = D(this.long0 + Math.atan2(t.x, -t.y)) : s = D(this.long0 - Math.atan2(-t.x, t.y)) : s = D(this.long0 + Math.atan2(t.x * i, e * this.cos_p12 * r - t.y * this.sin_p12 * i))), t.x = s, t.y = o, t)) : (h = de(this.es), c = ve(this.es), d = ge(this.es), f = ye(this.es), Math.abs(this.sin_p12 - 1) <= 1e-10 ? (_ = this.a * _t(h, c, d, f, G), e = Math.sqrt(t.x * t.x + t.y * t.y), m = _ - e, o = Be(m / this.a, h, c, d, f), s = D(this.long0 + Math.atan2(t.x, -1 * t.y)), t.x = s, t.y = o, t) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (_ = this.a * _t(h, c, d, f, G), e = Math.sqrt(t.x * t.x + t.y * t.y), m = e - _, o = Be(m / this.a, h, c, d, f), s = D(this.long0 + Math.atan2(t.x, t.y)), t.x = s, t.y = o, t) : (g = Math.atan2(t.x, t.y), w = Math.sqrt(t.x * t.x + t.y * t.y), b = C0(this.lat0, this.long0, g, w, this.a, this.f), t.x = b.lon2, t.y = b.lat2, t));
}
var B0 = {
	init: O0,
	forward: L0,
	inverse: D0,
	names: ["Azimuthal_Equidistant", "aeqd"]
};
function F0() {
	this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0);
}
function q0(t) {
	var e, a, i, r, s, o, n, h, c = t.x, d = t.y;
	return i = D(c - this.long0), e = Math.sin(d), a = Math.cos(d), r = Math.cos(i), o = this.sin_p14 * e + this.cos_p14 * a * r, s = 1, (o > 0 || Math.abs(o) <= 1e-10) && (n = this.a * s * a * Math.sin(i), h = this.y0 + this.a * s * (this.cos_p14 * e - this.sin_p14 * a * r)), t.x = n, t.y = h, t;
}
function k0(t) {
	var e, a, i, r, s, o, n;
	return t.x -= this.x0, t.y -= this.y0, e = Math.sqrt(t.x * t.x + t.y * t.y), a = Lt(e / this.a), i = Math.sin(a), r = Math.cos(a), o = this.long0, Math.abs(e) <= 1e-10 ? (n = this.lat0, t.x = o, t.y = n, t) : (n = Lt(r * this.sin_p14 + t.y * i * this.cos_p14 / e), s = Math.abs(this.lat0) - G, Math.abs(s) <= 1e-10 ? (this.lat0 >= 0 ? o = D(this.long0 + Math.atan2(t.x, -t.y)) : o = D(this.long0 - Math.atan2(-t.x, t.y)), t.x = o, t.y = n, t) : (o = D(this.long0 + Math.atan2(t.x * i, e * this.cos_p14 * r - t.y * this.sin_p14 * i)), t.x = o, t.y = n, t));
}
var j0 = {
	init: F0,
	forward: q0,
	inverse: k0,
	names: ["ortho"]
}, nt = {
	FRONT: 1,
	RIGHT: 2,
	BACK: 3,
	LEFT: 4,
	TOP: 5,
	BOTTOM: 6
}, Z = {
	AREA_0: 1,
	AREA_1: 2,
	AREA_2: 3,
	AREA_3: 4
};
function z0() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Quadrilateralized Spherical Cube", this.lat0 >= G - J / 2 ? this.face = nt.TOP : this.lat0 <= -(G - J / 2) ? this.face = nt.BOTTOM : Math.abs(this.long0) <= J ? this.face = nt.FRONT : Math.abs(this.long0) <= G + J ? this.face = this.long0 > 0 ? nt.RIGHT : nt.LEFT : this.face = nt.BACK, this.es !== 0 && (this.one_minus_f = 1 - (this.a - this.b) / this.a, this.one_minus_f_squared = this.one_minus_f * this.one_minus_f);
}
function W0(t) {
	var e = {
		x: 0,
		y: 0
	}, a, i, r, s, o, n, h = { value: 0 };
	if (t.x -= this.long0, this.es !== 0 ? a = Math.atan(this.one_minus_f_squared * Math.tan(t.y)) : a = t.y, i = t.x, this.face === nt.TOP) s = G - a, i >= J && i <= G + J ? (h.value = Z.AREA_0, r = i - G) : i > G + J || i <= -(G + J) ? (h.value = Z.AREA_1, r = i > 0 ? i - ot : i + ot) : i > -(G + J) && i <= -J ? (h.value = Z.AREA_2, r = i + G) : (h.value = Z.AREA_3, r = i);
	else if (this.face === nt.BOTTOM) s = G + a, i >= J && i <= G + J ? (h.value = Z.AREA_0, r = -i + G) : i < J && i >= -J ? (h.value = Z.AREA_1, r = -i) : i < -J && i >= -(G + J) ? (h.value = Z.AREA_2, r = -i - G) : (h.value = Z.AREA_3, r = i > 0 ? -i + ot : -i - ot);
	else {
		var c, d, f, _, m, g, w;
		this.face === nt.RIGHT ? i = Vt(i, +G) : this.face === nt.BACK ? i = Vt(i, +ot) : this.face === nt.LEFT && (i = Vt(i, -G)), _ = Math.sin(a), m = Math.cos(a), g = Math.sin(i), w = Math.cos(i), c = m * w, d = m * g, f = _, this.face === nt.FRONT ? (s = Math.acos(c), r = xe(s, f, d, h)) : this.face === nt.RIGHT ? (s = Math.acos(d), r = xe(s, f, -c, h)) : this.face === nt.BACK ? (s = Math.acos(-c), r = xe(s, f, -d, h)) : this.face === nt.LEFT ? (s = Math.acos(-d), r = xe(s, f, c, h)) : (s = r = 0, h.value = Z.AREA_0);
	}
	return n = Math.atan(12 / ot * (r + Math.acos(Math.sin(r) * Math.cos(J)) - G)), o = Math.sqrt((1 - Math.cos(s)) / (Math.cos(n) * Math.cos(n)) / (1 - Math.cos(Math.atan(1 / Math.cos(r))))), h.value === Z.AREA_1 ? n += G : h.value === Z.AREA_2 ? n += ot : h.value === Z.AREA_3 && (n += 1.5 * ot), e.x = o * Math.cos(n), e.y = o * Math.sin(n), e.x = e.x * this.a + this.x0, e.y = e.y * this.a + this.y0, t.x = e.x, t.y = e.y, t;
}
function H0(t) {
	var e = {
		lam: 0,
		phi: 0
	}, a, i, r, s, o, n, h, c, d, f = { value: 0 };
	if (t.x = (t.x - this.x0) / this.a, t.y = (t.y - this.y0) / this.a, i = Math.atan(Math.sqrt(t.x * t.x + t.y * t.y)), a = Math.atan2(t.y, t.x), t.x >= 0 && t.x >= Math.abs(t.y) ? f.value = Z.AREA_0 : t.y >= 0 && t.y >= Math.abs(t.x) ? (f.value = Z.AREA_1, a -= G) : t.x < 0 && -t.x >= Math.abs(t.y) ? (f.value = Z.AREA_2, a = a < 0 ? a + ot : a - ot) : (f.value = Z.AREA_3, a += G), d = ot / 12 * Math.tan(a), o = Math.sin(d) / (Math.cos(d) - 1 / Math.sqrt(2)), n = Math.atan(o), r = Math.cos(a), s = Math.tan(i), h = 1 - r * r * s * s * (1 - Math.cos(Math.atan(1 / Math.cos(n)))), h < -1 ? h = -1 : h > 1 && (h = 1), this.face === nt.TOP) c = Math.acos(h), e.phi = G - c, f.value === Z.AREA_0 ? e.lam = n + G : f.value === Z.AREA_1 ? e.lam = n < 0 ? n + ot : n - ot : f.value === Z.AREA_2 ? e.lam = n - G : e.lam = n;
	else if (this.face === nt.BOTTOM) c = Math.acos(h), e.phi = c - G, f.value === Z.AREA_0 ? e.lam = -n + G : f.value === Z.AREA_1 ? e.lam = -n : f.value === Z.AREA_2 ? e.lam = -n - G : e.lam = n < 0 ? -n - ot : -n + ot;
	else {
		var _ = h, m, g;
		d = _ * _, d >= 1 ? g = 0 : g = Math.sqrt(1 - d) * Math.sin(n), d += g * g, d >= 1 ? m = 0 : m = Math.sqrt(1 - d), f.value === Z.AREA_1 ? (d = m, m = -g, g = d) : f.value === Z.AREA_2 ? (m = -m, g = -g) : f.value === Z.AREA_3 && (d = m, m = g, g = -d), this.face === nt.RIGHT ? (d = _, _ = -m, m = d) : this.face === nt.BACK ? (_ = -_, m = -m) : this.face === nt.LEFT && (d = _, _ = m, m = -d), e.phi = Math.acos(-g) - G, e.lam = Math.atan2(m, _), this.face === nt.RIGHT ? e.lam = Vt(e.lam, -G) : this.face === nt.BACK ? e.lam = Vt(e.lam, -ot) : this.face === nt.LEFT && (e.lam = Vt(e.lam, +G));
	}
	if (this.es !== 0) {
		var w = e.phi < 0 ? 1 : 0, b = Math.tan(e.phi), S = this.b / Math.sqrt(b * b + this.one_minus_f_squared);
		e.phi = Math.atan(Math.sqrt(this.a * this.a - S * S) / (this.one_minus_f * S)), w && (e.phi = -e.phi);
	}
	return e.lam += this.long0, t.x = e.lam, t.y = e.phi, t;
}
function xe(t, e, a, i) {
	var r;
	return t < 1e-10 ? (i.value = Z.AREA_0, r = 0) : (r = Math.atan2(e, a), Math.abs(r) <= J ? i.value = Z.AREA_0 : r > J && r <= G + J ? (i.value = Z.AREA_1, r -= G) : r > G + J || r <= -(G + J) ? (i.value = Z.AREA_2, r = r >= 0 ? r - ot : r + ot) : (i.value = Z.AREA_3, r += G)), r;
}
function Vt(t, e) {
	var a = t + e;
	return a < -3.14159265359 ? a += fe : a > 3.14159265359 && (a -= fe), a;
}
var K0 = {
	init: z0,
	forward: W0,
	inverse: H0,
	names: [
		"Quadrilateralized Spherical Cube",
		"Quadrilateralized_Spherical_Cube",
		"qsc"
	]
}, ya = [
	[
		1,
		22199e-21,
		-715515e-10,
		31103e-10
	],
	[
		.9986,
		-482243e-9,
		-24897e-9,
		-13309e-10
	],
	[
		.9954,
		-83103e-8,
		-448605e-10,
		-9.86701e-7
	],
	[
		.99,
		-.00135364,
		-59661e-9,
		36777e-10
	],
	[
		.9822,
		-.00167442,
		-449547e-11,
		-572411e-11
	],
	[
		.973,
		-.00214868,
		-903571e-10,
		1.8736e-8
	],
	[
		.96,
		-.00305085,
		-900761e-10,
		164917e-11
	],
	[
		.9427,
		-.00382792,
		-653386e-10,
		-26154e-10
	],
	[
		.9216,
		-.00467746,
		-10457e-8,
		481243e-11
	],
	[
		.8962,
		-.00536223,
		-323831e-10,
		-543432e-11
	],
	[
		.8679,
		-.00609363,
		-113898e-9,
		332484e-11
	],
	[
		.835,
		-.00698325,
		-640253e-10,
		9.34959e-7
	],
	[
		.7986,
		-.00755338,
		-500009e-10,
		9.35324e-7
	],
	[
		.7597,
		-.00798324,
		-35971e-9,
		-227626e-11
	],
	[
		.7186,
		-.00851367,
		-701149e-10,
		-86303e-10
	],
	[
		.6732,
		-.00986209,
		-199569e-9,
		191974e-10
	],
	[
		.6213,
		-.010418,
		883923e-10,
		624051e-11
	],
	[
		.5722,
		-.00906601,
		182e-6,
		624051e-11
	],
	[
		.5322,
		-.00677797,
		275608e-9,
		624051e-11
	]
], ae = [
	[
		-520417e-23,
		.0124,
		121431e-23,
		-845284e-16
	],
	[
		.062,
		.0124,
		-1.26793e-9,
		422642e-15
	],
	[
		.124,
		.0124,
		5.07171e-9,
		-1.60604e-9
	],
	[
		.186,
		.0123999,
		-1.90189e-8,
		6.00152e-9
	],
	[
		.248,
		.0124002,
		7.10039e-8,
		-2.24e-8
	],
	[
		.31,
		.0123992,
		-2.64997e-7,
		8.35986e-8
	],
	[
		.372,
		.0124029,
		9.88983e-7,
		-3.11994e-7
	],
	[
		.434,
		.0123893,
		-369093e-11,
		-4.35621e-7
	],
	[
		.4958,
		.0123198,
		-102252e-10,
		-3.45523e-7
	],
	[
		.5571,
		.0121916,
		-154081e-10,
		-5.82288e-7
	],
	[
		.6176,
		.0119938,
		-241424e-10,
		-5.25327e-7
	],
	[
		.6769,
		.011713,
		-320223e-10,
		-5.16405e-7
	],
	[
		.7346,
		.0113541,
		-397684e-10,
		-6.09052e-7
	],
	[
		.7903,
		.0109107,
		-489042e-10,
		-104739e-11
	],
	[
		.8435,
		.0103431,
		-64615e-9,
		-1.40374e-9
	],
	[
		.8936,
		.00969686,
		-64636e-9,
		-8547e-9
	],
	[
		.9394,
		.00840947,
		-192841e-9,
		-42106e-10
	],
	[
		.9761,
		.00616527,
		-256e-6,
		-42106e-10
	],
	[
		1,
		.00328947,
		-319159e-9,
		-42106e-10
	]
], ar = .8487, ir = 1.3523, rr = Kt / 5, X0 = 1 / rr, Wt = 18, Fe = function(t, e) {
	return t[0] + e * (t[1] + e * (t[2] + e * t[3]));
}, Y0 = function(t, e) {
	return t[1] + e * (2 * t[2] + e * 3 * t[3]);
};
function Q0(t, e, a, i) {
	for (var r = e; i; --i) {
		var s = t(r);
		if (r -= s, Math.abs(s) < a) break;
	}
	return r;
}
function J0() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.long0 = this.long0 || 0, this.es = 0, this.title = this.title || "Robinson";
}
function Z0(t) {
	var e = D(t.x - this.long0), a = Math.abs(t.y), i = Math.floor(a * rr);
	i < 0 ? i = 0 : i >= Wt && (i = Wt - 1), a = Kt * (a - X0 * i);
	var r = {
		x: Fe(ya[i], a) * e,
		y: Fe(ae[i], a)
	};
	return t.y < 0 && (r.y = -r.y), r.x = r.x * this.a * ar + this.x0, r.y = r.y * this.a * ir + this.y0, r;
}
function tf(t) {
	var e = {
		x: (t.x - this.x0) / (this.a * ar),
		y: Math.abs(t.y - this.y0) / (this.a * ir)
	};
	if (e.y >= 1) e.x /= ya[Wt][0], e.y = t.y < 0 ? -G : G;
	else {
		var a = Math.floor(e.y * Wt);
		for (a < 0 ? a = 0 : a >= Wt && (a = Wt - 1);;) if (ae[a][0] > e.y) --a;
		else if (ae[a + 1][0] <= e.y) ++a;
		else break;
		var i = ae[a], r = 5 * (e.y - i[0]) / (ae[a + 1][0] - i[0]);
		r = Q0(function(s) {
			return (Fe(i, s) - e.y) / Y0(i, s);
		}, r, Oi, 100), e.x /= Fe(ya[a], r), e.y = (5 * a + r) * ft, t.y < 0 && (e.y = -e.y);
	}
	return e.x = D(e.x + this.long0), e;
}
var af = {
	init: J0,
	forward: Z0,
	inverse: tf,
	names: ["Robinson", "robin"]
};
function rf() {
	this.name = "geocent";
}
function sf(t) {
	return Wi(t, this.es, this.a);
}
function nf(t) {
	return Hi(t, this.es, this.a, this.b);
}
var hf = {
	init: rf,
	forward: sf,
	inverse: nf,
	names: [
		"Geocentric",
		"geocentric",
		"geocent",
		"Geocent"
	]
}, ct = {
	N_POLE: 0,
	S_POLE: 1,
	EQUIT: 2,
	OBLIQ: 3
}, Zt = {
	h: {
		def: 1e5,
		num: !0
	},
	azi: {
		def: 0,
		num: !0,
		degrees: !0
	},
	tilt: {
		def: 0,
		num: !0,
		degrees: !0
	},
	long0: {
		def: 0,
		num: !0
	},
	lat0: {
		def: 0,
		num: !0
	}
};
function ff() {
	if (Object.keys(Zt).forEach(function(a) {
		if (typeof this[a] > "u") this[a] = Zt[a].def;
		else {
			if (Zt[a].num && isNaN(this[a])) throw new Error("Invalid parameter value, must be numeric " + a + " = " + this[a]);
			Zt[a].num && (this[a] = parseFloat(this[a]));
		}
		Zt[a].degrees && (this[a] = this[a] * ft);
	}.bind(this)), Math.abs(Math.abs(this.lat0) - G) < 1e-10 ? this.mode = this.lat0 < 0 ? ct.S_POLE : ct.N_POLE : Math.abs(this.lat0) < 1e-10 ? this.mode = ct.EQUIT : (this.mode = ct.OBLIQ, this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0)), this.pn1 = this.h / this.a, this.pn1 <= 0 || this.pn1 > 1e10) throw new Error("Invalid height");
	this.p = 1 + this.pn1, this.rp = 1 / this.p, this.h1 = 1 / this.pn1, this.pfact = (this.p + 1) * this.h1, this.es = 0;
	var t = this.tilt, e = this.azi;
	this.cg = Math.cos(e), this.sg = Math.sin(e), this.cw = Math.cos(t), this.sw = Math.sin(t);
}
function lf(t) {
	t.x -= this.long0;
	var e = Math.sin(t.y), a = Math.cos(t.y), i = Math.cos(t.x), r, s;
	switch (this.mode) {
		case ct.OBLIQ:
			s = this.sinph0 * e + this.cosph0 * a * i;
			break;
		case ct.EQUIT:
			s = a * i;
			break;
		case ct.S_POLE:
			s = -e;
			break;
		case ct.N_POLE: s = e;
	}
	switch (s = this.pn1 / (this.p - s), r = s * a * Math.sin(t.x), this.mode) {
		case ct.OBLIQ:
			s *= this.cosph0 * e - this.sinph0 * a * i;
			break;
		case ct.EQUIT:
			s *= e;
			break;
		case ct.N_POLE:
			s *= -(a * i);
			break;
		case ct.S_POLE: s *= a * i;
	}
	var o = s * this.cg + r * this.sg, n = 1 / (o * this.sw * this.h1 + this.cw);
	return r = (r * this.cg - s * this.sg) * this.cw * n, s = o * n, t.x = r * this.a, t.y = s * this.a, t;
}
function cf(t) {
	t.x /= this.a, t.y /= this.a;
	var e = {
		x: t.x,
		y: t.y
	}, a, i, r = 1 / (this.pn1 - t.y * this.sw);
	a = this.pn1 * t.x * r, i = this.pn1 * t.y * this.cw * r, t.x = a * this.cg + i * this.sg, t.y = i * this.cg - a * this.sg;
	var s = vt(t.x, t.y);
	if (Math.abs(s) < 1e-10) e.x = 0, e.y = t.y;
	else {
		var o, n = 1 - s * s * this.pfact;
		switch (n = (this.p - Math.sqrt(n)) / (this.pn1 / s + s / this.pn1), o = Math.sqrt(1 - n * n), this.mode) {
			case ct.OBLIQ:
				e.y = Math.asin(o * this.sinph0 + t.y * n * this.cosph0 / s), t.y = (o - this.sinph0 * Math.sin(e.y)) * s, t.x *= n * this.cosph0;
				break;
			case ct.EQUIT:
				e.y = Math.asin(t.y * n / s), t.y = o * s, t.x *= n;
				break;
			case ct.N_POLE:
				e.y = Math.asin(o), t.y = -t.y;
				break;
			case ct.S_POLE: e.y = -Math.asin(o);
		}
		e.x = Math.atan2(t.x, t.y);
	}
	return t.x = e.x + this.long0, t.y = e.y, t;
}
var _f = {
	init: ff,
	forward: lf,
	inverse: cf,
	names: ["Tilted_Perspective", "tpers"]
};
function df() {
	if (this.flip_axis = this.sweep === "x" ? 1 : 0, this.h = Number(this.h), this.radius_g_1 = this.h / this.a, this.radius_g_1 <= 0 || this.radius_g_1 > 1e10) throw new Error();
	if (this.radius_g = 1 + this.radius_g_1, this.C = this.radius_g * this.radius_g - 1, this.es !== 0) {
		var t = 1 - this.es, e = 1 / t;
		this.radius_p = Math.sqrt(t), this.radius_p2 = t, this.radius_p_inv2 = e, this.shape = "ellipse";
	} else this.radius_p = 1, this.radius_p2 = 1, this.radius_p_inv2 = 1, this.shape = "sphere";
	this.title || (this.title = "Geostationary Satellite View");
}
function vf(t) {
	var e = t.x, a = t.y, i, r, s, o;
	if (e = e - this.long0, this.shape === "ellipse") {
		a = Math.atan(this.radius_p2 * Math.tan(a));
		var n = this.radius_p / vt(this.radius_p * Math.cos(a), Math.sin(a));
		if (r = n * Math.cos(e) * Math.cos(a), s = n * Math.sin(e) * Math.cos(a), o = n * Math.sin(a), (this.radius_g - r) * r - s * s - o * o * this.radius_p_inv2 < 0) return t.x = NaN, t.y = NaN, t;
		i = this.radius_g - r, this.flip_axis ? (t.x = this.radius_g_1 * Math.atan(s / vt(o, i)), t.y = this.radius_g_1 * Math.atan(o / i)) : (t.x = this.radius_g_1 * Math.atan(s / i), t.y = this.radius_g_1 * Math.atan(o / vt(s, i)));
	} else this.shape === "sphere" && (i = Math.cos(a), r = Math.cos(e) * i, s = Math.sin(e) * i, o = Math.sin(a), i = this.radius_g - r, this.flip_axis ? (t.x = this.radius_g_1 * Math.atan(s / vt(o, i)), t.y = this.radius_g_1 * Math.atan(o / i)) : (t.x = this.radius_g_1 * Math.atan(s / i), t.y = this.radius_g_1 * Math.atan(o / vt(s, i))));
	return t.x = t.x * this.a, t.y = t.y * this.a, t;
}
function gf(t) {
	var e = -1, a = 0, i = 0, r, s, o, n;
	if (t.x = t.x / this.a, t.y = t.y / this.a, this.shape === "ellipse") {
		this.flip_axis ? (i = Math.tan(t.y / this.radius_g_1), a = Math.tan(t.x / this.radius_g_1) * vt(1, i)) : (a = Math.tan(t.x / this.radius_g_1), i = Math.tan(t.y / this.radius_g_1) * vt(1, a));
		var h = i / this.radius_p;
		if (r = a * a + h * h + e * e, s = 2 * this.radius_g * e, o = s * s - 4 * r * this.C, o < 0) return t.x = NaN, t.y = NaN, t;
		n = (-s - Math.sqrt(o)) / (2 * r), e = this.radius_g + n * e, a *= n, i *= n, t.x = Math.atan2(a, e), t.y = Math.atan(i * Math.cos(t.x) / e), t.y = Math.atan(this.radius_p_inv2 * Math.tan(t.y));
	} else if (this.shape === "sphere") {
		if (this.flip_axis ? (i = Math.tan(t.y / this.radius_g_1), a = Math.tan(t.x / this.radius_g_1) * Math.sqrt(1 + i * i)) : (a = Math.tan(t.x / this.radius_g_1), i = Math.tan(t.y / this.radius_g_1) * Math.sqrt(1 + a * a)), r = a * a + i * i + e * e, s = 2 * this.radius_g * e, o = s * s - 4 * r * this.C, o < 0) return t.x = NaN, t.y = NaN, t;
		n = (-s - Math.sqrt(o)) / (2 * r), e = this.radius_g + n * e, a *= n, i *= n, t.x = Math.atan2(a, e), t.y = Math.atan(i * Math.cos(t.x) / e);
	}
	return t.x = t.x + this.long0, t;
}
var mf = {
	init: df,
	forward: vf,
	inverse: gf,
	names: [
		"Geostationary Satellite View",
		"Geostationary_Satellite",
		"geos"
	]
}, re = 1.340264, se = -.081106, ne = 893e-6, oe = .003796, qe = Math.sqrt(3) / 2;
function Mf() {
	this.es = 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0;
}
function Ef(t) {
	var e = D(t.x - this.long0), a = t.y, i = Math.asin(qe * Math.sin(a)), r = i * i, s = r * r * r;
	return t.x = e * Math.cos(i) / (qe * (re + 3 * se * r + s * (7 * ne + 9 * oe * r))), t.y = i * (re + se * r + s * (ne + oe * r)), t.x = this.a * t.x + this.x0, t.y = this.a * t.y + this.y0, t;
}
function Sf(t) {
	t.x = (t.x - this.x0) / this.a, t.y = (t.y - this.y0) / this.a;
	for (var e = 1e-9, a = 12, i = t.y, r, s, o, n, h, c = 0; c < a && (r = i * i, s = r * r * r, o = i * (re + se * r + s * (ne + oe * r)) - t.y, n = re + 3 * se * r + s * (7 * ne + 9 * oe * r), i -= h = o / n, !(Math.abs(h) < e)); ++c);
	return r = i * i, s = r * r * r, t.x = qe * t.x * (re + 3 * se * r + s * (7 * ne + 9 * oe * r)) / Math.cos(i), t.y = Math.asin(Math.sin(i) / qe), t.x = D(t.x + this.long0), t;
}
var bf = {
	init: Mf,
	forward: Ef,
	inverse: Sf,
	names: [
		"eqearth",
		"Equal Earth",
		"Equal_Earth"
	]
}, ue = 1e-10;
function pf() {
	var t;
	if (this.phi1 = this.lat1, Math.abs(this.phi1) < ue) throw new Error();
	this.es ? (this.en = Pa(this.es), this.m1 = Yt(this.phi1, this.am1 = Math.sin(this.phi1), t = Math.cos(this.phi1), this.en), this.am1 = t / (Math.sqrt(1 - this.es * this.am1 * this.am1) * this.am1), this.inverse = Af, this.forward = Pf) : (Math.abs(this.phi1) + ue >= G ? this.cphi1 = 0 : this.cphi1 = 1 / Math.tan(this.phi1), this.inverse = Gf, this.forward = xf);
}
function Pf(t) {
	var e = D(t.x - (this.long0 || 0)), a = t.y, i = this.am1 + this.m1 - Yt(a, r = Math.sin(a), s = Math.cos(a), this.en), r = s * e / (i * Math.sqrt(1 - this.es * r * r)), s;
	return t.x = i * Math.sin(r), t.y = this.am1 - i * Math.cos(r), t.x = this.a * t.x + (this.x0 || 0), t.y = this.a * t.y + (this.y0 || 0), t;
}
function Af(t) {
	t.x = (t.x - (this.x0 || 0)) / this.a, t.y = (t.y - (this.y0 || 0)) / this.a;
	var e, a = vt(t.x, t.y = this.am1 - t.y), i, r = Aa(this.am1 + this.m1 - a, this.es, this.en);
	if ((e = Math.abs(r)) < G) e = Math.sin(r), i = a * Math.atan2(t.x, t.y) * Math.sqrt(1 - this.es * e * e) / Math.cos(r);
	else if (Math.abs(e - G) <= ue) i = 0;
	else throw new Error();
	return t.x = D(i + (this.long0 || 0)), t.y = Dt(r), t;
}
function xf(t) {
	var e = D(t.x - (this.long0 || 0)), a = t.y, i, r = this.cphi1 + this.phi1 - a;
	return Math.abs(r) > ue ? (t.x = r * Math.sin(i = e * Math.cos(a) / r), t.y = this.cphi1 - r * Math.cos(i)) : t.x = t.y = 0, t.x = this.a * t.x + (this.x0 || 0), t.y = this.a * t.y + (this.y0 || 0), t;
}
function Gf(t) {
	t.x = (t.x - (this.x0 || 0)) / this.a, t.y = (t.y - (this.y0 || 0)) / this.a;
	var e, a, i = vt(t.x, t.y = this.cphi1 - t.y);
	if (a = this.cphi1 + this.phi1 - i, Math.abs(a) > G) throw new Error();
	return Math.abs(Math.abs(a) - G) <= ue ? e = 0 : e = i * Math.atan2(t.x, t.y) / Math.cos(a), t.x = D(e + (this.long0 || 0)), t.y = Dt(a), t;
}
var Rf = {
	init: pf,
	names: ["bonne", "Bonne (Werner lat_1=90)"]
};
function If(t) {
	t.Proj.projections.add(Ne), t.Proj.projections.add(Re), t.Proj.projections.add(xo), t.Proj.projections.add(Uo), t.Proj.projections.add($o), t.Proj.projections.add(Vo), t.Proj.projections.add(Zo), t.Proj.projections.add(rh), t.Proj.projections.add(fh), t.Proj.projections.add(dh), t.Proj.projections.add(xh), t.Proj.projections.add(Ch), t.Proj.projections.add(Bh), t.Proj.projections.add(zh), t.Proj.projections.add(Xh), t.Proj.projections.add(t0), t.Proj.projections.add(s0), t.Proj.projections.add(l0), t.Proj.projections.add(g0), t.Proj.projections.add(S0), t.Proj.projections.add(A0), t.Proj.projections.add(I0), t.Proj.projections.add(B0), t.Proj.projections.add(j0), t.Proj.projections.add(K0), t.Proj.projections.add(af), t.Proj.projections.add(hf), t.Proj.projections.add(_f), t.Proj.projections.add(mf), t.Proj.projections.add(bf), t.Proj.projections.add(Rf);
}
const Ie = Object.assign(jn, {
	defaultDatum: "WGS84",
	Proj: bt,
	WGS84: new bt("WGS84"),
	Point: Xt,
	toPoint: Vi,
	defs: ut,
	nadgrid: Pn,
	transform: Ue,
	mgrs: zn,
	version: "__VERSION__"
});
If(Ie);
Ci("@carma-commons/utils proj4helpers is deprecated: Use @carma-geo/proj");
Ie("EPSG:3857"), Ie("EPSG:4326"), Ie("+proj=utm +zone=32 +ellps=GRS80 +units=m +no_defs");
const sr = {
	TWO_D: "2d",
	THREE_D: "3d",
	UNSET: "unset"
};
sr.TWO_D;
sr.THREE_D;
Ci("@carma-commons/utils window is deprecated, use @carma-commons/dom/window instead");
const Pt = {
	namespace: "shadow-corridor-visibility",
	schema: "visibility-depth-world-basis-v1",
	maximumPayloadBytes: 32 * 1024 ** 2,
	maximumRecordBytes: 33 * 1024 ** 2,
	maximumIdentityCharacters: 65536
}, ia = {
	read: "read",
	write: "write",
	writePacked: "write-packed"
}, ma = (t) => {
	if (!t || !Number.isInteger(t.samples) || t.samples < 1 || t.samples > 4096) return null;
	const e = [
		t.source,
		t.dateTime,
		t.corridor,
		t.resolution,
		t.geometryFingerprint
	];
	return e.some((a) => typeof a != "string" || a.length === 0) || e.reduce((a, i) => a + i.length, 0) > Pt.maximumIdentityCharacters ? null : JSON.stringify([
		Pt.schema,
		...e,
		t.samples
	]);
}, ra = (t, e) => Array.isArray(t) && t.length === e && t.every(Number.isFinite), nr = (t) => {
	if (!t || typeof t != "object") return !1;
	const e = t, a = e.width * e.height;
	return Number.isSafeInteger(e.width) && e.width > 0 && Number.isSafeInteger(e.height) && e.height > 0 && Number.isSafeInteger(a) && a * 8 <= Pt.maximumPayloadBytes && ra(e.captureMatrix, 16) && ra(e.worldBasis, 16) && ra(e.crop, 4) && e.crop[0] >= 0 && e.crop[1] >= 0 && e.crop[2] > 0 && e.crop[3] > 0 && e.crop[0] + e.crop[2] <= 1.000001 && e.crop[1] + e.crop[3] <= 1.000001;
}, Tf = (t) => {
	if (!nr(t)) return !1;
	const e = t, a = e.width * e.height;
	return e.visibility instanceof Float32Array && e.visibility.length === a && e.depth instanceof Float32Array && e.depth.length === a;
}, Cf = (t) => {
	if (!nr(t)) return !1;
	const e = t;
	return e.rgba instanceof Float32Array && e.rgba.length === e.width * e.height * 4;
}, Si = (t, e) => {
	if (!Tf(t)) return !1;
	const a = t, i = ma(e);
	if (!i || a.schema !== Pt.schema || ma(a.identity) !== i) return !1;
	for (let r = 0; r < a.visibility.length; r += 1) {
		const s = a.visibility[r], o = a.depth[r];
		if (!Number.isFinite(s) || s < 0 || s > 1 || !Number.isFinite(o) || o < 0 || o > 1) return !1;
	}
	return !0;
};
let sa = null, na = null, oa = !1;
const Of = async (t) => {
	const e = {
		id: t.id,
		record: null,
		written: !1
	}, a = ti({
		assetUrl: t.producerAssetUrl,
		production: !0
	}), i = ti({
		assetUrl: self.location.href,
		production: !0
	}), r = ma(t.identity);
	if (!a || !i || !r) return e;
	const s = JSON.stringify([a, i]);
	if (na && s !== na) return e;
	sa || (na = s, sa = ys({
		capacityBytes: 256 * 1024 ** 2,
		adaptiveCapacity: !0,
		producerEpoch: s
	}));
	const o = sa.register(Pt.namespace, Pt.schema);
	if (t.operation === ia.read) {
		const f = performance.now(), _ = await o.get(r);
		if (!_ || !(_.value instanceof Blob)) return e;
		try {
			const m = await bs(_.value, { maxBytes: Pt.maximumRecordBytes });
			return Si(m, t.identity) ? (await o.updateCosts(r, { restoreMs: performance.now() - f }), {
				...e,
				record: m
			}) : (await o.remove(r), e);
		} catch {
			return await o.remove(r), e;
		}
	}
	let n;
	if (t.operation === ia.writePacked) {
		if (!Cf(t.capture)) return e;
		const { rgba: f, ..._ } = t.capture, m = _.width * _.height, g = new Float32Array(m), w = new Float32Array(m);
		for (let b = 0; b < m; b += 1) g[b] = f[b * 4], w[b] = f[b * 4 + 1];
		n = {
			..._,
			visibility: g,
			depth: w
		};
	} else if (t.operation === ia.write) n = t.capture;
	else return e;
	const h = {
		...n,
		identity: t.identity,
		schema: Pt.schema
	};
	if (!Si(h, t.identity)) return e;
	const c = ws(h, { maxBytes: Pt.maximumRecordBytes }), d = await o.put(r, c, {
		bytes: c.size,
		recomputeMs: t.costs?.recomputeMs,
		restoreMs: t.costs?.restoreMs
	});
	return {
		...e,
		written: d
	};
};
self.onmessage = async (t) => {
	const e = t.data;
	if (oa) {
		self.postMessage({
			id: e.id,
			record: null,
			written: !1
		});
		return;
	}
	oa = !0;
	try {
		const a = await Of(e), i = a.record ? [.../* @__PURE__ */ new Set([a.record.visibility.buffer, a.record.depth.buffer])] : [];
		self.postMessage(a, { transfer: i });
	} catch {
		self.postMessage({
			id: e.id,
			record: null,
			written: !1
		});
	} finally {
		oa = !1;
	}
};
