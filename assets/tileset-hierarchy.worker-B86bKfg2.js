var Ws = Object.create, Ni = Object.defineProperty, Hs = Object.getOwnPropertyDescriptor, Vs = Object.getOwnPropertyNames, Ks = Object.getPrototypeOf, Ii = Object.prototype.hasOwnProperty, pa = (t, e) => () => (e || (t((e = { exports: {} }).exports, e, e.exports), t = null), e.exports), Xs = (t, e, a, i) => {
	if (e && typeof e == "object" || typeof e == "function") for (let s of Vs(e)) !Ii.call(t, s) && s !== a && (i = Hs(e, s), Ni(t, s, {
		get: i && i.get && !i.configurable ? i.get : () => e[s],
		enumerable: !i || i.enumerable
	}));
	return t;
}, Qs = (t, e, a) => (a = t != null ? Ws(Ks(t)) : {}, Xs(e || !t || !t.__esModule || !Ii.call(t, "default") ? Ni(a, "default", {
	value: t,
	enumerable: !0
}) : a, t)), xe = ((t) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(t, { get: (e, a) => (typeof require < "u" ? require : e)[a] }) : t)(function(t) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + t + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
const Ys = (t, { allowAlpha: e = !1 } = {}) => {
	let a = t.startsWith("#") ? t.slice(1) : t;
	if ((a.length === 3 || e && a.length === 4) && (a = a.split("").map((i) => i + i).join("")), !(e ? a.length === 6 || a.length === 8 : a.length === 6) || !/^[0-9a-fA-F]+$/.test(a)) throw new Error(`Invalid hex color "${t}"`);
	return a;
}, ra = {
	TRANSPARENT: 0,
	MIN_8BIT: 1 / 255,
	OPAQUE: 1
}, it = (t) => {
	const e = Ys(t, { allowAlpha: !0 }), a = parseInt(e.slice(0, 2), 16), i = parseInt(e.slice(2, 4), 16), s = parseInt(e.slice(4, 6), 16), r = e.length === 8 ? parseInt(e.slice(6, 8), 16) : 255;
	return [
		a / 255,
		i / 255,
		s / 255,
		r / 255
	];
}, st = {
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
it(st.LIGHTGRAY), it(st.GRAY), it(st.DARKGRAY), it(st.AXIS_EAST), it(st.AXIS_NORTH), it(st.AXIS_UP), it(st.NEUTRAL_WHITE), it(st.NEUTRAL_BLACK), it(st.NEUTRAL_SURFACE_SUBTLE), it(st.NEUTRAL_BORDER_SUBTLE), it(st.NEUTRAL_TEXT_PRIMARY), it(st.NEUTRAL_TEXT_MUTED), it(st.NEUTRAL_TEXT_STRONG), it(st.NEUTRAL_BORDER_DEFAULT), it(st.NEUTRAL_BORDER_INPUT), it(st.STATE_FOCUS_BACKGROUND_WARM), it(st.STATE_FOCUS_OUTLINE), it(st.ACCENT_MEASUREMENTS), it(st.ACCENT_NEUTRALS), it(st.ACCENT_NEUTRALS_HOVER), it(st.LEAFLET_BLUE), it(st.WUPP_BLUE), it(st.WUPP_BLUE_DARK), ra.MIN_8BIT, ra.MIN_8BIT, ra.MIN_8BIT;
var Js = pa(((t) => {
	var e = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, a = Object.assign, i = {};
	function s(h, c, v) {
		this.props = h, this.context = c, this.refs = i, this.updater = v || e;
	}
	s.prototype.isReactComponent = {}, s.prototype.setState = function(h, c) {
		if (typeof h != "object" && typeof h != "function" && h != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, h, c, "setState");
	}, s.prototype.forceUpdate = function(h) {
		this.updater.enqueueForceUpdate(this, h, "forceUpdate");
	};
	function r() {}
	r.prototype = s.prototype;
	function o(h, c, v) {
		this.props = h, this.context = c, this.refs = i, this.updater = v || e;
	}
	var n = o.prototype = new r();
	n.constructor = o, a(n, s.prototype), n.isPureReactComponent = !0;
}));
pa(((t, e) => {
	e.exports = Js();
}))();
const na = {
	LOCAL_DEV: "localDev",
	DEV: "dev",
	PR: "pr",
	LIVE: "live"
};
na.LOCAL_DEV, na.DEV, na.PR;
const ma = (t) => t !== null && typeof t == "object" && [t.identity, t.node].every((e) => typeof e == "string" && e.length > 0) && (t.parent === null || typeof t.parent == "string" && t.parent.length > 0 && t.parent !== t.node) && Number.isSafeInteger(t.level) && t.level >= 0 && (t.protected === void 0 || typeof t.protected == "boolean"), ve = (t, e) => t.namespace === e.namespace && t.version === e.version && t.tree !== void 0 && e.tree !== void 0 && t.tree.identity === e.tree.identity, xa = (t, e) => {
	if (!e.tree || !ma(e.tree)) return null;
	const a = /* @__PURE__ */ new Map();
	for (const o of t.filter((n) => ve(n, e))) {
		if (!o.tree || !ma(o.tree) || a.has(o.tree.node)) return null;
		a.set(o.tree.node, o);
	}
	const i = [], s = /* @__PURE__ */ new Set([e.tree.node]);
	let r = e;
	for (; r.tree?.parent !== null;) {
		const o = r.tree?.parent;
		if (!o || s.has(o)) return null;
		const n = a.get(o);
		if (!n?.tree || n.tree.level >= r.tree.level) return null;
		s.add(o), i.push(n), r = n;
	}
	return i;
}, tr = (t, e) => {
	const a = t.find((i) => i.namespace === e.namespace && i.key === e.key);
	return a?.tree && (!e.tree || !ve(a, e) || a.tree.node !== e.tree.node || a.tree.parent !== e.tree.parent || a.tree.level !== e.tree.level) ? !1 : e.tree ? t.some((i) => ve(i, e) && i.tree?.node === e.tree.node && i.key !== e.key) ? !1 : xa(t, e) !== null : !0;
}, ya = (t, e, a) => !e.tree || !e.tree.protected && !t.some((i) => ve(i, e) && i.tree?.parent === e.tree.node) && !(a && ve(a, e) && a.tree?.parent === e.tree.node), ri = (t) => t.recomputeMs === void 0 || t.restoreMs === void 0 ? 0 : Math.max(0, t.recomputeMs - t.restoreMs) / t.bytes, Ri = (t, e, a) => t.filter((i) => ya(t, i, a)).sort((i, s) => !i.tree && !s.tree ? e(i, s) : !i.tree || !s.tree ? +(s.tree !== void 0) - +(i.tree !== void 0) : s.tree.level - i.tree.level || (i.hits ?? 0) - (s.hits ?? 0) || i.lastAccess - s.lastAccess || ri(i) - ri(s) || i.key.localeCompare(s.key))[0] ?? null, ni = (t, e, a) => (!a || e.tree?.identity === a.identity && e.tree.node === a.node) && (!e.tree || xa(t, e) !== null), er = (t, e, a, i, s, r) => {
	if (!i || s.length === 0 || s.some((h) => !h)) return null;
	const o = t.filter((h) => h.namespace === e && h.version === a && h.tree?.identity === i), n = /* @__PURE__ */ new Set();
	for (const h of s) {
		const c = o.find((l) => l.tree?.node === h);
		if (!c) return null;
		const v = xa(o, c);
		if (!v) return null;
		n.add(h);
		for (const l of v) n.add(l.tree.node);
	}
	return o.map((h) => ({
		...h,
		tree: {
			...h.tree,
			protected: n.has(h.tree.node) || !r && h.tree.protected === !0
		}
	}));
}, wt = {
	databaseName: "carma-derived-buffer-cache",
	maxEntries: 4096,
	lowWaterRatio: .8,
	minimumSavingRatio: .05
}, Ti = (t) => {
	const e = t.maxEntries ?? wt.maxEntries, a = t.lowWaterRatio ?? wt.lowWaterRatio, i = t.minimumSavingRatio ?? wt.minimumSavingRatio;
	return !Number.isSafeInteger(t.capacityBytes) || t.capacityBytes <= 0 || !Number.isSafeInteger(e) || e <= 0 || !(a > 0 && a <= 1) || !(i >= 0 && i <= 1) ? null : {
		capacityBytes: t.capacityBytes,
		maxEntries: Math.min(e, wt.maxEntries),
		lowWaterRatio: a,
		minimumSavingRatio: i
	};
}, Ft = (t) => t.recomputeMs === void 0 || t.restoreMs === void 0 ? null : Math.max(0, t.recomputeMs - t.restoreMs), Ci = (t, e = wt.minimumSavingRatio) => {
	const a = Ft(t);
	return a === null || a > 0 && t.restoreMs <= t.recomputeMs * (1 - e);
}, Fe = (t) => [
	t.namespace,
	t.key,
	t.version
].every((e) => typeof e == "string" && e.length > 0) && Number.isSafeInteger(t.bytes) && t.bytes > 0 && [t.recomputeMs, t.restoreMs].every((e) => e === void 0 || Number.isFinite(e) && e >= 0) && (t.tree === void 0 || ma(t.tree)), Ma = (t, e, a) => ({
	...t,
	priority: e + (Ft(t) ?? 0) / t.bytes,
	lastAccess: a
}), Oi = (t, e) => +(Ft(e) === null) - +(Ft(t) === null) || t.priority - e.priority || t.lastAccess - e.lastAccess, ar = (t, e) => {
	let a = t.reduce((h, c) => h + c.bytes, 0), i = t.length, s = e;
	const r = [], o = Math.floor(a * wt.lowWaterRatio), n = Math.floor(i * wt.lowWaterRatio);
	if (Number.isFinite(s) && s >= 0) {
		const h = [...t];
		for (; h.length && !(a <= o && i <= n);) {
			const c = Ri(h, Oi);
			if (!c) break;
			h.splice(h.indexOf(c), 1), r.push(c), a -= c.bytes, i -= 1, s = Math.max(s, c.priority);
		}
	}
	return {
		evicted: r,
		age: s,
		bytes: a,
		count: i
	};
}, oi = (t, e, a) => {
	const i = t.reduce((S, b) => S + b.bytes, 0), s = {
		record: null,
		evicted: [],
		age: a.age,
		bytes: i,
		count: t.length
	}, r = Ti(a);
	if (!r || !Fe(e) || !tr(t, e) || e.bytes > r.capacityBytes || !Number.isFinite(a.age) || a.age < 0 || !Number.isFinite(a.nowMs)) return s;
	const o = Ft(e);
	if (!Ci(e, r.minimumSavingRatio)) return s;
	const n = a.age + (o ?? 0) / e.bytes;
	if (!Number.isFinite(n)) return s;
	const h = t.filter((S) => S.namespace !== e.namespace || S.key !== e.key);
	let c = h.reduce((S, b) => S + b.bytes, e.bytes), v = h.length + 1, l = a.age;
	const _ = [];
	if (c > r.capacityBytes || v > r.maxEntries) {
		if (o === null) return s;
		const S = Math.max(e.bytes, Math.floor(r.capacityBytes * r.lowWaterRatio)), b = v > r.maxEntries ? Math.max(1, Math.floor(r.maxEntries * r.lowWaterRatio)) : r.maxEntries, N = [...h];
		for (; N.length && !(c <= S && v <= b);) {
			const x = Ri(N, Oi, e);
			if (!x) break;
			if (!x.tree && Ft(x) !== null && x.priority >= n) return s;
			N.splice(N.indexOf(x), 1), _.push(x), c -= x.bytes, v -= 1, l = Math.max(l, x.priority);
		}
		if (c > S || v > b) return s;
	}
	const m = l + (o ?? 0) / e.bytes;
	if (!Number.isFinite(m)) return s;
	const g = t.find((S) => S.namespace === e.namespace && S.key === e.key);
	return {
		record: {
			...e,
			...e.tree ? { tree: {
				...e.tree,
				protected: e.tree.protected || t.some((S) => S.namespace === e.namespace && S.key === e.key && S.tree?.protected)
			} } : {},
			writtenMs: a.nowMs,
			lastAccess: e.tree && g?.tree ? g.lastAccess : a.nowMs,
			...e.tree && g?.tree ? { hits: g.hits } : {},
			priority: m
		},
		evicted: _,
		age: l,
		bytes: c,
		count: v
	};
}, ir = (t) => {
	const { transaction: e, read: a, allMetadata: i, physicalNamespace: s, publicMetadata: r } = t;
	return {
		get(o, n, h, c) {
			const v = s(o);
			return v === null ? Promise.resolve(null) : e(null, (l, _, m) => a(l, l.objectStore("metadata").get([v, n]), (g) => {
				if (!g || g.version !== h || !Fe(g)) return;
				const S = () => a(l, l.objectStore("payload").get([v, n]), (b) => {
					if (b === void 0) return;
					const N = c?.touch === !1 ? g : {
						...Ma(g, _, Date.now()),
						hits: (g.hits ?? 0) + 1
					};
					c?.touch !== !1 && l.objectStore("metadata").put(N), m({
						value: b,
						metadata: r(N)
					});
				});
				g.tree || c?.tree ? i(l, (b) => {
					ni(b, g, c?.tree) && S();
				}, v) : S();
			}), c?.touch === !1);
		},
		markTreeUsed(o, n, h, c) {
			const v = s(o);
			if (v === null || !h) return Promise.resolve(0);
			const l = new Set(c);
			return e(0, (_, m, g) => i(_, (S) => {
				const b = Date.now();
				let N = 0;
				for (const x of S) x.namespace !== v || x.version !== n || !x.tree || !l.has(x.tree.node) || !Fe(x) || !ni(S, x, {
					identity: h,
					node: x.tree.node
				}) || (_.objectStore("metadata").put({
					...Ma(x, m, b),
					hits: (x.hits ?? 0) + 1
				}), N += 1);
				g(N);
			}, v));
		}
	};
}, Ge = (t) => {
	if (!t.startsWith("[")) return null;
	try {
		const e = JSON.parse(t);
		return Array.isArray(e) && e.length === 2 && e.every((a) => typeof a == "string" && a.length > 0) && JSON.stringify(e) === t ? e : null;
	} catch {
		return null;
	}
}, sr = (t, e, a) => {
	let i = !1, s;
	try {
		a && typeof navigator < "u" && (s = navigator.locks);
	} catch {}
	typeof s?.request != "function" && (s = void 0);
	const r = (c) => `carma-derived-cache-epoch:${JSON.stringify([t, c])}`;
	let o = null, n = null, h = null;
	return {
		locks: s,
		leaseName: r,
		acquire() {
			return i || !a ? Promise.resolve(!1) : s ? (o ??= new Promise((c) => {
				const v = new AbortController();
				n = v;
				try {
					s.request(r(e), {
						mode: "shared",
						signal: v.signal
					}, async () => {
						if (n = null, i) {
							c(!1);
							return;
						}
						const l = new Promise((_) => {
							h = _;
						});
						c(!0), await l, h = null;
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
}, qe = {
	minimumHeadroomBytes: 256 * 1024 ** 2,
	headroomRatio: .1,
	refreshIntervalMs: 6e4,
	estimateDeadlineMs: 2e3
}, Ea = {
	CONFIGURED_FALLBACK: "configured-fallback",
	ORIGIN_QUOTA: "origin-quota"
}, rr = { ORIGIN_QUOTA: "origin-quota" }, oa = (t) => t !== void 0 && Number.isFinite(t) && t >= 0 && t <= Number.MAX_SAFE_INTEGER, nr = (t, e) => {
	const a = {
		capacityBytes: t,
		capacitySource: Ea.CONFIGURED_FALLBACK,
		quotaBytes: null,
		usageBytes: null,
		otherUsageBytes: null,
		headroomBytes: null
	};
	if (!e || !oa(e.quota) || e.quota <= 0 || !oa(e.usage)) return a;
	const i = oa(e.managedBytes) ? Math.min(e.managedBytes, e.usage) : 0, s = e.usage - i, r = Math.max(qe.minimumHeadroomBytes, Math.ceil(e.quota * qe.headroomRatio));
	return {
		capacityBytes: Math.max(0, Math.floor(e.quota - s - r)),
		capacitySource: Ea.ORIGIN_QUOTA,
		quotaBytes: e.quota,
		usageBytes: e.usage,
		otherUsageBytes: s,
		headroomBytes: r
	};
}, or = (t = {}) => {
	const e = t.now ?? Date.now, a = t.estimate ?? (() => {
		const v = typeof navigator > "u" ? void 0 : navigator.storage;
		return typeof v?.estimate == "function" ? v.estimate() : Promise.resolve({});
	});
	let i, s = -1, r = !1, o = 0, n = !1, h;
	const c = (v) => {
		r = !0;
		const l = o, _ = e();
		let m = !1;
		const g = (b = {}) => {
			m || (m = !0, clearTimeout(S), h = void 0, r = !1, !(n || o !== l) && (i = {
				sampledAt: _,
				quota: b?.quota,
				usage: b?.usage,
				managedBytes: v
			}));
		}, S = setTimeout(g, qe.estimateDeadlineMs);
		h = () => {
			m = !0, r = !1, clearTimeout(S);
		}, Promise.resolve().then(a).then(g, () => g());
	};
	return {
		read(v, l, _ = -1) {
			_ > s && (s = _, i = void 0, o++, h?.()), l && Number.isFinite(l.sampledAt) && l.sampledAt > s && l.sampledAt <= e() && (!i || l.sampledAt > i.sampledAt) && (i = l);
			const m = i && i.sampledAt >= s && e() - i.sampledAt < qe.refreshIntervalMs;
			return !n && !r && !m && c(v), m || r ? i : void 0;
		},
		invalidate() {
			return s = e(), i = void 0, o++, h?.(), s;
		},
		get invalidatedAt() {
			return s;
		},
		close() {
			n = !0, o++, h?.();
		}
	};
}, rt = {
	metadata: "metadata",
	payload: "payload",
	state: "state"
}, Tt = "budget", hr = "readwrite", Ne = (t) => typeof t == "object" && t !== null && "name" in t && t.name === "QuotaExceededError", lr = (t) => {
	const e = Ti(t), a = t.adaptiveCapacity ? or() : null, i = t.producerEpoch ?? null, s = t.enabled !== !1 && (t.producerEpoch === void 0 || typeof t.producerEpoch == "string" && t.producerEpoch.length > 0), r = t.databaseName ?? wt.databaseName, o = (p) => typeof p != "string" || p.length === 0 ? null : i !== null ? JSON.stringify([i, p]) : Ge(p) ? null : p, n = (p) => {
		const R = Ge(p);
		return R ? R[0] === i ? R[1] : null : i === null ? p : null;
	}, h = (p) => n(p.namespace) !== null, c = (p) => ({
		...p,
		namespace: n(p.namespace)
	});
	let v = null, l = null, _ = !1;
	const m = sr(r, i, s), { locks: g, leaseName: S } = m, b = /* @__PURE__ */ new WeakSet(), N = async () => _ || !s || !e || typeof indexedDB > "u" || !await m.acquire() || _ ? null : v || (l ??= new Promise((p) => {
		let R = !1;
		const L = (C) => {
			if (R) {
				C?.close();
				return;
			}
			R = !0, p(C);
		};
		try {
			const C = indexedDB.open(r, 1);
			C.onupgradeneeded = () => {
				const D = C.result;
				D.objectStoreNames.contains(rt.metadata) || D.createObjectStore(rt.metadata, { keyPath: ["namespace", "key"] });
				for (const O of [rt.payload, rt.state]) D.objectStoreNames.contains(O) || D.createObjectStore(O);
			}, C.onerror = C.onblocked = () => L(null), C.onsuccess = () => {
				if (_ || R) {
					C.result.close(), L(null);
					return;
				}
				const D = C.result;
				v = D, D.onversionchange = () => {
					D.close(), v === D && (v = null);
				}, L(v);
			};
		} catch {
			L(null);
		}
	}).finally(() => {
		l = null;
	}), l), x = async (p, R, L, C = !0, D = !1) => {
		const O = await N();
		return !O || !e || _ ? p : new Promise((W) => {
			let K = p;
			try {
				const z = O.transaction(Object.values(rt), D ? "readonly" : hr);
				z.oncomplete = () => W(K), z.onerror = (J) => {
					Ne(J.target?.error) && b.add(z);
				}, z.onabort = () => {
					(Ne(z.error) || b.has(z)) && (a?.invalidate(), L?.()), W(p);
				}, B(z, z.objectStore(rt.state).get(Tt), (J) => {
					let Q = J ?? {
						...e,
						age: 0,
						bytes: 0,
						count: 0
					};
					if (!((Q.configuredCapacityBytes ?? Q.capacityBytes) !== e.capacityBytes || Q.capacityMode !== void 0 && !a || Q.maxEntries !== e.maxEntries || Q.lowWaterRatio !== e.lowWaterRatio || Q.minimumSavingRatio !== e.minimumSavingRatio)) {
						if (a) {
							const ot = a.read(Q.bytes, Q.quotaSample, Q.quotaInvalidatedAt);
							Q = {
								...Q,
								...nr(e.capacityBytes, ot),
								configuredCapacityBytes: e.capacityBytes,
								capacityMode: rr.ORIGIN_QUOTA,
								quotaSample: ot,
								quotaInvalidatedAt: a.invalidatedAt
							};
						}
						C && (!J || Q.capacityBytes !== J.capacityBytes || Q.capacityMode !== J.capacityMode || Q.capacitySource !== J.capacitySource || Q.quotaSample?.sampledAt !== J.quotaSample?.sampledAt || Q.quotaInvalidatedAt !== J.quotaInvalidatedAt) && z.objectStore(rt.state).put(Q, Tt), R(z, Q, (ot) => {
							K = ot;
						});
					}
				});
			} catch (z) {
				Ne(z) && (a?.invalidate(), L?.()), W(p);
			}
		});
	}, B = (p, R, L) => {
		R.onsuccess = () => {
			try {
				L(R.result);
			} catch (C) {
				Ne(C) && b.add(p), p.abort();
			}
		};
	}, V = (p, R, L) => B(p, p.objectStore(rt.metadata).getAll(L !== void 0 && typeof IDBKeyRange < "u" ? IDBKeyRange.bound([L], [L, []]) : void 0, wt.maxEntries + 1), (C) => {
		if (C.length > wt.maxEntries) {
			p.abort();
			return;
		}
		R(C);
	}), H = (p, R) => {
		const L = [R.namespace, R.key];
		p.objectStore(rt.metadata).delete(L), p.objectStore(rt.payload).delete(L);
	}, A = (p) => x(0, (R, L, C) => V(R, (D) => {
		let O = 0, W = 0, K = 0;
		for (const z of D) p(z) ? (H(R, z), O += 1) : (W += z.bytes, K += 1);
		R.objectStore(rt.state).put({
			...L,
			bytes: W,
			count: K
		}, Tt), C(O);
	})), q = () => x(0, (p, R, L) => V(p, (C) => {
		const D = ar(C.filter(h), R.age);
		for (const K of D.evicted) H(p, K);
		const O = new Set(D.evicted), W = C.filter((K) => !O.has(K));
		p.objectStore(rt.state).put({
			...R,
			age: D.age,
			bytes: W.reduce((K, z) => K + z.bytes, 0),
			count: W.length
		}, Tt), L(D.evicted.length);
	})), $ = async () => {
		if (!s || _ || !g) return 0;
		const p = await x(null, (L, C, D) => V(L, (O) => D([...new Set(O.map((W) => Ge(W.namespace)?.[0] ?? null))].filter((W) => W !== i))));
		let R = 0;
		for (const L of p ?? []) {
			if (_) break;
			try {
				await g.request(S(L), {
					mode: "exclusive",
					ifAvailable: !0
				}, async (C) => {
					!C || _ || (R += await A((D) => (Ge(D.namespace)?.[0] ?? null) === L));
				});
			} catch {}
		}
		return R;
	}, j = {
		...ir({
			transaction: (p, R, L) => x(p, (C, D, O) => R(C, D.age, O), void 0, !1, L),
			read: B,
			allMetadata: V,
			physicalNamespace: o,
			publicMetadata: c
		}),
		async put(p, R) {
			const L = o(p.namespace);
			if (L === null) return !1;
			const C = {
				...p,
				namespace: L
			};
			let D = !1;
			const O = () => x(!1, (K, z, J) => {
				a && z.capacitySource === Ea.CONFIGURED_FALLBACK && z.bytes > z.capacityBytes || V(K, (Q) => {
					const ot = oi(Q, C, {
						...z,
						nowMs: Date.now()
					});
					if (ot.record) {
						for (const Z of ot.evicted) H(K, Z);
						K.objectStore(rt.payload).put(R, [L, p.key]), K.objectStore(rt.metadata).put(ot.record), K.objectStore(rt.state).put({
							...z,
							age: ot.age,
							bytes: ot.bytes,
							count: ot.count
						}, Tt), J(!0);
					}
				});
			}, () => {
				D = !0;
			}), W = await O();
			return W || !D || Ft(p) === null || await q() === 0 ? W : O();
		},
		updateCosts(p, R, L, C) {
			const D = o(p);
			return D === null ? Promise.resolve(!1) : x(!1, (O, W, K) => B(O, O.objectStore(rt.metadata).get([D, R]), (z) => {
				if (!z || z.version !== L) return;
				const J = {
					...z,
					recomputeMs: C.recomputeMs ?? z.recomputeMs,
					restoreMs: C.restoreMs ?? z.restoreMs
				};
				Fe(J) && (Ci(J, W.minimumSavingRatio) ? (O.objectStore(rt.metadata).put({
					...Ma(J, W.age, Date.now()),
					lastAccess: z.lastAccess
				}), K(!0)) : V(O, (Q) => {
					ya(Q, z) && (H(O, z), O.objectStore(rt.state).put({
						...W,
						bytes: W.bytes - z.bytes,
						count: W.count - 1
					}, Tt), K(!0));
				}));
			}));
		},
		async remove(p, R, L) {
			const C = o(p);
			return C === null ? !1 : x(!1, (D, O, W) => V(D, (K) => {
				const z = K.find((J) => J.namespace === C && J.key === R && (L === void 0 || J.version === L));
				!z || !ya(K, z) || (H(D, z), D.objectStore(rt.state).put({
					...O,
					bytes: O.bytes - z.bytes,
					count: O.count - 1
				}, Tt), W(!0));
			}));
		},
		protectTree(p, R, L, C, D) {
			const O = o(p);
			return O === null ? Promise.resolve(!1) : x(!1, (W, K, z) => V(W, (J) => {
				const Q = er(J, O, R, L, C, D?.replace === !0);
				if (!Q) return;
				const ot = /* @__PURE__ */ new Set();
				if (D?.manifest) {
					const Z = new Map(Q.map((vt) => [vt.key, vt])), Nt = J.map((vt) => vt.namespace === O && vt.version === R ? Z.get(vt.key) ?? vt : vt), It = D.manifest, pt = oi(Nt, {
						namespace: O,
						version: R,
						key: It.key,
						bytes: It.bytes,
						tree: {
							identity: L,
							node: JSON.stringify(["manifest", It.key]),
							parent: null,
							level: 0,
							protected: !0
						}
					}, {
						...K,
						nowMs: Date.now()
					});
					if (!pt.record) return;
					for (const vt of pt.evicted) H(W, vt), ot.add(vt);
					W.objectStore(rt.metadata).put(pt.record), W.objectStore(rt.payload).put(It.value, [O, It.key]), W.objectStore(rt.state).put({
						...K,
						age: pt.age,
						bytes: pt.bytes,
						count: pt.count
					}, Tt);
				}
				for (const Z of Q) !ot.has(Z) && Z.key !== D?.manifest?.key && W.objectStore(rt.metadata).put(Z);
				z(!0);
			}));
		},
		invalidateNamespace(p) {
			const R = o(p);
			return R === null ? Promise.resolve(0) : A((L) => L.namespace === R);
		},
		invalidateTree(p, R, L) {
			const C = o(p);
			return C === null || !L ? Promise.resolve(0) : A((D) => D.namespace === C && D.version === R && D.tree?.identity === L);
		},
		trim: q,
		cleanupObsoleteEpochs: $,
		stats() {
			return x(null, (p, R, L) => L(R), void 0, !1);
		},
		inspect(p) {
			return x(null, (R, L, C) => V(R, (D) => C(D.filter(h).map(c).filter((O) => p === void 0 || O.namespace === p))), void 0, !1);
		},
		close() {
			_ = !0, a?.close(), v?.close(), v = null, m.close();
		}
	};
	return {
		...j,
		register(p, R) {
			const L = [p, R].every((C) => typeof C == "string" && C.length > 0);
			return Object.freeze({
				namespace: p,
				version: R,
				get(C, D) {
					return L ? j.get(p, C, R, D) : Promise.resolve(null);
				},
				put(C, D, O) {
					return L ? j.put({
						namespace: p,
						key: C,
						version: R,
						bytes: O.bytes,
						recomputeMs: O.recomputeMs,
						restoreMs: O.restoreMs,
						tree: O.tree
					}, D) : Promise.resolve(!1);
				},
				remove(C) {
					return L ? j.remove(p, C, R) : Promise.resolve(!1);
				},
				protectTree(C, D, O) {
					return L ? j.protectTree(p, R, C, D, O) : Promise.resolve(!1);
				},
				markTreeUsed(C, D) {
					return L ? j.markTreeUsed(p, R, C, D) : Promise.resolve(0);
				},
				invalidateTree(C) {
					return L ? j.invalidateTree(p, R, C) : Promise.resolve(0);
				},
				updateCosts(C, D) {
					return L ? j.updateCosts(p, C, R, D) : Promise.resolve(!1);
				},
				async inspect() {
					return L ? (await j.inspect(p))?.filter((C) => C.version === R) ?? null : null;
				}
			});
		}
	};
}, fr = /\/[A-Za-z0-9_.-]+-[A-Za-z0-9_-]{8,}\.js$/, cr = (t) => {
	if (t?.production !== !0 || typeof t.assetUrl != "string" || /[\s\\?#]/.test(t.assetUrl) || Array.from(t.assetUrl).some((a) => {
		const i = a.charCodeAt(0);
		return i < 32 || i === 127;
	})) return null;
	const e = /^https?:\/\/([^/]+)/i.exec(t.assetUrl)?.[1];
	if (!e || e.includes("@")) return null;
	try {
		const a = new URL(t.assetUrl);
		return a.username || a.password || a.search || a.hash || !fr.test(a.pathname) ? null : a.href;
	} catch {
		return null;
	}
};
new Uint8Array([
	67,
	65,
	82,
	77,
	65,
	84,
	66,
	82
]);
const ur = [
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
], vr = /* @__PURE__ */ new Map();
for (const t of ur) {
	const e = globalThis[t];
	typeof e == "function" && vr.set(t, e);
}
wt.minimumSavingRatio;
const Li = (() => {
	const t = /* @__PURE__ */ new Set();
	return (e) => {
		t.has(e) || (console.info(e), t.add(e));
	};
})();
Qs(pa(((t, e) => {
	var a;
	(function(i) {
		if (typeof t == "object" && typeof e < "u") e.exports = i();
		else if (typeof a == "function" && a.amd) a([], i);
		else {
			var s;
			typeof window < "u" ? s = window : typeof global < "u" ? s = global : typeof self < "u" ? s = self : s = this, s.localforage = i();
		}
	})(function() {
		return (function i(s, r, o) {
			function n(v, l) {
				if (!r[v]) {
					if (!s[v]) {
						var _ = typeof xe == "function" && xe;
						if (!l && _) return _(v, !0);
						if (h) return h(v, !0);
						var m = /* @__PURE__ */ new Error("Cannot find module '" + v + "'");
						throw m.code = "MODULE_NOT_FOUND", m;
					}
					var g = r[v] = { exports: {} };
					s[v][0].call(g.exports, function(S) {
						return n(s[v][1][S] || S);
					}, g, g.exports, i, s, r, o);
				}
				return r[v].exports;
			}
			for (var h = typeof xe == "function" && xe, c = 0; c < o.length; c++) n(o[c]);
			return n;
		})({
			1: [function(i, s, r) {
				(function(o) {
					"use strict";
					var n = o.MutationObserver || o.WebKitMutationObserver, h;
					if (n) {
						var c = 0, v = new n(S), l = o.document.createTextNode("");
						v.observe(l, { characterData: !0 }), h = function() {
							l.data = c = ++c % 2;
						};
					} else if (!o.setImmediate && typeof o.MessageChannel < "u") {
						var _ = new o.MessageChannel();
						_.port1.onmessage = S, h = function() {
							_.port2.postMessage(0);
						};
					} else "document" in o && "onreadystatechange" in o.document.createElement("script") ? h = function() {
						var N = o.document.createElement("script");
						N.onreadystatechange = function() {
							S(), N.onreadystatechange = null, N.parentNode.removeChild(N), N = null;
						}, o.document.documentElement.appendChild(N);
					} : h = function() {
						setTimeout(S, 0);
					};
					var m, g = [];
					function S() {
						m = !0;
						for (var N, x, B = g.length; B;) {
							for (x = g, g = [], N = -1; ++N < B;) x[N]();
							B = g.length;
						}
						m = !1;
					}
					s.exports = b;
					function b(N) {
						g.push(N) === 1 && !m && h();
					}
				}).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {});
			}, {}],
			2: [function(i, s, r) {
				"use strict";
				var o = i(1);
				function n() {}
				var h = {}, c = ["REJECTED"], v = ["FULFILLED"], l = ["PENDING"];
				s.exports = _;
				function _(A) {
					if (typeof A != "function") throw new TypeError("resolver must be a function");
					this.state = l, this.queue = [], this.outcome = void 0, A !== n && b(this, A);
				}
				_.prototype.catch = function(A) {
					return this.then(null, A);
				}, _.prototype.then = function(A, q) {
					if (typeof A != "function" && this.state === v || typeof q != "function" && this.state === c) return this;
					var $ = new this.constructor(n);
					return this.state !== l ? g($, this.state === v ? A : q, this.outcome) : this.queue.push(new m($, A, q)), $;
				};
				function m(A, q, $) {
					this.promise = A, typeof q == "function" && (this.onFulfilled = q, this.callFulfilled = this.otherCallFulfilled), typeof $ == "function" && (this.onRejected = $, this.callRejected = this.otherCallRejected);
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
				function g(A, q, $) {
					o(function() {
						var j;
						try {
							j = q($);
						} catch (p) {
							return h.reject(A, p);
						}
						j === A ? h.reject(A, /* @__PURE__ */ new TypeError("Cannot resolve promise with itself")) : h.resolve(A, j);
					});
				}
				h.resolve = function(A, q) {
					var $ = N(S, q);
					if ($.status === "error") return h.reject(A, $.value);
					var j = $.value;
					if (j) b(A, j);
					else {
						A.state = v, A.outcome = q;
						for (var p = -1, R = A.queue.length; ++p < R;) A.queue[p].callFulfilled(q);
					}
					return A;
				}, h.reject = function(A, q) {
					A.state = c, A.outcome = q;
					for (var $ = -1, j = A.queue.length; ++$ < j;) A.queue[$].callRejected(q);
					return A;
				};
				function S(A) {
					var q = A && A.then;
					if (A && (typeof A == "object" || typeof A == "function") && typeof q == "function") return function() {
						q.apply(A, arguments);
					};
				}
				function b(A, q) {
					var $ = !1;
					function j(C) {
						$ || ($ = !0, h.reject(A, C));
					}
					function p(C) {
						$ || ($ = !0, h.resolve(A, C));
					}
					function R() {
						q(p, j);
					}
					var L = N(R);
					L.status === "error" && j(L.value);
				}
				function N(A, q) {
					var $ = {};
					try {
						$.value = A(q), $.status = "success";
					} catch (j) {
						$.status = "error", $.value = j;
					}
					return $;
				}
				_.resolve = x;
				function x(A) {
					return A instanceof this ? A : h.resolve(new this(n), A);
				}
				_.reject = B;
				function B(A) {
					var q = new this(n);
					return h.reject(q, A);
				}
				_.all = V;
				function V(A) {
					var q = this;
					if (Object.prototype.toString.call(A) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
					var $ = A.length, j = !1;
					if (!$) return this.resolve([]);
					for (var p = new Array($), R = 0, L = -1, C = new this(n); ++L < $;) D(A[L], L);
					return C;
					function D(O, W) {
						q.resolve(O).then(K, function(z) {
							j || (j = !0, h.reject(C, z));
						});
						function K(z) {
							p[W] = z, ++R === $ && !j && (j = !0, h.resolve(C, p));
						}
					}
				}
				_.race = H;
				function H(A) {
					var q = this;
					if (Object.prototype.toString.call(A) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
					var $ = A.length, j = !1;
					if (!$) return this.resolve([]);
					for (var p = -1, R = new this(n); ++p < $;) L(A[p]);
					return R;
					function L(C) {
						q.resolve(C).then(function(D) {
							j || (j = !0, h.resolve(R, D));
						}, function(D) {
							j || (j = !0, h.reject(R, D));
						});
					}
				}
			}, { 1: 1 }],
			3: [function(i, s, r) {
				(function(o) {
					"use strict";
					typeof o.Promise != "function" && (o.Promise = i(2));
				}).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {});
			}, { 2: 2 }],
			4: [function(i, s, r) {
				"use strict";
				var o = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(f) {
					return typeof f;
				} : function(f) {
					return f && typeof Symbol == "function" && f.constructor === Symbol && f !== Symbol.prototype ? "symbol" : typeof f;
				};
				function n(f, d) {
					if (!(f instanceof d)) throw new TypeError("Cannot call a class as a function");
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
				function v() {
					try {
						if (!c || !c.open) return !1;
						var f = typeof openDatabase < "u" && /(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) && !/BlackBerry/.test(navigator.platform), d = typeof fetch == "function" && fetch.toString().indexOf("[native code") !== -1;
						return (!f || d) && typeof indexedDB < "u" && typeof IDBKeyRange < "u";
					} catch {
						return !1;
					}
				}
				function l(f, d) {
					f = f || [], d = d || {};
					try {
						return new Blob(f, d);
					} catch (E) {
						if (E.name !== "TypeError") throw E;
						for (var u = new (typeof BlobBuilder < "u" ? BlobBuilder : typeof MSBlobBuilder < "u" ? MSBlobBuilder : typeof MozBlobBuilder < "u" ? MozBlobBuilder : WebKitBlobBuilder)(), M = 0; M < f.length; M += 1) u.append(f[M]);
						return u.getBlob(d.type);
					}
				}
				typeof Promise > "u" && i(3);
				var _ = Promise;
				function m(f, d) {
					d && f.then(function(u) {
						d(null, u);
					}, function(u) {
						d(u);
					});
				}
				function g(f, d, u) {
					typeof d == "function" && f.then(d), typeof u == "function" && f.catch(u);
				}
				function S(f) {
					return typeof f != "string" && (console.warn(f + " used as a key, but it is not a string."), f = String(f)), f;
				}
				function b() {
					if (arguments.length && typeof arguments[arguments.length - 1] == "function") return arguments[arguments.length - 1];
				}
				var N = "local-forage-detect-blob-support", x = void 0, B = {}, V = Object.prototype.toString, H = "readonly", A = "readwrite";
				function q(f) {
					for (var d = f.length, u = new ArrayBuffer(d), M = new Uint8Array(u), E = 0; E < d; E++) M[E] = f.charCodeAt(E);
					return u;
				}
				function $(f) {
					return new _(function(d) {
						var u = f.transaction(N, A), M = l([""]);
						u.objectStore(N).put(M, "key"), u.onabort = function(E) {
							E.preventDefault(), E.stopPropagation(), d(!1);
						}, u.oncomplete = function() {
							var E = navigator.userAgent.match(/Chrome\/(\d+)/);
							d(navigator.userAgent.match(/Edge\//) || !E || parseInt(E[1], 10) >= 43);
						};
					}).catch(function() {
						return !1;
					});
				}
				function j(f) {
					return typeof x == "boolean" ? _.resolve(x) : $(f).then(function(d) {
						return x = d, x;
					});
				}
				function p(f) {
					var d = B[f.name], u = {};
					u.promise = new _(function(M, E) {
						u.resolve = M, u.reject = E;
					}), d.deferredOperations.push(u), d.dbReady ? d.dbReady = d.dbReady.then(function() {
						return u.promise;
					}) : d.dbReady = u.promise;
				}
				function R(f) {
					var d = B[f.name].deferredOperations.pop();
					if (d) return d.resolve(), d.promise;
				}
				function L(f, d) {
					var u = B[f.name].deferredOperations.pop();
					if (u) return u.reject(d), u.promise;
				}
				function C(f, d) {
					return new _(function(u, M) {
						if (B[f.name] = B[f.name] || Nt(), f.db) if (d) p(f), f.db.close();
						else return u(f.db);
						var E = [f.name];
						d && E.push(f.version);
						var y = c.open.apply(c, E);
						d && (y.onupgradeneeded = function(w) {
							var P = y.result;
							try {
								P.createObjectStore(f.storeName), w.oldVersion <= 1 && P.createObjectStore(N);
							} catch (I) {
								if (I.name === "ConstraintError") console.warn("The database \"" + f.name + "\" has been upgraded from version " + w.oldVersion + " to version " + w.newVersion + ", but the storage \"" + f.storeName + "\" already exists.");
								else throw I;
							}
						}), y.onerror = function(w) {
							w.preventDefault(), M(y.error);
						}, y.onsuccess = function() {
							var w = y.result;
							w.onversionchange = function(P) {
								P.target.close();
							}, u(w), R(f);
						};
					});
				}
				function D(f) {
					return C(f, !1);
				}
				function O(f) {
					return C(f, !0);
				}
				function W(f, d) {
					if (!f.db) return !0;
					var u = !f.db.objectStoreNames.contains(f.storeName), M = f.version < f.db.version, E = f.version > f.db.version;
					if (M && (f.version !== d && console.warn("The database \"" + f.name + `" can't be downgraded from version ` + f.db.version + " to version " + f.version + "."), f.version = f.db.version), E || u) {
						if (u) {
							var y = f.db.version + 1;
							y > f.version && (f.version = y);
						}
						return !0;
					}
					return !1;
				}
				function K(f) {
					return new _(function(d, u) {
						var M = new FileReader();
						M.onerror = u, M.onloadend = function(E) {
							d({
								__local_forage_encoded_blob: !0,
								data: btoa(E.target.result || ""),
								type: f.type
							});
						}, M.readAsBinaryString(f);
					});
				}
				function z(f) {
					return l([q(atob(f.data))], { type: f.type });
				}
				function J(f) {
					return f && f.__local_forage_encoded_blob;
				}
				function Q(f) {
					var d = this, u = d._initReady().then(function() {
						var M = B[d._dbInfo.name];
						if (M && M.dbReady) return M.dbReady;
					});
					return g(u, f, f), u;
				}
				function ot(f) {
					p(f);
					for (var d = B[f.name], u = d.forages, M = 0; M < u.length; M++) {
						var E = u[M];
						E._dbInfo.db && (E._dbInfo.db.close(), E._dbInfo.db = null);
					}
					return f.db = null, D(f).then(function(y) {
						return f.db = y, W(f) ? O(f) : y;
					}).then(function(y) {
						f.db = d.db = y;
						for (var w = 0; w < u.length; w++) u[w]._dbInfo.db = y;
					}).catch(function(y) {
						throw L(f, y), y;
					});
				}
				function Z(f, d, u, M) {
					M === void 0 && (M = 1);
					try {
						u(null, f.db.transaction(f.storeName, d));
					} catch (E) {
						if (M > 0 && (!f.db || E.name === "InvalidStateError" || E.name === "NotFoundError")) return _.resolve().then(function() {
							if (!f.db || E.name === "NotFoundError" && !f.db.objectStoreNames.contains(f.storeName) && f.version <= f.db.version) return f.db && (f.version = f.db.version + 1), O(f);
						}).then(function() {
							return ot(f).then(function() {
								Z(f, d, u, M - 1);
							});
						}).catch(u);
						u(E);
					}
				}
				function Nt() {
					return {
						forages: [],
						db: null,
						dbReady: null,
						deferredOperations: []
					};
				}
				function It(f) {
					var d = this, u = { db: null };
					if (f) for (var M in f) u[M] = f[M];
					var E = B[u.name];
					E || (E = Nt(), B[u.name] = E), E.forages.push(d), d._initReady || (d._initReady = d.ready, d.ready = Q);
					var y = [];
					function w() {
						return _.resolve();
					}
					for (var P = 0; P < E.forages.length; P++) {
						var I = E.forages[P];
						I !== d && y.push(I._initReady().catch(w));
					}
					var T = E.forages.slice(0);
					return _.all(y).then(function() {
						return u.db = E.db, D(u);
					}).then(function(k) {
						return u.db = k, W(u, d._defaultConfig.version) ? O(u) : k;
					}).then(function(k) {
						u.db = E.db = k, d._dbInfo = u;
						for (var F = 0; F < T.length; F++) {
							var X = T[F];
							X !== d && (X._dbInfo.db = u.db, X._dbInfo.version = u.version);
						}
					});
				}
				function pt(f, d) {
					var u = this;
					f = S(f);
					var M = new _(function(E, y) {
						u.ready().then(function() {
							Z(u._dbInfo, H, function(w, P) {
								if (w) return y(w);
								try {
									var I = P.objectStore(u._dbInfo.storeName).get(f);
									I.onsuccess = function() {
										var T = I.result;
										T === void 0 && (T = null), J(T) && (T = z(T)), E(T);
									}, I.onerror = function() {
										y(I.error);
									};
								} catch (T) {
									y(T);
								}
							});
						}).catch(y);
					});
					return m(M, d), M;
				}
				function vt(f, d) {
					var u = this, M = new _(function(E, y) {
						u.ready().then(function() {
							Z(u._dbInfo, H, function(w, P) {
								if (w) return y(w);
								try {
									var I = P.objectStore(u._dbInfo.storeName).openCursor(), T = 1;
									I.onsuccess = function() {
										var k = I.result;
										if (k) {
											var F = k.value;
											J(F) && (F = z(F));
											var X = f(F, k.key, T++);
											X !== void 0 ? E(X) : k.continue();
										} else E();
									}, I.onerror = function() {
										y(I.error);
									};
								} catch (k) {
									y(k);
								}
							});
						}).catch(y);
					});
					return m(M, d), M;
				}
				function Ke(f, d, u) {
					var M = this;
					f = S(f);
					var E = new _(function(y, w) {
						var P;
						M.ready().then(function() {
							return P = M._dbInfo, V.call(d) === "[object Blob]" ? j(P.db).then(function(I) {
								return I ? d : K(d);
							}) : d;
						}).then(function(I) {
							Z(M._dbInfo, A, function(T, k) {
								if (T) return w(T);
								try {
									var F = k.objectStore(M._dbInfo.storeName);
									I === null && (I = void 0);
									var X = F.put(I, f);
									k.oncomplete = function() {
										I === void 0 && (I = null), y(I);
									}, k.onabort = k.onerror = function() {
										w(X.error ? X.error : X.transaction.error);
									};
								} catch (at) {
									w(at);
								}
							});
						}).catch(w);
					});
					return m(E, u), E;
				}
				function Zt(f, d) {
					var u = this;
					f = S(f);
					var M = new _(function(E, y) {
						u.ready().then(function() {
							Z(u._dbInfo, A, function(w, P) {
								if (w) return y(w);
								try {
									var I = P.objectStore(u._dbInfo.storeName).delete(f);
									P.oncomplete = function() {
										E();
									}, P.onerror = function() {
										y(I.error);
									}, P.onabort = function() {
										y(I.error ? I.error : I.transaction.error);
									};
								} catch (T) {
									y(T);
								}
							});
						}).catch(y);
					});
					return m(M, d), M;
				}
				function be(f) {
					var d = this, u = new _(function(M, E) {
						d.ready().then(function() {
							Z(d._dbInfo, A, function(y, w) {
								if (y) return E(y);
								try {
									var P = w.objectStore(d._dbInfo.storeName).clear();
									w.oncomplete = function() {
										M();
									}, w.onabort = w.onerror = function() {
										E(P.error ? P.error : P.transaction.error);
									};
								} catch (I) {
									E(I);
								}
							});
						}).catch(E);
					});
					return m(u, f), u;
				}
				function te(f) {
					var d = this, u = new _(function(M, E) {
						d.ready().then(function() {
							Z(d._dbInfo, H, function(y, w) {
								if (y) return E(y);
								try {
									var P = w.objectStore(d._dbInfo.storeName).count();
									P.onsuccess = function() {
										M(P.result);
									}, P.onerror = function() {
										E(P.error);
									};
								} catch (I) {
									E(I);
								}
							});
						}).catch(E);
					});
					return m(u, f), u;
				}
				function Xe(f, d) {
					var u = this, M = new _(function(E, y) {
						if (f < 0) {
							E(null);
							return;
						}
						u.ready().then(function() {
							Z(u._dbInfo, H, function(w, P) {
								if (w) return y(w);
								try {
									var I = P.objectStore(u._dbInfo.storeName), T = !1, k = I.openKeyCursor();
									k.onsuccess = function() {
										var F = k.result;
										if (!F) {
											E(null);
											return;
										}
										f === 0 || T ? E(F.key) : (T = !0, F.advance(f));
									}, k.onerror = function() {
										y(k.error);
									};
								} catch (F) {
									y(F);
								}
							});
						}).catch(y);
					});
					return m(M, d), M;
				}
				function Ba(f) {
					var d = this, u = new _(function(M, E) {
						d.ready().then(function() {
							Z(d._dbInfo, H, function(y, w) {
								if (y) return E(y);
								try {
									var P = w.objectStore(d._dbInfo.storeName).openKeyCursor(), I = [];
									P.onsuccess = function() {
										var T = P.result;
										if (!T) {
											M(I);
											return;
										}
										I.push(T.key), T.continue();
									}, P.onerror = function() {
										E(P.error);
									};
								} catch (T) {
									E(T);
								}
							});
						}).catch(E);
					});
					return m(u, f), u;
				}
				function Fa(f, d) {
					d = b.apply(this, arguments);
					var u = this.config();
					f = typeof f != "function" && f || {}, f.name || (f.name = f.name || u.name, f.storeName = f.storeName || u.storeName);
					var M = this, E;
					if (!f.name) E = _.reject("Invalid arguments");
					else {
						var y = f.name === u.name && M._dbInfo.db ? _.resolve(M._dbInfo.db) : D(f).then(function(w) {
							var P = B[f.name], I = P.forages;
							P.db = w;
							for (var T = 0; T < I.length; T++) I[T]._dbInfo.db = w;
							return w;
						});
						f.storeName ? E = y.then(function(w) {
							if (w.objectStoreNames.contains(f.storeName)) {
								var P = w.version + 1;
								p(f);
								var I = B[f.name], T = I.forages;
								w.close();
								for (var k = 0; k < T.length; k++) {
									var F = T[k];
									F._dbInfo.db = null, F._dbInfo.version = P;
								}
								return new _(function(X, at) {
									var Y = c.open(f.name, P);
									Y.onerror = function(yt) {
										Y.result.close(), at(yt);
									}, Y.onupgradeneeded = function() {
										Y.result.deleteObjectStore(f.storeName);
									}, Y.onsuccess = function() {
										var yt = Y.result;
										yt.close(), X(yt);
									};
								}).then(function(X) {
									I.db = X;
									for (var at = 0; at < T.length; at++) {
										var Y = T[at];
										Y._dbInfo.db = X, R(Y._dbInfo);
									}
								}).catch(function(X) {
									throw (L(f, X) || _.resolve()).catch(function() {}), X;
								});
							}
						}) : E = y.then(function(w) {
							p(f);
							var P = B[f.name], I = P.forages;
							w.close();
							for (var T = 0; T < I.length; T++) {
								var k = I[T];
								k._dbInfo.db = null;
							}
							return new _(function(F, X) {
								var at = c.deleteDatabase(f.name);
								at.onerror = function() {
									var Y = at.result;
									Y && Y.close(), X(at.error);
								}, at.onblocked = function() {
									console.warn("dropInstance blocked for database \"" + f.name + "\" until all open connections are closed");
								}, at.onsuccess = function() {
									var Y = at.result;
									Y && Y.close(), F(Y);
								};
							}).then(function(F) {
								P.db = F;
								for (var X = 0; X < I.length; X++) R(I[X]._dbInfo);
							}).catch(function(F) {
								throw (L(f, F) || _.resolve()).catch(function() {}), F;
							});
						});
					}
					return m(E, d), E;
				}
				var qa = {
					_driver: "asyncStorage",
					_initStorage: It,
					_support: v(),
					iterate: vt,
					getItem: pt,
					setItem: Ke,
					removeItem: Zt,
					clear: be,
					length: te,
					key: Xe,
					keys: Ba,
					dropInstance: Fa
				};
				function Qe() {
					return typeof openDatabase == "function";
				}
				var Et = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ee = "~~local_forage_type~", xt = /^~~local_forage_type~([^~]+)~/, Pe = "__lfsc__:", Ye = Pe.length, Je = "arbf", Ze = "blob", ka = "si08", $a = "ui08", ja = "uic8", za = "si16", Wa = "si32", Ha = "ur16", Va = "ui32", Ka = "fl32", Xa = "fl64", Qa = Ye + Je.length, Ya = Object.prototype.toString;
				function Ja(f) {
					var d = f.length * .75, u = f.length, M, E = 0, y, w, P, I;
					f[f.length - 1] === "=" && (d--, f[f.length - 2] === "=" && d--);
					var T = new ArrayBuffer(d), k = new Uint8Array(T);
					for (M = 0; M < u; M += 4) y = Et.indexOf(f[M]), w = Et.indexOf(f[M + 1]), P = Et.indexOf(f[M + 2]), I = Et.indexOf(f[M + 3]), k[E++] = y << 2 | w >> 4, k[E++] = (w & 15) << 4 | P >> 2, k[E++] = (P & 3) << 6 | I & 63;
					return T;
				}
				function ta(f) {
					for (var d = new Uint8Array(f), u = "", M = 0; M < d.length; M += 3) u += Et[d[M] >> 2], u += Et[(d[M] & 3) << 4 | d[M + 1] >> 4], u += Et[(d[M + 1] & 15) << 2 | d[M + 2] >> 6], u += Et[d[M + 2] & 63];
					return d.length % 3 === 2 ? u = u.substring(0, u.length - 1) + "=" : d.length % 3 === 1 && (u = u.substring(0, u.length - 2) + "=="), u;
				}
				function ls(f, d) {
					var u = "";
					if (f && (u = Ya.call(f)), f && (u === "[object ArrayBuffer]" || f.buffer && Ya.call(f.buffer) === "[object ArrayBuffer]")) {
						var M, E = Pe;
						f instanceof ArrayBuffer ? (M = f, E += Je) : (M = f.buffer, u === "[object Int8Array]" ? E += ka : u === "[object Uint8Array]" ? E += $a : u === "[object Uint8ClampedArray]" ? E += ja : u === "[object Int16Array]" ? E += za : u === "[object Uint16Array]" ? E += Ha : u === "[object Int32Array]" ? E += Wa : u === "[object Uint32Array]" ? E += Va : u === "[object Float32Array]" ? E += Ka : u === "[object Float64Array]" ? E += Xa : d(/* @__PURE__ */ new Error("Failed to get type for BinaryArray"))), d(E + ta(M));
					} else if (u === "[object Blob]") {
						var y = new FileReader();
						y.onload = function() {
							var w = ee + f.type + "~" + ta(this.result);
							d(Pe + Ze + w);
						}, y.readAsArrayBuffer(f);
					} else try {
						d(JSON.stringify(f));
					} catch (w) {
						console.error("Couldn't convert value into a JSON string: ", f), d(null, w);
					}
				}
				function fs(f) {
					if (f.substring(0, Ye) !== Pe) return JSON.parse(f);
					var d = f.substring(Qa), u = f.substring(Ye, Qa), M;
					if (u === Ze && xt.test(d)) {
						var E = d.match(xt);
						M = E[1], d = d.substring(E[0].length);
					}
					var y = Ja(d);
					switch (u) {
						case Je: return y;
						case Ze: return l([y], { type: M });
						case ka: return new Int8Array(y);
						case $a: return new Uint8Array(y);
						case ja: return new Uint8ClampedArray(y);
						case za: return new Int16Array(y);
						case Ha: return new Uint16Array(y);
						case Wa: return new Int32Array(y);
						case Va: return new Uint32Array(y);
						case Ka: return new Float32Array(y);
						case Xa: return new Float64Array(y);
						default: throw new Error("Unkown type: " + u);
					}
				}
				var ea = {
					serialize: ls,
					deserialize: fs,
					stringToBuffer: Ja,
					bufferToString: ta
				};
				function Za(f, d, u, M) {
					f.executeSql("CREATE TABLE IF NOT EXISTS " + d.storeName + " (id INTEGER PRIMARY KEY, key unique, value)", [], u, M);
				}
				function cs(f) {
					var d = this, u = { db: null };
					if (f) for (var M in f) u[M] = typeof f[M] != "string" ? f[M].toString() : f[M];
					var E = new _(function(y, w) {
						try {
							u.db = openDatabase(u.name, String(u.version), u.description, u.size);
						} catch (P) {
							return w(P);
						}
						u.db.transaction(function(P) {
							Za(P, u, function() {
								d._dbInfo = u, y();
							}, function(I, T) {
								w(T);
							});
						}, w);
					});
					return u.serializer = ea, E;
				}
				function Rt(f, d, u, M, E, y) {
					f.executeSql(u, M, E, function(w, P) {
						P.code === P.SYNTAX_ERR ? w.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name = ?", [d.storeName], function(I, T) {
							T.rows.length ? y(I, P) : Za(I, d, function() {
								I.executeSql(u, M, E, y);
							}, y);
						}, y) : y(w, P);
					}, y);
				}
				function us(f, d) {
					var u = this;
					f = S(f);
					var M = new _(function(E, y) {
						u.ready().then(function() {
							var w = u._dbInfo;
							w.db.transaction(function(P) {
								Rt(P, w, "SELECT * FROM " + w.storeName + " WHERE key = ? LIMIT 1", [f], function(I, T) {
									var k = T.rows.length ? T.rows.item(0).value : null;
									k && (k = w.serializer.deserialize(k)), E(k);
								}, function(I, T) {
									y(T);
								});
							});
						}).catch(y);
					});
					return m(M, d), M;
				}
				function vs(f, d) {
					var u = this, M = new _(function(E, y) {
						u.ready().then(function() {
							var w = u._dbInfo;
							w.db.transaction(function(P) {
								Rt(P, w, "SELECT * FROM " + w.storeName, [], function(I, T) {
									for (var k = T.rows, F = k.length, X = 0; X < F; X++) {
										var at = k.item(X), Y = at.value;
										if (Y && (Y = w.serializer.deserialize(Y)), Y = f(Y, at.key, X + 1), Y !== void 0) {
											E(Y);
											return;
										}
									}
									E();
								}, function(I, T) {
									y(T);
								});
							});
						}).catch(y);
					});
					return m(M, d), M;
				}
				function ti(f, d, u, M) {
					var E = this;
					f = S(f);
					var y = new _(function(w, P) {
						E.ready().then(function() {
							d === void 0 && (d = null);
							var I = d, T = E._dbInfo;
							T.serializer.serialize(d, function(k, F) {
								F ? P(F) : T.db.transaction(function(X) {
									Rt(X, T, "INSERT OR REPLACE INTO " + T.storeName + " (key, value) VALUES (?, ?)", [f, k], function() {
										w(I);
									}, function(at, Y) {
										P(Y);
									});
								}, function(X) {
									if (X.code === X.QUOTA_ERR) {
										if (M > 0) {
											w(ti.apply(E, [
												f,
												I,
												u,
												M - 1
											]));
											return;
										}
										P(X);
									}
								});
							});
						}).catch(P);
					});
					return m(y, u), y;
				}
				function _s(f, d, u) {
					return ti.apply(this, [
						f,
						d,
						u,
						1
					]);
				}
				function ds(f, d) {
					var u = this;
					f = S(f);
					var M = new _(function(E, y) {
						u.ready().then(function() {
							var w = u._dbInfo;
							w.db.transaction(function(P) {
								Rt(P, w, "DELETE FROM " + w.storeName + " WHERE key = ?", [f], function() {
									E();
								}, function(I, T) {
									y(T);
								});
							});
						}).catch(y);
					});
					return m(M, d), M;
				}
				function gs(f) {
					var d = this, u = new _(function(M, E) {
						d.ready().then(function() {
							var y = d._dbInfo;
							y.db.transaction(function(w) {
								Rt(w, y, "DELETE FROM " + y.storeName, [], function() {
									M();
								}, function(P, I) {
									E(I);
								});
							});
						}).catch(E);
					});
					return m(u, f), u;
				}
				function ms(f) {
					var d = this, u = new _(function(M, E) {
						d.ready().then(function() {
							var y = d._dbInfo;
							y.db.transaction(function(w) {
								Rt(w, y, "SELECT COUNT(key) as c FROM " + y.storeName, [], function(P, I) {
									M(I.rows.item(0).c);
								}, function(P, I) {
									E(I);
								});
							});
						}).catch(E);
					});
					return m(u, f), u;
				}
				function ys(f, d) {
					var u = this, M = new _(function(E, y) {
						u.ready().then(function() {
							var w = u._dbInfo;
							w.db.transaction(function(P) {
								Rt(P, w, "SELECT key FROM " + w.storeName + " WHERE id = ? LIMIT 1", [f + 1], function(I, T) {
									E(T.rows.length ? T.rows.item(0).key : null);
								}, function(I, T) {
									y(T);
								});
							});
						}).catch(y);
					});
					return m(M, d), M;
				}
				function Ms(f) {
					var d = this, u = new _(function(M, E) {
						d.ready().then(function() {
							var y = d._dbInfo;
							y.db.transaction(function(w) {
								Rt(w, y, "SELECT key FROM " + y.storeName, [], function(P, I) {
									for (var T = [], k = 0; k < I.rows.length; k++) T.push(I.rows.item(k).key);
									M(T);
								}, function(P, I) {
									E(I);
								});
							});
						}).catch(E);
					});
					return m(u, f), u;
				}
				function Es(f) {
					return new _(function(d, u) {
						f.transaction(function(M) {
							M.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'", [], function(E, y) {
								for (var w = [], P = 0; P < y.rows.length; P++) w.push(y.rows.item(P).name);
								d({
									db: f,
									storeNames: w
								});
							}, function(E, y) {
								u(y);
							});
						}, function(M) {
							u(M);
						});
					});
				}
				function Ss(f, d) {
					d = b.apply(this, arguments);
					var u = this.config();
					f = typeof f != "function" && f || {}, f.name || (f.name = f.name || u.name, f.storeName = f.storeName || u.storeName);
					var M = this, E;
					return f.name ? E = new _(function(y) {
						var w;
						f.name === u.name ? w = M._dbInfo.db : w = openDatabase(f.name, "", "", 0), f.storeName ? y({
							db: w,
							storeNames: [f.storeName]
						}) : y(Es(w));
					}).then(function(y) {
						return new _(function(w, P) {
							y.db.transaction(function(I) {
								function T(at) {
									return new _(function(Y, yt) {
										I.executeSql("DROP TABLE IF EXISTS " + at, [], function() {
											Y();
										}, function(pe, ie) {
											yt(ie);
										});
									});
								}
								for (var k = [], F = 0, X = y.storeNames.length; F < X; F++) k.push(T(y.storeNames[F]));
								_.all(k).then(function() {
									w();
								}).catch(function(at) {
									P(at);
								});
							}, function(I) {
								P(I);
							});
						});
					}) : E = _.reject("Invalid arguments"), m(E, d), E;
				}
				var ws = {
					_driver: "webSQLStorage",
					_initStorage: cs,
					_support: Qe(),
					iterate: vs,
					getItem: us,
					setItem: _s,
					removeItem: ds,
					clear: gs,
					length: ms,
					key: ys,
					keys: Ms,
					dropInstance: Ss
				};
				function bs() {
					try {
						return typeof localStorage < "u" && "setItem" in localStorage && !!localStorage.setItem;
					} catch {
						return !1;
					}
				}
				function ei(f, d) {
					var u = f.name + "/";
					return f.storeName !== d.storeName && (u += f.storeName + "/"), u;
				}
				function Ps() {
					var f = "_localforage_support_test";
					try {
						return localStorage.setItem(f, !0), localStorage.removeItem(f), !1;
					} catch {
						return !0;
					}
				}
				function As() {
					return !Ps() || localStorage.length > 0;
				}
				function ps(f) {
					var d = this, u = {};
					if (f) for (var M in f) u[M] = f[M];
					return u.keyPrefix = ei(f, d._defaultConfig), As() ? (d._dbInfo = u, u.serializer = ea, _.resolve()) : _.reject();
				}
				function xs(f) {
					var d = this, u = d.ready().then(function() {
						for (var M = d._dbInfo.keyPrefix, E = localStorage.length - 1; E >= 0; E--) {
							var y = localStorage.key(E);
							y.indexOf(M) === 0 && localStorage.removeItem(y);
						}
					});
					return m(u, f), u;
				}
				function Gs(f, d) {
					var u = this;
					f = S(f);
					var M = u.ready().then(function() {
						var E = u._dbInfo, y = localStorage.getItem(E.keyPrefix + f);
						return y && (y = E.serializer.deserialize(y)), y;
					});
					return m(M, d), M;
				}
				function Ns(f, d) {
					var u = this, M = u.ready().then(function() {
						for (var E = u._dbInfo, y = E.keyPrefix, w = y.length, P = localStorage.length, I = 1, T = 0; T < P; T++) {
							var k = localStorage.key(T);
							if (k.indexOf(y) === 0) {
								var F = localStorage.getItem(k);
								if (F && (F = E.serializer.deserialize(F)), F = f(F, k.substring(w), I++), F !== void 0) return F;
							}
						}
					});
					return m(M, d), M;
				}
				function Is(f, d) {
					var u = this, M = u.ready().then(function() {
						var E = u._dbInfo, y;
						try {
							y = localStorage.key(f);
						} catch {
							y = null;
						}
						return y && (y = y.substring(E.keyPrefix.length)), y;
					});
					return m(M, d), M;
				}
				function Rs(f) {
					var d = this, u = d.ready().then(function() {
						for (var M = d._dbInfo, E = localStorage.length, y = [], w = 0; w < E; w++) {
							var P = localStorage.key(w);
							P.indexOf(M.keyPrefix) === 0 && y.push(P.substring(M.keyPrefix.length));
						}
						return y;
					});
					return m(u, f), u;
				}
				function Ts(f) {
					var d = this.keys().then(function(u) {
						return u.length;
					});
					return m(d, f), d;
				}
				function Cs(f, d) {
					var u = this;
					f = S(f);
					var M = u.ready().then(function() {
						var E = u._dbInfo;
						localStorage.removeItem(E.keyPrefix + f);
					});
					return m(M, d), M;
				}
				function Os(f, d, u) {
					var M = this;
					f = S(f);
					var E = M.ready().then(function() {
						d === void 0 && (d = null);
						var y = d;
						return new _(function(w, P) {
							var I = M._dbInfo;
							I.serializer.serialize(d, function(T, k) {
								if (k) P(k);
								else try {
									localStorage.setItem(I.keyPrefix + f, T), w(y);
								} catch (F) {
									(F.name === "QuotaExceededError" || F.name === "NS_ERROR_DOM_QUOTA_REACHED") && P(F), P(F);
								}
							});
						});
					});
					return m(E, u), E;
				}
				function Ls(f, d) {
					if (d = b.apply(this, arguments), f = typeof f != "function" && f || {}, !f.name) {
						var u = this.config();
						f.name = f.name || u.name, f.storeName = f.storeName || u.storeName;
					}
					var M = this, E;
					return f.name ? E = new _(function(y) {
						f.storeName ? y(ei(f, M._defaultConfig)) : y(f.name + "/");
					}).then(function(y) {
						for (var w = localStorage.length - 1; w >= 0; w--) {
							var P = localStorage.key(w);
							P.indexOf(y) === 0 && localStorage.removeItem(P);
						}
					}) : E = _.reject("Invalid arguments"), m(E, d), E;
				}
				var Us = {
					_driver: "localStorageWrapper",
					_initStorage: ps,
					_support: bs(),
					iterate: Ns,
					getItem: Gs,
					setItem: Os,
					removeItem: Cs,
					clear: xs,
					length: Ts,
					key: Is,
					keys: Rs,
					dropInstance: Ls
				}, Ds = function(d, u) {
					return d === u || typeof d == "number" && typeof u == "number" && isNaN(d) && isNaN(u);
				}, Bs = function(d, u) {
					for (var M = d.length, E = 0; E < M;) {
						if (Ds(d[E], u)) return !0;
						E++;
					}
					return !1;
				}, ai = Array.isArray || function(f) {
					return Object.prototype.toString.call(f) === "[object Array]";
				}, ae = {}, ii = {}, $t = {
					INDEXEDDB: qa,
					WEBSQL: ws,
					LOCALSTORAGE: Us
				}, Fs = [
					$t.INDEXEDDB._driver,
					$t.WEBSQL._driver,
					$t.LOCALSTORAGE._driver
				], Ae = ["dropInstance"], aa = [
					"clear",
					"getItem",
					"iterate",
					"key",
					"keys",
					"length",
					"removeItem",
					"setItem"
				].concat(Ae), qs = {
					description: "",
					driver: Fs.slice(),
					name: "localforage",
					size: 4980736,
					storeName: "keyvaluepairs",
					version: 1
				};
				function ks(f, d) {
					f[d] = function() {
						var u = arguments;
						return f.ready().then(function() {
							return f[d].apply(f, u);
						});
					};
				}
				function ia() {
					for (var f = 1; f < arguments.length; f++) {
						var d = arguments[f];
						if (d) for (var u in d) d.hasOwnProperty(u) && (ai(d[u]) ? arguments[0][u] = d[u].slice() : arguments[0][u] = d[u]);
					}
					return arguments[0];
				}
				s.exports = new ((function() {
					function f(d) {
						n(this, f);
						for (var u in $t) if ($t.hasOwnProperty(u)) {
							var M = $t[u], E = M._driver;
							this[u] = E, ae[E] || this.defineDriver(M);
						}
						this._defaultConfig = ia({}, qs), this._config = ia({}, this._defaultConfig, d), this._driverSet = null, this._initDriver = null, this._ready = !1, this._dbInfo = null, this._wrapLibraryMethodsWithReady(), this.setDriver(this._config.driver).catch(function() {});
					}
					return f.prototype.config = function(u) {
						if ((typeof u > "u" ? "undefined" : o(u)) === "object") {
							if (this._ready) return /* @__PURE__ */ new Error("Can't call config() after localforage has been used.");
							for (var M in u) {
								if (M === "storeName" && (u[M] = u[M].replace(/\W/g, "_")), M === "version" && typeof u[M] != "number") return /* @__PURE__ */ new Error("Database version must be a number.");
								this._config[M] = u[M];
							}
							return "driver" in u && u.driver ? this.setDriver(this._config.driver) : !0;
						} else return typeof u == "string" ? this._config[u] : this._config;
					}, f.prototype.defineDriver = function(u, M, E) {
						var y = new _(function(w, P) {
							try {
								var I = u._driver, T = /* @__PURE__ */ new Error("Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver");
								if (!u._driver) {
									P(T);
									return;
								}
								for (var k = aa.concat("_initStorage"), F = 0, X = k.length; F < X; F++) {
									var at = k[F];
									if ((!Bs(Ae, at) || u[at]) && typeof u[at] != "function") {
										P(T);
										return;
									}
								}
								(function() {
									for (var pe = function(js) {
										return function() {
											var zs = /* @__PURE__ */ new Error("Method " + js + " is not implemented by the current driver"), si = _.reject(zs);
											return m(si, arguments[arguments.length - 1]), si;
										};
									}, ie = 0, $s = Ae.length; ie < $s; ie++) {
										var sa = Ae[ie];
										u[sa] || (u[sa] = pe(sa));
									}
								})();
								var Y = function(pe) {
									ae[I] && console.info("Redefining LocalForage driver: " + I), ae[I] = u, ii[I] = pe, w();
								};
								"_support" in u ? u._support && typeof u._support == "function" ? u._support().then(Y, P) : Y(!!u._support) : Y(!0);
							} catch (yt) {
								P(yt);
							}
						});
						return g(y, M, E), y;
					}, f.prototype.driver = function() {
						return this._driver || null;
					}, f.prototype.getDriver = function(u, M, E) {
						var y = ae[u] ? _.resolve(ae[u]) : _.reject(/* @__PURE__ */ new Error("Driver not found."));
						return g(y, M, E), y;
					}, f.prototype.getSerializer = function(u) {
						var M = _.resolve(ea);
						return g(M, u), M;
					}, f.prototype.ready = function(u) {
						var M = this, E = M._driverSet.then(function() {
							return M._ready === null && (M._ready = M._initDriver()), M._ready;
						});
						return g(E, u, u), E;
					}, f.prototype.setDriver = function(u, M, E) {
						var y = this;
						ai(u) || (u = [u]);
						var w = this._getSupportedDrivers(u);
						function P() {
							y._config.driver = y.driver();
						}
						function I(F) {
							return y._extend(F), P(), y._ready = y._initStorage(y._config), y._ready;
						}
						function T(F) {
							return function() {
								var X = 0;
								function at() {
									for (; X < F.length;) {
										var Y = F[X];
										return X++, y._dbInfo = null, y._ready = null, y.getDriver(Y).then(I).catch(at);
									}
									P();
									var yt = /* @__PURE__ */ new Error("No available storage method found.");
									return y._driverSet = _.reject(yt), y._driverSet;
								}
								return at();
							};
						}
						var k = this._driverSet !== null ? this._driverSet.catch(function() {
							return _.resolve();
						}) : _.resolve();
						return this._driverSet = k.then(function() {
							var F = w[0];
							return y._dbInfo = null, y._ready = null, y.getDriver(F).then(function(X) {
								y._driver = X._driver, P(), y._wrapLibraryMethodsWithReady(), y._initDriver = T(w);
							});
						}).catch(function() {
							P();
							var F = /* @__PURE__ */ new Error("No available storage method found.");
							return y._driverSet = _.reject(F), y._driverSet;
						}), g(this._driverSet, M, E), this._driverSet;
					}, f.prototype.supports = function(u) {
						return !!ii[u];
					}, f.prototype._extend = function(u) {
						ia(this, u);
					}, f.prototype._getSupportedDrivers = function(u) {
						for (var M = [], E = 0, y = u.length; E < y; E++) {
							var w = u[E];
							this.supports(w) && M.push(w);
						}
						return M;
					}, f.prototype._wrapLibraryMethodsWithReady = function() {
						for (var u = 0, M = aa.length; u < M; u++) ks(this, aa[u]);
					}, f.prototype.createInstance = function(u) {
						return new f(u);
					}, f;
				})())();
			}, { 3: 3 }]
		}, {}, [4])(4);
	});
}))());
new Headers();
const dr = Math.PI, gr = Math.PI * 2, mr = Math.PI / 2, yr = Math.PI / 3, Mr = Math.PI / 4, Er = Math.PI / 6, Sr = Math.PI * 3 / 2, wr = 1 / (Math.PI * 2);
-dr;
-gr;
-mr;
-yr;
-Mr;
-Er;
-Sr;
-wr;
Object.freeze({
	epsilon: 1e-6,
	polylabelPrecision: .5,
	polylabelMaxCells: 2e4,
	interiorSampleGrid: 18,
	minInteriorSampleGrid: 6
});
function br(t) {
	t("EPSG:4326", "+title=WGS 84 (long/lat) +proj=longlat +ellps=WGS84 +datum=WGS84 +units=degrees"), t("EPSG:4269", "+title=NAD83 (long/lat) +proj=longlat +a=6378137.0 +b=6356752.31414036 +ellps=GRS80 +datum=NAD83 +units=degrees"), t("EPSG:3857", "+title=WGS 84 / Pseudo-Mercator +proj=merc +a=6378137 +b=6378137 +lat_ts=0.0 +lon_0=0.0 +x_0=0.0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +no_defs");
	for (var e = 1; e <= 60; ++e) t("EPSG:" + (32600 + e), "+proj=utm +zone=" + e + " +datum=WGS84 +units=m"), t("EPSG:" + (32700 + e), "+proj=utm +zone=" + e + " +south +datum=WGS84 +units=m");
	t.WGS84 = t["EPSG:4326"], t["EPSG:3785"] = t["EPSG:3857"], t.GOOGLE = t["EPSG:3857"], t["EPSG:900913"] = t["EPSG:3857"], t["EPSG:102113"] = t["EPSG:3857"];
}
var hi = 6378137, Pr = 6356752.314, li = .0066943799901413165, he = 484813681109536e-20, G = Math.PI / 2, Ar = .16666666666666666, pr = .04722222222222222, xr = .022156084656084655, Ui = 1e-10, lt = .017453292519943295, Qt = 57.29577951308232, tt = Math.PI / 4, _e = Math.PI * 2, ht = 3.14159265359, mt = {};
mt.greenwich = 0;
mt.lisbon = -9.131906111111;
mt.paris = 2.337229166667;
mt.bogota = -74.080916666667;
mt.madrid = -3.687938888889;
mt.rome = 12.452333333333;
mt.bern = 7.439583333333;
mt.jakarta = 106.807719444444;
mt.ferro = -17.666666666667;
mt.brussels = 4.367975;
mt.stockholm = 18.058277777778;
mt.athens = 23.7163375;
mt.oslo = 10.722916666667;
var Gr = {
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
}, fi = /[\s_\-\/\(\)]/g;
function Lt(t, e) {
	if (t[e]) return t[e];
	for (var a = Object.keys(t), i = e.toLowerCase().replace(fi, ""), s = -1, r, o; ++s < a.length;) if (r = a[s], o = r.toLowerCase().replace(fi, ""), o === i) return t[r];
}
function Sa(t) {
	var e = {}, a = t.split("+").map(function(n) {
		return n.trim();
	}).filter(function(n) {
		return n;
	}).reduce(function(n, h) {
		var c = h.split("=");
		return c.push(!0), n[c[0].toLowerCase()] = c[1], n;
	}, {}), i, s, r, o = {
		proj: "projName",
		datum: "datumCode",
		rf: function(n) {
			e.rf = parseFloat(n);
		},
		lat_0: function(n) {
			e.lat0 = n * lt;
		},
		lat_1: function(n) {
			e.lat1 = n * lt;
		},
		lat_2: function(n) {
			e.lat2 = n * lt;
		},
		lat_ts: function(n) {
			e.lat_ts = n * lt;
		},
		lon_0: function(n) {
			e.long0 = n * lt;
		},
		lon_1: function(n) {
			e.long1 = n * lt;
		},
		lon_2: function(n) {
			e.long2 = n * lt;
		},
		alpha: function(n) {
			e.alpha = parseFloat(n) * lt;
		},
		gamma: function(n) {
			e.rectified_grid_angle = parseFloat(n) * lt;
		},
		lonc: function(n) {
			e.longc = n * lt;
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
			var h = Lt(Gr, n);
			h && (e.to_meter = h.to_meter);
		},
		from_greenwich: function(n) {
			e.from_greenwich = n * lt;
		},
		pm: function(n) {
			e.from_greenwich = (Lt(mt, n) || parseFloat(n)) * lt;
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
	for (i in a) s = a[i], i in o ? (r = o[i], typeof r == "function" ? r(s) : e[r] = s) : e[i] = s;
	return typeof e.datumCode == "string" && e.datumCode !== "WGS84" && (e.datumCode = e.datumCode.toLowerCase()), e;
}
var Di = class {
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
		const a = t[1], i = parseFloat(t[2]) || null, s = t.find((r) => Array.isArray(r) && r[0] === "ID");
		return {
			type: e,
			name: a,
			conversion_factor: i,
			id: s ? {
				authority: s[1],
				code: parseInt(s[2], 10)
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
		const s = t.find((h) => Array.isArray(h) && h[0] === "ORDER"), r = s ? parseInt(s[1], 10) : null, o = t.find((h) => Array.isArray(h) && (h[0] === "LENGTHUNIT" || h[0] === "ANGLEUNIT" || h[0] === "SCALEUNIT")), n = this.convertUnit(o);
		return {
			name: e,
			direction: a,
			unit: n,
			order: r
		};
	}
	static extractAxes(t) {
		return t.filter((e) => Array.isArray(e) && e[0] === "AXIS").map((e) => this.convertAxis(e)).sort((e, a) => (e.order || 0) - (a.order || 0));
	}
	static convert(t, e = {}) {
		switch (t[0]) {
			case "PROJCRS":
				e.type = "ProjectedCRS", e.name = t[1], e.base_crs = t.find((l) => Array.isArray(l) && l[0] === "BASEGEOGCRS") ? this.convert(t.find((l) => Array.isArray(l) && l[0] === "BASEGEOGCRS")) : null, e.conversion = t.find((l) => Array.isArray(l) && l[0] === "CONVERSION") ? this.convert(t.find((l) => Array.isArray(l) && l[0] === "CONVERSION")) : null;
				const a = t.find((l) => Array.isArray(l) && l[0] === "CS");
				a && (e.coordinate_system = {
					type: a[1],
					axis: this.extractAxes(t)
				});
				const i = t.find((l) => Array.isArray(l) && l[0] === "LENGTHUNIT");
				if (i) {
					const l = this.convertUnit(i);
					e.coordinate_system.unit = l;
				}
				e.id = this.getId(t);
				break;
			case "BASEGEOGCRS":
			case "GEOGCRS":
				e.type = "GeographicCRS", e.name = t[1];
				const s = t.find((l) => Array.isArray(l) && (l[0] === "DATUM" || l[0] === "ENSEMBLE"));
				if (s) {
					const l = this.convert(s);
					s[0] === "ENSEMBLE" ? e.datum_ensemble = l : e.datum = l;
					const _ = t.find((m) => Array.isArray(m) && m[0] === "PRIMEM");
					_ && _[1] !== "Greenwich" && (l.prime_meridian = {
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
				e.type = "GeodeticReferenceFrame", e.name = t[1], e.ellipsoid = t.find((l) => Array.isArray(l) && l[0] === "ELLIPSOID") ? this.convert(t.find((l) => Array.isArray(l) && l[0] === "ELLIPSOID")) : null;
				break;
			case "ENSEMBLE":
				e.type = "DatumEnsemble", e.name = t[1], e.members = t.filter((l) => Array.isArray(l) && l[0] === "MEMBER").map((l) => ({
					type: "DatumEnsembleMember",
					name: l[1],
					id: this.getId(l)
				}));
				const r = t.find((l) => Array.isArray(l) && l[0] === "ENSEMBLEACCURACY");
				r && (e.accuracy = parseFloat(r[1]));
				const o = t.find((l) => Array.isArray(l) && l[0] === "ELLIPSOID");
				o && (e.ellipsoid = this.convert(o)), e.id = this.getId(t);
				break;
			case "ELLIPSOID":
				e.type = "Ellipsoid", e.name = t[1], e.semi_major_axis = parseFloat(t[2]), e.inverse_flattening = parseFloat(t[3]), t.find((l) => Array.isArray(l) && l[0] === "LENGTHUNIT") && this.convert(t.find((l) => Array.isArray(l) && l[0] === "LENGTHUNIT"), e);
				break;
			case "CONVERSION":
				e.type = "Conversion", e.name = t[1], e.method = t.find((l) => Array.isArray(l) && l[0] === "METHOD") ? this.convert(t.find((l) => Array.isArray(l) && l[0] === "METHOD")) : null, e.parameters = t.filter((l) => Array.isArray(l) && l[0] === "PARAMETER").map((l) => this.convert(l));
				break;
			case "METHOD":
				e.type = "Method", e.name = t[1], e.id = this.getId(t);
				break;
			case "PARAMETER":
				e.type = "Parameter", e.name = t[1], e.value = parseFloat(t[2]), e.unit = this.convertUnit(t.find((l) => Array.isArray(l) && (l[0] === "LENGTHUNIT" || l[0] === "ANGLEUNIT" || l[0] === "SCALEUNIT"))), e.id = this.getId(t);
				break;
			case "BOUNDCRS":
				e.type = "BoundCRS";
				const n = t.find((l) => Array.isArray(l) && l[0] === "SOURCECRS");
				if (n) {
					const l = n.find((_) => Array.isArray(_));
					e.source_crs = l ? this.convert(l) : null;
				}
				const h = t.find((l) => Array.isArray(l) && l[0] === "TARGETCRS");
				if (h) {
					const l = h.find((_) => Array.isArray(_));
					e.target_crs = l ? this.convert(l) : null;
				}
				const c = t.find((l) => Array.isArray(l) && l[0] === "ABRIDGEDTRANSFORMATION");
				c ? e.transformation = this.convert(c) : e.transformation = null;
				break;
			case "ABRIDGEDTRANSFORMATION":
				if (e.type = "Transformation", e.name = t[1], e.method = t.find((l) => Array.isArray(l) && l[0] === "METHOD") ? this.convert(t.find((l) => Array.isArray(l) && l[0] === "METHOD")) : null, e.parameters = t.filter((l) => Array.isArray(l) && (l[0] === "PARAMETER" || l[0] === "PARAMETERFILE")).map((l) => {
					if (l[0] === "PARAMETER") return this.convert(l);
					if (l[0] === "PARAMETERFILE") return {
						name: l[1],
						value: l[2],
						id: {
							authority: "EPSG",
							code: 8656
						}
					};
				}), e.parameters.length === 7) {
					const l = e.parameters[6];
					l.name === "Scale difference" && (l.value = Math.round((l.value - 1) * 1e12) / 1e6);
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
				const v = this.convertUnit(t, "LinearUnit");
				e.coordinate_system && e.coordinate_system.axis && e.coordinate_system.axis.forEach((l) => {
					l.unit || (l.unit = v);
				}), v.conversion_factor && v.conversion_factor !== 1 && e.semi_major_axis && (e.semi_major_axis = {
					value: e.semi_major_axis,
					unit: v
				});
				break;
			default: e.keyword = t[0];
		}
		return e;
	}
}, Nr = class extends Di {
	static convert(t, e = {}) {
		return super.convert(t, e), e.coordinate_system && e.coordinate_system.subtype === "Cartesian" && delete e.coordinate_system, e.usage && delete e.usage, e;
	}
}, Ir = class extends Di {
	static convert(t, e = {}) {
		super.convert(t, e);
		const a = t.find((s) => Array.isArray(s) && s[0] === "CS");
		a && (e.coordinate_system = {
			subtype: a[1],
			axis: this.extractAxes(t)
		});
		const i = t.find((s) => Array.isArray(s) && s[0] === "USAGE");
		if (i) {
			const s = i.find((n) => Array.isArray(n) && n[0] === "SCOPE"), r = i.find((n) => Array.isArray(n) && n[0] === "AREA"), o = i.find((n) => Array.isArray(n) && n[0] === "BBOX");
			e.usage = {}, s && (e.usage.scope = s[1]), r && (e.usage.area = r[1]), o && (e.usage.bbox = o.slice(1));
		}
		return e;
	}
};
function Rr(t) {
	return t.find((e) => Array.isArray(e) && e[0] === "USAGE") ? "2019" : (t.find((e) => Array.isArray(e) && e[0] === "CS") || t[0] === "BOUNDCRS" || t[0] === "PROJCRS" || t[0], "2015");
}
function Tr(t) {
	return (Rr(t) === "2019" ? Ir : Nr).convert(t);
}
function Cr(t) {
	const e = t.toUpperCase();
	return e.includes("PROJCRS") || e.includes("GEOGCRS") || e.includes("BOUNDCRS") || e.includes("VERTCRS") || e.includes("LENGTHUNIT") || e.includes("ANGLEUNIT") || e.includes("SCALEUNIT") ? "WKT2" : (e.includes("PROJCS") || e.includes("GEOGCS") || e.includes("LOCAL_CS") || e.includes("VERT_CS") || e.includes("UNIT"), "WKT1");
}
var Or = Br, de = 1, Bi = 2, Fi = 3, ke = 4, qi = 5, Ga = -1, Lr = /\s/, Ur = /[A-Za-z]/, Dr = /[A-Za-z84_]/, Ve = /[,\]]/, ki = /[\d\.E\-\+]/;
function Gt(t) {
	if (typeof t != "string") throw new Error("not a string");
	this.text = t.trim(), this.level = 0, this.place = 0, this.root = null, this.stack = [], this.currentObject = null, this.state = de;
}
Gt.prototype.readCharicter = function() {
	var t = this.text[this.place++];
	if (this.state !== ke) for (; Lr.test(t);) {
		if (this.place >= this.text.length) return;
		t = this.text[this.place++];
	}
	switch (this.state) {
		case de: return this.neutral(t);
		case Bi: return this.keyword(t);
		case ke: return this.quoted(t);
		case qi: return this.afterquote(t);
		case Fi: return this.number(t);
		case Ga: return;
	}
};
Gt.prototype.afterquote = function(t) {
	if (t === "\"") {
		this.word += "\"", this.state = ke;
		return;
	}
	if (Ve.test(t)) {
		this.word = this.word.trim(), this.afterItem(t);
		return;
	}
	throw new Error(`havn't handled "` + t + "\" in afterquote yet, index " + this.place);
};
Gt.prototype.afterItem = function(t) {
	if (t === ",") {
		this.word !== null && this.currentObject.push(this.word), this.word = null, this.state = de;
		return;
	}
	if (t === "]") {
		this.level--, this.word !== null && (this.currentObject.push(this.word), this.word = null), this.state = de, this.currentObject = this.stack.pop(), this.currentObject || (this.state = Ga);
		return;
	}
};
Gt.prototype.number = function(t) {
	if (ki.test(t)) {
		this.word += t;
		return;
	}
	if (Ve.test(t)) {
		this.word = parseFloat(this.word), this.afterItem(t);
		return;
	}
	throw new Error(`havn't handled "` + t + "\" in number yet, index " + this.place);
};
Gt.prototype.quoted = function(t) {
	if (t === "\"") {
		this.state = qi;
		return;
	}
	this.word += t;
};
Gt.prototype.keyword = function(t) {
	if (Dr.test(t)) {
		this.word += t;
		return;
	}
	if (t === "[") {
		var e = [];
		e.push(this.word), this.level++, this.root === null ? this.root = e : this.currentObject.push(e), this.stack.push(this.currentObject), this.currentObject = e, this.state = de;
		return;
	}
	if (Ve.test(t)) {
		this.afterItem(t);
		return;
	}
	throw new Error(`havn't handled "` + t + "\" in keyword yet, index " + this.place);
};
Gt.prototype.neutral = function(t) {
	if (Ur.test(t)) {
		this.word = t, this.state = Bi;
		return;
	}
	if (t === "\"") {
		this.word = "", this.state = ke;
		return;
	}
	if (ki.test(t)) {
		this.word = t, this.state = Fi;
		return;
	}
	if (Ve.test(t)) {
		this.afterItem(t);
		return;
	}
	throw new Error(`havn't handled "` + t + "\" in neutral yet, index " + this.place);
};
Gt.prototype.output = function() {
	for (; this.place < this.text.length;) this.readCharicter();
	if (this.state === Ga) return this.root;
	throw new Error("unable to parse string \"" + this.text + "\". State is " + this.state);
};
function Br(t) {
	return new Gt(t).output();
}
function ha(t, e, a) {
	Array.isArray(e) && (a.unshift(e), e = null);
	var i = e ? {} : t, s = a.reduce(function(r, o) {
		return zt(o, r), r;
	}, i);
	e && (t[e] = s);
}
function zt(t, e) {
	if (!Array.isArray(t)) {
		e[t] = !0;
		return;
	}
	var a = t.shift();
	if (a === "PARAMETER" && (a = t.shift()), t.length === 1) {
		if (Array.isArray(t[0])) {
			e[a] = {}, zt(t[0], e[a]);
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
			}, t.length === 3 && zt(t[2], e[a]);
			return;
		case "SPHEROID":
		case "ELLIPSOID":
			e[a] = {
				name: t[0],
				a: t[1],
				rf: t[2]
			}, t.length === 4 && zt(t[3], e[a]);
			return;
		case "EDATUM":
		case "ENGINEERINGDATUM":
		case "LOCAL_DATUM":
		case "DATUM":
		case "VERT_CS":
		case "VERTCRS":
		case "VERTICALCRS":
			t[0] = ["name", t[0]], ha(e, a, t);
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
			t[0] = ["name", t[0]], ha(e, a, t), e[a].type = a;
			return;
		default:
			for (i = -1; ++i < t.length;) if (!Array.isArray(t[i])) return zt(t, e[a]);
			return ha(e, a, t);
	}
}
var Fr = .017453292519943295;
function St(t) {
	return t * Fr;
}
function $i(t) {
	const e = (t.projName || "").toLowerCase().replace(/_/g, " ");
	!t.long0 && t.longc && (e === "albers conic equal area" || e === "lambert azimuthal equal area") && (t.long0 = t.longc), !t.lat_ts && t.lat1 && (e === "stereographic south pole" || e === "polar stereographic (variant b)") ? (t.lat0 = St(t.lat1 > 0 ? 90 : -90), t.lat_ts = t.lat1, delete t.lat1) : !t.lat_ts && t.lat0 && (e === "polar stereographic" || e === "polar stereographic (variant a)") && (t.lat_ts = t.lat0, t.lat0 = St(t.lat0 > 0 ? 90 : -90), delete t.lat1);
}
function ci(t) {
	let e = {
		units: null,
		to_meter: void 0
	};
	return typeof t == "string" ? (e.units = t.toLowerCase(), e.units === "metre" && (e.units = "meter"), e.units === "meter" && (e.to_meter = 1)) : t && t.name && (e.units = t.name.toLowerCase(), e.units === "metre" && (e.units = "meter"), e.to_meter = t.conversion_factor), e;
}
function ui(t) {
	return typeof t == "object" ? t.value * t.unit.conversion_factor : t;
}
function vi(t, e) {
	t.ellipsoid.radius ? (e.a = t.ellipsoid.radius, e.rf = 0) : (e.a = ui(t.ellipsoid.semi_major_axis), t.ellipsoid.inverse_flattening !== void 0 ? e.rf = t.ellipsoid.inverse_flattening : t.ellipsoid.semi_major_axis !== void 0 && t.ellipsoid.semi_minor_axis !== void 0 && (e.rf = e.a / (e.a - ui(t.ellipsoid.semi_minor_axis))));
}
function $e(t, e = {}) {
	return !t || typeof t != "object" ? t : t.type === "BoundCRS" ? ($e(t.source_crs, e), t.transformation && (t.transformation.method && t.transformation.method.name === "NTv2" ? e.nadgrids = t.transformation.parameters[0].value : e.datum_params = t.transformation.parameters.map((a) => a.value)), e) : (Object.keys(t).forEach((a) => {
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
				i.ellipsoid && (e.ellps = i.ellipsoid.name, vi(i, e)), i.prime_meridian && (e.from_greenwich = i.prime_meridian.longitude * Math.PI / 180);
				break;
			case "ellipsoid":
				e.ellps = i.name, vi(i, e);
				break;
			case "prime_meridian":
				e.long0 = (i.longitude || 0) * Math.PI / 180;
				break;
			case "coordinate_system":
				if (i.axis) {
					if (e.axis = i.axis.map((s) => {
						const r = s.direction;
						if (r === "east") return "e";
						if (r === "north") return "n";
						if (r === "west") return "w";
						if (r === "south") return "s";
						throw new Error(`Unknown axis direction: ${r}`);
					}).join("") + "u", i.unit) {
						const { units: s, to_meter: r } = ci(i.unit);
						e.units = s, e.to_meter = r;
					} else if (i.axis[0] && i.axis[0].unit) {
						const { units: s, to_meter: r } = ci(i.axis[0].unit);
						e.units = s, e.to_meter = r;
					}
				}
				break;
			case "id":
				i.authority && i.code && (e.title = i.authority + ":" + i.code);
				break;
			case "conversion":
				i.method && i.method.name && (e.projName = i.method.name), i.parameters && i.parameters.forEach((s) => {
					const r = s.name.toLowerCase().replace(/\s+/g, "_"), o = s.value;
					s.unit && s.unit.conversion_factor ? e[r] = o * s.unit.conversion_factor : s.unit === "degree" ? e[r] = o * Math.PI / 180 : e[r] = o;
				});
				break;
			case "unit":
				i.name && (e.units = i.name.toLowerCase(), e.units === "metre" && (e.units = "meter")), i.conversion_factor && (e.to_meter = i.conversion_factor);
				break;
			case "base_crs": $e(i, e), e.datumCode = i.id ? i.id.authority + "_" + i.id.code : i.name;
		}
	}), e.latitude_of_false_origin !== void 0 && (e.lat0 = e.latitude_of_false_origin), e.longitude_of_false_origin !== void 0 && (e.long0 = e.longitude_of_false_origin), e.latitude_of_standard_parallel !== void 0 && (e.lat0 = e.latitude_of_standard_parallel, e.lat1 = e.latitude_of_standard_parallel), e.latitude_of_1st_standard_parallel !== void 0 && (e.lat1 = e.latitude_of_1st_standard_parallel), e.latitude_of_2nd_standard_parallel !== void 0 && (e.lat2 = e.latitude_of_2nd_standard_parallel), e.latitude_of_projection_centre !== void 0 && (e.lat0 = e.latitude_of_projection_centre), e.longitude_of_projection_centre !== void 0 && (e.longc = e.longitude_of_projection_centre), e.easting_at_false_origin !== void 0 && (e.x0 = e.easting_at_false_origin), e.northing_at_false_origin !== void 0 && (e.y0 = e.northing_at_false_origin), e.latitude_of_natural_origin !== void 0 && (e.lat0 = e.latitude_of_natural_origin), e.longitude_of_natural_origin !== void 0 && (e.long0 = e.longitude_of_natural_origin), e.longitude_of_origin !== void 0 && (e.long0 = e.longitude_of_origin), e.false_easting !== void 0 && (e.x0 = e.false_easting), e.easting_at_projection_centre && (e.x0 = e.easting_at_projection_centre), e.false_northing !== void 0 && (e.y0 = e.false_northing), e.northing_at_projection_centre && (e.y0 = e.northing_at_projection_centre), e.standard_parallel_1 !== void 0 && (e.lat1 = e.standard_parallel_1), e.standard_parallel_2 !== void 0 && (e.lat2 = e.standard_parallel_2), e.scale_factor_at_natural_origin !== void 0 && (e.k0 = e.scale_factor_at_natural_origin), e.scale_factor_at_projection_centre !== void 0 && (e.k0 = e.scale_factor_at_projection_centre), e.scale_factor_on_pseudo_standard_parallel !== void 0 && (e.k0 = e.scale_factor_on_pseudo_standard_parallel), e.azimuth !== void 0 && (e.alpha = e.azimuth), e.azimuth_at_projection_centre !== void 0 && (e.alpha = e.azimuth_at_projection_centre), e.angle_from_rectified_to_skew_grid && (e.rectified_grid_angle = e.angle_from_rectified_to_skew_grid), $i(e), e);
}
var qr = [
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
function kr(t, e) {
	var a = e[0], i = e[1];
	!(a in t) && i in t && (t[a] = t[i], e.length === 3 && (t[a] = e[2](t[a])));
}
function ji(t) {
	for (var e = Object.keys(t), a = 0, i = e.length; a < i; ++a) {
		var s = e[a];
		qr.indexOf(s) !== -1 && $r(t[s]), typeof t[s] == "object" && ji(t[s]);
	}
}
function $r(t) {
	if (t.AUTHORITY) {
		var e = Object.keys(t.AUTHORITY)[0];
		e && e in t.AUTHORITY && (t.title = e + ":" + t.AUTHORITY[e]);
	}
	if (t.type === "GEOGCS" ? t.projName = "longlat" : t.type === "LOCAL_CS" ? (t.projName = "identity", t.local = !0) : typeof t.PROJECTION == "object" ? t.projName = Object.keys(t.PROJECTION)[0] : t.projName = t.PROJECTION, t.AXIS) {
		for (var a = "", i = 0, s = t.AXIS.length; i < s; ++i) {
			var r = [t.AXIS[i][0].toLowerCase(), t.AXIS[i][1].toLowerCase()];
			r[0].indexOf("north") !== -1 || (r[0] === "y" || r[0] === "lat") && r[1] === "north" ? a += "n" : r[0].indexOf("south") !== -1 || (r[0] === "y" || r[0] === "lat") && r[1] === "south" ? a += "s" : r[0].indexOf("east") !== -1 || (r[0] === "x" || r[0] === "lon") && r[1] === "east" ? a += "e" : (r[0].indexOf("west") !== -1 || (r[0] === "x" || r[0] === "lon") && r[1] === "west") && (a += "w");
		}
		a.length === 2 && (a += "u"), a.length === 3 && (t.axis = a);
	}
	t.UNIT && (t.units = t.UNIT.name.toLowerCase(), t.units === "metre" && (t.units = "meter"), t.UNIT.convert && (t.type === "GEOGCS" ? t.DATUM && t.DATUM.SPHEROID && (t.to_meter = t.UNIT.convert * t.DATUM.SPHEROID.a) : t.to_meter = t.UNIT.convert));
	var o = t.GEOGCS;
	t.type === "GEOGCS" && (o = t), o && (o.DATUM ? t.datumCode = o.DATUM.name.toLowerCase() : t.datumCode = o.name.toLowerCase(), t.datumCode.slice(0, 2) === "d_" && (t.datumCode = t.datumCode.slice(2)), t.datumCode === "new_zealand_1949" && (t.datumCode = "nzgd49"), (t.datumCode === "wgs_1984" || t.datumCode === "world_geodetic_system_1984") && (t.PROJECTION === "Mercator_Auxiliary_Sphere" && (t.sphere = !0), t.datumCode = "wgs84"), t.datumCode === "belge_1972" && (t.datumCode = "rnb72"), o.DATUM && o.DATUM.SPHEROID && (t.ellps = o.DATUM.SPHEROID.name.replace("_19", "").replace(/[Cc]larke\_18/, "clrk"), t.ellps.toLowerCase().slice(0, 13) === "international" && (t.ellps = "intl"), t.a = o.DATUM.SPHEROID.a, t.rf = parseFloat(o.DATUM.SPHEROID.rf, 10)), o.DATUM && o.DATUM.TOWGS84 && (t.datum_params = o.DATUM.TOWGS84), ~t.datumCode.indexOf("osgb_1936") && (t.datumCode = "osgb36"), ~t.datumCode.indexOf("osni_1952") && (t.datumCode = "osni52"), (~t.datumCode.indexOf("tm65") || ~t.datumCode.indexOf("geodetic_datum_of_1965")) && (t.datumCode = "ire65"), t.datumCode === "ch1903+" && (t.datumCode = "ch1903"), ~t.datumCode.indexOf("israel") && (t.datumCode = "isr93")), t.b && !isFinite(t.b) && (t.b = t.a), t.rectified_grid_angle && (t.rectified_grid_angle = St(t.rectified_grid_angle));
	function n(c) {
		return c * (t.to_meter || 1);
	}
	var h = function(c) {
		return kr(t, c);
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
			St
		],
		["longitude_of_center", "Longitude_Of_Center"],
		["longitude_of_center", "Longitude_of_center"],
		[
			"longc",
			"longitude_of_center",
			St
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
			St
		],
		[
			"lat0",
			"latitude_of_origin",
			St
		],
		[
			"lat0",
			"standard_parallel_1",
			St
		],
		[
			"lat1",
			"standard_parallel_1",
			St
		],
		[
			"lat2",
			"standard_parallel_2",
			St
		],
		["azimuth", "Azimuth"],
		[
			"alpha",
			"azimuth",
			St
		],
		["srsCode", "name"]
	].forEach(h), $i(t);
}
function wa(t) {
	if (typeof t == "object") return $e(t);
	const e = Cr(t);
	var a = Or(t);
	if (e === "WKT2") return $e(Tr(a));
	var i = a[0], s = {};
	return zt(a, s), ji(s), s[i];
}
function ct(t) {
	var e = this;
	if (arguments.length === 2) {
		var a = arguments[1];
		typeof a == "string" ? a.charAt(0) === "+" ? ct[t] = Sa(arguments[1]) : ct[t] = wa(arguments[1]) : ct[t] = a;
	} else if (arguments.length === 1) {
		if (Array.isArray(t)) return t.map(function(i) {
			return Array.isArray(i) ? ct.apply(e, i) : ct(i);
		});
		if (typeof t == "string") {
			if (t in ct) return ct[t];
		} else "EPSG" in t ? ct["EPSG:" + t.EPSG] = t : "ESRI" in t ? ct["ESRI:" + t.ESRI] = t : "IAU2000" in t ? ct["IAU2000:" + t.IAU2000] = t : console.log(t);
		return;
	}
}
br(ct);
function jr(t) {
	return typeof t == "string";
}
function zr(t) {
	return t in ct;
}
function Wr(t) {
	return t.indexOf("+") !== 0 && t.indexOf("[") !== -1 || typeof t == "object" && !("srsCode" in t);
}
var Hr = [
	"3857",
	"900913",
	"3785",
	"102113"
];
function Vr(t) {
	var e = Lt(t, "authority");
	if (e) {
		var a = Lt(e, "epsg");
		return a && Hr.indexOf(a) > -1;
	}
}
function Kr(t) {
	var e = Lt(t, "extension");
	if (e) return Lt(e, "proj4");
}
function Xr(t) {
	return t[0] === "+";
}
function Qr(t) {
	if (jr(t)) {
		if (zr(t)) return ct[t];
		if (Wr(t)) {
			var e = wa(t);
			if (Vr(e)) return ct["EPSG:3857"];
			var a = Kr(e);
			return a ? Sa(a) : e;
		}
		if (Xr(t)) return Sa(t);
	} else return "projName" in t ? t : wa(t);
}
function _i(t, e) {
	t = t || {};
	var a, i;
	if (!e) return t;
	for (i in e) a = e[i], a !== void 0 && (t[i] = a);
	return t;
}
function At(t, e, a) {
	var i = t * e;
	return a / Math.sqrt(1 - i * i);
}
function ye(t) {
	return t < 0 ? -1 : 1;
}
function U(t) {
	return Math.abs(t) <= 3.14159265359 ? t : t - ye(t) * _e;
}
function bt(t, e, a) {
	var i = t * a, s = .5 * t;
	return i = Math.pow((1 - i) / (1 + i), s), Math.tan(.5 * (G - e)) / i;
}
function ge(t, e) {
	for (var a = .5 * t, i, s, r = G - 2 * Math.atan(e), o = 0; o <= 15; o++) if (i = t * Math.sin(r), s = G - 2 * Math.atan(e * Math.pow((1 - i) / (1 + i), a)) - r, r += s, Math.abs(s) <= 1e-10) return r;
	return -9999;
}
function Yr() {
	var t = this.b / this.a;
	this.es = 1 - t * t, "x0" in this || (this.x0 = 0), "y0" in this || (this.y0 = 0), this.e = Math.sqrt(this.es), this.lat_ts ? this.sphere ? this.k0 = Math.cos(this.lat_ts) : this.k0 = At(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) : this.k0 || (this.k ? this.k0 = this.k : this.k0 = 1);
}
function Jr(t) {
	var e = t.x, a = t.y;
	if (a * 57.29577951308232 > 90 && a * 57.29577951308232 < -90 && e * 57.29577951308232 > 180 && e * 57.29577951308232 < -180) return null;
	var i, s;
	if (Math.abs(Math.abs(a) - G) <= 1e-10) return null;
	if (this.sphere) i = this.x0 + this.a * this.k0 * U(e - this.long0), s = this.y0 + this.a * this.k0 * Math.log(Math.tan(tt + .5 * a));
	else {
		var r = Math.sin(a), o = bt(this.e, a, r);
		i = this.x0 + this.a * this.k0 * U(e - this.long0), s = this.y0 - this.a * this.k0 * Math.log(o);
	}
	return t.x = i, t.y = s, t;
}
function Zr(t) {
	var e = t.x - this.x0, a = t.y - this.y0, i, s;
	if (this.sphere) s = G - 2 * Math.atan(Math.exp(-a / (this.a * this.k0)));
	else {
		var r = Math.exp(-a / (this.a * this.k0));
		if (s = ge(this.e, r), s === -9999) return null;
	}
	return i = U(this.long0 + e / (this.a * this.k0)), t.x = i, t.y = s, t;
}
function an() {}
function di(t) {
	return t;
}
var nn = [{
	init: Yr,
	forward: Jr,
	inverse: Zr,
	names: [
		"Mercator",
		"Popular Visualisation Pseudo Mercator",
		"Mercator_1SP",
		"Mercator_Auxiliary_Sphere",
		"Mercator_Variant_A",
		"merc"
	]
}, {
	init: an,
	forward: di,
	inverse: di,
	names: ["longlat", "identity"]
}], Bt = {}, Wt = [];
function zi(t, e) {
	var a = Wt.length;
	return t.names ? (Wt[a] = t, t.names.forEach(function(i) {
		Bt[i.toLowerCase()] = a;
	}), this) : (console.log(e), !0);
}
function Wi(t) {
	return t.replace(/[-\(\)\s]+/g, " ").trim().replace(/ /g, "_");
}
function on(t) {
	if (!t) return !1;
	var e = t.toLowerCase();
	if (typeof Bt[e] < "u" && Wt[Bt[e]] || (e = Wi(e), e in Bt && Wt[Bt[e]])) return Wt[Bt[e]];
}
function hn() {
	nn.forEach(zi);
}
var ln = {
	start: hn,
	add: zi,
	get: on
}, Hi = {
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
const fn = Hi.WGS84;
function cn(t, e, a, i) {
	var s = t * t, r = e * e, o = (s - r) / s, n = 0;
	i ? (t *= 1 - o * (Ar + o * (pr + o * xr)), s = t * t, o = 0) : n = Math.sqrt(o);
	var h = (s - r) / r;
	return {
		es: o,
		e: n,
		ep2: h
	};
}
function un(t, e, a, i, s) {
	if (!t) {
		var r = Lt(Hi, i);
		r || (r = fn), t = r.a, e = r.b, a = r.rf;
	}
	return a && !e && (e = (1 - 1 / a) * t), (a === 0 || Math.abs(t - e) < 1e-10) && (s = !0, e = t), {
		a: t,
		b: e,
		rf: a,
		sphere: s
	};
}
var Ce = {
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
for (var vn in Ce) {
	var la = Ce[vn];
	la.datumName && (Ce[la.datumName] = la);
}
function _n(t, e, a, i, s, r, o) {
	var n = {};
	return t === void 0 || t === "none" ? n.datum_type = 5 : n.datum_type = 4, e && (n.datum_params = e.map(parseFloat), (n.datum_params[0] !== 0 || n.datum_params[1] !== 0 || n.datum_params[2] !== 0) && (n.datum_type = 1), n.datum_params.length > 3 && (n.datum_params[3] !== 0 || n.datum_params[4] !== 0 || n.datum_params[5] !== 0 || n.datum_params[6] !== 0) && (n.datum_type = 2, n.datum_params[3] *= he, n.datum_params[4] *= he, n.datum_params[5] *= he, n.datum_params[6] = n.datum_params[6] / 1e6 + 1)), o && (n.datum_type = 3, n.grids = o), n.a = a, n.b = i, n.es = s, n.ep2 = r, n;
}
var Na = {};
function dn(t, e, a) {
	return e instanceof ArrayBuffer ? gn(t, e, a) : { ready: mn(t, e) };
}
function gn(t, e, a) {
	var i = !0;
	a !== void 0 && a.includeErrorFields === !1 && (i = !1);
	var s = new DataView(e), r = En(s), o = Sn(s, r), n = {
		header: o,
		subgrids: wn(s, o, r, i)
	};
	return Na[t] = n, n;
}
async function mn(t, e) {
	for (var a = [], i = await e.getImageCount(), s = i - 1; s >= 0; s--) {
		var r = await e.getImage(s), o = await r.readRasters(), n = [r.getWidth(), r.getHeight()], h = r.getBoundingBox().map(gi), c = [r.fileDirectory.ModelPixelScale[0], r.fileDirectory.ModelPixelScale[1]].map(gi), v = h[0] + (n[0] - 1) * c[0], l = h[3] - (n[1] - 1) * c[1], _ = o[0], m = o[1], g = [];
		for (let N = n[1] - 1; N >= 0; N--) for (let x = n[0] - 1; x >= 0; x--) {
			var S = N * n[0] + x;
			g.push([-Ct(m[S]), Ct(_[S])]);
		}
		a.push({
			del: c,
			lim: n,
			ll: [-v, l],
			cvs: g
		});
	}
	var b = {
		header: { nSubgrids: i },
		subgrids: a
	};
	return Na[t] = b, b;
}
function yn(t) {
	return t === void 0 ? null : t.split(",").map(Mn);
}
function Mn(t) {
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
		grid: Na[t] || null,
		isNull: !1
	};
}
function gi(t) {
	return t * Math.PI / 180;
}
function Ct(t) {
	return t / 3600 * Math.PI / 180;
}
function En(t) {
	var e = t.getInt32(8, !1);
	return e === 11 ? !1 : (e = t.getInt32(8, !0), e !== 11 && console.warn("Failed to detect nadgrid endian-ness, defaulting to little-endian"), !0);
}
function Sn(t, e) {
	return {
		nFields: t.getInt32(8, e),
		nSubgridFields: t.getInt32(24, e),
		nSubgrids: t.getInt32(40, e),
		shiftType: ba(t, 56, 64).trim(),
		fromSemiMajorAxis: t.getFloat64(120, e),
		fromSemiMinorAxis: t.getFloat64(136, e),
		toSemiMajorAxis: t.getFloat64(152, e),
		toSemiMinorAxis: t.getFloat64(168, e)
	};
}
function ba(t, e, a) {
	return String.fromCharCode.apply(null, new Uint8Array(t.buffer.slice(e, a)));
}
function wn(t, e, a, i) {
	for (var s = 176, r = [], o = 0; o < e.nSubgrids; o++) {
		var n = Pn(t, s, a), h = An(t, s, n, a, i), c = Math.round(1 + (n.upperLongitude - n.lowerLongitude) / n.longitudeInterval), v = Math.round(1 + (n.upperLatitude - n.lowerLatitude) / n.latitudeInterval);
		r.push({
			ll: [Ct(n.lowerLongitude), Ct(n.lowerLatitude)],
			del: [Ct(n.longitudeInterval), Ct(n.latitudeInterval)],
			lim: [c, v],
			count: n.gridNodeCount,
			cvs: bn(h)
		});
		var l = 16;
		i === !1 && (l = 8), s += 176 + n.gridNodeCount * l;
	}
	return r;
}
function bn(t) {
	return t.map(function(e) {
		return [Ct(e.longitudeShift), Ct(e.latitudeShift)];
	});
}
function Pn(t, e, a) {
	return {
		name: ba(t, e + 8, e + 16).trim(),
		parent: ba(t, e + 24, e + 24 + 8).trim(),
		lowerLatitude: t.getFloat64(e + 72, a),
		upperLatitude: t.getFloat64(e + 88, a),
		lowerLongitude: t.getFloat64(e + 104, a),
		upperLongitude: t.getFloat64(e + 120, a),
		latitudeInterval: t.getFloat64(e + 136, a),
		longitudeInterval: t.getFloat64(e + 152, a),
		gridNodeCount: t.getInt32(e + 168, a)
	};
}
function An(t, e, a, i, s) {
	var r = e + 176, o = 16;
	s === !1 && (o = 8);
	for (var n = [], h = 0; h < a.gridNodeCount; h++) {
		var c = {
			latitudeShift: t.getFloat32(r + h * o, i),
			longitudeShift: t.getFloat32(r + h * o + 4, i)
		};
		s !== !1 && (c.latitudeAccuracy = t.getFloat32(r + h * o + 8, i), c.longitudeAccuracy = t.getFloat32(r + h * o + 12, i)), n.push(c);
	}
	return n;
}
function Pt(t, e) {
	if (!(this instanceof Pt)) return new Pt(t);
	this.forward = null, this.inverse = null, this.name, this.title, e = e || function(c) {
		if (c) throw c;
	};
	var a = Qr(t);
	if (typeof a != "object") {
		e("Could not parse to valid json: " + t);
		return;
	}
	var i = Pt.projections.get(a.projName);
	if (!i) {
		e("Could not get projection name from: " + t);
		return;
	}
	if (a.datumCode && a.datumCode !== "none") {
		var s = Lt(Ce, a.datumCode);
		s && (a.datum_params = a.datum_params || (s.towgs84 ? s.towgs84.split(",") : null), a.ellps = s.ellipse, a.datumName = s.datumName ? s.datumName : a.datumCode);
	}
	a.k0 = a.k0 || 1, a.axis = a.axis || "enu", a.ellps = a.ellps || "wgs84", a.lat1 = a.lat1 || a.lat0;
	var r = un(a.a, a.b, a.rf, a.ellps, a.sphere), o = cn(r.a, r.b, r.rf, a.R_A), n = yn(a.nadgrids), h = a.datum || _n(a.datumCode, a.datum_params, r.a, r.b, o.es, o.ep2, n);
	_i(this, a), _i(this, i), this.a = r.a, this.b = r.b, this.rf = r.rf, this.sphere = r.sphere, this.es = o.es, this.e = o.e, this.ep2 = o.ep2, this.datum = h, "init" in this && typeof this.init == "function" && this.init(), e(null, this);
}
Pt.projections = ln;
Pt.projections.start();
function pn(t, e) {
	return t.datum_type !== e.datum_type || t.a !== e.a || Math.abs(t.es - e.es) > 5e-11 ? !1 : t.datum_type === 1 ? t.datum_params[0] === e.datum_params[0] && t.datum_params[1] === e.datum_params[1] && t.datum_params[2] === e.datum_params[2] : t.datum_type === 2 ? t.datum_params[0] === e.datum_params[0] && t.datum_params[1] === e.datum_params[1] && t.datum_params[2] === e.datum_params[2] && t.datum_params[3] === e.datum_params[3] && t.datum_params[4] === e.datum_params[4] && t.datum_params[5] === e.datum_params[5] && t.datum_params[6] === e.datum_params[6] : !0;
}
function Vi(t, e, a) {
	var i = t.x, s = t.y, r = t.z ? t.z : 0, o, n, h, c;
	if (s < -G && s > -1.001 * G) s = -G;
	else if (s > G && s < 1.001 * G) s = G;
	else {
		if (s < -G) return {
			x: -1 / 0,
			y: -1 / 0,
			z: t.z
		};
		if (s > G) return {
			x: 1 / 0,
			y: 1 / 0,
			z: t.z
		};
	}
	return i > Math.PI && (i -= 2 * Math.PI), n = Math.sin(s), c = Math.cos(s), h = n * n, o = a / Math.sqrt(1 - e * h), {
		x: (o + r) * c * Math.cos(i),
		y: (o + r) * c * Math.sin(i),
		z: (o * (1 - e) + r) * n
	};
}
function Ki(t, e, a, i) {
	var s = 1e-12, r = s * s, o = 30, n, h, c, v, l, _, m, g, S, b, N, x, B, V = t.x, H = t.y, A = t.z ? t.z : 0, q, $, j;
	if (n = Math.sqrt(V * V + H * H), h = Math.sqrt(V * V + H * H + A * A), n / a < s) {
		if (q = 0, h / a < s) return $ = G, j = -i, {
			x: t.x,
			y: t.y,
			z: t.z
		};
	} else q = Math.atan2(H, V);
	c = A / h, v = n / h, l = 1 / Math.sqrt(1 - e * (2 - e) * v * v), g = v * (1 - e) * l, S = c * l, B = 0;
	do
		B++, m = a / Math.sqrt(1 - e * S * S), j = n * g + A * S - m * (1 - e * S * S), _ = e * m / (m + j), l = 1 / Math.sqrt(1 - _ * (2 - _) * v * v), b = v * (1 - _) * l, N = c * l, x = N * g - b * S, g = b, S = N;
	while (x * x > r && B < o);
	return $ = Math.atan(N / Math.abs(b)), {
		x: q,
		y: $,
		z: j
	};
}
function xn(t, e, a) {
	if (e === 1) return {
		x: t.x + a[0],
		y: t.y + a[1],
		z: t.z + a[2]
	};
	if (e === 2) {
		var i = a[0], s = a[1], r = a[2], o = a[3], n = a[4], h = a[5], c = a[6];
		return {
			x: c * (t.x - h * t.y + n * t.z) + i,
			y: c * (h * t.x + t.y - o * t.z) + s,
			z: c * (-n * t.x + o * t.y + t.z) + r
		};
	}
}
function Gn(t, e, a) {
	if (e === 1) return {
		x: t.x - a[0],
		y: t.y - a[1],
		z: t.z - a[2]
	};
	if (e === 2) {
		var i = a[0], s = a[1], r = a[2], o = a[3], n = a[4], h = a[5], c = a[6], v = (t.x - i) / c, l = (t.y - s) / c, _ = (t.z - r) / c;
		return {
			x: v + h * l - n * _,
			y: -h * v + l + o * _,
			z: n * v - o * l + _
		};
	}
}
function Ie(t) {
	return t === 1 || t === 2;
}
function Nn(t, e, a) {
	if (pn(t, e) || t.datum_type === 5 || e.datum_type === 5) return a;
	var i = t.a, s = t.es;
	if (t.datum_type === 3) {
		if (mi(t, !1, a) !== 0) return;
		i = hi, s = li;
	}
	var r = e.a, o = e.b, n = e.es;
	if (e.datum_type === 3 && (r = hi, o = Pr, n = li), s === n && i === r && !Ie(t.datum_type) && !Ie(e.datum_type)) return a;
	if (a = Vi(a, s, i), Ie(t.datum_type) && (a = xn(a, t.datum_type, t.datum_params)), Ie(e.datum_type) && (a = Gn(a, e.datum_type, e.datum_params)), a = Ki(a, n, r, o), !(e.datum_type === 3 && mi(e, !0, a) !== 0)) return a;
}
function mi(t, e, a) {
	if (t.grids === null || t.grids.length === 0) return console.log("Grid shift grids not found"), -1;
	var i = {
		x: -a.x,
		y: a.y
	}, s = {
		x: NaN,
		y: NaN
	}, r = [];
	t: for (var o = 0; o < t.grids.length; o++) {
		var n = t.grids[o];
		if (r.push(n.name), n.isNull) {
			s = i;
			break;
		}
		if (n.grid === null) {
			if (n.mandatory) return console.log("Unable to find mandatory grid '" + n.name + "'"), -1;
			continue;
		}
		for (var h = n.grid.subgrids, c = 0, v = h.length; c < v; c++) {
			var l = h[c], _ = (Math.abs(l.del[1]) + Math.abs(l.del[0])) / 1e4, m = l.ll[0] - _, g = l.ll[1] - _, S = l.ll[0] + (l.lim[0] - 1) * l.del[0] + _, b = l.ll[1] + (l.lim[1] - 1) * l.del[1] + _;
			if (!(g > i.y || m > i.x || b < i.y || S < i.x) && (s = In(i, e, l), !isNaN(s.x))) break t;
		}
	}
	return isNaN(s.x) ? (console.log("Failed to find a grid shift table for location '" + -i.x * Qt + " " + i.y * Qt + " tried: '" + r + "'"), -1) : (a.x = -s.x, a.y = s.y, 0);
}
function In(t, e, a) {
	var i = {
		x: NaN,
		y: NaN
	};
	if (isNaN(t.x)) return i;
	var s = {
		x: t.x,
		y: t.y
	};
	s.x -= a.ll[0], s.y -= a.ll[1], s.x = U(s.x - Math.PI) + Math.PI;
	var r = yi(s, a);
	if (e) {
		if (isNaN(r.x)) return i;
		r.x = s.x - r.x, r.y = s.y - r.y;
		var o = 9, n = 1e-12, h, c;
		do {
			if (c = yi(r, a), isNaN(c.x)) {
				console.log("Inverse grid shift iteration failed, presumably at grid edge.  Using first approximation.");
				break;
			}
			h = {
				x: s.x - (c.x + r.x),
				y: s.y - (c.y + r.y)
			}, r.x += h.x, r.y += h.y;
		} while (o-- && Math.abs(h.x) > n && Math.abs(h.y) > n);
		if (o < 0) return console.log("Inverse grid shift iterator failed to converge."), i;
		i.x = U(r.x + a.ll[0]), i.y = r.y + a.ll[1];
	} else isNaN(r.x) || (i.x = t.x + r.x, i.y = t.y + r.y);
	return i;
}
function yi(t, e) {
	var a = {
		x: t.x / e.del[0],
		y: t.y / e.del[1]
	}, i = {
		x: Math.floor(a.x),
		y: Math.floor(a.y)
	}, s = {
		x: a.x - 1 * i.x,
		y: a.y - 1 * i.y
	}, r = {
		x: NaN,
		y: NaN
	}, o;
	if (i.x < 0 || i.x >= e.lim[0] || i.y < 0 || i.y >= e.lim[1]) return r;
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
	var v = {
		x: e.cvs[o][0],
		y: e.cvs[o][1]
	}, l = s.x * s.y, _ = s.x * (1 - s.y), m = (1 - s.x) * (1 - s.y), g = (1 - s.x) * s.y;
	return r.x = m * n.x + _ * h.x + g * v.x + l * c.x, r.y = m * n.y + _ * h.y + g * v.y + l * c.y, r;
}
function Mi(t, e, a) {
	var i = a.x, s = a.y, r = a.z || 0, o, n, h, c = {};
	for (h = 0; h < 3; h++) if (!(e && h === 2 && a.z === void 0)) switch (h === 0 ? (o = i, "ew".indexOf(t.axis[h]) !== -1 ? n = "x" : n = "y") : h === 1 ? (o = s, "ns".indexOf(t.axis[h]) !== -1 ? n = "y" : n = "x") : (o = r, n = "z"), t.axis[h]) {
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
function Xi(t) {
	var e = {
		x: t[0],
		y: t[1]
	};
	return t.length > 2 && (e.z = t[2]), t.length > 3 && (e.m = t[3]), e;
}
function Rn(t) {
	Ei(t.x), Ei(t.y);
}
function Ei(t) {
	if (typeof Number.isFinite == "function") {
		if (Number.isFinite(t)) return;
		throw new TypeError("coordinates must be finite numbers");
	}
	if (typeof t != "number" || t !== t || !isFinite(t)) throw new TypeError("coordinates must be finite numbers");
}
function Tn(t, e) {
	return (t.datum.datum_type === 1 || t.datum.datum_type === 2 || t.datum.datum_type === 3) && e.datumCode !== "WGS84" || (e.datum.datum_type === 1 || e.datum.datum_type === 2 || e.datum.datum_type === 3) && t.datumCode !== "WGS84";
}
function je(t, e, a, i) {
	var s;
	Array.isArray(a) ? a = Xi(a) : a = {
		x: a.x,
		y: a.y,
		z: a.z,
		m: a.m
	};
	var r = a.z !== void 0;
	if (Rn(a), t.datum && e.datum && Tn(t, e) && (s = new Pt("WGS84"), a = je(t, s, a, i), t = s), i && t.axis !== "enu" && (a = Mi(t, !1, a)), t.projName === "longlat") a = {
		x: a.x * lt,
		y: a.y * lt,
		z: a.z || 0
	};
	else if (t.to_meter && (a = {
		x: a.x * t.to_meter,
		y: a.y * t.to_meter,
		z: a.z || 0
	}), a = t.inverse(a), !a) return;
	if (t.from_greenwich && (a.x += t.from_greenwich), a = Nn(t.datum, e.datum, a), !!a) return a = a, e.from_greenwich && (a = {
		x: a.x - e.from_greenwich,
		y: a.y,
		z: a.z || 0
	}), e.projName === "longlat" ? a = {
		x: a.x * Qt,
		y: a.y * Qt,
		z: a.z || 0
	} : (a = e.forward(a), e.to_meter && (a = {
		x: a.x / e.to_meter,
		y: a.y / e.to_meter,
		z: a.z || 0
	})), i && e.axis !== "enu" ? Mi(e, !0, a) : (a && !r && delete a.z, a);
}
var Si = Pt("WGS84");
function fa(t, e, a, i) {
	var s, r, o;
	return Array.isArray(a) ? (s = je(t, e, a, i) || {
		x: NaN,
		y: NaN
	}, a.length > 2 ? typeof t.name < "u" && t.name === "geocent" || typeof e.name < "u" && e.name === "geocent" ? typeof s.z == "number" ? [
		s.x,
		s.y,
		s.z
	].concat(a.slice(3)) : [
		s.x,
		s.y,
		a[2]
	].concat(a.slice(3)) : [s.x, s.y].concat(a.slice(2)) : [s.x, s.y]) : (r = je(t, e, a, i), o = Object.keys(a), o.length === 2 || o.forEach(function(n) {
		if (typeof t.name < "u" && t.name === "geocent" || typeof e.name < "u" && e.name === "geocent") {
			if (n === "x" || n === "y" || n === "z") return;
		} else if (n === "x" || n === "y") return;
		r[n] = a[n];
	}), r);
}
function Re(t) {
	return t instanceof Pt ? t : typeof t == "object" && "oProj" in t ? t.oProj : Pt(t);
}
function Cn(t, e, a) {
	var i, s, r = !1, o;
	return typeof e > "u" ? (s = Re(t), i = Si, r = !0) : (typeof e.x < "u" || Array.isArray(e)) && (a = e, s = Re(t), i = Si, r = !0), i || (i = Re(t)), s || (s = Re(e)), a ? fa(i, s, a) : (o = {
		forward: function(n, h) {
			return fa(i, s, n, h);
		},
		inverse: function(n, h) {
			return fa(s, i, n, h);
		}
	}, r && (o.oProj = s), o);
}
var wi = 6, Qi = "AJSAJS", Yi = "AFAFAF", Ht = 65, _t = 73, Mt = 79, re = 86, ne = 90, On = {
	forward: Ji,
	inverse: Ln,
	toPoint: Zi
};
function Ji(t, e) {
	return e = e || 5, Bn(Un({
		lat: t[1],
		lon: t[0]
	}), e);
}
function Ln(t) {
	var e = Ia(es(t.toUpperCase()));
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
function Zi(t) {
	var e = Ia(es(t.toUpperCase()));
	return e.lat && e.lon ? [e.lon, e.lat] : [(e.left + e.right) / 2, (e.top + e.bottom) / 2];
}
function ca(t) {
	return t * (Math.PI / 180);
}
function bi(t) {
	return 180 * (t / Math.PI);
}
function Un(t) {
	var e = t.lat, a = t.lon, i = 6378137, s = .00669438, r = .9996, o, n, h, c, v, l, _, m = ca(e), g = ca(a), S, b = Math.floor((a + 180) / 6) + 1;
	a === 180 && (b = 60), e >= 56 && e < 64 && a >= 3 && a < 12 && (b = 32), e >= 72 && e < 84 && (a >= 0 && a < 9 ? b = 31 : a >= 9 && a < 21 ? b = 33 : a >= 21 && a < 33 ? b = 35 : a >= 33 && a < 42 && (b = 37)), o = (b - 1) * 6 - 180 + 3, S = ca(o), n = s / (1 - s), h = i / Math.sqrt(1 - s * Math.sin(m) * Math.sin(m)), c = Math.tan(m) * Math.tan(m), v = n * Math.cos(m) * Math.cos(m), l = Math.cos(m) * (g - S), _ = i * ((1 - s / 4 - 3 * s * s / 64 - 5 * s * s * s / 256) * m - (3 * s / 8 + 3 * s * s / 32 + 45 * s * s * s / 1024) * Math.sin(2 * m) + (15 * s * s / 256 + 45 * s * s * s / 1024) * Math.sin(4 * m) - 35 * s * s * s / 3072 * Math.sin(6 * m));
	var N = r * h * (l + (1 - c + v) * l * l * l / 6 + (5 - 18 * c + c * c + 72 * v - 58 * n) * l * l * l * l * l / 120) + 5e5, x = r * (_ + h * Math.tan(m) * (l * l / 2 + (5 - c + 9 * v + 4 * v * v) * l * l * l * l / 24 + (61 - 58 * c + c * c + 600 * v - 330 * n) * l * l * l * l * l * l / 720));
	return e < 0 && (x += 1e7), {
		northing: Math.round(x),
		easting: Math.round(N),
		zoneNumber: b,
		zoneLetter: Dn(e)
	};
}
function Ia(t) {
	var e = t.northing, a = t.easting, i = t.zoneLetter, s = t.zoneNumber;
	if (s < 0 || s > 60) return null;
	var r = .9996, o = 6378137, n = .00669438, h, c = (1 - Math.sqrt(1 - n)) / (1 + Math.sqrt(1 - n)), v, l, _, m, g, S, b, N, x, B = a - 5e5, V = e;
	i < "N" && (V -= 1e7), b = (s - 1) * 6 - 180 + 3, h = n / (1 - n), S = V / r, N = S / (o * (1 - n / 4 - 3 * n * n / 64 - 5 * n * n * n / 256)), x = N + (3 * c / 2 - 27 * c * c * c / 32) * Math.sin(2 * N) + (21 * c * c / 16 - 55 * c * c * c * c / 32) * Math.sin(4 * N) + 151 * c * c * c / 96 * Math.sin(6 * N), v = o / Math.sqrt(1 - n * Math.sin(x) * Math.sin(x)), l = Math.tan(x) * Math.tan(x), _ = h * Math.cos(x) * Math.cos(x), m = o * (1 - n) / Math.pow(1 - n * Math.sin(x) * Math.sin(x), 1.5), g = B / (v * r);
	var H = x - v * Math.tan(x) / m * (g * g / 2 - (5 + 3 * l + 10 * _ - 4 * _ * _ - 9 * h) * g * g * g * g / 24 + (61 + 90 * l + 298 * _ + 45 * l * l - 252 * h - 3 * _ * _) * g * g * g * g * g * g / 720);
	H = bi(H);
	var A = (g - (1 + 2 * l + _) * g * g * g / 6 + (5 - 2 * _ + 28 * l - 3 * _ * _ + 8 * h + 24 * l * l) * g * g * g * g * g / 120) / Math.cos(x);
	A = b + bi(A);
	var q;
	if (t.accuracy) {
		var $ = Ia({
			northing: t.northing + t.accuracy,
			easting: t.easting + t.accuracy,
			zoneLetter: t.zoneLetter,
			zoneNumber: t.zoneNumber
		});
		q = {
			top: $.lat,
			right: $.lon,
			bottom: H,
			left: A
		};
	} else q = {
		lat: H,
		lon: A
	};
	return q;
}
function Dn(t) {
	var e = "Z";
	return 84 >= t && t >= 72 ? e = "X" : 72 > t && t >= 64 ? e = "W" : 64 > t && t >= 56 ? e = "V" : 56 > t && t >= 48 ? e = "U" : 48 > t && t >= 40 ? e = "T" : 40 > t && t >= 32 ? e = "S" : 32 > t && t >= 24 ? e = "R" : 24 > t && t >= 16 ? e = "Q" : 16 > t && t >= 8 ? e = "P" : 8 > t && t >= 0 ? e = "N" : 0 > t && t >= -8 ? e = "M" : -8 > t && t >= -16 ? e = "L" : -16 > t && t >= -24 ? e = "K" : -24 > t && t >= -32 ? e = "J" : -32 > t && t >= -40 ? e = "H" : -40 > t && t >= -48 ? e = "G" : -48 > t && t >= -56 ? e = "F" : -56 > t && t >= -64 ? e = "E" : -64 > t && t >= -72 ? e = "D" : -72 > t && t >= -80 && (e = "C"), e;
}
function Bn(t, e) {
	var a = "00000" + t.easting, i = "00000" + t.northing;
	return t.zoneNumber + t.zoneLetter + Fn(t.easting, t.northing, t.zoneNumber) + a.substr(a.length - 5, e) + i.substr(i.length - 5, e);
}
function Fn(t, e, a) {
	var i = ts(a);
	return qn(Math.floor(t / 1e5), Math.floor(e / 1e5) % 20, i);
}
function ts(t) {
	var e = t % wi;
	return e === 0 && (e = wi), e;
}
function qn(t, e, a) {
	var i = a - 1, s = Qi.charCodeAt(i), r = Yi.charCodeAt(i), o = s + t - 1, n = r + e, h = !1;
	return o > ne && (o = o - ne + Ht - 1, h = !0), (o === _t || s < _t && o > _t || (o > _t || s < _t) && h) && o++, (o === Mt || s < Mt && o > Mt || (o > Mt || s < Mt) && h) && (o++, o === _t && o++), o > ne && (o = o - ne + Ht - 1), n > re ? (n = n - re + Ht - 1, h = !0) : h = !1, (n === _t || r < _t && n > _t || (n > _t || r < _t) && h) && n++, (n === Mt || r < Mt && n > Mt || (n > Mt || r < Mt) && h) && (n++, n === _t && n++), n > re && (n = n - re + Ht - 1), String.fromCharCode(o) + String.fromCharCode(n);
}
function es(t) {
	if (t && t.length === 0) throw "MGRSPoint coverting from nothing";
	for (var e = t.length, a = null, i = "", s, r = 0; !/[A-Z]/.test(s = t.charAt(r));) {
		if (r >= 2) throw "MGRSPoint bad conversion from: " + t;
		i += s, r++;
	}
	var o = parseInt(i, 10);
	if (r === 0 || r + 3 > e) throw "MGRSPoint bad conversion from: " + t;
	var n = t.charAt(r++);
	if (n <= "A" || n === "B" || n === "Y" || n >= "Z" || n === "I" || n === "O") throw "MGRSPoint zone letter " + n + " not handled: " + t;
	a = t.substring(r, r += 2);
	for (var h = ts(o), c = kn(a.charAt(0), h), v = $n(a.charAt(1), h); v < jn(n);) v += 2e6;
	var l = e - r;
	if (l % 2 !== 0) throw `MGRSPoint has to have an even number 
of digits after the zone letter and two 100km letters - front 
half for easting meters, second half for 
northing meters` + t;
	var _ = l / 2, m = 0, g = 0, S, b, N, x, B;
	return _ > 0 && (S = 1e5 / Math.pow(10, _), b = t.substring(r, r + _), m = parseFloat(b) * S, N = t.substring(r + _), g = parseFloat(N) * S), x = m + c, B = g + v, {
		easting: x,
		northing: B,
		zoneLetter: n,
		zoneNumber: o,
		accuracy: S
	};
}
function kn(t, e) {
	for (var a = Qi.charCodeAt(e - 1), i = 1e5, s = !1; a !== t.charCodeAt(0);) {
		if (a++, a === _t && a++, a === Mt && a++, a > ne) {
			if (s) throw "Bad character: " + t;
			a = Ht, s = !0;
		}
		i += 1e5;
	}
	return i;
}
function $n(t, e) {
	if (t > "V") throw "MGRSPoint given invalid Northing " + t;
	for (var a = Yi.charCodeAt(e - 1), i = 0, s = !1; a !== t.charCodeAt(0);) {
		if (a++, a === _t && a++, a === Mt && a++, a > re) {
			if (s) throw "Bad character: " + t;
			a = Ht, s = !0;
		}
		i += 1e5;
	}
	return i;
}
function jn(t) {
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
function Yt(t, e, a) {
	if (!(this instanceof Yt)) return new Yt(t, e, a);
	if (Array.isArray(t)) this.x = t[0], this.y = t[1], this.z = t[2] || 0;
	else if (typeof t == "object") this.x = t.x, this.y = t.y, this.z = t.z || 0;
	else if (typeof t == "string" && typeof e > "u") {
		var i = t.split(",");
		this.x = parseFloat(i[0]), this.y = parseFloat(i[1]), this.z = parseFloat(i[2]) || 0;
	} else this.x = t, this.y = e, this.z = a || 0;
	console.warn("proj4.Point will be removed in version 3, use proj4.toPoint");
}
Yt.fromMGRS = function(t) {
	return new Yt(Zi(t));
};
Yt.prototype.toMGRS = function(t) {
	return Ji([this.x, this.y], t);
};
var zn = 1, Wn = .25, Pi = .046875, Ai = .01953125, pi = .01068115234375, Hn = .75, Vn = .46875, Kn = .013020833333333334, Xn = .007120768229166667, Qn = .3645833333333333, Yn = .005696614583333333, Jn = .3076171875;
function Ra(t) {
	var e = [];
	e[0] = zn - t * (Wn + t * (Pi + t * (Ai + t * pi))), e[1] = t * (Hn - t * (Pi + t * (Ai + t * pi)));
	var a = t * t;
	return e[2] = a * (Vn - t * (Kn + t * Xn)), a *= t, e[3] = a * (Qn - t * Yn), e[4] = a * t * Jn, e;
}
function Jt(t, e, a, i) {
	return a *= e, e *= e, i[0] * t - a * (i[1] + e * (i[2] + e * (i[3] + e * i[4])));
}
var Zn = 20;
function Ta(t, e, a) {
	for (var i = 1 / (1 - e), s = t, r = Zn; r; --r) {
		var o = Math.sin(s), n = 1 - e * o * o;
		if (n = (Jt(s, o, Math.cos(s), a) - t) * (n * Math.sqrt(n)) * i, s -= n, Math.abs(n) < 1e-10) return s;
	}
	return s;
}
function to() {
	this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.lat0 = this.lat0 !== void 0 ? this.lat0 : 0, this.es && (this.en = Ra(this.es), this.ml0 = Jt(this.lat0, Math.sin(this.lat0), Math.cos(this.lat0), this.en));
}
function eo(t) {
	var e = t.x, a = t.y, i = U(e - this.long0), s, r, o, n = Math.sin(a), h = Math.cos(a);
	if (this.es) {
		var v = h * i, l = Math.pow(v, 2), _ = this.ep2 * Math.pow(h, 2), m = Math.pow(_, 2), g = Math.pow(Math.abs(h) > 1e-10 ? Math.tan(a) : 0, 2), S = Math.pow(g, 2);
		s = 1 - this.es * Math.pow(n, 2), v = v / Math.sqrt(s);
		var b = Jt(a, n, h, this.en);
		r = this.a * (this.k0 * v * (1 + l / 6 * (1 - g + _ + l / 20 * (5 - 18 * g + S + 14 * _ - 58 * g * _ + l / 42 * (61 + 179 * S - S * g - 479 * g))))) + this.x0, o = this.a * (this.k0 * (b - this.ml0 + n * i * v / 2 * (1 + l / 12 * (5 - g + 9 * _ + 4 * m + l / 30 * (61 + S - 58 * g + 270 * _ - 330 * g * _ + l / 56 * (1385 + 543 * S - S * g - 3111 * g)))))) + this.y0;
	} else {
		var c = h * Math.sin(i);
		if (Math.abs(Math.abs(c) - 1) < 1e-10) return 93;
		if (r = .5 * this.a * this.k0 * Math.log((1 + c) / (1 - c)) + this.x0, o = h * Math.cos(i) / Math.sqrt(1 - Math.pow(c, 2)), c = Math.abs(o), c >= 1) {
			if (c - 1 > 1e-10) return 93;
			o = 0;
		} else o = Math.acos(o);
		a < 0 && (o = -o), o = this.a * this.k0 * (o - this.lat0) + this.y0;
	}
	return t.x = r, t.y = o, t;
}
function ao(t) {
	var e, a, i, s, r = (t.x - this.x0) * (1 / this.a), o = (t.y - this.y0) * (1 / this.a);
	if (this.es) if (e = this.ml0 + o / this.k0, a = Ta(e, this.es, this.en), Math.abs(a) < G) {
		var l = Math.sin(a), _ = Math.cos(a), m = Math.abs(_) > 1e-10 ? Math.tan(a) : 0, g = this.ep2 * Math.pow(_, 2), S = Math.pow(g, 2), b = Math.pow(m, 2), N = Math.pow(b, 2);
		e = 1 - this.es * Math.pow(l, 2);
		var x = r * Math.sqrt(e) / this.k0, B = Math.pow(x, 2);
		e = e * m, i = a - e * B / (1 - this.es) * .5 * (1 - B / 12 * (5 + 3 * b - 9 * g * b + g - 4 * S - B / 30 * (61 + 90 * b - 252 * g * b + 45 * N + 46 * g - B / 56 * (1385 + 3633 * b + 4095 * N + 1574 * N * b)))), s = U(this.long0 + x * (1 - B / 6 * (1 + 2 * b + g - B / 20 * (5 + 28 * b + 24 * N + 8 * g * b + 6 * g - B / 42 * (61 + 662 * b + 1320 * N + 720 * N * b)))) / _);
	} else i = G * ye(o), s = 0;
	else {
		var n = Math.exp(r / this.k0), h = .5 * (n - 1 / n), c = this.lat0 + o / this.k0, v = Math.cos(c);
		e = Math.sqrt((1 - Math.pow(v, 2)) / (1 + Math.pow(h, 2))), i = Math.asin(e), o < 0 && (i = -i), h === 0 && v === 0 ? s = 0 : s = U(Math.atan2(h, v) + this.long0);
	}
	return t.x = s, t.y = i, t;
}
var Oe = {
	init: to,
	forward: eo,
	inverse: ao,
	names: ["Fast_Transverse_Mercator", "Fast Transverse Mercator"]
};
function as(t) {
	var e = Math.exp(t);
	return e = (e - 1 / e) / 2, e;
}
function dt(t, e) {
	t = Math.abs(t), e = Math.abs(e);
	var a = Math.max(t, e), i = Math.min(t, e) / (a || 1);
	return a * Math.sqrt(1 + Math.pow(i, 2));
}
function so(t) {
	var e = 1 + t, a = e - 1;
	return a === 0 ? t : t * Math.log(e) / a;
}
function ro(t) {
	var e = Math.abs(t);
	return e = so(e * (1 + e / (dt(1, e) + 1))), t < 0 ? -e : e;
}
function Ca(t, e) {
	for (var a = 2 * Math.cos(2 * e), i = t.length - 1, s = t[i], r = 0, o; --i >= 0;) o = -r + a * s + t[i], r = s, s = o;
	return e + o * Math.sin(2 * e);
}
function no(t, e) {
	for (var a = 2 * Math.cos(e), i = t.length - 1, s = t[i], r = 0, o; --i >= 0;) o = -r + a * s + t[i], r = s, s = o;
	return Math.sin(e) * o;
}
function oo(t) {
	var e = Math.exp(t);
	return e = (e + 1 / e) / 2, e;
}
function is(t, e, a) {
	for (var i = Math.sin(e), s = Math.cos(e), r = as(a), o = oo(a), n = 2 * s * o, h = -2 * i * r, c = t.length - 1, v = t[c], l = 0, _ = 0, m = 0, g, S; --c >= 0;) g = _, S = l, _ = v, l = m, v = -g + n * _ - h * l + t[c], m = -S + h * _ + n * l;
	return n = i * o, h = s * r, [n * v - h * m, n * m + h * v];
}
function ho() {
	if (!this.approx && (isNaN(this.es) || this.es <= 0)) throw new Error("Incorrect elliptical usage. Try using the +approx option in the proj string, or PROJECTION[\"Fast_Transverse_Mercator\"] in the WKT.");
	this.approx && (Oe.init.apply(this), this.forward = Oe.forward, this.inverse = Oe.inverse), this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.lat0 = this.lat0 !== void 0 ? this.lat0 : 0, this.cgb = [], this.cbg = [], this.utg = [], this.gtu = [];
	var t = this.es / (1 + Math.sqrt(1 - this.es)), e = t / (2 - t), a = e;
	this.cgb[0] = e * (2 + e * (-2 / 3 + e * (-2 + e * (116 / 45 + e * (26 / 45 + e * (-2854 / 675)))))), this.cbg[0] = e * (-2 + e * (2 / 3 + e * (4 / 3 + e * (-82 / 45 + e * (32 / 45 + e * (4642 / 4725)))))), a = a * e, this.cgb[1] = a * (7 / 3 + e * (-1.6 + e * (-227 / 45 + e * (2704 / 315 + e * (2323 / 945))))), this.cbg[1] = a * (5 / 3 + e * (-16 / 15 + e * (-13 / 9 + e * (904 / 315 + e * (-1522 / 945))))), a = a * e, this.cgb[2] = a * (56 / 15 + e * (-136 / 35 + e * (-1262 / 105 + e * (73814 / 2835)))), this.cbg[2] = a * (-26 / 15 + e * (34 / 21 + e * (1.6 + e * (-12686 / 2835)))), a = a * e, this.cgb[3] = a * (4279 / 630 + e * (-332 / 35 + e * (-399572 / 14175))), this.cbg[3] = a * (1237 / 630 + e * (-2.4 + e * (-24832 / 14175))), a = a * e, this.cgb[4] = a * (4174 / 315 + e * (-144838 / 6237)), this.cbg[4] = a * (-734 / 315 + e * (109598 / 31185)), a = a * e, this.cgb[5] = a * (601676 / 22275), this.cbg[5] = a * (444337 / 155925), a = Math.pow(e, 2), this.Qn = this.k0 / (1 + e) * (1 + a * (.25 + a * (1 / 64 + a / 256))), this.utg[0] = e * (-.5 + e * (2 / 3 + e * (-37 / 96 + e * (1 / 360 + e * (81 / 512 + e * (-96199 / 604800)))))), this.gtu[0] = e * (.5 + e * (-2 / 3 + e * (5 / 16 + e * (41 / 180 + e * (-127 / 288 + e * (7891 / 37800)))))), this.utg[1] = a * (-1 / 48 + e * (-1 / 15 + e * (437 / 1440 + e * (-46 / 105 + e * (1118711 / 3870720))))), this.gtu[1] = a * (13 / 48 + e * (-.6 + e * (557 / 1440 + e * (281 / 630 + e * (-1983433 / 1935360))))), a = a * e, this.utg[2] = a * (-17 / 480 + e * (37 / 840 + e * (209 / 4480 + e * (-5569 / 90720)))), this.gtu[2] = a * (61 / 240 + e * (-103 / 140 + e * (15061 / 26880 + e * (167603 / 181440)))), a = a * e, this.utg[3] = a * (-4397 / 161280 + e * (11 / 504 + e * (830251 / 7257600))), this.gtu[3] = a * (49561 / 161280 + e * (-179 / 168 + e * (6601661 / 7257600))), a = a * e, this.utg[4] = a * (-4583 / 161280 + e * (108847 / 3991680)), this.gtu[4] = a * (34729 / 80640 + e * (-3418889 / 1995840)), a = a * e, this.utg[5] = a * -.03233083094085698, this.gtu[5] = a * .6650675310896665;
	var i = Ca(this.cbg, this.lat0);
	this.Zb = -this.Qn * (i + no(this.gtu, 2 * i));
}
function lo(t) {
	var e = U(t.x - this.long0), a = t.y;
	a = Ca(this.cbg, a);
	var i = Math.sin(a), s = Math.cos(a), r = Math.sin(e), o = Math.cos(e);
	a = Math.atan2(i, o * s), e = Math.atan2(r * s, dt(i, s * o)), e = ro(Math.tan(e));
	var n = is(this.gtu, 2 * a, 2 * e);
	a = a + n[0], e = e + n[1];
	var h, c;
	return Math.abs(e) <= 2.623395162778 ? (h = this.a * (this.Qn * e) + this.x0, c = this.a * (this.Qn * a + this.Zb) + this.y0) : (h = 1 / 0, c = 1 / 0), t.x = h, t.y = c, t;
}
function fo(t) {
	var e = (t.x - this.x0) * (1 / this.a), a = (t.y - this.y0) * (1 / this.a);
	a = (a - this.Zb) / this.Qn, e = e / this.Qn;
	var i, s;
	if (Math.abs(e) <= 2.623395162778) {
		var r = is(this.utg, 2 * a, 2 * e);
		a = a + r[0], e = e + r[1], e = Math.atan(as(e));
		var o = Math.sin(a), n = Math.cos(a), h = Math.sin(e), c = Math.cos(e);
		a = Math.atan2(o * c, dt(h, c * n)), e = Math.atan2(h, c * n), i = U(e + this.long0), s = Ca(this.cgb, a);
	} else i = 1 / 0, s = 1 / 0;
	return t.x = i, t.y = s, t;
}
var Le = {
	init: ho,
	forward: lo,
	inverse: fo,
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
function uo(t, e) {
	if (t === void 0) {
		if (t = Math.floor((U(e) + Math.PI) * 30 / Math.PI) + 1, t < 0) return 0;
		if (t > 60) return 60;
	}
	return t;
}
function _o() {
	var t = uo(this.zone, this.long0);
	if (t === void 0) throw new Error("unknown utm zone");
	this.lat0 = 0, this.long0 = (6 * Math.abs(t) - 183) * lt, this.x0 = 5e5, this.y0 = this.utmSouth ? 1e7 : 0, this.k0 = .9996, Le.init.apply(this), this.forward = Le.forward, this.inverse = Le.inverse;
}
var mo = {
	init: _o,
	names: ["Universal Transverse Mercator System", "utm"],
	dependsOn: "etmerc"
};
function Oa(t, e) {
	return Math.pow((1 - t) / (1 + t), e);
}
var yo = 20;
function Mo() {
	var t = Math.sin(this.lat0), e = Math.cos(this.lat0);
	e *= e, this.rc = Math.sqrt(1 - this.es) / (1 - this.es * t * t), this.C = Math.sqrt(1 + this.es * e * e / (1 - this.es)), this.phic0 = Math.asin(t / this.C), this.ratexp = .5 * this.C * this.e, this.K = Math.tan(.5 * this.phic0 + tt) / (Math.pow(Math.tan(.5 * this.lat0 + tt), this.C) * Oa(this.e * t, this.ratexp));
}
function Eo(t) {
	var e = t.x, a = t.y;
	return t.y = 2 * Math.atan(this.K * Math.pow(Math.tan(.5 * a + tt), this.C) * Oa(this.e * Math.sin(a), this.ratexp)) - G, t.x = this.C * e, t;
}
function So(t) {
	for (var e = 1e-14, a = t.x / this.C, i = t.y, s = Math.pow(Math.tan(.5 * i + tt) / this.K, 1 / this.C), r = yo; r > 0 && (i = 2 * Math.atan(s * Oa(this.e * Math.sin(t.y), -.5 * this.e)) - G, !(Math.abs(i - t.y) < e)); --r) t.y = i;
	return r ? (t.x = a, t.y = i, t) : null;
}
var La = {
	init: Mo,
	forward: Eo,
	inverse: So,
	names: ["gauss"]
};
function bo() {
	La.init.apply(this), this.rc && (this.sinc0 = Math.sin(this.phic0), this.cosc0 = Math.cos(this.phic0), this.R2 = 2 * this.rc, this.title || (this.title = "Oblique Stereographic Alternative"));
}
function Po(t) {
	var e, a, i, s;
	return t.x = U(t.x - this.long0), La.forward.apply(this, [t]), e = Math.sin(t.y), a = Math.cos(t.y), i = Math.cos(t.x), s = this.k0 * this.R2 / (1 + this.sinc0 * e + this.cosc0 * a * i), t.x = s * a * Math.sin(t.x), t.y = s * (this.cosc0 * e - this.sinc0 * a * i), t.x = this.a * t.x + this.x0, t.y = this.a * t.y + this.y0, t;
}
function Ao(t) {
	var e, a, i, s, r;
	if (t.x = (t.x - this.x0) / this.a, t.y = (t.y - this.y0) / this.a, t.x /= this.k0, t.y /= this.k0, r = dt(t.x, t.y)) {
		var o = 2 * Math.atan2(r, this.R2);
		e = Math.sin(o), a = Math.cos(o), s = Math.asin(a * this.sinc0 + t.y * e * this.cosc0 / r), i = Math.atan2(t.x * e, r * this.cosc0 * a - t.y * this.sinc0 * e);
	} else s = this.phic0, i = 0;
	return t.x = i, t.y = s, La.inverse.apply(this, [t]), t.x = U(t.x + this.long0), t;
}
var xo = {
	init: bo,
	forward: Po,
	inverse: Ao,
	names: [
		"Stereographic_North_Pole",
		"Oblique_Stereographic",
		"sterea",
		"Oblique Stereographic Alternative",
		"Double_Stereographic"
	]
};
function Ua(t, e, a) {
	return e *= a, Math.tan(.5 * (G + t)) * Math.pow((1 - e) / (1 + e), .5 * a);
}
function Go() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.coslat0 = Math.cos(this.lat0), this.sinlat0 = Math.sin(this.lat0), this.sphere ? this.k0 === 1 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= 1e-10 && (this.k0 = .5 * (1 + ye(this.lat0) * Math.sin(this.lat_ts))) : (Math.abs(this.coslat0) <= 1e-10 && (this.lat0 > 0 ? this.con = 1 : this.con = -1), this.cons = Math.sqrt(Math.pow(1 + this.e, 1 + this.e) * Math.pow(1 - this.e, 1 - this.e)), this.k0 === 1 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= 1e-10 && Math.abs(Math.cos(this.lat_ts)) > 1e-10 && (this.k0 = .5 * this.cons * At(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) / bt(this.e, this.con * this.lat_ts, this.con * Math.sin(this.lat_ts))), this.ms1 = At(this.e, this.sinlat0, this.coslat0), this.X0 = 2 * Math.atan(Ua(this.lat0, this.sinlat0, this.e)) - G, this.cosX0 = Math.cos(this.X0), this.sinX0 = Math.sin(this.X0));
}
function No(t) {
	var e = t.x, a = t.y, i = Math.sin(a), s = Math.cos(a), r, o, n, h, c, v, l = U(e - this.long0);
	return Math.abs(Math.abs(e - this.long0) - Math.PI) <= 1e-10 && Math.abs(a + this.lat0) <= 1e-10 ? (t.x = NaN, t.y = NaN, t) : this.sphere ? (r = 2 * this.k0 / (1 + this.sinlat0 * i + this.coslat0 * s * Math.cos(l)), t.x = this.a * r * s * Math.sin(l) + this.x0, t.y = this.a * r * (this.coslat0 * i - this.sinlat0 * s * Math.cos(l)) + this.y0, t) : (o = 2 * Math.atan(Ua(a, i, this.e)) - G, h = Math.cos(o), n = Math.sin(o), Math.abs(this.coslat0) <= 1e-10 ? (c = bt(this.e, a * this.con, this.con * i), v = 2 * this.a * this.k0 * c / this.cons, t.x = this.x0 + v * Math.sin(e - this.long0), t.y = this.y0 - this.con * v * Math.cos(e - this.long0), t) : (Math.abs(this.sinlat0) < 1e-10 ? (r = 2 * this.a * this.k0 / (1 + h * Math.cos(l)), t.y = r * n) : (r = 2 * this.a * this.k0 * this.ms1 / (this.cosX0 * (1 + this.sinX0 * n + this.cosX0 * h * Math.cos(l))), t.y = r * (this.cosX0 * n - this.sinX0 * h * Math.cos(l)) + this.y0), t.x = r * h * Math.sin(l) + this.x0, t));
}
function Io(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e, a, i, s, r, o = Math.sqrt(t.x * t.x + t.y * t.y);
	if (this.sphere) {
		var n = 2 * Math.atan(o / (2 * this.a * this.k0));
		return e = this.long0, a = this.lat0, o <= 1e-10 ? (t.x = e, t.y = a, t) : (a = Math.asin(Math.cos(n) * this.sinlat0 + t.y * Math.sin(n) * this.coslat0 / o), Math.abs(this.coslat0) < 1e-10 ? this.lat0 > 0 ? e = U(this.long0 + Math.atan2(t.x, -1 * t.y)) : e = U(this.long0 + Math.atan2(t.x, t.y)) : e = U(this.long0 + Math.atan2(t.x * Math.sin(n), o * this.coslat0 * Math.cos(n) - t.y * this.sinlat0 * Math.sin(n))), t.x = e, t.y = a, t);
	} else if (Math.abs(this.coslat0) <= 1e-10) {
		if (o <= 1e-10) return a = this.lat0, e = this.long0, t.x = e, t.y = a, t;
		t.x *= this.con, t.y *= this.con, i = o * this.cons / (2 * this.a * this.k0), a = this.con * ge(this.e, i), e = this.con * U(this.con * this.long0 + Math.atan2(t.x, -1 * t.y));
	} else s = 2 * Math.atan(o * this.cosX0 / (2 * this.a * this.k0 * this.ms1)), e = this.long0, o <= 1e-10 ? r = this.X0 : (r = Math.asin(Math.cos(s) * this.sinX0 + t.y * Math.sin(s) * this.cosX0 / o), e = U(this.long0 + Math.atan2(t.x * Math.sin(s), o * this.cosX0 * Math.cos(s) - t.y * this.sinX0 * Math.sin(s)))), a = -1 * ge(this.e, Math.tan(.5 * (G + r)));
	return t.x = e, t.y = a, t;
}
var To = {
	init: Go,
	forward: No,
	inverse: Io,
	names: [
		"stere",
		"Stereographic_South_Pole",
		"Polar_Stereographic_variant_A",
		"Polar_Stereographic_variant_B",
		"Polar_Stereographic"
	],
	ssfn_: Ua
};
function Co() {
	var t = this.lat0;
	this.lambda0 = this.long0;
	var e = Math.sin(t), a = this.a, i = 1 / this.rf, s = 2 * i - Math.pow(i, 2), r = this.e = Math.sqrt(s);
	this.R = this.k0 * a * Math.sqrt(1 - s) / (1 - s * Math.pow(e, 2)), this.alpha = Math.sqrt(1 + s / (1 - s) * Math.pow(Math.cos(t), 4)), this.b0 = Math.asin(e / this.alpha);
	var o = Math.log(Math.tan(Math.PI / 4 + this.b0 / 2)), n = Math.log(Math.tan(Math.PI / 4 + t / 2)), h = Math.log((1 + r * e) / (1 - r * e));
	this.K = o - this.alpha * n + this.alpha * r / 2 * h;
}
function Oo(t) {
	var e = Math.log(Math.tan(Math.PI / 4 - t.y / 2)), a = this.e / 2 * Math.log((1 + this.e * Math.sin(t.y)) / (1 - this.e * Math.sin(t.y))), i = -this.alpha * (e + a) + this.K, s = 2 * (Math.atan(Math.exp(i)) - Math.PI / 4), r = this.alpha * (t.x - this.lambda0), o = Math.atan(Math.sin(r) / (Math.sin(this.b0) * Math.tan(s) + Math.cos(this.b0) * Math.cos(r))), n = Math.asin(Math.cos(this.b0) * Math.sin(s) - Math.sin(this.b0) * Math.cos(s) * Math.cos(r));
	return t.y = this.R / 2 * Math.log((1 + Math.sin(n)) / (1 - Math.sin(n))) + this.y0, t.x = this.R * o + this.x0, t;
}
function Lo(t) {
	for (var e = t.x - this.x0, a = t.y - this.y0, i = e / this.R, s = 2 * (Math.atan(Math.exp(a / this.R)) - Math.PI / 4), r = Math.asin(Math.cos(this.b0) * Math.sin(s) + Math.sin(this.b0) * Math.cos(s) * Math.cos(i)), o = Math.atan(Math.sin(i) / (Math.cos(this.b0) * Math.cos(i) - Math.sin(this.b0) * Math.tan(s))), n = this.lambda0 + o / this.alpha, h = 0, c = r, v = -1e3, l = 0; Math.abs(c - v) > 1e-7;) {
		if (++l > 20) return;
		h = 1 / this.alpha * (Math.log(Math.tan(Math.PI / 4 + r / 2)) - this.K) + this.e * Math.log(Math.tan(Math.PI / 4 + Math.asin(this.e * Math.sin(c)) / 2)), v = c, c = 2 * Math.atan(Math.exp(h)) - Math.PI / 2;
	}
	return t.x = n, t.y = c, t;
}
var Do = {
	init: Co,
	forward: Oo,
	inverse: Lo,
	names: ["somerc"]
}, jt = 1e-7;
function Bo(t) {
	var e = [
		"Hotine_Oblique_Mercator",
		"Hotine_Oblique_Mercator_variant_A",
		"Hotine_Oblique_Mercator_Azimuth_Natural_Origin"
	], a = typeof t.projName == "object" ? Object.keys(t.projName)[0] : t.projName;
	return "no_uoff" in t || "no_off" in t || e.indexOf(a) !== -1 || e.indexOf(Wi(a)) !== -1;
}
function Fo() {
	var t, e, a, i, s, r, o, n, h, c, v = 0, l, _ = 0, m = 0, g = 0, S = 0, b = 0, N = 0;
	this.no_off = Bo(this), this.no_rot = "no_rot" in this;
	var x = !1;
	"alpha" in this && (x = !0);
	var B = !1;
	if ("rectified_grid_angle" in this && (B = !0), x && (N = this.alpha), B && (v = this.rectified_grid_angle), x || B) _ = this.longc;
	else if (m = this.long1, S = this.lat1, g = this.long2, b = this.lat2, Math.abs(S - b) <= jt || (t = Math.abs(S)) <= jt || Math.abs(t - G) <= jt || Math.abs(Math.abs(this.lat0) - G) <= jt || Math.abs(Math.abs(b) - G) <= jt) throw new Error();
	var V = 1 - this.es;
	e = Math.sqrt(V), Math.abs(this.lat0) > 1e-10 ? (n = Math.sin(this.lat0), a = Math.cos(this.lat0), t = 1 - this.es * n * n, this.B = a * a, this.B = Math.sqrt(1 + this.es * this.B * this.B / V), this.A = this.B * this.k0 * e / t, i = this.B * e / (a * Math.sqrt(t)), s = i * i - 1, s <= 0 ? s = 0 : (s = Math.sqrt(s), this.lat0 < 0 && (s = -s)), this.E = s += i, this.E *= Math.pow(bt(this.e, this.lat0, n), this.B)) : (this.B = 1 / e, this.A = this.k0, this.E = i = s = 1), x || B ? (x ? (l = Math.asin(Math.sin(N) / i), B || (v = N)) : (l = v, N = Math.asin(i * Math.sin(l))), this.lam0 = _ - Math.asin(.5 * (s - 1 / s) * Math.tan(l)) / this.B) : (r = Math.pow(bt(this.e, S, Math.sin(S)), this.B), o = Math.pow(bt(this.e, b, Math.sin(b)), this.B), s = this.E / r, h = (o - r) / (o + r), c = this.E * this.E, c = (c - o * r) / (c + o * r), t = m - g, t < -Math.PI ? g -= _e : t > Math.PI && (g += _e), this.lam0 = U(.5 * (m + g) - Math.atan(c * Math.tan(.5 * this.B * (m - g)) / h) / this.B), l = Math.atan(2 * Math.sin(this.B * U(m - this.lam0)) / (s - 1 / s)), v = N = Math.asin(i * Math.sin(l))), this.singam = Math.sin(l), this.cosgam = Math.cos(l), this.sinrot = Math.sin(v), this.cosrot = Math.cos(v), this.rB = 1 / this.B, this.ArB = this.A * this.rB, this.BrA = 1 / this.ArB, this.no_off ? this.u_0 = 0 : (this.u_0 = Math.abs(this.ArB * Math.atan(Math.sqrt(i * i - 1) / Math.cos(N))), this.lat0 < 0 && (this.u_0 = -this.u_0)), s = .5 * l, this.v_pole_n = this.ArB * Math.log(Math.tan(tt - s)), this.v_pole_s = this.ArB * Math.log(Math.tan(tt + s));
}
function qo(t) {
	var e = {}, a, i, s, r, o, n, h, c;
	if (t.x = t.x - this.lam0, Math.abs(Math.abs(t.y) - G) > 1e-10) {
		if (o = this.E / Math.pow(bt(this.e, t.y, Math.sin(t.y)), this.B), n = 1 / o, a = .5 * (o - n), i = .5 * (o + n), r = Math.sin(this.B * t.x), s = (a * this.singam - r * this.cosgam) / i, Math.abs(Math.abs(s) - 1) < 1e-10) throw new Error();
		c = .5 * this.ArB * Math.log((1 - s) / (1 + s)), n = Math.cos(this.B * t.x), Math.abs(n) < jt ? h = this.A * t.x : h = this.ArB * Math.atan2(a * this.cosgam + r * this.singam, n);
	} else c = t.y > 0 ? this.v_pole_n : this.v_pole_s, h = this.ArB * t.y;
	return this.no_rot ? (e.x = h, e.y = c) : (h -= this.u_0, e.x = c * this.cosrot + h * this.sinrot, e.y = h * this.cosrot - c * this.sinrot), e.x = this.a * e.x + this.x0, e.y = this.a * e.y + this.y0, e;
}
function ko(t) {
	var e, a, i, s, r, o, n, h = {};
	if (t.x = (t.x - this.x0) * (1 / this.a), t.y = (t.y - this.y0) * (1 / this.a), this.no_rot ? (a = t.y, e = t.x) : (a = t.x * this.cosrot - t.y * this.sinrot, e = t.y * this.cosrot + t.x * this.sinrot + this.u_0), i = Math.exp(-this.BrA * a), s = .5 * (i - 1 / i), r = .5 * (i + 1 / i), o = Math.sin(this.BrA * e), n = (o * this.cosgam + s * this.singam) / r, Math.abs(Math.abs(n) - 1) < 1e-10) h.x = 0, h.y = n < 0 ? -G : G;
	else {
		if (h.y = this.E / Math.sqrt((1 + n) / (1 - n)), h.y = ge(this.e, Math.pow(h.y, 1 / this.B)), h.y === 1 / 0) throw new Error();
		h.x = -this.rB * Math.atan2(s * this.cosgam - o * this.singam, Math.cos(this.BrA * e));
	}
	return h.x += this.lam0, h;
}
var jo = {
	init: Fo,
	forward: qo,
	inverse: ko,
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
function zo() {
	if (this.lat2 || (this.lat2 = this.lat1), this.k0 || (this.k0 = 1), this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, !(Math.abs(this.lat1 + this.lat2) < 1e-10)) {
		var t = this.b / this.a;
		this.e = Math.sqrt(1 - t * t);
		var e = Math.sin(this.lat1), a = Math.cos(this.lat1), i = At(this.e, e, a), s = bt(this.e, this.lat1, e), r = Math.sin(this.lat2), o = Math.cos(this.lat2), n = At(this.e, r, o), h = bt(this.e, this.lat2, r), c = Math.abs(Math.abs(this.lat0) - G) < 1e-10 ? 0 : bt(this.e, this.lat0, Math.sin(this.lat0));
		Math.abs(this.lat1 - this.lat2) > 1e-10 ? this.ns = Math.log(i / n) / Math.log(s / h) : this.ns = e, isNaN(this.ns) && (this.ns = e), this.f0 = i / (this.ns * Math.pow(s, this.ns)), this.rh = this.a * this.f0 * Math.pow(c, this.ns), this.title || (this.title = "Lambert Conformal Conic");
	}
}
function Wo(t) {
	var e = t.x, a = t.y;
	Math.abs(2 * Math.abs(a) - Math.PI) <= 1e-10 && (a = ye(a) * (G - 2 * Ui));
	var i = Math.abs(Math.abs(a) - G), s, r;
	if (i > 1e-10) s = bt(this.e, a, Math.sin(a)), r = this.a * this.f0 * Math.pow(s, this.ns);
	else {
		if (i = a * this.ns, i <= 0) return null;
		r = 0;
	}
	var o = this.ns * U(e - this.long0);
	return t.x = this.k0 * (r * Math.sin(o)) + this.x0, t.y = this.k0 * (this.rh - r * Math.cos(o)) + this.y0, t;
}
function Ho(t) {
	var e, a, i, s, r, o = (t.x - this.x0) / this.k0, n = this.rh - (t.y - this.y0) / this.k0;
	this.ns > 0 ? (e = Math.sqrt(o * o + n * n), a = 1) : (e = -Math.sqrt(o * o + n * n), a = -1);
	var h = 0;
	if (e !== 0 && (h = Math.atan2(a * o, a * n)), e !== 0 || this.ns > 0) {
		if (a = 1 / this.ns, i = Math.pow(e / (this.a * this.f0), a), s = ge(this.e, i), s === -9999) return null;
	} else s = -G;
	return r = U(h / this.ns + this.long0), t.x = r, t.y = s, t;
}
var Ko = {
	init: zo,
	forward: Wo,
	inverse: Ho,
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
function Xo() {
	this.a = 6377397.155, this.es = .006674372230614, this.e = Math.sqrt(this.es), this.lat0 || (this.lat0 = .863937979737193), this.long0 || (this.long0 = .4334234309119251), this.k0 || (this.k0 = .9999), this.s45 = .785398163397448, this.s90 = 2 * this.s45, this.fi0 = this.lat0, this.e2 = this.es, this.e = Math.sqrt(this.e2), this.alfa = Math.sqrt(1 + this.e2 * Math.pow(Math.cos(this.fi0), 4) / (1 - this.e2)), this.uq = 1.04216856380474, this.u0 = Math.asin(Math.sin(this.fi0) / this.alfa), this.g = Math.pow((1 + this.e * Math.sin(this.fi0)) / (1 - this.e * Math.sin(this.fi0)), this.alfa * this.e / 2), this.k = Math.tan(this.u0 / 2 + this.s45) / Math.pow(Math.tan(this.fi0 / 2 + this.s45), this.alfa) * this.g, this.k1 = this.k0, this.n0 = this.a * Math.sqrt(1 - this.e2) / (1 - this.e2 * Math.pow(Math.sin(this.fi0), 2)), this.s0 = 1.37008346281555, this.n = Math.sin(this.s0), this.ro0 = this.k1 * this.n0 / Math.tan(this.s0), this.ad = this.s90 - this.uq;
}
function Qo(t) {
	var e, a, i, s, r, o, n, h = t.x, c = t.y, v = U(h - this.long0);
	return e = Math.pow((1 + this.e * Math.sin(c)) / (1 - this.e * Math.sin(c)), this.alfa * this.e / 2), a = 2 * (Math.atan(this.k * Math.pow(Math.tan(c / 2 + this.s45), this.alfa) / e) - this.s45), i = -v * this.alfa, s = Math.asin(Math.cos(this.ad) * Math.sin(a) + Math.sin(this.ad) * Math.cos(a) * Math.cos(i)), r = Math.asin(Math.cos(a) * Math.sin(i) / Math.cos(s)), o = this.n * r, n = this.ro0 * Math.pow(Math.tan(this.s0 / 2 + this.s45), this.n) / Math.pow(Math.tan(s / 2 + this.s45), this.n), t.y = n * Math.cos(o) / 1, t.x = n * Math.sin(o) / 1, this.czech || (t.y *= -1, t.x *= -1), t;
}
function Yo(t) {
	var e, a, i, s, r, o, n, h, c = t.x;
	t.x = t.y, t.y = c, this.czech || (t.y *= -1, t.x *= -1), o = Math.sqrt(t.x * t.x + t.y * t.y), r = Math.atan2(t.y, t.x), s = r / Math.sin(this.s0), i = 2 * (Math.atan(Math.pow(this.ro0 / o, 1 / this.n) * Math.tan(this.s0 / 2 + this.s45)) - this.s45), e = Math.asin(Math.cos(this.ad) * Math.sin(i) - Math.sin(this.ad) * Math.cos(i) * Math.cos(s)), a = Math.asin(Math.cos(i) * Math.sin(s) / Math.cos(e)), t.x = this.long0 - a / this.alfa, n = e, h = 0;
	var v = 0;
	do
		t.y = 2 * (Math.atan(Math.pow(this.k, -1 / this.alfa) * Math.pow(Math.tan(e / 2 + this.s45), 1 / this.alfa) * Math.pow((1 + this.e * Math.sin(n)) / (1 - this.e * Math.sin(n)), this.e / 2)) - this.s45), Math.abs(n - t.y) < 1e-10 && (h = 1), n = t.y, v += 1;
	while (h === 0 && v < 15);
	return v >= 15 ? null : t;
}
var Zo = {
	init: Xo,
	forward: Qo,
	inverse: Yo,
	names: ["Krovak", "krovak"]
};
function ut(t, e, a, i, s) {
	return t * s - e * Math.sin(2 * s) + a * Math.sin(4 * s) - i * Math.sin(6 * s);
}
function Me(t) {
	return 1 - .25 * t * (1 + t / 16 * (3 + 1.25 * t));
}
function Ee(t) {
	return .375 * t * (1 + .25 * t * (1 + .46875 * t));
}
function Se(t) {
	return .05859375 * t * t * (1 + .75 * t);
}
function we(t) {
	return t * t * t * (35 / 3072);
}
function Da(t, e, a) {
	var i = e * a;
	return t / Math.sqrt(1 - i * i);
}
function Dt(t) {
	return Math.abs(t) < G ? t : t - ye(t) * Math.PI;
}
function ze(t, e, a, i, s) {
	var r = t / e, o;
	for (var n = 0; n < 15; n++) if (o = (t - (e * r - a * Math.sin(2 * r) + i * Math.sin(4 * r) - s * Math.sin(6 * r))) / (e - 2 * a * Math.cos(2 * r) + 4 * i * Math.cos(4 * r) - 6 * s * Math.cos(6 * r)), r += o, Math.abs(o) <= 1e-10) return r;
	return NaN;
}
function th() {
	this.sphere || (this.e0 = Me(this.es), this.e1 = Ee(this.es), this.e2 = Se(this.es), this.e3 = we(this.es), this.ml0 = this.a * ut(this.e0, this.e1, this.e2, this.e3, this.lat0));
}
function eh(t) {
	var e, a, i = t.x, s = t.y;
	if (i = U(i - this.long0), this.sphere) e = this.a * Math.asin(Math.cos(s) * Math.sin(i)), a = this.a * (Math.atan2(Math.tan(s), Math.cos(i)) - this.lat0);
	else {
		var r = Math.sin(s), o = Math.cos(s), n = Da(this.a, this.e, r), h = Math.tan(s) * Math.tan(s), c = i * Math.cos(s), v = c * c, l = this.es * o * o / (1 - this.es), _ = this.a * ut(this.e0, this.e1, this.e2, this.e3, s);
		e = n * c * (1 - v * h * (1 / 6 - (8 - h + 8 * l) * v / 120)), a = _ - this.ml0 + n * r / o * v * (.5 + (5 - h + 6 * l) * v / 24);
	}
	return t.x = e + this.x0, t.y = a + this.y0, t;
}
function ah(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e = t.x / this.a, a = t.y / this.a, i, s;
	if (this.sphere) {
		var r = a + this.lat0;
		i = Math.asin(Math.sin(r) * Math.cos(e)), s = Math.atan2(Math.tan(e), Math.cos(r));
	} else {
		var n = ze(this.ml0 / this.a + a, this.e0, this.e1, this.e2, this.e3);
		if (Math.abs(Math.abs(n) - G) <= 1e-10) return t.x = this.long0, t.y = G, a < 0 && (t.y *= -1), t;
		var h = Da(this.a, this.e, Math.sin(n)), c = h * h * h / this.a / this.a * (1 - this.es), v = Math.pow(Math.tan(n), 2), l = e * this.a / h, _ = l * l;
		i = n - h * Math.tan(n) / c * l * l * (.5 - (1 + 3 * v) * l * l / 24), s = l * (1 - _ * (v / 3 + (1 + 3 * v) * v * _ / 15)) / Math.cos(n);
	}
	return t.x = U(s + this.long0), t.y = Dt(i), t;
}
var sh = {
	init: th,
	forward: eh,
	inverse: ah,
	names: [
		"Cassini",
		"Cassini_Soldner",
		"cass"
	]
};
function Ot(t, e) {
	var a;
	return t > 1e-7 ? (a = t * e, (1 - t * t) * (e / (1 - a * a) - .5 / t * Math.log((1 - a) / (1 + a)))) : 2 * e;
}
function rh() {
	var t = Math.abs(this.lat0);
	if (Math.abs(t - G) < 1e-10 ? this.mode = this.lat0 < 0 ? 1 : 2 : Math.abs(t) < 1e-10 ? this.mode = 3 : this.mode = 4, this.es > 0) {
		var e;
		switch (this.qp = Ot(this.e, 1), this.mmf = .5 / (1 - this.es), this.apa = _h(this.es), this.mode) {
			case 2:
				this.dd = 1;
				break;
			case 1:
				this.dd = 1;
				break;
			case 3:
				this.rq = Math.sqrt(.5 * this.qp), this.dd = 1 / this.rq, this.xmf = 1, this.ymf = .5 * this.qp;
				break;
			case 4: this.rq = Math.sqrt(.5 * this.qp), e = Math.sin(this.lat0), this.sinb1 = Ot(this.e, e) / this.qp, this.cosb1 = Math.sqrt(1 - this.sinb1 * this.sinb1), this.dd = Math.cos(this.lat0) / (Math.sqrt(1 - this.es * e * e) * this.rq * this.cosb1), this.ymf = (this.xmf = this.rq) / this.dd, this.xmf *= this.dd;
		}
	} else this.mode === 4 && (this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0));
}
function nh(t) {
	var e, a, i, s, r, o, n, h, c, v, l = t.x, _ = t.y;
	if (l = U(l - this.long0), this.sphere) {
		if (r = Math.sin(_), v = Math.cos(_), i = Math.cos(l), this.mode === this.OBLIQ || this.mode === this.EQUIT) {
			if (a = this.mode === this.EQUIT ? 1 + v * i : 1 + this.sinph0 * r + this.cosph0 * v * i, a <= 1e-10) return null;
			a = Math.sqrt(2 / a), e = a * v * Math.sin(l), a *= this.mode === this.EQUIT ? r : this.cosph0 * r - this.sinph0 * v * i;
		} else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
			if (this.mode === this.N_POLE && (i = -i), Math.abs(_ + this.lat0) < 1e-10) return null;
			a = tt - _ * .5, a = 2 * (this.mode === this.S_POLE ? Math.cos(a) : Math.sin(a)), e = a * Math.sin(l), a *= i;
		}
	} else {
		switch (n = 0, h = 0, c = 0, i = Math.cos(l), s = Math.sin(l), r = Math.sin(_), o = Ot(this.e, r), (this.mode === this.OBLIQ || this.mode === this.EQUIT) && (n = o / this.qp, h = Math.sqrt(1 - n * n)), this.mode) {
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
				c = Math.sqrt(2 / c), this.mode === this.OBLIQ ? a = this.ymf * c * (this.cosb1 * n - this.sinb1 * h * i) : a = (c = Math.sqrt(2 / (1 + h * i))) * n * this.ymf, e = this.xmf * c * h * s;
				break;
			case this.N_POLE:
			case this.S_POLE: o >= 0 ? (e = (c = Math.sqrt(o)) * s, a = i * (this.mode === this.S_POLE ? c : -c)) : e = a = 0;
		}
	}
	return t.x = this.a * e + this.x0, t.y = this.a * a + this.y0, t;
}
function oh(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e = t.x / this.a, a = t.y / this.a, i, s, r, o, n, h, c;
	if (this.sphere) {
		var v = 0, l, _ = 0;
		if (l = Math.sqrt(e * e + a * a), s = l * .5, s > 1) return null;
		switch (s = 2 * Math.asin(s), (this.mode === this.OBLIQ || this.mode === this.EQUIT) && (_ = Math.sin(s), v = Math.cos(s)), this.mode) {
			case this.EQUIT:
				s = Math.abs(l) <= 1e-10 ? 0 : Math.asin(a * _ / l), e *= _, a = v * l;
				break;
			case this.OBLIQ:
				s = Math.abs(l) <= 1e-10 ? this.lat0 : Math.asin(v * this.sinph0 + a * _ * this.cosph0 / l), e *= _ * this.cosph0, a = (v - Math.sin(s) * this.sinph0) * l;
				break;
			case this.N_POLE:
				a = -a, s = G - s;
				break;
			case this.S_POLE: s -= G;
		}
		i = a === 0 && (this.mode === this.EQUIT || this.mode === this.OBLIQ) ? 0 : Math.atan2(e, a);
	} else {
		if (c = 0, this.mode === this.OBLIQ || this.mode === this.EQUIT) {
			if (e /= this.dd, a *= this.dd, h = Math.sqrt(e * e + a * a), h < 1e-10) return t.x = this.long0, t.y = this.lat0, t;
			o = 2 * Math.asin(.5 * h / this.rq), r = Math.cos(o), e *= o = Math.sin(o), this.mode === this.OBLIQ ? (c = r * this.sinb1 + a * o * this.cosb1 / h, n = this.qp * c, a = h * this.cosb1 * r - a * this.sinb1 * o) : (c = a * o / h, n = this.qp * c, a = h * r);
		} else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
			if (this.mode === this.N_POLE && (a = -a), n = e * e + a * a, !n) return t.x = this.long0, t.y = this.lat0, t;
			c = 1 - n / this.qp, this.mode === this.S_POLE && (c = -c);
		}
		i = Math.atan2(e, a), s = dh(Math.asin(c), this.apa);
	}
	return t.x = U(this.long0 + i), t.y = s, t;
}
var hh = .3333333333333333, lh = .17222222222222222, fh = .10257936507936508, ch = .06388888888888888, uh = .0664021164021164, vh = .016415012942191543;
function _h(t) {
	var e, a = [];
	return a[0] = t * hh, e = t * t, a[0] += e * lh, a[1] = e * ch, e *= t, a[0] += e * fh, a[1] += e * uh, a[2] = e * vh, a;
}
function dh(t, e) {
	var a = t + t;
	return t + e[0] * Math.sin(a) + e[1] * Math.sin(a + a) + e[2] * Math.sin(a + a + a);
}
var mh = {
	init: rh,
	forward: nh,
	inverse: oh,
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
function Ut(t) {
	return Math.abs(t) > 1 && (t = t > 1 ? 1 : -1), Math.asin(t);
}
function yh() {
	Math.abs(this.lat1 + this.lat2) < 1e-10 || (this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e3 = Math.sqrt(this.es), this.sin_po = Math.sin(this.lat1), this.cos_po = Math.cos(this.lat1), this.t1 = this.sin_po, this.con = this.sin_po, this.ms1 = At(this.e3, this.sin_po, this.cos_po), this.qs1 = Ot(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat2), this.cos_po = Math.cos(this.lat2), this.t2 = this.sin_po, this.ms2 = At(this.e3, this.sin_po, this.cos_po), this.qs2 = Ot(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat0), this.cos_po = Math.cos(this.lat0), this.t3 = this.sin_po, this.qs0 = Ot(this.e3, this.sin_po), Math.abs(this.lat1 - this.lat2) > 1e-10 ? this.ns0 = (this.ms1 * this.ms1 - this.ms2 * this.ms2) / (this.qs2 - this.qs1) : this.ns0 = this.con, this.c = this.ms1 * this.ms1 + this.ns0 * this.qs1, this.rh = this.a * Math.sqrt(this.c - this.ns0 * this.qs0) / this.ns0);
}
function Mh(t) {
	var e = t.x, a = t.y;
	this.sin_phi = Math.sin(a), this.cos_phi = Math.cos(a);
	var i = Ot(this.e3, this.sin_phi), s = this.a * Math.sqrt(this.c - this.ns0 * i) / this.ns0, r = this.ns0 * U(e - this.long0), o = s * Math.sin(r) + this.x0, n = this.rh - s * Math.cos(r) + this.y0;
	return t.x = o, t.y = n, t;
}
function Eh(t) {
	var e, a, i, s, r, o;
	return t.x -= this.x0, t.y = this.rh - t.y + this.y0, this.ns0 >= 0 ? (e = Math.sqrt(t.x * t.x + t.y * t.y), i = 1) : (e = -Math.sqrt(t.x * t.x + t.y * t.y), i = -1), s = 0, e !== 0 && (s = Math.atan2(i * t.x, i * t.y)), i = e * this.ns0 / this.a, this.sphere ? o = Math.asin((this.c - i * i) / (2 * this.ns0)) : (a = (this.c - i * i) / this.ns0, o = this.phi1z(this.e3, a)), r = U(s / this.ns0 + this.long0), t.x = r, t.y = o, t;
}
function Sh(t, e) {
	var a, i, s, r, o, n = Ut(.5 * e);
	if (t < 1e-10) return n;
	for (var h = t * t, c = 1; c <= 25; c++) if (a = Math.sin(n), i = Math.cos(n), s = t * a, r = 1 - s * s, o = .5 * r * r / i * (e / (1 - h) - a / r + .5 / t * Math.log((1 - s) / (1 + s))), n = n + o, Math.abs(o) <= 1e-7) return n;
	return null;
}
var bh = {
	init: yh,
	forward: Mh,
	inverse: Eh,
	names: [
		"Albers_Conic_Equal_Area",
		"Albers_Equal_Area",
		"Albers",
		"aea"
	],
	phi1z: Sh
};
function Ph() {
	this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0), this.infinity_dist = 1e3 * this.a, this.rc = 1;
}
function Ah(t) {
	var e, a, i, s, r, o, n, h, c = t.x, v = t.y;
	return i = U(c - this.long0), e = Math.sin(v), a = Math.cos(v), s = Math.cos(i), o = this.sin_p14 * e + this.cos_p14 * a * s, r = 1, o > 0 || Math.abs(o) <= 1e-10 ? (n = this.x0 + this.a * r * a * Math.sin(i) / o, h = this.y0 + this.a * r * (this.cos_p14 * e - this.sin_p14 * a * s) / o) : (n = this.x0 + this.infinity_dist * a * Math.sin(i), h = this.y0 + this.infinity_dist * (this.cos_p14 * e - this.sin_p14 * a * s)), t.x = n, t.y = h, t;
}
function ph(t) {
	var e, a, i, s, r, o;
	return t.x = (t.x - this.x0) / this.a, t.y = (t.y - this.y0) / this.a, t.x /= this.k0, t.y /= this.k0, (e = Math.sqrt(t.x * t.x + t.y * t.y)) ? (s = Math.atan2(e, this.rc), a = Math.sin(s), i = Math.cos(s), o = Ut(i * this.sin_p14 + t.y * a * this.cos_p14 / e), r = Math.atan2(t.x * a, e * this.cos_p14 * i - t.y * this.sin_p14 * a), r = U(this.long0 + r)) : (o = this.phic0, r = 0), t.x = r, t.y = o, t;
}
var Gh = {
	init: Ph,
	forward: Ah,
	inverse: ph,
	names: ["gnom"]
};
function Nh(t, e) {
	var a = 1 - (1 - t * t) / (2 * t) * Math.log((1 - t) / (1 + t));
	if (Math.abs(Math.abs(e) - a) < 1e-6) return e < 0 ? -1 * G : G;
	for (var i = Math.asin(.5 * e), s, r, o, n, h = 0; h < 30; h++) if (r = Math.sin(i), o = Math.cos(i), n = t * r, s = Math.pow(1 - n * n, 2) / (2 * o) * (e / (1 - t * t) - r / (1 - n * n) + .5 / t * Math.log((1 - n) / (1 + n))), i += s, Math.abs(s) <= 1e-10) return i;
	return NaN;
}
function Ih() {
	this.sphere || (this.k0 = At(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)));
}
function Rh(t) {
	var e = t.x, a = t.y, i, s, r = U(e - this.long0);
	if (this.sphere) i = this.x0 + this.a * r * Math.cos(this.lat_ts), s = this.y0 + this.a * Math.sin(a) / Math.cos(this.lat_ts);
	else {
		var o = Ot(this.e, Math.sin(a));
		i = this.x0 + this.a * this.k0 * r, s = this.y0 + this.a * o * .5 / this.k0;
	}
	return t.x = i, t.y = s, t;
}
function Th(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e, a;
	return this.sphere ? (e = U(this.long0 + t.x / this.a / Math.cos(this.lat_ts)), a = Math.asin(t.y / this.a * Math.cos(this.lat_ts))) : (a = Nh(this.e, 2 * t.y * this.k0 / this.a), e = U(this.long0 + t.x / (this.a * this.k0))), t.x = e, t.y = a, t;
}
var Oh = {
	init: Ih,
	forward: Rh,
	inverse: Th,
	names: ["cea"]
};
function Lh() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Equidistant Cylindrical (Plate Carre)", this.rc = Math.cos(this.lat_ts);
}
function Uh(t) {
	var e = t.x, a = t.y, i = U(e - this.long0), s = Dt(a - this.lat0);
	return t.x = this.x0 + this.a * i * this.rc, t.y = this.y0 + this.a * s, t;
}
function Dh(t) {
	var e = t.x, a = t.y;
	return t.x = U(this.long0 + (e - this.x0) / (this.a * this.rc)), t.y = Dt(this.lat0 + (a - this.y0) / this.a), t;
}
var Fh = {
	init: Lh,
	forward: Uh,
	inverse: Dh,
	names: [
		"Equirectangular",
		"Equidistant_Cylindrical",
		"Equidistant_Cylindrical_Spherical",
		"eqc"
	]
}, xi = 20;
function qh() {
	this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = Me(this.es), this.e1 = Ee(this.es), this.e2 = Se(this.es), this.e3 = we(this.es), this.ml0 = this.a * ut(this.e0, this.e1, this.e2, this.e3, this.lat0);
}
function kh(t) {
	var e = t.x, a = t.y, i, s, r, o = U(e - this.long0);
	if (r = o * Math.sin(a), this.sphere) Math.abs(a) <= 1e-10 ? (i = this.a * o, s = -1 * this.a * this.lat0) : (i = this.a * Math.sin(r) / Math.tan(a), s = this.a * (Dt(a - this.lat0) + (1 - Math.cos(r)) / Math.tan(a)));
	else if (Math.abs(a) <= 1e-10) i = this.a * o, s = -1 * this.ml0;
	else {
		var n = Da(this.a, this.e, Math.sin(a)) / Math.tan(a);
		i = n * Math.sin(r), s = this.a * ut(this.e0, this.e1, this.e2, this.e3, a) - this.ml0 + n * (1 - Math.cos(r));
	}
	return t.x = i + this.x0, t.y = s + this.y0, t;
}
function $h(t) {
	var e, a, i = t.x - this.x0, s = t.y - this.y0, r, o, n, h, c;
	if (this.sphere) if (Math.abs(s + this.a * this.lat0) <= 1e-10) e = U(i / this.a + this.long0), a = 0;
	else {
		o = this.lat0 + s / this.a, n = i * i / this.a / this.a + o * o, h = o;
		var v;
		for (r = xi; r; --r) if (v = Math.tan(h), c = -1 * (o * (h * v + 1) - h - .5 * (h * h + n) * v) / ((h - o) / v - 1), h += c, Math.abs(c) <= 1e-10) {
			a = h;
			break;
		}
		e = U(this.long0 + Math.asin(i * Math.tan(h) / this.a) / Math.sin(a));
	}
	else if (Math.abs(s + this.ml0) <= 1e-10) a = 0, e = U(this.long0 + i / this.a);
	else {
		o = (this.ml0 + s) / this.a, n = i * i / this.a / this.a + o * o, h = o;
		var l, _, m, g, S;
		for (r = xi; r; --r) if (S = this.e * Math.sin(h), l = Math.sqrt(1 - S * S) * Math.tan(h), _ = this.a * ut(this.e0, this.e1, this.e2, this.e3, h), m = this.e0 - 2 * this.e1 * Math.cos(2 * h) + 4 * this.e2 * Math.cos(4 * h) - 6 * this.e3 * Math.cos(6 * h), g = _ / this.a, c = (o * (l * g + 1) - g - .5 * l * (g * g + n)) / (this.es * Math.sin(2 * h) * (g * g + n - 2 * o * g) / (4 * l) + (o - g) * (l * m - 2 / Math.sin(2 * h)) - m), h -= c, Math.abs(c) <= 1e-10) {
			a = h;
			break;
		}
		l = Math.sqrt(1 - this.es * Math.pow(Math.sin(a), 2)) * Math.tan(a), e = U(this.long0 + Math.asin(i * l / this.a) / Math.sin(a));
	}
	return t.x = e, t.y = a, t;
}
var zh = {
	init: qh,
	forward: kh,
	inverse: $h,
	names: [
		"Polyconic",
		"American_Polyconic",
		"poly"
	]
};
function Wh() {
	this.A = [], this.A[1] = .6399175073, this.A[2] = -.1358797613, this.A[3] = .063294409, this.A[4] = -.02526853, this.A[5] = .0117879, this.A[6] = -.0055161, this.A[7] = .0026906, this.A[8] = -.001333, this.A[9] = 67e-5, this.A[10] = -34e-5, this.B_re = [], this.B_im = [], this.B_re[1] = .7557853228, this.B_im[1] = 0, this.B_re[2] = .249204646, this.B_im[2] = .003371507, this.B_re[3] = -.001541739, this.B_im[3] = .04105856, this.B_re[4] = -.10162907, this.B_im[4] = .01727609, this.B_re[5] = -.26623489, this.B_im[5] = -.36249218, this.B_re[6] = -.6870983, this.B_im[6] = -1.1651967, this.C_re = [], this.C_im = [], this.C_re[1] = 1.3231270439, this.C_im[1] = 0, this.C_re[2] = -.577245789, this.C_im[2] = -.007809598, this.C_re[3] = .508307513, this.C_im[3] = -.112208952, this.C_re[4] = -.15094762, this.C_im[4] = .18200602, this.C_re[5] = 1.01418179, this.C_im[5] = 1.64497696, this.C_re[6] = 1.9660549, this.C_im[6] = 2.5127645, this.D = [], this.D[1] = 1.5627014243, this.D[2] = .5185406398, this.D[3] = -.03333098, this.D[4] = -.1052906, this.D[5] = -.0368594, this.D[6] = .007317, this.D[7] = .0122, this.D[8] = .00394, this.D[9] = -.0013;
}
function Hh(t) {
	var e, a = t.x, i = t.y - this.lat0, s = a - this.long0, r = i / he * 1e-5, o = s, n = 1, h = 0;
	for (e = 1; e <= 10; e++) n = n * r, h = h + this.A[e] * n;
	var c = h, v = o, l = 1, _ = 0, m, g, S = 0, b = 0;
	for (e = 1; e <= 6; e++) m = l * c - _ * v, g = _ * c + l * v, l = m, _ = g, S = S + this.B_re[e] * l - this.B_im[e] * _, b = b + this.B_im[e] * l + this.B_re[e] * _;
	return t.x = b * this.a + this.x0, t.y = S * this.a + this.y0, t;
}
function Vh(t) {
	var e, a = t.x, i = t.y, s = a - this.x0, r = (i - this.y0) / this.a, o = s / this.a, n = 1, h = 0, c, v, l = 0, _ = 0;
	for (e = 1; e <= 6; e++) c = n * r - h * o, v = h * r + n * o, n = c, h = v, l = l + this.C_re[e] * n - this.C_im[e] * h, _ = _ + this.C_im[e] * n + this.C_re[e] * h;
	for (var m = 0; m < this.iterations; m++) {
		var g = l, S = _, b, N, x = r, B = o;
		for (e = 2; e <= 6; e++) b = g * l - S * _, N = S * l + g * _, g = b, S = N, x = x + (e - 1) * (this.B_re[e] * g - this.B_im[e] * S), B = B + (e - 1) * (this.B_im[e] * g + this.B_re[e] * S);
		g = 1, S = 0;
		var V = this.B_re[1], H = this.B_im[1];
		for (e = 2; e <= 6; e++) b = g * l - S * _, N = S * l + g * _, g = b, S = N, V = V + e * (this.B_re[e] * g - this.B_im[e] * S), H = H + e * (this.B_im[e] * g + this.B_re[e] * S);
		var A = V * V + H * H;
		l = (x * V + B * H) / A, _ = (B * V - x * H) / A;
	}
	var q = l, $ = _, j = 1, p = 0;
	for (e = 1; e <= 9; e++) j = j * q, p = p + this.D[e] * j;
	var R = this.lat0 + p * he * 1e5;
	return t.x = this.long0 + $, t.y = R, t;
}
var Xh = {
	init: Wh,
	forward: Hh,
	inverse: Vh,
	names: ["New_Zealand_Map_Grid", "nzmg"]
};
function Qh() {}
function Yh(t) {
	var e = t.x, a = t.y, i = U(e - this.long0), s = this.x0 + this.a * i, r = this.y0 + this.a * Math.log(Math.tan(Math.PI / 4 + a / 2.5)) * 1.25;
	return t.x = s, t.y = r, t;
}
function Jh(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e = U(this.long0 + t.x / this.a), a = 2.5 * (Math.atan(Math.exp(.8 * t.y / this.a)) - Math.PI / 4);
	return t.x = e, t.y = a, t;
}
var t0 = {
	init: Qh,
	forward: Yh,
	inverse: Jh,
	names: ["Miller_Cylindrical", "mill"]
}, e0 = 20;
function a0() {
	this.sphere ? (this.n = 1, this.m = 0, this.es = 0, this.C_y = Math.sqrt((this.m + 1) / this.n), this.C_x = this.C_y / (this.m + 1)) : this.en = Ra(this.es);
}
function i0(t) {
	var e, a, i = t.x, s = t.y;
	if (i = U(i - this.long0), this.sphere) {
		if (!this.m) s = this.n !== 1 ? Math.asin(this.n * Math.sin(s)) : s;
		else for (var r = this.n * Math.sin(s), o = e0; o; --o) {
			var n = (this.m * s + Math.sin(s) - r) / (this.m + Math.cos(s));
			if (s -= n, Math.abs(n) < 1e-10) break;
		}
		e = this.a * this.C_x * i * (this.m + Math.cos(s)), a = this.a * this.C_y * s;
	} else {
		var h = Math.sin(s), c = Math.cos(s);
		a = this.a * Jt(s, h, c, this.en), e = this.a * i * c / Math.sqrt(1 - this.es * h * h);
	}
	return t.x = e, t.y = a, t;
}
function s0(t) {
	var e, a, i, s;
	return t.x -= this.x0, i = t.x / this.a, t.y -= this.y0, e = t.y / this.a, this.sphere ? (e /= this.C_y, i = i / (this.C_x * (this.m + Math.cos(e))), this.m ? e = Ut((this.m * e + Math.sin(e)) / this.n) : this.n !== 1 && (e = Ut(Math.sin(e) / this.n)), i = U(i + this.long0), e = Dt(e)) : (e = Ta(t.y / this.a, this.es, this.en), s = Math.abs(e), s < G ? (s = Math.sin(e), a = this.long0 + t.x * Math.sqrt(1 - this.es * s * s) / (this.a * Math.cos(e)), i = U(a)) : s - 1e-10 < G && (i = this.long0)), t.x = i, t.y = e, t;
}
var n0 = {
	init: a0,
	forward: i0,
	inverse: s0,
	names: ["Sinusoidal", "sinu"]
};
function o0() {}
function h0(t) {
	for (var e = t.x, a = t.y, i = U(e - this.long0), s = a, r = Math.PI * Math.sin(a);;) {
		var o = -(s + Math.sin(s) - r) / (1 + Math.cos(s));
		if (s += o, Math.abs(o) < 1e-10) break;
	}
	s /= 2, Math.PI / 2 - Math.abs(a) < 1e-10 && (i = 0);
	var n = .900316316158 * this.a * i * Math.cos(s) + this.x0, h = 1.4142135623731 * this.a * Math.sin(s) + this.y0;
	return t.x = n, t.y = h, t;
}
function l0(t) {
	var e, a;
	t.x -= this.x0, t.y -= this.y0, a = t.y / (1.4142135623731 * this.a), Math.abs(a) > .999999999999 && (a = .999999999999), e = Math.asin(a);
	var i = U(this.long0 + t.x / (.900316316158 * this.a * Math.cos(e)));
	i < -Math.PI && (i = -Math.PI), i > Math.PI && (i = Math.PI), a = (2 * e + Math.sin(2 * e)) / Math.PI, Math.abs(a) > 1 && (a = 1);
	var s = Math.asin(a);
	return t.x = i, t.y = s, t;
}
var c0 = {
	init: o0,
	forward: h0,
	inverse: l0,
	names: ["Mollweide", "moll"]
};
function u0() {
	Math.abs(this.lat1 + this.lat2) < 1e-10 || (this.lat2 = this.lat2 || this.lat1, this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = Me(this.es), this.e1 = Ee(this.es), this.e2 = Se(this.es), this.e3 = we(this.es), this.sin_phi = Math.sin(this.lat1), this.cos_phi = Math.cos(this.lat1), this.ms1 = At(this.e, this.sin_phi, this.cos_phi), this.ml1 = ut(this.e0, this.e1, this.e2, this.e3, this.lat1), Math.abs(this.lat1 - this.lat2) < 1e-10 ? this.ns = this.sin_phi : (this.sin_phi = Math.sin(this.lat2), this.cos_phi = Math.cos(this.lat2), this.ms2 = At(this.e, this.sin_phi, this.cos_phi), this.ml2 = ut(this.e0, this.e1, this.e2, this.e3, this.lat2), this.ns = (this.ms1 - this.ms2) / (this.ml2 - this.ml1)), this.g = this.ml1 + this.ms1 / this.ns, this.ml0 = ut(this.e0, this.e1, this.e2, this.e3, this.lat0), this.rh = this.a * (this.g - this.ml0));
}
function v0(t) {
	var e = t.x, a = t.y, i;
	if (this.sphere) i = this.a * (this.g - a);
	else {
		var s = ut(this.e0, this.e1, this.e2, this.e3, a);
		i = this.a * (this.g - s);
	}
	var r = this.ns * U(e - this.long0), o = this.x0 + i * Math.sin(r), n = this.y0 + this.rh - i * Math.cos(r);
	return t.x = o, t.y = n, t;
}
function _0(t) {
	t.x -= this.x0, t.y = this.rh - t.y + this.y0;
	var e, a, i, s;
	this.ns >= 0 ? (a = Math.sqrt(t.x * t.x + t.y * t.y), e = 1) : (a = -Math.sqrt(t.x * t.x + t.y * t.y), e = -1);
	var r = 0;
	if (a !== 0 && (r = Math.atan2(e * t.x, e * t.y)), this.sphere) return s = U(this.long0 + r / this.ns), i = Dt(this.g - a / this.a), t.x = s, t.y = i, t;
	return i = ze(this.g - a / this.a, this.e0, this.e1, this.e2, this.e3), s = U(this.long0 + r / this.ns), t.x = s, t.y = i, t;
}
var g0 = {
	init: u0,
	forward: v0,
	inverse: _0,
	names: ["Equidistant_Conic", "eqdc"]
};
function m0() {
	this.R = this.a;
}
function y0(t) {
	var e = t.x, a = t.y, i = U(e - this.long0), s, r;
	Math.abs(a) <= 1e-10 && (s = this.x0 + this.R * i, r = this.y0);
	var o = Ut(2 * Math.abs(a / Math.PI));
	(Math.abs(i) <= 1e-10 || Math.abs(Math.abs(a) - G) <= 1e-10) && (s = this.x0, a >= 0 ? r = this.y0 + Math.PI * this.R * Math.tan(.5 * o) : r = this.y0 + Math.PI * this.R * -Math.tan(.5 * o));
	var n = .5 * Math.abs(Math.PI / i - i / Math.PI), h = n * n, c = Math.sin(o), v = Math.cos(o), l = v / (c + v - 1), _ = l * l, m = l * (2 / c - 1), g = m * m, S = Math.PI * this.R * (n * (l - g) + Math.sqrt(h * (l - g) * (l - g) - (g + h) * (_ - g))) / (g + h);
	i < 0 && (S = -S), s = this.x0 + S;
	var b = h + l;
	return S = Math.PI * this.R * (m * b - n * Math.sqrt((g + h) * (h + 1) - b * b)) / (g + h), a >= 0 ? r = this.y0 + S : r = this.y0 - S, t.x = s, t.y = r, t;
}
function M0(t) {
	var e, a, i, s, r, o, n, h, c, v, l, _, m;
	return t.x -= this.x0, t.y -= this.y0, l = Math.PI * this.R, i = t.x / l, s = t.y / l, r = i * i + s * s, o = -Math.abs(s) * (1 + r), n = o - 2 * s * s + i * i, h = -2 * o + 1 + 2 * s * s + r * r, m = s * s / h + (2 * n * n * n / h / h / h - 9 * o * n / h / h) / 27, c = (o - n * n / 3 / h) / h, v = 2 * Math.sqrt(-c / 3), l = 3 * m / c / v, Math.abs(l) > 1 && (l >= 0 ? l = 1 : l = -1), _ = Math.acos(l) / 3, t.y >= 0 ? a = (-v * Math.cos(_ + Math.PI / 3) - n / 3 / h) * Math.PI : a = -(-v * Math.cos(_ + Math.PI / 3) - n / 3 / h) * Math.PI, Math.abs(i) < 1e-10 ? e = this.long0 : e = U(this.long0 + Math.PI * (r - 1 + Math.sqrt(1 + 2 * (i * i - s * s) + r * r)) / 2 / i), t.x = e, t.y = a, t;
}
var S0 = {
	init: m0,
	forward: y0,
	inverse: M0,
	names: [
		"Van_der_Grinten_I",
		"VanDerGrinten",
		"Van_der_Grinten",
		"vandg"
	]
};
function w0(t, e, a, i, s, r) {
	const o = i - e, n = Math.atan((1 - r) * Math.tan(t)), h = Math.atan((1 - r) * Math.tan(a)), c = Math.sin(n), v = Math.cos(n), l = Math.sin(h), _ = Math.cos(h);
	let m = o, g, S = 100, b, N, x, B, V, H, A, q, $, j, p, R, L, C;
	do {
		if (b = Math.sin(m), N = Math.cos(m), x = Math.sqrt(_ * b * (_ * b) + (v * l - c * _ * N) * (v * l - c * _ * N)), x === 0) return {
			azi1: 0,
			s12: 0
		};
		B = c * l + v * _ * N, V = Math.atan2(x, B), H = v * _ * b / x, A = 1 - H * H, q = A !== 0 ? B - 2 * c * l / A : 0, $ = r / 16 * A * (4 + r * (4 - 3 * A)), g = m, m = o + (1 - $) * r * H * (V + $ * x * (q + $ * B * (-1 + 2 * q * q)));
	} while (Math.abs(m - g) > 1e-12 && --S > 0);
	return S === 0 ? {
		azi1: NaN,
		s12: NaN
	} : (j = A * (s * s - s * (1 - r) * (s * (1 - r))) / (s * (1 - r) * (s * (1 - r))), p = 1 + j / 16384 * (4096 + j * (-768 + j * (320 - 175 * j))), R = j / 1024 * (256 + j * (-128 + j * (74 - 47 * j))), L = R * x * (q + R / 4 * (B * (-1 + 2 * q * q) - R / 6 * q * (-3 + 4 * x * x) * (-3 + 4 * q * q))), C = s * (1 - r) * p * (V - L), {
		azi1: Math.atan2(_ * b, v * l - c * _ * N),
		s12: C
	});
}
function b0(t, e, a, i, s, r) {
	const o = Math.atan((1 - r) * Math.tan(t)), n = Math.sin(o), h = Math.cos(o), c = Math.sin(a), v = Math.cos(a), l = Math.atan2(n, h * v), _ = h * c, m = 1 - _ * _, g = m * (s * s - s * (1 - r) * (s * (1 - r))) / (s * (1 - r) * (s * (1 - r))), S = 1 + g / 16384 * (4096 + g * (-768 + g * (320 - 175 * g))), b = g / 1024 * (256 + g * (-128 + g * (74 - 47 * g)));
	let N = i / (s * (1 - r) * S), x, B = 100, V, H, A, q;
	do
		V = Math.cos(2 * l + N), H = Math.sin(N), A = Math.cos(N), q = b * H * (V + b / 4 * (A * (-1 + 2 * V * V) - b / 6 * V * (-3 + 4 * H * H) * (-3 + 4 * V * V))), x = N, N = i / (s * (1 - r) * S) + q;
	while (Math.abs(N - x) > 1e-12 && --B > 0);
	if (B === 0) return {
		lat2: NaN,
		lon2: NaN
	};
	const $ = n * H - h * A * v, j = Math.atan2(n * A + h * H * v, (1 - r) * Math.sqrt(_ * _ + $ * $)), p = Math.atan2(H * c, h * A - n * H * v), R = r / 16 * m * (4 + r * (4 - 3 * m));
	return {
		lat2: j,
		lon2: e + (p - (1 - R) * r * _ * (N + R * H * (V + R * A * (-1 + 2 * V * V))))
	};
}
function P0() {
	this.sin_p12 = Math.sin(this.lat0), this.cos_p12 = Math.cos(this.lat0), this.f = this.es / (1 + Math.sqrt(1 - this.es));
}
function A0(t) {
	var e = t.x, a = t.y, i = Math.sin(t.y), s = Math.cos(t.y), r = U(e - this.long0), o, n, h, c, v, l, _, m, g, S, b;
	return this.sphere ? Math.abs(this.sin_p12 - 1) <= 1e-10 ? (t.x = this.x0 + this.a * (G - a) * Math.sin(r), t.y = this.y0 - this.a * (G - a) * Math.cos(r), t) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (t.x = this.x0 + this.a * (G + a) * Math.sin(r), t.y = this.y0 + this.a * (G + a) * Math.cos(r), t) : (g = this.sin_p12 * i + this.cos_p12 * s * Math.cos(r), _ = Math.acos(g), m = _ ? _ / Math.sin(_) : 1, t.x = this.x0 + this.a * m * s * Math.sin(r), t.y = this.y0 + this.a * m * (this.cos_p12 * i - this.sin_p12 * s * Math.cos(r)), t) : (o = Me(this.es), n = Ee(this.es), h = Se(this.es), c = we(this.es), Math.abs(this.sin_p12 - 1) <= 1e-10 ? (v = this.a * ut(o, n, h, c, G), l = this.a * ut(o, n, h, c, a), t.x = this.x0 + (v - l) * Math.sin(r), t.y = this.y0 - (v - l) * Math.cos(r), t) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (v = this.a * ut(o, n, h, c, G), l = this.a * ut(o, n, h, c, a), t.x = this.x0 + (v + l) * Math.sin(r), t.y = this.y0 + (v + l) * Math.cos(r), t) : Math.abs(e) < 1e-10 && Math.abs(a - this.lat0) < 1e-10 ? (t.x = t.y = 0, t) : (S = w0(this.lat0, this.long0, a, e, this.a, this.f), b = S.azi1, t.x = S.s12 * Math.sin(b), t.y = S.s12 * Math.cos(b), t));
}
function p0(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e, a, i, s, r, o, n, h, c, v, l, _, m, g, S, b;
	return this.sphere ? (e = Math.sqrt(t.x * t.x + t.y * t.y), e > 2 * G * this.a ? void 0 : (a = e / this.a, i = Math.sin(a), s = Math.cos(a), r = this.long0, Math.abs(e) <= 1e-10 ? o = this.lat0 : (o = Ut(s * this.sin_p12 + t.y * i * this.cos_p12 / e), n = Math.abs(this.lat0) - G, Math.abs(n) <= 1e-10 ? this.lat0 >= 0 ? r = U(this.long0 + Math.atan2(t.x, -t.y)) : r = U(this.long0 - Math.atan2(-t.x, t.y)) : r = U(this.long0 + Math.atan2(t.x * i, e * this.cos_p12 * s - t.y * this.sin_p12 * i))), t.x = r, t.y = o, t)) : (h = Me(this.es), c = Ee(this.es), v = Se(this.es), l = we(this.es), Math.abs(this.sin_p12 - 1) <= 1e-10 ? (_ = this.a * ut(h, c, v, l, G), e = Math.sqrt(t.x * t.x + t.y * t.y), m = _ - e, o = ze(m / this.a, h, c, v, l), r = U(this.long0 + Math.atan2(t.x, -1 * t.y)), t.x = r, t.y = o, t) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (_ = this.a * ut(h, c, v, l, G), e = Math.sqrt(t.x * t.x + t.y * t.y), m = e - _, o = ze(m / this.a, h, c, v, l), r = U(this.long0 + Math.atan2(t.x, t.y)), t.x = r, t.y = o, t) : (g = Math.atan2(t.x, t.y), S = Math.sqrt(t.x * t.x + t.y * t.y), b = b0(this.lat0, this.long0, g, S, this.a, this.f), t.x = b.lon2, t.y = b.lat2, t));
}
var G0 = {
	init: P0,
	forward: A0,
	inverse: p0,
	names: ["Azimuthal_Equidistant", "aeqd"]
};
function N0() {
	this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0);
}
function I0(t) {
	var e, a, i, s, r, o, n, h, c = t.x, v = t.y;
	return i = U(c - this.long0), e = Math.sin(v), a = Math.cos(v), s = Math.cos(i), o = this.sin_p14 * e + this.cos_p14 * a * s, r = 1, (o > 0 || Math.abs(o) <= 1e-10) && (n = this.a * r * a * Math.sin(i), h = this.y0 + this.a * r * (this.cos_p14 * e - this.sin_p14 * a * s)), t.x = n, t.y = h, t;
}
function R0(t) {
	var e, a, i, s, r, o, n;
	return t.x -= this.x0, t.y -= this.y0, e = Math.sqrt(t.x * t.x + t.y * t.y), a = Ut(e / this.a), i = Math.sin(a), s = Math.cos(a), o = this.long0, Math.abs(e) <= 1e-10 ? (n = this.lat0, t.x = o, t.y = n, t) : (n = Ut(s * this.sin_p14 + t.y * i * this.cos_p14 / e), r = Math.abs(this.lat0) - G, Math.abs(r) <= 1e-10 ? (this.lat0 >= 0 ? o = U(this.long0 + Math.atan2(t.x, -t.y)) : o = U(this.long0 - Math.atan2(-t.x, t.y)), t.x = o, t.y = n, t) : (o = U(this.long0 + Math.atan2(t.x * i, e * this.cos_p14 * s - t.y * this.sin_p14 * i)), t.x = o, t.y = n, t));
}
var C0 = {
	init: N0,
	forward: I0,
	inverse: R0,
	names: ["ortho"]
}, nt = {
	FRONT: 1,
	RIGHT: 2,
	BACK: 3,
	LEFT: 4,
	TOP: 5,
	BOTTOM: 6
}, et = {
	AREA_0: 1,
	AREA_1: 2,
	AREA_2: 3,
	AREA_3: 4
};
function O0() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Quadrilateralized Spherical Cube", this.lat0 >= G - tt / 2 ? this.face = nt.TOP : this.lat0 <= -(G - tt / 2) ? this.face = nt.BOTTOM : Math.abs(this.long0) <= tt ? this.face = nt.FRONT : Math.abs(this.long0) <= G + tt ? this.face = this.long0 > 0 ? nt.RIGHT : nt.LEFT : this.face = nt.BACK, this.es !== 0 && (this.one_minus_f = 1 - (this.a - this.b) / this.a, this.one_minus_f_squared = this.one_minus_f * this.one_minus_f);
}
function L0(t) {
	var e = {
		x: 0,
		y: 0
	}, a, i, s, r, o, n, h = { value: 0 };
	if (t.x -= this.long0, this.es !== 0 ? a = Math.atan(this.one_minus_f_squared * Math.tan(t.y)) : a = t.y, i = t.x, this.face === nt.TOP) r = G - a, i >= tt && i <= G + tt ? (h.value = et.AREA_0, s = i - G) : i > G + tt || i <= -(G + tt) ? (h.value = et.AREA_1, s = i > 0 ? i - ht : i + ht) : i > -(G + tt) && i <= -tt ? (h.value = et.AREA_2, s = i + G) : (h.value = et.AREA_3, s = i);
	else if (this.face === nt.BOTTOM) r = G + a, i >= tt && i <= G + tt ? (h.value = et.AREA_0, s = -i + G) : i < tt && i >= -tt ? (h.value = et.AREA_1, s = -i) : i < -tt && i >= -(G + tt) ? (h.value = et.AREA_2, s = -i - G) : (h.value = et.AREA_3, s = i > 0 ? -i + ht : -i - ht);
	else {
		var c, v, l, _, m, g, S;
		this.face === nt.RIGHT ? i = Kt(i, +G) : this.face === nt.BACK ? i = Kt(i, +ht) : this.face === nt.LEFT && (i = Kt(i, -G)), _ = Math.sin(a), m = Math.cos(a), g = Math.sin(i), S = Math.cos(i), c = m * S, v = m * g, l = _, this.face === nt.FRONT ? (r = Math.acos(c), s = Te(r, l, v, h)) : this.face === nt.RIGHT ? (r = Math.acos(v), s = Te(r, l, -c, h)) : this.face === nt.BACK ? (r = Math.acos(-c), s = Te(r, l, -v, h)) : this.face === nt.LEFT ? (r = Math.acos(-v), s = Te(r, l, c, h)) : (r = s = 0, h.value = et.AREA_0);
	}
	return n = Math.atan(12 / ht * (s + Math.acos(Math.sin(s) * Math.cos(tt)) - G)), o = Math.sqrt((1 - Math.cos(r)) / (Math.cos(n) * Math.cos(n)) / (1 - Math.cos(Math.atan(1 / Math.cos(s))))), h.value === et.AREA_1 ? n += G : h.value === et.AREA_2 ? n += ht : h.value === et.AREA_3 && (n += 1.5 * ht), e.x = o * Math.cos(n), e.y = o * Math.sin(n), e.x = e.x * this.a + this.x0, e.y = e.y * this.a + this.y0, t.x = e.x, t.y = e.y, t;
}
function U0(t) {
	var e = {
		lam: 0,
		phi: 0
	}, a, i, s, r, o, n, h, c, v, l = { value: 0 };
	if (t.x = (t.x - this.x0) / this.a, t.y = (t.y - this.y0) / this.a, i = Math.atan(Math.sqrt(t.x * t.x + t.y * t.y)), a = Math.atan2(t.y, t.x), t.x >= 0 && t.x >= Math.abs(t.y) ? l.value = et.AREA_0 : t.y >= 0 && t.y >= Math.abs(t.x) ? (l.value = et.AREA_1, a -= G) : t.x < 0 && -t.x >= Math.abs(t.y) ? (l.value = et.AREA_2, a = a < 0 ? a + ht : a - ht) : (l.value = et.AREA_3, a += G), v = ht / 12 * Math.tan(a), o = Math.sin(v) / (Math.cos(v) - 1 / Math.sqrt(2)), n = Math.atan(o), s = Math.cos(a), r = Math.tan(i), h = 1 - s * s * r * r * (1 - Math.cos(Math.atan(1 / Math.cos(n)))), h < -1 ? h = -1 : h > 1 && (h = 1), this.face === nt.TOP) c = Math.acos(h), e.phi = G - c, l.value === et.AREA_0 ? e.lam = n + G : l.value === et.AREA_1 ? e.lam = n < 0 ? n + ht : n - ht : l.value === et.AREA_2 ? e.lam = n - G : e.lam = n;
	else if (this.face === nt.BOTTOM) c = Math.acos(h), e.phi = c - G, l.value === et.AREA_0 ? e.lam = -n + G : l.value === et.AREA_1 ? e.lam = -n : l.value === et.AREA_2 ? e.lam = -n - G : e.lam = n < 0 ? -n - ht : -n + ht;
	else {
		var _ = h, m, g;
		v = _ * _, v >= 1 ? g = 0 : g = Math.sqrt(1 - v) * Math.sin(n), v += g * g, v >= 1 ? m = 0 : m = Math.sqrt(1 - v), l.value === et.AREA_1 ? (v = m, m = -g, g = v) : l.value === et.AREA_2 ? (m = -m, g = -g) : l.value === et.AREA_3 && (v = m, m = g, g = -v), this.face === nt.RIGHT ? (v = _, _ = -m, m = v) : this.face === nt.BACK ? (_ = -_, m = -m) : this.face === nt.LEFT && (v = _, _ = m, m = -v), e.phi = Math.acos(-g) - G, e.lam = Math.atan2(m, _), this.face === nt.RIGHT ? e.lam = Kt(e.lam, -G) : this.face === nt.BACK ? e.lam = Kt(e.lam, -ht) : this.face === nt.LEFT && (e.lam = Kt(e.lam, +G));
	}
	if (this.es !== 0) {
		var S = e.phi < 0 ? 1 : 0, b = Math.tan(e.phi), N = this.b / Math.sqrt(b * b + this.one_minus_f_squared);
		e.phi = Math.atan(Math.sqrt(this.a * this.a - N * N) / (this.one_minus_f * N)), S && (e.phi = -e.phi);
	}
	return e.lam += this.long0, t.x = e.lam, t.y = e.phi, t;
}
function Te(t, e, a, i) {
	var s;
	return t < 1e-10 ? (i.value = et.AREA_0, s = 0) : (s = Math.atan2(e, a), Math.abs(s) <= tt ? i.value = et.AREA_0 : s > tt && s <= G + tt ? (i.value = et.AREA_1, s -= G) : s > G + tt || s <= -(G + tt) ? (i.value = et.AREA_2, s = s >= 0 ? s - ht : s + ht) : (i.value = et.AREA_3, s += G)), s;
}
function Kt(t, e) {
	var a = t + e;
	return a < -3.14159265359 ? a += _e : a > 3.14159265359 && (a -= _e), a;
}
var B0 = {
	init: O0,
	forward: L0,
	inverse: U0,
	names: [
		"Quadrilateralized Spherical Cube",
		"Quadrilateralized_Spherical_Cube",
		"qsc"
	]
}, Pa = [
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
], oe = [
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
], ss = .8487, rs = 1.3523, ns = Qt / 5, F0 = 1 / ns, Vt = 18, We = function(t, e) {
	return t[0] + e * (t[1] + e * (t[2] + e * t[3]));
}, q0 = function(t, e) {
	return t[1] + e * (2 * t[2] + e * 3 * t[3]);
};
function k0(t, e, a, i) {
	for (var s = e; i; --i) {
		var r = t(s);
		if (s -= r, Math.abs(r) < a) break;
	}
	return s;
}
function $0() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.long0 = this.long0 || 0, this.es = 0, this.title = this.title || "Robinson";
}
function j0(t) {
	var e = U(t.x - this.long0), a = Math.abs(t.y), i = Math.floor(a * ns);
	i < 0 ? i = 0 : i >= Vt && (i = Vt - 1), a = Qt * (a - F0 * i);
	var s = {
		x: We(Pa[i], a) * e,
		y: We(oe[i], a)
	};
	return t.y < 0 && (s.y = -s.y), s.x = s.x * this.a * ss + this.x0, s.y = s.y * this.a * rs + this.y0, s;
}
function z0(t) {
	var e = {
		x: (t.x - this.x0) / (this.a * ss),
		y: Math.abs(t.y - this.y0) / (this.a * rs)
	};
	if (e.y >= 1) e.x /= Pa[Vt][0], e.y = t.y < 0 ? -G : G;
	else {
		var a = Math.floor(e.y * Vt);
		for (a < 0 ? a = 0 : a >= Vt && (a = Vt - 1);;) if (oe[a][0] > e.y) --a;
		else if (oe[a + 1][0] <= e.y) ++a;
		else break;
		var i = oe[a], s = 5 * (e.y - i[0]) / (oe[a + 1][0] - i[0]);
		s = k0(function(r) {
			return (We(i, r) - e.y) / q0(i, r);
		}, s, Ui, 100), e.x /= We(Pa[a], s), e.y = (5 * a + s) * lt, t.y < 0 && (e.y = -e.y);
	}
	return e.x = U(e.x + this.long0), e;
}
var H0 = {
	init: $0,
	forward: j0,
	inverse: z0,
	names: ["Robinson", "robin"]
};
function V0() {
	this.name = "geocent";
}
function K0(t) {
	return Vi(t, this.es, this.a);
}
function X0(t) {
	return Ki(t, this.es, this.a, this.b);
}
var Y0 = {
	init: V0,
	forward: K0,
	inverse: X0,
	names: [
		"Geocentric",
		"geocentric",
		"geocent",
		"Geocent"
	]
}, ft = {
	N_POLE: 0,
	S_POLE: 1,
	EQUIT: 2,
	OBLIQ: 3
}, se = {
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
function J0() {
	if (Object.keys(se).forEach(function(a) {
		if (typeof this[a] > "u") this[a] = se[a].def;
		else {
			if (se[a].num && isNaN(this[a])) throw new Error("Invalid parameter value, must be numeric " + a + " = " + this[a]);
			se[a].num && (this[a] = parseFloat(this[a]));
		}
		se[a].degrees && (this[a] = this[a] * lt);
	}.bind(this)), Math.abs(Math.abs(this.lat0) - G) < 1e-10 ? this.mode = this.lat0 < 0 ? ft.S_POLE : ft.N_POLE : Math.abs(this.lat0) < 1e-10 ? this.mode = ft.EQUIT : (this.mode = ft.OBLIQ, this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0)), this.pn1 = this.h / this.a, this.pn1 <= 0 || this.pn1 > 1e10) throw new Error("Invalid height");
	this.p = 1 + this.pn1, this.rp = 1 / this.p, this.h1 = 1 / this.pn1, this.pfact = (this.p + 1) * this.h1, this.es = 0;
	var t = this.tilt, e = this.azi;
	this.cg = Math.cos(e), this.sg = Math.sin(e), this.cw = Math.cos(t), this.sw = Math.sin(t);
}
function Z0(t) {
	t.x -= this.long0;
	var e = Math.sin(t.y), a = Math.cos(t.y), i = Math.cos(t.x), s, r;
	switch (this.mode) {
		case ft.OBLIQ:
			r = this.sinph0 * e + this.cosph0 * a * i;
			break;
		case ft.EQUIT:
			r = a * i;
			break;
		case ft.S_POLE:
			r = -e;
			break;
		case ft.N_POLE: r = e;
	}
	switch (r = this.pn1 / (this.p - r), s = r * a * Math.sin(t.x), this.mode) {
		case ft.OBLIQ:
			r *= this.cosph0 * e - this.sinph0 * a * i;
			break;
		case ft.EQUIT:
			r *= e;
			break;
		case ft.N_POLE:
			r *= -(a * i);
			break;
		case ft.S_POLE: r *= a * i;
	}
	var o = r * this.cg + s * this.sg, n = 1 / (o * this.sw * this.h1 + this.cw);
	return s = (s * this.cg - r * this.sg) * this.cw * n, r = o * n, t.x = s * this.a, t.y = r * this.a, t;
}
function tl(t) {
	t.x /= this.a, t.y /= this.a;
	var e = {
		x: t.x,
		y: t.y
	}, a, i, s = 1 / (this.pn1 - t.y * this.sw);
	a = this.pn1 * t.x * s, i = this.pn1 * t.y * this.cw * s, t.x = a * this.cg + i * this.sg, t.y = i * this.cg - a * this.sg;
	var r = dt(t.x, t.y);
	if (Math.abs(r) < 1e-10) e.x = 0, e.y = t.y;
	else {
		var o, n = 1 - r * r * this.pfact;
		switch (n = (this.p - Math.sqrt(n)) / (this.pn1 / r + r / this.pn1), o = Math.sqrt(1 - n * n), this.mode) {
			case ft.OBLIQ:
				e.y = Math.asin(o * this.sinph0 + t.y * n * this.cosph0 / r), t.y = (o - this.sinph0 * Math.sin(e.y)) * r, t.x *= n * this.cosph0;
				break;
			case ft.EQUIT:
				e.y = Math.asin(t.y * n / r), t.y = o * r, t.x *= n;
				break;
			case ft.N_POLE:
				e.y = Math.asin(o), t.y = -t.y;
				break;
			case ft.S_POLE: e.y = -Math.asin(o);
		}
		e.x = Math.atan2(t.x, t.y);
	}
	return t.x = e.x + this.long0, t.y = e.y, t;
}
var al = {
	init: J0,
	forward: Z0,
	inverse: tl,
	names: ["Tilted_Perspective", "tpers"]
};
function il() {
	if (this.flip_axis = this.sweep === "x" ? 1 : 0, this.h = Number(this.h), this.radius_g_1 = this.h / this.a, this.radius_g_1 <= 0 || this.radius_g_1 > 1e10) throw new Error();
	if (this.radius_g = 1 + this.radius_g_1, this.C = this.radius_g * this.radius_g - 1, this.es !== 0) {
		var t = 1 - this.es, e = 1 / t;
		this.radius_p = Math.sqrt(t), this.radius_p2 = t, this.radius_p_inv2 = e, this.shape = "ellipse";
	} else this.radius_p = 1, this.radius_p2 = 1, this.radius_p_inv2 = 1, this.shape = "sphere";
	this.title || (this.title = "Geostationary Satellite View");
}
function sl(t) {
	var e = t.x, a = t.y, i, s, r, o;
	if (e = e - this.long0, this.shape === "ellipse") {
		a = Math.atan(this.radius_p2 * Math.tan(a));
		var n = this.radius_p / dt(this.radius_p * Math.cos(a), Math.sin(a));
		if (s = n * Math.cos(e) * Math.cos(a), r = n * Math.sin(e) * Math.cos(a), o = n * Math.sin(a), (this.radius_g - s) * s - r * r - o * o * this.radius_p_inv2 < 0) return t.x = NaN, t.y = NaN, t;
		i = this.radius_g - s, this.flip_axis ? (t.x = this.radius_g_1 * Math.atan(r / dt(o, i)), t.y = this.radius_g_1 * Math.atan(o / i)) : (t.x = this.radius_g_1 * Math.atan(r / i), t.y = this.radius_g_1 * Math.atan(o / dt(r, i)));
	} else this.shape === "sphere" && (i = Math.cos(a), s = Math.cos(e) * i, r = Math.sin(e) * i, o = Math.sin(a), i = this.radius_g - s, this.flip_axis ? (t.x = this.radius_g_1 * Math.atan(r / dt(o, i)), t.y = this.radius_g_1 * Math.atan(o / i)) : (t.x = this.radius_g_1 * Math.atan(r / i), t.y = this.radius_g_1 * Math.atan(o / dt(r, i))));
	return t.x = t.x * this.a, t.y = t.y * this.a, t;
}
function rl(t) {
	var e = -1, a = 0, i = 0, s, r, o, n;
	if (t.x = t.x / this.a, t.y = t.y / this.a, this.shape === "ellipse") {
		this.flip_axis ? (i = Math.tan(t.y / this.radius_g_1), a = Math.tan(t.x / this.radius_g_1) * dt(1, i)) : (a = Math.tan(t.x / this.radius_g_1), i = Math.tan(t.y / this.radius_g_1) * dt(1, a));
		var h = i / this.radius_p;
		if (s = a * a + h * h + e * e, r = 2 * this.radius_g * e, o = r * r - 4 * s * this.C, o < 0) return t.x = NaN, t.y = NaN, t;
		n = (-r - Math.sqrt(o)) / (2 * s), e = this.radius_g + n * e, a *= n, i *= n, t.x = Math.atan2(a, e), t.y = Math.atan(i * Math.cos(t.x) / e), t.y = Math.atan(this.radius_p_inv2 * Math.tan(t.y));
	} else if (this.shape === "sphere") {
		if (this.flip_axis ? (i = Math.tan(t.y / this.radius_g_1), a = Math.tan(t.x / this.radius_g_1) * Math.sqrt(1 + i * i)) : (a = Math.tan(t.x / this.radius_g_1), i = Math.tan(t.y / this.radius_g_1) * Math.sqrt(1 + a * a)), s = a * a + i * i + e * e, r = 2 * this.radius_g * e, o = r * r - 4 * s * this.C, o < 0) return t.x = NaN, t.y = NaN, t;
		n = (-r - Math.sqrt(o)) / (2 * s), e = this.radius_g + n * e, a *= n, i *= n, t.x = Math.atan2(a, e), t.y = Math.atan(i * Math.cos(t.x) / e);
	}
	return t.x = t.x + this.long0, t;
}
var ol = {
	init: il,
	forward: sl,
	inverse: rl,
	names: [
		"Geostationary Satellite View",
		"Geostationary_Satellite",
		"geos"
	]
}, le = 1.340264, fe = -.081106, ce = 893e-6, ue = .003796, He = Math.sqrt(3) / 2;
function hl() {
	this.es = 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0;
}
function ll(t) {
	var e = U(t.x - this.long0), a = t.y, i = Math.asin(He * Math.sin(a)), s = i * i, r = s * s * s;
	return t.x = e * Math.cos(i) / (He * (le + 3 * fe * s + r * (7 * ce + 9 * ue * s))), t.y = i * (le + fe * s + r * (ce + ue * s)), t.x = this.a * t.x + this.x0, t.y = this.a * t.y + this.y0, t;
}
function fl(t) {
	t.x = (t.x - this.x0) / this.a, t.y = (t.y - this.y0) / this.a;
	for (var e = 1e-9, a = 12, i = t.y, s, r, o, n, h, c = 0; c < a && (s = i * i, r = s * s * s, o = i * (le + fe * s + r * (ce + ue * s)) - t.y, n = le + 3 * fe * s + r * (7 * ce + 9 * ue * s), i -= h = o / n, !(Math.abs(h) < e)); ++c);
	return s = i * i, r = s * s * s, t.x = He * t.x * (le + 3 * fe * s + r * (7 * ce + 9 * ue * s)) / Math.cos(i), t.y = Math.asin(Math.sin(i) / He), t.x = U(t.x + this.long0), t;
}
var ul = {
	init: hl,
	forward: ll,
	inverse: fl,
	names: [
		"eqearth",
		"Equal Earth",
		"Equal_Earth"
	]
}, me = 1e-10;
function vl() {
	var t;
	if (this.phi1 = this.lat1, Math.abs(this.phi1) < me) throw new Error();
	this.es ? (this.en = Ra(this.es), this.m1 = Jt(this.phi1, this.am1 = Math.sin(this.phi1), t = Math.cos(this.phi1), this.en), this.am1 = t / (Math.sqrt(1 - this.es * this.am1 * this.am1) * this.am1), this.inverse = dl, this.forward = _l) : (Math.abs(this.phi1) + me >= G ? this.cphi1 = 0 : this.cphi1 = 1 / Math.tan(this.phi1), this.inverse = ml, this.forward = gl);
}
function _l(t) {
	var e = U(t.x - (this.long0 || 0)), a = t.y, i = this.am1 + this.m1 - Jt(a, s = Math.sin(a), r = Math.cos(a), this.en), s = r * e / (i * Math.sqrt(1 - this.es * s * s)), r;
	return t.x = i * Math.sin(s), t.y = this.am1 - i * Math.cos(s), t.x = this.a * t.x + (this.x0 || 0), t.y = this.a * t.y + (this.y0 || 0), t;
}
function dl(t) {
	t.x = (t.x - (this.x0 || 0)) / this.a, t.y = (t.y - (this.y0 || 0)) / this.a;
	var e, a = dt(t.x, t.y = this.am1 - t.y), i, s = Ta(this.am1 + this.m1 - a, this.es, this.en);
	if ((e = Math.abs(s)) < G) e = Math.sin(s), i = a * Math.atan2(t.x, t.y) * Math.sqrt(1 - this.es * e * e) / Math.cos(s);
	else if (Math.abs(e - G) <= me) i = 0;
	else throw new Error();
	return t.x = U(i + (this.long0 || 0)), t.y = Dt(s), t;
}
function gl(t) {
	var e = U(t.x - (this.long0 || 0)), a = t.y, i, s = this.cphi1 + this.phi1 - a;
	return Math.abs(s) > me ? (t.x = s * Math.sin(i = e * Math.cos(a) / s), t.y = this.cphi1 - s * Math.cos(i)) : t.x = t.y = 0, t.x = this.a * t.x + (this.x0 || 0), t.y = this.a * t.y + (this.y0 || 0), t;
}
function ml(t) {
	t.x = (t.x - (this.x0 || 0)) / this.a, t.y = (t.y - (this.y0 || 0)) / this.a;
	var e, a, i = dt(t.x, t.y = this.cphi1 - t.y);
	if (a = this.cphi1 + this.phi1 - i, Math.abs(a) > G) throw new Error();
	return Math.abs(Math.abs(a) - G) <= me ? e = 0 : e = i * Math.atan2(t.x, t.y) / Math.cos(a), t.x = U(e + (this.long0 || 0)), t.y = Dt(a), t;
}
var Ml = {
	init: vl,
	names: ["bonne", "Bonne (Werner lat_1=90)"]
};
function El(t) {
	t.Proj.projections.add(Oe), t.Proj.projections.add(Le), t.Proj.projections.add(mo), t.Proj.projections.add(xo), t.Proj.projections.add(To), t.Proj.projections.add(Do), t.Proj.projections.add(jo), t.Proj.projections.add(Ko), t.Proj.projections.add(Zo), t.Proj.projections.add(sh), t.Proj.projections.add(mh), t.Proj.projections.add(bh), t.Proj.projections.add(Gh), t.Proj.projections.add(Oh), t.Proj.projections.add(Fh), t.Proj.projections.add(zh), t.Proj.projections.add(Xh), t.Proj.projections.add(t0), t.Proj.projections.add(n0), t.Proj.projections.add(c0), t.Proj.projections.add(g0), t.Proj.projections.add(S0), t.Proj.projections.add(G0), t.Proj.projections.add(C0), t.Proj.projections.add(B0), t.Proj.projections.add(H0), t.Proj.projections.add(Y0), t.Proj.projections.add(al), t.Proj.projections.add(ol), t.Proj.projections.add(ul), t.Proj.projections.add(Ml);
}
const Ue = Object.assign(Cn, {
	defaultDatum: "WGS84",
	Proj: Pt,
	WGS84: new Pt("WGS84"),
	Point: Yt,
	toPoint: Xi,
	defs: ct,
	nadgrid: dn,
	transform: je,
	mgrs: On,
	version: "__VERSION__"
});
El(Ue);
Li("@carma-commons/utils proj4helpers is deprecated: Use @carma-geo/proj");
Ue("EPSG:3857"), Ue("EPSG:4326"), Ue("+proj=utm +zone=32 +ellps=GRS80 +units=m +no_defs");
const os = {
	TWO_D: "2d",
	THREE_D: "3d",
	UNSET: "unset"
};
os.TWO_D;
os.THREE_D;
Li("@carma-commons/utils window is deprecated, use @carma-commons/dom/window instead");
const Sl = 256 * 1024 ** 2, wl = (t) => lr({
	capacityBytes: Sl,
	adaptiveCapacity: !0,
	producerEpoch: t
}), gt = {
	version: "sparse-hierarchy-v1-renderer-0.5.2",
	namespace: "tileset-hierarchy",
	missing: 0xffffffff,
	maximumNodes: 25e4,
	maximumPageBytes: 32 * 1024 ** 2
}, bl = (t) => {
	if (!t.asset || typeof t.asset.version != "string") throw new Error("Missing tileset asset version");
	const e = gt.missing, a = [], i = [{
		tile: t.root,
		parent: e
	}];
	for (; i.length;) {
		const O = i.pop();
		if (!O.tile?.boundingVolume || a.length >= gt.maximumNodes) throw new Error("Unsupported or oversized tileset hierarchy");
		const W = a.length;
		a.push(O);
		const K = O.tile.children ?? [];
		if (O.tile.children !== void 0 && !Array.isArray(O.tile.children)) throw new Error("Invalid tileset children");
		for (let z = K.length - 1; z >= 0; z--) i.push({
			tile: K[z],
			parent: W
		});
	}
	const s = a.length, r = () => new Uint32Array(s).fill(e), o = r(), n = r(), h = r(), c = r(), v = r(), l = r(), _ = new Float64Array(s), m = [], g = [], S = [], b = [], N = [0], x = [], B = [], V = /* @__PURE__ */ new Map(), H = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), q = (O) => {
		if ([
			O.box,
			O.sphere,
			O.region
		].filter((Z) => Z !== void 0).length !== 1) throw new Error("Ambiguous tileset bounding volume");
		const W = O.box ? 0 : O.sphere ? 1 : 2, K = O.box ?? O.sphere ?? O.region;
		if (!K || K.length !== [
			12,
			4,
			6
		][W] || !K.every(Number.isFinite)) throw new Error("Invalid tileset bounding volume");
		const z = `${W}:${K.map((Z) => Object.is(Z, -0) ? "-0" : Z).join(",")}`, J = V.get(z);
		if (J !== void 0) return J;
		const Q = S.length;
		V.set(z, Q), S.push(W);
		let ot = 0;
		return K.forEach((Z, Nt) => {
			(Z !== 0 || Object.is(Z, -0)) && (ot |= 1 << Nt, g.push(Z));
		}), b.push(ot), N.push(g.length), Q;
	};
	a.forEach(({ tile: O, parent: W }, K) => {
		const { children: z, boundingVolume: J, content: Q, geometricError: ot, transform: Z, ...Nt } = O, { box: It, sphere: pt, region: vt, ...Ke } = J, { uri: Zt, url: be, boundingVolume: te, ...Xe } = Q ?? {};
		if (Zt !== void 0 && be !== void 0) throw new Error("Ambiguous content URI");
		const { box: Ba, sphere: Fa, region: qa, ...Qe } = te ?? {}, Et = {
			properties: Nt,
			volumeProperties: Ke,
			contentProperties: Xe,
			contentVolumeProperties: Qe,
			hasChildren: z !== void 0,
			hasError: ot !== void 0,
			hasContent: Q !== void 0,
			uriField: Zt !== void 0 ? "uri" : "url"
		}, ee = JSON.stringify(Et);
		if (H.has(ee) || (H.set(ee, x.length), x.push(Et)), n[K] = H.get(ee), o[K] = W, _[K] = ot ?? 0, !Number.isFinite(_[K])) throw new Error("Invalid geometric error");
		if (c[K] = q(J), te && (v[K] = q(te)), Z) {
			if (Z.length !== 16 || !Z.every(Number.isFinite)) throw new Error("Invalid tile transform");
			h[K] = m.length, m.push(...Z);
		}
		const xt = Zt ?? be;
		if (xt !== void 0) {
			if (typeof xt != "string") throw new Error("Invalid content URI");
			A.has(xt) || (A.set(xt, B.length), B.push(xt)), l[K] = A.get(xt);
		}
	});
	const $ = new TextEncoder(), j = B.map((O) => $.encode(O)), p = new Uint32Array(B.length + 1);
	j.forEach((O, W) => p[W + 1] = p[W] + O.length);
	const R = new Uint8Array(p.at(-1));
	j.forEach((O, W) => R.set(O, p[W]));
	const { root: L, ...C } = t, D = {
		version: gt.version,
		header: C,
		parents: o,
		templateIds: n,
		templates: x,
		errors: _,
		transformOffsets: h,
		transforms: Float64Array.from(m),
		volumeIds: c,
		contentVolumeIds: v,
		volumeKinds: Uint8Array.from(S),
		volumeMasks: Uint16Array.from(b),
		volumeOffsets: Uint32Array.from(N),
		volumeValues: Float64Array.from(g),
		uriIds: l,
		stringOffsets: p,
		stringBytes: R,
		bytes: 0
	};
	if (D.bytes = Object.values(D).reduce((O, W) => O + (ArrayBuffer.isView(W) ? W.byteLength : 0), 0) + $.encode(JSON.stringify({
		header: C,
		templates: x
	})).byteLength, D.bytes > gt.maximumPageBytes) throw new Error("Tileset hierarchy page exceeds budget");
	return D;
}, Pl = (t) => {
	const e = gt.missing, a = () => {
		throw new Error("Invalid cached tileset hierarchy page");
	};
	(t?.version !== gt.version || !(t.parents instanceof Uint32Array) || !t.parents.length || t.parents.length > gt.maximumNodes || !(t.bytes > 0 && t.bytes <= gt.maximumPageBytes)) && a();
	const i = t.parents.length;
	(!t.header?.asset || typeof t.header.asset != "object" || typeof t.header.asset.version != "string") && a();
	for (const v of [
		t.templateIds,
		t.transformOffsets,
		t.volumeIds,
		t.contentVolumeIds,
		t.uriIds
	]) (!(v instanceof Uint32Array) || v.length !== i) && a();
	(!(t.errors instanceof Float64Array) || t.errors.length !== i || !(t.transforms instanceof Float64Array) || !(t.volumeValues instanceof Float64Array) || !(t.volumeKinds instanceof Uint8Array) || !(t.volumeMasks instanceof Uint16Array) || !(t.volumeOffsets instanceof Uint32Array) || !(t.stringOffsets instanceof Uint32Array) || !(t.stringBytes instanceof Uint8Array) || !Array.isArray(t.templates) || t.volumeOffsets.length !== t.volumeKinds.length + 1 || t.volumeMasks.length !== t.volumeKinds.length || t.volumeOffsets.at(-1) !== t.volumeValues.length || t.stringOffsets.at(-1) !== t.stringBytes.length) && a();
	const s = new TextDecoder("utf-8", { fatal: !0 }), r = /* @__PURE__ */ new Map(), o = [], n = (v) => Object.values(v).some((l) => l !== null && typeof l == "object") ? structuredClone(v) : { ...v }, h = (v, l) => {
		const _ = t.volumeKinds[v];
		(v >= t.volumeKinds.length || _ > 2) && a();
		const m = [
			12,
			4,
			6
		][_], g = new Array(m).fill(0), S = t.volumeMasks[v];
		let b = t.volumeOffsets[v];
		(S >= 1 << m || b > t.volumeOffsets[v + 1]) && a();
		for (let x = 0; x < m; x++) if (S & 1 << x) {
			const B = t.volumeValues[b++];
			Number.isFinite(B) || a(), g[x] = B;
		}
		b !== t.volumeOffsets[v + 1] && a();
		const N = [
			"box",
			"sphere",
			"region"
		][_];
		return {
			...n(l),
			[N]: g
		};
	};
	return {
		read: () => {
			const v = o.length;
			if (v >= i) return !1;
			const l = t.parents[v];
			(v === 0 ? l !== e : l >= v) && a();
			const _ = t.templates[t.templateIds[v]];
			(!_ || !Number.isFinite(t.errors[v])) && a();
			const m = {
				...n(_.properties),
				boundingVolume: h(t.volumeIds[v], _.volumeProperties)
			};
			_.hasError && (m.geometricError = t.errors[v]);
			const g = t.transformOffsets[v];
			if (g !== e && (g + 16 > t.transforms.length && a(), m.transform = Array.from(t.transforms.subarray(g, g + 16)), m.transform.every(Number.isFinite) || a()), _.hasChildren && (m.children = []), _.hasContent) {
				m.content = n(_.contentProperties), t.contentVolumeIds[v] !== e && (m.content.boundingVolume = h(t.contentVolumeIds[v], _.contentVolumeProperties));
				const S = t.uriIds[v];
				S !== e && ((S + 1 >= t.stringOffsets.length || t.stringOffsets[S] > t.stringOffsets[S + 1] || t.stringOffsets[S + 1] > t.stringBytes.length) && a(), r.has(S) || r.set(S, s.decode(t.stringBytes.subarray(t.stringOffsets[S], t.stringOffsets[S + 1]))), m.content[_.uriField] = r.get(S));
			}
			return o.push(m), l !== e && (o[l].children ??= []).push(m), !0;
		},
		finish: () => (o.length !== i && a(), {
			...t.header,
			root: o[0]
		})
	};
}, Gi = {
	load: "load",
	cancel: "cancel",
	invalidate: "invalidate"
}, De = {
	page: "page",
	document: "document",
	error: "error"
}, hs = async (t, e, a = 3e4) => {
	const i = AbortSignal.timeout(a), s = e.signal ? AbortSignal.any([e.signal, i]) : i, r = async (c) => {
		try {
			return await c();
		} catch (v) {
			throw i.aborted && !e.signal?.aborted ? i.reason : v;
		}
	}, o = await r(() => fetch(t, {
		...e,
		signal: s
	})), n = o.arrayBuffer.bind(o), h = o.json.bind(o);
	return o.arrayBuffer = () => r(n), o.json = () => r(h), o;
}, Be = self, ua = /* @__PURE__ */ new Map(), va = /* @__PURE__ */ new Map();
let qt = null, kt = null, _a = null, Aa = null, Xt = null, da = !0, ga = 0;
const Al = async (t) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", t)), (e) => e.toString(16).padStart(2, "0")).join(""), pl = async (t, e) => {
	Xt = t.rootUrl;
	const a = await hs(t.rootUrl, {
		...t.options,
		cache: "no-cache",
		signal: e
	});
	if (!a.ok) throw new Error(`Tileset root HTTP ${a.status}`);
	const i = await a.arrayBuffer();
	kt = await Al(i), Aa = JSON.parse(new TextDecoder().decode(i));
	const s = cr({
		assetUrl: Be.location.href,
		production: !0
	}) ?? null;
	s && (qt = wl(s));
}, xl = async (t) => {
	if (!qt || !kt || !da) return null;
	const e = qt.register(gt.namespace, gt.version), a = JSON.stringify([
		Xt,
		kt,
		t
	]);
	let i;
	try {
		const s = await Promise.race([e.get(a, { touch: !1 }).then((r) => (da = !0, r)), new Promise((r) => {
			i = setTimeout(() => {
				da = !1, r(null);
			}, 32);
		})]);
		return s ? (Pl(s.value), s.value) : null;
	} catch {
		return e.remove(a).catch(() => {}), null;
	} finally {
		clearTimeout(i);
	}
}, Gl = async (t, e) => {
	if (Xt && Xt !== t.rootUrl) throw new Error("Hierarchy worker cannot mix source roots");
	_a ??= pl(t, e).catch((n) => {
		throw _a = null, n;
	}), await _a, e.throwIfAborted();
	let a = t.url === t.rootUrl ? Aa : null;
	a && (Aa = null);
	const i = a ? null : await xl(t.url);
	if (e.throwIfAborted(), i) return {
		id: t.id,
		kind: De.page,
		page: i,
		cached: !0
	};
	const s = performance.now();
	if (!a) {
		let n = va.get(t.url);
		n || (n = hs(t.url, { ...t.options }).then(async (h) => {
			if (!h.ok) throw new Error(`Tileset metadata HTTP ${h.status}`);
			return await h.json();
		}).finally(() => {
			va.delete(t.url);
		}), va.set(t.url, n)), a = await n;
	}
	e.throwIfAborted();
	let r;
	try {
		r = bl(a);
	} catch {
		return {
			id: t.id,
			kind: De.document,
			document: a
		};
	}
	const o = performance.now() - s;
	if (qt && kt && ga + r.bytes <= 64 * 1024 ** 2) {
		const n = qt.register(gt.namespace, gt.version);
		ga += r.bytes, n.put(JSON.stringify([
			Xt,
			kt,
			t.url
		]), r, {
			bytes: r.bytes,
			recomputeMs: o
		}).catch(() => {}).finally(() => {
			ga -= r.bytes;
		});
	}
	return {
		id: t.id,
		kind: De.page,
		page: r,
		cached: !1
	};
};
Be.onmessage = ({ data: t }) => {
	if (t.operation === Gi.cancel) {
		ua.get(t.id)?.abort();
		return;
	}
	if (t.operation === Gi.invalidate) {
		qt && kt && qt.register(gt.namespace, gt.version).remove(JSON.stringify([
			Xt,
			kt,
			t.url
		])).catch(() => {});
		return;
	}
	const e = new AbortController();
	ua.set(t.id, e), Gl(t, e.signal).then((a) => {
		e.signal.aborted || Be.postMessage(a);
	}).catch((a) => {
		e.signal.aborted || Be.postMessage({
			id: t.id,
			kind: De.error,
			message: a instanceof Error ? a.message : String(a)
		});
	}).finally(() => ua.delete(t.id));
};
