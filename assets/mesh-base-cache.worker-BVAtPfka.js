var zs = Object.create, mi = Object.defineProperty, js = Object.getOwnPropertyDescriptor, Ws = Object.getOwnPropertyNames, Hs = Object.getPrototypeOf, yi = Object.prototype.hasOwnProperty, da = (t, e) => () => (e || (t((e = { exports: {} }).exports, e, e.exports), t = null), e.exports), Vs = (t, e, a, i) => {
	if (e && typeof e == "object" || typeof e == "function") for (let s of Ws(e)) !yi.call(t, s) && s !== a && (i = js(e, s), mi(t, s, {
		get: i && i.get && !i.configurable ? i.get : () => e[s],
		enumerable: !i || i.enumerable
	}));
	return t;
}, Ks = (t, e, a) => (a = t != null ? zs(Hs(t)) : {}, Vs(e || !t || !t.__esModule || !yi.call(t, "default") ? mi(a, "default", {
	value: t,
	enumerable: !0
}) : a, t)), Ae = ((t) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(t, { get: (e, a) => (typeof require < "u" ? require : e)[a] }) : t)(function(t) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + t + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
const Xs = (t, { allowAlpha: e = !1 } = {}) => {
	let a = t.startsWith("#") ? t.slice(1) : t;
	if ((a.length === 3 || e && a.length === 4) && (a = a.split("").map((i) => i + i).join("")), !(e ? a.length === 6 || a.length === 8 : a.length === 6) || !/^[0-9a-fA-F]+$/.test(a)) throw new Error(`Invalid hex color "${t}"`);
	return a;
}, ta = {
	TRANSPARENT: 0,
	MIN_8BIT: 1 / 255,
	OPAQUE: 1
}, at = (t) => {
	const e = Xs(t, { allowAlpha: !0 }), a = parseInt(e.slice(0, 2), 16), i = parseInt(e.slice(2, 4), 16), s = parseInt(e.slice(4, 6), 16), r = e.length === 8 ? parseInt(e.slice(6, 8), 16) : 255;
	return [
		a / 255,
		i / 255,
		s / 255,
		r / 255
	];
}, it = {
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
at(it.LIGHTGRAY), at(it.GRAY), at(it.DARKGRAY), at(it.AXIS_EAST), at(it.AXIS_NORTH), at(it.AXIS_UP), at(it.NEUTRAL_WHITE), at(it.NEUTRAL_BLACK), at(it.NEUTRAL_SURFACE_SUBTLE), at(it.NEUTRAL_BORDER_SUBTLE), at(it.NEUTRAL_TEXT_PRIMARY), at(it.NEUTRAL_TEXT_MUTED), at(it.NEUTRAL_TEXT_STRONG), at(it.NEUTRAL_BORDER_DEFAULT), at(it.NEUTRAL_BORDER_INPUT), at(it.STATE_FOCUS_BACKGROUND_WARM), at(it.STATE_FOCUS_OUTLINE), at(it.ACCENT_MEASUREMENTS), at(it.ACCENT_NEUTRALS), at(it.ACCENT_NEUTRALS_HOVER), at(it.LEAFLET_BLUE), at(it.WUPP_BLUE), at(it.WUPP_BLUE_DARK), ta.MIN_8BIT, ta.MIN_8BIT, ta.MIN_8BIT;
var Qs = da(((t) => {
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
da(((t, e) => {
	e.exports = Qs();
}))();
const ea = {
	LOCAL_DEV: "localDev",
	DEV: "dev",
	PR: "pr",
	LIVE: "live"
};
ea.LOCAL_DEV, ea.DEV, ea.PR;
const oa = (t) => t !== null && typeof t == "object" && [t.identity, t.node].every((e) => typeof e == "string" && e.length > 0) && (t.parent === null || typeof t.parent == "string" && t.parent.length > 0 && t.parent !== t.node) && Number.isSafeInteger(t.level) && t.level >= 0 && (t.protected === void 0 || typeof t.protected == "boolean"), ce = (t, e) => t.namespace === e.namespace && t.version === e.version && t.tree !== void 0 && e.tree !== void 0 && t.tree.identity === e.tree.identity, ga = (t, e) => {
	if (!e.tree || !oa(e.tree)) return null;
	const a = /* @__PURE__ */ new Map();
	for (const o of t.filter((n) => ce(n, e))) {
		if (!o.tree || !oa(o.tree) || a.has(o.tree.node)) return null;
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
}, Js = (t, e) => {
	const a = t.find((i) => i.namespace === e.namespace && i.key === e.key);
	return a?.tree && (!e.tree || !ce(a, e) || a.tree.node !== e.tree.node || a.tree.parent !== e.tree.parent || a.tree.level !== e.tree.level) ? !1 : e.tree ? t.some((i) => ce(i, e) && i.tree?.node === e.tree.node && i.key !== e.key) ? !1 : ga(t, e) !== null : !0;
}, ha = (t, e, a) => !e.tree || !e.tree.protected && !t.some((i) => ce(i, e) && i.tree?.parent === e.tree.node) && !(a && ce(a, e) && a.tree?.parent === e.tree.node), Va = (t) => t.recomputeMs === void 0 || t.restoreMs === void 0 ? 0 : Math.max(0, t.recomputeMs - t.restoreMs) / t.bytes, Mi = (t, e, a) => t.filter((i) => ha(t, i, a)).sort((i, s) => !i.tree && !s.tree ? e(i, s) : !i.tree || !s.tree ? +(s.tree !== void 0) - +(i.tree !== void 0) : s.tree.level - i.tree.level || (i.hits ?? 0) - (s.hits ?? 0) || i.lastAccess - s.lastAccess || Va(i) - Va(s) || i.key.localeCompare(s.key))[0] ?? null, Ka = (t, e, a) => (!a || e.tree?.identity === a.identity && e.tree.node === a.node) && (!e.tree || ga(t, e) !== null), Zs = (t, e, a, i, s, r) => {
	if (!i || s.length === 0 || s.some((h) => !h)) return null;
	const o = t.filter((h) => h.namespace === e && h.version === a && h.tree?.identity === i), n = /* @__PURE__ */ new Set();
	for (const h of s) {
		const c = o.find((l) => l.tree?.node === h);
		if (!c) return null;
		const v = ga(o, c);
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
}, Et = {
	databaseName: "carma-derived-buffer-cache",
	maxEntries: 4096,
	lowWaterRatio: .8,
	minimumSavingRatio: .05
}, Ei = (t) => {
	const e = t.maxEntries ?? Et.maxEntries, a = t.lowWaterRatio ?? Et.lowWaterRatio, i = t.minimumSavingRatio ?? Et.minimumSavingRatio;
	return !Number.isSafeInteger(t.capacityBytes) || t.capacityBytes <= 0 || !Number.isSafeInteger(e) || e <= 0 || !(a > 0 && a <= 1) || !(i >= 0 && i <= 1) ? null : {
		capacityBytes: t.capacityBytes,
		maxEntries: Math.min(e, Et.maxEntries),
		lowWaterRatio: a,
		minimumSavingRatio: i
	};
}, qt = (t) => t.recomputeMs === void 0 || t.restoreMs === void 0 ? null : Math.max(0, t.recomputeMs - t.restoreMs), Si = (t, e = Et.minimumSavingRatio) => {
	const a = qt(t);
	return a === null || a > 0 && t.restoreMs <= t.recomputeMs * (1 - e);
}, Le = (t) => [
	t.namespace,
	t.key,
	t.version
].every((e) => typeof e == "string" && e.length > 0) && Number.isSafeInteger(t.bytes) && t.bytes > 0 && [t.recomputeMs, t.restoreMs].every((e) => e === void 0 || Number.isFinite(e) && e >= 0) && (t.tree === void 0 || oa(t.tree)), la = (t, e, a) => ({
	...t,
	priority: e + (qt(t) ?? 0) / t.bytes,
	lastAccess: a
}), wi = (t, e) => +(qt(e) === null) - +(qt(t) === null) || t.priority - e.priority || t.lastAccess - e.lastAccess, tr = (t, e) => {
	let a = t.reduce((h, c) => h + c.bytes, 0), i = t.length, s = e;
	const r = [], o = Math.floor(a * Et.lowWaterRatio), n = Math.floor(i * Et.lowWaterRatio);
	if (Number.isFinite(s) && s >= 0) {
		const h = [...t];
		for (; h.length && !(a <= o && i <= n);) {
			const c = Mi(h, wi);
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
}, Xa = (t, e, a) => {
	const i = t.reduce((S, b) => S + b.bytes, 0), s = {
		record: null,
		evicted: [],
		age: a.age,
		bytes: i,
		count: t.length
	}, r = Ei(a);
	if (!r || !Le(e) || !Js(t, e) || e.bytes > r.capacityBytes || !Number.isFinite(a.age) || a.age < 0 || !Number.isFinite(a.nowMs)) return s;
	const o = qt(e);
	if (!Si(e, r.minimumSavingRatio)) return s;
	const n = a.age + (o ?? 0) / e.bytes;
	if (!Number.isFinite(n)) return s;
	const h = t.filter((S) => S.namespace !== e.namespace || S.key !== e.key);
	let c = h.reduce((S, b) => S + b.bytes, e.bytes), v = h.length + 1, l = a.age;
	const _ = [];
	if (c > r.capacityBytes || v > r.maxEntries) {
		if (o === null) return s;
		const S = Math.max(e.bytes, Math.floor(r.capacityBytes * r.lowWaterRatio)), b = v > r.maxEntries ? Math.max(1, Math.floor(r.maxEntries * r.lowWaterRatio)) : r.maxEntries, R = [...h];
		for (; R.length && !(c <= S && v <= b);) {
			const N = Mi(R, wi, e);
			if (!N) break;
			if (!N.tree && qt(N) !== null && N.priority >= n) return s;
			R.splice(R.indexOf(N), 1), _.push(N), c -= N.bytes, v -= 1, l = Math.max(l, N.priority);
		}
		if (c > S || v > b) return s;
	}
	const E = l + (o ?? 0) / e.bytes;
	if (!Number.isFinite(E)) return s;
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
			priority: E
		},
		evicted: _,
		age: l,
		bytes: c,
		count: v
	};
}, er = (t) => {
	const { transaction: e, read: a, allMetadata: i, physicalNamespace: s, publicMetadata: r } = t;
	return {
		get(o, n, h, c) {
			const v = s(o);
			return v === null ? Promise.resolve(null) : e(null, (l, _, E) => a(l, l.objectStore("metadata").get([v, n]), (g) => {
				if (!g || g.version !== h || !Le(g)) return;
				const S = () => a(l, l.objectStore("payload").get([v, n]), (b) => {
					if (b === void 0) return;
					const R = c?.touch === !1 ? g : {
						...la(g, _, Date.now()),
						hits: (g.hits ?? 0) + 1
					};
					c?.touch !== !1 && l.objectStore("metadata").put(R), E({
						value: b,
						metadata: r(R)
					});
				});
				g.tree || c?.tree ? i(l, (b) => {
					Ka(b, g, c?.tree) && S();
				}, v) : S();
			}), c?.touch === !1);
		},
		markTreeUsed(o, n, h, c) {
			const v = s(o);
			if (v === null || !h) return Promise.resolve(0);
			const l = new Set(c);
			return e(0, (_, E, g) => i(_, (S) => {
				const b = Date.now();
				let R = 0;
				for (const N of S) N.namespace !== v || N.version !== n || !N.tree || !l.has(N.tree.node) || !Le(N) || !Ka(S, N, {
					identity: h,
					node: N.tree.node
				}) || (_.objectStore("metadata").put({
					...la(N, E, b),
					hits: (N.hits ?? 0) + 1
				}), R += 1);
				g(R);
			}, v));
		}
	};
}, pe = (t) => {
	if (!t.startsWith("[")) return null;
	try {
		const e = JSON.parse(t);
		return Array.isArray(e) && e.length === 2 && e.every((a) => typeof a == "string" && a.length > 0) && JSON.stringify(e) === t ? e : null;
	} catch {
		return null;
	}
}, ar = (t, e, a) => {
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
}, Ue = {
	minimumHeadroomBytes: 256 * 1024 ** 2,
	headroomRatio: .1,
	refreshIntervalMs: 6e4,
	estimateDeadlineMs: 2e3
}, fa = {
	CONFIGURED_FALLBACK: "configured-fallback",
	ORIGIN_QUOTA: "origin-quota"
}, ir = { ORIGIN_QUOTA: "origin-quota" }, aa = (t) => t !== void 0 && Number.isFinite(t) && t >= 0 && t <= Number.MAX_SAFE_INTEGER, sr = (t, e) => {
	const a = {
		capacityBytes: t,
		capacitySource: fa.CONFIGURED_FALLBACK,
		quotaBytes: null,
		usageBytes: null,
		otherUsageBytes: null,
		headroomBytes: null
	};
	if (!e || !aa(e.quota) || e.quota <= 0 || !aa(e.usage)) return a;
	const i = aa(e.managedBytes) ? Math.min(e.managedBytes, e.usage) : 0, s = e.usage - i, r = Math.max(Ue.minimumHeadroomBytes, Math.ceil(e.quota * Ue.headroomRatio));
	return {
		capacityBytes: Math.max(0, Math.floor(e.quota - s - r)),
		capacitySource: fa.ORIGIN_QUOTA,
		quotaBytes: e.quota,
		usageBytes: e.usage,
		otherUsageBytes: s,
		headroomBytes: r
	};
}, rr = (t = {}) => {
	const e = t.now ?? Date.now, a = t.estimate ?? (() => {
		const v = typeof navigator > "u" ? void 0 : navigator.storage;
		return typeof v?.estimate == "function" ? v.estimate() : Promise.resolve({});
	});
	let i, s = -1, r = !1, o = 0, n = !1, h;
	const c = (v) => {
		r = !0;
		const l = o, _ = e();
		let E = !1;
		const g = (b = {}) => {
			E || (E = !0, clearTimeout(S), h = void 0, r = !1, !(n || o !== l) && (i = {
				sampledAt: _,
				quota: b?.quota,
				usage: b?.usage,
				managedBytes: v
			}));
		}, S = setTimeout(g, Ue.estimateDeadlineMs);
		h = () => {
			E = !0, r = !1, clearTimeout(S);
		}, Promise.resolve().then(a).then(g, () => g());
	};
	return {
		read(v, l, _ = -1) {
			_ > s && (s = _, i = void 0, o++, h?.()), l && Number.isFinite(l.sampledAt) && l.sampledAt > s && l.sampledAt <= e() && (!i || l.sampledAt > i.sampledAt) && (i = l);
			const E = i && i.sampledAt >= s && e() - i.sampledAt < Ue.refreshIntervalMs;
			return !n && !r && !E && c(v), E || r ? i : void 0;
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
}, st = {
	metadata: "metadata",
	payload: "payload",
	state: "state"
}, Rt = "budget", nr = "readwrite", xe = (t) => typeof t == "object" && t !== null && "name" in t && t.name === "QuotaExceededError", or = (t) => {
	const e = Ei(t), a = t.adaptiveCapacity ? rr() : null, i = t.producerEpoch ?? null, s = t.enabled !== !1 && (t.producerEpoch === void 0 || typeof t.producerEpoch == "string" && t.producerEpoch.length > 0), r = t.databaseName ?? Et.databaseName, o = (x) => typeof x != "string" || x.length === 0 ? null : i !== null ? JSON.stringify([i, x]) : pe(x) ? null : x, n = (x) => {
		const I = pe(x);
		return I ? I[0] === i ? I[1] : null : i === null ? x : null;
	}, h = (x) => n(x.namespace) !== null, c = (x) => ({
		...x,
		namespace: n(x.namespace)
	});
	let v = null, l = null, _ = !1;
	const E = ar(r, i, s), { locks: g, leaseName: S } = E, b = /* @__PURE__ */ new WeakSet(), R = async () => _ || !s || !e || typeof indexedDB > "u" || !await E.acquire() || _ ? null : v || (l ??= new Promise((x) => {
		let I = !1;
		const O = (C) => {
			if (I) {
				C?.close();
				return;
			}
			I = !0, x(C);
		};
		try {
			const C = indexedDB.open(r, 1);
			C.onupgradeneeded = () => {
				const U = C.result;
				U.objectStoreNames.contains(st.metadata) || U.createObjectStore(st.metadata, { keyPath: ["namespace", "key"] });
				for (const z of [st.payload, st.state]) U.objectStoreNames.contains(z) || U.createObjectStore(z);
			}, C.onerror = C.onblocked = () => O(null), C.onsuccess = () => {
				if (_ || I) {
					C.result.close(), O(null);
					return;
				}
				const U = C.result;
				v = U, U.onversionchange = () => {
					U.close(), v === U && (v = null);
				}, O(v);
			};
		} catch {
			O(null);
		}
	}).finally(() => {
		l = null;
	}), l), N = async (x, I, O, C = !0, U = !1) => {
		const z = await R();
		return !z || !e || _ ? x : new Promise((K) => {
			let Q = x;
			try {
				const j = z.transaction(Object.values(st), U ? "readonly" : nr);
				j.oncomplete = () => K(Q), j.onerror = (et) => {
					xe(et.target?.error) && b.add(j);
				}, j.onabort = () => {
					(xe(j.error) || b.has(j)) && (a?.invalidate(), O?.()), K(x);
				}, B(j, j.objectStore(st.state).get(Rt), (et) => {
					let tt = et ?? {
						...e,
						age: 0,
						bytes: 0,
						count: 0
					};
					if (!((tt.configuredCapacityBytes ?? tt.capacityBytes) !== e.capacityBytes || tt.capacityMode !== void 0 && !a || tt.maxEntries !== e.maxEntries || tt.lowWaterRatio !== e.lowWaterRatio || tt.minimumSavingRatio !== e.minimumSavingRatio)) {
						if (a) {
							const lt = a.read(tt.bytes, tt.quotaSample, tt.quotaInvalidatedAt);
							tt = {
								...tt,
								...sr(e.capacityBytes, lt),
								configuredCapacityBytes: e.capacityBytes,
								capacityMode: ir.ORIGIN_QUOTA,
								quotaSample: lt,
								quotaInvalidatedAt: a.invalidatedAt
							};
						}
						C && (!et || tt.capacityBytes !== et.capacityBytes || tt.capacityMode !== et.capacityMode || tt.capacitySource !== et.capacitySource || tt.quotaSample?.sampledAt !== et.quotaSample?.sampledAt || tt.quotaInvalidatedAt !== et.quotaInvalidatedAt) && j.objectStore(st.state).put(tt, Rt), I(j, tt, (lt) => {
							Q = lt;
						});
					}
				});
			} catch (j) {
				xe(j) && (a?.invalidate(), O?.()), K(x);
			}
		});
	}, B = (x, I, O) => {
		I.onsuccess = () => {
			try {
				O(I.result);
			} catch (C) {
				xe(C) && b.add(x), x.abort();
			}
		};
	}, W = (x, I, O) => B(x, x.objectStore(st.metadata).getAll(O !== void 0 && typeof IDBKeyRange < "u" ? IDBKeyRange.bound([O], [O, []]) : void 0, Et.maxEntries + 1), (C) => {
		if (C.length > Et.maxEntries) {
			x.abort();
			return;
		}
		I(C);
	}), H = (x, I) => {
		const O = [I.namespace, I.key];
		x.objectStore(st.metadata).delete(O), x.objectStore(st.payload).delete(O);
	}, A = (x) => N(0, (I, O, C) => W(I, (U) => {
		let z = 0, K = 0, Q = 0;
		for (const j of U) x(j) ? (H(I, j), z += 1) : (K += j.bytes, Q += 1);
		I.objectStore(st.state).put({
			...O,
			bytes: K,
			count: Q
		}, Rt), C(z);
	})), q = () => N(0, (x, I, O) => W(x, (C) => {
		const U = tr(C.filter(h), I.age);
		for (const Q of U.evicted) H(x, Q);
		const z = new Set(U.evicted), K = C.filter((Q) => !z.has(Q));
		x.objectStore(st.state).put({
			...I,
			age: U.age,
			bytes: K.reduce((Q, j) => Q + j.bytes, 0),
			count: K.length
		}, Rt), O(U.evicted.length);
	})), k = async () => {
		if (!s || _ || !g) return 0;
		const x = await N(null, (O, C, U) => W(O, (z) => U([...new Set(z.map((K) => pe(K.namespace)?.[0] ?? null))].filter((K) => K !== i))));
		let I = 0;
		for (const O of x ?? []) {
			if (_) break;
			try {
				await g.request(S(O), {
					mode: "exclusive",
					ifAvailable: !0
				}, async (C) => {
					!C || _ || (I += await A((U) => (pe(U.namespace)?.[0] ?? null) === O));
				});
			} catch {}
		}
		return I;
	}, $ = {
		...er({
			transaction: (x, I, O) => N(x, (C, U, z) => I(C, U.age, z), void 0, !1, O),
			read: B,
			allMetadata: W,
			physicalNamespace: o,
			publicMetadata: c
		}),
		async put(x, I) {
			const O = o(x.namespace);
			if (O === null) return !1;
			const C = {
				...x,
				namespace: O
			};
			let U = !1;
			const z = () => N(!1, (Q, j, et) => {
				a && j.capacitySource === fa.CONFIGURED_FALLBACK && j.bytes > j.capacityBytes || W(Q, (tt) => {
					const lt = Xa(tt, C, {
						...j,
						nowMs: Date.now()
					});
					if (lt.record) {
						for (const ot of lt.evicted) H(Q, ot);
						Q.objectStore(st.payload).put(I, [O, x.key]), Q.objectStore(st.metadata).put(lt.record), Q.objectStore(st.state).put({
							...j,
							age: lt.age,
							bytes: lt.bytes,
							count: lt.count
						}, Rt), et(!0);
					}
				});
			}, () => {
				U = !0;
			}), K = await z();
			return K || !U || qt(x) === null || await q() === 0 ? K : z();
		},
		updateCosts(x, I, O, C) {
			const U = o(x);
			return U === null ? Promise.resolve(!1) : N(!1, (z, K, Q) => B(z, z.objectStore(st.metadata).get([U, I]), (j) => {
				if (!j || j.version !== O) return;
				const et = {
					...j,
					recomputeMs: C.recomputeMs ?? j.recomputeMs,
					restoreMs: C.restoreMs ?? j.restoreMs
				};
				Le(et) && (Si(et, K.minimumSavingRatio) ? (z.objectStore(st.metadata).put({
					...la(et, K.age, Date.now()),
					lastAccess: j.lastAccess
				}), Q(!0)) : W(z, (tt) => {
					ha(tt, j) && (H(z, j), z.objectStore(st.state).put({
						...K,
						bytes: K.bytes - j.bytes,
						count: K.count - 1
					}, Rt), Q(!0));
				}));
			}));
		},
		async remove(x, I, O) {
			const C = o(x);
			return C === null ? !1 : N(!1, (U, z, K) => W(U, (Q) => {
				const j = Q.find((et) => et.namespace === C && et.key === I && (O === void 0 || et.version === O));
				!j || !ha(Q, j) || (H(U, j), U.objectStore(st.state).put({
					...z,
					bytes: z.bytes - j.bytes,
					count: z.count - 1
				}, Rt), K(!0));
			}));
		},
		protectTree(x, I, O, C, U) {
			const z = o(x);
			return z === null ? Promise.resolve(!1) : N(!1, (K, Q, j) => W(K, (et) => {
				const tt = Zs(et, z, I, O, C, U?.replace === !0);
				if (!tt) return;
				const lt = /* @__PURE__ */ new Set();
				if (U?.manifest) {
					const ot = new Map(tt.map((gt) => [gt.key, gt])), Se = et.map((gt) => gt.namespace === z && gt.version === I ? ot.get(gt.key) ?? gt : gt), Dt = U.manifest, xt = Xa(Se, {
						namespace: z,
						version: I,
						key: Dt.key,
						bytes: Dt.bytes,
						tree: {
							identity: O,
							node: JSON.stringify(["manifest", Dt.key]),
							parent: null,
							level: 0,
							protected: !0
						}
					}, {
						...Q,
						nowMs: Date.now()
					});
					if (!xt.record) return;
					for (const gt of xt.evicted) H(K, gt), lt.add(gt);
					K.objectStore(st.metadata).put(xt.record), K.objectStore(st.payload).put(Dt.value, [z, Dt.key]), K.objectStore(st.state).put({
						...Q,
						age: xt.age,
						bytes: xt.bytes,
						count: xt.count
					}, Rt);
				}
				for (const ot of tt) !lt.has(ot) && ot.key !== U?.manifest?.key && K.objectStore(st.metadata).put(ot);
				j(!0);
			}));
		},
		invalidateNamespace(x) {
			const I = o(x);
			return I === null ? Promise.resolve(0) : A((O) => O.namespace === I);
		},
		invalidateTree(x, I, O) {
			const C = o(x);
			return C === null || !O ? Promise.resolve(0) : A((U) => U.namespace === C && U.version === I && U.tree?.identity === O);
		},
		trim: q,
		cleanupObsoleteEpochs: k,
		stats() {
			return N(null, (x, I, O) => O(I), void 0, !1);
		},
		inspect(x) {
			return N(null, (I, O, C) => W(I, (U) => C(U.filter(h).map(c).filter((z) => x === void 0 || z.namespace === x))), void 0, !1);
		},
		close() {
			_ = !0, a?.close(), v?.close(), v = null, E.close();
		}
	};
	return {
		...$,
		register(x, I) {
			const O = [x, I].every((C) => typeof C == "string" && C.length > 0);
			return Object.freeze({
				namespace: x,
				version: I,
				get(C, U) {
					return O ? $.get(x, C, I, U) : Promise.resolve(null);
				},
				put(C, U, z) {
					return O ? $.put({
						namespace: x,
						key: C,
						version: I,
						bytes: z.bytes,
						recomputeMs: z.recomputeMs,
						restoreMs: z.restoreMs,
						tree: z.tree
					}, U) : Promise.resolve(!1);
				},
				remove(C) {
					return O ? $.remove(x, C, I) : Promise.resolve(!1);
				},
				protectTree(C, U, z) {
					return O ? $.protectTree(x, I, C, U, z) : Promise.resolve(!1);
				},
				markTreeUsed(C, U) {
					return O ? $.markTreeUsed(x, I, C, U) : Promise.resolve(0);
				},
				invalidateTree(C) {
					return O ? $.invalidateTree(x, I, C) : Promise.resolve(0);
				},
				updateCosts(C, U) {
					return O ? $.updateCosts(x, C, I, U) : Promise.resolve(!1);
				},
				async inspect() {
					return O ? (await $.inspect(x))?.filter((C) => C.version === I) ?? null : null;
				}
			});
		}
	};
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
const hr = [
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
], lr = /* @__PURE__ */ new Map();
for (const t of hr) {
	const e = globalThis[t];
	typeof e == "function" && lr.set(t, e);
}
Et.minimumSavingRatio;
const bi = (() => {
	const t = /* @__PURE__ */ new Set();
	return (e) => {
		t.has(e) || (console.info(e), t.add(e));
	};
})();
Ks(da(((t, e) => {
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
						var _ = typeof Ae == "function" && Ae;
						if (!l && _) return _(v, !0);
						if (h) return h(v, !0);
						var E = /* @__PURE__ */ new Error("Cannot find module '" + v + "'");
						throw E.code = "MODULE_NOT_FOUND", E;
					}
					var g = r[v] = { exports: {} };
					s[v][0].call(g.exports, function(S) {
						return n(s[v][1][S] || S);
					}, g, g.exports, i, s, r, o);
				}
				return r[v].exports;
			}
			for (var h = typeof Ae == "function" && Ae, c = 0; c < o.length; c++) n(o[c]);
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
						var R = o.document.createElement("script");
						R.onreadystatechange = function() {
							S(), R.onreadystatechange = null, R.parentNode.removeChild(R), R = null;
						}, o.document.documentElement.appendChild(R);
					} : h = function() {
						setTimeout(S, 0);
					};
					var E, g = [];
					function S() {
						E = !0;
						for (var R, N, B = g.length; B;) {
							for (N = g, g = [], R = -1; ++R < B;) N[R]();
							B = g.length;
						}
						E = !1;
					}
					s.exports = b;
					function b(R) {
						g.push(R) === 1 && !E && h();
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
					var k = new this.constructor(n);
					return this.state !== l ? g(k, this.state === v ? A : q, this.outcome) : this.queue.push(new E(k, A, q)), k;
				};
				function E(A, q, k) {
					this.promise = A, typeof q == "function" && (this.onFulfilled = q, this.callFulfilled = this.otherCallFulfilled), typeof k == "function" && (this.onRejected = k, this.callRejected = this.otherCallRejected);
				}
				E.prototype.callFulfilled = function(A) {
					h.resolve(this.promise, A);
				}, E.prototype.otherCallFulfilled = function(A) {
					g(this.promise, this.onFulfilled, A);
				}, E.prototype.callRejected = function(A) {
					h.reject(this.promise, A);
				}, E.prototype.otherCallRejected = function(A) {
					g(this.promise, this.onRejected, A);
				};
				function g(A, q, k) {
					o(function() {
						var $;
						try {
							$ = q(k);
						} catch (x) {
							return h.reject(A, x);
						}
						$ === A ? h.reject(A, /* @__PURE__ */ new TypeError("Cannot resolve promise with itself")) : h.resolve(A, $);
					});
				}
				h.resolve = function(A, q) {
					var k = R(S, q);
					if (k.status === "error") return h.reject(A, k.value);
					var $ = k.value;
					if ($) b(A, $);
					else {
						A.state = v, A.outcome = q;
						for (var x = -1, I = A.queue.length; ++x < I;) A.queue[x].callFulfilled(q);
					}
					return A;
				}, h.reject = function(A, q) {
					A.state = c, A.outcome = q;
					for (var k = -1, $ = A.queue.length; ++k < $;) A.queue[k].callRejected(q);
					return A;
				};
				function S(A) {
					var q = A && A.then;
					if (A && (typeof A == "object" || typeof A == "function") && typeof q == "function") return function() {
						q.apply(A, arguments);
					};
				}
				function b(A, q) {
					var k = !1;
					function $(C) {
						k || (k = !0, h.reject(A, C));
					}
					function x(C) {
						k || (k = !0, h.resolve(A, C));
					}
					function I() {
						q(x, $);
					}
					var O = R(I);
					O.status === "error" && $(O.value);
				}
				function R(A, q) {
					var k = {};
					try {
						k.value = A(q), k.status = "success";
					} catch ($) {
						k.status = "error", k.value = $;
					}
					return k;
				}
				_.resolve = N;
				function N(A) {
					return A instanceof this ? A : h.resolve(new this(n), A);
				}
				_.reject = B;
				function B(A) {
					var q = new this(n);
					return h.reject(q, A);
				}
				_.all = W;
				function W(A) {
					var q = this;
					if (Object.prototype.toString.call(A) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
					var k = A.length, $ = !1;
					if (!k) return this.resolve([]);
					for (var x = new Array(k), I = 0, O = -1, C = new this(n); ++O < k;) U(A[O], O);
					return C;
					function U(z, K) {
						q.resolve(z).then(Q, function(j) {
							$ || ($ = !0, h.reject(C, j));
						});
						function Q(j) {
							x[K] = j, ++I === k && !$ && ($ = !0, h.resolve(C, x));
						}
					}
				}
				_.race = H;
				function H(A) {
					var q = this;
					if (Object.prototype.toString.call(A) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
					var k = A.length, $ = !1;
					if (!k) return this.resolve([]);
					for (var x = -1, I = new this(n); ++x < k;) O(A[x]);
					return I;
					function O(C) {
						q.resolve(C).then(function(U) {
							$ || ($ = !0, h.resolve(I, U));
						}, function(U) {
							$ || ($ = !0, h.reject(I, U));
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
					} catch (M) {
						if (M.name !== "TypeError") throw M;
						for (var u = new (typeof BlobBuilder < "u" ? BlobBuilder : typeof MSBlobBuilder < "u" ? MSBlobBuilder : typeof MozBlobBuilder < "u" ? MozBlobBuilder : WebKitBlobBuilder)(), y = 0; y < f.length; y += 1) u.append(f[y]);
						return u.getBlob(d.type);
					}
				}
				typeof Promise > "u" && i(3);
				var _ = Promise;
				function E(f, d) {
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
				var R = "local-forage-detect-blob-support", N = void 0, B = {}, W = Object.prototype.toString, H = "readonly", A = "readwrite";
				function q(f) {
					for (var d = f.length, u = new ArrayBuffer(d), y = new Uint8Array(u), M = 0; M < d; M++) y[M] = f.charCodeAt(M);
					return u;
				}
				function k(f) {
					return new _(function(d) {
						var u = f.transaction(R, A), y = l([""]);
						u.objectStore(R).put(y, "key"), u.onabort = function(M) {
							M.preventDefault(), M.stopPropagation(), d(!1);
						}, u.oncomplete = function() {
							var M = navigator.userAgent.match(/Chrome\/(\d+)/);
							d(navigator.userAgent.match(/Edge\//) || !M || parseInt(M[1], 10) >= 43);
						};
					}).catch(function() {
						return !1;
					});
				}
				function $(f) {
					return typeof N == "boolean" ? _.resolve(N) : k(f).then(function(d) {
						return N = d, N;
					});
				}
				function x(f) {
					var d = B[f.name], u = {};
					u.promise = new _(function(y, M) {
						u.resolve = y, u.reject = M;
					}), d.deferredOperations.push(u), d.dbReady ? d.dbReady = d.dbReady.then(function() {
						return u.promise;
					}) : d.dbReady = u.promise;
				}
				function I(f) {
					var d = B[f.name].deferredOperations.pop();
					if (d) return d.resolve(), d.promise;
				}
				function O(f, d) {
					var u = B[f.name].deferredOperations.pop();
					if (u) return u.reject(d), u.promise;
				}
				function C(f, d) {
					return new _(function(u, y) {
						if (B[f.name] = B[f.name] || Se(), f.db) if (d) x(f), f.db.close();
						else return u(f.db);
						var M = [f.name];
						d && M.push(f.version);
						var m = c.open.apply(c, M);
						d && (m.onupgradeneeded = function(w) {
							var P = m.result;
							try {
								P.createObjectStore(f.storeName), w.oldVersion <= 1 && P.createObjectStore(R);
							} catch (G) {
								if (G.name === "ConstraintError") console.warn("The database \"" + f.name + "\" has been upgraded from version " + w.oldVersion + " to version " + w.newVersion + ", but the storage \"" + f.storeName + "\" already exists.");
								else throw G;
							}
						}), m.onerror = function(w) {
							w.preventDefault(), y(m.error);
						}, m.onsuccess = function() {
							var w = m.result;
							w.onversionchange = function(P) {
								P.target.close();
							}, u(w), I(f);
						};
					});
				}
				function U(f) {
					return C(f, !1);
				}
				function z(f) {
					return C(f, !0);
				}
				function K(f, d) {
					if (!f.db) return !0;
					var u = !f.db.objectStoreNames.contains(f.storeName), y = f.version < f.db.version, M = f.version > f.db.version;
					if (y && (f.version !== d && console.warn("The database \"" + f.name + `" can't be downgraded from version ` + f.db.version + " to version " + f.version + "."), f.version = f.db.version), M || u) {
						if (u) {
							var m = f.db.version + 1;
							m > f.version && (f.version = m);
						}
						return !0;
					}
					return !1;
				}
				function Q(f) {
					return new _(function(d, u) {
						var y = new FileReader();
						y.onerror = u, y.onloadend = function(M) {
							d({
								__local_forage_encoded_blob: !0,
								data: btoa(M.target.result || ""),
								type: f.type
							});
						}, y.readAsBinaryString(f);
					});
				}
				function j(f) {
					return l([q(atob(f.data))], { type: f.type });
				}
				function et(f) {
					return f && f.__local_forage_encoded_blob;
				}
				function tt(f) {
					var d = this, u = d._initReady().then(function() {
						var y = B[d._dbInfo.name];
						if (y && y.dbReady) return y.dbReady;
					});
					return g(u, f, f), u;
				}
				function lt(f) {
					x(f);
					for (var d = B[f.name], u = d.forages, y = 0; y < u.length; y++) {
						var M = u[y];
						M._dbInfo.db && (M._dbInfo.db.close(), M._dbInfo.db = null);
					}
					return f.db = null, U(f).then(function(m) {
						return f.db = m, K(f) ? z(f) : m;
					}).then(function(m) {
						f.db = d.db = m;
						for (var w = 0; w < u.length; w++) u[w]._dbInfo.db = m;
					}).catch(function(m) {
						throw O(f, m), m;
					});
				}
				function ot(f, d, u, y) {
					y === void 0 && (y = 1);
					try {
						u(null, f.db.transaction(f.storeName, d));
					} catch (M) {
						if (y > 0 && (!f.db || M.name === "InvalidStateError" || M.name === "NotFoundError")) return _.resolve().then(function() {
							if (!f.db || M.name === "NotFoundError" && !f.db.objectStoreNames.contains(f.storeName) && f.version <= f.db.version) return f.db && (f.version = f.db.version + 1), z(f);
						}).then(function() {
							return lt(f).then(function() {
								ot(f, d, u, y - 1);
							});
						}).catch(u);
						u(M);
					}
				}
				function Se() {
					return {
						forages: [],
						db: null,
						dbReady: null,
						deferredOperations: []
					};
				}
				function Dt(f) {
					var d = this, u = { db: null };
					if (f) for (var y in f) u[y] = f[y];
					var M = B[u.name];
					M || (M = Se(), B[u.name] = M), M.forages.push(d), d._initReady || (d._initReady = d.ready, d.ready = tt);
					var m = [];
					function w() {
						return _.resolve();
					}
					for (var P = 0; P < M.forages.length; P++) {
						var G = M.forages[P];
						G !== d && m.push(G._initReady().catch(w));
					}
					var T = M.forages.slice(0);
					return _.all(m).then(function() {
						return u.db = M.db, U(u);
					}).then(function(F) {
						return u.db = F, K(u, d._defaultConfig.version) ? z(u) : F;
					}).then(function(F) {
						u.db = M.db = F, d._dbInfo = u;
						for (var D = 0; D < T.length; D++) {
							var V = T[D];
							V !== d && (V._dbInfo.db = u.db, V._dbInfo.version = u.version);
						}
					});
				}
				function xt(f, d) {
					var u = this;
					f = S(f);
					var y = new _(function(M, m) {
						u.ready().then(function() {
							ot(u._dbInfo, H, function(w, P) {
								if (w) return m(w);
								try {
									var G = P.objectStore(u._dbInfo.storeName).get(f);
									G.onsuccess = function() {
										var T = G.result;
										T === void 0 && (T = null), et(T) && (T = j(T)), M(T);
									}, G.onerror = function() {
										m(G.error);
									};
								} catch (T) {
									m(T);
								}
							});
						}).catch(m);
					});
					return E(y, d), y;
				}
				function gt(f, d) {
					var u = this, y = new _(function(M, m) {
						u.ready().then(function() {
							ot(u._dbInfo, H, function(w, P) {
								if (w) return m(w);
								try {
									var G = P.objectStore(u._dbInfo.storeName).openCursor(), T = 1;
									G.onsuccess = function() {
										var F = G.result;
										if (F) {
											var D = F.value;
											et(D) && (D = j(D));
											var V = f(D, F.key, T++);
											V !== void 0 ? M(V) : F.continue();
										} else M();
									}, G.onerror = function() {
										m(G.error);
									};
								} catch (F) {
									m(F);
								}
							});
						}).catch(m);
					});
					return E(y, d), y;
				}
				function Yi(f, d, u) {
					var y = this;
					f = S(f);
					var M = new _(function(m, w) {
						var P;
						y.ready().then(function() {
							return P = y._dbInfo, W.call(d) === "[object Blob]" ? $(P.db).then(function(G) {
								return G ? d : Q(d);
							}) : d;
						}).then(function(G) {
							ot(y._dbInfo, A, function(T, F) {
								if (T) return w(T);
								try {
									var D = F.objectStore(y._dbInfo.storeName);
									G === null && (G = void 0);
									var V = D.put(G, f);
									F.oncomplete = function() {
										G === void 0 && (G = null), m(G);
									}, F.onabort = F.onerror = function() {
										w(V.error ? V.error : V.transaction.error);
									};
								} catch (Z) {
									w(Z);
								}
							});
						}).catch(w);
					});
					return E(M, u), M;
				}
				function Ji(f, d) {
					var u = this;
					f = S(f);
					var y = new _(function(M, m) {
						u.ready().then(function() {
							ot(u._dbInfo, A, function(w, P) {
								if (w) return m(w);
								try {
									var G = P.objectStore(u._dbInfo.storeName).delete(f);
									P.oncomplete = function() {
										M();
									}, P.onerror = function() {
										m(G.error);
									}, P.onabort = function() {
										m(G.error ? G.error : G.transaction.error);
									};
								} catch (T) {
									m(T);
								}
							});
						}).catch(m);
					});
					return E(y, d), y;
				}
				function Zi(f) {
					var d = this, u = new _(function(y, M) {
						d.ready().then(function() {
							ot(d._dbInfo, A, function(m, w) {
								if (m) return M(m);
								try {
									var P = w.objectStore(d._dbInfo.storeName).clear();
									w.oncomplete = function() {
										y();
									}, w.onabort = w.onerror = function() {
										M(P.error ? P.error : P.transaction.error);
									};
								} catch (G) {
									M(G);
								}
							});
						}).catch(M);
					});
					return E(u, f), u;
				}
				function ts(f) {
					var d = this, u = new _(function(y, M) {
						d.ready().then(function() {
							ot(d._dbInfo, H, function(m, w) {
								if (m) return M(m);
								try {
									var P = w.objectStore(d._dbInfo.storeName).count();
									P.onsuccess = function() {
										y(P.result);
									}, P.onerror = function() {
										M(P.error);
									};
								} catch (G) {
									M(G);
								}
							});
						}).catch(M);
					});
					return E(u, f), u;
				}
				function es(f, d) {
					var u = this, y = new _(function(M, m) {
						if (f < 0) {
							M(null);
							return;
						}
						u.ready().then(function() {
							ot(u._dbInfo, H, function(w, P) {
								if (w) return m(w);
								try {
									var G = P.objectStore(u._dbInfo.storeName), T = !1, F = G.openKeyCursor();
									F.onsuccess = function() {
										var D = F.result;
										if (!D) {
											M(null);
											return;
										}
										f === 0 || T ? M(D.key) : (T = !0, D.advance(f));
									}, F.onerror = function() {
										m(F.error);
									};
								} catch (D) {
									m(D);
								}
							});
						}).catch(m);
					});
					return E(y, d), y;
				}
				function as(f) {
					var d = this, u = new _(function(y, M) {
						d.ready().then(function() {
							ot(d._dbInfo, H, function(m, w) {
								if (m) return M(m);
								try {
									var P = w.objectStore(d._dbInfo.storeName).openKeyCursor(), G = [];
									P.onsuccess = function() {
										var T = P.result;
										if (!T) {
											y(G);
											return;
										}
										G.push(T.key), T.continue();
									}, P.onerror = function() {
										M(P.error);
									};
								} catch (T) {
									M(T);
								}
							});
						}).catch(M);
					});
					return E(u, f), u;
				}
				function is(f, d) {
					d = b.apply(this, arguments);
					var u = this.config();
					f = typeof f != "function" && f || {}, f.name || (f.name = f.name || u.name, f.storeName = f.storeName || u.storeName);
					var y = this, M;
					if (!f.name) M = _.reject("Invalid arguments");
					else {
						var m = f.name === u.name && y._dbInfo.db ? _.resolve(y._dbInfo.db) : U(f).then(function(w) {
							var P = B[f.name], G = P.forages;
							P.db = w;
							for (var T = 0; T < G.length; T++) G[T]._dbInfo.db = w;
							return w;
						});
						f.storeName ? M = m.then(function(w) {
							if (w.objectStoreNames.contains(f.storeName)) {
								var P = w.version + 1;
								x(f);
								var G = B[f.name], T = G.forages;
								w.close();
								for (var F = 0; F < T.length; F++) {
									var D = T[F];
									D._dbInfo.db = null, D._dbInfo.version = P;
								}
								return new _(function(V, Z) {
									var X = c.open(f.name, P);
									X.onerror = function(mt) {
										X.result.close(), Z(mt);
									}, X.onupgradeneeded = function() {
										X.result.deleteObjectStore(f.storeName);
									}, X.onsuccess = function() {
										var mt = X.result;
										mt.close(), V(mt);
									};
								}).then(function(V) {
									G.db = V;
									for (var Z = 0; Z < T.length; Z++) {
										var X = T[Z];
										X._dbInfo.db = V, I(X._dbInfo);
									}
								}).catch(function(V) {
									throw (O(f, V) || _.resolve()).catch(function() {}), V;
								});
							}
						}) : M = m.then(function(w) {
							x(f);
							var P = B[f.name], G = P.forages;
							w.close();
							for (var T = 0; T < G.length; T++) {
								var F = G[T];
								F._dbInfo.db = null;
							}
							return new _(function(D, V) {
								var Z = c.deleteDatabase(f.name);
								Z.onerror = function() {
									var X = Z.result;
									X && X.close(), V(Z.error);
								}, Z.onblocked = function() {
									console.warn("dropInstance blocked for database \"" + f.name + "\" until all open connections are closed");
								}, Z.onsuccess = function() {
									var X = Z.result;
									X && X.close(), D(X);
								};
							}).then(function(D) {
								P.db = D;
								for (var V = 0; V < G.length; V++) I(G[V]._dbInfo);
							}).catch(function(D) {
								throw (O(f, D) || _.resolve()).catch(function() {}), D;
							});
						});
					}
					return E(M, d), M;
				}
				var ss = {
					_driver: "asyncStorage",
					_initStorage: Dt,
					_support: v(),
					iterate: gt,
					getItem: xt,
					setItem: Yi,
					removeItem: Ji,
					clear: Zi,
					length: ts,
					key: es,
					keys: as,
					dropInstance: is
				};
				function rs() {
					return typeof openDatabase == "function";
				}
				var Gt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ns = "~~local_forage_type~", Ga = /^~~local_forage_type~([^~]+)~/, we = "__lfsc__:", He = we.length, Ve = "arbf", Ke = "blob", Na = "si08", Ra = "ui08", Ia = "uic8", Ta = "si16", Ca = "si32", Oa = "ur16", La = "ui32", Ua = "fl32", Da = "fl64", Ba = He + Ve.length, Fa = Object.prototype.toString;
				function qa(f) {
					var d = f.length * .75, u = f.length, y, M = 0, m, w, P, G;
					f[f.length - 1] === "=" && (d--, f[f.length - 2] === "=" && d--);
					var T = new ArrayBuffer(d), F = new Uint8Array(T);
					for (y = 0; y < u; y += 4) m = Gt.indexOf(f[y]), w = Gt.indexOf(f[y + 1]), P = Gt.indexOf(f[y + 2]), G = Gt.indexOf(f[y + 3]), F[M++] = m << 2 | w >> 4, F[M++] = (w & 15) << 4 | P >> 2, F[M++] = (P & 3) << 6 | G & 63;
					return T;
				}
				function Xe(f) {
					for (var d = new Uint8Array(f), u = "", y = 0; y < d.length; y += 3) u += Gt[d[y] >> 2], u += Gt[(d[y] & 3) << 4 | d[y + 1] >> 4], u += Gt[(d[y + 1] & 15) << 2 | d[y + 2] >> 6], u += Gt[d[y + 2] & 63];
					return d.length % 3 === 2 ? u = u.substring(0, u.length - 1) + "=" : d.length % 3 === 1 && (u = u.substring(0, u.length - 2) + "=="), u;
				}
				function os(f, d) {
					var u = "";
					if (f && (u = Fa.call(f)), f && (u === "[object ArrayBuffer]" || f.buffer && Fa.call(f.buffer) === "[object ArrayBuffer]")) {
						var y, M = we;
						f instanceof ArrayBuffer ? (y = f, M += Ve) : (y = f.buffer, u === "[object Int8Array]" ? M += Na : u === "[object Uint8Array]" ? M += Ra : u === "[object Uint8ClampedArray]" ? M += Ia : u === "[object Int16Array]" ? M += Ta : u === "[object Uint16Array]" ? M += Oa : u === "[object Int32Array]" ? M += Ca : u === "[object Uint32Array]" ? M += La : u === "[object Float32Array]" ? M += Ua : u === "[object Float64Array]" ? M += Da : d(/* @__PURE__ */ new Error("Failed to get type for BinaryArray"))), d(M + Xe(y));
					} else if (u === "[object Blob]") {
						var m = new FileReader();
						m.onload = function() {
							var w = ns + f.type + "~" + Xe(this.result);
							d(we + Ke + w);
						}, m.readAsArrayBuffer(f);
					} else try {
						d(JSON.stringify(f));
					} catch (w) {
						console.error("Couldn't convert value into a JSON string: ", f), d(null, w);
					}
				}
				function hs(f) {
					if (f.substring(0, He) !== we) return JSON.parse(f);
					var d = f.substring(Ba), u = f.substring(He, Ba), y;
					if (u === Ke && Ga.test(d)) {
						var M = d.match(Ga);
						y = M[1], d = d.substring(M[0].length);
					}
					var m = qa(d);
					switch (u) {
						case Ve: return m;
						case Ke: return l([m], { type: y });
						case Na: return new Int8Array(m);
						case Ra: return new Uint8Array(m);
						case Ia: return new Uint8ClampedArray(m);
						case Ta: return new Int16Array(m);
						case Oa: return new Uint16Array(m);
						case Ca: return new Int32Array(m);
						case La: return new Uint32Array(m);
						case Ua: return new Float32Array(m);
						case Da: return new Float64Array(m);
						default: throw new Error("Unkown type: " + u);
					}
				}
				var Qe = {
					serialize: os,
					deserialize: hs,
					stringToBuffer: qa,
					bufferToString: Xe
				};
				function ka(f, d, u, y) {
					f.executeSql("CREATE TABLE IF NOT EXISTS " + d.storeName + " (id INTEGER PRIMARY KEY, key unique, value)", [], u, y);
				}
				function ls(f) {
					var d = this, u = { db: null };
					if (f) for (var y in f) u[y] = typeof f[y] != "string" ? f[y].toString() : f[y];
					var M = new _(function(m, w) {
						try {
							u.db = openDatabase(u.name, String(u.version), u.description, u.size);
						} catch (P) {
							return w(P);
						}
						u.db.transaction(function(P) {
							ka(P, u, function() {
								d._dbInfo = u, m();
							}, function(G, T) {
								w(T);
							});
						}, w);
					});
					return u.serializer = Qe, M;
				}
				function Nt(f, d, u, y, M, m) {
					f.executeSql(u, y, M, function(w, P) {
						P.code === P.SYNTAX_ERR ? w.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name = ?", [d.storeName], function(G, T) {
							T.rows.length ? m(G, P) : ka(G, d, function() {
								G.executeSql(u, y, M, m);
							}, m);
						}, m) : m(w, P);
					}, m);
				}
				function fs(f, d) {
					var u = this;
					f = S(f);
					var y = new _(function(M, m) {
						u.ready().then(function() {
							var w = u._dbInfo;
							w.db.transaction(function(P) {
								Nt(P, w, "SELECT * FROM " + w.storeName + " WHERE key = ? LIMIT 1", [f], function(G, T) {
									var F = T.rows.length ? T.rows.item(0).value : null;
									F && (F = w.serializer.deserialize(F)), M(F);
								}, function(G, T) {
									m(T);
								});
							});
						}).catch(m);
					});
					return E(y, d), y;
				}
				function cs(f, d) {
					var u = this, y = new _(function(M, m) {
						u.ready().then(function() {
							var w = u._dbInfo;
							w.db.transaction(function(P) {
								Nt(P, w, "SELECT * FROM " + w.storeName, [], function(G, T) {
									for (var F = T.rows, D = F.length, V = 0; V < D; V++) {
										var Z = F.item(V), X = Z.value;
										if (X && (X = w.serializer.deserialize(X)), X = f(X, Z.key, V + 1), X !== void 0) {
											M(X);
											return;
										}
									}
									M();
								}, function(G, T) {
									m(T);
								});
							});
						}).catch(m);
					});
					return E(y, d), y;
				}
				function $a(f, d, u, y) {
					var M = this;
					f = S(f);
					var m = new _(function(w, P) {
						M.ready().then(function() {
							d === void 0 && (d = null);
							var G = d, T = M._dbInfo;
							T.serializer.serialize(d, function(F, D) {
								D ? P(D) : T.db.transaction(function(V) {
									Nt(V, T, "INSERT OR REPLACE INTO " + T.storeName + " (key, value) VALUES (?, ?)", [f, F], function() {
										w(G);
									}, function(Z, X) {
										P(X);
									});
								}, function(V) {
									if (V.code === V.QUOTA_ERR) {
										if (y > 0) {
											w($a.apply(M, [
												f,
												G,
												u,
												y - 1
											]));
											return;
										}
										P(V);
									}
								});
							});
						}).catch(P);
					});
					return E(m, u), m;
				}
				function us(f, d, u) {
					return $a.apply(this, [
						f,
						d,
						u,
						1
					]);
				}
				function _s(f, d) {
					var u = this;
					f = S(f);
					var y = new _(function(M, m) {
						u.ready().then(function() {
							var w = u._dbInfo;
							w.db.transaction(function(P) {
								Nt(P, w, "DELETE FROM " + w.storeName + " WHERE key = ?", [f], function() {
									M();
								}, function(G, T) {
									m(T);
								});
							});
						}).catch(m);
					});
					return E(y, d), y;
				}
				function vs(f) {
					var d = this, u = new _(function(y, M) {
						d.ready().then(function() {
							var m = d._dbInfo;
							m.db.transaction(function(w) {
								Nt(w, m, "DELETE FROM " + m.storeName, [], function() {
									y();
								}, function(P, G) {
									M(G);
								});
							});
						}).catch(M);
					});
					return E(u, f), u;
				}
				function ds(f) {
					var d = this, u = new _(function(y, M) {
						d.ready().then(function() {
							var m = d._dbInfo;
							m.db.transaction(function(w) {
								Nt(w, m, "SELECT COUNT(key) as c FROM " + m.storeName, [], function(P, G) {
									y(G.rows.item(0).c);
								}, function(P, G) {
									M(G);
								});
							});
						}).catch(M);
					});
					return E(u, f), u;
				}
				function gs(f, d) {
					var u = this, y = new _(function(M, m) {
						u.ready().then(function() {
							var w = u._dbInfo;
							w.db.transaction(function(P) {
								Nt(P, w, "SELECT key FROM " + w.storeName + " WHERE id = ? LIMIT 1", [f + 1], function(G, T) {
									M(T.rows.length ? T.rows.item(0).key : null);
								}, function(G, T) {
									m(T);
								});
							});
						}).catch(m);
					});
					return E(y, d), y;
				}
				function ms(f) {
					var d = this, u = new _(function(y, M) {
						d.ready().then(function() {
							var m = d._dbInfo;
							m.db.transaction(function(w) {
								Nt(w, m, "SELECT key FROM " + m.storeName, [], function(P, G) {
									for (var T = [], F = 0; F < G.rows.length; F++) T.push(G.rows.item(F).key);
									y(T);
								}, function(P, G) {
									M(G);
								});
							});
						}).catch(M);
					});
					return E(u, f), u;
				}
				function ys(f) {
					return new _(function(d, u) {
						f.transaction(function(y) {
							y.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'", [], function(M, m) {
								for (var w = [], P = 0; P < m.rows.length; P++) w.push(m.rows.item(P).name);
								d({
									db: f,
									storeNames: w
								});
							}, function(M, m) {
								u(m);
							});
						}, function(y) {
							u(y);
						});
					});
				}
				function Ms(f, d) {
					d = b.apply(this, arguments);
					var u = this.config();
					f = typeof f != "function" && f || {}, f.name || (f.name = f.name || u.name, f.storeName = f.storeName || u.storeName);
					var y = this, M;
					return f.name ? M = new _(function(m) {
						var w;
						f.name === u.name ? w = y._dbInfo.db : w = openDatabase(f.name, "", "", 0), f.storeName ? m({
							db: w,
							storeNames: [f.storeName]
						}) : m(ys(w));
					}).then(function(m) {
						return new _(function(w, P) {
							m.db.transaction(function(G) {
								function T(Z) {
									return new _(function(X, mt) {
										G.executeSql("DROP TABLE IF EXISTS " + Z, [], function() {
											X();
										}, function(Pe, Zt) {
											mt(Zt);
										});
									});
								}
								for (var F = [], D = 0, V = m.storeNames.length; D < V; D++) F.push(T(m.storeNames[D]));
								_.all(F).then(function() {
									w();
								}).catch(function(Z) {
									P(Z);
								});
							}, function(G) {
								P(G);
							});
						});
					}) : M = _.reject("Invalid arguments"), E(M, d), M;
				}
				var Es = {
					_driver: "webSQLStorage",
					_initStorage: ls,
					_support: rs(),
					iterate: cs,
					getItem: fs,
					setItem: us,
					removeItem: _s,
					clear: vs,
					length: ds,
					key: gs,
					keys: ms,
					dropInstance: Ms
				};
				function Ss() {
					try {
						return typeof localStorage < "u" && "setItem" in localStorage && !!localStorage.setItem;
					} catch {
						return !1;
					}
				}
				function za(f, d) {
					var u = f.name + "/";
					return f.storeName !== d.storeName && (u += f.storeName + "/"), u;
				}
				function ws() {
					var f = "_localforage_support_test";
					try {
						return localStorage.setItem(f, !0), localStorage.removeItem(f), !1;
					} catch {
						return !0;
					}
				}
				function bs() {
					return !ws() || localStorage.length > 0;
				}
				function Ps(f) {
					var d = this, u = {};
					if (f) for (var y in f) u[y] = f[y];
					return u.keyPrefix = za(f, d._defaultConfig), bs() ? (d._dbInfo = u, u.serializer = Qe, _.resolve()) : _.reject();
				}
				function As(f) {
					var d = this, u = d.ready().then(function() {
						for (var y = d._dbInfo.keyPrefix, M = localStorage.length - 1; M >= 0; M--) {
							var m = localStorage.key(M);
							m.indexOf(y) === 0 && localStorage.removeItem(m);
						}
					});
					return E(u, f), u;
				}
				function ps(f, d) {
					var u = this;
					f = S(f);
					var y = u.ready().then(function() {
						var M = u._dbInfo, m = localStorage.getItem(M.keyPrefix + f);
						return m && (m = M.serializer.deserialize(m)), m;
					});
					return E(y, d), y;
				}
				function xs(f, d) {
					var u = this, y = u.ready().then(function() {
						for (var M = u._dbInfo, m = M.keyPrefix, w = m.length, P = localStorage.length, G = 1, T = 0; T < P; T++) {
							var F = localStorage.key(T);
							if (F.indexOf(m) === 0) {
								var D = localStorage.getItem(F);
								if (D && (D = M.serializer.deserialize(D)), D = f(D, F.substring(w), G++), D !== void 0) return D;
							}
						}
					});
					return E(y, d), y;
				}
				function Gs(f, d) {
					var u = this, y = u.ready().then(function() {
						var M = u._dbInfo, m;
						try {
							m = localStorage.key(f);
						} catch {
							m = null;
						}
						return m && (m = m.substring(M.keyPrefix.length)), m;
					});
					return E(y, d), y;
				}
				function Ns(f) {
					var d = this, u = d.ready().then(function() {
						for (var y = d._dbInfo, M = localStorage.length, m = [], w = 0; w < M; w++) {
							var P = localStorage.key(w);
							P.indexOf(y.keyPrefix) === 0 && m.push(P.substring(y.keyPrefix.length));
						}
						return m;
					});
					return E(u, f), u;
				}
				function Rs(f) {
					var d = this.keys().then(function(u) {
						return u.length;
					});
					return E(d, f), d;
				}
				function Is(f, d) {
					var u = this;
					f = S(f);
					var y = u.ready().then(function() {
						var M = u._dbInfo;
						localStorage.removeItem(M.keyPrefix + f);
					});
					return E(y, d), y;
				}
				function Ts(f, d, u) {
					var y = this;
					f = S(f);
					var M = y.ready().then(function() {
						d === void 0 && (d = null);
						var m = d;
						return new _(function(w, P) {
							var G = y._dbInfo;
							G.serializer.serialize(d, function(T, F) {
								if (F) P(F);
								else try {
									localStorage.setItem(G.keyPrefix + f, T), w(m);
								} catch (D) {
									(D.name === "QuotaExceededError" || D.name === "NS_ERROR_DOM_QUOTA_REACHED") && P(D), P(D);
								}
							});
						});
					});
					return E(M, u), M;
				}
				function Cs(f, d) {
					if (d = b.apply(this, arguments), f = typeof f != "function" && f || {}, !f.name) {
						var u = this.config();
						f.name = f.name || u.name, f.storeName = f.storeName || u.storeName;
					}
					var y = this, M;
					return f.name ? M = new _(function(m) {
						f.storeName ? m(za(f, y._defaultConfig)) : m(f.name + "/");
					}).then(function(m) {
						for (var w = localStorage.length - 1; w >= 0; w--) {
							var P = localStorage.key(w);
							P.indexOf(m) === 0 && localStorage.removeItem(P);
						}
					}) : M = _.reject("Invalid arguments"), E(M, d), M;
				}
				var Os = {
					_driver: "localStorageWrapper",
					_initStorage: Ps,
					_support: Ss(),
					iterate: xs,
					getItem: ps,
					setItem: Ts,
					removeItem: Is,
					clear: As,
					length: Rs,
					key: Gs,
					keys: Ns,
					dropInstance: Cs
				}, Ls = function(d, u) {
					return d === u || typeof d == "number" && typeof u == "number" && isNaN(d) && isNaN(u);
				}, Us = function(d, u) {
					for (var y = d.length, M = 0; M < y;) {
						if (Ls(d[M], u)) return !0;
						M++;
					}
					return !1;
				}, ja = Array.isArray || function(f) {
					return Object.prototype.toString.call(f) === "[object Array]";
				}, Jt = {}, Wa = {}, kt = {
					INDEXEDDB: ss,
					WEBSQL: Es,
					LOCALSTORAGE: Os
				}, Ds = [
					kt.INDEXEDDB._driver,
					kt.WEBSQL._driver,
					kt.LOCALSTORAGE._driver
				], be = ["dropInstance"], Ye = [
					"clear",
					"getItem",
					"iterate",
					"key",
					"keys",
					"length",
					"removeItem",
					"setItem"
				].concat(be), Bs = {
					description: "",
					driver: Ds.slice(),
					name: "localforage",
					size: 4980736,
					storeName: "keyvaluepairs",
					version: 1
				};
				function Fs(f, d) {
					f[d] = function() {
						var u = arguments;
						return f.ready().then(function() {
							return f[d].apply(f, u);
						});
					};
				}
				function Je() {
					for (var f = 1; f < arguments.length; f++) {
						var d = arguments[f];
						if (d) for (var u in d) d.hasOwnProperty(u) && (ja(d[u]) ? arguments[0][u] = d[u].slice() : arguments[0][u] = d[u]);
					}
					return arguments[0];
				}
				s.exports = new ((function() {
					function f(d) {
						n(this, f);
						for (var u in kt) if (kt.hasOwnProperty(u)) {
							var y = kt[u], M = y._driver;
							this[u] = M, Jt[M] || this.defineDriver(y);
						}
						this._defaultConfig = Je({}, Bs), this._config = Je({}, this._defaultConfig, d), this._driverSet = null, this._initDriver = null, this._ready = !1, this._dbInfo = null, this._wrapLibraryMethodsWithReady(), this.setDriver(this._config.driver).catch(function() {});
					}
					return f.prototype.config = function(u) {
						if ((typeof u > "u" ? "undefined" : o(u)) === "object") {
							if (this._ready) return /* @__PURE__ */ new Error("Can't call config() after localforage has been used.");
							for (var y in u) {
								if (y === "storeName" && (u[y] = u[y].replace(/\W/g, "_")), y === "version" && typeof u[y] != "number") return /* @__PURE__ */ new Error("Database version must be a number.");
								this._config[y] = u[y];
							}
							return "driver" in u && u.driver ? this.setDriver(this._config.driver) : !0;
						} else return typeof u == "string" ? this._config[u] : this._config;
					}, f.prototype.defineDriver = function(u, y, M) {
						var m = new _(function(w, P) {
							try {
								var G = u._driver, T = /* @__PURE__ */ new Error("Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver");
								if (!u._driver) {
									P(T);
									return;
								}
								for (var F = Ye.concat("_initStorage"), D = 0, V = F.length; D < V; D++) {
									var Z = F[D];
									if ((!Us(be, Z) || u[Z]) && typeof u[Z] != "function") {
										P(T);
										return;
									}
								}
								(function() {
									for (var Pe = function(ks) {
										return function() {
											var $s = /* @__PURE__ */ new Error("Method " + ks + " is not implemented by the current driver"), Ha = _.reject($s);
											return E(Ha, arguments[arguments.length - 1]), Ha;
										};
									}, Zt = 0, qs = be.length; Zt < qs; Zt++) {
										var Ze = be[Zt];
										u[Ze] || (u[Ze] = Pe(Ze));
									}
								})();
								var X = function(Pe) {
									Jt[G] && console.info("Redefining LocalForage driver: " + G), Jt[G] = u, Wa[G] = Pe, w();
								};
								"_support" in u ? u._support && typeof u._support == "function" ? u._support().then(X, P) : X(!!u._support) : X(!0);
							} catch (mt) {
								P(mt);
							}
						});
						return g(m, y, M), m;
					}, f.prototype.driver = function() {
						return this._driver || null;
					}, f.prototype.getDriver = function(u, y, M) {
						var m = Jt[u] ? _.resolve(Jt[u]) : _.reject(/* @__PURE__ */ new Error("Driver not found."));
						return g(m, y, M), m;
					}, f.prototype.getSerializer = function(u) {
						var y = _.resolve(Qe);
						return g(y, u), y;
					}, f.prototype.ready = function(u) {
						var y = this, M = y._driverSet.then(function() {
							return y._ready === null && (y._ready = y._initDriver()), y._ready;
						});
						return g(M, u, u), M;
					}, f.prototype.setDriver = function(u, y, M) {
						var m = this;
						ja(u) || (u = [u]);
						var w = this._getSupportedDrivers(u);
						function P() {
							m._config.driver = m.driver();
						}
						function G(D) {
							return m._extend(D), P(), m._ready = m._initStorage(m._config), m._ready;
						}
						function T(D) {
							return function() {
								var V = 0;
								function Z() {
									for (; V < D.length;) {
										var X = D[V];
										return V++, m._dbInfo = null, m._ready = null, m.getDriver(X).then(G).catch(Z);
									}
									P();
									var mt = /* @__PURE__ */ new Error("No available storage method found.");
									return m._driverSet = _.reject(mt), m._driverSet;
								}
								return Z();
							};
						}
						var F = this._driverSet !== null ? this._driverSet.catch(function() {
							return _.resolve();
						}) : _.resolve();
						return this._driverSet = F.then(function() {
							var D = w[0];
							return m._dbInfo = null, m._ready = null, m.getDriver(D).then(function(V) {
								m._driver = V._driver, P(), m._wrapLibraryMethodsWithReady(), m._initDriver = T(w);
							});
						}).catch(function() {
							P();
							var D = /* @__PURE__ */ new Error("No available storage method found.");
							return m._driverSet = _.reject(D), m._driverSet;
						}), g(this._driverSet, y, M), this._driverSet;
					}, f.prototype.supports = function(u) {
						return !!Wa[u];
					}, f.prototype._extend = function(u) {
						Je(this, u);
					}, f.prototype._getSupportedDrivers = function(u) {
						for (var y = [], M = 0, m = u.length; M < m; M++) {
							var w = u[M];
							this.supports(w) && y.push(w);
						}
						return y;
					}, f.prototype._wrapLibraryMethodsWithReady = function() {
						for (var u = 0, y = Ye.length; u < y; u++) Fs(this, Ye[u]);
					}, f.prototype.createInstance = function(u) {
						return new f(u);
					}, f;
				})())();
			}, { 3: 3 }]
		}, {}, [4])(4);
	});
}))());
new Headers();
const cr = Math.PI, ur = Math.PI * 2, _r = Math.PI / 2, vr = Math.PI / 3, dr = Math.PI / 4, gr = Math.PI / 6, mr = Math.PI * 3 / 2, yr = 1 / (Math.PI * 2);
-cr;
-ur;
-_r;
-vr;
-dr;
-gr;
-mr;
-yr;
Object.freeze({
	epsilon: 1e-6,
	polylabelPrecision: .5,
	polylabelMaxCells: 2e4,
	interiorSampleGrid: 18,
	minInteriorSampleGrid: 6
});
function Mr(t) {
	t("EPSG:4326", "+title=WGS 84 (long/lat) +proj=longlat +ellps=WGS84 +datum=WGS84 +units=degrees"), t("EPSG:4269", "+title=NAD83 (long/lat) +proj=longlat +a=6378137.0 +b=6356752.31414036 +ellps=GRS80 +datum=NAD83 +units=degrees"), t("EPSG:3857", "+title=WGS 84 / Pseudo-Mercator +proj=merc +a=6378137 +b=6378137 +lat_ts=0.0 +lon_0=0.0 +x_0=0.0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +no_defs");
	for (var e = 1; e <= 60; ++e) t("EPSG:" + (32600 + e), "+proj=utm +zone=" + e + " +datum=WGS84 +units=m"), t("EPSG:" + (32700 + e), "+proj=utm +zone=" + e + " +south +datum=WGS84 +units=m");
	t.WGS84 = t["EPSG:4326"], t["EPSG:3785"] = t["EPSG:3857"], t.GOOGLE = t["EPSG:3857"], t["EPSG:900913"] = t["EPSG:3857"], t["EPSG:102113"] = t["EPSG:3857"];
}
var Qa = 6378137, Er = 6356752.314, Ya = .0066943799901413165, re = 484813681109536e-20, p = Math.PI / 2, Sr = .16666666666666666, wr = .04722222222222222, br = .022156084656084655, Pi = 1e-10, ht = .017453292519943295, Xt = 57.29577951308232, Y = Math.PI / 4, ue = Math.PI * 2, nt = 3.14159265359, dt = {};
dt.greenwich = 0;
dt.lisbon = -9.131906111111;
dt.paris = 2.337229166667;
dt.bogota = -74.080916666667;
dt.madrid = -3.687938888889;
dt.rome = 12.452333333333;
dt.bern = 7.439583333333;
dt.jakarta = 106.807719444444;
dt.ferro = -17.666666666667;
dt.brussels = 4.367975;
dt.stockholm = 18.058277777778;
dt.athens = 23.7163375;
dt.oslo = 10.722916666667;
var Pr = {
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
}, Ja = /[\s_\-\/\(\)]/g;
function Ot(t, e) {
	if (t[e]) return t[e];
	for (var a = Object.keys(t), i = e.toLowerCase().replace(Ja, ""), s = -1, r, o; ++s < a.length;) if (r = a[s], o = r.toLowerCase().replace(Ja, ""), o === i) return t[r];
}
function ca(t) {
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
			e.lat0 = n * ht;
		},
		lat_1: function(n) {
			e.lat1 = n * ht;
		},
		lat_2: function(n) {
			e.lat2 = n * ht;
		},
		lat_ts: function(n) {
			e.lat_ts = n * ht;
		},
		lon_0: function(n) {
			e.long0 = n * ht;
		},
		lon_1: function(n) {
			e.long1 = n * ht;
		},
		lon_2: function(n) {
			e.long2 = n * ht;
		},
		alpha: function(n) {
			e.alpha = parseFloat(n) * ht;
		},
		gamma: function(n) {
			e.rectified_grid_angle = parseFloat(n) * ht;
		},
		lonc: function(n) {
			e.longc = n * ht;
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
			var h = Ot(Pr, n);
			h && (e.to_meter = h.to_meter);
		},
		from_greenwich: function(n) {
			e.from_greenwich = n * ht;
		},
		pm: function(n) {
			e.from_greenwich = (Ot(dt, n) || parseFloat(n)) * ht;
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
var Ai = class {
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
					const _ = t.find((E) => Array.isArray(E) && E[0] === "PRIMEM");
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
}, Ar = class extends Ai {
	static convert(t, e = {}) {
		return super.convert(t, e), e.coordinate_system && e.coordinate_system.subtype === "Cartesian" && delete e.coordinate_system, e.usage && delete e.usage, e;
	}
}, pr = class extends Ai {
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
function xr(t) {
	return t.find((e) => Array.isArray(e) && e[0] === "USAGE") ? "2019" : (t.find((e) => Array.isArray(e) && e[0] === "CS") || t[0] === "BOUNDCRS" || t[0] === "PROJCRS" || t[0], "2015");
}
function Gr(t) {
	return (xr(t) === "2019" ? pr : Ar).convert(t);
}
function Nr(t) {
	const e = t.toUpperCase();
	return e.includes("PROJCRS") || e.includes("GEOGCRS") || e.includes("BOUNDCRS") || e.includes("VERTCRS") || e.includes("LENGTHUNIT") || e.includes("ANGLEUNIT") || e.includes("SCALEUNIT") ? "WKT2" : (e.includes("PROJCS") || e.includes("GEOGCS") || e.includes("LOCAL_CS") || e.includes("VERT_CS") || e.includes("UNIT"), "WKT1");
}
var Rr = Or, _e = 1, pi = 2, xi = 3, De = 4, Gi = 5, ma = -1, Ir = /\s/, Tr = /[A-Za-z]/, Cr = /[A-Za-z84_]/, je = /[,\]]/, Ni = /[\d\.E\-\+]/;
function pt(t) {
	if (typeof t != "string") throw new Error("not a string");
	this.text = t.trim(), this.level = 0, this.place = 0, this.root = null, this.stack = [], this.currentObject = null, this.state = _e;
}
pt.prototype.readCharicter = function() {
	var t = this.text[this.place++];
	if (this.state !== De) for (; Ir.test(t);) {
		if (this.place >= this.text.length) return;
		t = this.text[this.place++];
	}
	switch (this.state) {
		case _e: return this.neutral(t);
		case pi: return this.keyword(t);
		case De: return this.quoted(t);
		case Gi: return this.afterquote(t);
		case xi: return this.number(t);
		case ma: return;
	}
};
pt.prototype.afterquote = function(t) {
	if (t === "\"") {
		this.word += "\"", this.state = De;
		return;
	}
	if (je.test(t)) {
		this.word = this.word.trim(), this.afterItem(t);
		return;
	}
	throw new Error(`havn't handled "` + t + "\" in afterquote yet, index " + this.place);
};
pt.prototype.afterItem = function(t) {
	if (t === ",") {
		this.word !== null && this.currentObject.push(this.word), this.word = null, this.state = _e;
		return;
	}
	if (t === "]") {
		this.level--, this.word !== null && (this.currentObject.push(this.word), this.word = null), this.state = _e, this.currentObject = this.stack.pop(), this.currentObject || (this.state = ma);
		return;
	}
};
pt.prototype.number = function(t) {
	if (Ni.test(t)) {
		this.word += t;
		return;
	}
	if (je.test(t)) {
		this.word = parseFloat(this.word), this.afterItem(t);
		return;
	}
	throw new Error(`havn't handled "` + t + "\" in number yet, index " + this.place);
};
pt.prototype.quoted = function(t) {
	if (t === "\"") {
		this.state = Gi;
		return;
	}
	this.word += t;
};
pt.prototype.keyword = function(t) {
	if (Cr.test(t)) {
		this.word += t;
		return;
	}
	if (t === "[") {
		var e = [];
		e.push(this.word), this.level++, this.root === null ? this.root = e : this.currentObject.push(e), this.stack.push(this.currentObject), this.currentObject = e, this.state = _e;
		return;
	}
	if (je.test(t)) {
		this.afterItem(t);
		return;
	}
	throw new Error(`havn't handled "` + t + "\" in keyword yet, index " + this.place);
};
pt.prototype.neutral = function(t) {
	if (Tr.test(t)) {
		this.word = t, this.state = pi;
		return;
	}
	if (t === "\"") {
		this.word = "", this.state = De;
		return;
	}
	if (Ni.test(t)) {
		this.word = t, this.state = xi;
		return;
	}
	if (je.test(t)) {
		this.afterItem(t);
		return;
	}
	throw new Error(`havn't handled "` + t + "\" in neutral yet, index " + this.place);
};
pt.prototype.output = function() {
	for (; this.place < this.text.length;) this.readCharicter();
	if (this.state === ma) return this.root;
	throw new Error("unable to parse string \"" + this.text + "\". State is " + this.state);
};
function Or(t) {
	return new pt(t).output();
}
function ia(t, e, a) {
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
			t[0] = ["name", t[0]], ia(e, a, t);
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
			t[0] = ["name", t[0]], ia(e, a, t), e[a].type = a;
			return;
		default:
			for (i = -1; ++i < t.length;) if (!Array.isArray(t[i])) return zt(t, e[a]);
			return ia(e, a, t);
	}
}
var Lr = .017453292519943295;
function Mt(t) {
	return t * Lr;
}
function Ri(t) {
	const e = (t.projName || "").toLowerCase().replace(/_/g, " ");
	!t.long0 && t.longc && (e === "albers conic equal area" || e === "lambert azimuthal equal area") && (t.long0 = t.longc), !t.lat_ts && t.lat1 && (e === "stereographic south pole" || e === "polar stereographic (variant b)") ? (t.lat0 = Mt(t.lat1 > 0 ? 90 : -90), t.lat_ts = t.lat1, delete t.lat1) : !t.lat_ts && t.lat0 && (e === "polar stereographic" || e === "polar stereographic (variant a)") && (t.lat_ts = t.lat0, t.lat0 = Mt(t.lat0 > 0 ? 90 : -90), delete t.lat1);
}
function Za(t) {
	let e = {
		units: null,
		to_meter: void 0
	};
	return typeof t == "string" ? (e.units = t.toLowerCase(), e.units === "metre" && (e.units = "meter"), e.units === "meter" && (e.to_meter = 1)) : t && t.name && (e.units = t.name.toLowerCase(), e.units === "metre" && (e.units = "meter"), e.to_meter = t.conversion_factor), e;
}
function ti(t) {
	return typeof t == "object" ? t.value * t.unit.conversion_factor : t;
}
function ei(t, e) {
	t.ellipsoid.radius ? (e.a = t.ellipsoid.radius, e.rf = 0) : (e.a = ti(t.ellipsoid.semi_major_axis), t.ellipsoid.inverse_flattening !== void 0 ? e.rf = t.ellipsoid.inverse_flattening : t.ellipsoid.semi_major_axis !== void 0 && t.ellipsoid.semi_minor_axis !== void 0 && (e.rf = e.a / (e.a - ti(t.ellipsoid.semi_minor_axis))));
}
function Be(t, e = {}) {
	return !t || typeof t != "object" ? t : t.type === "BoundCRS" ? (Be(t.source_crs, e), t.transformation && (t.transformation.method && t.transformation.method.name === "NTv2" ? e.nadgrids = t.transformation.parameters[0].value : e.datum_params = t.transformation.parameters.map((a) => a.value)), e) : (Object.keys(t).forEach((a) => {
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
				i.ellipsoid && (e.ellps = i.ellipsoid.name, ei(i, e)), i.prime_meridian && (e.from_greenwich = i.prime_meridian.longitude * Math.PI / 180);
				break;
			case "ellipsoid":
				e.ellps = i.name, ei(i, e);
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
						const { units: s, to_meter: r } = Za(i.unit);
						e.units = s, e.to_meter = r;
					} else if (i.axis[0] && i.axis[0].unit) {
						const { units: s, to_meter: r } = Za(i.axis[0].unit);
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
			case "base_crs": Be(i, e), e.datumCode = i.id ? i.id.authority + "_" + i.id.code : i.name;
		}
	}), e.latitude_of_false_origin !== void 0 && (e.lat0 = e.latitude_of_false_origin), e.longitude_of_false_origin !== void 0 && (e.long0 = e.longitude_of_false_origin), e.latitude_of_standard_parallel !== void 0 && (e.lat0 = e.latitude_of_standard_parallel, e.lat1 = e.latitude_of_standard_parallel), e.latitude_of_1st_standard_parallel !== void 0 && (e.lat1 = e.latitude_of_1st_standard_parallel), e.latitude_of_2nd_standard_parallel !== void 0 && (e.lat2 = e.latitude_of_2nd_standard_parallel), e.latitude_of_projection_centre !== void 0 && (e.lat0 = e.latitude_of_projection_centre), e.longitude_of_projection_centre !== void 0 && (e.longc = e.longitude_of_projection_centre), e.easting_at_false_origin !== void 0 && (e.x0 = e.easting_at_false_origin), e.northing_at_false_origin !== void 0 && (e.y0 = e.northing_at_false_origin), e.latitude_of_natural_origin !== void 0 && (e.lat0 = e.latitude_of_natural_origin), e.longitude_of_natural_origin !== void 0 && (e.long0 = e.longitude_of_natural_origin), e.longitude_of_origin !== void 0 && (e.long0 = e.longitude_of_origin), e.false_easting !== void 0 && (e.x0 = e.false_easting), e.easting_at_projection_centre && (e.x0 = e.easting_at_projection_centre), e.false_northing !== void 0 && (e.y0 = e.false_northing), e.northing_at_projection_centre && (e.y0 = e.northing_at_projection_centre), e.standard_parallel_1 !== void 0 && (e.lat1 = e.standard_parallel_1), e.standard_parallel_2 !== void 0 && (e.lat2 = e.standard_parallel_2), e.scale_factor_at_natural_origin !== void 0 && (e.k0 = e.scale_factor_at_natural_origin), e.scale_factor_at_projection_centre !== void 0 && (e.k0 = e.scale_factor_at_projection_centre), e.scale_factor_on_pseudo_standard_parallel !== void 0 && (e.k0 = e.scale_factor_on_pseudo_standard_parallel), e.azimuth !== void 0 && (e.alpha = e.azimuth), e.azimuth_at_projection_centre !== void 0 && (e.alpha = e.azimuth_at_projection_centre), e.angle_from_rectified_to_skew_grid && (e.rectified_grid_angle = e.angle_from_rectified_to_skew_grid), Ri(e), e);
}
var Ur = [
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
function Dr(t, e) {
	var a = e[0], i = e[1];
	!(a in t) && i in t && (t[a] = t[i], e.length === 3 && (t[a] = e[2](t[a])));
}
function Ii(t) {
	for (var e = Object.keys(t), a = 0, i = e.length; a < i; ++a) {
		var s = e[a];
		Ur.indexOf(s) !== -1 && Br(t[s]), typeof t[s] == "object" && Ii(t[s]);
	}
}
function Br(t) {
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
	t.type === "GEOGCS" && (o = t), o && (o.DATUM ? t.datumCode = o.DATUM.name.toLowerCase() : t.datumCode = o.name.toLowerCase(), t.datumCode.slice(0, 2) === "d_" && (t.datumCode = t.datumCode.slice(2)), t.datumCode === "new_zealand_1949" && (t.datumCode = "nzgd49"), (t.datumCode === "wgs_1984" || t.datumCode === "world_geodetic_system_1984") && (t.PROJECTION === "Mercator_Auxiliary_Sphere" && (t.sphere = !0), t.datumCode = "wgs84"), t.datumCode === "belge_1972" && (t.datumCode = "rnb72"), o.DATUM && o.DATUM.SPHEROID && (t.ellps = o.DATUM.SPHEROID.name.replace("_19", "").replace(/[Cc]larke\_18/, "clrk"), t.ellps.toLowerCase().slice(0, 13) === "international" && (t.ellps = "intl"), t.a = o.DATUM.SPHEROID.a, t.rf = parseFloat(o.DATUM.SPHEROID.rf, 10)), o.DATUM && o.DATUM.TOWGS84 && (t.datum_params = o.DATUM.TOWGS84), ~t.datumCode.indexOf("osgb_1936") && (t.datumCode = "osgb36"), ~t.datumCode.indexOf("osni_1952") && (t.datumCode = "osni52"), (~t.datumCode.indexOf("tm65") || ~t.datumCode.indexOf("geodetic_datum_of_1965")) && (t.datumCode = "ire65"), t.datumCode === "ch1903+" && (t.datumCode = "ch1903"), ~t.datumCode.indexOf("israel") && (t.datumCode = "isr93")), t.b && !isFinite(t.b) && (t.b = t.a), t.rectified_grid_angle && (t.rectified_grid_angle = Mt(t.rectified_grid_angle));
	function n(c) {
		return c * (t.to_meter || 1);
	}
	var h = function(c) {
		return Dr(t, c);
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
			Mt
		],
		["longitude_of_center", "Longitude_Of_Center"],
		["longitude_of_center", "Longitude_of_center"],
		[
			"longc",
			"longitude_of_center",
			Mt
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
			Mt
		],
		[
			"lat0",
			"latitude_of_origin",
			Mt
		],
		[
			"lat0",
			"standard_parallel_1",
			Mt
		],
		[
			"lat1",
			"standard_parallel_1",
			Mt
		],
		[
			"lat2",
			"standard_parallel_2",
			Mt
		],
		["azimuth", "Azimuth"],
		[
			"alpha",
			"azimuth",
			Mt
		],
		["srsCode", "name"]
	].forEach(h), Ri(t);
}
function ua(t) {
	if (typeof t == "object") return Be(t);
	const e = Nr(t);
	var a = Rr(t);
	if (e === "WKT2") return Be(Gr(a));
	var i = a[0], s = {};
	return zt(a, s), Ii(s), s[i];
}
function ct(t) {
	var e = this;
	if (arguments.length === 2) {
		var a = arguments[1];
		typeof a == "string" ? a.charAt(0) === "+" ? ct[t] = ca(arguments[1]) : ct[t] = ua(arguments[1]) : ct[t] = a;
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
Mr(ct);
function Fr(t) {
	return typeof t == "string";
}
function qr(t) {
	return t in ct;
}
function kr(t) {
	return t.indexOf("+") !== 0 && t.indexOf("[") !== -1 || typeof t == "object" && !("srsCode" in t);
}
var $r = [
	"3857",
	"900913",
	"3785",
	"102113"
];
function zr(t) {
	var e = Ot(t, "authority");
	if (e) {
		var a = Ot(e, "epsg");
		return a && $r.indexOf(a) > -1;
	}
}
function jr(t) {
	var e = Ot(t, "extension");
	if (e) return Ot(e, "proj4");
}
function Wr(t) {
	return t[0] === "+";
}
function Hr(t) {
	if (Fr(t)) {
		if (qr(t)) return ct[t];
		if (kr(t)) {
			var e = ua(t);
			if (zr(e)) return ct["EPSG:3857"];
			var a = jr(e);
			return a ? ca(a) : e;
		}
		if (Wr(t)) return ca(t);
	} else return "projName" in t ? t : ua(t);
}
function ai(t, e) {
	t = t || {};
	var a, i;
	if (!e) return t;
	for (i in e) a = e[i], a !== void 0 && (t[i] = a);
	return t;
}
function Pt(t, e, a) {
	var i = t * e;
	return a / Math.sqrt(1 - i * i);
}
function ge(t) {
	return t < 0 ? -1 : 1;
}
function L(t) {
	return Math.abs(t) <= 3.14159265359 ? t : t - ge(t) * ue;
}
function St(t, e, a) {
	var i = t * a, s = .5 * t;
	return i = Math.pow((1 - i) / (1 + i), s), Math.tan(.5 * (p - e)) / i;
}
function ve(t, e) {
	for (var a = .5 * t, i, s, r = p - 2 * Math.atan(e), o = 0; o <= 15; o++) if (i = t * Math.sin(r), s = p - 2 * Math.atan(e * Math.pow((1 - i) / (1 + i), a)) - r, r += s, Math.abs(s) <= 1e-10) return r;
	return -9999;
}
function Vr() {
	var t = this.b / this.a;
	this.es = 1 - t * t, "x0" in this || (this.x0 = 0), "y0" in this || (this.y0 = 0), this.e = Math.sqrt(this.es), this.lat_ts ? this.sphere ? this.k0 = Math.cos(this.lat_ts) : this.k0 = Pt(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) : this.k0 || (this.k ? this.k0 = this.k : this.k0 = 1);
}
function Kr(t) {
	var e = t.x, a = t.y;
	if (a * 57.29577951308232 > 90 && a * 57.29577951308232 < -90 && e * 57.29577951308232 > 180 && e * 57.29577951308232 < -180) return null;
	var i, s;
	if (Math.abs(Math.abs(a) - p) <= 1e-10) return null;
	if (this.sphere) i = this.x0 + this.a * this.k0 * L(e - this.long0), s = this.y0 + this.a * this.k0 * Math.log(Math.tan(Y + .5 * a));
	else {
		var r = Math.sin(a), o = St(this.e, a, r);
		i = this.x0 + this.a * this.k0 * L(e - this.long0), s = this.y0 - this.a * this.k0 * Math.log(o);
	}
	return t.x = i, t.y = s, t;
}
function Xr(t) {
	var e = t.x - this.x0, a = t.y - this.y0, i, s;
	if (this.sphere) s = p - 2 * Math.atan(Math.exp(-a / (this.a * this.k0)));
	else {
		var r = Math.exp(-a / (this.a * this.k0));
		if (s = ve(this.e, r), s === -9999) return null;
	}
	return i = L(this.long0 + e / (this.a * this.k0)), t.x = i, t.y = s, t;
}
function Jr() {}
function ii(t) {
	return t;
}
var en = [{
	init: Vr,
	forward: Kr,
	inverse: Xr,
	names: [
		"Mercator",
		"Popular Visualisation Pseudo Mercator",
		"Mercator_1SP",
		"Mercator_Auxiliary_Sphere",
		"Mercator_Variant_A",
		"merc"
	]
}, {
	init: Jr,
	forward: ii,
	inverse: ii,
	names: ["longlat", "identity"]
}], Ft = {}, jt = [];
function Ti(t, e) {
	var a = jt.length;
	return t.names ? (jt[a] = t, t.names.forEach(function(i) {
		Ft[i.toLowerCase()] = a;
	}), this) : (console.log(e), !0);
}
function Ci(t) {
	return t.replace(/[-\(\)\s]+/g, " ").trim().replace(/ /g, "_");
}
function an(t) {
	if (!t) return !1;
	var e = t.toLowerCase();
	if (typeof Ft[e] < "u" && jt[Ft[e]] || (e = Ci(e), e in Ft && jt[Ft[e]])) return jt[Ft[e]];
}
function sn() {
	en.forEach(Ti);
}
var rn = {
	start: sn,
	add: Ti,
	get: an
}, Oi = {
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
const nn = Oi.WGS84;
function on(t, e, a, i) {
	var s = t * t, r = e * e, o = (s - r) / s, n = 0;
	i ? (t *= 1 - o * (Sr + o * (wr + o * br)), s = t * t, o = 0) : n = Math.sqrt(o);
	var h = (s - r) / r;
	return {
		es: o,
		e: n,
		ep2: h
	};
}
function hn(t, e, a, i, s) {
	if (!t) {
		var r = Ot(Oi, i);
		r || (r = nn), t = r.a, e = r.b, a = r.rf;
	}
	return a && !e && (e = (1 - 1 / a) * t), (a === 0 || Math.abs(t - e) < 1e-10) && (s = !0, e = t), {
		a: t,
		b: e,
		rf: a,
		sphere: s
	};
}
var Ie = {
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
for (var ln in Ie) {
	var sa = Ie[ln];
	sa.datumName && (Ie[sa.datumName] = sa);
}
function fn(t, e, a, i, s, r, o) {
	var n = {};
	return t === void 0 || t === "none" ? n.datum_type = 5 : n.datum_type = 4, e && (n.datum_params = e.map(parseFloat), (n.datum_params[0] !== 0 || n.datum_params[1] !== 0 || n.datum_params[2] !== 0) && (n.datum_type = 1), n.datum_params.length > 3 && (n.datum_params[3] !== 0 || n.datum_params[4] !== 0 || n.datum_params[5] !== 0 || n.datum_params[6] !== 0) && (n.datum_type = 2, n.datum_params[3] *= re, n.datum_params[4] *= re, n.datum_params[5] *= re, n.datum_params[6] = n.datum_params[6] / 1e6 + 1)), o && (n.datum_type = 3, n.grids = o), n.a = a, n.b = i, n.es = s, n.ep2 = r, n;
}
var ya = {};
function cn(t, e, a) {
	return e instanceof ArrayBuffer ? un(t, e, a) : { ready: _n(t, e) };
}
function un(t, e, a) {
	var i = !0;
	a !== void 0 && a.includeErrorFields === !1 && (i = !1);
	var s = new DataView(e), r = gn(s), o = mn(s, r), n = {
		header: o,
		subgrids: yn(s, o, r, i)
	};
	return ya[t] = n, n;
}
async function _n(t, e) {
	for (var a = [], i = await e.getImageCount(), s = i - 1; s >= 0; s--) {
		var r = await e.getImage(s), o = await r.readRasters(), n = [r.getWidth(), r.getHeight()], h = r.getBoundingBox().map(si), c = [r.fileDirectory.ModelPixelScale[0], r.fileDirectory.ModelPixelScale[1]].map(si), v = h[0] + (n[0] - 1) * c[0], l = h[3] - (n[1] - 1) * c[1], _ = o[0], E = o[1], g = [];
		for (let R = n[1] - 1; R >= 0; R--) for (let N = n[0] - 1; N >= 0; N--) {
			var S = R * n[0] + N;
			g.push([-Tt(E[S]), Tt(_[S])]);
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
	return ya[t] = b, b;
}
function vn(t) {
	return t === void 0 ? null : t.split(",").map(dn);
}
function dn(t) {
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
		grid: ya[t] || null,
		isNull: !1
	};
}
function si(t) {
	return t * Math.PI / 180;
}
function Tt(t) {
	return t / 3600 * Math.PI / 180;
}
function gn(t) {
	var e = t.getInt32(8, !1);
	return e === 11 ? !1 : (e = t.getInt32(8, !0), e !== 11 && console.warn("Failed to detect nadgrid endian-ness, defaulting to little-endian"), !0);
}
function mn(t, e) {
	return {
		nFields: t.getInt32(8, e),
		nSubgridFields: t.getInt32(24, e),
		nSubgrids: t.getInt32(40, e),
		shiftType: _a(t, 56, 64).trim(),
		fromSemiMajorAxis: t.getFloat64(120, e),
		fromSemiMinorAxis: t.getFloat64(136, e),
		toSemiMajorAxis: t.getFloat64(152, e),
		toSemiMinorAxis: t.getFloat64(168, e)
	};
}
function _a(t, e, a) {
	return String.fromCharCode.apply(null, new Uint8Array(t.buffer.slice(e, a)));
}
function yn(t, e, a, i) {
	for (var s = 176, r = [], o = 0; o < e.nSubgrids; o++) {
		var n = En(t, s, a), h = Sn(t, s, n, a, i), c = Math.round(1 + (n.upperLongitude - n.lowerLongitude) / n.longitudeInterval), v = Math.round(1 + (n.upperLatitude - n.lowerLatitude) / n.latitudeInterval);
		r.push({
			ll: [Tt(n.lowerLongitude), Tt(n.lowerLatitude)],
			del: [Tt(n.longitudeInterval), Tt(n.latitudeInterval)],
			lim: [c, v],
			count: n.gridNodeCount,
			cvs: Mn(h)
		});
		var l = 16;
		i === !1 && (l = 8), s += 176 + n.gridNodeCount * l;
	}
	return r;
}
function Mn(t) {
	return t.map(function(e) {
		return [Tt(e.longitudeShift), Tt(e.latitudeShift)];
	});
}
function En(t, e, a) {
	return {
		name: _a(t, e + 8, e + 16).trim(),
		parent: _a(t, e + 24, e + 24 + 8).trim(),
		lowerLatitude: t.getFloat64(e + 72, a),
		upperLatitude: t.getFloat64(e + 88, a),
		lowerLongitude: t.getFloat64(e + 104, a),
		upperLongitude: t.getFloat64(e + 120, a),
		latitudeInterval: t.getFloat64(e + 136, a),
		longitudeInterval: t.getFloat64(e + 152, a),
		gridNodeCount: t.getInt32(e + 168, a)
	};
}
function Sn(t, e, a, i, s) {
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
function wt(t, e) {
	if (!(this instanceof wt)) return new wt(t);
	this.forward = null, this.inverse = null, this.name, this.title, e = e || function(c) {
		if (c) throw c;
	};
	var a = Hr(t);
	if (typeof a != "object") {
		e("Could not parse to valid json: " + t);
		return;
	}
	var i = wt.projections.get(a.projName);
	if (!i) {
		e("Could not get projection name from: " + t);
		return;
	}
	if (a.datumCode && a.datumCode !== "none") {
		var s = Ot(Ie, a.datumCode);
		s && (a.datum_params = a.datum_params || (s.towgs84 ? s.towgs84.split(",") : null), a.ellps = s.ellipse, a.datumName = s.datumName ? s.datumName : a.datumCode);
	}
	a.k0 = a.k0 || 1, a.axis = a.axis || "enu", a.ellps = a.ellps || "wgs84", a.lat1 = a.lat1 || a.lat0;
	var r = hn(a.a, a.b, a.rf, a.ellps, a.sphere), o = on(r.a, r.b, r.rf, a.R_A), n = vn(a.nadgrids), h = a.datum || fn(a.datumCode, a.datum_params, r.a, r.b, o.es, o.ep2, n);
	ai(this, a), ai(this, i), this.a = r.a, this.b = r.b, this.rf = r.rf, this.sphere = r.sphere, this.es = o.es, this.e = o.e, this.ep2 = o.ep2, this.datum = h, "init" in this && typeof this.init == "function" && this.init(), e(null, this);
}
wt.projections = rn;
wt.projections.start();
function wn(t, e) {
	return t.datum_type !== e.datum_type || t.a !== e.a || Math.abs(t.es - e.es) > 5e-11 ? !1 : t.datum_type === 1 ? t.datum_params[0] === e.datum_params[0] && t.datum_params[1] === e.datum_params[1] && t.datum_params[2] === e.datum_params[2] : t.datum_type === 2 ? t.datum_params[0] === e.datum_params[0] && t.datum_params[1] === e.datum_params[1] && t.datum_params[2] === e.datum_params[2] && t.datum_params[3] === e.datum_params[3] && t.datum_params[4] === e.datum_params[4] && t.datum_params[5] === e.datum_params[5] && t.datum_params[6] === e.datum_params[6] : !0;
}
function Li(t, e, a) {
	var i = t.x, s = t.y, r = t.z ? t.z : 0, o, n, h, c;
	if (s < -p && s > -1.001 * p) s = -p;
	else if (s > p && s < 1.001 * p) s = p;
	else {
		if (s < -p) return {
			x: -1 / 0,
			y: -1 / 0,
			z: t.z
		};
		if (s > p) return {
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
function Ui(t, e, a, i) {
	var s = 1e-12, r = s * s, o = 30, n, h, c, v, l, _, E, g, S, b, R, N, B, W = t.x, H = t.y, A = t.z ? t.z : 0, q, k, $;
	if (n = Math.sqrt(W * W + H * H), h = Math.sqrt(W * W + H * H + A * A), n / a < s) {
		if (q = 0, h / a < s) return k = p, $ = -i, {
			x: t.x,
			y: t.y,
			z: t.z
		};
	} else q = Math.atan2(H, W);
	c = A / h, v = n / h, l = 1 / Math.sqrt(1 - e * (2 - e) * v * v), g = v * (1 - e) * l, S = c * l, B = 0;
	do
		B++, E = a / Math.sqrt(1 - e * S * S), $ = n * g + A * S - E * (1 - e * S * S), _ = e * E / (E + $), l = 1 / Math.sqrt(1 - _ * (2 - _) * v * v), b = v * (1 - _) * l, R = c * l, N = R * g - b * S, g = b, S = R;
	while (N * N > r && B < o);
	return k = Math.atan(R / Math.abs(b)), {
		x: q,
		y: k,
		z: $
	};
}
function bn(t, e, a) {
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
function Pn(t, e, a) {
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
function Ge(t) {
	return t === 1 || t === 2;
}
function An(t, e, a) {
	if (wn(t, e) || t.datum_type === 5 || e.datum_type === 5) return a;
	var i = t.a, s = t.es;
	if (t.datum_type === 3) {
		if (ri(t, !1, a) !== 0) return;
		i = Qa, s = Ya;
	}
	var r = e.a, o = e.b, n = e.es;
	if (e.datum_type === 3 && (r = Qa, o = Er, n = Ya), s === n && i === r && !Ge(t.datum_type) && !Ge(e.datum_type)) return a;
	if (a = Li(a, s, i), Ge(t.datum_type) && (a = bn(a, t.datum_type, t.datum_params)), Ge(e.datum_type) && (a = Pn(a, e.datum_type, e.datum_params)), a = Ui(a, n, r, o), !(e.datum_type === 3 && ri(e, !0, a) !== 0)) return a;
}
function ri(t, e, a) {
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
			var l = h[c], _ = (Math.abs(l.del[1]) + Math.abs(l.del[0])) / 1e4, E = l.ll[0] - _, g = l.ll[1] - _, S = l.ll[0] + (l.lim[0] - 1) * l.del[0] + _, b = l.ll[1] + (l.lim[1] - 1) * l.del[1] + _;
			if (!(g > i.y || E > i.x || b < i.y || S < i.x) && (s = pn(i, e, l), !isNaN(s.x))) break t;
		}
	}
	return isNaN(s.x) ? (console.log("Failed to find a grid shift table for location '" + -i.x * Xt + " " + i.y * Xt + " tried: '" + r + "'"), -1) : (a.x = -s.x, a.y = s.y, 0);
}
function pn(t, e, a) {
	var i = {
		x: NaN,
		y: NaN
	};
	if (isNaN(t.x)) return i;
	var s = {
		x: t.x,
		y: t.y
	};
	s.x -= a.ll[0], s.y -= a.ll[1], s.x = L(s.x - Math.PI) + Math.PI;
	var r = ni(s, a);
	if (e) {
		if (isNaN(r.x)) return i;
		r.x = s.x - r.x, r.y = s.y - r.y;
		var o = 9, n = 1e-12, h, c;
		do {
			if (c = ni(r, a), isNaN(c.x)) {
				console.log("Inverse grid shift iteration failed, presumably at grid edge.  Using first approximation.");
				break;
			}
			h = {
				x: s.x - (c.x + r.x),
				y: s.y - (c.y + r.y)
			}, r.x += h.x, r.y += h.y;
		} while (o-- && Math.abs(h.x) > n && Math.abs(h.y) > n);
		if (o < 0) return console.log("Inverse grid shift iterator failed to converge."), i;
		i.x = L(r.x + a.ll[0]), i.y = r.y + a.ll[1];
	} else isNaN(r.x) || (i.x = t.x + r.x, i.y = t.y + r.y);
	return i;
}
function ni(t, e) {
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
	}, l = s.x * s.y, _ = s.x * (1 - s.y), E = (1 - s.x) * (1 - s.y), g = (1 - s.x) * s.y;
	return r.x = E * n.x + _ * h.x + g * v.x + l * c.x, r.y = E * n.y + _ * h.y + g * v.y + l * c.y, r;
}
function oi(t, e, a) {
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
function Di(t) {
	var e = {
		x: t[0],
		y: t[1]
	};
	return t.length > 2 && (e.z = t[2]), t.length > 3 && (e.m = t[3]), e;
}
function xn(t) {
	hi(t.x), hi(t.y);
}
function hi(t) {
	if (typeof Number.isFinite == "function") {
		if (Number.isFinite(t)) return;
		throw new TypeError("coordinates must be finite numbers");
	}
	if (typeof t != "number" || t !== t || !isFinite(t)) throw new TypeError("coordinates must be finite numbers");
}
function Gn(t, e) {
	return (t.datum.datum_type === 1 || t.datum.datum_type === 2 || t.datum.datum_type === 3) && e.datumCode !== "WGS84" || (e.datum.datum_type === 1 || e.datum.datum_type === 2 || e.datum.datum_type === 3) && t.datumCode !== "WGS84";
}
function Fe(t, e, a, i) {
	var s;
	Array.isArray(a) ? a = Di(a) : a = {
		x: a.x,
		y: a.y,
		z: a.z,
		m: a.m
	};
	var r = a.z !== void 0;
	if (xn(a), t.datum && e.datum && Gn(t, e) && (s = new wt("WGS84"), a = Fe(t, s, a, i), t = s), i && t.axis !== "enu" && (a = oi(t, !1, a)), t.projName === "longlat") a = {
		x: a.x * ht,
		y: a.y * ht,
		z: a.z || 0
	};
	else if (t.to_meter && (a = {
		x: a.x * t.to_meter,
		y: a.y * t.to_meter,
		z: a.z || 0
	}), a = t.inverse(a), !a) return;
	if (t.from_greenwich && (a.x += t.from_greenwich), a = An(t.datum, e.datum, a), !!a) return a = a, e.from_greenwich && (a = {
		x: a.x - e.from_greenwich,
		y: a.y,
		z: a.z || 0
	}), e.projName === "longlat" ? a = {
		x: a.x * Xt,
		y: a.y * Xt,
		z: a.z || 0
	} : (a = e.forward(a), e.to_meter && (a = {
		x: a.x / e.to_meter,
		y: a.y / e.to_meter,
		z: a.z || 0
	})), i && e.axis !== "enu" ? oi(e, !0, a) : (a && !r && delete a.z, a);
}
var li = wt("WGS84");
function ra(t, e, a, i) {
	var s, r, o;
	return Array.isArray(a) ? (s = Fe(t, e, a, i) || {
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
	].concat(a.slice(3)) : [s.x, s.y].concat(a.slice(2)) : [s.x, s.y]) : (r = Fe(t, e, a, i), o = Object.keys(a), o.length === 2 || o.forEach(function(n) {
		if (typeof t.name < "u" && t.name === "geocent" || typeof e.name < "u" && e.name === "geocent") {
			if (n === "x" || n === "y" || n === "z") return;
		} else if (n === "x" || n === "y") return;
		r[n] = a[n];
	}), r);
}
function Ne(t) {
	return t instanceof wt ? t : typeof t == "object" && "oProj" in t ? t.oProj : wt(t);
}
function Nn(t, e, a) {
	var i, s, r = !1, o;
	return typeof e > "u" ? (s = Ne(t), i = li, r = !0) : (typeof e.x < "u" || Array.isArray(e)) && (a = e, s = Ne(t), i = li, r = !0), i || (i = Ne(t)), s || (s = Ne(e)), a ? ra(i, s, a) : (o = {
		forward: function(n, h) {
			return ra(i, s, n, h);
		},
		inverse: function(n, h) {
			return ra(s, i, n, h);
		}
	}, r && (o.oProj = s), o);
}
var fi = 6, Bi = "AJSAJS", Fi = "AFAFAF", Wt = 65, _t = 73, yt = 79, ee = 86, ae = 90, Rn = {
	forward: qi,
	inverse: In,
	toPoint: ki
};
function qi(t, e) {
	return e = e || 5, On(Tn({
		lat: t[1],
		lon: t[0]
	}), e);
}
function In(t) {
	var e = Ma(zi(t.toUpperCase()));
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
function ki(t) {
	var e = Ma(zi(t.toUpperCase()));
	return e.lat && e.lon ? [e.lon, e.lat] : [(e.left + e.right) / 2, (e.top + e.bottom) / 2];
}
function na(t) {
	return t * (Math.PI / 180);
}
function ci(t) {
	return 180 * (t / Math.PI);
}
function Tn(t) {
	var e = t.lat, a = t.lon, i = 6378137, s = .00669438, r = .9996, o, n, h, c, v, l, _, E = na(e), g = na(a), S, b = Math.floor((a + 180) / 6) + 1;
	a === 180 && (b = 60), e >= 56 && e < 64 && a >= 3 && a < 12 && (b = 32), e >= 72 && e < 84 && (a >= 0 && a < 9 ? b = 31 : a >= 9 && a < 21 ? b = 33 : a >= 21 && a < 33 ? b = 35 : a >= 33 && a < 42 && (b = 37)), o = (b - 1) * 6 - 180 + 3, S = na(o), n = s / (1 - s), h = i / Math.sqrt(1 - s * Math.sin(E) * Math.sin(E)), c = Math.tan(E) * Math.tan(E), v = n * Math.cos(E) * Math.cos(E), l = Math.cos(E) * (g - S), _ = i * ((1 - s / 4 - 3 * s * s / 64 - 5 * s * s * s / 256) * E - (3 * s / 8 + 3 * s * s / 32 + 45 * s * s * s / 1024) * Math.sin(2 * E) + (15 * s * s / 256 + 45 * s * s * s / 1024) * Math.sin(4 * E) - 35 * s * s * s / 3072 * Math.sin(6 * E));
	var R = r * h * (l + (1 - c + v) * l * l * l / 6 + (5 - 18 * c + c * c + 72 * v - 58 * n) * l * l * l * l * l / 120) + 5e5, N = r * (_ + h * Math.tan(E) * (l * l / 2 + (5 - c + 9 * v + 4 * v * v) * l * l * l * l / 24 + (61 - 58 * c + c * c + 600 * v - 330 * n) * l * l * l * l * l * l / 720));
	return e < 0 && (N += 1e7), {
		northing: Math.round(N),
		easting: Math.round(R),
		zoneNumber: b,
		zoneLetter: Cn(e)
	};
}
function Ma(t) {
	var e = t.northing, a = t.easting, i = t.zoneLetter, s = t.zoneNumber;
	if (s < 0 || s > 60) return null;
	var r = .9996, o = 6378137, n = .00669438, h, c = (1 - Math.sqrt(1 - n)) / (1 + Math.sqrt(1 - n)), v, l, _, E, g, S, b, R, N, B = a - 5e5, W = e;
	i < "N" && (W -= 1e7), b = (s - 1) * 6 - 180 + 3, h = n / (1 - n), S = W / r, R = S / (o * (1 - n / 4 - 3 * n * n / 64 - 5 * n * n * n / 256)), N = R + (3 * c / 2 - 27 * c * c * c / 32) * Math.sin(2 * R) + (21 * c * c / 16 - 55 * c * c * c * c / 32) * Math.sin(4 * R) + 151 * c * c * c / 96 * Math.sin(6 * R), v = o / Math.sqrt(1 - n * Math.sin(N) * Math.sin(N)), l = Math.tan(N) * Math.tan(N), _ = h * Math.cos(N) * Math.cos(N), E = o * (1 - n) / Math.pow(1 - n * Math.sin(N) * Math.sin(N), 1.5), g = B / (v * r);
	var H = N - v * Math.tan(N) / E * (g * g / 2 - (5 + 3 * l + 10 * _ - 4 * _ * _ - 9 * h) * g * g * g * g / 24 + (61 + 90 * l + 298 * _ + 45 * l * l - 252 * h - 3 * _ * _) * g * g * g * g * g * g / 720);
	H = ci(H);
	var A = (g - (1 + 2 * l + _) * g * g * g / 6 + (5 - 2 * _ + 28 * l - 3 * _ * _ + 8 * h + 24 * l * l) * g * g * g * g * g / 120) / Math.cos(N);
	A = b + ci(A);
	var q;
	if (t.accuracy) {
		var k = Ma({
			northing: t.northing + t.accuracy,
			easting: t.easting + t.accuracy,
			zoneLetter: t.zoneLetter,
			zoneNumber: t.zoneNumber
		});
		q = {
			top: k.lat,
			right: k.lon,
			bottom: H,
			left: A
		};
	} else q = {
		lat: H,
		lon: A
	};
	return q;
}
function Cn(t) {
	var e = "Z";
	return 84 >= t && t >= 72 ? e = "X" : 72 > t && t >= 64 ? e = "W" : 64 > t && t >= 56 ? e = "V" : 56 > t && t >= 48 ? e = "U" : 48 > t && t >= 40 ? e = "T" : 40 > t && t >= 32 ? e = "S" : 32 > t && t >= 24 ? e = "R" : 24 > t && t >= 16 ? e = "Q" : 16 > t && t >= 8 ? e = "P" : 8 > t && t >= 0 ? e = "N" : 0 > t && t >= -8 ? e = "M" : -8 > t && t >= -16 ? e = "L" : -16 > t && t >= -24 ? e = "K" : -24 > t && t >= -32 ? e = "J" : -32 > t && t >= -40 ? e = "H" : -40 > t && t >= -48 ? e = "G" : -48 > t && t >= -56 ? e = "F" : -56 > t && t >= -64 ? e = "E" : -64 > t && t >= -72 ? e = "D" : -72 > t && t >= -80 && (e = "C"), e;
}
function On(t, e) {
	var a = "00000" + t.easting, i = "00000" + t.northing;
	return t.zoneNumber + t.zoneLetter + Ln(t.easting, t.northing, t.zoneNumber) + a.substr(a.length - 5, e) + i.substr(i.length - 5, e);
}
function Ln(t, e, a) {
	var i = $i(a);
	return Un(Math.floor(t / 1e5), Math.floor(e / 1e5) % 20, i);
}
function $i(t) {
	var e = t % fi;
	return e === 0 && (e = fi), e;
}
function Un(t, e, a) {
	var i = a - 1, s = Bi.charCodeAt(i), r = Fi.charCodeAt(i), o = s + t - 1, n = r + e, h = !1;
	return o > ae && (o = o - ae + Wt - 1, h = !0), (o === _t || s < _t && o > _t || (o > _t || s < _t) && h) && o++, (o === yt || s < yt && o > yt || (o > yt || s < yt) && h) && (o++, o === _t && o++), o > ae && (o = o - ae + Wt - 1), n > ee ? (n = n - ee + Wt - 1, h = !0) : h = !1, (n === _t || r < _t && n > _t || (n > _t || r < _t) && h) && n++, (n === yt || r < yt && n > yt || (n > yt || r < yt) && h) && (n++, n === _t && n++), n > ee && (n = n - ee + Wt - 1), String.fromCharCode(o) + String.fromCharCode(n);
}
function zi(t) {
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
	for (var h = $i(o), c = Dn(a.charAt(0), h), v = Bn(a.charAt(1), h); v < Fn(n);) v += 2e6;
	var l = e - r;
	if (l % 2 !== 0) throw `MGRSPoint has to have an even number 
of digits after the zone letter and two 100km letters - front 
half for easting meters, second half for 
northing meters` + t;
	var _ = l / 2, E = 0, g = 0, S, b, R, N, B;
	return _ > 0 && (S = 1e5 / Math.pow(10, _), b = t.substring(r, r + _), E = parseFloat(b) * S, R = t.substring(r + _), g = parseFloat(R) * S), N = E + c, B = g + v, {
		easting: N,
		northing: B,
		zoneLetter: n,
		zoneNumber: o,
		accuracy: S
	};
}
function Dn(t, e) {
	for (var a = Bi.charCodeAt(e - 1), i = 1e5, s = !1; a !== t.charCodeAt(0);) {
		if (a++, a === _t && a++, a === yt && a++, a > ae) {
			if (s) throw "Bad character: " + t;
			a = Wt, s = !0;
		}
		i += 1e5;
	}
	return i;
}
function Bn(t, e) {
	if (t > "V") throw "MGRSPoint given invalid Northing " + t;
	for (var a = Fi.charCodeAt(e - 1), i = 0, s = !1; a !== t.charCodeAt(0);) {
		if (a++, a === _t && a++, a === yt && a++, a > ee) {
			if (s) throw "Bad character: " + t;
			a = Wt, s = !0;
		}
		i += 1e5;
	}
	return i;
}
function Fn(t) {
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
function Qt(t, e, a) {
	if (!(this instanceof Qt)) return new Qt(t, e, a);
	if (Array.isArray(t)) this.x = t[0], this.y = t[1], this.z = t[2] || 0;
	else if (typeof t == "object") this.x = t.x, this.y = t.y, this.z = t.z || 0;
	else if (typeof t == "string" && typeof e > "u") {
		var i = t.split(",");
		this.x = parseFloat(i[0]), this.y = parseFloat(i[1]), this.z = parseFloat(i[2]) || 0;
	} else this.x = t, this.y = e, this.z = a || 0;
	console.warn("proj4.Point will be removed in version 3, use proj4.toPoint");
}
Qt.fromMGRS = function(t) {
	return new Qt(ki(t));
};
Qt.prototype.toMGRS = function(t) {
	return qi([this.x, this.y], t);
};
var qn = 1, kn = .25, ui = .046875, _i = .01953125, vi = .01068115234375, $n = .75, zn = .46875, jn = .013020833333333334, Wn = .007120768229166667, Hn = .3645833333333333, Vn = .005696614583333333, Kn = .3076171875;
function Ea(t) {
	var e = [];
	e[0] = qn - t * (kn + t * (ui + t * (_i + t * vi))), e[1] = t * ($n - t * (ui + t * (_i + t * vi)));
	var a = t * t;
	return e[2] = a * (zn - t * (jn + t * Wn)), a *= t, e[3] = a * (Hn - t * Vn), e[4] = a * t * Kn, e;
}
function Yt(t, e, a, i) {
	return a *= e, e *= e, i[0] * t - a * (i[1] + e * (i[2] + e * (i[3] + e * i[4])));
}
var Xn = 20;
function Sa(t, e, a) {
	for (var i = 1 / (1 - e), s = t, r = Xn; r; --r) {
		var o = Math.sin(s), n = 1 - e * o * o;
		if (n = (Yt(s, o, Math.cos(s), a) - t) * (n * Math.sqrt(n)) * i, s -= n, Math.abs(n) < 1e-10) return s;
	}
	return s;
}
function Qn() {
	this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.lat0 = this.lat0 !== void 0 ? this.lat0 : 0, this.es && (this.en = Ea(this.es), this.ml0 = Yt(this.lat0, Math.sin(this.lat0), Math.cos(this.lat0), this.en));
}
function Yn(t) {
	var e = t.x, a = t.y, i = L(e - this.long0), s, r, o, n = Math.sin(a), h = Math.cos(a);
	if (this.es) {
		var v = h * i, l = Math.pow(v, 2), _ = this.ep2 * Math.pow(h, 2), E = Math.pow(_, 2), g = Math.pow(Math.abs(h) > 1e-10 ? Math.tan(a) : 0, 2), S = Math.pow(g, 2);
		s = 1 - this.es * Math.pow(n, 2), v = v / Math.sqrt(s);
		var b = Yt(a, n, h, this.en);
		r = this.a * (this.k0 * v * (1 + l / 6 * (1 - g + _ + l / 20 * (5 - 18 * g + S + 14 * _ - 58 * g * _ + l / 42 * (61 + 179 * S - S * g - 479 * g))))) + this.x0, o = this.a * (this.k0 * (b - this.ml0 + n * i * v / 2 * (1 + l / 12 * (5 - g + 9 * _ + 4 * E + l / 30 * (61 + S - 58 * g + 270 * _ - 330 * g * _ + l / 56 * (1385 + 543 * S - S * g - 3111 * g)))))) + this.y0;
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
function Jn(t) {
	var e, a, i, s, r = (t.x - this.x0) * (1 / this.a), o = (t.y - this.y0) * (1 / this.a);
	if (this.es) if (e = this.ml0 + o / this.k0, a = Sa(e, this.es, this.en), Math.abs(a) < p) {
		var l = Math.sin(a), _ = Math.cos(a), E = Math.abs(_) > 1e-10 ? Math.tan(a) : 0, g = this.ep2 * Math.pow(_, 2), S = Math.pow(g, 2), b = Math.pow(E, 2), R = Math.pow(b, 2);
		e = 1 - this.es * Math.pow(l, 2);
		var N = r * Math.sqrt(e) / this.k0, B = Math.pow(N, 2);
		e = e * E, i = a - e * B / (1 - this.es) * .5 * (1 - B / 12 * (5 + 3 * b - 9 * g * b + g - 4 * S - B / 30 * (61 + 90 * b - 252 * g * b + 45 * R + 46 * g - B / 56 * (1385 + 3633 * b + 4095 * R + 1574 * R * b)))), s = L(this.long0 + N * (1 - B / 6 * (1 + 2 * b + g - B / 20 * (5 + 28 * b + 24 * R + 8 * g * b + 6 * g - B / 42 * (61 + 662 * b + 1320 * R + 720 * R * b)))) / _);
	} else i = p * ge(o), s = 0;
	else {
		var n = Math.exp(r / this.k0), h = .5 * (n - 1 / n), c = this.lat0 + o / this.k0, v = Math.cos(c);
		e = Math.sqrt((1 - Math.pow(v, 2)) / (1 + Math.pow(h, 2))), i = Math.asin(e), o < 0 && (i = -i), h === 0 && v === 0 ? s = 0 : s = L(Math.atan2(h, v) + this.long0);
	}
	return t.x = s, t.y = i, t;
}
var Te = {
	init: Qn,
	forward: Yn,
	inverse: Jn,
	names: ["Fast_Transverse_Mercator", "Fast Transverse Mercator"]
};
function ji(t) {
	var e = Math.exp(t);
	return e = (e - 1 / e) / 2, e;
}
function vt(t, e) {
	t = Math.abs(t), e = Math.abs(e);
	var a = Math.max(t, e), i = Math.min(t, e) / (a || 1);
	return a * Math.sqrt(1 + Math.pow(i, 2));
}
function to(t) {
	var e = 1 + t, a = e - 1;
	return a === 0 ? t : t * Math.log(e) / a;
}
function eo(t) {
	var e = Math.abs(t);
	return e = to(e * (1 + e / (vt(1, e) + 1))), t < 0 ? -e : e;
}
function wa(t, e) {
	for (var a = 2 * Math.cos(2 * e), i = t.length - 1, s = t[i], r = 0, o; --i >= 0;) o = -r + a * s + t[i], r = s, s = o;
	return e + o * Math.sin(2 * e);
}
function ao(t, e) {
	for (var a = 2 * Math.cos(e), i = t.length - 1, s = t[i], r = 0, o; --i >= 0;) o = -r + a * s + t[i], r = s, s = o;
	return Math.sin(e) * o;
}
function io(t) {
	var e = Math.exp(t);
	return e = (e + 1 / e) / 2, e;
}
function Wi(t, e, a) {
	for (var i = Math.sin(e), s = Math.cos(e), r = ji(a), o = io(a), n = 2 * s * o, h = -2 * i * r, c = t.length - 1, v = t[c], l = 0, _ = 0, E = 0, g, S; --c >= 0;) g = _, S = l, _ = v, l = E, v = -g + n * _ - h * l + t[c], E = -S + h * _ + n * l;
	return n = i * o, h = s * r, [n * v - h * E, n * E + h * v];
}
function so() {
	if (!this.approx && (isNaN(this.es) || this.es <= 0)) throw new Error("Incorrect elliptical usage. Try using the +approx option in the proj string, or PROJECTION[\"Fast_Transverse_Mercator\"] in the WKT.");
	this.approx && (Te.init.apply(this), this.forward = Te.forward, this.inverse = Te.inverse), this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.lat0 = this.lat0 !== void 0 ? this.lat0 : 0, this.cgb = [], this.cbg = [], this.utg = [], this.gtu = [];
	var t = this.es / (1 + Math.sqrt(1 - this.es)), e = t / (2 - t), a = e;
	this.cgb[0] = e * (2 + e * (-2 / 3 + e * (-2 + e * (116 / 45 + e * (26 / 45 + e * (-2854 / 675)))))), this.cbg[0] = e * (-2 + e * (2 / 3 + e * (4 / 3 + e * (-82 / 45 + e * (32 / 45 + e * (4642 / 4725)))))), a = a * e, this.cgb[1] = a * (7 / 3 + e * (-1.6 + e * (-227 / 45 + e * (2704 / 315 + e * (2323 / 945))))), this.cbg[1] = a * (5 / 3 + e * (-16 / 15 + e * (-13 / 9 + e * (904 / 315 + e * (-1522 / 945))))), a = a * e, this.cgb[2] = a * (56 / 15 + e * (-136 / 35 + e * (-1262 / 105 + e * (73814 / 2835)))), this.cbg[2] = a * (-26 / 15 + e * (34 / 21 + e * (1.6 + e * (-12686 / 2835)))), a = a * e, this.cgb[3] = a * (4279 / 630 + e * (-332 / 35 + e * (-399572 / 14175))), this.cbg[3] = a * (1237 / 630 + e * (-2.4 + e * (-24832 / 14175))), a = a * e, this.cgb[4] = a * (4174 / 315 + e * (-144838 / 6237)), this.cbg[4] = a * (-734 / 315 + e * (109598 / 31185)), a = a * e, this.cgb[5] = a * (601676 / 22275), this.cbg[5] = a * (444337 / 155925), a = Math.pow(e, 2), this.Qn = this.k0 / (1 + e) * (1 + a * (.25 + a * (1 / 64 + a / 256))), this.utg[0] = e * (-.5 + e * (2 / 3 + e * (-37 / 96 + e * (1 / 360 + e * (81 / 512 + e * (-96199 / 604800)))))), this.gtu[0] = e * (.5 + e * (-2 / 3 + e * (5 / 16 + e * (41 / 180 + e * (-127 / 288 + e * (7891 / 37800)))))), this.utg[1] = a * (-1 / 48 + e * (-1 / 15 + e * (437 / 1440 + e * (-46 / 105 + e * (1118711 / 3870720))))), this.gtu[1] = a * (13 / 48 + e * (-.6 + e * (557 / 1440 + e * (281 / 630 + e * (-1983433 / 1935360))))), a = a * e, this.utg[2] = a * (-17 / 480 + e * (37 / 840 + e * (209 / 4480 + e * (-5569 / 90720)))), this.gtu[2] = a * (61 / 240 + e * (-103 / 140 + e * (15061 / 26880 + e * (167603 / 181440)))), a = a * e, this.utg[3] = a * (-4397 / 161280 + e * (11 / 504 + e * (830251 / 7257600))), this.gtu[3] = a * (49561 / 161280 + e * (-179 / 168 + e * (6601661 / 7257600))), a = a * e, this.utg[4] = a * (-4583 / 161280 + e * (108847 / 3991680)), this.gtu[4] = a * (34729 / 80640 + e * (-3418889 / 1995840)), a = a * e, this.utg[5] = a * -.03233083094085698, this.gtu[5] = a * .6650675310896665;
	var i = wa(this.cbg, this.lat0);
	this.Zb = -this.Qn * (i + ao(this.gtu, 2 * i));
}
function ro(t) {
	var e = L(t.x - this.long0), a = t.y;
	a = wa(this.cbg, a);
	var i = Math.sin(a), s = Math.cos(a), r = Math.sin(e), o = Math.cos(e);
	a = Math.atan2(i, o * s), e = Math.atan2(r * s, vt(i, s * o)), e = eo(Math.tan(e));
	var n = Wi(this.gtu, 2 * a, 2 * e);
	a = a + n[0], e = e + n[1];
	var h, c;
	return Math.abs(e) <= 2.623395162778 ? (h = this.a * (this.Qn * e) + this.x0, c = this.a * (this.Qn * a + this.Zb) + this.y0) : (h = 1 / 0, c = 1 / 0), t.x = h, t.y = c, t;
}
function no(t) {
	var e = (t.x - this.x0) * (1 / this.a), a = (t.y - this.y0) * (1 / this.a);
	a = (a - this.Zb) / this.Qn, e = e / this.Qn;
	var i, s;
	if (Math.abs(e) <= 2.623395162778) {
		var r = Wi(this.utg, 2 * a, 2 * e);
		a = a + r[0], e = e + r[1], e = Math.atan(ji(e));
		var o = Math.sin(a), n = Math.cos(a), h = Math.sin(e), c = Math.cos(e);
		a = Math.atan2(o * c, vt(h, c * n)), e = Math.atan2(h, c * n), i = L(e + this.long0), s = wa(this.cgb, a);
	} else i = 1 / 0, s = 1 / 0;
	return t.x = i, t.y = s, t;
}
var Ce = {
	init: so,
	forward: ro,
	inverse: no,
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
function ho(t, e) {
	if (t === void 0) {
		if (t = Math.floor((L(e) + Math.PI) * 30 / Math.PI) + 1, t < 0) return 0;
		if (t > 60) return 60;
	}
	return t;
}
function fo() {
	var t = ho(this.zone, this.long0);
	if (t === void 0) throw new Error("unknown utm zone");
	this.lat0 = 0, this.long0 = (6 * Math.abs(t) - 183) * ht, this.x0 = 5e5, this.y0 = this.utmSouth ? 1e7 : 0, this.k0 = .9996, Ce.init.apply(this), this.forward = Ce.forward, this.inverse = Ce.inverse;
}
var uo = {
	init: fo,
	names: ["Universal Transverse Mercator System", "utm"],
	dependsOn: "etmerc"
};
function ba(t, e) {
	return Math.pow((1 - t) / (1 + t), e);
}
var _o = 20;
function vo() {
	var t = Math.sin(this.lat0), e = Math.cos(this.lat0);
	e *= e, this.rc = Math.sqrt(1 - this.es) / (1 - this.es * t * t), this.C = Math.sqrt(1 + this.es * e * e / (1 - this.es)), this.phic0 = Math.asin(t / this.C), this.ratexp = .5 * this.C * this.e, this.K = Math.tan(.5 * this.phic0 + Y) / (Math.pow(Math.tan(.5 * this.lat0 + Y), this.C) * ba(this.e * t, this.ratexp));
}
function go(t) {
	var e = t.x, a = t.y;
	return t.y = 2 * Math.atan(this.K * Math.pow(Math.tan(.5 * a + Y), this.C) * ba(this.e * Math.sin(a), this.ratexp)) - p, t.x = this.C * e, t;
}
function mo(t) {
	for (var e = 1e-14, a = t.x / this.C, i = t.y, s = Math.pow(Math.tan(.5 * i + Y) / this.K, 1 / this.C), r = _o; r > 0 && (i = 2 * Math.atan(s * ba(this.e * Math.sin(t.y), -.5 * this.e)) - p, !(Math.abs(i - t.y) < e)); --r) t.y = i;
	return r ? (t.x = a, t.y = i, t) : null;
}
var Pa = {
	init: vo,
	forward: go,
	inverse: mo,
	names: ["gauss"]
};
function Mo() {
	Pa.init.apply(this), this.rc && (this.sinc0 = Math.sin(this.phic0), this.cosc0 = Math.cos(this.phic0), this.R2 = 2 * this.rc, this.title || (this.title = "Oblique Stereographic Alternative"));
}
function Eo(t) {
	var e, a, i, s;
	return t.x = L(t.x - this.long0), Pa.forward.apply(this, [t]), e = Math.sin(t.y), a = Math.cos(t.y), i = Math.cos(t.x), s = this.k0 * this.R2 / (1 + this.sinc0 * e + this.cosc0 * a * i), t.x = s * a * Math.sin(t.x), t.y = s * (this.cosc0 * e - this.sinc0 * a * i), t.x = this.a * t.x + this.x0, t.y = this.a * t.y + this.y0, t;
}
function So(t) {
	var e, a, i, s, r;
	if (t.x = (t.x - this.x0) / this.a, t.y = (t.y - this.y0) / this.a, t.x /= this.k0, t.y /= this.k0, r = vt(t.x, t.y)) {
		var o = 2 * Math.atan2(r, this.R2);
		e = Math.sin(o), a = Math.cos(o), s = Math.asin(a * this.sinc0 + t.y * e * this.cosc0 / r), i = Math.atan2(t.x * e, r * this.cosc0 * a - t.y * this.sinc0 * e);
	} else s = this.phic0, i = 0;
	return t.x = i, t.y = s, Pa.inverse.apply(this, [t]), t.x = L(t.x + this.long0), t;
}
var bo = {
	init: Mo,
	forward: Eo,
	inverse: So,
	names: [
		"Stereographic_North_Pole",
		"Oblique_Stereographic",
		"sterea",
		"Oblique Stereographic Alternative",
		"Double_Stereographic"
	]
};
function Aa(t, e, a) {
	return e *= a, Math.tan(.5 * (p + t)) * Math.pow((1 - e) / (1 + e), .5 * a);
}
function Po() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.coslat0 = Math.cos(this.lat0), this.sinlat0 = Math.sin(this.lat0), this.sphere ? this.k0 === 1 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= 1e-10 && (this.k0 = .5 * (1 + ge(this.lat0) * Math.sin(this.lat_ts))) : (Math.abs(this.coslat0) <= 1e-10 && (this.lat0 > 0 ? this.con = 1 : this.con = -1), this.cons = Math.sqrt(Math.pow(1 + this.e, 1 + this.e) * Math.pow(1 - this.e, 1 - this.e)), this.k0 === 1 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= 1e-10 && Math.abs(Math.cos(this.lat_ts)) > 1e-10 && (this.k0 = .5 * this.cons * Pt(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) / St(this.e, this.con * this.lat_ts, this.con * Math.sin(this.lat_ts))), this.ms1 = Pt(this.e, this.sinlat0, this.coslat0), this.X0 = 2 * Math.atan(Aa(this.lat0, this.sinlat0, this.e)) - p, this.cosX0 = Math.cos(this.X0), this.sinX0 = Math.sin(this.X0));
}
function Ao(t) {
	var e = t.x, a = t.y, i = Math.sin(a), s = Math.cos(a), r, o, n, h, c, v, l = L(e - this.long0);
	return Math.abs(Math.abs(e - this.long0) - Math.PI) <= 1e-10 && Math.abs(a + this.lat0) <= 1e-10 ? (t.x = NaN, t.y = NaN, t) : this.sphere ? (r = 2 * this.k0 / (1 + this.sinlat0 * i + this.coslat0 * s * Math.cos(l)), t.x = this.a * r * s * Math.sin(l) + this.x0, t.y = this.a * r * (this.coslat0 * i - this.sinlat0 * s * Math.cos(l)) + this.y0, t) : (o = 2 * Math.atan(Aa(a, i, this.e)) - p, h = Math.cos(o), n = Math.sin(o), Math.abs(this.coslat0) <= 1e-10 ? (c = St(this.e, a * this.con, this.con * i), v = 2 * this.a * this.k0 * c / this.cons, t.x = this.x0 + v * Math.sin(e - this.long0), t.y = this.y0 - this.con * v * Math.cos(e - this.long0), t) : (Math.abs(this.sinlat0) < 1e-10 ? (r = 2 * this.a * this.k0 / (1 + h * Math.cos(l)), t.y = r * n) : (r = 2 * this.a * this.k0 * this.ms1 / (this.cosX0 * (1 + this.sinX0 * n + this.cosX0 * h * Math.cos(l))), t.y = r * (this.cosX0 * n - this.sinX0 * h * Math.cos(l)) + this.y0), t.x = r * h * Math.sin(l) + this.x0, t));
}
function po(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e, a, i, s, r, o = Math.sqrt(t.x * t.x + t.y * t.y);
	if (this.sphere) {
		var n = 2 * Math.atan(o / (2 * this.a * this.k0));
		return e = this.long0, a = this.lat0, o <= 1e-10 ? (t.x = e, t.y = a, t) : (a = Math.asin(Math.cos(n) * this.sinlat0 + t.y * Math.sin(n) * this.coslat0 / o), Math.abs(this.coslat0) < 1e-10 ? this.lat0 > 0 ? e = L(this.long0 + Math.atan2(t.x, -1 * t.y)) : e = L(this.long0 + Math.atan2(t.x, t.y)) : e = L(this.long0 + Math.atan2(t.x * Math.sin(n), o * this.coslat0 * Math.cos(n) - t.y * this.sinlat0 * Math.sin(n))), t.x = e, t.y = a, t);
	} else if (Math.abs(this.coslat0) <= 1e-10) {
		if (o <= 1e-10) return a = this.lat0, e = this.long0, t.x = e, t.y = a, t;
		t.x *= this.con, t.y *= this.con, i = o * this.cons / (2 * this.a * this.k0), a = this.con * ve(this.e, i), e = this.con * L(this.con * this.long0 + Math.atan2(t.x, -1 * t.y));
	} else s = 2 * Math.atan(o * this.cosX0 / (2 * this.a * this.k0 * this.ms1)), e = this.long0, o <= 1e-10 ? r = this.X0 : (r = Math.asin(Math.cos(s) * this.sinX0 + t.y * Math.sin(s) * this.cosX0 / o), e = L(this.long0 + Math.atan2(t.x * Math.sin(s), o * this.cosX0 * Math.cos(s) - t.y * this.sinX0 * Math.sin(s)))), a = -1 * ve(this.e, Math.tan(.5 * (p + r)));
	return t.x = e, t.y = a, t;
}
var Go = {
	init: Po,
	forward: Ao,
	inverse: po,
	names: [
		"stere",
		"Stereographic_South_Pole",
		"Polar_Stereographic_variant_A",
		"Polar_Stereographic_variant_B",
		"Polar_Stereographic"
	],
	ssfn_: Aa
};
function No() {
	var t = this.lat0;
	this.lambda0 = this.long0;
	var e = Math.sin(t), a = this.a, i = 1 / this.rf, s = 2 * i - Math.pow(i, 2), r = this.e = Math.sqrt(s);
	this.R = this.k0 * a * Math.sqrt(1 - s) / (1 - s * Math.pow(e, 2)), this.alpha = Math.sqrt(1 + s / (1 - s) * Math.pow(Math.cos(t), 4)), this.b0 = Math.asin(e / this.alpha);
	var o = Math.log(Math.tan(Math.PI / 4 + this.b0 / 2)), n = Math.log(Math.tan(Math.PI / 4 + t / 2)), h = Math.log((1 + r * e) / (1 - r * e));
	this.K = o - this.alpha * n + this.alpha * r / 2 * h;
}
function Ro(t) {
	var e = Math.log(Math.tan(Math.PI / 4 - t.y / 2)), a = this.e / 2 * Math.log((1 + this.e * Math.sin(t.y)) / (1 - this.e * Math.sin(t.y))), i = -this.alpha * (e + a) + this.K, s = 2 * (Math.atan(Math.exp(i)) - Math.PI / 4), r = this.alpha * (t.x - this.lambda0), o = Math.atan(Math.sin(r) / (Math.sin(this.b0) * Math.tan(s) + Math.cos(this.b0) * Math.cos(r))), n = Math.asin(Math.cos(this.b0) * Math.sin(s) - Math.sin(this.b0) * Math.cos(s) * Math.cos(r));
	return t.y = this.R / 2 * Math.log((1 + Math.sin(n)) / (1 - Math.sin(n))) + this.y0, t.x = this.R * o + this.x0, t;
}
function Io(t) {
	for (var e = t.x - this.x0, a = t.y - this.y0, i = e / this.R, s = 2 * (Math.atan(Math.exp(a / this.R)) - Math.PI / 4), r = Math.asin(Math.cos(this.b0) * Math.sin(s) + Math.sin(this.b0) * Math.cos(s) * Math.cos(i)), o = Math.atan(Math.sin(i) / (Math.cos(this.b0) * Math.cos(i) - Math.sin(this.b0) * Math.tan(s))), n = this.lambda0 + o / this.alpha, h = 0, c = r, v = -1e3, l = 0; Math.abs(c - v) > 1e-7;) {
		if (++l > 20) return;
		h = 1 / this.alpha * (Math.log(Math.tan(Math.PI / 4 + r / 2)) - this.K) + this.e * Math.log(Math.tan(Math.PI / 4 + Math.asin(this.e * Math.sin(c)) / 2)), v = c, c = 2 * Math.atan(Math.exp(h)) - Math.PI / 2;
	}
	return t.x = n, t.y = c, t;
}
var Co = {
	init: No,
	forward: Ro,
	inverse: Io,
	names: ["somerc"]
}, $t = 1e-7;
function Oo(t) {
	var e = [
		"Hotine_Oblique_Mercator",
		"Hotine_Oblique_Mercator_variant_A",
		"Hotine_Oblique_Mercator_Azimuth_Natural_Origin"
	], a = typeof t.projName == "object" ? Object.keys(t.projName)[0] : t.projName;
	return "no_uoff" in t || "no_off" in t || e.indexOf(a) !== -1 || e.indexOf(Ci(a)) !== -1;
}
function Lo() {
	var t, e, a, i, s, r, o, n, h, c, v = 0, l, _ = 0, E = 0, g = 0, S = 0, b = 0, R = 0;
	this.no_off = Oo(this), this.no_rot = "no_rot" in this;
	var N = !1;
	"alpha" in this && (N = !0);
	var B = !1;
	if ("rectified_grid_angle" in this && (B = !0), N && (R = this.alpha), B && (v = this.rectified_grid_angle), N || B) _ = this.longc;
	else if (E = this.long1, S = this.lat1, g = this.long2, b = this.lat2, Math.abs(S - b) <= $t || (t = Math.abs(S)) <= $t || Math.abs(t - p) <= $t || Math.abs(Math.abs(this.lat0) - p) <= $t || Math.abs(Math.abs(b) - p) <= $t) throw new Error();
	var W = 1 - this.es;
	e = Math.sqrt(W), Math.abs(this.lat0) > 1e-10 ? (n = Math.sin(this.lat0), a = Math.cos(this.lat0), t = 1 - this.es * n * n, this.B = a * a, this.B = Math.sqrt(1 + this.es * this.B * this.B / W), this.A = this.B * this.k0 * e / t, i = this.B * e / (a * Math.sqrt(t)), s = i * i - 1, s <= 0 ? s = 0 : (s = Math.sqrt(s), this.lat0 < 0 && (s = -s)), this.E = s += i, this.E *= Math.pow(St(this.e, this.lat0, n), this.B)) : (this.B = 1 / e, this.A = this.k0, this.E = i = s = 1), N || B ? (N ? (l = Math.asin(Math.sin(R) / i), B || (v = R)) : (l = v, R = Math.asin(i * Math.sin(l))), this.lam0 = _ - Math.asin(.5 * (s - 1 / s) * Math.tan(l)) / this.B) : (r = Math.pow(St(this.e, S, Math.sin(S)), this.B), o = Math.pow(St(this.e, b, Math.sin(b)), this.B), s = this.E / r, h = (o - r) / (o + r), c = this.E * this.E, c = (c - o * r) / (c + o * r), t = E - g, t < -Math.PI ? g -= ue : t > Math.PI && (g += ue), this.lam0 = L(.5 * (E + g) - Math.atan(c * Math.tan(.5 * this.B * (E - g)) / h) / this.B), l = Math.atan(2 * Math.sin(this.B * L(E - this.lam0)) / (s - 1 / s)), v = R = Math.asin(i * Math.sin(l))), this.singam = Math.sin(l), this.cosgam = Math.cos(l), this.sinrot = Math.sin(v), this.cosrot = Math.cos(v), this.rB = 1 / this.B, this.ArB = this.A * this.rB, this.BrA = 1 / this.ArB, this.no_off ? this.u_0 = 0 : (this.u_0 = Math.abs(this.ArB * Math.atan(Math.sqrt(i * i - 1) / Math.cos(R))), this.lat0 < 0 && (this.u_0 = -this.u_0)), s = .5 * l, this.v_pole_n = this.ArB * Math.log(Math.tan(Y - s)), this.v_pole_s = this.ArB * Math.log(Math.tan(Y + s));
}
function Uo(t) {
	var e = {}, a, i, s, r, o, n, h, c;
	if (t.x = t.x - this.lam0, Math.abs(Math.abs(t.y) - p) > 1e-10) {
		if (o = this.E / Math.pow(St(this.e, t.y, Math.sin(t.y)), this.B), n = 1 / o, a = .5 * (o - n), i = .5 * (o + n), r = Math.sin(this.B * t.x), s = (a * this.singam - r * this.cosgam) / i, Math.abs(Math.abs(s) - 1) < 1e-10) throw new Error();
		c = .5 * this.ArB * Math.log((1 - s) / (1 + s)), n = Math.cos(this.B * t.x), Math.abs(n) < $t ? h = this.A * t.x : h = this.ArB * Math.atan2(a * this.cosgam + r * this.singam, n);
	} else c = t.y > 0 ? this.v_pole_n : this.v_pole_s, h = this.ArB * t.y;
	return this.no_rot ? (e.x = h, e.y = c) : (h -= this.u_0, e.x = c * this.cosrot + h * this.sinrot, e.y = h * this.cosrot - c * this.sinrot), e.x = this.a * e.x + this.x0, e.y = this.a * e.y + this.y0, e;
}
function Do(t) {
	var e, a, i, s, r, o, n, h = {};
	if (t.x = (t.x - this.x0) * (1 / this.a), t.y = (t.y - this.y0) * (1 / this.a), this.no_rot ? (a = t.y, e = t.x) : (a = t.x * this.cosrot - t.y * this.sinrot, e = t.y * this.cosrot + t.x * this.sinrot + this.u_0), i = Math.exp(-this.BrA * a), s = .5 * (i - 1 / i), r = .5 * (i + 1 / i), o = Math.sin(this.BrA * e), n = (o * this.cosgam + s * this.singam) / r, Math.abs(Math.abs(n) - 1) < 1e-10) h.x = 0, h.y = n < 0 ? -p : p;
	else {
		if (h.y = this.E / Math.sqrt((1 + n) / (1 - n)), h.y = ve(this.e, Math.pow(h.y, 1 / this.B)), h.y === 1 / 0) throw new Error();
		h.x = -this.rB * Math.atan2(s * this.cosgam - o * this.singam, Math.cos(this.BrA * e));
	}
	return h.x += this.lam0, h;
}
var Fo = {
	init: Lo,
	forward: Uo,
	inverse: Do,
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
function qo() {
	if (this.lat2 || (this.lat2 = this.lat1), this.k0 || (this.k0 = 1), this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, !(Math.abs(this.lat1 + this.lat2) < 1e-10)) {
		var t = this.b / this.a;
		this.e = Math.sqrt(1 - t * t);
		var e = Math.sin(this.lat1), a = Math.cos(this.lat1), i = Pt(this.e, e, a), s = St(this.e, this.lat1, e), r = Math.sin(this.lat2), o = Math.cos(this.lat2), n = Pt(this.e, r, o), h = St(this.e, this.lat2, r), c = Math.abs(Math.abs(this.lat0) - p) < 1e-10 ? 0 : St(this.e, this.lat0, Math.sin(this.lat0));
		Math.abs(this.lat1 - this.lat2) > 1e-10 ? this.ns = Math.log(i / n) / Math.log(s / h) : this.ns = e, isNaN(this.ns) && (this.ns = e), this.f0 = i / (this.ns * Math.pow(s, this.ns)), this.rh = this.a * this.f0 * Math.pow(c, this.ns), this.title || (this.title = "Lambert Conformal Conic");
	}
}
function ko(t) {
	var e = t.x, a = t.y;
	Math.abs(2 * Math.abs(a) - Math.PI) <= 1e-10 && (a = ge(a) * (p - 2 * Pi));
	var i = Math.abs(Math.abs(a) - p), s, r;
	if (i > 1e-10) s = St(this.e, a, Math.sin(a)), r = this.a * this.f0 * Math.pow(s, this.ns);
	else {
		if (i = a * this.ns, i <= 0) return null;
		r = 0;
	}
	var o = this.ns * L(e - this.long0);
	return t.x = this.k0 * (r * Math.sin(o)) + this.x0, t.y = this.k0 * (this.rh - r * Math.cos(o)) + this.y0, t;
}
function $o(t) {
	var e, a, i, s, r, o = (t.x - this.x0) / this.k0, n = this.rh - (t.y - this.y0) / this.k0;
	this.ns > 0 ? (e = Math.sqrt(o * o + n * n), a = 1) : (e = -Math.sqrt(o * o + n * n), a = -1);
	var h = 0;
	if (e !== 0 && (h = Math.atan2(a * o, a * n)), e !== 0 || this.ns > 0) {
		if (a = 1 / this.ns, i = Math.pow(e / (this.a * this.f0), a), s = ve(this.e, i), s === -9999) return null;
	} else s = -p;
	return r = L(h / this.ns + this.long0), t.x = r, t.y = s, t;
}
var jo = {
	init: qo,
	forward: ko,
	inverse: $o,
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
function Wo() {
	this.a = 6377397.155, this.es = .006674372230614, this.e = Math.sqrt(this.es), this.lat0 || (this.lat0 = .863937979737193), this.long0 || (this.long0 = .4334234309119251), this.k0 || (this.k0 = .9999), this.s45 = .785398163397448, this.s90 = 2 * this.s45, this.fi0 = this.lat0, this.e2 = this.es, this.e = Math.sqrt(this.e2), this.alfa = Math.sqrt(1 + this.e2 * Math.pow(Math.cos(this.fi0), 4) / (1 - this.e2)), this.uq = 1.04216856380474, this.u0 = Math.asin(Math.sin(this.fi0) / this.alfa), this.g = Math.pow((1 + this.e * Math.sin(this.fi0)) / (1 - this.e * Math.sin(this.fi0)), this.alfa * this.e / 2), this.k = Math.tan(this.u0 / 2 + this.s45) / Math.pow(Math.tan(this.fi0 / 2 + this.s45), this.alfa) * this.g, this.k1 = this.k0, this.n0 = this.a * Math.sqrt(1 - this.e2) / (1 - this.e2 * Math.pow(Math.sin(this.fi0), 2)), this.s0 = 1.37008346281555, this.n = Math.sin(this.s0), this.ro0 = this.k1 * this.n0 / Math.tan(this.s0), this.ad = this.s90 - this.uq;
}
function Ho(t) {
	var e, a, i, s, r, o, n, h = t.x, c = t.y, v = L(h - this.long0);
	return e = Math.pow((1 + this.e * Math.sin(c)) / (1 - this.e * Math.sin(c)), this.alfa * this.e / 2), a = 2 * (Math.atan(this.k * Math.pow(Math.tan(c / 2 + this.s45), this.alfa) / e) - this.s45), i = -v * this.alfa, s = Math.asin(Math.cos(this.ad) * Math.sin(a) + Math.sin(this.ad) * Math.cos(a) * Math.cos(i)), r = Math.asin(Math.cos(a) * Math.sin(i) / Math.cos(s)), o = this.n * r, n = this.ro0 * Math.pow(Math.tan(this.s0 / 2 + this.s45), this.n) / Math.pow(Math.tan(s / 2 + this.s45), this.n), t.y = n * Math.cos(o) / 1, t.x = n * Math.sin(o) / 1, this.czech || (t.y *= -1, t.x *= -1), t;
}
function Vo(t) {
	var e, a, i, s, r, o, n, h, c = t.x;
	t.x = t.y, t.y = c, this.czech || (t.y *= -1, t.x *= -1), o = Math.sqrt(t.x * t.x + t.y * t.y), r = Math.atan2(t.y, t.x), s = r / Math.sin(this.s0), i = 2 * (Math.atan(Math.pow(this.ro0 / o, 1 / this.n) * Math.tan(this.s0 / 2 + this.s45)) - this.s45), e = Math.asin(Math.cos(this.ad) * Math.sin(i) - Math.sin(this.ad) * Math.cos(i) * Math.cos(s)), a = Math.asin(Math.cos(i) * Math.sin(s) / Math.cos(e)), t.x = this.long0 - a / this.alfa, n = e, h = 0;
	var v = 0;
	do
		t.y = 2 * (Math.atan(Math.pow(this.k, -1 / this.alfa) * Math.pow(Math.tan(e / 2 + this.s45), 1 / this.alfa) * Math.pow((1 + this.e * Math.sin(n)) / (1 - this.e * Math.sin(n)), this.e / 2)) - this.s45), Math.abs(n - t.y) < 1e-10 && (h = 1), n = t.y, v += 1;
	while (h === 0 && v < 15);
	return v >= 15 ? null : t;
}
var Xo = {
	init: Wo,
	forward: Ho,
	inverse: Vo,
	names: ["Krovak", "krovak"]
};
function ut(t, e, a, i, s) {
	return t * s - e * Math.sin(2 * s) + a * Math.sin(4 * s) - i * Math.sin(6 * s);
}
function me(t) {
	return 1 - .25 * t * (1 + t / 16 * (3 + 1.25 * t));
}
function ye(t) {
	return .375 * t * (1 + .25 * t * (1 + .46875 * t));
}
function Me(t) {
	return .05859375 * t * t * (1 + .75 * t);
}
function Ee(t) {
	return t * t * t * (35 / 3072);
}
function pa(t, e, a) {
	var i = e * a;
	return t / Math.sqrt(1 - i * i);
}
function Ut(t) {
	return Math.abs(t) < p ? t : t - ge(t) * Math.PI;
}
function qe(t, e, a, i, s) {
	var r = t / e, o;
	for (var n = 0; n < 15; n++) if (o = (t - (e * r - a * Math.sin(2 * r) + i * Math.sin(4 * r) - s * Math.sin(6 * r))) / (e - 2 * a * Math.cos(2 * r) + 4 * i * Math.cos(4 * r) - 6 * s * Math.cos(6 * r)), r += o, Math.abs(o) <= 1e-10) return r;
	return NaN;
}
function Qo() {
	this.sphere || (this.e0 = me(this.es), this.e1 = ye(this.es), this.e2 = Me(this.es), this.e3 = Ee(this.es), this.ml0 = this.a * ut(this.e0, this.e1, this.e2, this.e3, this.lat0));
}
function Yo(t) {
	var e, a, i = t.x, s = t.y;
	if (i = L(i - this.long0), this.sphere) e = this.a * Math.asin(Math.cos(s) * Math.sin(i)), a = this.a * (Math.atan2(Math.tan(s), Math.cos(i)) - this.lat0);
	else {
		var r = Math.sin(s), o = Math.cos(s), n = pa(this.a, this.e, r), h = Math.tan(s) * Math.tan(s), c = i * Math.cos(s), v = c * c, l = this.es * o * o / (1 - this.es), _ = this.a * ut(this.e0, this.e1, this.e2, this.e3, s);
		e = n * c * (1 - v * h * (1 / 6 - (8 - h + 8 * l) * v / 120)), a = _ - this.ml0 + n * r / o * v * (.5 + (5 - h + 6 * l) * v / 24);
	}
	return t.x = e + this.x0, t.y = a + this.y0, t;
}
function Jo(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e = t.x / this.a, a = t.y / this.a, i, s;
	if (this.sphere) {
		var r = a + this.lat0;
		i = Math.asin(Math.sin(r) * Math.cos(e)), s = Math.atan2(Math.tan(e), Math.cos(r));
	} else {
		var n = qe(this.ml0 / this.a + a, this.e0, this.e1, this.e2, this.e3);
		if (Math.abs(Math.abs(n) - p) <= 1e-10) return t.x = this.long0, t.y = p, a < 0 && (t.y *= -1), t;
		var h = pa(this.a, this.e, Math.sin(n)), c = h * h * h / this.a / this.a * (1 - this.es), v = Math.pow(Math.tan(n), 2), l = e * this.a / h, _ = l * l;
		i = n - h * Math.tan(n) / c * l * l * (.5 - (1 + 3 * v) * l * l / 24), s = l * (1 - _ * (v / 3 + (1 + 3 * v) * v * _ / 15)) / Math.cos(n);
	}
	return t.x = L(s + this.long0), t.y = Ut(i), t;
}
var th = {
	init: Qo,
	forward: Yo,
	inverse: Jo,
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
function eh() {
	var t = Math.abs(this.lat0);
	if (Math.abs(t - p) < 1e-10 ? this.mode = this.lat0 < 0 ? 1 : 2 : Math.abs(t) < 1e-10 ? this.mode = 3 : this.mode = 4, this.es > 0) {
		var e;
		switch (this.qp = Ct(this.e, 1), this.mmf = .5 / (1 - this.es), this.apa = fh(this.es), this.mode) {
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
function ah(t) {
	var e, a, i, s, r, o, n, h, c, v, l = t.x, _ = t.y;
	if (l = L(l - this.long0), this.sphere) {
		if (r = Math.sin(_), v = Math.cos(_), i = Math.cos(l), this.mode === this.OBLIQ || this.mode === this.EQUIT) {
			if (a = this.mode === this.EQUIT ? 1 + v * i : 1 + this.sinph0 * r + this.cosph0 * v * i, a <= 1e-10) return null;
			a = Math.sqrt(2 / a), e = a * v * Math.sin(l), a *= this.mode === this.EQUIT ? r : this.cosph0 * r - this.sinph0 * v * i;
		} else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
			if (this.mode === this.N_POLE && (i = -i), Math.abs(_ + this.lat0) < 1e-10) return null;
			a = Y - _ * .5, a = 2 * (this.mode === this.S_POLE ? Math.cos(a) : Math.sin(a)), e = a * Math.sin(l), a *= i;
		}
	} else {
		switch (n = 0, h = 0, c = 0, i = Math.cos(l), s = Math.sin(l), r = Math.sin(_), o = Ct(this.e, r), (this.mode === this.OBLIQ || this.mode === this.EQUIT) && (n = o / this.qp, h = Math.sqrt(1 - n * n)), this.mode) {
			case this.OBLIQ:
				c = 1 + this.sinb1 * n + this.cosb1 * h * i;
				break;
			case this.EQUIT:
				c = 1 + h * i;
				break;
			case this.N_POLE:
				c = p + _, o = this.qp - o;
				break;
			case this.S_POLE: c = _ - p, o = this.qp + o;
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
function ih(t) {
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
				a = -a, s = p - s;
				break;
			case this.S_POLE: s -= p;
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
		i = Math.atan2(e, a), s = ch(Math.asin(c), this.apa);
	}
	return t.x = L(this.long0 + i), t.y = s, t;
}
var sh = .3333333333333333, rh = .17222222222222222, nh = .10257936507936508, oh = .06388888888888888, hh = .0664021164021164, lh = .016415012942191543;
function fh(t) {
	var e, a = [];
	return a[0] = t * sh, e = t * t, a[0] += e * rh, a[1] = e * oh, e *= t, a[0] += e * nh, a[1] += e * hh, a[2] = e * lh, a;
}
function ch(t, e) {
	var a = t + t;
	return t + e[0] * Math.sin(a) + e[1] * Math.sin(a + a) + e[2] * Math.sin(a + a + a);
}
var _h = {
	init: eh,
	forward: ah,
	inverse: ih,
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
function vh() {
	Math.abs(this.lat1 + this.lat2) < 1e-10 || (this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e3 = Math.sqrt(this.es), this.sin_po = Math.sin(this.lat1), this.cos_po = Math.cos(this.lat1), this.t1 = this.sin_po, this.con = this.sin_po, this.ms1 = Pt(this.e3, this.sin_po, this.cos_po), this.qs1 = Ct(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat2), this.cos_po = Math.cos(this.lat2), this.t2 = this.sin_po, this.ms2 = Pt(this.e3, this.sin_po, this.cos_po), this.qs2 = Ct(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat0), this.cos_po = Math.cos(this.lat0), this.t3 = this.sin_po, this.qs0 = Ct(this.e3, this.sin_po), Math.abs(this.lat1 - this.lat2) > 1e-10 ? this.ns0 = (this.ms1 * this.ms1 - this.ms2 * this.ms2) / (this.qs2 - this.qs1) : this.ns0 = this.con, this.c = this.ms1 * this.ms1 + this.ns0 * this.qs1, this.rh = this.a * Math.sqrt(this.c - this.ns0 * this.qs0) / this.ns0);
}
function dh(t) {
	var e = t.x, a = t.y;
	this.sin_phi = Math.sin(a), this.cos_phi = Math.cos(a);
	var i = Ct(this.e3, this.sin_phi), s = this.a * Math.sqrt(this.c - this.ns0 * i) / this.ns0, r = this.ns0 * L(e - this.long0), o = s * Math.sin(r) + this.x0, n = this.rh - s * Math.cos(r) + this.y0;
	return t.x = o, t.y = n, t;
}
function gh(t) {
	var e, a, i, s, r, o;
	return t.x -= this.x0, t.y = this.rh - t.y + this.y0, this.ns0 >= 0 ? (e = Math.sqrt(t.x * t.x + t.y * t.y), i = 1) : (e = -Math.sqrt(t.x * t.x + t.y * t.y), i = -1), s = 0, e !== 0 && (s = Math.atan2(i * t.x, i * t.y)), i = e * this.ns0 / this.a, this.sphere ? o = Math.asin((this.c - i * i) / (2 * this.ns0)) : (a = (this.c - i * i) / this.ns0, o = this.phi1z(this.e3, a)), r = L(s / this.ns0 + this.long0), t.x = r, t.y = o, t;
}
function mh(t, e) {
	var a, i, s, r, o, n = Lt(.5 * e);
	if (t < 1e-10) return n;
	for (var h = t * t, c = 1; c <= 25; c++) if (a = Math.sin(n), i = Math.cos(n), s = t * a, r = 1 - s * s, o = .5 * r * r / i * (e / (1 - h) - a / r + .5 / t * Math.log((1 - s) / (1 + s))), n = n + o, Math.abs(o) <= 1e-7) return n;
	return null;
}
var Mh = {
	init: vh,
	forward: dh,
	inverse: gh,
	names: [
		"Albers_Conic_Equal_Area",
		"Albers_Equal_Area",
		"Albers",
		"aea"
	],
	phi1z: mh
};
function Eh() {
	this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0), this.infinity_dist = 1e3 * this.a, this.rc = 1;
}
function Sh(t) {
	var e, a, i, s, r, o, n, h, c = t.x, v = t.y;
	return i = L(c - this.long0), e = Math.sin(v), a = Math.cos(v), s = Math.cos(i), o = this.sin_p14 * e + this.cos_p14 * a * s, r = 1, o > 0 || Math.abs(o) <= 1e-10 ? (n = this.x0 + this.a * r * a * Math.sin(i) / o, h = this.y0 + this.a * r * (this.cos_p14 * e - this.sin_p14 * a * s) / o) : (n = this.x0 + this.infinity_dist * a * Math.sin(i), h = this.y0 + this.infinity_dist * (this.cos_p14 * e - this.sin_p14 * a * s)), t.x = n, t.y = h, t;
}
function wh(t) {
	var e, a, i, s, r, o;
	return t.x = (t.x - this.x0) / this.a, t.y = (t.y - this.y0) / this.a, t.x /= this.k0, t.y /= this.k0, (e = Math.sqrt(t.x * t.x + t.y * t.y)) ? (s = Math.atan2(e, this.rc), a = Math.sin(s), i = Math.cos(s), o = Lt(i * this.sin_p14 + t.y * a * this.cos_p14 / e), r = Math.atan2(t.x * a, e * this.cos_p14 * i - t.y * this.sin_p14 * a), r = L(this.long0 + r)) : (o = this.phic0, r = 0), t.x = r, t.y = o, t;
}
var Ph = {
	init: Eh,
	forward: Sh,
	inverse: wh,
	names: ["gnom"]
};
function Ah(t, e) {
	var a = 1 - (1 - t * t) / (2 * t) * Math.log((1 - t) / (1 + t));
	if (Math.abs(Math.abs(e) - a) < 1e-6) return e < 0 ? -1 * p : p;
	for (var i = Math.asin(.5 * e), s, r, o, n, h = 0; h < 30; h++) if (r = Math.sin(i), o = Math.cos(i), n = t * r, s = Math.pow(1 - n * n, 2) / (2 * o) * (e / (1 - t * t) - r / (1 - n * n) + .5 / t * Math.log((1 - n) / (1 + n))), i += s, Math.abs(s) <= 1e-10) return i;
	return NaN;
}
function ph() {
	this.sphere || (this.k0 = Pt(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)));
}
function xh(t) {
	var e = t.x, a = t.y, i, s, r = L(e - this.long0);
	if (this.sphere) i = this.x0 + this.a * r * Math.cos(this.lat_ts), s = this.y0 + this.a * Math.sin(a) / Math.cos(this.lat_ts);
	else {
		var o = Ct(this.e, Math.sin(a));
		i = this.x0 + this.a * this.k0 * r, s = this.y0 + this.a * o * .5 / this.k0;
	}
	return t.x = i, t.y = s, t;
}
function Gh(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e, a;
	return this.sphere ? (e = L(this.long0 + t.x / this.a / Math.cos(this.lat_ts)), a = Math.asin(t.y / this.a * Math.cos(this.lat_ts))) : (a = Ah(this.e, 2 * t.y * this.k0 / this.a), e = L(this.long0 + t.x / (this.a * this.k0))), t.x = e, t.y = a, t;
}
var Rh = {
	init: ph,
	forward: xh,
	inverse: Gh,
	names: ["cea"]
};
function Ih() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Equidistant Cylindrical (Plate Carre)", this.rc = Math.cos(this.lat_ts);
}
function Th(t) {
	var e = t.x, a = t.y, i = L(e - this.long0), s = Ut(a - this.lat0);
	return t.x = this.x0 + this.a * i * this.rc, t.y = this.y0 + this.a * s, t;
}
function Ch(t) {
	var e = t.x, a = t.y;
	return t.x = L(this.long0 + (e - this.x0) / (this.a * this.rc)), t.y = Ut(this.lat0 + (a - this.y0) / this.a), t;
}
var Lh = {
	init: Ih,
	forward: Th,
	inverse: Ch,
	names: [
		"Equirectangular",
		"Equidistant_Cylindrical",
		"Equidistant_Cylindrical_Spherical",
		"eqc"
	]
}, di = 20;
function Uh() {
	this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = me(this.es), this.e1 = ye(this.es), this.e2 = Me(this.es), this.e3 = Ee(this.es), this.ml0 = this.a * ut(this.e0, this.e1, this.e2, this.e3, this.lat0);
}
function Dh(t) {
	var e = t.x, a = t.y, i, s, r, o = L(e - this.long0);
	if (r = o * Math.sin(a), this.sphere) Math.abs(a) <= 1e-10 ? (i = this.a * o, s = -1 * this.a * this.lat0) : (i = this.a * Math.sin(r) / Math.tan(a), s = this.a * (Ut(a - this.lat0) + (1 - Math.cos(r)) / Math.tan(a)));
	else if (Math.abs(a) <= 1e-10) i = this.a * o, s = -1 * this.ml0;
	else {
		var n = pa(this.a, this.e, Math.sin(a)) / Math.tan(a);
		i = n * Math.sin(r), s = this.a * ut(this.e0, this.e1, this.e2, this.e3, a) - this.ml0 + n * (1 - Math.cos(r));
	}
	return t.x = i + this.x0, t.y = s + this.y0, t;
}
function Bh(t) {
	var e, a, i = t.x - this.x0, s = t.y - this.y0, r, o, n, h, c;
	if (this.sphere) if (Math.abs(s + this.a * this.lat0) <= 1e-10) e = L(i / this.a + this.long0), a = 0;
	else {
		o = this.lat0 + s / this.a, n = i * i / this.a / this.a + o * o, h = o;
		var v;
		for (r = di; r; --r) if (v = Math.tan(h), c = -1 * (o * (h * v + 1) - h - .5 * (h * h + n) * v) / ((h - o) / v - 1), h += c, Math.abs(c) <= 1e-10) {
			a = h;
			break;
		}
		e = L(this.long0 + Math.asin(i * Math.tan(h) / this.a) / Math.sin(a));
	}
	else if (Math.abs(s + this.ml0) <= 1e-10) a = 0, e = L(this.long0 + i / this.a);
	else {
		o = (this.ml0 + s) / this.a, n = i * i / this.a / this.a + o * o, h = o;
		var l, _, E, g, S;
		for (r = di; r; --r) if (S = this.e * Math.sin(h), l = Math.sqrt(1 - S * S) * Math.tan(h), _ = this.a * ut(this.e0, this.e1, this.e2, this.e3, h), E = this.e0 - 2 * this.e1 * Math.cos(2 * h) + 4 * this.e2 * Math.cos(4 * h) - 6 * this.e3 * Math.cos(6 * h), g = _ / this.a, c = (o * (l * g + 1) - g - .5 * l * (g * g + n)) / (this.es * Math.sin(2 * h) * (g * g + n - 2 * o * g) / (4 * l) + (o - g) * (l * E - 2 / Math.sin(2 * h)) - E), h -= c, Math.abs(c) <= 1e-10) {
			a = h;
			break;
		}
		l = Math.sqrt(1 - this.es * Math.pow(Math.sin(a), 2)) * Math.tan(a), e = L(this.long0 + Math.asin(i * l / this.a) / Math.sin(a));
	}
	return t.x = e, t.y = a, t;
}
var qh = {
	init: Uh,
	forward: Dh,
	inverse: Bh,
	names: [
		"Polyconic",
		"American_Polyconic",
		"poly"
	]
};
function kh() {
	this.A = [], this.A[1] = .6399175073, this.A[2] = -.1358797613, this.A[3] = .063294409, this.A[4] = -.02526853, this.A[5] = .0117879, this.A[6] = -.0055161, this.A[7] = .0026906, this.A[8] = -.001333, this.A[9] = 67e-5, this.A[10] = -34e-5, this.B_re = [], this.B_im = [], this.B_re[1] = .7557853228, this.B_im[1] = 0, this.B_re[2] = .249204646, this.B_im[2] = .003371507, this.B_re[3] = -.001541739, this.B_im[3] = .04105856, this.B_re[4] = -.10162907, this.B_im[4] = .01727609, this.B_re[5] = -.26623489, this.B_im[5] = -.36249218, this.B_re[6] = -.6870983, this.B_im[6] = -1.1651967, this.C_re = [], this.C_im = [], this.C_re[1] = 1.3231270439, this.C_im[1] = 0, this.C_re[2] = -.577245789, this.C_im[2] = -.007809598, this.C_re[3] = .508307513, this.C_im[3] = -.112208952, this.C_re[4] = -.15094762, this.C_im[4] = .18200602, this.C_re[5] = 1.01418179, this.C_im[5] = 1.64497696, this.C_re[6] = 1.9660549, this.C_im[6] = 2.5127645, this.D = [], this.D[1] = 1.5627014243, this.D[2] = .5185406398, this.D[3] = -.03333098, this.D[4] = -.1052906, this.D[5] = -.0368594, this.D[6] = .007317, this.D[7] = .0122, this.D[8] = .00394, this.D[9] = -.0013;
}
function $h(t) {
	var e, a = t.x, i = t.y - this.lat0, s = a - this.long0, r = i / re * 1e-5, o = s, n = 1, h = 0;
	for (e = 1; e <= 10; e++) n = n * r, h = h + this.A[e] * n;
	var c = h, v = o, l = 1, _ = 0, E, g, S = 0, b = 0;
	for (e = 1; e <= 6; e++) E = l * c - _ * v, g = _ * c + l * v, l = E, _ = g, S = S + this.B_re[e] * l - this.B_im[e] * _, b = b + this.B_im[e] * l + this.B_re[e] * _;
	return t.x = b * this.a + this.x0, t.y = S * this.a + this.y0, t;
}
function zh(t) {
	var e, a = t.x, i = t.y, s = a - this.x0, r = (i - this.y0) / this.a, o = s / this.a, n = 1, h = 0, c, v, l = 0, _ = 0;
	for (e = 1; e <= 6; e++) c = n * r - h * o, v = h * r + n * o, n = c, h = v, l = l + this.C_re[e] * n - this.C_im[e] * h, _ = _ + this.C_im[e] * n + this.C_re[e] * h;
	for (var E = 0; E < this.iterations; E++) {
		var g = l, S = _, b, R, N = r, B = o;
		for (e = 2; e <= 6; e++) b = g * l - S * _, R = S * l + g * _, g = b, S = R, N = N + (e - 1) * (this.B_re[e] * g - this.B_im[e] * S), B = B + (e - 1) * (this.B_im[e] * g + this.B_re[e] * S);
		g = 1, S = 0;
		var W = this.B_re[1], H = this.B_im[1];
		for (e = 2; e <= 6; e++) b = g * l - S * _, R = S * l + g * _, g = b, S = R, W = W + e * (this.B_re[e] * g - this.B_im[e] * S), H = H + e * (this.B_im[e] * g + this.B_re[e] * S);
		var A = W * W + H * H;
		l = (N * W + B * H) / A, _ = (B * W - N * H) / A;
	}
	var q = l, k = _, $ = 1, x = 0;
	for (e = 1; e <= 9; e++) $ = $ * q, x = x + this.D[e] * $;
	var I = this.lat0 + x * re * 1e5;
	return t.x = this.long0 + k, t.y = I, t;
}
var Wh = {
	init: kh,
	forward: $h,
	inverse: zh,
	names: ["New_Zealand_Map_Grid", "nzmg"]
};
function Hh() {}
function Vh(t) {
	var e = t.x, a = t.y, i = L(e - this.long0), s = this.x0 + this.a * i, r = this.y0 + this.a * Math.log(Math.tan(Math.PI / 4 + a / 2.5)) * 1.25;
	return t.x = s, t.y = r, t;
}
function Kh(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e = L(this.long0 + t.x / this.a), a = 2.5 * (Math.atan(Math.exp(.8 * t.y / this.a)) - Math.PI / 4);
	return t.x = e, t.y = a, t;
}
var Qh = {
	init: Hh,
	forward: Vh,
	inverse: Kh,
	names: ["Miller_Cylindrical", "mill"]
}, Yh = 20;
function Jh() {
	this.sphere ? (this.n = 1, this.m = 0, this.es = 0, this.C_y = Math.sqrt((this.m + 1) / this.n), this.C_x = this.C_y / (this.m + 1)) : this.en = Ea(this.es);
}
function Zh(t) {
	var e, a, i = t.x, s = t.y;
	if (i = L(i - this.long0), this.sphere) {
		if (!this.m) s = this.n !== 1 ? Math.asin(this.n * Math.sin(s)) : s;
		else for (var r = this.n * Math.sin(s), o = Yh; o; --o) {
			var n = (this.m * s + Math.sin(s) - r) / (this.m + Math.cos(s));
			if (s -= n, Math.abs(n) < 1e-10) break;
		}
		e = this.a * this.C_x * i * (this.m + Math.cos(s)), a = this.a * this.C_y * s;
	} else {
		var h = Math.sin(s), c = Math.cos(s);
		a = this.a * Yt(s, h, c, this.en), e = this.a * i * c / Math.sqrt(1 - this.es * h * h);
	}
	return t.x = e, t.y = a, t;
}
function t0(t) {
	var e, a, i, s;
	return t.x -= this.x0, i = t.x / this.a, t.y -= this.y0, e = t.y / this.a, this.sphere ? (e /= this.C_y, i = i / (this.C_x * (this.m + Math.cos(e))), this.m ? e = Lt((this.m * e + Math.sin(e)) / this.n) : this.n !== 1 && (e = Lt(Math.sin(e) / this.n)), i = L(i + this.long0), e = Ut(e)) : (e = Sa(t.y / this.a, this.es, this.en), s = Math.abs(e), s < p ? (s = Math.sin(e), a = this.long0 + t.x * Math.sqrt(1 - this.es * s * s) / (this.a * Math.cos(e)), i = L(a)) : s - 1e-10 < p && (i = this.long0)), t.x = i, t.y = e, t;
}
var a0 = {
	init: Jh,
	forward: Zh,
	inverse: t0,
	names: ["Sinusoidal", "sinu"]
};
function i0() {}
function s0(t) {
	for (var e = t.x, a = t.y, i = L(e - this.long0), s = a, r = Math.PI * Math.sin(a);;) {
		var o = -(s + Math.sin(s) - r) / (1 + Math.cos(s));
		if (s += o, Math.abs(o) < 1e-10) break;
	}
	s /= 2, Math.PI / 2 - Math.abs(a) < 1e-10 && (i = 0);
	var n = .900316316158 * this.a * i * Math.cos(s) + this.x0, h = 1.4142135623731 * this.a * Math.sin(s) + this.y0;
	return t.x = n, t.y = h, t;
}
function r0(t) {
	var e, a;
	t.x -= this.x0, t.y -= this.y0, a = t.y / (1.4142135623731 * this.a), Math.abs(a) > .999999999999 && (a = .999999999999), e = Math.asin(a);
	var i = L(this.long0 + t.x / (.900316316158 * this.a * Math.cos(e)));
	i < -Math.PI && (i = -Math.PI), i > Math.PI && (i = Math.PI), a = (2 * e + Math.sin(2 * e)) / Math.PI, Math.abs(a) > 1 && (a = 1);
	var s = Math.asin(a);
	return t.x = i, t.y = s, t;
}
var o0 = {
	init: i0,
	forward: s0,
	inverse: r0,
	names: ["Mollweide", "moll"]
};
function h0() {
	Math.abs(this.lat1 + this.lat2) < 1e-10 || (this.lat2 = this.lat2 || this.lat1, this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = me(this.es), this.e1 = ye(this.es), this.e2 = Me(this.es), this.e3 = Ee(this.es), this.sin_phi = Math.sin(this.lat1), this.cos_phi = Math.cos(this.lat1), this.ms1 = Pt(this.e, this.sin_phi, this.cos_phi), this.ml1 = ut(this.e0, this.e1, this.e2, this.e3, this.lat1), Math.abs(this.lat1 - this.lat2) < 1e-10 ? this.ns = this.sin_phi : (this.sin_phi = Math.sin(this.lat2), this.cos_phi = Math.cos(this.lat2), this.ms2 = Pt(this.e, this.sin_phi, this.cos_phi), this.ml2 = ut(this.e0, this.e1, this.e2, this.e3, this.lat2), this.ns = (this.ms1 - this.ms2) / (this.ml2 - this.ml1)), this.g = this.ml1 + this.ms1 / this.ns, this.ml0 = ut(this.e0, this.e1, this.e2, this.e3, this.lat0), this.rh = this.a * (this.g - this.ml0));
}
function l0(t) {
	var e = t.x, a = t.y, i;
	if (this.sphere) i = this.a * (this.g - a);
	else {
		var s = ut(this.e0, this.e1, this.e2, this.e3, a);
		i = this.a * (this.g - s);
	}
	var r = this.ns * L(e - this.long0), o = this.x0 + i * Math.sin(r), n = this.y0 + this.rh - i * Math.cos(r);
	return t.x = o, t.y = n, t;
}
function f0(t) {
	t.x -= this.x0, t.y = this.rh - t.y + this.y0;
	var e, a, i, s;
	this.ns >= 0 ? (a = Math.sqrt(t.x * t.x + t.y * t.y), e = 1) : (a = -Math.sqrt(t.x * t.x + t.y * t.y), e = -1);
	var r = 0;
	if (a !== 0 && (r = Math.atan2(e * t.x, e * t.y)), this.sphere) return s = L(this.long0 + r / this.ns), i = Ut(this.g - a / this.a), t.x = s, t.y = i, t;
	return i = qe(this.g - a / this.a, this.e0, this.e1, this.e2, this.e3), s = L(this.long0 + r / this.ns), t.x = s, t.y = i, t;
}
var u0 = {
	init: h0,
	forward: l0,
	inverse: f0,
	names: ["Equidistant_Conic", "eqdc"]
};
function _0() {
	this.R = this.a;
}
function v0(t) {
	var e = t.x, a = t.y, i = L(e - this.long0), s, r;
	Math.abs(a) <= 1e-10 && (s = this.x0 + this.R * i, r = this.y0);
	var o = Lt(2 * Math.abs(a / Math.PI));
	(Math.abs(i) <= 1e-10 || Math.abs(Math.abs(a) - p) <= 1e-10) && (s = this.x0, a >= 0 ? r = this.y0 + Math.PI * this.R * Math.tan(.5 * o) : r = this.y0 + Math.PI * this.R * -Math.tan(.5 * o));
	var n = .5 * Math.abs(Math.PI / i - i / Math.PI), h = n * n, c = Math.sin(o), v = Math.cos(o), l = v / (c + v - 1), _ = l * l, E = l * (2 / c - 1), g = E * E, S = Math.PI * this.R * (n * (l - g) + Math.sqrt(h * (l - g) * (l - g) - (g + h) * (_ - g))) / (g + h);
	i < 0 && (S = -S), s = this.x0 + S;
	var b = h + l;
	return S = Math.PI * this.R * (E * b - n * Math.sqrt((g + h) * (h + 1) - b * b)) / (g + h), a >= 0 ? r = this.y0 + S : r = this.y0 - S, t.x = s, t.y = r, t;
}
function d0(t) {
	var e, a, i, s, r, o, n, h, c, v, l, _, E;
	return t.x -= this.x0, t.y -= this.y0, l = Math.PI * this.R, i = t.x / l, s = t.y / l, r = i * i + s * s, o = -Math.abs(s) * (1 + r), n = o - 2 * s * s + i * i, h = -2 * o + 1 + 2 * s * s + r * r, E = s * s / h + (2 * n * n * n / h / h / h - 9 * o * n / h / h) / 27, c = (o - n * n / 3 / h) / h, v = 2 * Math.sqrt(-c / 3), l = 3 * E / c / v, Math.abs(l) > 1 && (l >= 0 ? l = 1 : l = -1), _ = Math.acos(l) / 3, t.y >= 0 ? a = (-v * Math.cos(_ + Math.PI / 3) - n / 3 / h) * Math.PI : a = -(-v * Math.cos(_ + Math.PI / 3) - n / 3 / h) * Math.PI, Math.abs(i) < 1e-10 ? e = this.long0 : e = L(this.long0 + Math.PI * (r - 1 + Math.sqrt(1 + 2 * (i * i - s * s) + r * r)) / 2 / i), t.x = e, t.y = a, t;
}
var m0 = {
	init: _0,
	forward: v0,
	inverse: d0,
	names: [
		"Van_der_Grinten_I",
		"VanDerGrinten",
		"Van_der_Grinten",
		"vandg"
	]
};
function y0(t, e, a, i, s, r) {
	const o = i - e, n = Math.atan((1 - r) * Math.tan(t)), h = Math.atan((1 - r) * Math.tan(a)), c = Math.sin(n), v = Math.cos(n), l = Math.sin(h), _ = Math.cos(h);
	let E = o, g, S = 100, b, R, N, B, W, H, A, q, k, $, x, I, O, C;
	do {
		if (b = Math.sin(E), R = Math.cos(E), N = Math.sqrt(_ * b * (_ * b) + (v * l - c * _ * R) * (v * l - c * _ * R)), N === 0) return {
			azi1: 0,
			s12: 0
		};
		B = c * l + v * _ * R, W = Math.atan2(N, B), H = v * _ * b / N, A = 1 - H * H, q = A !== 0 ? B - 2 * c * l / A : 0, k = r / 16 * A * (4 + r * (4 - 3 * A)), g = E, E = o + (1 - k) * r * H * (W + k * N * (q + k * B * (-1 + 2 * q * q)));
	} while (Math.abs(E - g) > 1e-12 && --S > 0);
	return S === 0 ? {
		azi1: NaN,
		s12: NaN
	} : ($ = A * (s * s - s * (1 - r) * (s * (1 - r))) / (s * (1 - r) * (s * (1 - r))), x = 1 + $ / 16384 * (4096 + $ * (-768 + $ * (320 - 175 * $))), I = $ / 1024 * (256 + $ * (-128 + $ * (74 - 47 * $))), O = I * N * (q + I / 4 * (B * (-1 + 2 * q * q) - I / 6 * q * (-3 + 4 * N * N) * (-3 + 4 * q * q))), C = s * (1 - r) * x * (W - O), {
		azi1: Math.atan2(_ * b, v * l - c * _ * R),
		s12: C
	});
}
function M0(t, e, a, i, s, r) {
	const o = Math.atan((1 - r) * Math.tan(t)), n = Math.sin(o), h = Math.cos(o), c = Math.sin(a), v = Math.cos(a), l = Math.atan2(n, h * v), _ = h * c, E = 1 - _ * _, g = E * (s * s - s * (1 - r) * (s * (1 - r))) / (s * (1 - r) * (s * (1 - r))), S = 1 + g / 16384 * (4096 + g * (-768 + g * (320 - 175 * g))), b = g / 1024 * (256 + g * (-128 + g * (74 - 47 * g)));
	let R = i / (s * (1 - r) * S), N, B = 100, W, H, A, q;
	do
		W = Math.cos(2 * l + R), H = Math.sin(R), A = Math.cos(R), q = b * H * (W + b / 4 * (A * (-1 + 2 * W * W) - b / 6 * W * (-3 + 4 * H * H) * (-3 + 4 * W * W))), N = R, R = i / (s * (1 - r) * S) + q;
	while (Math.abs(R - N) > 1e-12 && --B > 0);
	if (B === 0) return {
		lat2: NaN,
		lon2: NaN
	};
	const k = n * H - h * A * v, $ = Math.atan2(n * A + h * H * v, (1 - r) * Math.sqrt(_ * _ + k * k)), x = Math.atan2(H * c, h * A - n * H * v), I = r / 16 * E * (4 + r * (4 - 3 * E));
	return {
		lat2: $,
		lon2: e + (x - (1 - I) * r * _ * (R + I * H * (W + I * A * (-1 + 2 * W * W))))
	};
}
function E0() {
	this.sin_p12 = Math.sin(this.lat0), this.cos_p12 = Math.cos(this.lat0), this.f = this.es / (1 + Math.sqrt(1 - this.es));
}
function S0(t) {
	var e = t.x, a = t.y, i = Math.sin(t.y), s = Math.cos(t.y), r = L(e - this.long0), o, n, h, c, v, l, _, E, g, S, b;
	return this.sphere ? Math.abs(this.sin_p12 - 1) <= 1e-10 ? (t.x = this.x0 + this.a * (p - a) * Math.sin(r), t.y = this.y0 - this.a * (p - a) * Math.cos(r), t) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (t.x = this.x0 + this.a * (p + a) * Math.sin(r), t.y = this.y0 + this.a * (p + a) * Math.cos(r), t) : (g = this.sin_p12 * i + this.cos_p12 * s * Math.cos(r), _ = Math.acos(g), E = _ ? _ / Math.sin(_) : 1, t.x = this.x0 + this.a * E * s * Math.sin(r), t.y = this.y0 + this.a * E * (this.cos_p12 * i - this.sin_p12 * s * Math.cos(r)), t) : (o = me(this.es), n = ye(this.es), h = Me(this.es), c = Ee(this.es), Math.abs(this.sin_p12 - 1) <= 1e-10 ? (v = this.a * ut(o, n, h, c, p), l = this.a * ut(o, n, h, c, a), t.x = this.x0 + (v - l) * Math.sin(r), t.y = this.y0 - (v - l) * Math.cos(r), t) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (v = this.a * ut(o, n, h, c, p), l = this.a * ut(o, n, h, c, a), t.x = this.x0 + (v + l) * Math.sin(r), t.y = this.y0 + (v + l) * Math.cos(r), t) : Math.abs(e) < 1e-10 && Math.abs(a - this.lat0) < 1e-10 ? (t.x = t.y = 0, t) : (S = y0(this.lat0, this.long0, a, e, this.a, this.f), b = S.azi1, t.x = S.s12 * Math.sin(b), t.y = S.s12 * Math.cos(b), t));
}
function w0(t) {
	t.x -= this.x0, t.y -= this.y0;
	var e, a, i, s, r, o, n, h, c, v, l, _, E, g, S, b;
	return this.sphere ? (e = Math.sqrt(t.x * t.x + t.y * t.y), e > 2 * p * this.a ? void 0 : (a = e / this.a, i = Math.sin(a), s = Math.cos(a), r = this.long0, Math.abs(e) <= 1e-10 ? o = this.lat0 : (o = Lt(s * this.sin_p12 + t.y * i * this.cos_p12 / e), n = Math.abs(this.lat0) - p, Math.abs(n) <= 1e-10 ? this.lat0 >= 0 ? r = L(this.long0 + Math.atan2(t.x, -t.y)) : r = L(this.long0 - Math.atan2(-t.x, t.y)) : r = L(this.long0 + Math.atan2(t.x * i, e * this.cos_p12 * s - t.y * this.sin_p12 * i))), t.x = r, t.y = o, t)) : (h = me(this.es), c = ye(this.es), v = Me(this.es), l = Ee(this.es), Math.abs(this.sin_p12 - 1) <= 1e-10 ? (_ = this.a * ut(h, c, v, l, p), e = Math.sqrt(t.x * t.x + t.y * t.y), E = _ - e, o = qe(E / this.a, h, c, v, l), r = L(this.long0 + Math.atan2(t.x, -1 * t.y)), t.x = r, t.y = o, t) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (_ = this.a * ut(h, c, v, l, p), e = Math.sqrt(t.x * t.x + t.y * t.y), E = e - _, o = qe(E / this.a, h, c, v, l), r = L(this.long0 + Math.atan2(t.x, t.y)), t.x = r, t.y = o, t) : (g = Math.atan2(t.x, t.y), S = Math.sqrt(t.x * t.x + t.y * t.y), b = M0(this.lat0, this.long0, g, S, this.a, this.f), t.x = b.lon2, t.y = b.lat2, t));
}
var P0 = {
	init: E0,
	forward: S0,
	inverse: w0,
	names: ["Azimuthal_Equidistant", "aeqd"]
};
function A0() {
	this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0);
}
function p0(t) {
	var e, a, i, s, r, o, n, h, c = t.x, v = t.y;
	return i = L(c - this.long0), e = Math.sin(v), a = Math.cos(v), s = Math.cos(i), o = this.sin_p14 * e + this.cos_p14 * a * s, r = 1, (o > 0 || Math.abs(o) <= 1e-10) && (n = this.a * r * a * Math.sin(i), h = this.y0 + this.a * r * (this.cos_p14 * e - this.sin_p14 * a * s)), t.x = n, t.y = h, t;
}
function x0(t) {
	var e, a, i, s, r, o, n;
	return t.x -= this.x0, t.y -= this.y0, e = Math.sqrt(t.x * t.x + t.y * t.y), a = Lt(e / this.a), i = Math.sin(a), s = Math.cos(a), o = this.long0, Math.abs(e) <= 1e-10 ? (n = this.lat0, t.x = o, t.y = n, t) : (n = Lt(s * this.sin_p14 + t.y * i * this.cos_p14 / e), r = Math.abs(this.lat0) - p, Math.abs(r) <= 1e-10 ? (this.lat0 >= 0 ? o = L(this.long0 + Math.atan2(t.x, -t.y)) : o = L(this.long0 - Math.atan2(-t.x, t.y)), t.x = o, t.y = n, t) : (o = L(this.long0 + Math.atan2(t.x * i, e * this.cos_p14 * s - t.y * this.sin_p14 * i)), t.x = o, t.y = n, t));
}
var N0 = {
	init: A0,
	forward: p0,
	inverse: x0,
	names: ["ortho"]
}, rt = {
	FRONT: 1,
	RIGHT: 2,
	BACK: 3,
	LEFT: 4,
	TOP: 5,
	BOTTOM: 6
}, J = {
	AREA_0: 1,
	AREA_1: 2,
	AREA_2: 3,
	AREA_3: 4
};
function R0() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Quadrilateralized Spherical Cube", this.lat0 >= p - Y / 2 ? this.face = rt.TOP : this.lat0 <= -(p - Y / 2) ? this.face = rt.BOTTOM : Math.abs(this.long0) <= Y ? this.face = rt.FRONT : Math.abs(this.long0) <= p + Y ? this.face = this.long0 > 0 ? rt.RIGHT : rt.LEFT : this.face = rt.BACK, this.es !== 0 && (this.one_minus_f = 1 - (this.a - this.b) / this.a, this.one_minus_f_squared = this.one_minus_f * this.one_minus_f);
}
function I0(t) {
	var e = {
		x: 0,
		y: 0
	}, a, i, s, r, o, n, h = { value: 0 };
	if (t.x -= this.long0, this.es !== 0 ? a = Math.atan(this.one_minus_f_squared * Math.tan(t.y)) : a = t.y, i = t.x, this.face === rt.TOP) r = p - a, i >= Y && i <= p + Y ? (h.value = J.AREA_0, s = i - p) : i > p + Y || i <= -(p + Y) ? (h.value = J.AREA_1, s = i > 0 ? i - nt : i + nt) : i > -(p + Y) && i <= -Y ? (h.value = J.AREA_2, s = i + p) : (h.value = J.AREA_3, s = i);
	else if (this.face === rt.BOTTOM) r = p + a, i >= Y && i <= p + Y ? (h.value = J.AREA_0, s = -i + p) : i < Y && i >= -Y ? (h.value = J.AREA_1, s = -i) : i < -Y && i >= -(p + Y) ? (h.value = J.AREA_2, s = -i - p) : (h.value = J.AREA_3, s = i > 0 ? -i + nt : -i - nt);
	else {
		var c, v, l, _, E, g, S;
		this.face === rt.RIGHT ? i = Vt(i, +p) : this.face === rt.BACK ? i = Vt(i, +nt) : this.face === rt.LEFT && (i = Vt(i, -p)), _ = Math.sin(a), E = Math.cos(a), g = Math.sin(i), S = Math.cos(i), c = E * S, v = E * g, l = _, this.face === rt.FRONT ? (r = Math.acos(c), s = Re(r, l, v, h)) : this.face === rt.RIGHT ? (r = Math.acos(v), s = Re(r, l, -c, h)) : this.face === rt.BACK ? (r = Math.acos(-c), s = Re(r, l, -v, h)) : this.face === rt.LEFT ? (r = Math.acos(-v), s = Re(r, l, c, h)) : (r = s = 0, h.value = J.AREA_0);
	}
	return n = Math.atan(12 / nt * (s + Math.acos(Math.sin(s) * Math.cos(Y)) - p)), o = Math.sqrt((1 - Math.cos(r)) / (Math.cos(n) * Math.cos(n)) / (1 - Math.cos(Math.atan(1 / Math.cos(s))))), h.value === J.AREA_1 ? n += p : h.value === J.AREA_2 ? n += nt : h.value === J.AREA_3 && (n += 1.5 * nt), e.x = o * Math.cos(n), e.y = o * Math.sin(n), e.x = e.x * this.a + this.x0, e.y = e.y * this.a + this.y0, t.x = e.x, t.y = e.y, t;
}
function T0(t) {
	var e = {
		lam: 0,
		phi: 0
	}, a, i, s, r, o, n, h, c, v, l = { value: 0 };
	if (t.x = (t.x - this.x0) / this.a, t.y = (t.y - this.y0) / this.a, i = Math.atan(Math.sqrt(t.x * t.x + t.y * t.y)), a = Math.atan2(t.y, t.x), t.x >= 0 && t.x >= Math.abs(t.y) ? l.value = J.AREA_0 : t.y >= 0 && t.y >= Math.abs(t.x) ? (l.value = J.AREA_1, a -= p) : t.x < 0 && -t.x >= Math.abs(t.y) ? (l.value = J.AREA_2, a = a < 0 ? a + nt : a - nt) : (l.value = J.AREA_3, a += p), v = nt / 12 * Math.tan(a), o = Math.sin(v) / (Math.cos(v) - 1 / Math.sqrt(2)), n = Math.atan(o), s = Math.cos(a), r = Math.tan(i), h = 1 - s * s * r * r * (1 - Math.cos(Math.atan(1 / Math.cos(n)))), h < -1 ? h = -1 : h > 1 && (h = 1), this.face === rt.TOP) c = Math.acos(h), e.phi = p - c, l.value === J.AREA_0 ? e.lam = n + p : l.value === J.AREA_1 ? e.lam = n < 0 ? n + nt : n - nt : l.value === J.AREA_2 ? e.lam = n - p : e.lam = n;
	else if (this.face === rt.BOTTOM) c = Math.acos(h), e.phi = c - p, l.value === J.AREA_0 ? e.lam = -n + p : l.value === J.AREA_1 ? e.lam = -n : l.value === J.AREA_2 ? e.lam = -n - p : e.lam = n < 0 ? -n - nt : -n + nt;
	else {
		var _ = h, E, g;
		v = _ * _, v >= 1 ? g = 0 : g = Math.sqrt(1 - v) * Math.sin(n), v += g * g, v >= 1 ? E = 0 : E = Math.sqrt(1 - v), l.value === J.AREA_1 ? (v = E, E = -g, g = v) : l.value === J.AREA_2 ? (E = -E, g = -g) : l.value === J.AREA_3 && (v = E, E = g, g = -v), this.face === rt.RIGHT ? (v = _, _ = -E, E = v) : this.face === rt.BACK ? (_ = -_, E = -E) : this.face === rt.LEFT && (v = _, _ = E, E = -v), e.phi = Math.acos(-g) - p, e.lam = Math.atan2(E, _), this.face === rt.RIGHT ? e.lam = Vt(e.lam, -p) : this.face === rt.BACK ? e.lam = Vt(e.lam, -nt) : this.face === rt.LEFT && (e.lam = Vt(e.lam, +p));
	}
	if (this.es !== 0) {
		var S = e.phi < 0 ? 1 : 0, b = Math.tan(e.phi), R = this.b / Math.sqrt(b * b + this.one_minus_f_squared);
		e.phi = Math.atan(Math.sqrt(this.a * this.a - R * R) / (this.one_minus_f * R)), S && (e.phi = -e.phi);
	}
	return e.lam += this.long0, t.x = e.lam, t.y = e.phi, t;
}
function Re(t, e, a, i) {
	var s;
	return t < 1e-10 ? (i.value = J.AREA_0, s = 0) : (s = Math.atan2(e, a), Math.abs(s) <= Y ? i.value = J.AREA_0 : s > Y && s <= p + Y ? (i.value = J.AREA_1, s -= p) : s > p + Y || s <= -(p + Y) ? (i.value = J.AREA_2, s = s >= 0 ? s - nt : s + nt) : (i.value = J.AREA_3, s += p)), s;
}
function Vt(t, e) {
	var a = t + e;
	return a < -3.14159265359 ? a += ue : a > 3.14159265359 && (a -= ue), a;
}
var O0 = {
	init: R0,
	forward: I0,
	inverse: T0,
	names: [
		"Quadrilateralized Spherical Cube",
		"Quadrilateralized_Spherical_Cube",
		"qsc"
	]
}, va = [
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
], ie = [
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
], Hi = .8487, Vi = 1.3523, Ki = Xt / 5, L0 = 1 / Ki, Ht = 18, ke = function(t, e) {
	return t[0] + e * (t[1] + e * (t[2] + e * t[3]));
}, U0 = function(t, e) {
	return t[1] + e * (2 * t[2] + e * 3 * t[3]);
};
function D0(t, e, a, i) {
	for (var s = e; i; --i) {
		var r = t(s);
		if (s -= r, Math.abs(r) < a) break;
	}
	return s;
}
function B0() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.long0 = this.long0 || 0, this.es = 0, this.title = this.title || "Robinson";
}
function F0(t) {
	var e = L(t.x - this.long0), a = Math.abs(t.y), i = Math.floor(a * Ki);
	i < 0 ? i = 0 : i >= Ht && (i = Ht - 1), a = Xt * (a - L0 * i);
	var s = {
		x: ke(va[i], a) * e,
		y: ke(ie[i], a)
	};
	return t.y < 0 && (s.y = -s.y), s.x = s.x * this.a * Hi + this.x0, s.y = s.y * this.a * Vi + this.y0, s;
}
function q0(t) {
	var e = {
		x: (t.x - this.x0) / (this.a * Hi),
		y: Math.abs(t.y - this.y0) / (this.a * Vi)
	};
	if (e.y >= 1) e.x /= va[Ht][0], e.y = t.y < 0 ? -p : p;
	else {
		var a = Math.floor(e.y * Ht);
		for (a < 0 ? a = 0 : a >= Ht && (a = Ht - 1);;) if (ie[a][0] > e.y) --a;
		else if (ie[a + 1][0] <= e.y) ++a;
		else break;
		var i = ie[a], s = 5 * (e.y - i[0]) / (ie[a + 1][0] - i[0]);
		s = D0(function(r) {
			return (ke(i, r) - e.y) / U0(i, r);
		}, s, Pi, 100), e.x /= ke(va[a], s), e.y = (5 * a + s) * ht, t.y < 0 && (e.y = -e.y);
	}
	return e.x = L(e.x + this.long0), e;
}
var $0 = {
	init: B0,
	forward: F0,
	inverse: q0,
	names: ["Robinson", "robin"]
};
function z0() {
	this.name = "geocent";
}
function j0(t) {
	return Li(t, this.es, this.a);
}
function W0(t) {
	return Ui(t, this.es, this.a, this.b);
}
var V0 = {
	init: z0,
	forward: j0,
	inverse: W0,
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
}, te = {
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
function K0() {
	if (Object.keys(te).forEach(function(a) {
		if (typeof this[a] > "u") this[a] = te[a].def;
		else {
			if (te[a].num && isNaN(this[a])) throw new Error("Invalid parameter value, must be numeric " + a + " = " + this[a]);
			te[a].num && (this[a] = parseFloat(this[a]));
		}
		te[a].degrees && (this[a] = this[a] * ht);
	}.bind(this)), Math.abs(Math.abs(this.lat0) - p) < 1e-10 ? this.mode = this.lat0 < 0 ? ft.S_POLE : ft.N_POLE : Math.abs(this.lat0) < 1e-10 ? this.mode = ft.EQUIT : (this.mode = ft.OBLIQ, this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0)), this.pn1 = this.h / this.a, this.pn1 <= 0 || this.pn1 > 1e10) throw new Error("Invalid height");
	this.p = 1 + this.pn1, this.rp = 1 / this.p, this.h1 = 1 / this.pn1, this.pfact = (this.p + 1) * this.h1, this.es = 0;
	var t = this.tilt, e = this.azi;
	this.cg = Math.cos(e), this.sg = Math.sin(e), this.cw = Math.cos(t), this.sw = Math.sin(t);
}
function X0(t) {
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
function Q0(t) {
	t.x /= this.a, t.y /= this.a;
	var e = {
		x: t.x,
		y: t.y
	}, a, i, s = 1 / (this.pn1 - t.y * this.sw);
	a = this.pn1 * t.x * s, i = this.pn1 * t.y * this.cw * s, t.x = a * this.cg + i * this.sg, t.y = i * this.cg - a * this.sg;
	var r = vt(t.x, t.y);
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
var J0 = {
	init: K0,
	forward: X0,
	inverse: Q0,
	names: ["Tilted_Perspective", "tpers"]
};
function Z0() {
	if (this.flip_axis = this.sweep === "x" ? 1 : 0, this.h = Number(this.h), this.radius_g_1 = this.h / this.a, this.radius_g_1 <= 0 || this.radius_g_1 > 1e10) throw new Error();
	if (this.radius_g = 1 + this.radius_g_1, this.C = this.radius_g * this.radius_g - 1, this.es !== 0) {
		var t = 1 - this.es, e = 1 / t;
		this.radius_p = Math.sqrt(t), this.radius_p2 = t, this.radius_p_inv2 = e, this.shape = "ellipse";
	} else this.radius_p = 1, this.radius_p2 = 1, this.radius_p_inv2 = 1, this.shape = "sphere";
	this.title || (this.title = "Geostationary Satellite View");
}
function t1(t) {
	var e = t.x, a = t.y, i, s, r, o;
	if (e = e - this.long0, this.shape === "ellipse") {
		a = Math.atan(this.radius_p2 * Math.tan(a));
		var n = this.radius_p / vt(this.radius_p * Math.cos(a), Math.sin(a));
		if (s = n * Math.cos(e) * Math.cos(a), r = n * Math.sin(e) * Math.cos(a), o = n * Math.sin(a), (this.radius_g - s) * s - r * r - o * o * this.radius_p_inv2 < 0) return t.x = NaN, t.y = NaN, t;
		i = this.radius_g - s, this.flip_axis ? (t.x = this.radius_g_1 * Math.atan(r / vt(o, i)), t.y = this.radius_g_1 * Math.atan(o / i)) : (t.x = this.radius_g_1 * Math.atan(r / i), t.y = this.radius_g_1 * Math.atan(o / vt(r, i)));
	} else this.shape === "sphere" && (i = Math.cos(a), s = Math.cos(e) * i, r = Math.sin(e) * i, o = Math.sin(a), i = this.radius_g - s, this.flip_axis ? (t.x = this.radius_g_1 * Math.atan(r / vt(o, i)), t.y = this.radius_g_1 * Math.atan(o / i)) : (t.x = this.radius_g_1 * Math.atan(r / i), t.y = this.radius_g_1 * Math.atan(o / vt(r, i))));
	return t.x = t.x * this.a, t.y = t.y * this.a, t;
}
function e1(t) {
	var e = -1, a = 0, i = 0, s, r, o, n;
	if (t.x = t.x / this.a, t.y = t.y / this.a, this.shape === "ellipse") {
		this.flip_axis ? (i = Math.tan(t.y / this.radius_g_1), a = Math.tan(t.x / this.radius_g_1) * vt(1, i)) : (a = Math.tan(t.x / this.radius_g_1), i = Math.tan(t.y / this.radius_g_1) * vt(1, a));
		var h = i / this.radius_p;
		if (s = a * a + h * h + e * e, r = 2 * this.radius_g * e, o = r * r - 4 * s * this.C, o < 0) return t.x = NaN, t.y = NaN, t;
		n = (-r - Math.sqrt(o)) / (2 * s), e = this.radius_g + n * e, a *= n, i *= n, t.x = Math.atan2(a, e), t.y = Math.atan(i * Math.cos(t.x) / e), t.y = Math.atan(this.radius_p_inv2 * Math.tan(t.y));
	} else if (this.shape === "sphere") {
		if (this.flip_axis ? (i = Math.tan(t.y / this.radius_g_1), a = Math.tan(t.x / this.radius_g_1) * Math.sqrt(1 + i * i)) : (a = Math.tan(t.x / this.radius_g_1), i = Math.tan(t.y / this.radius_g_1) * Math.sqrt(1 + a * a)), s = a * a + i * i + e * e, r = 2 * this.radius_g * e, o = r * r - 4 * s * this.C, o < 0) return t.x = NaN, t.y = NaN, t;
		n = (-r - Math.sqrt(o)) / (2 * s), e = this.radius_g + n * e, a *= n, i *= n, t.x = Math.atan2(a, e), t.y = Math.atan(i * Math.cos(t.x) / e);
	}
	return t.x = t.x + this.long0, t;
}
var i1 = {
	init: Z0,
	forward: t1,
	inverse: e1,
	names: [
		"Geostationary Satellite View",
		"Geostationary_Satellite",
		"geos"
	]
}, ne = 1.340264, oe = -.081106, he = 893e-6, le = .003796, $e = Math.sqrt(3) / 2;
function s1() {
	this.es = 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0;
}
function r1(t) {
	var e = L(t.x - this.long0), a = t.y, i = Math.asin($e * Math.sin(a)), s = i * i, r = s * s * s;
	return t.x = e * Math.cos(i) / ($e * (ne + 3 * oe * s + r * (7 * he + 9 * le * s))), t.y = i * (ne + oe * s + r * (he + le * s)), t.x = this.a * t.x + this.x0, t.y = this.a * t.y + this.y0, t;
}
function n1(t) {
	t.x = (t.x - this.x0) / this.a, t.y = (t.y - this.y0) / this.a;
	for (var e = 1e-9, a = 12, i = t.y, s, r, o, n, h, c = 0; c < a && (s = i * i, r = s * s * s, o = i * (ne + oe * s + r * (he + le * s)) - t.y, n = ne + 3 * oe * s + r * (7 * he + 9 * le * s), i -= h = o / n, !(Math.abs(h) < e)); ++c);
	return s = i * i, r = s * s * s, t.x = $e * t.x * (ne + 3 * oe * s + r * (7 * he + 9 * le * s)) / Math.cos(i), t.y = Math.asin(Math.sin(i) / $e), t.x = L(t.x + this.long0), t;
}
var h1 = {
	init: s1,
	forward: r1,
	inverse: n1,
	names: [
		"eqearth",
		"Equal Earth",
		"Equal_Earth"
	]
}, de = 1e-10;
function l1() {
	var t;
	if (this.phi1 = this.lat1, Math.abs(this.phi1) < de) throw new Error();
	this.es ? (this.en = Ea(this.es), this.m1 = Yt(this.phi1, this.am1 = Math.sin(this.phi1), t = Math.cos(this.phi1), this.en), this.am1 = t / (Math.sqrt(1 - this.es * this.am1 * this.am1) * this.am1), this.inverse = c1, this.forward = f1) : (Math.abs(this.phi1) + de >= p ? this.cphi1 = 0 : this.cphi1 = 1 / Math.tan(this.phi1), this.inverse = _1, this.forward = u1);
}
function f1(t) {
	var e = L(t.x - (this.long0 || 0)), a = t.y, i = this.am1 + this.m1 - Yt(a, s = Math.sin(a), r = Math.cos(a), this.en), s = r * e / (i * Math.sqrt(1 - this.es * s * s)), r;
	return t.x = i * Math.sin(s), t.y = this.am1 - i * Math.cos(s), t.x = this.a * t.x + (this.x0 || 0), t.y = this.a * t.y + (this.y0 || 0), t;
}
function c1(t) {
	t.x = (t.x - (this.x0 || 0)) / this.a, t.y = (t.y - (this.y0 || 0)) / this.a;
	var e, a = vt(t.x, t.y = this.am1 - t.y), i, s = Sa(this.am1 + this.m1 - a, this.es, this.en);
	if ((e = Math.abs(s)) < p) e = Math.sin(s), i = a * Math.atan2(t.x, t.y) * Math.sqrt(1 - this.es * e * e) / Math.cos(s);
	else if (Math.abs(e - p) <= de) i = 0;
	else throw new Error();
	return t.x = L(i + (this.long0 || 0)), t.y = Ut(s), t;
}
function u1(t) {
	var e = L(t.x - (this.long0 || 0)), a = t.y, i, s = this.cphi1 + this.phi1 - a;
	return Math.abs(s) > de ? (t.x = s * Math.sin(i = e * Math.cos(a) / s), t.y = this.cphi1 - s * Math.cos(i)) : t.x = t.y = 0, t.x = this.a * t.x + (this.x0 || 0), t.y = this.a * t.y + (this.y0 || 0), t;
}
function _1(t) {
	t.x = (t.x - (this.x0 || 0)) / this.a, t.y = (t.y - (this.y0 || 0)) / this.a;
	var e, a, i = vt(t.x, t.y = this.cphi1 - t.y);
	if (a = this.cphi1 + this.phi1 - i, Math.abs(a) > p) throw new Error();
	return Math.abs(Math.abs(a) - p) <= de ? e = 0 : e = i * Math.atan2(t.x, t.y) / Math.cos(a), t.x = L(e + (this.long0 || 0)), t.y = Ut(a), t;
}
var d1 = {
	init: l1,
	names: ["bonne", "Bonne (Werner lat_1=90)"]
};
function g1(t) {
	t.Proj.projections.add(Te), t.Proj.projections.add(Ce), t.Proj.projections.add(uo), t.Proj.projections.add(bo), t.Proj.projections.add(Go), t.Proj.projections.add(Co), t.Proj.projections.add(Fo), t.Proj.projections.add(jo), t.Proj.projections.add(Xo), t.Proj.projections.add(th), t.Proj.projections.add(_h), t.Proj.projections.add(Mh), t.Proj.projections.add(Ph), t.Proj.projections.add(Rh), t.Proj.projections.add(Lh), t.Proj.projections.add(qh), t.Proj.projections.add(Wh), t.Proj.projections.add(Qh), t.Proj.projections.add(a0), t.Proj.projections.add(o0), t.Proj.projections.add(u0), t.Proj.projections.add(m0), t.Proj.projections.add(P0), t.Proj.projections.add(N0), t.Proj.projections.add(O0), t.Proj.projections.add($0), t.Proj.projections.add(V0), t.Proj.projections.add(J0), t.Proj.projections.add(i1), t.Proj.projections.add(h1), t.Proj.projections.add(d1);
}
const Oe = Object.assign(Nn, {
	defaultDatum: "WGS84",
	Proj: wt,
	WGS84: new wt("WGS84"),
	Point: Qt,
	toPoint: Di,
	defs: ct,
	nadgrid: cn,
	transform: Fe,
	mgrs: Rn,
	version: "__VERSION__"
});
g1(Oe);
bi("@carma-commons/utils proj4helpers is deprecated: Use @carma-geo/proj");
Oe("EPSG:3857"), Oe("EPSG:4326"), Oe("+proj=utm +zone=32 +ellps=GRS80 +units=m +no_defs");
const Xi = {
	TWO_D: "2d",
	THREE_D: "3d",
	UNSET: "unset"
};
Xi.TWO_D;
Xi.THREE_D;
bi("@carma-commons/utils window is deprecated, use @carma-commons/dom/window instead");
const m1 = 256 * 1024 ** 2, y1 = (t) => or({
	capacityBytes: m1,
	adaptiveCapacity: !0,
	producerEpoch: t
}), xa = "mesh-base-render-v0.1", Bt = {
	initialize: "initialize",
	get: "get",
	put: "put",
	confirm: "confirm",
	markUsed: "markUsed",
	invalidate: "invalidate"
}, M1 = (t) => JSON.stringify([
	We(t.sourceUrl),
	t.sourceRevision,
	t.buildId,
	xa
]), We = (t) => {
	const e = new URL(t);
	return e.hash = "", e.href;
}, E1 = (t, e, a) => JSON.stringify([
	We(t),
	e,
	a
]), Qi = (t, e) => t.format === "mesh-base-render-v0.1" && t.sourceUrl === We(e.sourceUrl) && t.sourceRevision === e.sourceRevision && t.buildId === e.buildId && Number.isFinite(t.extentError) && t.extentError > 0 && Number.isFinite(t.residentBytes) && t.residentBytes > 0 && Array.isArray(t.urls) && t.urls.length > 0 && t.urls.length <= 4096 && t.urls.every((a) => typeof a == "string" && a.length > 0) && new Set(t.urls).size === t.urls.length, S1 = (t, e) => {
	try {
		const a = JSON.parse(t);
		return Array.isArray(a) && a.length === 4 && a[0] === We(e) && a[3] === "mesh-base-render-v0.1";
	} catch {
		return !1;
	}
}, gi = self;
let It = null, Kt = "", ze = "", fe = "";
const w1 = "mesh-resident-base", At = () => It.register(w1, xa), bt = () => M1({
	sourceUrl: Kt,
	sourceRevision: ze,
	buildId: fe
}), se = (t) => E1(Kt, bt(), t);
async function b1(t, e = !1) {
	return Qi(t, {
		sourceUrl: Kt,
		sourceRevision: ze,
		buildId: fe
	}) ? At().protectTree(bt(), t.urls, {
		replace: e,
		manifest: {
			key: se("manifest"),
			value: t,
			bytes: JSON.stringify(t).length * 2
		}
	}) : !1;
}
gi.onmessage = async ({ data: t }) => {
	let e = null;
	try {
		if (t.operation === Bt.initialize) {
			It?.close(), Kt = t.sourceUrl, ze = t.sourceRevision, fe = t.buildId, It = y1(`${fe}:${xa}`);
			const i = await At().inspect(), s = new Set(i?.map((o) => o.tree?.identity).filter((o) => !!o && o !== bt() && S1(o, Kt)));
			for (const o of s) await At().invalidateTree(o);
			const r = await At().get(se("manifest"), { touch: !1 });
			e = r && await b1(r.value, !0) ? r.value : null;
		} else if (It && t.operation === Bt.invalidate) e = await At().invalidateTree(bt()) > 0;
		else if (It && t.operation === Bt.get) {
			if (e = (await At().get(se(t.url), {
				touch: !1,
				tree: {
					identity: bt(),
					node: t.url
				}
			}))?.value ?? null, e && typeof e == "object" && "textures" in e && (e.cacheIdentity !== bt() || e.contentUrl !== t.url || e.version !== "mesh-base-render-v0.1")) {
				for (const i of Object.values(e.textures)) i.image.close();
				e = null;
			}
		} else It && t.operation === Bt.markUsed ? e = await At().markTreeUsed(bt(), t.nodes) > 0 : It && t.operation === Bt.put ? t.tree.identity === bt() && t.tree.node === t.url && t.record.version === "mesh-base-render-v0.1" && (e = await At().put(se(t.url), {
			...t.record,
			cacheIdentity: bt(),
			contentUrl: t.url
		}, {
			bytes: t.record.bytes,
			tree: t.tree
		})) : It && t.operation === Bt.confirm && Qi(t.manifest, {
			sourceUrl: Kt,
			sourceRevision: ze,
			buildId: fe
		}) && (e = await At().protectTree(bt(), t.manifest.urls, {
			replace: !0,
			manifest: {
				key: se("manifest"),
				value: t.manifest,
				bytes: JSON.stringify(t.manifest).length * 2
			}
		}));
	} catch {}
	if (t.operation === Bt.put) for (const i of Object.values(t.record.textures)) i.image.close();
	const a = /* @__PURE__ */ new Set();
	if (e && typeof e == "object" && "textures" in e) {
		for (const i of Object.values(e.textures)) a.add(i.image);
		for (const i of e.geometries) {
			for (const s of Object.values(i.attributes)) a.add(s.array.buffer);
			i.index && a.add(i.index.array.buffer);
		}
	}
	gi.postMessage({
		id: t.id,
		value: e
	}, [...a]);
};
