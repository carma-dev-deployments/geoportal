var kc = Object.create, Go = Object.defineProperty, Vc = Object.getOwnPropertyDescriptor, qc = Object.getOwnPropertyNames, jc = Object.getPrototypeOf, zo = Object.prototype.hasOwnProperty, An = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), Hc = (e, t, r, i) => {
	if (t && typeof t == "object" || typeof t == "function") for (let s of qc(t)) !zo.call(e, s) && s !== r && (i = Vc(t, s), Go(e, s, {
		get: i && i.get && !i.configurable ? i.get : () => t[s],
		enumerable: !i || i.enumerable
	}));
	return e;
}, Wc = (e, t, r) => (r = e != null ? kc(jc(e)) : {}, Hc(t || !e || !e.__esModule || !zo.call(e, "default") ? Go(r, "default", {
	value: e,
	enumerable: !0
}) : r, e)), _i = ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (t, r) => (typeof require < "u" ? require : t)[r] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
const it = {
	READ_HEIGHT_METADATA: "read-height-metadata",
	WRITE_HEIGHT_METADATA: "write-height-metadata",
	READ_CACHE: "read-cache",
	WRITE_CACHE: "write-cache",
	CACHE_COST: "cache-cost",
	PROTECT_CACHE: "protect-cache",
	MARK_CACHE_USED: "mark-cache-used",
	CALIBRATE_CACHE: "calibrate-cache",
	SELECT: "select",
	PARTITION: "partition",
	STITCH: "stitch",
	DECODE: "decode",
	REMESH: "remesh",
	PROJECT: "project",
	PROJECT_ECEF: "project-ecef"
}, $c = { CANCEL_CURRENT: "cancel-current" }, Yc = (e, { allowAlpha: t = !1 } = {}) => {
	let r = e.startsWith("#") ? e.slice(1) : e;
	if ((r.length === 3 || t && r.length === 4) && (r = r.split("").map((i) => i + i).join("")), !(t ? r.length === 6 || r.length === 8 : r.length === 6) || !/^[0-9a-fA-F]+$/.test(r)) throw new Error(`Invalid hex color "${e}"`);
	return r;
}, As = {
	TRANSPARENT: 0,
	MIN_8BIT: 1 / 255,
	OPAQUE: 1
}, xt = (e) => {
	const t = Yc(e, { allowAlpha: !0 }), r = parseInt(t.slice(0, 2), 16), i = parseInt(t.slice(2, 4), 16), s = parseInt(t.slice(4, 6), 16), n = t.length === 8 ? parseInt(t.slice(6, 8), 16) : 255;
	return [
		r / 255,
		i / 255,
		s / 255,
		n / 255
	];
}, bt = {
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
xt(bt.LIGHTGRAY), xt(bt.GRAY), xt(bt.DARKGRAY), xt(bt.AXIS_EAST), xt(bt.AXIS_NORTH), xt(bt.AXIS_UP), xt(bt.NEUTRAL_WHITE), xt(bt.NEUTRAL_BLACK), xt(bt.NEUTRAL_SURFACE_SUBTLE), xt(bt.NEUTRAL_BORDER_SUBTLE), xt(bt.NEUTRAL_TEXT_PRIMARY), xt(bt.NEUTRAL_TEXT_MUTED), xt(bt.NEUTRAL_TEXT_STRONG), xt(bt.NEUTRAL_BORDER_DEFAULT), xt(bt.NEUTRAL_BORDER_INPUT), xt(bt.STATE_FOCUS_BACKGROUND_WARM), xt(bt.STATE_FOCUS_OUTLINE), xt(bt.ACCENT_MEASUREMENTS), xt(bt.ACCENT_NEUTRALS), xt(bt.ACCENT_NEUTRALS_HOVER), xt(bt.LEAFLET_BLUE), xt(bt.WUPP_BLUE), xt(bt.WUPP_BLUE_DARK), As.MIN_8BIT, As.MIN_8BIT, As.MIN_8BIT;
var Xc = An(((e) => {
	var t = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, r = Object.assign, i = {};
	function s(h, c, u) {
		this.props = h, this.context = c, this.refs = i, this.updater = u || t;
	}
	s.prototype.isReactComponent = {}, s.prototype.setState = function(h, c) {
		if (typeof h != "object" && typeof h != "function" && h != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, h, c, "setState");
	}, s.prototype.forceUpdate = function(h) {
		this.updater.enqueueForceUpdate(this, h, "forceUpdate");
	};
	function n() {}
	n.prototype = s.prototype;
	function a(h, c, u) {
		this.props = h, this.context = c, this.refs = i, this.updater = u || t;
	}
	var o = a.prototype = new n();
	o.constructor = a, r(o, s.prototype), o.isPureReactComponent = !0;
}));
An(((e, t) => {
	t.exports = Xc();
}))();
const Ts = {
	LOCAL_DEV: "localDev",
	DEV: "dev",
	PR: "pr",
	LIVE: "live"
};
Ts.LOCAL_DEV, Ts.DEV, Ts.PR;
const sn = (e) => e !== null && typeof e == "object" && [e.identity, e.node].every((t) => typeof t == "string" && t.length > 0) && (e.parent === null || typeof e.parent == "string" && e.parent.length > 0 && e.parent !== e.node) && Number.isSafeInteger(e.level) && e.level >= 0 && (e.protected === void 0 || typeof e.protected == "boolean"), Zr = (e, t) => e.namespace === t.namespace && e.version === t.version && e.tree !== void 0 && t.tree !== void 0 && e.tree.identity === t.tree.identity, Tn = (e, t) => {
	if (!t.tree || !sn(t.tree)) return null;
	const r = /* @__PURE__ */ new Map();
	for (const a of e.filter((o) => Zr(o, t))) {
		if (!a.tree || !sn(a.tree) || r.has(a.tree.node)) return null;
		r.set(a.tree.node, a);
	}
	const i = [], s = /* @__PURE__ */ new Set([t.tree.node]);
	let n = t;
	for (; n.tree?.parent !== null;) {
		const a = n.tree?.parent;
		if (!a || s.has(a)) return null;
		const o = r.get(a);
		if (!o?.tree || o.tree.level >= n.tree.level) return null;
		s.add(a), i.push(o), n = o;
	}
	return i;
}, Zc = (e, t) => {
	const r = e.find((i) => i.namespace === t.namespace && i.key === t.key);
	return r?.tree && (!t.tree || !Zr(r, t) || r.tree.node !== t.tree.node || r.tree.parent !== t.tree.parent || r.tree.level !== t.tree.level) ? !1 : t.tree ? e.some((i) => Zr(i, t) && i.tree?.node === t.tree.node && i.key !== t.key) ? !1 : Tn(e, t) !== null : !0;
}, nn = (e, t, r) => !t.tree || !t.tree.protected && !e.some((i) => Zr(i, t) && i.tree?.parent === t.tree.node) && !(r && Zr(r, t) && r.tree?.parent === t.tree.node), ua = (e) => e.recomputeMs === void 0 || e.restoreMs === void 0 ? 0 : Math.max(0, e.recomputeMs - e.restoreMs) / e.bytes, Bo = (e, t, r) => e.filter((i) => nn(e, i, r)).sort((i, s) => !i.tree && !s.tree ? t(i, s) : !i.tree || !s.tree ? +(s.tree !== void 0) - +(i.tree !== void 0) : s.tree.level - i.tree.level || (i.hits ?? 0) - (s.hits ?? 0) || i.lastAccess - s.lastAccess || ua(i) - ua(s) || i.key.localeCompare(s.key))[0] ?? null, fa = (e, t, r) => (!r || t.tree?.identity === r.identity && t.tree.node === r.node) && (!t.tree || Tn(e, t) !== null), Jc = (e, t, r, i, s, n) => {
	if (!i || s.length === 0 || s.some((h) => !h)) return null;
	const a = e.filter((h) => h.namespace === t && h.version === r && h.tree?.identity === i), o = /* @__PURE__ */ new Set();
	for (const h of s) {
		const c = a.find((l) => l.tree?.node === h);
		if (!c) return null;
		const u = Tn(a, c);
		if (!u) return null;
		o.add(h);
		for (const l of u) o.add(l.tree.node);
	}
	return a.map((h) => ({
		...h,
		tree: {
			...h.tree,
			protected: o.has(h.tree.node) || !n && h.tree.protected === !0
		}
	}));
}, oe = {
	databaseName: "carma-derived-buffer-cache",
	maxEntries: 4096,
	lowWaterRatio: .8,
	minimumSavingRatio: .05
}, Lo = (e) => {
	const t = e.maxEntries ?? oe.maxEntries, r = e.lowWaterRatio ?? oe.lowWaterRatio, i = e.minimumSavingRatio ?? oe.minimumSavingRatio;
	return !Number.isSafeInteger(e.capacityBytes) || e.capacityBytes <= 0 || !Number.isSafeInteger(t) || t <= 0 || !(r > 0 && r <= 1) || !(i >= 0 && i <= 1) ? null : {
		capacityBytes: e.capacityBytes,
		maxEntries: Math.min(t, oe.maxEntries),
		lowWaterRatio: r,
		minimumSavingRatio: i
	};
}, je = (e) => e.recomputeMs === void 0 || e.restoreMs === void 0 ? null : Math.max(0, e.recomputeMs - e.restoreMs), Pn = (e, t = oe.minimumSavingRatio) => {
	const r = je(e);
	return r === null || r > 0 && e.restoreMs <= e.recomputeMs * (1 - t);
}, Zi = (e) => [
	e.namespace,
	e.key,
	e.version
].every((t) => typeof t == "string" && t.length > 0) && Number.isSafeInteger(e.bytes) && e.bytes > 0 && [e.recomputeMs, e.restoreMs].every((t) => t === void 0 || Number.isFinite(t) && t >= 0) && (e.tree === void 0 || sn(e.tree)), an = (e, t, r) => ({
	...e,
	priority: t + (je(e) ?? 0) / e.bytes,
	lastAccess: r
}), Fo = (e, t) => +(je(t) === null) - +(je(e) === null) || e.priority - t.priority || e.lastAccess - t.lastAccess, Qc = (e, t) => {
	let r = e.reduce((h, c) => h + c.bytes, 0), i = e.length, s = t;
	const n = [], a = Math.floor(r * oe.lowWaterRatio), o = Math.floor(i * oe.lowWaterRatio);
	if (Number.isFinite(s) && s >= 0) {
		const h = [...e];
		for (; h.length && !(r <= a && i <= o);) {
			const c = Bo(h, Fo);
			if (!c) break;
			h.splice(h.indexOf(c), 1), n.push(c), r -= c.bytes, i -= 1, s = Math.max(s, c.priority);
		}
	}
	return {
		evicted: n,
		age: s,
		bytes: r,
		count: i
	};
}, da = (e, t, r) => {
	const i = e.reduce((y, p) => y + p.bytes, 0), s = {
		record: null,
		evicted: [],
		age: r.age,
		bytes: i,
		count: e.length
	}, n = Lo(r);
	if (!n || !Zi(t) || !Zc(e, t) || t.bytes > n.capacityBytes || !Number.isFinite(r.age) || r.age < 0 || !Number.isFinite(r.nowMs)) return s;
	const a = je(t);
	if (!Pn(t, n.minimumSavingRatio)) return s;
	const o = r.age + (a ?? 0) / t.bytes;
	if (!Number.isFinite(o)) return s;
	const h = e.filter((y) => y.namespace !== t.namespace || y.key !== t.key);
	let c = h.reduce((y, p) => y + p.bytes, t.bytes), u = h.length + 1, l = r.age;
	const f = [];
	if (c > n.capacityBytes || u > n.maxEntries) {
		if (a === null) return s;
		const y = Math.max(t.bytes, Math.floor(n.capacityBytes * n.lowWaterRatio)), p = u > n.maxEntries ? Math.max(1, Math.floor(n.maxEntries * n.lowWaterRatio)) : n.maxEntries, g = [...h];
		for (; g.length && !(c <= y && u <= p);) {
			const _ = Bo(g, Fo, t);
			if (!_) break;
			if (!_.tree && je(_) !== null && _.priority >= o) return s;
			g.splice(g.indexOf(_), 1), f.push(_), c -= _.bytes, u -= 1, l = Math.max(l, _.priority);
		}
		if (c > y || u > p) return s;
	}
	const d = l + (a ?? 0) / t.bytes;
	if (!Number.isFinite(d)) return s;
	const m = e.find((y) => y.namespace === t.namespace && y.key === t.key);
	return {
		record: {
			...t,
			...t.tree ? { tree: {
				...t.tree,
				protected: t.tree.protected || e.some((y) => y.namespace === t.namespace && y.key === t.key && y.tree?.protected)
			} } : {},
			writtenMs: r.nowMs,
			lastAccess: t.tree && m?.tree ? m.lastAccess : r.nowMs,
			...t.tree && m?.tree ? { hits: m.hits } : {},
			priority: d
		},
		evicted: f,
		age: l,
		bytes: c,
		count: u
	};
}, tl = (e) => {
	const { transaction: t, read: r, allMetadata: i, physicalNamespace: s, publicMetadata: n } = e;
	return {
		get(a, o, h, c) {
			const u = s(a);
			return u === null ? Promise.resolve(null) : t(null, (l, f, d) => r(l, l.objectStore("metadata").get([u, o]), (m) => {
				if (!m || m.version !== h || !Zi(m)) return;
				const y = () => r(l, l.objectStore("payload").get([u, o]), (p) => {
					if (p === void 0) return;
					const g = c?.touch === !1 ? m : {
						...an(m, f, Date.now()),
						hits: (m.hits ?? 0) + 1
					};
					c?.touch !== !1 && l.objectStore("metadata").put(g), d({
						value: p,
						metadata: n(g)
					});
				});
				m.tree || c?.tree ? i(l, (p) => {
					fa(p, m, c?.tree) && y();
				}, u) : y();
			}), c?.touch === !1);
		},
		markTreeUsed(a, o, h, c) {
			const u = s(a);
			if (u === null || !h) return Promise.resolve(0);
			const l = new Set(c);
			return t(0, (f, d, m) => i(f, (y) => {
				const p = Date.now();
				let g = 0;
				for (const _ of y) _.namespace !== u || _.version !== o || !_.tree || !l.has(_.tree.node) || !Zi(_) || !fa(y, _, {
					identity: h,
					node: _.tree.node
				}) || (f.objectStore("metadata").put({
					...an(_, d, p),
					hits: (_.hits ?? 0) + 1
				}), g += 1);
				m(g);
			}, u));
		}
	};
}, vi = (e) => {
	if (!e.startsWith("[")) return null;
	try {
		const t = JSON.parse(e);
		return Array.isArray(t) && t.length === 2 && t.every((r) => typeof r == "string" && r.length > 0) && JSON.stringify(t) === e ? t : null;
	} catch {
		return null;
	}
}, el = (e, t, r) => {
	let i = !1, s;
	try {
		r && typeof navigator < "u" && (s = navigator.locks);
	} catch {}
	typeof s?.request != "function" && (s = void 0);
	const n = (c) => `carma-derived-cache-epoch:${JSON.stringify([e, c])}`;
	let a = null, o = null, h = null;
	return {
		locks: s,
		leaseName: n,
		acquire() {
			return i || !r ? Promise.resolve(!1) : s ? (a ??= new Promise((c) => {
				const u = new AbortController();
				o = u;
				try {
					s.request(n(t), {
						mode: "shared",
						signal: u.signal
					}, async () => {
						if (o = null, i) {
							c(!1);
							return;
						}
						const l = new Promise((f) => {
							h = f;
						});
						c(!0), await l, h = null;
					}).catch(() => c(!1));
				} catch {
					c(!1);
				}
			}), a) : Promise.resolve(!0);
		},
		close() {
			i = !0, o?.abort(), o = null, h?.(), h = null;
		}
	};
}, Ji = {
	minimumHeadroomBytes: 256 * 1024 ** 2,
	headroomRatio: .1,
	refreshIntervalMs: 6e4,
	estimateDeadlineMs: 2e3
}, on = {
	CONFIGURED_FALLBACK: "configured-fallback",
	ORIGIN_QUOTA: "origin-quota"
}, rl = { ORIGIN_QUOTA: "origin-quota" }, Ps = (e) => e !== void 0 && Number.isFinite(e) && e >= 0 && e <= Number.MAX_SAFE_INTEGER, il = (e, t) => {
	const r = {
		capacityBytes: e,
		capacitySource: on.CONFIGURED_FALLBACK,
		quotaBytes: null,
		usageBytes: null,
		otherUsageBytes: null,
		headroomBytes: null
	};
	if (!t || !Ps(t.quota) || t.quota <= 0 || !Ps(t.usage)) return r;
	const i = Ps(t.managedBytes) ? Math.min(t.managedBytes, t.usage) : 0, s = t.usage - i, n = Math.max(Ji.minimumHeadroomBytes, Math.ceil(t.quota * Ji.headroomRatio));
	return {
		capacityBytes: Math.max(0, Math.floor(t.quota - s - n)),
		capacitySource: on.ORIGIN_QUOTA,
		quotaBytes: t.quota,
		usageBytes: t.usage,
		otherUsageBytes: s,
		headroomBytes: n
	};
}, sl = (e = {}) => {
	const t = e.now ?? Date.now, r = e.estimate ?? (() => {
		const u = typeof navigator > "u" ? void 0 : navigator.storage;
		return typeof u?.estimate == "function" ? u.estimate() : Promise.resolve({});
	});
	let i, s = -1, n = !1, a = 0, o = !1, h;
	const c = (u) => {
		n = !0;
		const l = a, f = t();
		let d = !1;
		const m = (p = {}) => {
			d || (d = !0, clearTimeout(y), h = void 0, n = !1, !(o || a !== l) && (i = {
				sampledAt: f,
				quota: p?.quota,
				usage: p?.usage,
				managedBytes: u
			}));
		}, y = setTimeout(m, Ji.estimateDeadlineMs);
		h = () => {
			d = !0, n = !1, clearTimeout(y);
		}, Promise.resolve().then(r).then(m, () => m());
	};
	return {
		read(u, l, f = -1) {
			f > s && (s = f, i = void 0, a++, h?.()), l && Number.isFinite(l.sampledAt) && l.sampledAt > s && l.sampledAt <= t() && (!i || l.sampledAt > i.sampledAt) && (i = l);
			const d = i && i.sampledAt >= s && t() - i.sampledAt < Ji.refreshIntervalMs;
			return !o && !n && !d && c(u), d || n ? i : void 0;
		},
		invalidate() {
			return s = t(), i = void 0, a++, h?.(), s;
		},
		get invalidatedAt() {
			return s;
		},
		close() {
			o = !0, a++, h?.();
		}
	};
}, Et = {
	metadata: "metadata",
	payload: "payload",
	state: "state"
}, Me = "budget", nl = "readwrite", Mi = (e) => typeof e == "object" && e !== null && "name" in e && e.name === "QuotaExceededError", al = (e) => {
	const t = Lo(e), r = e.adaptiveCapacity ? sl() : null, i = e.producerEpoch ?? null, s = e.enabled !== !1 && (e.producerEpoch === void 0 || typeof e.producerEpoch == "string" && e.producerEpoch.length > 0), n = e.databaseName ?? oe.databaseName, a = (T) => typeof T != "string" || T.length === 0 ? null : i !== null ? JSON.stringify([i, T]) : vi(T) ? null : T, o = (T) => {
		const C = vi(T);
		return C ? C[0] === i ? C[1] : null : i === null ? T : null;
	}, h = (T) => o(T.namespace) !== null, c = (T) => ({
		...T,
		namespace: o(T.namespace)
	});
	let u = null, l = null, f = !1;
	const d = el(n, i, s), { locks: m, leaseName: y } = d, p = /* @__PURE__ */ new WeakSet(), g = async () => f || !s || !t || typeof indexedDB > "u" || !await d.acquire() || f ? null : u || (l ??= new Promise((T) => {
		let C = !1;
		const z = (O) => {
			if (C) {
				O?.close();
				return;
			}
			C = !0, T(O);
		};
		try {
			const O = indexedDB.open(n, 1);
			O.onupgradeneeded = () => {
				const D = O.result;
				D.objectStoreNames.contains(Et.metadata) || D.createObjectStore(Et.metadata, { keyPath: ["namespace", "key"] });
				for (const V of [Et.payload, Et.state]) D.objectStoreNames.contains(V) || D.createObjectStore(V);
			}, O.onerror = O.onblocked = () => z(null), O.onsuccess = () => {
				if (f || C) {
					O.result.close(), z(null);
					return;
				}
				const D = O.result;
				u = D, D.onversionchange = () => {
					D.close(), u === D && (u = null);
				}, z(u);
			};
		} catch {
			z(null);
		}
	}).finally(() => {
		l = null;
	}), l), _ = async (T, C, z, O = !0, D = !1) => {
		const V = await g();
		return !V || !t || f ? T : new Promise((Y) => {
			let Z = T;
			try {
				const $ = V.transaction(Object.values(Et), D ? "readonly" : nl);
				$.oncomplete = () => Y(Z), $.onerror = (Q) => {
					Mi(Q.target?.error) && p.add($);
				}, $.onabort = () => {
					(Mi($.error) || p.has($)) && (r?.invalidate(), z?.()), Y(T);
				}, M($, $.objectStore(Et.state).get(Me), (Q) => {
					let et = Q ?? {
						...t,
						age: 0,
						bytes: 0,
						count: 0
					};
					if (!((et.configuredCapacityBytes ?? et.capacityBytes) !== t.capacityBytes || et.capacityMode !== void 0 && !r || et.maxEntries !== t.maxEntries || et.lowWaterRatio !== t.lowWaterRatio || et.minimumSavingRatio !== t.minimumSavingRatio)) {
						if (r) {
							const ct = r.read(et.bytes, et.quotaSample, et.quotaInvalidatedAt);
							et = {
								...et,
								...il(t.capacityBytes, ct),
								configuredCapacityBytes: t.capacityBytes,
								capacityMode: rl.ORIGIN_QUOTA,
								quotaSample: ct,
								quotaInvalidatedAt: r.invalidatedAt
							};
						}
						O && (!Q || et.capacityBytes !== Q.capacityBytes || et.capacityMode !== Q.capacityMode || et.capacitySource !== Q.capacitySource || et.quotaSample?.sampledAt !== Q.quotaSample?.sampledAt || et.quotaInvalidatedAt !== Q.quotaInvalidatedAt) && $.objectStore(Et.state).put(et, Me), C($, et, (ct) => {
							Z = ct;
						});
					}
				});
			} catch ($) {
				Mi($) && (r?.invalidate(), z?.()), Y(T);
			}
		});
	}, M = (T, C, z) => {
		C.onsuccess = () => {
			try {
				z(C.result);
			} catch (O) {
				Mi(O) && p.add(T), T.abort();
			}
		};
	}, b = (T, C, z) => M(T, T.objectStore(Et.metadata).getAll(z !== void 0 && typeof IDBKeyRange < "u" ? IDBKeyRange.bound([z], [z, []]) : void 0, oe.maxEntries + 1), (O) => {
		if (O.length > oe.maxEntries) {
			T.abort();
			return;
		}
		C(O);
	}), w = (T, C) => {
		const z = [C.namespace, C.key];
		T.objectStore(Et.metadata).delete(z), T.objectStore(Et.payload).delete(z);
	}, E = (T) => _(0, (C, z, O) => b(C, (D) => {
		let V = 0, Y = 0, Z = 0;
		for (const $ of D) T($) ? (w(C, $), V += 1) : (Y += $.bytes, Z += 1);
		C.objectStore(Et.state).put({
			...z,
			bytes: Y,
			count: Z
		}, Me), O(V);
	})), A = () => _(0, (T, C, z) => b(T, (O) => {
		const D = Qc(O.filter(h), C.age);
		for (const Z of D.evicted) w(T, Z);
		const V = new Set(D.evicted), Y = O.filter((Z) => !V.has(Z));
		T.objectStore(Et.state).put({
			...C,
			age: D.age,
			bytes: Y.reduce((Z, $) => Z + $.bytes, 0),
			count: Y.length
		}, Me), z(D.evicted.length);
	})), I = async () => {
		if (!s || f || !m) return 0;
		const T = await _(null, (z, O, D) => b(z, (V) => D([...new Set(V.map((Y) => vi(Y.namespace)?.[0] ?? null))].filter((Y) => Y !== i))));
		let C = 0;
		for (const z of T ?? []) {
			if (f) break;
			try {
				await m.request(y(z), {
					mode: "exclusive",
					ifAvailable: !0
				}, async (O) => {
					!O || f || (C += await E((D) => (vi(D.namespace)?.[0] ?? null) === z));
				});
			} catch {}
		}
		return C;
	}, G = {
		...tl({
			transaction: (T, C, z) => _(T, (O, D, V) => C(O, D.age, V), void 0, !1, z),
			read: M,
			allMetadata: b,
			physicalNamespace: a,
			publicMetadata: c
		}),
		async put(T, C) {
			const z = a(T.namespace);
			if (z === null) return !1;
			const O = {
				...T,
				namespace: z
			};
			let D = !1;
			const V = () => _(!1, (Z, $, Q) => {
				r && $.capacitySource === on.CONFIGURED_FALLBACK && $.bytes > $.capacityBytes || b(Z, (et) => {
					const ct = da(et, O, {
						...$,
						nowMs: Date.now()
					});
					if (ct.record) {
						for (const mt of ct.evicted) w(Z, mt);
						Z.objectStore(Et.payload).put(C, [z, T.key]), Z.objectStore(Et.metadata).put(ct.record), Z.objectStore(Et.state).put({
							...$,
							age: ct.age,
							bytes: ct.bytes,
							count: ct.count
						}, Me), Q(!0);
					}
				});
			}, () => {
				D = !0;
			}), Y = await V();
			return Y || !D || je(T) === null || await A() === 0 ? Y : V();
		},
		updateCosts(T, C, z, O) {
			const D = a(T);
			return D === null ? Promise.resolve(!1) : _(!1, (V, Y, Z) => M(V, V.objectStore(Et.metadata).get([D, C]), ($) => {
				if (!$ || $.version !== z) return;
				const Q = {
					...$,
					recomputeMs: O.recomputeMs ?? $.recomputeMs,
					restoreMs: O.restoreMs ?? $.restoreMs
				};
				Zi(Q) && (Pn(Q, Y.minimumSavingRatio) ? (V.objectStore(Et.metadata).put({
					...an(Q, Y.age, Date.now()),
					lastAccess: $.lastAccess
				}), Z(!0)) : b(V, (et) => {
					nn(et, $) && (w(V, $), V.objectStore(Et.state).put({
						...Y,
						bytes: Y.bytes - $.bytes,
						count: Y.count - 1
					}, Me), Z(!0));
				}));
			}));
		},
		async remove(T, C, z) {
			const O = a(T);
			return O === null ? !1 : _(!1, (D, V, Y) => b(D, (Z) => {
				const $ = Z.find((Q) => Q.namespace === O && Q.key === C && (z === void 0 || Q.version === z));
				!$ || !nn(Z, $) || (w(D, $), D.objectStore(Et.state).put({
					...V,
					bytes: V.bytes - $.bytes,
					count: V.count - 1
				}, Me), Y(!0));
			}));
		},
		protectTree(T, C, z, O, D) {
			const V = a(T);
			return V === null ? Promise.resolve(!1) : _(!1, (Y, Z, $) => b(Y, (Q) => {
				const et = Jc(Q, V, C, z, O, D?.replace === !0);
				if (!et) return;
				const ct = /* @__PURE__ */ new Set();
				if (D?.manifest) {
					const mt = new Map(et.map((U) => [U.key, U])), Yt = Q.map((U) => U.namespace === V && U.version === C ? mt.get(U.key) ?? U : U), Ut = D.manifest, Lt = da(Yt, {
						namespace: V,
						version: C,
						key: Ut.key,
						bytes: Ut.bytes,
						tree: {
							identity: z,
							node: JSON.stringify(["manifest", Ut.key]),
							parent: null,
							level: 0,
							protected: !0
						}
					}, {
						...Z,
						nowMs: Date.now()
					});
					if (!Lt.record) return;
					for (const U of Lt.evicted) w(Y, U), ct.add(U);
					Y.objectStore(Et.metadata).put(Lt.record), Y.objectStore(Et.payload).put(Ut.value, [V, Ut.key]), Y.objectStore(Et.state).put({
						...Z,
						age: Lt.age,
						bytes: Lt.bytes,
						count: Lt.count
					}, Me);
				}
				for (const mt of et) !ct.has(mt) && mt.key !== D?.manifest?.key && Y.objectStore(Et.metadata).put(mt);
				$(!0);
			}));
		},
		invalidateNamespace(T) {
			const C = a(T);
			return C === null ? Promise.resolve(0) : E((z) => z.namespace === C);
		},
		invalidateTree(T, C, z) {
			const O = a(T);
			return O === null || !z ? Promise.resolve(0) : E((D) => D.namespace === O && D.version === C && D.tree?.identity === z);
		},
		trim: A,
		cleanupObsoleteEpochs: I,
		stats() {
			return _(null, (T, C, z) => z(C), void 0, !1);
		},
		inspect(T) {
			return _(null, (C, z, O) => b(C, (D) => O(D.filter(h).map(c).filter((V) => T === void 0 || V.namespace === T))), void 0, !1);
		},
		close() {
			f = !0, r?.close(), u?.close(), u = null, d.close();
		}
	};
	return {
		...G,
		register(T, C) {
			const z = [T, C].every((O) => typeof O == "string" && O.length > 0);
			return Object.freeze({
				namespace: T,
				version: C,
				get(O, D) {
					return z ? G.get(T, O, C, D) : Promise.resolve(null);
				},
				put(O, D, V) {
					return z ? G.put({
						namespace: T,
						key: O,
						version: C,
						bytes: V.bytes,
						recomputeMs: V.recomputeMs,
						restoreMs: V.restoreMs,
						tree: V.tree
					}, D) : Promise.resolve(!1);
				},
				remove(O) {
					return z ? G.remove(T, O, C) : Promise.resolve(!1);
				},
				protectTree(O, D, V) {
					return z ? G.protectTree(T, C, O, D, V) : Promise.resolve(!1);
				},
				markTreeUsed(O, D) {
					return z ? G.markTreeUsed(T, C, O, D) : Promise.resolve(0);
				},
				invalidateTree(O) {
					return z ? G.invalidateTree(T, C, O) : Promise.resolve(0);
				},
				updateCosts(O, D) {
					return z ? G.updateCosts(T, O, C, D) : Promise.resolve(!1);
				},
				async inspect() {
					return z ? (await G.inspect(T))?.filter((O) => O.version === C) ?? null : null;
				}
			});
		}
	};
}, ol = /\/[A-Za-z0-9_.-]+-[A-Za-z0-9_-]{8,}\.js$/, Do = (e) => {
	if (e?.production !== !0 || typeof e.assetUrl != "string" || /[\s\\?#]/.test(e.assetUrl) || Array.from(e.assetUrl).some((r) => {
		const i = r.charCodeAt(0);
		return i < 32 || i === 127;
	})) return null;
	const t = /^https?:\/\/([^/]+)/i.exec(e.assetUrl)?.[1];
	if (!t || t.includes("@")) return null;
	try {
		const r = new URL(e.assetUrl);
		return r.username || r.password || r.search || r.hash || !ol.test(r.pathname) ? null : r.href;
	} catch {
		return null;
	}
}, Uo = new Uint8Array([
	67,
	65,
	82,
	77,
	65,
	84,
	66,
	82
]), ko = 1, Ne = 32, hl = 64 * 1024 ** 2, hn = 1024 ** 2, cn = 4096, yr = 65536, Vo = 128, cl = /* @__PURE__ */ new Set([
	"__proto__",
	"prototype",
	"constructor"
]), ll = [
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
], Rn = /* @__PURE__ */ new Map();
for (const e of ll) {
	const t = globalThis[e];
	typeof t == "function" && Rn.set(e, t);
}
const lt = (e) => {
	throw new TypeError(`Invalid typed binary record: ${e}`);
}, Qi = (e) => Math.ceil(e / 8) * 8, qo = (e) => {
	const t = e.maxBytes ?? hl;
	if (!Number.isSafeInteger(t) || t < Ne || t > 0xffffffff) throw new RangeError("Typed binary record maxBytes must be an integer from 32 through 4294967295");
	return t;
}, jo = (e) => typeof e == "string" && !cl.has(e), ul = (e, t = {}) => {
	const r = qo(t), i = [], s = /* @__PURE__ */ new WeakSet();
	let n = 0, a = 0, o = 0, h = 0;
	const c = (g) => {
		if (h += g.length, h > hn) throw new RangeError("Typed binary record metadata exceeds 1 MiB");
	}, u = (g, _, M, b) => {
		if (++a > cn) throw new RangeError("Typed binary record exceeds 4096 binary parts");
		const w = Qi(n);
		if (!Number.isSafeInteger(M) || M < 0 || w + M > r) throw new RangeError("Typed binary record exceeds maxBytes");
		return w !== n && i.push(new Uint8Array(w - n)), i.push(new Uint8Array(g, _, M)), n = w + M, b ? [
			"t",
			b,
			w,
			M
		] : [
			"b",
			w,
			M
		];
	}, l = (g, _) => {
		if (++o > yr || _ > Vo) throw new RangeError("Typed binary record exceeds node or depth limit");
		if (g === null) return null;
		if (typeof g == "boolean") return g;
		if (typeof g == "string") return c(g), g;
		if (typeof g == "number") return Number.isFinite(g) ? Object.is(g, -0) ? ["z"] : g : lt("non-finite primitive number");
		if (typeof g != "object") return lt(`unsupported ${typeof g} value`);
		if (g instanceof ArrayBuffer) return u(g, 0, g.byteLength);
		if (ArrayBuffer.isView(g)) {
			if (g instanceof DataView) return lt("DataView is unsupported");
			if (!(g.buffer instanceof ArrayBuffer)) return lt("SharedArrayBuffer views are unsupported");
			const w = [...Rn].find(([, E]) => Object.getPrototypeOf(g) === E.prototype);
			return w ? u(g.buffer, g.byteOffset, g.byteLength, w[0]) : lt("unsupported TypedArray subclass or type");
		}
		const M = Object.getPrototypeOf(g), b = Array.isArray(g);
		if (b ? M !== Array.prototype : M !== Object.prototype && M !== null) return lt("only plain objects and standard dense arrays are supported");
		if (s.has(g)) return lt("cyclic value tree");
		if (b && g.length > yr) throw new RangeError("Typed binary record array exceeds node limit");
		s.add(g);
		try {
			const w = Reflect.ownKeys(g);
			if (w.some((A) => typeof A != "string")) return lt("symbol property key");
			if (w.length > yr + (b ? 1 : 0)) throw new RangeError("Typed binary record object exceeds node limit");
			const E = Object.getOwnPropertyDescriptors(g);
			return b ? w.length !== g.length + 1 ? lt("sparse array or extra array property") : ["a", Array.from({ length: g.length }, (A, I) => {
				const G = E[String(I)];
				return !G || !("value" in G) || !G.enumerable ? lt("sparse array, accessor or non-enumerable array element") : l(G.value, _ + 1);
			})] : [
				"o",
				M === null,
				w.map((A) => {
					if (!jo(A)) return lt("unsafe object property key");
					c(A);
					const I = E[A];
					return !("value" in I) || !I.enumerable ? lt("accessor or non-enumerable object property") : [A, l(I.value, _ + 1)];
				})
			];
		} finally {
			s.delete(g);
		}
	}, f = new TextEncoder().encode(JSON.stringify(l(e, 0)));
	if (f.byteLength > hn) throw new RangeError("Typed binary record metadata exceeds 1 MiB");
	const d = Qi(Ne + f.byteLength), m = d + n;
	if (m > r) throw new RangeError("Typed binary record exceeds maxBytes");
	const y = new ArrayBuffer(Ne);
	new Uint8Array(y).set(Uo);
	const p = new DataView(y);
	return p.setUint32(8, ko, !0), p.setUint32(12, f.byteLength, !0), p.setUint32(16, d, !0), p.setUint32(20, a, !0), p.setUint32(24, m, !0), new Blob([
		y,
		f,
		new Uint8Array(d - Ne - f.byteLength),
		...i
	], { type: "application/vnd.carma.typed-binary-record" });
}, fl = async (e, t = {}) => {
	const r = qo(t);
	if (!(e instanceof Blob)) return lt("expected native Blob");
	if (e.size < Ne || e.size > r) throw new RangeError("Typed binary record is truncated or exceeds maxBytes");
	const i = await e.arrayBuffer(), s = new Uint8Array(i), n = new DataView(i);
	if (!Uo.every((g, _) => s[_] === g)) return lt("magic mismatch");
	if (n.getUint32(8, !0) !== ko) return lt("unsupported version");
	const a = n.getUint32(12, !0), o = n.getUint32(16, !0), h = n.getUint32(20, !0);
	if (a === 0 || a > hn || o !== Qi(Ne + a) || o > i.byteLength || h > cn || n.getUint32(24, !0) !== i.byteLength || n.getUint32(28, !0) !== 0) return lt("invalid header, bounds or count");
	const c = (g, _) => {
		for (let M = g; M < _; M++) if (s[M] !== 0) return lt("nonzero alignment padding");
	};
	c(Ne + a, o);
	let u;
	try {
		u = JSON.parse(new TextDecoder("utf-8", { fatal: !0 }).decode(new Uint8Array(i, Ne, a)));
	} catch {
		return lt("invalid UTF-8 or metadata JSON");
	}
	let l = 0, f = 0, d = 0;
	const m = (g, _) => typeof g != "number" || typeof _ != "number" || !Number.isSafeInteger(g) || !Number.isSafeInteger(_) || g < 0 || _ < 0 || g !== Qi(f) || g > i.byteLength - o || _ > i.byteLength - o - g || ++l > cn ? lt("unsafe, overlapping or out-of-bounds binary descriptor") : (c(o + f, o + g), f = g + _, {
		offset: o + g,
		length: _
	}), y = (g, _) => {
		if (++d > yr || _ > Vo) return lt("node or depth limit exceeded");
		if (g === null || typeof g == "boolean" || typeof g == "string") return g;
		if (typeof g == "number") return Number.isFinite(g) ? g : lt("non-finite metadata number");
		if (!Array.isArray(g)) return lt("invalid metadata node");
		switch (g[0]) {
			case "z": return g.length !== 1 ? lt("invalid negative-zero descriptor") : -0;
			case "a": return g.length !== 2 || !Array.isArray(g[1]) || g[1].length > yr ? lt("invalid array descriptor") : g[1].map((M) => y(M, _ + 1));
			case "o": {
				if (g.length !== 3 || typeof g[1] != "boolean" || !Array.isArray(g[2]) || g[2].length > yr) return lt("invalid object descriptor");
				const M = Object.create(g[1] ? null : Object.prototype), b = /* @__PURE__ */ new Set();
				for (const w of g[2]) {
					if (!Array.isArray(w) || w.length !== 2 || !jo(w[0]) || b.has(w[0])) return lt("duplicate or unsafe object property key");
					b.add(w[0]), M[w[0]] = y(w[1], _ + 1);
				}
				return M;
			}
			case "b": {
				if (g.length !== 3) return lt("invalid ArrayBuffer descriptor");
				const M = m(g[1], g[2]);
				return i.slice(M.offset, M.offset + M.length);
			}
			case "t": {
				if (g.length !== 4 || typeof g[1] != "string") return lt("invalid TypedArray descriptor");
				const M = Rn.get(g[1]);
				if (!M) return lt("unknown or natively unsupported TypedArray type");
				const b = m(g[2], g[3]);
				return b.offset % M.BYTES_PER_ELEMENT || b.length % M.BYTES_PER_ELEMENT ? lt("misaligned TypedArray descriptor") : new M(i, b.offset, b.length / M.BYTES_PER_ELEMENT);
			}
			default: return lt("unknown metadata descriptor");
		}
	}, p = y(u, 0);
	return l !== h || o + f !== i.byteLength ? lt("binary count mismatch or trailing payload") : p;
}, xi = {
	minimumSavingRatio: oe.minimumSavingRatio,
	minSamples: 5
}, dl = {
	admitted: "admitted",
	invalidOptions: "invalid-options",
	invalidBaseline: "invalid-baseline",
	invalidObservedReuseCount: "invalid-observed-reuse-count",
	invalidCandidate: "invalid-candidate",
	duplicateId: "duplicate-id",
	insufficientSamples: "insufficient-samples",
	invalidSamples: "invalid-samples",
	parityNotVerified: "parity-not-verified",
	insufficientMedianSaving: "insufficient-median-saving",
	insufficientP95Saving: "insufficient-p95-saving",
	invalidCostCalculation: "invalid-cost-calculation",
	preparationNotAmortized: "preparation-not-amortized"
}, ma = (e, t) => {
	if (!Array.isArray(e) || e.length < t) return null;
	for (const n of e) if (!Number.isFinite(n) || n <= 0) return null;
	const r = [...e].sort((n, a) => n - a), i = r[Math.floor(r.length / 2)], s = r[Math.floor((r.length - 1) / 2)];
	return {
		sampleCount: r.length,
		medianMs: s + (i - s) / 2,
		p95Ms: r[Math.ceil(r.length * .95) - 1]
	};
}, ml = (e, t) => {
	if (!(e > 0) || !Number.isFinite(t) || t < 0) return null;
	let r = Math.floor(t / e) + 1;
	return Number.isSafeInteger(r) ? (r > 1 && (r - 1) * e > t && (r -= 1), r * e <= t && (r += 1), Number.isSafeInteger(r) ? r : null) : null;
}, yl = (e, t, r, i = {}) => {
	const { minimumSavingRatio: s, minSamples: n } = {
		...xi,
		...i
	}, a = Number.isSafeInteger(n) && n >= xi.minSamples && Number.isFinite(s) && s >= xi.minimumSavingRatio && s <= 1, o = a ? n : xi.minSamples, h = ma(e?.samplesMs, o), c = Number.isSafeInteger(r) && r >= 1, u = /* @__PURE__ */ new Map();
	for (const d of t) typeof d?.id == "string" && u.set(d.id, (u.get(d.id) ?? 0) + 1);
	const l = t.map((d) => {
		const m = ma(d?.samplesMs, o), y = m && h ? h.medianMs - m.medianMs : null, p = typeof d?.id == "string" && d.id.trim().length > 0 && Number.isSafeInteger(d.bytes) && d.bytes > 0 && Number.isFinite(d.prepareMs) && d.prepareMs >= 0 && typeof d.parityVerified == "boolean", g = y !== null && c && p ? r * y - d.prepareMs : null, _ = dl;
		let M = _.admitted;
		return a ? h ? c ? p ? u.get(d.id) > 1 ? M = _.duplicateId : Array.isArray(d.samplesMs) ? d.samplesMs.length < o ? M = _.insufficientSamples : m ? d.parityVerified ? m.medianMs > h.medianMs * (1 - s) ? M = _.insufficientMedianSaving : m.p95Ms > h.p95Ms * (1 - s) ? M = _.insufficientP95Saving : g === null || !Number.isFinite(g) ? M = _.invalidCostCalculation : g <= 0 && (M = _.preparationNotAmortized) : M = _.parityNotVerified : M = _.invalidSamples : M = _.invalidSamples : M = _.invalidCandidate : M = _.invalidObservedReuseCount : M = _.invalidBaseline : M = _.invalidOptions, {
			id: typeof d?.id == "string" ? d.id : null,
			bytes: Number.isFinite(d?.bytes) ? d.bytes : null,
			prepareMs: Number.isFinite(d?.prepareMs) ? d.prepareMs : null,
			sampleCount: Array.isArray(d?.samplesMs) ? d.samplesMs.length : 0,
			medianMs: m?.medianMs ?? null,
			p95Ms: m?.p95Ms ?? null,
			savedMs: y,
			amortizedSavedMs: g !== null && Number.isFinite(g) ? g : null,
			breakEvenReuses: y !== null && p ? ml(y, d.prepareMs) : null,
			admitted: M === _.admitted,
			admittedReason: M
		};
	}), f = l.filter((d) => d.admitted);
	return f.sort((d, m) => d.medianMs - m.medianMs || d.p95Ms - m.p95Ms || d.bytes - m.bytes || (d.id < m.id ? -1 : d.id > m.id ? 1 : 0)), {
		baseline: h,
		candidates: l,
		winnerId: f[0]?.id ?? null
	};
}, Ho = (() => {
	const e = /* @__PURE__ */ new Set();
	return (t) => {
		e.has(t) || (console.info(t), e.add(t));
	};
})();
Wc(An(((e, t) => {
	var r;
	(function(i) {
		if (typeof e == "object" && typeof t < "u") t.exports = i();
		else if (typeof r == "function" && r.amd) r([], i);
		else {
			var s;
			typeof window < "u" ? s = window : typeof global < "u" ? s = global : typeof self < "u" ? s = self : s = this, s.localforage = i();
		}
	})(function() {
		return (function i(s, n, a) {
			function o(u, l) {
				if (!n[u]) {
					if (!s[u]) {
						var f = typeof _i == "function" && _i;
						if (!l && f) return f(u, !0);
						if (h) return h(u, !0);
						var d = /* @__PURE__ */ new Error("Cannot find module '" + u + "'");
						throw d.code = "MODULE_NOT_FOUND", d;
					}
					var m = n[u] = { exports: {} };
					s[u][0].call(m.exports, function(y) {
						return o(s[u][1][y] || y);
					}, m, m.exports, i, s, n, a);
				}
				return n[u].exports;
			}
			for (var h = typeof _i == "function" && _i, c = 0; c < a.length; c++) o(a[c]);
			return o;
		})({
			1: [function(i, s, n) {
				(function(a) {
					"use strict";
					var o = a.MutationObserver || a.WebKitMutationObserver, h;
					if (o) {
						var c = 0, u = new o(y), l = a.document.createTextNode("");
						u.observe(l, { characterData: !0 }), h = function() {
							l.data = c = ++c % 2;
						};
					} else if (!a.setImmediate && typeof a.MessageChannel < "u") {
						var f = new a.MessageChannel();
						f.port1.onmessage = y, h = function() {
							f.port2.postMessage(0);
						};
					} else "document" in a && "onreadystatechange" in a.document.createElement("script") ? h = function() {
						var g = a.document.createElement("script");
						g.onreadystatechange = function() {
							y(), g.onreadystatechange = null, g.parentNode.removeChild(g), g = null;
						}, a.document.documentElement.appendChild(g);
					} : h = function() {
						setTimeout(y, 0);
					};
					var d, m = [];
					function y() {
						d = !0;
						for (var g, _, M = m.length; M;) {
							for (_ = m, m = [], g = -1; ++g < M;) _[g]();
							M = m.length;
						}
						d = !1;
					}
					s.exports = p;
					function p(g) {
						m.push(g) === 1 && !d && h();
					}
				}).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {});
			}, {}],
			2: [function(i, s, n) {
				"use strict";
				var a = i(1);
				function o() {}
				var h = {}, c = ["REJECTED"], u = ["FULFILLED"], l = ["PENDING"];
				s.exports = f;
				function f(E) {
					if (typeof E != "function") throw new TypeError("resolver must be a function");
					this.state = l, this.queue = [], this.outcome = void 0, E !== o && p(this, E);
				}
				f.prototype.catch = function(E) {
					return this.then(null, E);
				}, f.prototype.then = function(E, A) {
					if (typeof E != "function" && this.state === u || typeof A != "function" && this.state === c) return this;
					var I = new this.constructor(o);
					return this.state !== l ? m(I, this.state === u ? E : A, this.outcome) : this.queue.push(new d(I, E, A)), I;
				};
				function d(E, A, I) {
					this.promise = E, typeof A == "function" && (this.onFulfilled = A, this.callFulfilled = this.otherCallFulfilled), typeof I == "function" && (this.onRejected = I, this.callRejected = this.otherCallRejected);
				}
				d.prototype.callFulfilled = function(E) {
					h.resolve(this.promise, E);
				}, d.prototype.otherCallFulfilled = function(E) {
					m(this.promise, this.onFulfilled, E);
				}, d.prototype.callRejected = function(E) {
					h.reject(this.promise, E);
				}, d.prototype.otherCallRejected = function(E) {
					m(this.promise, this.onRejected, E);
				};
				function m(E, A, I) {
					a(function() {
						var G;
						try {
							G = A(I);
						} catch (T) {
							return h.reject(E, T);
						}
						G === E ? h.reject(E, /* @__PURE__ */ new TypeError("Cannot resolve promise with itself")) : h.resolve(E, G);
					});
				}
				h.resolve = function(E, A) {
					var I = g(y, A);
					if (I.status === "error") return h.reject(E, I.value);
					var G = I.value;
					if (G) p(E, G);
					else {
						E.state = u, E.outcome = A;
						for (var T = -1, C = E.queue.length; ++T < C;) E.queue[T].callFulfilled(A);
					}
					return E;
				}, h.reject = function(E, A) {
					E.state = c, E.outcome = A;
					for (var I = -1, G = E.queue.length; ++I < G;) E.queue[I].callRejected(A);
					return E;
				};
				function y(E) {
					var A = E && E.then;
					if (E && (typeof E == "object" || typeof E == "function") && typeof A == "function") return function() {
						A.apply(E, arguments);
					};
				}
				function p(E, A) {
					var I = !1;
					function G(O) {
						I || (I = !0, h.reject(E, O));
					}
					function T(O) {
						I || (I = !0, h.resolve(E, O));
					}
					function C() {
						A(T, G);
					}
					var z = g(C);
					z.status === "error" && G(z.value);
				}
				function g(E, A) {
					var I = {};
					try {
						I.value = E(A), I.status = "success";
					} catch (G) {
						I.status = "error", I.value = G;
					}
					return I;
				}
				f.resolve = _;
				function _(E) {
					return E instanceof this ? E : h.resolve(new this(o), E);
				}
				f.reject = M;
				function M(E) {
					var A = new this(o);
					return h.reject(A, E);
				}
				f.all = b;
				function b(E) {
					var A = this;
					if (Object.prototype.toString.call(E) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
					var I = E.length, G = !1;
					if (!I) return this.resolve([]);
					for (var T = new Array(I), C = 0, z = -1, O = new this(o); ++z < I;) D(E[z], z);
					return O;
					function D(V, Y) {
						A.resolve(V).then(Z, function($) {
							G || (G = !0, h.reject(O, $));
						});
						function Z($) {
							T[Y] = $, ++C === I && !G && (G = !0, h.resolve(O, T));
						}
					}
				}
				f.race = w;
				function w(E) {
					var A = this;
					if (Object.prototype.toString.call(E) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
					var I = E.length, G = !1;
					if (!I) return this.resolve([]);
					for (var T = -1, C = new this(o); ++T < I;) z(E[T]);
					return C;
					function z(O) {
						A.resolve(O).then(function(D) {
							G || (G = !0, h.resolve(C, D));
						}, function(D) {
							G || (G = !0, h.reject(C, D));
						});
					}
				}
			}, { 1: 1 }],
			3: [function(i, s, n) {
				(function(a) {
					"use strict";
					typeof a.Promise != "function" && (a.Promise = i(2));
				}).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {});
			}, { 2: 2 }],
			4: [function(i, s, n) {
				"use strict";
				var a = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(v) {
					return typeof v;
				} : function(v) {
					return v && typeof Symbol == "function" && v.constructor === Symbol && v !== Symbol.prototype ? "symbol" : typeof v;
				};
				function o(v, S) {
					if (!(v instanceof S)) throw new TypeError("Cannot call a class as a function");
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
				function u() {
					try {
						if (!c || !c.open) return !1;
						var v = typeof openDatabase < "u" && /(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) && !/BlackBerry/.test(navigator.platform), S = typeof fetch == "function" && fetch.toString().indexOf("[native code") !== -1;
						return (!v || S) && typeof indexedDB < "u" && typeof IDBKeyRange < "u";
					} catch {
						return !1;
					}
				}
				function l(v, S) {
					v = v || [], S = S || {};
					try {
						return new Blob(v, S);
					} catch (N) {
						if (N.name !== "TypeError") throw N;
						for (var x = new (typeof BlobBuilder < "u" ? BlobBuilder : typeof MSBlobBuilder < "u" ? MSBlobBuilder : typeof MozBlobBuilder < "u" ? MozBlobBuilder : WebKitBlobBuilder)(), R = 0; R < v.length; R += 1) x.append(v[R]);
						return x.getBlob(S.type);
					}
				}
				typeof Promise > "u" && i(3);
				var f = Promise;
				function d(v, S) {
					S && v.then(function(x) {
						S(null, x);
					}, function(x) {
						S(x);
					});
				}
				function m(v, S, x) {
					typeof S == "function" && v.then(S), typeof x == "function" && v.catch(x);
				}
				function y(v) {
					return typeof v != "string" && (console.warn(v + " used as a key, but it is not a string."), v = String(v)), v;
				}
				function p() {
					if (arguments.length && typeof arguments[arguments.length - 1] == "function") return arguments[arguments.length - 1];
				}
				var g = "local-forage-detect-blob-support", _ = void 0, M = {}, b = Object.prototype.toString, w = "readonly", E = "readwrite";
				function A(v) {
					for (var S = v.length, x = new ArrayBuffer(S), R = new Uint8Array(x), N = 0; N < S; N++) R[N] = v.charCodeAt(N);
					return x;
				}
				function I(v) {
					return new f(function(S) {
						var x = v.transaction(g, E), R = l([""]);
						x.objectStore(g).put(R, "key"), x.onabort = function(N) {
							N.preventDefault(), N.stopPropagation(), S(!1);
						}, x.oncomplete = function() {
							var N = navigator.userAgent.match(/Chrome\/(\d+)/);
							S(navigator.userAgent.match(/Edge\//) || !N || parseInt(N[1], 10) >= 43);
						};
					}).catch(function() {
						return !1;
					});
				}
				function G(v) {
					return typeof _ == "boolean" ? f.resolve(_) : I(v).then(function(S) {
						return _ = S, _;
					});
				}
				function T(v) {
					var S = M[v.name], x = {};
					x.promise = new f(function(R, N) {
						x.resolve = R, x.reject = N;
					}), S.deferredOperations.push(x), S.dbReady ? S.dbReady = S.dbReady.then(function() {
						return x.promise;
					}) : S.dbReady = x.promise;
				}
				function C(v) {
					var S = M[v.name].deferredOperations.pop();
					if (S) return S.resolve(), S.promise;
				}
				function z(v, S) {
					var x = M[v.name].deferredOperations.pop();
					if (x) return x.reject(S), x.promise;
				}
				function O(v, S) {
					return new f(function(x, R) {
						if (M[v.name] = M[v.name] || Yt(), v.db) if (S) T(v), v.db.close();
						else return x(v.db);
						var N = [v.name];
						S && N.push(v.version);
						var P = c.open.apply(c, N);
						S && (P.onupgradeneeded = function(B) {
							var F = P.result;
							try {
								F.createObjectStore(v.storeName), B.oldVersion <= 1 && F.createObjectStore(g);
							} catch (q) {
								if (q.name === "ConstraintError") console.warn("The database \"" + v.name + "\" has been upgraded from version " + B.oldVersion + " to version " + B.newVersion + ", but the storage \"" + v.storeName + "\" already exists.");
								else throw q;
							}
						}), P.onerror = function(B) {
							B.preventDefault(), R(P.error);
						}, P.onsuccess = function() {
							var B = P.result;
							B.onversionchange = function(F) {
								F.target.close();
							}, x(B), C(v);
						};
					});
				}
				function D(v) {
					return O(v, !1);
				}
				function V(v) {
					return O(v, !0);
				}
				function Y(v, S) {
					if (!v.db) return !0;
					var x = !v.db.objectStoreNames.contains(v.storeName), R = v.version < v.db.version, N = v.version > v.db.version;
					if (R && (v.version !== S && console.warn("The database \"" + v.name + `" can't be downgraded from version ` + v.db.version + " to version " + v.version + "."), v.version = v.db.version), N || x) {
						if (x) {
							var P = v.db.version + 1;
							P > v.version && (v.version = P);
						}
						return !0;
					}
					return !1;
				}
				function Z(v) {
					return new f(function(S, x) {
						var R = new FileReader();
						R.onerror = x, R.onloadend = function(N) {
							S({
								__local_forage_encoded_blob: !0,
								data: btoa(N.target.result || ""),
								type: v.type
							});
						}, R.readAsBinaryString(v);
					});
				}
				function $(v) {
					return l([A(atob(v.data))], { type: v.type });
				}
				function Q(v) {
					return v && v.__local_forage_encoded_blob;
				}
				function et(v) {
					var S = this, x = S._initReady().then(function() {
						var R = M[S._dbInfo.name];
						if (R && R.dbReady) return R.dbReady;
					});
					return m(x, v, v), x;
				}
				function ct(v) {
					T(v);
					for (var S = M[v.name], x = S.forages, R = 0; R < x.length; R++) {
						var N = x[R];
						N._dbInfo.db && (N._dbInfo.db.close(), N._dbInfo.db = null);
					}
					return v.db = null, D(v).then(function(P) {
						return v.db = P, Y(v) ? V(v) : P;
					}).then(function(P) {
						v.db = S.db = P;
						for (var B = 0; B < x.length; B++) x[B]._dbInfo.db = P;
					}).catch(function(P) {
						throw z(v, P), P;
					});
				}
				function mt(v, S, x, R) {
					R === void 0 && (R = 1);
					try {
						x(null, v.db.transaction(v.storeName, S));
					} catch (N) {
						if (R > 0 && (!v.db || N.name === "InvalidStateError" || N.name === "NotFoundError")) return f.resolve().then(function() {
							if (!v.db || N.name === "NotFoundError" && !v.db.objectStoreNames.contains(v.storeName) && v.version <= v.db.version) return v.db && (v.version = v.db.version + 1), V(v);
						}).then(function() {
							return ct(v).then(function() {
								mt(v, S, x, R - 1);
							});
						}).catch(x);
						x(N);
					}
				}
				function Yt() {
					return {
						forages: [],
						db: null,
						dbReady: null,
						deferredOperations: []
					};
				}
				function Ut(v) {
					var S = this, x = { db: null };
					if (v) for (var R in v) x[R] = v[R];
					var N = M[x.name];
					N || (N = Yt(), M[x.name] = N), N.forages.push(S), S._initReady || (S._initReady = S.ready, S.ready = et);
					var P = [];
					function B() {
						return f.resolve();
					}
					for (var F = 0; F < N.forages.length; F++) {
						var q = N.forages[F];
						q !== S && P.push(q._initReady().catch(B));
					}
					var j = N.forages.slice(0);
					return f.all(P).then(function() {
						return x.db = N.db, D(x);
					}).then(function(K) {
						return x.db = K, Y(x, S._defaultConfig.version) ? V(x) : K;
					}).then(function(K) {
						x.db = N.db = K, S._dbInfo = x;
						for (var X = 0; X < j.length; X++) {
							var J = j[X];
							J !== S && (J._dbInfo.db = x.db, J._dbInfo.version = x.version);
						}
					});
				}
				function Lt(v, S) {
					var x = this;
					v = y(v);
					var R = new f(function(N, P) {
						x.ready().then(function() {
							mt(x._dbInfo, w, function(B, F) {
								if (B) return P(B);
								try {
									var q = F.objectStore(x._dbInfo.storeName).get(v);
									q.onsuccess = function() {
										var j = q.result;
										j === void 0 && (j = null), Q(j) && (j = $(j)), N(j);
									}, q.onerror = function() {
										P(q.error);
									};
								} catch (j) {
									P(j);
								}
							});
						}).catch(P);
					});
					return d(R, S), R;
				}
				function U(v, S) {
					var x = this, R = new f(function(N, P) {
						x.ready().then(function() {
							mt(x._dbInfo, w, function(B, F) {
								if (B) return P(B);
								try {
									var q = F.objectStore(x._dbInfo.storeName).openCursor(), j = 1;
									q.onsuccess = function() {
										var K = q.result;
										if (K) {
											var X = K.value;
											Q(X) && (X = $(X));
											var J = v(X, K.key, j++);
											J !== void 0 ? N(J) : K.continue();
										} else N();
									}, q.onerror = function() {
										P(q.error);
									};
								} catch (K) {
									P(K);
								}
							});
						}).catch(P);
					});
					return d(R, S), R;
				}
				function H(v, S, x) {
					var R = this;
					v = y(v);
					var N = new f(function(P, B) {
						var F;
						R.ready().then(function() {
							return F = R._dbInfo, b.call(S) === "[object Blob]" ? G(F.db).then(function(q) {
								return q ? S : Z(S);
							}) : S;
						}).then(function(q) {
							mt(R._dbInfo, E, function(j, K) {
								if (j) return B(j);
								try {
									var X = K.objectStore(R._dbInfo.storeName);
									q === null && (q = void 0);
									var J = X.put(q, v);
									K.oncomplete = function() {
										q === void 0 && (q = null), P(q);
									}, K.onabort = K.onerror = function() {
										B(J.error ? J.error : J.transaction.error);
									};
								} catch (dt) {
									B(dt);
								}
							});
						}).catch(B);
					});
					return d(N, x), N;
				}
				function tt(v, S) {
					var x = this;
					v = y(v);
					var R = new f(function(N, P) {
						x.ready().then(function() {
							mt(x._dbInfo, E, function(B, F) {
								if (B) return P(B);
								try {
									var q = F.objectStore(x._dbInfo.storeName).delete(v);
									F.oncomplete = function() {
										N();
									}, F.onerror = function() {
										P(q.error);
									}, F.onabort = function() {
										P(q.error ? q.error : q.transaction.error);
									};
								} catch (j) {
									P(j);
								}
							});
						}).catch(P);
					});
					return d(R, S), R;
				}
				function nt(v) {
					var S = this, x = new f(function(R, N) {
						S.ready().then(function() {
							mt(S._dbInfo, E, function(P, B) {
								if (P) return N(P);
								try {
									var F = B.objectStore(S._dbInfo.storeName).clear();
									B.oncomplete = function() {
										R();
									}, B.onabort = B.onerror = function() {
										N(F.error ? F.error : F.transaction.error);
									};
								} catch (q) {
									N(q);
								}
							});
						}).catch(N);
					});
					return d(x, v), x;
				}
				function yt(v) {
					var S = this, x = new f(function(R, N) {
						S.ready().then(function() {
							mt(S._dbInfo, w, function(P, B) {
								if (P) return N(P);
								try {
									var F = B.objectStore(S._dbInfo.storeName).count();
									F.onsuccess = function() {
										R(F.result);
									}, F.onerror = function() {
										N(F.error);
									};
								} catch (q) {
									N(q);
								}
							});
						}).catch(N);
					});
					return d(x, v), x;
				}
				function st(v, S) {
					var x = this, R = new f(function(N, P) {
						if (v < 0) {
							N(null);
							return;
						}
						x.ready().then(function() {
							mt(x._dbInfo, w, function(B, F) {
								if (B) return P(B);
								try {
									var q = F.objectStore(x._dbInfo.storeName), j = !1, K = q.openKeyCursor();
									K.onsuccess = function() {
										var X = K.result;
										if (!X) {
											N(null);
											return;
										}
										v === 0 || j ? N(X.key) : (j = !0, X.advance(v));
									}, K.onerror = function() {
										P(K.error);
									};
								} catch (X) {
									P(X);
								}
							});
						}).catch(P);
					});
					return d(R, S), R;
				}
				function rt(v) {
					var S = this, x = new f(function(R, N) {
						S.ready().then(function() {
							mt(S._dbInfo, w, function(P, B) {
								if (P) return N(P);
								try {
									var F = B.objectStore(S._dbInfo.storeName).openKeyCursor(), q = [];
									F.onsuccess = function() {
										var j = F.result;
										if (!j) {
											R(q);
											return;
										}
										q.push(j.key), j.continue();
									}, F.onerror = function() {
										N(F.error);
									};
								} catch (j) {
									N(j);
								}
							});
						}).catch(N);
					});
					return d(x, v), x;
				}
				function at(v, S) {
					S = p.apply(this, arguments);
					var x = this.config();
					v = typeof v != "function" && v || {}, v.name || (v.name = v.name || x.name, v.storeName = v.storeName || x.storeName);
					var R = this, N;
					if (!v.name) N = f.reject("Invalid arguments");
					else {
						var P = v.name === x.name && R._dbInfo.db ? f.resolve(R._dbInfo.db) : D(v).then(function(B) {
							var F = M[v.name], q = F.forages;
							F.db = B;
							for (var j = 0; j < q.length; j++) q[j]._dbInfo.db = B;
							return B;
						});
						v.storeName ? N = P.then(function(B) {
							if (B.objectStoreNames.contains(v.storeName)) {
								var F = B.version + 1;
								T(v);
								var q = M[v.name], j = q.forages;
								B.close();
								for (var K = 0; K < j.length; K++) {
									var X = j[K];
									X._dbInfo.db = null, X._dbInfo.version = F;
								}
								return new f(function(J, dt) {
									var ht = c.open(v.name, F);
									ht.onerror = function(Qt) {
										ht.result.close(), dt(Qt);
									}, ht.onupgradeneeded = function() {
										ht.result.deleteObjectStore(v.storeName);
									}, ht.onsuccess = function() {
										var Qt = ht.result;
										Qt.close(), J(Qt);
									};
								}).then(function(J) {
									q.db = J;
									for (var dt = 0; dt < j.length; dt++) {
										var ht = j[dt];
										ht._dbInfo.db = J, C(ht._dbInfo);
									}
								}).catch(function(J) {
									throw (z(v, J) || f.resolve()).catch(function() {}), J;
								});
							}
						}) : N = P.then(function(B) {
							T(v);
							var F = M[v.name], q = F.forages;
							B.close();
							for (var j = 0; j < q.length; j++) {
								var K = q[j];
								K._dbInfo.db = null;
							}
							return new f(function(X, J) {
								var dt = c.deleteDatabase(v.name);
								dt.onerror = function() {
									var ht = dt.result;
									ht && ht.close(), J(dt.error);
								}, dt.onblocked = function() {
									console.warn("dropInstance blocked for database \"" + v.name + "\" until all open connections are closed");
								}, dt.onsuccess = function() {
									var ht = dt.result;
									ht && ht.close(), X(ht);
								};
							}).then(function(X) {
								F.db = X;
								for (var J = 0; J < q.length; J++) C(q[J]._dbInfo);
							}).catch(function(X) {
								throw (z(v, X) || f.resolve()).catch(function() {}), X;
							});
						});
					}
					return d(N, S), N;
				}
				var gt = {
					_driver: "asyncStorage",
					_initStorage: Ut,
					_support: u(),
					iterate: U,
					getItem: Lt,
					setItem: H,
					removeItem: tt,
					clear: nt,
					length: yt,
					key: st,
					keys: rt,
					dropInstance: at
				};
				function Jt() {
					return typeof openDatabase == "function";
				}
				var Mt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", _e = "~~local_forage_type~", yi = /^~~local_forage_type~([^~]+)~/, $e = "__lfsc__:", Ar = $e.length, vs = "arbf", Ms = "blob", $n = "si08", Yn = "ui08", Xn = "uic8", Kn = "si16", Zn = "si32", Jn = "ur16", Qn = "ui32", ta = "fl32", ea = "fl64", ra = Ar + vs.length, ia = Object.prototype.toString;
				function sa(v) {
					var S = v.length * .75, x = v.length, R, N = 0, P, B, F, q;
					v[v.length - 1] === "=" && (S--, v[v.length - 2] === "=" && S--);
					var j = new ArrayBuffer(S), K = new Uint8Array(j);
					for (R = 0; R < x; R += 4) P = Mt.indexOf(v[R]), B = Mt.indexOf(v[R + 1]), F = Mt.indexOf(v[R + 2]), q = Mt.indexOf(v[R + 3]), K[N++] = P << 2 | B >> 4, K[N++] = (B & 15) << 4 | F >> 2, K[N++] = (F & 3) << 6 | q & 63;
					return j;
				}
				function xs(v) {
					for (var S = new Uint8Array(v), x = "", R = 0; R < S.length; R += 3) x += Mt[S[R] >> 2], x += Mt[(S[R] & 3) << 4 | S[R + 1] >> 4], x += Mt[(S[R + 1] & 15) << 2 | S[R + 2] >> 6], x += Mt[S[R + 2] & 63];
					return S.length % 3 === 2 ? x = x.substring(0, x.length - 1) + "=" : S.length % 3 === 1 && (x = x.substring(0, x.length - 2) + "=="), x;
				}
				function nc(v, S) {
					var x = "";
					if (v && (x = ia.call(v)), v && (x === "[object ArrayBuffer]" || v.buffer && ia.call(v.buffer) === "[object ArrayBuffer]")) {
						var R, N = $e;
						v instanceof ArrayBuffer ? (R = v, N += vs) : (R = v.buffer, x === "[object Int8Array]" ? N += $n : x === "[object Uint8Array]" ? N += Yn : x === "[object Uint8ClampedArray]" ? N += Xn : x === "[object Int16Array]" ? N += Kn : x === "[object Uint16Array]" ? N += Jn : x === "[object Int32Array]" ? N += Zn : x === "[object Uint32Array]" ? N += Qn : x === "[object Float32Array]" ? N += ta : x === "[object Float64Array]" ? N += ea : S(/* @__PURE__ */ new Error("Failed to get type for BinaryArray"))), S(N + xs(R));
					} else if (x === "[object Blob]") {
						var P = new FileReader();
						P.onload = function() {
							var B = _e + v.type + "~" + xs(this.result);
							S($e + Ms + B);
						}, P.readAsArrayBuffer(v);
					} else try {
						S(JSON.stringify(v));
					} catch (B) {
						console.error("Couldn't convert value into a JSON string: ", v), S(null, B);
					}
				}
				function ac(v) {
					if (v.substring(0, Ar) !== $e) return JSON.parse(v);
					var S = v.substring(ra), x = v.substring(Ar, ra), R;
					if (x === Ms && yi.test(S)) {
						var N = S.match(yi);
						R = N[1], S = S.substring(N[0].length);
					}
					var P = sa(S);
					switch (x) {
						case vs: return P;
						case Ms: return l([P], { type: R });
						case $n: return new Int8Array(P);
						case Yn: return new Uint8Array(P);
						case Xn: return new Uint8ClampedArray(P);
						case Kn: return new Int16Array(P);
						case Jn: return new Uint16Array(P);
						case Zn: return new Int32Array(P);
						case Qn: return new Uint32Array(P);
						case ta: return new Float32Array(P);
						case ea: return new Float64Array(P);
						default: throw new Error("Unkown type: " + x);
					}
				}
				var bs = {
					serialize: nc,
					deserialize: ac,
					stringToBuffer: sa,
					bufferToString: xs
				};
				function na(v, S, x, R) {
					v.executeSql("CREATE TABLE IF NOT EXISTS " + S.storeName + " (id INTEGER PRIMARY KEY, key unique, value)", [], x, R);
				}
				function oc(v) {
					var S = this, x = { db: null };
					if (v) for (var R in v) x[R] = typeof v[R] != "string" ? v[R].toString() : v[R];
					var N = new f(function(P, B) {
						try {
							x.db = openDatabase(x.name, String(x.version), x.description, x.size);
						} catch (F) {
							return B(F);
						}
						x.db.transaction(function(F) {
							na(F, x, function() {
								S._dbInfo = x, P();
							}, function(q, j) {
								B(j);
							});
						}, B);
					});
					return x.serializer = bs, N;
				}
				function ve(v, S, x, R, N, P) {
					v.executeSql(x, R, N, function(B, F) {
						F.code === F.SYNTAX_ERR ? B.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name = ?", [S.storeName], function(q, j) {
							j.rows.length ? P(q, F) : na(q, S, function() {
								q.executeSql(x, R, N, P);
							}, P);
						}, P) : P(B, F);
					}, P);
				}
				function hc(v, S) {
					var x = this;
					v = y(v);
					var R = new f(function(N, P) {
						x.ready().then(function() {
							var B = x._dbInfo;
							B.db.transaction(function(F) {
								ve(F, B, "SELECT * FROM " + B.storeName + " WHERE key = ? LIMIT 1", [v], function(q, j) {
									var K = j.rows.length ? j.rows.item(0).value : null;
									K && (K = B.serializer.deserialize(K)), N(K);
								}, function(q, j) {
									P(j);
								});
							});
						}).catch(P);
					});
					return d(R, S), R;
				}
				function cc(v, S) {
					var x = this, R = new f(function(N, P) {
						x.ready().then(function() {
							var B = x._dbInfo;
							B.db.transaction(function(F) {
								ve(F, B, "SELECT * FROM " + B.storeName, [], function(q, j) {
									for (var K = j.rows, X = K.length, J = 0; J < X; J++) {
										var dt = K.item(J), ht = dt.value;
										if (ht && (ht = B.serializer.deserialize(ht)), ht = v(ht, dt.key, J + 1), ht !== void 0) {
											N(ht);
											return;
										}
									}
									N();
								}, function(q, j) {
									P(j);
								});
							});
						}).catch(P);
					});
					return d(R, S), R;
				}
				function aa(v, S, x, R) {
					var N = this;
					v = y(v);
					var P = new f(function(B, F) {
						N.ready().then(function() {
							S === void 0 && (S = null);
							var q = S, j = N._dbInfo;
							j.serializer.serialize(S, function(K, X) {
								X ? F(X) : j.db.transaction(function(J) {
									ve(J, j, "INSERT OR REPLACE INTO " + j.storeName + " (key, value) VALUES (?, ?)", [v, K], function() {
										B(q);
									}, function(dt, ht) {
										F(ht);
									});
								}, function(J) {
									if (J.code === J.QUOTA_ERR) {
										if (R > 0) {
											B(aa.apply(N, [
												v,
												q,
												x,
												R - 1
											]));
											return;
										}
										F(J);
									}
								});
							});
						}).catch(F);
					});
					return d(P, x), P;
				}
				function lc(v, S, x) {
					return aa.apply(this, [
						v,
						S,
						x,
						1
					]);
				}
				function uc(v, S) {
					var x = this;
					v = y(v);
					var R = new f(function(N, P) {
						x.ready().then(function() {
							var B = x._dbInfo;
							B.db.transaction(function(F) {
								ve(F, B, "DELETE FROM " + B.storeName + " WHERE key = ?", [v], function() {
									N();
								}, function(q, j) {
									P(j);
								});
							});
						}).catch(P);
					});
					return d(R, S), R;
				}
				function fc(v) {
					var S = this, x = new f(function(R, N) {
						S.ready().then(function() {
							var P = S._dbInfo;
							P.db.transaction(function(B) {
								ve(B, P, "DELETE FROM " + P.storeName, [], function() {
									R();
								}, function(F, q) {
									N(q);
								});
							});
						}).catch(N);
					});
					return d(x, v), x;
				}
				function dc(v) {
					var S = this, x = new f(function(R, N) {
						S.ready().then(function() {
							var P = S._dbInfo;
							P.db.transaction(function(B) {
								ve(B, P, "SELECT COUNT(key) as c FROM " + P.storeName, [], function(F, q) {
									R(q.rows.item(0).c);
								}, function(F, q) {
									N(q);
								});
							});
						}).catch(N);
					});
					return d(x, v), x;
				}
				function mc(v, S) {
					var x = this, R = new f(function(N, P) {
						x.ready().then(function() {
							var B = x._dbInfo;
							B.db.transaction(function(F) {
								ve(F, B, "SELECT key FROM " + B.storeName + " WHERE id = ? LIMIT 1", [v + 1], function(q, j) {
									N(j.rows.length ? j.rows.item(0).key : null);
								}, function(q, j) {
									P(j);
								});
							});
						}).catch(P);
					});
					return d(R, S), R;
				}
				function yc(v) {
					var S = this, x = new f(function(R, N) {
						S.ready().then(function() {
							var P = S._dbInfo;
							P.db.transaction(function(B) {
								ve(B, P, "SELECT key FROM " + P.storeName, [], function(F, q) {
									for (var j = [], K = 0; K < q.rows.length; K++) j.push(q.rows.item(K).key);
									R(j);
								}, function(F, q) {
									N(q);
								});
							});
						}).catch(N);
					});
					return d(x, v), x;
				}
				function gc(v) {
					return new f(function(S, x) {
						v.transaction(function(R) {
							R.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'", [], function(N, P) {
								for (var B = [], F = 0; F < P.rows.length; F++) B.push(P.rows.item(F).name);
								S({
									db: v,
									storeNames: B
								});
							}, function(N, P) {
								x(P);
							});
						}, function(R) {
							x(R);
						});
					});
				}
				function pc(v, S) {
					S = p.apply(this, arguments);
					var x = this.config();
					v = typeof v != "function" && v || {}, v.name || (v.name = v.name || x.name, v.storeName = v.storeName || x.storeName);
					var R = this, N;
					return v.name ? N = new f(function(P) {
						var B;
						v.name === x.name ? B = R._dbInfo.db : B = openDatabase(v.name, "", "", 0), v.storeName ? P({
							db: B,
							storeNames: [v.storeName]
						}) : P(gc(B));
					}).then(function(P) {
						return new f(function(B, F) {
							P.db.transaction(function(q) {
								function j(dt) {
									return new f(function(ht, Qt) {
										q.executeSql("DROP TABLE IF EXISTS " + dt, [], function() {
											ht();
										}, function(pi, Pr) {
											Qt(Pr);
										});
									});
								}
								for (var K = [], X = 0, J = P.storeNames.length; X < J; X++) K.push(j(P.storeNames[X]));
								f.all(K).then(function() {
									B();
								}).catch(function(dt) {
									F(dt);
								});
							}, function(q) {
								F(q);
							});
						});
					}) : N = f.reject("Invalid arguments"), d(N, S), N;
				}
				var _c = {
					_driver: "webSQLStorage",
					_initStorage: oc,
					_support: Jt(),
					iterate: cc,
					getItem: hc,
					setItem: lc,
					removeItem: uc,
					clear: fc,
					length: dc,
					key: mc,
					keys: yc,
					dropInstance: pc
				};
				function vc() {
					try {
						return typeof localStorage < "u" && "setItem" in localStorage && !!localStorage.setItem;
					} catch {
						return !1;
					}
				}
				function oa(v, S) {
					var x = v.name + "/";
					return v.storeName !== S.storeName && (x += v.storeName + "/"), x;
				}
				function Mc() {
					var v = "_localforage_support_test";
					try {
						return localStorage.setItem(v, !0), localStorage.removeItem(v), !1;
					} catch {
						return !0;
					}
				}
				function xc() {
					return !Mc() || localStorage.length > 0;
				}
				function bc(v) {
					var S = this, x = {};
					if (v) for (var R in v) x[R] = v[R];
					return x.keyPrefix = oa(v, S._defaultConfig), xc() ? (S._dbInfo = x, x.serializer = bs, f.resolve()) : f.reject();
				}
				function Ec(v) {
					var S = this, x = S.ready().then(function() {
						for (var R = S._dbInfo.keyPrefix, N = localStorage.length - 1; N >= 0; N--) {
							var P = localStorage.key(N);
							P.indexOf(R) === 0 && localStorage.removeItem(P);
						}
					});
					return d(x, v), x;
				}
				function wc(v, S) {
					var x = this;
					v = y(v);
					var R = x.ready().then(function() {
						var N = x._dbInfo, P = localStorage.getItem(N.keyPrefix + v);
						return P && (P = N.serializer.deserialize(P)), P;
					});
					return d(R, S), R;
				}
				function Sc(v, S) {
					var x = this, R = x.ready().then(function() {
						for (var N = x._dbInfo, P = N.keyPrefix, B = P.length, F = localStorage.length, q = 1, j = 0; j < F; j++) {
							var K = localStorage.key(j);
							if (K.indexOf(P) === 0) {
								var X = localStorage.getItem(K);
								if (X && (X = N.serializer.deserialize(X)), X = v(X, K.substring(B), q++), X !== void 0) return X;
							}
						}
					});
					return d(R, S), R;
				}
				function Ac(v, S) {
					var x = this, R = x.ready().then(function() {
						var N = x._dbInfo, P;
						try {
							P = localStorage.key(v);
						} catch {
							P = null;
						}
						return P && (P = P.substring(N.keyPrefix.length)), P;
					});
					return d(R, S), R;
				}
				function Tc(v) {
					var S = this, x = S.ready().then(function() {
						for (var R = S._dbInfo, N = localStorage.length, P = [], B = 0; B < N; B++) {
							var F = localStorage.key(B);
							F.indexOf(R.keyPrefix) === 0 && P.push(F.substring(R.keyPrefix.length));
						}
						return P;
					});
					return d(x, v), x;
				}
				function Pc(v) {
					var S = this.keys().then(function(x) {
						return x.length;
					});
					return d(S, v), S;
				}
				function Rc(v, S) {
					var x = this;
					v = y(v);
					var R = x.ready().then(function() {
						var N = x._dbInfo;
						localStorage.removeItem(N.keyPrefix + v);
					});
					return d(R, S), R;
				}
				function Nc(v, S, x) {
					var R = this;
					v = y(v);
					var N = R.ready().then(function() {
						S === void 0 && (S = null);
						var P = S;
						return new f(function(B, F) {
							var q = R._dbInfo;
							q.serializer.serialize(S, function(j, K) {
								if (K) F(K);
								else try {
									localStorage.setItem(q.keyPrefix + v, j), B(P);
								} catch (X) {
									(X.name === "QuotaExceededError" || X.name === "NS_ERROR_DOM_QUOTA_REACHED") && F(X), F(X);
								}
							});
						});
					});
					return d(N, x), N;
				}
				function Ic(v, S) {
					if (S = p.apply(this, arguments), v = typeof v != "function" && v || {}, !v.name) {
						var x = this.config();
						v.name = v.name || x.name, v.storeName = v.storeName || x.storeName;
					}
					var R = this, N;
					return v.name ? N = new f(function(P) {
						v.storeName ? P(oa(v, R._defaultConfig)) : P(v.name + "/");
					}).then(function(P) {
						for (var B = localStorage.length - 1; B >= 0; B--) {
							var F = localStorage.key(B);
							F.indexOf(P) === 0 && localStorage.removeItem(F);
						}
					}) : N = f.reject("Invalid arguments"), d(N, S), N;
				}
				var Cc = {
					_driver: "localStorageWrapper",
					_initStorage: bc,
					_support: vc(),
					iterate: Sc,
					getItem: wc,
					setItem: Nc,
					removeItem: Rc,
					clear: Ec,
					length: Pc,
					key: Ac,
					keys: Tc,
					dropInstance: Ic
				}, Oc = function(S, x) {
					return S === x || typeof S == "number" && typeof x == "number" && isNaN(S) && isNaN(x);
				}, Gc = function(S, x) {
					for (var R = S.length, N = 0; N < R;) {
						if (Oc(S[N], x)) return !0;
						N++;
					}
					return !1;
				}, ha = Array.isArray || function(v) {
					return Object.prototype.toString.call(v) === "[object Array]";
				}, Tr = {}, ca = {}, Ye = {
					INDEXEDDB: gt,
					WEBSQL: _c,
					LOCALSTORAGE: Cc
				}, zc = [
					Ye.INDEXEDDB._driver,
					Ye.WEBSQL._driver,
					Ye.LOCALSTORAGE._driver
				], gi = ["dropInstance"], Es = [
					"clear",
					"getItem",
					"iterate",
					"key",
					"keys",
					"length",
					"removeItem",
					"setItem"
				].concat(gi), Bc = {
					description: "",
					driver: zc.slice(),
					name: "localforage",
					size: 4980736,
					storeName: "keyvaluepairs",
					version: 1
				};
				function Lc(v, S) {
					v[S] = function() {
						var x = arguments;
						return v.ready().then(function() {
							return v[S].apply(v, x);
						});
					};
				}
				function ws() {
					for (var v = 1; v < arguments.length; v++) {
						var S = arguments[v];
						if (S) for (var x in S) S.hasOwnProperty(x) && (ha(S[x]) ? arguments[0][x] = S[x].slice() : arguments[0][x] = S[x]);
					}
					return arguments[0];
				}
				s.exports = new ((function() {
					function v(S) {
						o(this, v);
						for (var x in Ye) if (Ye.hasOwnProperty(x)) {
							var R = Ye[x], N = R._driver;
							this[x] = N, Tr[N] || this.defineDriver(R);
						}
						this._defaultConfig = ws({}, Bc), this._config = ws({}, this._defaultConfig, S), this._driverSet = null, this._initDriver = null, this._ready = !1, this._dbInfo = null, this._wrapLibraryMethodsWithReady(), this.setDriver(this._config.driver).catch(function() {});
					}
					return v.prototype.config = function(x) {
						if ((typeof x > "u" ? "undefined" : a(x)) === "object") {
							if (this._ready) return /* @__PURE__ */ new Error("Can't call config() after localforage has been used.");
							for (var R in x) {
								if (R === "storeName" && (x[R] = x[R].replace(/\W/g, "_")), R === "version" && typeof x[R] != "number") return /* @__PURE__ */ new Error("Database version must be a number.");
								this._config[R] = x[R];
							}
							return "driver" in x && x.driver ? this.setDriver(this._config.driver) : !0;
						} else return typeof x == "string" ? this._config[x] : this._config;
					}, v.prototype.defineDriver = function(x, R, N) {
						var P = new f(function(B, F) {
							try {
								var q = x._driver, j = /* @__PURE__ */ new Error("Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver");
								if (!x._driver) {
									F(j);
									return;
								}
								for (var K = Es.concat("_initStorage"), X = 0, J = K.length; X < J; X++) {
									var dt = K[X];
									if ((!Gc(gi, dt) || x[dt]) && typeof x[dt] != "function") {
										F(j);
										return;
									}
								}
								(function() {
									for (var pi = function(Dc) {
										return function() {
											var Uc = /* @__PURE__ */ new Error("Method " + Dc + " is not implemented by the current driver"), la = f.reject(Uc);
											return d(la, arguments[arguments.length - 1]), la;
										};
									}, Pr = 0, Fc = gi.length; Pr < Fc; Pr++) {
										var Ss = gi[Pr];
										x[Ss] || (x[Ss] = pi(Ss));
									}
								})();
								var ht = function(pi) {
									Tr[q] && console.info("Redefining LocalForage driver: " + q), Tr[q] = x, ca[q] = pi, B();
								};
								"_support" in x ? x._support && typeof x._support == "function" ? x._support().then(ht, F) : ht(!!x._support) : ht(!0);
							} catch (Qt) {
								F(Qt);
							}
						});
						return m(P, R, N), P;
					}, v.prototype.driver = function() {
						return this._driver || null;
					}, v.prototype.getDriver = function(x, R, N) {
						var P = Tr[x] ? f.resolve(Tr[x]) : f.reject(/* @__PURE__ */ new Error("Driver not found."));
						return m(P, R, N), P;
					}, v.prototype.getSerializer = function(x) {
						var R = f.resolve(bs);
						return m(R, x), R;
					}, v.prototype.ready = function(x) {
						var R = this, N = R._driverSet.then(function() {
							return R._ready === null && (R._ready = R._initDriver()), R._ready;
						});
						return m(N, x, x), N;
					}, v.prototype.setDriver = function(x, R, N) {
						var P = this;
						ha(x) || (x = [x]);
						var B = this._getSupportedDrivers(x);
						function F() {
							P._config.driver = P.driver();
						}
						function q(X) {
							return P._extend(X), F(), P._ready = P._initStorage(P._config), P._ready;
						}
						function j(X) {
							return function() {
								var J = 0;
								function dt() {
									for (; J < X.length;) {
										var ht = X[J];
										return J++, P._dbInfo = null, P._ready = null, P.getDriver(ht).then(q).catch(dt);
									}
									F();
									var Qt = /* @__PURE__ */ new Error("No available storage method found.");
									return P._driverSet = f.reject(Qt), P._driverSet;
								}
								return dt();
							};
						}
						var K = this._driverSet !== null ? this._driverSet.catch(function() {
							return f.resolve();
						}) : f.resolve();
						return this._driverSet = K.then(function() {
							var X = B[0];
							return P._dbInfo = null, P._ready = null, P.getDriver(X).then(function(J) {
								P._driver = J._driver, F(), P._wrapLibraryMethodsWithReady(), P._initDriver = j(B);
							});
						}).catch(function() {
							F();
							var X = /* @__PURE__ */ new Error("No available storage method found.");
							return P._driverSet = f.reject(X), P._driverSet;
						}), m(this._driverSet, R, N), this._driverSet;
					}, v.prototype.supports = function(x) {
						return !!ca[x];
					}, v.prototype._extend = function(x) {
						ws(this, x);
					}, v.prototype._getSupportedDrivers = function(x) {
						for (var R = [], N = 0, P = x.length; N < P; N++) {
							var B = x[N];
							this.supports(B) && R.push(B);
						}
						return R;
					}, v.prototype._wrapLibraryMethodsWithReady = function() {
						for (var x = 0, R = Es.length; x < R; x++) Lc(this, Es[x]);
					}, v.prototype.createInstance = function(x) {
						return new v(x);
					}, v;
				})())();
			}, { 3: 3 }]
		}, {}, [4])(4);
	});
}))());
new Headers();
const Wo = Math.PI, pl = Math.PI * 2, _l = Math.PI / 2, vl = Math.PI / 3, Ml = Math.PI / 4, xl = Math.PI / 6, bl = Math.PI * 3 / 2, El = 1 / (Math.PI * 2);
-Wo;
-pl;
-_l;
-vl;
-Ml;
-xl;
-bl;
-El;
function Jr(e, t, r) {
	return Math.min(Math.max(e, t), r);
}
const Nn = 1e-6, wl = (e) => {
	if (e.length < 3) return 0;
	let t = 0;
	for (let r = 0; r < e.length; r += 1) {
		const i = e[r], s = e[(r + 1) % e.length];
		t += i.x * s.y - s.x * i.y;
	}
	return t * .5;
}, $o = (e) => Math.abs(wl(e));
Object.freeze({
	epsilon: 1e-6,
	polylabelPrecision: .5,
	polylabelMaxCells: 2e4,
	interiorSampleGrid: 18,
	minInteriorSampleGrid: 6
});
const ya = (e, t, r) => {
	const i = e[e.length - 1];
	i && i.distanceToSquared(t) <= r * r || e.push(t);
}, Sl = (e, t, r, i = Nn) => {
	const s = t.clone().sub(e), n = s.dot(r.normal);
	if (Math.abs(n) <= i) return null;
	const a = -r.distanceToPoint(e) / n;
	return !Number.isFinite(a) || a < -i || a > 1 + i ? null : e.clone().add(s.multiplyScalar(Math.min(1, Math.max(0, a))));
}, Al = (e, t, r = Nn) => {
	if (e.length === 0) return [];
	const i = [];
	let s = e[e.length - 1], n = t.distanceToPoint(s) >= -r;
	if (e.forEach((a) => {
		const o = t.distanceToPoint(a) >= -r;
		if (n !== o) {
			const h = Sl(s, a, t, r);
			h && ya(i, h, r);
		}
		o && ya(i, a.clone(), r), s = a, n = o;
	}), i.length >= 2) {
		const a = i[0], o = i[i.length - 1];
		a.distanceToSquared(o) <= r * r && i.pop();
	}
	return i;
}, Tl = (e, t, { epsilon: r = Nn } = {}) => t.reduce((i, s) => Al(i, s, r), [...e]);
const ga = 1e3, bi = 1001, pa = 1002, Pl = 1006, Rl = 1008, Nl = 1009, Il = 1015, Cl = 1023, ts = 2300, ln = 2301, Rs = 2302, _a = 2303, va = 2400, Ma = 2401, xa = 2402;
const le = "srgb", ba = "srgb-linear", Ea = "linear", Ol = "srgb", Gl = 35044, un = 2e3;
function zl(e) {
	for (let t = e.length - 1; t >= 0; --t) if (e[t] >= 65535) return !0;
	return !1;
}
function Bl(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function wa(e) {
	return document.createElementNS("http://www.w3.org/1999/xhtml", e);
}
const Sa = {};
function Yo(e) {
	const t = e[0];
	if (typeof t == "string" && t.startsWith("TSL:")) {
		const r = e[1];
		r && r.isStackTrace ? e[0] += " " + r.getLocation() : e[1] = "Stack trace not available. Enable \"THREE.Node.captureStackTrace\" to capture stack traces.";
	}
	return e;
}
function Bt(...e) {
	e = Yo(e);
	const t = "THREE." + e.shift();
	{
		const r = e[0];
		r && r.isStackTrace ? console.warn(r.getError(t)) : console.warn(t, ...e);
	}
}
function At(...e) {
	e = Yo(e);
	const t = "THREE." + e.shift();
	{
		const r = e[0];
		r && r.isStackTrace ? console.error(r.getError(t)) : console.error(t, ...e);
	}
}
function jr(...e) {
	const t = e.join(" ");
	t in Sa || (Sa[t] = !0, Bt(...e));
}
var ds = class {
	addEventListener(e, t) {
		this._listeners === void 0 && (this._listeners = {});
		const r = this._listeners;
		r[e] === void 0 && (r[e] = []), r[e].indexOf(t) === -1 && r[e].push(t);
	}
	hasEventListener(e, t) {
		const r = this._listeners;
		return r === void 0 ? !1 : r[e] !== void 0 && r[e].indexOf(t) !== -1;
	}
	removeEventListener(e, t) {
		const r = this._listeners;
		if (r === void 0) return;
		const i = r[e];
		if (i !== void 0) {
			const s = i.indexOf(t);
			s !== -1 && i.splice(s, 1);
		}
	}
	dispatchEvent(e) {
		const t = this._listeners;
		if (t === void 0) return;
		const r = t[e.type];
		if (r !== void 0) {
			e.target = this;
			const i = r.slice(0);
			for (let s = 0, n = i.length; s < n; s++) i[s].call(this, e);
			e.target = null;
		}
	}
};
const Ct = [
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
function ms() {
	const e = Math.random() * 0xffffffff | 0, t = Math.random() * 0xffffffff | 0, r = Math.random() * 0xffffffff | 0, i = Math.random() * 0xffffffff | 0;
	return (Ct[e & 255] + Ct[e >> 8 & 255] + Ct[e >> 16 & 255] + Ct[e >> 24 & 255] + "-" + Ct[t & 255] + Ct[t >> 8 & 255] + "-" + Ct[t >> 16 & 15 | 64] + Ct[t >> 24 & 255] + "-" + Ct[r & 63 | 128] + Ct[r >> 8 & 255] + "-" + Ct[r >> 16 & 255] + Ct[r >> 24 & 255] + Ct[i & 255] + Ct[i >> 8 & 255] + Ct[i >> 16 & 255] + Ct[i >> 24 & 255]).toLowerCase();
}
function ot(e, t, r) {
	return Math.max(t, Math.min(r, e));
}
function Ll(e, t) {
	return (e % t + t) % t;
}
function Ns(e, t, r) {
	return (1 - r) * e + r * t;
}
function Rr(e, t) {
	switch (t.constructor) {
		case Float32Array: return e;
		case Uint32Array: return e / 0xffffffff;
		case Uint16Array: return e / 65535;
		case Uint8Array:
		case Uint8ClampedArray: return e / 255;
		case Int32Array: return Math.max(e / 0x7fffffff, -1);
		case Int16Array: return Math.max(e / 32767, -1);
		case Int8Array: return Math.max(e / 127, -1);
		default: throw new Error("THREE.MathUtils: Invalid component type.");
	}
}
function kt(e, t) {
	switch (t.constructor) {
		case Float32Array: return e;
		case Uint32Array: return Math.round(e * 0xffffffff);
		case Uint16Array: return Math.round(e * 65535);
		case Uint8Array:
		case Uint8ClampedArray: return Math.round(e * 255);
		case Int32Array: return Math.round(e * 0x7fffffff);
		case Int16Array: return Math.round(e * 32767);
		case Int8Array: return Math.round(e * 127);
		default: throw new Error("THREE.MathUtils: Invalid component type.");
	}
}
var Ce = class Xo {
	static {
		Xo.prototype.isVector2 = !0;
	}
	constructor(t = 0, r = 0) {
		this.x = t, this.y = r;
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
	set(t, r) {
		return this.x = t, this.y = r, this;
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
	setComponent(t, r) {
		switch (t) {
			case 0:
				this.x = r;
				break;
			case 1:
				this.y = r;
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
	addVectors(t, r) {
		return this.x = t.x + r.x, this.y = t.y + r.y, this;
	}
	addScaledVector(t, r) {
		return this.x += t.x * r, this.y += t.y * r, this;
	}
	sub(t) {
		return this.x -= t.x, this.y -= t.y, this;
	}
	subScalar(t) {
		return this.x -= t, this.y -= t, this;
	}
	subVectors(t, r) {
		return this.x = t.x - r.x, this.y = t.y - r.y, this;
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
		const r = this.x, i = this.y, s = t.elements;
		return this.x = s[0] * r + s[3] * i + s[6], this.y = s[1] * r + s[4] * i + s[7], this;
	}
	min(t) {
		return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
	}
	max(t) {
		return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
	}
	clamp(t, r) {
		return this.x = ot(this.x, t.x, r.x), this.y = ot(this.y, t.y, r.y), this;
	}
	clampScalar(t, r) {
		return this.x = ot(this.x, t, r), this.y = ot(this.y, t, r), this;
	}
	clampLength(t, r) {
		const i = this.length();
		return this.divideScalar(i || 1).multiplyScalar(ot(i, t, r));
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
		const r = Math.sqrt(this.lengthSq() * t.lengthSq());
		if (r === 0) return Math.PI / 2;
		const i = this.dot(t) / r;
		return Math.acos(ot(i, -1, 1));
	}
	distanceTo(t) {
		return Math.sqrt(this.distanceToSquared(t));
	}
	distanceToSquared(t) {
		const r = this.x - t.x, i = this.y - t.y;
		return r * r + i * i;
	}
	manhattanDistanceTo(t) {
		return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
	}
	setLength(t) {
		return this.normalize().multiplyScalar(t);
	}
	lerp(t, r) {
		return this.x += (t.x - this.x) * r, this.y += (t.y - this.y) * r, this;
	}
	lerpVectors(t, r, i) {
		return this.x = t.x + (r.x - t.x) * i, this.y = t.y + (r.y - t.y) * i, this;
	}
	equals(t) {
		return t.x === this.x && t.y === this.y;
	}
	fromArray(t, r = 0) {
		return this.x = t[r], this.y = t[r + 1], this;
	}
	toArray(t = [], r = 0) {
		return t[r] = this.x, t[r + 1] = this.y, t;
	}
	fromBufferAttribute(t, r) {
		return this.x = t.getX(r), this.y = t.getY(r), this;
	}
	rotateAround(t, r) {
		const i = Math.cos(r), s = Math.sin(r), n = this.x - t.x, a = this.y - t.y;
		return this.x = n * i - a * s + t.x, this.y = n * s + a * i + t.y, this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y;
	}
}, wr = class {
	constructor(e = 0, t = 0, r = 0, i = 1) {
		this.isQuaternion = !0, this._x = e, this._y = t, this._z = r, this._w = i;
	}
	static slerpFlat(e, t, r, i, s, n, a) {
		let o = r[i + 0], h = r[i + 1], c = r[i + 2], u = r[i + 3], l = s[n + 0], f = s[n + 1], d = s[n + 2], m = s[n + 3];
		if (u !== m || o !== l || h !== f || c !== d) {
			let y = o * l + h * f + c * d + u * m;
			y < 0 && (l = -l, f = -f, d = -d, m = -m, y = -y);
			let p = 1 - a;
			if (y < .9995) {
				const g = Math.acos(y), _ = Math.sin(g);
				p = Math.sin(p * g) / _, a = Math.sin(a * g) / _, o = o * p + l * a, h = h * p + f * a, c = c * p + d * a, u = u * p + m * a;
			} else {
				o = o * p + l * a, h = h * p + f * a, c = c * p + d * a, u = u * p + m * a;
				const g = 1 / Math.sqrt(o * o + h * h + c * c + u * u);
				o *= g, h *= g, c *= g, u *= g;
			}
		}
		e[t] = o, e[t + 1] = h, e[t + 2] = c, e[t + 3] = u;
	}
	static multiplyQuaternionsFlat(e, t, r, i, s, n) {
		const a = r[i], o = r[i + 1], h = r[i + 2], c = r[i + 3], u = s[n], l = s[n + 1], f = s[n + 2], d = s[n + 3];
		return e[t] = a * d + c * u + o * f - h * l, e[t + 1] = o * d + c * l + h * u - a * f, e[t + 2] = h * d + c * f + a * l - o * u, e[t + 3] = c * d - a * u - o * l - h * f, e;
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
	set(e, t, r, i) {
		return this._x = e, this._y = t, this._z = r, this._w = i, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._w);
	}
	copy(e) {
		return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
	}
	setFromEuler(e, t = !0) {
		const r = e._x, i = e._y, s = e._z, n = e._order, a = Math.cos, o = Math.sin, h = a(r / 2), c = a(i / 2), u = a(s / 2), l = o(r / 2), f = o(i / 2), d = o(s / 2);
		switch (n) {
			case "XYZ":
				this._x = l * c * u + h * f * d, this._y = h * f * u - l * c * d, this._z = h * c * d + l * f * u, this._w = h * c * u - l * f * d;
				break;
			case "YXZ":
				this._x = l * c * u + h * f * d, this._y = h * f * u - l * c * d, this._z = h * c * d - l * f * u, this._w = h * c * u + l * f * d;
				break;
			case "ZXY":
				this._x = l * c * u - h * f * d, this._y = h * f * u + l * c * d, this._z = h * c * d + l * f * u, this._w = h * c * u - l * f * d;
				break;
			case "ZYX":
				this._x = l * c * u - h * f * d, this._y = h * f * u + l * c * d, this._z = h * c * d - l * f * u, this._w = h * c * u + l * f * d;
				break;
			case "YZX":
				this._x = l * c * u + h * f * d, this._y = h * f * u + l * c * d, this._z = h * c * d - l * f * u, this._w = h * c * u - l * f * d;
				break;
			case "XZY":
				this._x = l * c * u - h * f * d, this._y = h * f * u - l * c * d, this._z = h * c * d + l * f * u, this._w = h * c * u + l * f * d;
				break;
			default: Bt("Quaternion: .setFromEuler() encountered an unknown order: " + n);
		}
		return t === !0 && this._onChangeCallback(), this;
	}
	setFromAxisAngle(e, t) {
		const r = t / 2, i = Math.sin(r);
		return this._x = e.x * i, this._y = e.y * i, this._z = e.z * i, this._w = Math.cos(r), this._onChangeCallback(), this;
	}
	setFromRotationMatrix(e) {
		const t = e.elements, r = t[0], i = t[4], s = t[8], n = t[1], a = t[5], o = t[9], h = t[2], c = t[6], u = t[10], l = r + a + u;
		if (l > 0) {
			const f = .5 / Math.sqrt(l + 1);
			this._w = .25 / f, this._x = (c - o) * f, this._y = (s - h) * f, this._z = (n - i) * f;
		} else if (r > a && r > u) {
			const f = 2 * Math.sqrt(1 + r - a - u);
			this._w = (c - o) / f, this._x = .25 * f, this._y = (i + n) / f, this._z = (s + h) / f;
		} else if (a > u) {
			const f = 2 * Math.sqrt(1 + a - r - u);
			this._w = (s - h) / f, this._x = (i + n) / f, this._y = .25 * f, this._z = (o + c) / f;
		} else {
			const f = 2 * Math.sqrt(1 + u - r - a);
			this._w = (n - i) / f, this._x = (s + h) / f, this._y = (o + c) / f, this._z = .25 * f;
		}
		return this._onChangeCallback(), this;
	}
	setFromUnitVectors(e, t) {
		let r = e.dot(t) + 1;
		return r < 1e-8 ? (r = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = r) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = r)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = r), this.normalize();
	}
	angleTo(e) {
		return 2 * Math.acos(Math.abs(ot(this.dot(e), -1, 1)));
	}
	rotateTowards(e, t) {
		const r = this.angleTo(e);
		if (r === 0) return this;
		const i = Math.min(1, t / r);
		return this.slerp(e, i), this;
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
		const r = e._x, i = e._y, s = e._z, n = e._w, a = t._x, o = t._y, h = t._z, c = t._w;
		return this._x = r * c + n * a + i * h - s * o, this._y = i * c + n * o + s * a - r * h, this._z = s * c + n * h + r * o - i * a, this._w = n * c - r * a - i * o - s * h, this._onChangeCallback(), this;
	}
	slerp(e, t) {
		let r = e._x, i = e._y, s = e._z, n = e._w, a = this.dot(e);
		a < 0 && (r = -r, i = -i, s = -s, n = -n, a = -a);
		let o = 1 - t;
		if (a < .9995) {
			const h = Math.acos(a), c = Math.sin(h);
			o = Math.sin(o * h) / c, t = Math.sin(t * h) / c, this._x = this._x * o + r * t, this._y = this._y * o + i * t, this._z = this._z * o + s * t, this._w = this._w * o + n * t, this._onChangeCallback();
		} else this._x = this._x * o + r * t, this._y = this._y * o + i * t, this._z = this._z * o + s * t, this._w = this._w * o + n * t, this.normalize();
		return this;
	}
	slerpQuaternions(e, t, r) {
		return this.copy(e).slerp(t, r);
	}
	random() {
		const e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), r = Math.random(), i = Math.sqrt(1 - r), s = Math.sqrt(r);
		return this.set(i * Math.sin(e), i * Math.cos(e), s * Math.sin(t), s * Math.cos(t));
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
}, L = class Ko {
	static {
		Ko.prototype.isVector3 = !0;
	}
	constructor(t = 0, r = 0, i = 0) {
		this.x = t, this.y = r, this.z = i;
	}
	set(t, r, i) {
		return i === void 0 && (i = this.z), this.x = t, this.y = r, this.z = i, this;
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
	setComponent(t, r) {
		switch (t) {
			case 0:
				this.x = r;
				break;
			case 1:
				this.y = r;
				break;
			case 2:
				this.z = r;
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
	addVectors(t, r) {
		return this.x = t.x + r.x, this.y = t.y + r.y, this.z = t.z + r.z, this;
	}
	addScaledVector(t, r) {
		return this.x += t.x * r, this.y += t.y * r, this.z += t.z * r, this;
	}
	sub(t) {
		return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
	}
	subScalar(t) {
		return this.x -= t, this.y -= t, this.z -= t, this;
	}
	subVectors(t, r) {
		return this.x = t.x - r.x, this.y = t.y - r.y, this.z = t.z - r.z, this;
	}
	multiply(t) {
		return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
	}
	multiplyScalar(t) {
		return this.x *= t, this.y *= t, this.z *= t, this;
	}
	multiplyVectors(t, r) {
		return this.x = t.x * r.x, this.y = t.y * r.y, this.z = t.z * r.z, this;
	}
	applyEuler(t) {
		return this.applyQuaternion(Aa.setFromEuler(t));
	}
	applyAxisAngle(t, r) {
		return this.applyQuaternion(Aa.setFromAxisAngle(t, r));
	}
	applyMatrix3(t) {
		const r = this.x, i = this.y, s = this.z, n = t.elements;
		return this.x = n[0] * r + n[3] * i + n[6] * s, this.y = n[1] * r + n[4] * i + n[7] * s, this.z = n[2] * r + n[5] * i + n[8] * s, this;
	}
	applyNormalMatrix(t) {
		return this.applyMatrix3(t).normalize();
	}
	applyMatrix4(t) {
		const r = this.x, i = this.y, s = this.z, n = t.elements, a = 1 / (n[3] * r + n[7] * i + n[11] * s + n[15]);
		return this.x = (n[0] * r + n[4] * i + n[8] * s + n[12]) * a, this.y = (n[1] * r + n[5] * i + n[9] * s + n[13]) * a, this.z = (n[2] * r + n[6] * i + n[10] * s + n[14]) * a, this;
	}
	applyQuaternion(t) {
		const r = this.x, i = this.y, s = this.z, n = t.x, a = t.y, o = t.z, h = t.w, c = 2 * (a * s - o * i), u = 2 * (o * r - n * s), l = 2 * (n * i - a * r);
		return this.x = r + h * c + a * l - o * u, this.y = i + h * u + o * c - n * l, this.z = s + h * l + n * u - a * c, this;
	}
	project(t) {
		return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
	}
	unproject(t) {
		return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
	}
	transformDirection(t) {
		const r = this.x, i = this.y, s = this.z, n = t.elements;
		return this.x = n[0] * r + n[4] * i + n[8] * s, this.y = n[1] * r + n[5] * i + n[9] * s, this.z = n[2] * r + n[6] * i + n[10] * s, this.normalize();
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
	clamp(t, r) {
		return this.x = ot(this.x, t.x, r.x), this.y = ot(this.y, t.y, r.y), this.z = ot(this.z, t.z, r.z), this;
	}
	clampScalar(t, r) {
		return this.x = ot(this.x, t, r), this.y = ot(this.y, t, r), this.z = ot(this.z, t, r), this;
	}
	clampLength(t, r) {
		const i = this.length();
		return this.divideScalar(i || 1).multiplyScalar(ot(i, t, r));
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
	lerp(t, r) {
		return this.x += (t.x - this.x) * r, this.y += (t.y - this.y) * r, this.z += (t.z - this.z) * r, this;
	}
	lerpVectors(t, r, i) {
		return this.x = t.x + (r.x - t.x) * i, this.y = t.y + (r.y - t.y) * i, this.z = t.z + (r.z - t.z) * i, this;
	}
	cross(t) {
		return this.crossVectors(this, t);
	}
	crossVectors(t, r) {
		const i = t.x, s = t.y, n = t.z, a = r.x, o = r.y, h = r.z;
		return this.x = s * h - n * o, this.y = n * a - i * h, this.z = i * o - s * a, this;
	}
	projectOnVector(t) {
		const r = t.lengthSq();
		if (r === 0) return this.set(0, 0, 0);
		const i = t.dot(this) / r;
		return this.copy(t).multiplyScalar(i);
	}
	projectOnPlane(t) {
		return Is.copy(this).projectOnVector(t), this.sub(Is);
	}
	reflect(t) {
		return this.sub(Is.copy(t).multiplyScalar(2 * this.dot(t)));
	}
	angleTo(t) {
		const r = Math.sqrt(this.lengthSq() * t.lengthSq());
		if (r === 0) return Math.PI / 2;
		const i = this.dot(t) / r;
		return Math.acos(ot(i, -1, 1));
	}
	distanceTo(t) {
		return Math.sqrt(this.distanceToSquared(t));
	}
	distanceToSquared(t) {
		const r = this.x - t.x, i = this.y - t.y, s = this.z - t.z;
		return r * r + i * i + s * s;
	}
	manhattanDistanceTo(t) {
		return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
	}
	setFromSpherical(t) {
		return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
	}
	setFromSphericalCoords(t, r, i) {
		const s = Math.sin(r) * t;
		return this.x = s * Math.sin(i), this.y = Math.cos(r) * t, this.z = s * Math.cos(i), this;
	}
	setFromCylindrical(t) {
		return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
	}
	setFromCylindricalCoords(t, r, i) {
		return this.x = t * Math.sin(r), this.y = i, this.z = t * Math.cos(r), this;
	}
	setFromMatrixPosition(t) {
		const r = t.elements;
		return this.x = r[12], this.y = r[13], this.z = r[14], this;
	}
	setFromMatrixScale(t) {
		const r = this.setFromMatrixColumn(t, 0).length(), i = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length();
		return this.x = r, this.y = i, this.z = s, this;
	}
	setFromMatrixColumn(t, r) {
		return this.fromArray(t.elements, r * 4);
	}
	setFromMatrix3Column(t, r) {
		return this.fromArray(t.elements, r * 3);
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
	fromArray(t, r = 0) {
		return this.x = t[r], this.y = t[r + 1], this.z = t[r + 2], this;
	}
	toArray(t = [], r = 0) {
		return t[r] = this.x, t[r + 1] = this.y, t[r + 2] = this.z, t;
	}
	fromBufferAttribute(t, r) {
		return this.x = t.getX(r), this.y = t.getY(r), this.z = t.getZ(r), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
	}
	randomDirection() {
		const t = Math.random() * Math.PI * 2, r = Math.random() * 2 - 1, i = Math.sqrt(1 - r * r);
		return this.x = i * Math.cos(t), this.y = r, this.z = i * Math.sin(t), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y, yield this.z;
	}
};
const Is = new L(), Aa = new wr();
var We = class Zo {
	static {
		Zo.prototype.isMatrix3 = !0;
	}
	constructor(t, r, i, s, n, a, o, h, c) {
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
		], t !== void 0 && this.set(t, r, i, s, n, a, o, h, c);
	}
	set(t, r, i, s, n, a, o, h, c) {
		const u = this.elements;
		return u[0] = t, u[1] = s, u[2] = o, u[3] = r, u[4] = n, u[5] = h, u[6] = i, u[7] = a, u[8] = c, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
	}
	copy(t) {
		const r = this.elements, i = t.elements;
		return r[0] = i[0], r[1] = i[1], r[2] = i[2], r[3] = i[3], r[4] = i[4], r[5] = i[5], r[6] = i[6], r[7] = i[7], r[8] = i[8], this;
	}
	extractBasis(t, r, i) {
		return t.setFromMatrix3Column(this, 0), r.setFromMatrix3Column(this, 1), i.setFromMatrix3Column(this, 2), this;
	}
	setFromMatrix4(t) {
		const r = t.elements;
		return this.set(r[0], r[4], r[8], r[1], r[5], r[9], r[2], r[6], r[10]), this;
	}
	multiply(t) {
		return this.multiplyMatrices(this, t);
	}
	premultiply(t) {
		return this.multiplyMatrices(t, this);
	}
	multiplyMatrices(t, r) {
		const i = t.elements, s = r.elements, n = this.elements, a = i[0], o = i[3], h = i[6], c = i[1], u = i[4], l = i[7], f = i[2], d = i[5], m = i[8], y = s[0], p = s[3], g = s[6], _ = s[1], M = s[4], b = s[7], w = s[2], E = s[5], A = s[8];
		return n[0] = a * y + o * _ + h * w, n[3] = a * p + o * M + h * E, n[6] = a * g + o * b + h * A, n[1] = c * y + u * _ + l * w, n[4] = c * p + u * M + l * E, n[7] = c * g + u * b + l * A, n[2] = f * y + d * _ + m * w, n[5] = f * p + d * M + m * E, n[8] = f * g + d * b + m * A, this;
	}
	multiplyScalar(t) {
		const r = this.elements;
		return r[0] *= t, r[3] *= t, r[6] *= t, r[1] *= t, r[4] *= t, r[7] *= t, r[2] *= t, r[5] *= t, r[8] *= t, this;
	}
	determinant() {
		const t = this.elements, r = t[0], i = t[1], s = t[2], n = t[3], a = t[4], o = t[5], h = t[6], c = t[7], u = t[8];
		return r * a * u - r * o * c - i * n * u + i * o * h + s * n * c - s * a * h;
	}
	invert() {
		const t = this.elements, r = t[0], i = t[1], s = t[2], n = t[3], a = t[4], o = t[5], h = t[6], c = t[7], u = t[8], l = u * a - o * c, f = o * h - u * n, d = c * n - a * h, m = r * l + i * f + s * d;
		if (m === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
		const y = 1 / m;
		return t[0] = l * y, t[1] = (s * c - u * i) * y, t[2] = (o * i - s * a) * y, t[3] = f * y, t[4] = (u * r - s * h) * y, t[5] = (s * n - o * r) * y, t[6] = d * y, t[7] = (i * h - c * r) * y, t[8] = (a * r - i * n) * y, this;
	}
	transpose() {
		let t;
		const r = this.elements;
		return t = r[1], r[1] = r[3], r[3] = t, t = r[2], r[2] = r[6], r[6] = t, t = r[5], r[5] = r[7], r[7] = t, this;
	}
	getNormalMatrix(t) {
		return this.setFromMatrix4(t).invert().transpose();
	}
	transposeIntoArray(t) {
		const r = this.elements;
		return t[0] = r[0], t[1] = r[3], t[2] = r[6], t[3] = r[1], t[4] = r[4], t[5] = r[7], t[6] = r[2], t[7] = r[5], t[8] = r[8], this;
	}
	setUvTransform(t, r, i, s, n, a, o) {
		const h = Math.cos(n), c = Math.sin(n);
		return this.set(i * h, i * c, -i * (h * a + c * o) + a + t, -s * c, s * h, -s * (-c * a + h * o) + o + r, 0, 0, 1), this;
	}
	scale(t, r) {
		return jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(Cs.makeScale(t, r)), this;
	}
	rotate(t) {
		return jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(Cs.makeRotation(-t)), this;
	}
	translate(t, r) {
		return jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(Cs.makeTranslation(t, r)), this;
	}
	makeTranslation(t, r) {
		return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, r, 0, 0, 1), this;
	}
	makeRotation(t) {
		const r = Math.cos(t), i = Math.sin(t);
		return this.set(r, -i, 0, i, r, 0, 0, 0, 1), this;
	}
	makeScale(t, r) {
		return this.set(t, 0, 0, 0, r, 0, 0, 0, 1), this;
	}
	equals(t) {
		const r = this.elements, i = t.elements;
		for (let s = 0; s < 9; s++) if (r[s] !== i[s]) return !1;
		return !0;
	}
	fromArray(t, r = 0) {
		for (let i = 0; i < 9; i++) this.elements[i] = t[i + r];
		return this;
	}
	toArray(t = [], r = 0) {
		const i = this.elements;
		return t[r] = i[0], t[r + 1] = i[1], t[r + 2] = i[2], t[r + 3] = i[3], t[r + 4] = i[4], t[r + 5] = i[5], t[r + 6] = i[6], t[r + 7] = i[7], t[r + 8] = i[8], t;
	}
	clone() {
		return new this.constructor().fromArray(this.elements);
	}
};
const Cs = new We(), Ta = new We().set(.4123908, .3575843, .1804808, .212639, .7151687, .0721923, .0193308, .1191948, .9505322), Pa = new We().set(3.2409699, -1.5373832, -.4986108, -.9692436, 1.8759675, .0415551, .0556301, -.203977, 1.0569715);
function Fl() {
	const e = {
		enabled: !0,
		workingColorSpace: ba,
		spaces: {},
		convert: function(s, n, a) {
			return this.enabled === !1 || n === a || !n || !a || (this.spaces[n].transfer === "srgb" && (s.r = ye(s.r), s.g = ye(s.g), s.b = ye(s.b)), this.spaces[n].primaries !== this.spaces[a].primaries && (s.applyMatrix3(this.spaces[n].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === "srgb" && (s.r = gr(s.r), s.g = gr(s.g), s.b = gr(s.b))), s;
		},
		workingToColorSpace: function(s, n) {
			return this.convert(s, this.workingColorSpace, n);
		},
		colorSpaceToWorking: function(s, n) {
			return this.convert(s, n, this.workingColorSpace);
		},
		getPrimaries: function(s) {
			return this.spaces[s].primaries;
		},
		getTransfer: function(s) {
			return s === "" ? Ea : this.spaces[s].transfer;
		},
		getToneMappingMode: function(s) {
			return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard";
		},
		getLuminanceCoefficients: function(s, n = this.workingColorSpace) {
			return s.fromArray(this.spaces[n].luminanceCoefficients);
		},
		define: function(s) {
			Object.assign(this.spaces, s);
		},
		_getMatrix: function(s, n, a) {
			return s.copy(this.spaces[n].toXYZ).multiply(this.spaces[a].fromXYZ);
		},
		_getDrawingBufferColorSpace: function(s) {
			return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
		},
		_getUnpackColorSpace: function(s = this.workingColorSpace) {
			return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
		},
		fromWorkingColorSpace: function(s, n) {
			return jr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), e.workingToColorSpace(s, n);
		},
		toWorkingColorSpace: function(s, n) {
			return jr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), e.colorSpaceToWorking(s, n);
		}
	}, t = [
		.64,
		.33,
		.3,
		.6,
		.15,
		.06
	], r = [
		.2126,
		.7152,
		.0722
	], i = [.3127, .329];
	return e.define({
		[ba]: {
			primaries: t,
			whitePoint: i,
			transfer: Ea,
			toXYZ: Ta,
			fromXYZ: Pa,
			luminanceCoefficients: r,
			workingColorSpaceConfig: { unpackColorSpace: le },
			outputColorSpaceConfig: { drawingBufferColorSpace: le }
		},
		[le]: {
			primaries: t,
			whitePoint: i,
			transfer: Ol,
			toXYZ: Ta,
			fromXYZ: Pa,
			luminanceCoefficients: r,
			outputColorSpaceConfig: { drawingBufferColorSpace: le }
		}
	}), e;
}
const re = Fl();
function ye(e) {
	return e < .04045 ? e * .0773993808 : Math.pow(e * .9478672986 + .0521327014, 2.4);
}
function gr(e) {
	return e < .0031308 ? e * 12.92 : 1.055 * Math.pow(e, .41666) - .055;
}
let Xe;
var Dl = class {
	static getDataURL(e, t = "image/png") {
		if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
		let r;
		if (e instanceof HTMLCanvasElement) r = e;
		else {
			Xe === void 0 && (Xe = wa("canvas")), Xe.width = e.width, Xe.height = e.height;
			const i = Xe.getContext("2d");
			e instanceof ImageData ? i.putImageData(e, 0, 0) : i.drawImage(e, 0, 0, e.width, e.height), r = Xe;
		}
		return r.toDataURL(t);
	}
	static sRGBToLinear(e) {
		if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
			const t = wa("canvas");
			t.width = e.width, t.height = e.height;
			const r = t.getContext("2d");
			r.drawImage(e, 0, 0, e.width, e.height);
			const i = r.getImageData(0, 0, e.width, e.height), s = i.data;
			for (let n = 0; n < s.length; n++) s[n] = ye(s[n] / 255) * 255;
			return r.putImageData(i, 0, 0), t;
		} else if (e.data) {
			const t = e.data.slice(0);
			for (let r = 0; r < t.length; r++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[r] = Math.floor(ye(t[r] / 255) * 255) : t[r] = ye(t[r]);
			return {
				data: t,
				width: e.width,
				height: e.height
			};
		} else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
	}
};
let Ul = 0;
var kl = class {
	constructor(e = null) {
		this.isTextureSource = !0, Object.defineProperty(this, "id", { value: Ul++ }), this.uuid = ms(), this.data = e, this.dataReady = !0, this.version = 0;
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
		const r = {
			uuid: this.uuid,
			url: ""
		}, i = this.data;
		if (i !== null) {
			let s;
			if (Array.isArray(i)) {
				s = [];
				for (let n = 0, a = i.length; n < a; n++) i[n].isDataTexture ? s.push(Os(i[n].image)) : s.push(Os(i[n]));
			} else s = Os(i);
			r.url = s;
		}
		return t || (e.images[this.uuid] = r), r;
	}
};
function Os(e) {
	return typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap ? Dl.getDataURL(e) : e.data ? {
		data: Array.from(e.data),
		width: e.width,
		height: e.height,
		type: e.data.constructor.name
	} : (Bt("Texture: Unable to serialize Texture."), {});
}
let Vl = 0;
const Gs = new L();
var In = class Vi extends ds {
	constructor(t = Vi.DEFAULT_IMAGE, r = Vi.DEFAULT_MAPPING, i = bi, s = bi, n = Pl, a = Rl, o = Cl, h = Nl, c = Vi.DEFAULT_ANISOTROPY, u = "") {
		super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Vl++ }), this.uuid = ms(), this.name = "", this.source = new kl(t), this.mipmaps = [], this.mapping = r, this.channel = 0, this.wrapS = i, this.wrapT = s, this.magFilter = n, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = h, this.offset = new Ce(0, 0), this.repeat = new Ce(1, 1), this.center = new Ce(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new We(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = !1, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0, this.normalized = !1;
	}
	get width() {
		return this.source.getSize(Gs).x;
	}
	get height() {
		return this.source.getSize(Gs).y;
	}
	get depth() {
		return this.source.getSize(Gs).z;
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
	addUpdateRange(t, r) {
		this.updateRanges.push({
			start: t,
			count: r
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
		for (const r in t) {
			const i = t[r];
			if (i === void 0) {
				Bt(`Texture.setValues(): parameter '${r}' has value of undefined.`);
				continue;
			}
			const s = this[r];
			if (s === void 0) {
				Bt(`Texture.setValues(): property '${r}' does not exist.`);
				continue;
			}
			s && i && s.isVector2 && i.isVector2 || s && i && s.isVector3 && i.isVector3 || s && i && s.isMatrix3 && i.isMatrix3 ? s.copy(i) : this[r] = i;
		}
	}
	toJSON(t) {
		const r = t === void 0 || typeof t == "string";
		if (!r && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
		const i = {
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
		return Object.keys(this.userData).length > 0 && (i.userData = this.userData), r || (t.textures[this.uuid] = i), i;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	transformUv(t) {
		if (this.mapping !== 300) return t;
		if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
			case ga:
				t.x = t.x - Math.floor(t.x);
				break;
			case bi:
				t.x = t.x < 0 ? 0 : 1;
				break;
			case pa: Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
		}
		if (t.y < 0 || t.y > 1) switch (this.wrapT) {
			case ga:
				t.y = t.y - Math.floor(t.y);
				break;
			case bi:
				t.y = t.y < 0 ? 0 : 1;
				break;
			case pa: Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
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
In.DEFAULT_IMAGE = null;
In.DEFAULT_MAPPING = 300;
In.DEFAULT_ANISOTROPY = 1;
(class Jo {
	static {
		Jo.prototype.isVector4 = !0;
	}
	constructor(t = 0, r = 0, i = 0, s = 1) {
		this.x = t, this.y = r, this.z = i, this.w = s;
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
	set(t, r, i, s) {
		return this.x = t, this.y = r, this.z = i, this.w = s, this;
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
	setComponent(t, r) {
		switch (t) {
			case 0:
				this.x = r;
				break;
			case 1:
				this.y = r;
				break;
			case 2:
				this.z = r;
				break;
			case 3:
				this.w = r;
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
	addVectors(t, r) {
		return this.x = t.x + r.x, this.y = t.y + r.y, this.z = t.z + r.z, this.w = t.w + r.w, this;
	}
	addScaledVector(t, r) {
		return this.x += t.x * r, this.y += t.y * r, this.z += t.z * r, this.w += t.w * r, this;
	}
	sub(t) {
		return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
	}
	subScalar(t) {
		return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
	}
	subVectors(t, r) {
		return this.x = t.x - r.x, this.y = t.y - r.y, this.z = t.z - r.z, this.w = t.w - r.w, this;
	}
	multiply(t) {
		return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
	}
	multiplyScalar(t) {
		return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
	}
	applyMatrix4(t) {
		const r = this.x, i = this.y, s = this.z, n = this.w, a = t.elements;
		return this.x = a[0] * r + a[4] * i + a[8] * s + a[12] * n, this.y = a[1] * r + a[5] * i + a[9] * s + a[13] * n, this.z = a[2] * r + a[6] * i + a[10] * s + a[14] * n, this.w = a[3] * r + a[7] * i + a[11] * s + a[15] * n, this;
	}
	divide(t) {
		return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
	}
	divideScalar(t) {
		return this.multiplyScalar(1 / t);
	}
	setAxisAngleFromQuaternion(t) {
		this.w = 2 * Math.acos(t.w);
		const r = Math.sqrt(1 - t.w * t.w);
		return r < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / r, this.y = t.y / r, this.z = t.z / r), this;
	}
	setAxisAngleFromRotationMatrix(t) {
		let r, i, s, n;
		const h = t.elements, c = h[0], u = h[4], l = h[8], f = h[1], d = h[5], m = h[9], y = h[2], p = h[6], g = h[10];
		if (Math.abs(u - f) < .01 && Math.abs(l - y) < .01 && Math.abs(m - p) < .01) {
			if (Math.abs(u + f) < .1 && Math.abs(l + y) < .1 && Math.abs(m + p) < .1 && Math.abs(c + d + g - 3) < .1) return this.set(1, 0, 0, 0), this;
			r = Math.PI;
			const M = (c + 1) / 2, b = (d + 1) / 2, w = (g + 1) / 2, E = (u + f) / 4, A = (l + y) / 4, I = (m + p) / 4;
			return M > b && M > w ? M < .01 ? (i = 0, s = .707106781, n = .707106781) : (i = Math.sqrt(M), s = E / i, n = A / i) : b > w ? b < .01 ? (i = .707106781, s = 0, n = .707106781) : (s = Math.sqrt(b), i = E / s, n = I / s) : w < .01 ? (i = .707106781, s = .707106781, n = 0) : (n = Math.sqrt(w), i = A / n, s = I / n), this.set(i, s, n, r), this;
		}
		let _ = Math.sqrt((p - m) * (p - m) + (l - y) * (l - y) + (f - u) * (f - u));
		return Math.abs(_) < .001 && (_ = 1), this.x = (p - m) / _, this.y = (l - y) / _, this.z = (f - u) / _, this.w = Math.acos((c + d + g - 1) / 2), this;
	}
	setFromMatrixPosition(t) {
		const r = t.elements;
		return this.x = r[12], this.y = r[13], this.z = r[14], this.w = r[15], this;
	}
	min(t) {
		return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
	}
	max(t) {
		return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
	}
	clamp(t, r) {
		return this.x = ot(this.x, t.x, r.x), this.y = ot(this.y, t.y, r.y), this.z = ot(this.z, t.z, r.z), this.w = ot(this.w, t.w, r.w), this;
	}
	clampScalar(t, r) {
		return this.x = ot(this.x, t, r), this.y = ot(this.y, t, r), this.z = ot(this.z, t, r), this.w = ot(this.w, t, r), this;
	}
	clampLength(t, r) {
		const i = this.length();
		return this.divideScalar(i || 1).multiplyScalar(ot(i, t, r));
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
	lerp(t, r) {
		return this.x += (t.x - this.x) * r, this.y += (t.y - this.y) * r, this.z += (t.z - this.z) * r, this.w += (t.w - this.w) * r, this;
	}
	lerpVectors(t, r, i) {
		return this.x = t.x + (r.x - t.x) * i, this.y = t.y + (r.y - t.y) * i, this.z = t.z + (r.z - t.z) * i, this.w = t.w + (r.w - t.w) * i, this;
	}
	equals(t) {
		return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
	}
	fromArray(t, r = 0) {
		return this.x = t[r], this.y = t[r + 1], this.z = t[r + 2], this.w = t[r + 3], this;
	}
	toArray(t = [], r = 0) {
		return t[r] = this.x, t[r + 1] = this.y, t[r + 2] = this.z, t[r + 3] = this.w, t;
	}
	fromBufferAttribute(t, r) {
		return this.x = t.getX(r), this.y = t.getY(r), this.z = t.getZ(r), this.w = t.getW(r), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
	}
	*[Symbol.iterator]() {
		yield this.x, yield this.y, yield this.z, yield this.w;
	}
});
var _t = class fn {
	static {
		fn.prototype.isMatrix4 = !0;
	}
	constructor(t, r, i, s, n, a, o, h, c, u, l, f, d, m, y, p) {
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
		], t !== void 0 && this.set(t, r, i, s, n, a, o, h, c, u, l, f, d, m, y, p);
	}
	set(t, r, i, s, n, a, o, h, c, u, l, f, d, m, y, p) {
		const g = this.elements;
		return g[0] = t, g[4] = r, g[8] = i, g[12] = s, g[1] = n, g[5] = a, g[9] = o, g[13] = h, g[2] = c, g[6] = u, g[10] = l, g[14] = f, g[3] = d, g[7] = m, g[11] = y, g[15] = p, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	clone() {
		return new fn().fromArray(this.elements);
	}
	copy(t) {
		const r = this.elements, i = t.elements;
		return r[0] = i[0], r[1] = i[1], r[2] = i[2], r[3] = i[3], r[4] = i[4], r[5] = i[5], r[6] = i[6], r[7] = i[7], r[8] = i[8], r[9] = i[9], r[10] = i[10], r[11] = i[11], r[12] = i[12], r[13] = i[13], r[14] = i[14], r[15] = i[15], this;
	}
	copyPosition(t) {
		const r = this.elements, i = t.elements;
		return r[12] = i[12], r[13] = i[13], r[14] = i[14], this;
	}
	setFromMatrix3(t) {
		const r = t.elements;
		return this.set(r[0], r[3], r[6], 0, r[1], r[4], r[7], 0, r[2], r[5], r[8], 0, 0, 0, 0, 1), this;
	}
	extractBasis(t, r, i) {
		return this.determinantAffine() === 0 ? (t.set(1, 0, 0), r.set(0, 1, 0), i.set(0, 0, 1), this) : (t.setFromMatrixColumn(this, 0), r.setFromMatrixColumn(this, 1), i.setFromMatrixColumn(this, 2), this);
	}
	makeBasis(t, r, i) {
		return this.set(t.x, r.x, i.x, 0, t.y, r.y, i.y, 0, t.z, r.z, i.z, 0, 0, 0, 0, 1), this;
	}
	extractRotation(t) {
		if (t.determinantAffine() === 0) return this.identity();
		const r = this.elements, i = t.elements, s = 1 / Ke.setFromMatrixColumn(t, 0).length(), n = 1 / Ke.setFromMatrixColumn(t, 1).length(), a = 1 / Ke.setFromMatrixColumn(t, 2).length();
		return r[0] = i[0] * s, r[1] = i[1] * s, r[2] = i[2] * s, r[3] = 0, r[4] = i[4] * n, r[5] = i[5] * n, r[6] = i[6] * n, r[7] = 0, r[8] = i[8] * a, r[9] = i[9] * a, r[10] = i[10] * a, r[11] = 0, r[12] = 0, r[13] = 0, r[14] = 0, r[15] = 1, this;
	}
	makeRotationFromEuler(t) {
		const r = this.elements, i = t.x, s = t.y, n = t.z, a = Math.cos(i), o = Math.sin(i), h = Math.cos(s), c = Math.sin(s), u = Math.cos(n), l = Math.sin(n);
		if (t.order === "XYZ") {
			const f = a * u, d = a * l, m = o * u, y = o * l;
			r[0] = h * u, r[4] = -h * l, r[8] = c, r[1] = d + m * c, r[5] = f - y * c, r[9] = -o * h, r[2] = y - f * c, r[6] = m + d * c, r[10] = a * h;
		} else if (t.order === "YXZ") {
			const f = h * u, d = h * l, m = c * u, y = c * l;
			r[0] = f + y * o, r[4] = m * o - d, r[8] = a * c, r[1] = a * l, r[5] = a * u, r[9] = -o, r[2] = d * o - m, r[6] = y + f * o, r[10] = a * h;
		} else if (t.order === "ZXY") {
			const f = h * u, d = h * l, m = c * u, y = c * l;
			r[0] = f - y * o, r[4] = -a * l, r[8] = m + d * o, r[1] = d + m * o, r[5] = a * u, r[9] = y - f * o, r[2] = -a * c, r[6] = o, r[10] = a * h;
		} else if (t.order === "ZYX") {
			const f = a * u, d = a * l, m = o * u, y = o * l;
			r[0] = h * u, r[4] = m * c - d, r[8] = f * c + y, r[1] = h * l, r[5] = y * c + f, r[9] = d * c - m, r[2] = -c, r[6] = o * h, r[10] = a * h;
		} else if (t.order === "YZX") {
			const f = a * h, d = a * c, m = o * h, y = o * c;
			r[0] = h * u, r[4] = y - f * l, r[8] = m * l + d, r[1] = l, r[5] = a * u, r[9] = -o * u, r[2] = -c * u, r[6] = d * l + m, r[10] = f - y * l;
		} else if (t.order === "XZY") {
			const f = a * h, d = a * c, m = o * h, y = o * c;
			r[0] = h * u, r[4] = -l, r[8] = c * u, r[1] = f * l + y, r[5] = a * u, r[9] = d * l - m, r[2] = m * l - d, r[6] = o * u, r[10] = y * l + f;
		}
		return r[3] = 0, r[7] = 0, r[11] = 0, r[12] = 0, r[13] = 0, r[14] = 0, r[15] = 1, this;
	}
	makeRotationFromQuaternion(t) {
		return this.compose(ql, t, jl);
	}
	lookAt(t, r, i) {
		const s = this.elements;
		return Xt.subVectors(t, r), Xt.lengthSq() === 0 && (Xt.z = 1), Xt.normalize(), xe.crossVectors(i, Xt), xe.lengthSq() === 0 && (Math.abs(i.z) === 1 ? Xt.x += 1e-4 : Xt.z += 1e-4, Xt.normalize(), xe.crossVectors(i, Xt)), xe.normalize(), Ei.crossVectors(Xt, xe), s[0] = xe.x, s[4] = Ei.x, s[8] = Xt.x, s[1] = xe.y, s[5] = Ei.y, s[9] = Xt.y, s[2] = xe.z, s[6] = Ei.z, s[10] = Xt.z, this;
	}
	multiply(t) {
		return this.multiplyMatrices(this, t);
	}
	premultiply(t) {
		return this.multiplyMatrices(t, this);
	}
	multiplyMatrices(t, r) {
		const i = t.elements, s = r.elements, n = this.elements, a = i[0], o = i[4], h = i[8], c = i[12], u = i[1], l = i[5], f = i[9], d = i[13], m = i[2], y = i[6], p = i[10], g = i[14], _ = i[3], M = i[7], b = i[11], w = i[15], E = s[0], A = s[4], I = s[8], G = s[12], T = s[1], C = s[5], z = s[9], O = s[13], D = s[2], V = s[6], Y = s[10], Z = s[14], $ = s[3], Q = s[7], et = s[11], ct = s[15];
		return n[0] = a * E + o * T + h * D + c * $, n[4] = a * A + o * C + h * V + c * Q, n[8] = a * I + o * z + h * Y + c * et, n[12] = a * G + o * O + h * Z + c * ct, n[1] = u * E + l * T + f * D + d * $, n[5] = u * A + l * C + f * V + d * Q, n[9] = u * I + l * z + f * Y + d * et, n[13] = u * G + l * O + f * Z + d * ct, n[2] = m * E + y * T + p * D + g * $, n[6] = m * A + y * C + p * V + g * Q, n[10] = m * I + y * z + p * Y + g * et, n[14] = m * G + y * O + p * Z + g * ct, n[3] = _ * E + M * T + b * D + w * $, n[7] = _ * A + M * C + b * V + w * Q, n[11] = _ * I + M * z + b * Y + w * et, n[15] = _ * G + M * O + b * Z + w * ct, this;
	}
	multiplyScalar(t) {
		const r = this.elements;
		return r[0] *= t, r[4] *= t, r[8] *= t, r[12] *= t, r[1] *= t, r[5] *= t, r[9] *= t, r[13] *= t, r[2] *= t, r[6] *= t, r[10] *= t, r[14] *= t, r[3] *= t, r[7] *= t, r[11] *= t, r[15] *= t, this;
	}
	determinant() {
		const t = this.elements, r = t[0], i = t[4], s = t[8], n = t[12], a = t[1], o = t[5], h = t[9], c = t[13], u = t[2], l = t[6], f = t[10], d = t[14], m = t[3], y = t[7], p = t[11], g = t[15], _ = h * d - c * f, M = o * d - c * l, b = o * f - h * l, w = a * d - c * u, E = a * f - h * u, A = a * l - o * u;
		return r * (y * _ - p * M + g * b) - i * (m * _ - p * w + g * E) + s * (m * M - y * w + g * A) - n * (m * b - y * E + p * A);
	}
	determinantAffine() {
		const t = this.elements, r = t[0], i = t[4], s = t[8], n = t[1], a = t[5], o = t[9], h = t[2], c = t[6], u = t[10];
		return r * (a * u - o * c) - i * (n * u - o * h) + s * (n * c - a * h);
	}
	transpose() {
		const t = this.elements;
		let r;
		return r = t[1], t[1] = t[4], t[4] = r, r = t[2], t[2] = t[8], t[8] = r, r = t[6], t[6] = t[9], t[9] = r, r = t[3], t[3] = t[12], t[12] = r, r = t[7], t[7] = t[13], t[13] = r, r = t[11], t[11] = t[14], t[14] = r, this;
	}
	setPosition(t, r, i) {
		const s = this.elements;
		return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = r, s[14] = i), this;
	}
	invert() {
		const t = this.elements, r = t[0], i = t[1], s = t[2], n = t[3], a = t[4], o = t[5], h = t[6], c = t[7], u = t[8], l = t[9], f = t[10], d = t[11], m = t[12], y = t[13], p = t[14], g = t[15], _ = r * o - i * a, M = r * h - s * a, b = r * c - n * a, w = i * h - s * o, E = i * c - n * o, A = s * c - n * h, I = u * y - l * m, G = u * p - f * m, T = u * g - d * m, C = l * p - f * y, z = l * g - d * y, O = f * g - d * p, D = _ * O - M * z + b * C + w * T - E * G + A * I;
		if (D === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
		const V = 1 / D;
		return t[0] = (o * O - h * z + c * C) * V, t[1] = (s * z - i * O - n * C) * V, t[2] = (y * A - p * E + g * w) * V, t[3] = (f * E - l * A - d * w) * V, t[4] = (h * T - a * O - c * G) * V, t[5] = (r * O - s * T + n * G) * V, t[6] = (p * b - m * A - g * M) * V, t[7] = (u * A - f * b + d * M) * V, t[8] = (a * z - o * T + c * I) * V, t[9] = (i * T - r * z - n * I) * V, t[10] = (m * E - y * b + g * _) * V, t[11] = (l * b - u * E - d * _) * V, t[12] = (o * G - a * C - h * I) * V, t[13] = (r * C - i * G + s * I) * V, t[14] = (y * M - m * w - p * _) * V, t[15] = (u * w - l * M + f * _) * V, this;
	}
	scale(t) {
		const r = this.elements, i = t.x, s = t.y, n = t.z;
		return r[0] *= i, r[4] *= s, r[8] *= n, r[1] *= i, r[5] *= s, r[9] *= n, r[2] *= i, r[6] *= s, r[10] *= n, r[3] *= i, r[7] *= s, r[11] *= n, this;
	}
	getMaxScaleOnAxis() {
		const t = this.elements, r = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], i = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
		return Math.sqrt(Math.max(r, i, s));
	}
	makeTranslation(t, r, i) {
		return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, r, 0, 0, 1, i, 0, 0, 0, 1), this;
	}
	makeRotationX(t) {
		const r = Math.cos(t), i = Math.sin(t);
		return this.set(1, 0, 0, 0, 0, r, -i, 0, 0, i, r, 0, 0, 0, 0, 1), this;
	}
	makeRotationY(t) {
		const r = Math.cos(t), i = Math.sin(t);
		return this.set(r, 0, i, 0, 0, 1, 0, 0, -i, 0, r, 0, 0, 0, 0, 1), this;
	}
	makeRotationZ(t) {
		const r = Math.cos(t), i = Math.sin(t);
		return this.set(r, -i, 0, 0, i, r, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	makeRotationAxis(t, r) {
		const i = Math.cos(r), s = Math.sin(r), n = 1 - i, a = t.x, o = t.y, h = t.z, c = n * a, u = n * o;
		return this.set(c * a + i, c * o - s * h, c * h + s * o, 0, c * o + s * h, u * o + i, u * h - s * a, 0, c * h - s * o, u * h + s * a, n * h * h + i, 0, 0, 0, 0, 1), this;
	}
	makeScale(t, r, i) {
		return this.set(t, 0, 0, 0, 0, r, 0, 0, 0, 0, i, 0, 0, 0, 0, 1), this;
	}
	makeShear(t, r, i, s, n, a) {
		return this.set(1, i, n, 0, t, 1, a, 0, r, s, 1, 0, 0, 0, 0, 1), this;
	}
	compose(t, r, i) {
		const s = this.elements, n = r._x, a = r._y, o = r._z, h = r._w, c = n + n, u = a + a, l = o + o, f = n * c, d = n * u, m = n * l, y = a * u, p = a * l, g = o * l, _ = h * c, M = h * u, b = h * l, w = i.x, E = i.y, A = i.z;
		return s[0] = (1 - (y + g)) * w, s[1] = (d + b) * w, s[2] = (m - M) * w, s[3] = 0, s[4] = (d - b) * E, s[5] = (1 - (f + g)) * E, s[6] = (p + _) * E, s[7] = 0, s[8] = (m + M) * A, s[9] = (p - _) * A, s[10] = (1 - (f + y)) * A, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
	}
	decompose(t, r, i) {
		const s = this.elements;
		t.x = s[12], t.y = s[13], t.z = s[14];
		const n = this.determinantAffine();
		if (n === 0) return i.set(1, 1, 1), r.identity(), this;
		let a = Ke.set(s[0], s[1], s[2]).length();
		const o = Ke.set(s[4], s[5], s[6]).length(), h = Ke.set(s[8], s[9], s[10]).length();
		n < 0 && (a = -a), ie.copy(this);
		const c = 1 / a, u = 1 / o, l = 1 / h;
		return ie.elements[0] *= c, ie.elements[1] *= c, ie.elements[2] *= c, ie.elements[4] *= u, ie.elements[5] *= u, ie.elements[6] *= u, ie.elements[8] *= l, ie.elements[9] *= l, ie.elements[10] *= l, r.setFromRotationMatrix(ie), i.x = a, i.y = o, i.z = h, this;
	}
	makePerspective(t, r, i, s, n, a, o = un, h = !1) {
		const c = this.elements, u = 2 * n / (r - t), l = 2 * n / (i - s), f = (r + t) / (r - t), d = (i + s) / (i - s);
		let m, y;
		if (h) m = n / (a - n), y = a * n / (a - n);
		else if (o === 2e3) m = -(a + n) / (a - n), y = -2 * a * n / (a - n);
		else if (o === 2001) m = -a / (a - n), y = -a * n / (a - n);
		else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
		return c[0] = u, c[4] = 0, c[8] = f, c[12] = 0, c[1] = 0, c[5] = l, c[9] = d, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = m, c[14] = y, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
	}
	makeOrthographic(t, r, i, s, n, a, o = un, h = !1) {
		const c = this.elements, u = 2 / (r - t), l = 2 / (i - s), f = -(r + t) / (r - t), d = -(i + s) / (i - s);
		let m, y;
		if (h) m = 1 / (a - n), y = a / (a - n);
		else if (o === 2e3) m = -2 / (a - n), y = -(a + n) / (a - n);
		else if (o === 2001) m = -1 / (a - n), y = -n / (a - n);
		else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
		return c[0] = u, c[4] = 0, c[8] = 0, c[12] = f, c[1] = 0, c[5] = l, c[9] = 0, c[13] = d, c[2] = 0, c[6] = 0, c[10] = m, c[14] = y, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
	}
	equals(t) {
		const r = this.elements, i = t.elements;
		for (let s = 0; s < 16; s++) if (r[s] !== i[s]) return !1;
		return !0;
	}
	fromArray(t, r = 0) {
		for (let i = 0; i < 16; i++) this.elements[i] = t[i + r];
		return this;
	}
	toArray(t = [], r = 0) {
		const i = this.elements;
		return t[r] = i[0], t[r + 1] = i[1], t[r + 2] = i[2], t[r + 3] = i[3], t[r + 4] = i[4], t[r + 5] = i[5], t[r + 6] = i[6], t[r + 7] = i[7], t[r + 8] = i[8], t[r + 9] = i[9], t[r + 10] = i[10], t[r + 11] = i[11], t[r + 12] = i[12], t[r + 13] = i[13], t[r + 14] = i[14], t[r + 15] = i[15], t;
	}
};
const Ke = new L(), ie = new _t(), ql = new L(0, 0, 0), jl = new L(1, 1, 1), xe = new L(), Ei = new L(), Xt = new L(), Ra = new _t(), Na = new wr();
var Qo = class th {
	constructor(t = 0, r = 0, i = 0, s = th.DEFAULT_ORDER) {
		this.isEuler = !0, this._x = t, this._y = r, this._z = i, this._order = s;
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
	set(t, r, i, s = this._order) {
		return this._x = t, this._y = r, this._z = i, this._order = s, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._order);
	}
	copy(t) {
		return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
	}
	setFromRotationMatrix(t, r = this._order, i = !0) {
		const s = t.elements, n = s[0], a = s[4], o = s[8], h = s[1], c = s[5], u = s[9], l = s[2], f = s[6], d = s[10];
		switch (r) {
			case "XYZ":
				this._y = Math.asin(ot(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-u, d), this._z = Math.atan2(-a, n)) : (this._x = Math.atan2(f, c), this._z = 0);
				break;
			case "YXZ":
				this._x = Math.asin(-ot(u, -1, 1)), Math.abs(u) < .9999999 ? (this._y = Math.atan2(o, d), this._z = Math.atan2(h, c)) : (this._y = Math.atan2(-l, n), this._z = 0);
				break;
			case "ZXY":
				this._x = Math.asin(ot(f, -1, 1)), Math.abs(f) < .9999999 ? (this._y = Math.atan2(-l, d), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(h, n));
				break;
			case "ZYX":
				this._y = Math.asin(-ot(l, -1, 1)), Math.abs(l) < .9999999 ? (this._x = Math.atan2(f, d), this._z = Math.atan2(h, n)) : (this._x = 0, this._z = Math.atan2(-a, c));
				break;
			case "YZX":
				this._z = Math.asin(ot(h, -1, 1)), Math.abs(h) < .9999999 ? (this._x = Math.atan2(-u, c), this._y = Math.atan2(-l, n)) : (this._x = 0, this._y = Math.atan2(o, d));
				break;
			case "XZY":
				this._z = Math.asin(-ot(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(f, c), this._y = Math.atan2(o, n)) : (this._x = Math.atan2(-u, d), this._y = 0);
				break;
			default: Bt("Euler: .setFromRotationMatrix() encountered an unknown order: " + r);
		}
		return this._order = r, i === !0 && this._onChangeCallback(), this;
	}
	setFromQuaternion(t, r, i) {
		return Ra.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Ra, r, i);
	}
	setFromVector3(t, r = this._order) {
		return this.set(t.x, t.y, t.z, r);
	}
	reorder(t) {
		return Na.setFromEuler(this), this.setFromQuaternion(Na, t);
	}
	equals(t) {
		return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
	}
	fromArray(t) {
		return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
	}
	toArray(t = [], r = 0) {
		return t[r] = this._x, t[r + 1] = this._y, t[r + 2] = this._z, t[r + 3] = this._order, t;
	}
	_onChange(t) {
		return this._onChangeCallback = t, this;
	}
	_onChangeCallback() {}
	*[Symbol.iterator]() {
		yield this._x, yield this._y, yield this._z, yield this._order;
	}
};
Qo.DEFAULT_ORDER = "XYZ";
var Hl = class {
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
let Wl = 0;
const Ia = new L(), Ze = new wr(), de = new _t(), wi = new L(), Nr = new L(), $l = new L(), Yl = new wr(), Ca = new L(1, 0, 0), Oa = new L(0, 1, 0), Ga = new L(0, 0, 1), za = { type: "added" }, Xl = { type: "removed" }, Je = {
	type: "childadded",
	child: null
}, zs = {
	type: "childremoved",
	child: null
};
var ys = class qi extends ds {
	constructor() {
		super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Wl++ }), this.uuid = ms(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = qi.DEFAULT_UP.clone();
		const t = new L(), r = new Qo(), i = new wr(), s = new L(1, 1, 1);
		function n() {
			i.setFromEuler(r, !1);
		}
		function a() {
			r.setFromQuaternion(i, void 0, !1);
		}
		r._onChange(n), i._onChange(a), Object.defineProperties(this, {
			position: {
				configurable: !0,
				enumerable: !0,
				value: t
			},
			rotation: {
				configurable: !0,
				enumerable: !0,
				value: r
			},
			quaternion: {
				configurable: !0,
				enumerable: !0,
				value: i
			},
			scale: {
				configurable: !0,
				enumerable: !0,
				value: s
			},
			modelViewMatrix: { value: new _t() },
			normalMatrix: { value: new We() }
		}), this.matrix = new _t(), this.matrixWorld = new _t(), this.matrixAutoUpdate = qi.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = qi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Hl(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = !1, this.userData = {}, this.pivot = null;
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
	setRotationFromAxisAngle(t, r) {
		this.quaternion.setFromAxisAngle(t, r);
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
	rotateOnAxis(t, r) {
		return Ze.setFromAxisAngle(t, r), this.quaternion.multiply(Ze), this;
	}
	rotateOnWorldAxis(t, r) {
		return Ze.setFromAxisAngle(t, r), this.quaternion.premultiply(Ze), this;
	}
	rotateX(t) {
		return this.rotateOnAxis(Ca, t);
	}
	rotateY(t) {
		return this.rotateOnAxis(Oa, t);
	}
	rotateZ(t) {
		return this.rotateOnAxis(Ga, t);
	}
	translateOnAxis(t, r) {
		return Ia.copy(t).applyQuaternion(this.quaternion), this.position.add(Ia.multiplyScalar(r)), this;
	}
	translateX(t) {
		return this.translateOnAxis(Ca, t);
	}
	translateY(t) {
		return this.translateOnAxis(Oa, t);
	}
	translateZ(t) {
		return this.translateOnAxis(Ga, t);
	}
	localToWorld(t) {
		return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
	}
	worldToLocal(t) {
		return this.updateWorldMatrix(!0, !1), t.applyMatrix4(de.copy(this.matrixWorld).invert());
	}
	lookAt(t, r, i) {
		t.isVector3 ? wi.copy(t) : wi.set(t, r, i);
		const s = this.parent;
		this.updateWorldMatrix(!0, !1), Nr.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? de.lookAt(Nr, wi, this.up) : de.lookAt(wi, Nr, this.up), this.quaternion.setFromRotationMatrix(de), s && (de.extractRotation(s.matrixWorld), Ze.setFromRotationMatrix(de), this.quaternion.premultiply(Ze.invert()));
	}
	add(t) {
		if (arguments.length > 1) {
			for (let r = 0; r < arguments.length; r++) this.add(arguments[r]);
			return this;
		}
		return t === this ? (At("Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(za), Je.child = t, this.dispatchEvent(Je), Je.child = null) : At("Object3D.add: object not an instance of THREE.Object3D.", t), this);
	}
	remove(t) {
		if (arguments.length > 1) {
			for (let i = 0; i < arguments.length; i++) this.remove(arguments[i]);
			return this;
		}
		const r = this.children.indexOf(t);
		return r !== -1 && (t.parent = null, this.children.splice(r, 1), t.dispatchEvent(Xl), zs.child = t, this.dispatchEvent(zs), zs.child = null), this;
	}
	removeFromParent() {
		const t = this.parent;
		return t !== null && t.remove(this), this;
	}
	clear() {
		return this.remove(...this.children);
	}
	attach(t) {
		return this.updateWorldMatrix(!0, !1), de.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), de.multiply(t.parent.matrixWorld)), t.applyMatrix4(de), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(za), Je.child = t, this.dispatchEvent(Je), Je.child = null, this;
	}
	getObjectById(t) {
		return this.getObjectByProperty("id", t);
	}
	getObjectByName(t) {
		return this.getObjectByProperty("name", t);
	}
	getObjectByProperty(t, r) {
		if (this[t] === r) return this;
		for (let i = 0, s = this.children.length; i < s; i++) {
			const n = this.children[i].getObjectByProperty(t, r);
			if (n !== void 0) return n;
		}
	}
	getObjectsByProperty(t, r, i = []) {
		this[t] === r && i.push(this);
		const s = this.children;
		for (let n = 0, a = s.length; n < a; n++) s[n].getObjectsByProperty(t, r, i);
		return i;
	}
	getWorldPosition(t) {
		return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
	}
	getWorldQuaternion(t) {
		return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Nr, t, $l), t;
	}
	getWorldScale(t) {
		return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Nr, Yl, t), t;
	}
	getWorldDirection(t) {
		this.updateWorldMatrix(!0, !1);
		const r = this.matrixWorld.elements;
		return t.set(r[8], r[9], r[10]).normalize();
	}
	raycast() {}
	intersectsFrustum() {}
	traverse(t) {
		t(this);
		const r = this.children;
		for (let i = 0, s = r.length; i < s; i++) r[i].traverse(t);
	}
	traverseVisible(t) {
		if (this.visible === !1) return;
		t(this);
		const r = this.children;
		for (let i = 0, s = r.length; i < s; i++) r[i].traverseVisible(t);
	}
	traverseAncestors(t) {
		const r = this.parent;
		r !== null && (t(r), r.traverseAncestors(t));
	}
	updateMatrix() {
		this.matrix.compose(this.position, this.quaternion, this.scale);
		const t = this.pivot;
		if (t !== null) {
			const r = t.x, i = t.y, s = t.z, n = this.matrix.elements;
			n[12] += r - n[0] * r - n[4] * i - n[8] * s, n[13] += i - n[1] * r - n[5] * i - n[9] * s, n[14] += s - n[2] * r - n[6] * i - n[10] * s;
		}
		this.matrixWorldNeedsUpdate = !0;
	}
	updateMatrixWorld(t) {
		this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
		const r = this.children;
		for (let i = 0, s = r.length; i < s; i++) r[i].updateMatrixWorld(t);
	}
	updateWorldMatrix(t, r, i = !1) {
		const s = this.parent;
		if (t === !0 && s !== null && s.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || i) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, i = !0), r === !0) {
			const n = this.children;
			for (let a = 0, o = n.length; a < o; a++) n[a].updateWorldMatrix(!1, !0, i);
		}
	}
	toJSON(t) {
		const r = t === void 0 || typeof t == "string", i = {};
		r && (t = {
			geometries: {},
			materials: {},
			textures: {},
			images: {},
			shapes: {},
			skeletons: {},
			animations: {},
			nodes: {}
		}, i.metadata = {
			version: 4.7,
			type: "Object",
			generator: "Object3D.toJSON"
		});
		const s = {};
		s.uuid = this.uuid, s.type = this.type, s.name = this.name, s.castShadow = this.castShadow, s.receiveShadow = this.receiveShadow, s.visible = this.visible, s.frustumCulled = this.frustumCulled, s.renderOrder = this.renderOrder, s.static = this.static, s.matrixAutoUpdate = this.matrixAutoUpdate, Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.pivot !== null && (s.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (s.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (s.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.geometryInfo = this._geometryInfo.map((o) => ({
			...o,
			boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0,
			boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0
		})), s.instanceInfo = this._instanceInfo.map((o) => ({ ...o })), s.availableInstanceIds = this._availableInstanceIds.slice(), s.availableGeometryIds = this._availableGeometryIds.slice(), s.nextIndexStart = this._nextIndexStart, s.nextVertexStart = this._nextVertexStart, s.geometryCount = this._geometryCount, s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(t), s.indirectTexture = this._indirectTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON()));
		function n(o, h) {
			return o[h.uuid] === void 0 && (o[h.uuid] = h.toJSON(t)), h.uuid;
		}
		if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (s.environment = this.environment.toJSON(t).uuid);
		else if (this.isMesh || this.isLine || this.isPoints) {
			s.geometry = n(t.geometries, this.geometry);
			const o = this.geometry.parameters;
			if (o !== void 0 && o.shapes !== void 0) {
				const h = o.shapes;
				if (Array.isArray(h)) for (let c = 0, u = h.length; c < u; c++) {
					const l = h[c];
					n(t.shapes, l);
				}
				else n(t.shapes, h);
			}
		}
		if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (n(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
			const o = [];
			for (let h = 0, c = this.material.length; h < c; h++) o.push(n(t.materials, this.material[h]));
			s.material = o;
		} else s.material = n(t.materials, this.material);
		if (this.children.length > 0) {
			s.children = [];
			for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(t).object);
		}
		if (this.animations.length > 0) {
			s.animations = [];
			for (let o = 0; o < this.animations.length; o++) {
				const h = this.animations[o];
				s.animations.push(n(t.animations, h));
			}
		}
		if (r) {
			const o = a(t.geometries), h = a(t.materials), c = a(t.textures), u = a(t.images), l = a(t.shapes), f = a(t.skeletons), d = a(t.animations), m = a(t.nodes);
			o.length > 0 && (i.geometries = o), h.length > 0 && (i.materials = h), c.length > 0 && (i.textures = c), u.length > 0 && (i.images = u), l.length > 0 && (i.shapes = l), f.length > 0 && (i.skeletons = f), d.length > 0 && (i.animations = d), m.length > 0 && (i.nodes = m);
		}
		return i.object = s, i;
		function a(o) {
			const h = [];
			for (const c in o) {
				const u = o[c];
				delete u.metadata, h.push(u);
			}
			return h;
		}
	}
	clone(t) {
		return new this.constructor().copy(this, t);
	}
	copy(t, r = !0) {
		if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.pivot = t.pivot !== null ? t.pivot.clone() : null, this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.static = t.static, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), r === !0) for (let i = 0; i < t.children.length; i++) {
			const s = t.children[i];
			this.add(s.clone());
		}
		return this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
};
ys.DEFAULT_UP = new L(0, 1, 0);
ys.DEFAULT_MATRIX_AUTO_UPDATE = !0;
ys.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const eh = {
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
}, be = {
	h: 0,
	s: 0,
	l: 0
}, Si = {
	h: 0,
	s: 0,
	l: 0
};
function Bs(e, t, r) {
	return r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? e + (t - e) * 6 * r : r < .5 ? t : r < 2 / 3 ? e + (t - e) * 6 * (2 / 3 - r) : e;
}
var rh = class {
	constructor(e, t, r) {
		return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, r);
	}
	set(e, t, r) {
		if (t === void 0 && r === void 0) {
			const i = e;
			i && i.isColor ? this.copy(i) : typeof i == "number" ? this.setHex(i) : typeof i == "string" && this.setStyle(i);
		} else this.setRGB(e, t, r);
		return this;
	}
	setScalar(e) {
		return this.r = e, this.g = e, this.b = e, this;
	}
	setHex(e, t = le) {
		return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, re.colorSpaceToWorking(this, t), this;
	}
	setRGB(e, t, r, i = re.workingColorSpace) {
		return this.r = e, this.g = t, this.b = r, re.colorSpaceToWorking(this, i), this;
	}
	setHSL(e, t, r, i = re.workingColorSpace) {
		if (e = Ll(e, 1), t = ot(t, 0, 1), r = ot(r, 0, 1), t === 0) this.r = this.g = this.b = r;
		else {
			const s = r <= .5 ? r * (1 + t) : r + t - r * t, n = 2 * r - s;
			this.r = Bs(n, s, e + 1 / 3), this.g = Bs(n, s, e), this.b = Bs(n, s, e - 1 / 3);
		}
		return re.colorSpaceToWorking(this, i), this;
	}
	setStyle(e, t = le) {
		function r(s) {
			s !== void 0 && parseFloat(s) < 1 && Bt("Color: Alpha component of " + e + " will be ignored.");
		}
		let i;
		if (i = /^(\w+)\(([^\)]*)\)/.exec(e)) {
			let s;
			const n = i[1], a = i[2];
			switch (n) {
				case "rgb":
				case "rgba":
					if (s = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return r(s[4]), this.setRGB(Math.min(255, parseInt(s[1], 10)) / 255, Math.min(255, parseInt(s[2], 10)) / 255, Math.min(255, parseInt(s[3], 10)) / 255, t);
					if (s = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return r(s[4]), this.setRGB(Math.min(100, parseInt(s[1], 10)) / 100, Math.min(100, parseInt(s[2], 10)) / 100, Math.min(100, parseInt(s[3], 10)) / 100, t);
					break;
				case "hsl":
				case "hsla":
					if (s = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return r(s[4]), this.setHSL(parseFloat(s[1]) / 360, parseFloat(s[2]) / 100, parseFloat(s[3]) / 100, t);
					break;
				default: Bt("Color: Unknown color model " + e);
			}
		} else if (i = /^\#([A-Fa-f\d]+)$/.exec(e)) {
			const s = i[1], n = s.length;
			if (n === 3) return this.setRGB(parseInt(s.charAt(0), 16) / 15, parseInt(s.charAt(1), 16) / 15, parseInt(s.charAt(2), 16) / 15, t);
			if (n === 6) return this.setHex(parseInt(s, 16), t);
			Bt("Color: Invalid hex color " + e);
		} else if (e && e.length > 0) return this.setColorName(e, t);
		return this;
	}
	setColorName(e, t = le) {
		const r = eh[e.toLowerCase()];
		return r !== void 0 ? this.setHex(r, t) : Bt("Color: Unknown color " + e), this;
	}
	clone() {
		return new this.constructor(this.r, this.g, this.b);
	}
	copy(e) {
		return this.r = e.r, this.g = e.g, this.b = e.b, this;
	}
	copySRGBToLinear(e) {
		return this.r = ye(e.r), this.g = ye(e.g), this.b = ye(e.b), this;
	}
	copyLinearToSRGB(e) {
		return this.r = gr(e.r), this.g = gr(e.g), this.b = gr(e.b), this;
	}
	convertSRGBToLinear() {
		return this.copySRGBToLinear(this), this;
	}
	convertLinearToSRGB() {
		return this.copyLinearToSRGB(this), this;
	}
	getHex(e = le) {
		return re.workingToColorSpace(Ot.copy(this), e), Math.round(ot(Ot.r * 255, 0, 255)) * 65536 + Math.round(ot(Ot.g * 255, 0, 255)) * 256 + Math.round(ot(Ot.b * 255, 0, 255));
	}
	getHexString(e = le) {
		return ("000000" + this.getHex(e).toString(16)).slice(-6);
	}
	getHSL(e, t = re.workingColorSpace) {
		re.workingToColorSpace(Ot.copy(this), t);
		const r = Ot.r, i = Ot.g, s = Ot.b, n = Math.max(r, i, s), a = Math.min(r, i, s);
		let o, h;
		const c = (a + n) / 2;
		if (a === n) o = 0, h = 0;
		else {
			const u = n - a;
			switch (h = c <= .5 ? u / (n + a) : u / (2 - n - a), n) {
				case r:
					o = (i - s) / u + (i < s ? 6 : 0);
					break;
				case i:
					o = (s - r) / u + 2;
					break;
				case s: o = (r - i) / u + 4;
			}
			o /= 6;
		}
		return e.h = o, e.s = h, e.l = c, e;
	}
	getRGB(e, t = re.workingColorSpace) {
		return re.workingToColorSpace(Ot.copy(this), t), e.r = Ot.r, e.g = Ot.g, e.b = Ot.b, e;
	}
	getStyle(e = le) {
		re.workingToColorSpace(Ot.copy(this), e);
		const t = Ot.r, r = Ot.g, i = Ot.b;
		return e !== "srgb" ? `color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(r * 255)},${Math.round(i * 255)})`;
	}
	offsetHSL(e, t, r) {
		return this.getHSL(be), this.setHSL(be.h + e, be.s + t, be.l + r);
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
	lerpColors(e, t, r) {
		return this.r = e.r + (t.r - e.r) * r, this.g = e.g + (t.g - e.g) * r, this.b = e.b + (t.b - e.b) * r, this;
	}
	lerpHSL(e, t) {
		this.getHSL(be), e.getHSL(Si);
		const r = Ns(be.h, Si.h, t), i = Ns(be.s, Si.s, t), s = Ns(be.l, Si.l, t);
		return this.setHSL(r, i, s), this;
	}
	setFromVector3(e) {
		return this.r = e.x, this.g = e.y, this.b = e.z, this;
	}
	applyMatrix3(e) {
		const t = this.r, r = this.g, i = this.b, s = e.elements;
		return this.r = s[0] * t + s[3] * r + s[6] * i, this.g = s[1] * t + s[4] * r + s[7] * i, this.b = s[2] * t + s[5] * r + s[8] * i, this;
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
const Ot = new rh();
rh.NAMES = eh;
var Wt = class {
	constructor(e = new L(1 / 0, 1 / 0, 1 / 0), t = new L(-1 / 0, -1 / 0, -1 / 0)) {
		this.isBox3 = !0, this.min = e, this.max = t;
	}
	set(e, t) {
		return this.min.copy(e), this.max.copy(t), this;
	}
	setFromArray(e) {
		this.makeEmpty();
		for (let t = 0, r = e.length; t < r; t += 3) this.expandByPoint(se.fromArray(e, t));
		return this;
	}
	setFromBufferAttribute(e) {
		this.makeEmpty();
		for (let t = 0, r = e.count; t < r; t++) this.expandByPoint(se.fromBufferAttribute(e, t));
		return this;
	}
	setFromPoints(e) {
		this.makeEmpty();
		for (let t = 0, r = e.length; t < r; t++) this.expandByPoint(e[t]);
		return this;
	}
	setFromCenterAndSize(e, t) {
		const r = se.copy(t).multiplyScalar(.5);
		return this.min.copy(e).sub(r), this.max.copy(e).add(r), this;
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
		const r = e.geometry;
		if (r !== void 0) {
			const s = r.getAttribute("position");
			if (t === !0 && s !== void 0 && e.isInstancedMesh !== !0) for (let n = 0, a = s.count; n < a; n++) e.isMesh === !0 ? e.getVertexPosition(n, se) : se.fromBufferAttribute(s, n), se.applyMatrix4(e.matrixWorld), this.expandByPoint(se);
			else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), Ai.copy(e.boundingBox)) : (r.boundingBox === null && r.computeBoundingBox(), Ai.copy(r.boundingBox)), Ai.applyMatrix4(e.matrixWorld), this.union(Ai);
		}
		const i = e.children;
		for (let s = 0, n = i.length; s < n; s++) this.expandByObject(i[s], t);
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
		return this.clampPoint(e.center, se), se.distanceToSquared(e.center) <= e.radius * e.radius;
	}
	intersectsPlane(e) {
		let t, r;
		return e.normal.x > 0 ? (t = e.normal.x * this.min.x, r = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, r = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, r += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, r += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, r += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, r += e.normal.z * this.min.z), t <= -e.constant && r >= -e.constant;
	}
	intersectsTriangle(e) {
		if (this.isEmpty()) return !1;
		this.getCenter(Ir), Ti.subVectors(this.max, Ir), Qe.subVectors(e.a, Ir), tr.subVectors(e.b, Ir), er.subVectors(e.c, Ir), Ee.subVectors(tr, Qe), we.subVectors(er, tr), Fe.subVectors(Qe, er);
		let t = [
			0,
			-Ee.z,
			Ee.y,
			0,
			-we.z,
			we.y,
			0,
			-Fe.z,
			Fe.y,
			Ee.z,
			0,
			-Ee.x,
			we.z,
			0,
			-we.x,
			Fe.z,
			0,
			-Fe.x,
			-Ee.y,
			Ee.x,
			0,
			-we.y,
			we.x,
			0,
			-Fe.y,
			Fe.x,
			0
		];
		return !Ls(t, Qe, tr, er, Ti) || (t = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		], !Ls(t, Qe, tr, er, Ti)) ? !1 : (Pi.crossVectors(Ee, we), t = [
			Pi.x,
			Pi.y,
			Pi.z
		], Ls(t, Qe, tr, er, Ti));
	}
	clampPoint(e, t) {
		return t.copy(e).clamp(this.min, this.max);
	}
	distanceToPoint(e) {
		return this.clampPoint(e, se).distanceTo(e);
	}
	getBoundingSphere(e) {
		return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(se).length() * .5), e;
	}
	intersect(e) {
		return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
	}
	union(e) {
		return this.min.min(e.min), this.max.max(e.max), this;
	}
	applyMatrix4(e) {
		return this.isEmpty() ? this : (me[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), me[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), me[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), me[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), me[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), me[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), me[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), me[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(me), this);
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
const me = [
	new L(),
	new L(),
	new L(),
	new L(),
	new L(),
	new L(),
	new L(),
	new L()
], se = new L(), Ai = new Wt(), Qe = new L(), tr = new L(), er = new L(), Ee = new L(), we = new L(), Fe = new L(), Ir = new L(), Ti = new L(), Pi = new L(), De = new L();
function Ls(e, t, r, i, s) {
	for (let n = 0, a = e.length - 3; n <= a; n += 3) {
		De.fromArray(e, n);
		const o = s.x * Math.abs(De.x) + s.y * Math.abs(De.y) + s.z * Math.abs(De.z), h = t.dot(De), c = r.dot(De), u = i.dot(De);
		if (Math.max(-Math.max(h, c, u), Math.min(h, c, u)) > o) return !1;
	}
	return !0;
}
const Tt = new L(), Ri = new Ce();
let Kl = 0;
var vt = class extends ds {
	constructor(e, t, r = !1) {
		if (super(), Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
		this.isBufferAttribute = !0, Object.defineProperty(this, "id", { value: Kl++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = r, this.usage = Gl, this.updateRanges = [], this.gpuType = Il, this.version = 0;
	}
	onUploadCallback() {}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
	setUsage(e) {
		return this.usage = e, this;
	}
	addUpdateRange(e, t) {
		this.updateRanges.push({
			start: e,
			count: t
		});
	}
	clearUpdateRanges() {
		this.updateRanges.length = 0;
	}
	copy(e) {
		return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this;
	}
	copyAt(e, t, r) {
		e *= this.itemSize, r *= t.itemSize;
		for (let i = 0, s = this.itemSize; i < s; i++) this.array[e + i] = t.array[r + i];
		return this;
	}
	copyArray(e) {
		return this.array.set(e), this;
	}
	applyMatrix3(e) {
		if (this.itemSize === 2) for (let t = 0, r = this.count; t < r; t++) Ri.fromBufferAttribute(this, t), Ri.applyMatrix3(e), this.setXY(t, Ri.x, Ri.y);
		else if (this.itemSize === 3) for (let t = 0, r = this.count; t < r; t++) Tt.fromBufferAttribute(this, t), Tt.applyMatrix3(e), this.setXYZ(t, Tt.x, Tt.y, Tt.z);
		return this;
	}
	applyMatrix4(e) {
		for (let t = 0, r = this.count; t < r; t++) Tt.fromBufferAttribute(this, t), Tt.applyMatrix4(e), this.setXYZ(t, Tt.x, Tt.y, Tt.z);
		return this;
	}
	applyNormalMatrix(e) {
		for (let t = 0, r = this.count; t < r; t++) Tt.fromBufferAttribute(this, t), Tt.applyNormalMatrix(e), this.setXYZ(t, Tt.x, Tt.y, Tt.z);
		return this;
	}
	transformDirection(e) {
		for (let t = 0, r = this.count; t < r; t++) Tt.fromBufferAttribute(this, t), Tt.transformDirection(e), this.setXYZ(t, Tt.x, Tt.y, Tt.z);
		return this;
	}
	set(e, t = 0) {
		return this.array.set(e, t), this;
	}
	getComponent(e, t) {
		let r = this.array[e * this.itemSize + t];
		return this.normalized && (r = Rr(r, this.array)), r;
	}
	setComponent(e, t, r) {
		return this.normalized && (r = kt(r, this.array)), this.array[e * this.itemSize + t] = r, this;
	}
	getX(e) {
		let t = this.array[e * this.itemSize];
		return this.normalized && (t = Rr(t, this.array)), t;
	}
	setX(e, t) {
		return this.normalized && (t = kt(t, this.array)), this.array[e * this.itemSize] = t, this;
	}
	getY(e) {
		let t = this.array[e * this.itemSize + 1];
		return this.normalized && (t = Rr(t, this.array)), t;
	}
	setY(e, t) {
		return this.normalized && (t = kt(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
	}
	getZ(e) {
		let t = this.array[e * this.itemSize + 2];
		return this.normalized && (t = Rr(t, this.array)), t;
	}
	setZ(e, t) {
		return this.normalized && (t = kt(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
	}
	getW(e) {
		let t = this.array[e * this.itemSize + 3];
		return this.normalized && (t = Rr(t, this.array)), t;
	}
	setW(e, t) {
		return this.normalized && (t = kt(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
	}
	setXY(e, t, r) {
		return e *= this.itemSize, this.normalized && (t = kt(t, this.array), r = kt(r, this.array)), this.array[e + 0] = t, this.array[e + 1] = r, this;
	}
	setXYZ(e, t, r, i) {
		return e *= this.itemSize, this.normalized && (t = kt(t, this.array), r = kt(r, this.array), i = kt(i, this.array)), this.array[e + 0] = t, this.array[e + 1] = r, this.array[e + 2] = i, this;
	}
	setXYZW(e, t, r, i, s) {
		return e *= this.itemSize, this.normalized && (t = kt(t, this.array), r = kt(r, this.array), i = kt(i, this.array), s = kt(s, this.array)), this.array[e + 0] = t, this.array[e + 1] = r, this.array[e + 2] = i, this.array[e + 3] = s, this;
	}
	onUpload(e) {
		return this.onUploadCallback = e, this;
	}
	clone() {
		return new this.constructor(this.array, this.itemSize).copy(this);
	}
	toJSON() {
		const e = {
			itemSize: this.itemSize,
			type: this.array.constructor.name,
			array: Array.from(this.array),
			normalized: this.normalized
		};
		return e.name = this.name, e.usage = this.usage, e.gpuType = this.gpuType, e;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
}, Zl = class extends vt {
	constructor(e, t, r) {
		super(new Uint16Array(e), t, r);
	}
}, Jl = class extends vt {
	constructor(e, t, r) {
		super(new Uint32Array(e), t, r);
	}
}, Ql = class extends vt {
	constructor(e, t, r) {
		super(new Float32Array(e), t, r);
	}
};
const tu = new Wt(), Cr = new L(), Fs = new L();
var ih = class {
	constructor(e = new L(), t = -1) {
		this.isSphere = !0, this.center = e, this.radius = t;
	}
	set(e, t) {
		return this.center.copy(e), this.radius = t, this;
	}
	setFromPoints(e, t) {
		const r = this.center;
		t !== void 0 ? r.copy(t) : tu.setFromPoints(e).getCenter(r);
		let i = 0;
		for (let s = 0, n = e.length; s < n; s++) i = Math.max(i, r.distanceToSquared(e[s]));
		return this.radius = Math.sqrt(i), this;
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
		const r = this.center.distanceToSquared(e);
		return t.copy(e), r > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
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
		Cr.subVectors(e, this.center);
		const t = Cr.lengthSq();
		if (t > this.radius * this.radius) {
			const r = Math.sqrt(t), i = (r - this.radius) * .5;
			this.center.addScaledVector(Cr, i / r), this.radius += i;
		}
		return this;
	}
	union(e) {
		return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === !0 ? this.radius = Math.max(this.radius, e.radius) : (Fs.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Cr.copy(e.center).add(Fs)), this.expandByPoint(Cr.copy(e.center).sub(Fs))), this);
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
let eu = 0;
const te = new _t(), Ds = new ys(), rr = new L(), Kt = new Wt(), Or = new Wt(), Rt = new L();
var si = class sh extends ds {
	constructor() {
		super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: eu++ }), this.uuid = ms(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
			start: 0,
			count: 1 / 0
		}, this.userData = {}, this._transformed = !1;
	}
	getIndex() {
		return this.index;
	}
	setIndex(t) {
		return Array.isArray(t) ? this.index = new (zl(t) ? Jl : Zl)(t, 1) : this.index = t, this;
	}
	setIndirect(t, r = 0) {
		return this.indirect = t, this.indirectOffset = r, this;
	}
	getIndirect() {
		return this.indirect;
	}
	getAttribute(t) {
		return this.attributes[t];
	}
	setAttribute(t, r) {
		return this.attributes[t] = r, this;
	}
	deleteAttribute(t) {
		return delete this.attributes[t], this;
	}
	hasAttribute(t) {
		return this.attributes[t] !== void 0;
	}
	addGroup(t, r, i = 0) {
		this.groups.push({
			start: t,
			count: r,
			materialIndex: i
		});
	}
	clearGroups() {
		this.groups = [];
	}
	setDrawRange(t, r) {
		this.drawRange.start = t, this.drawRange.count = r;
	}
	applyMatrix4(t) {
		const r = this.attributes.position;
		r !== void 0 && (r.applyMatrix4(t), r.needsUpdate = !0);
		const i = this.attributes.normal;
		if (i !== void 0) {
			const n = new We().getNormalMatrix(t);
			i.applyNormalMatrix(n), i.needsUpdate = !0;
		}
		const s = this.attributes.tangent;
		return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = !0, this;
	}
	applyQuaternion(t) {
		return te.makeRotationFromQuaternion(t), this.applyMatrix4(te), this;
	}
	rotateX(t) {
		return te.makeRotationX(t), this.applyMatrix4(te), this;
	}
	rotateY(t) {
		return te.makeRotationY(t), this.applyMatrix4(te), this;
	}
	rotateZ(t) {
		return te.makeRotationZ(t), this.applyMatrix4(te), this;
	}
	translate(t, r, i) {
		return te.makeTranslation(t, r, i), this.applyMatrix4(te), this;
	}
	scale(t, r, i) {
		return te.makeScale(t, r, i), this.applyMatrix4(te), this;
	}
	lookAt(t) {
		return Ds.lookAt(t), Ds.updateMatrix(), this.applyMatrix4(Ds.matrix), this;
	}
	center() {
		return this.computeBoundingBox(), this.boundingBox.getCenter(rr).negate(), this.translate(rr.x, rr.y, rr.z), this;
	}
	setFromPoints(t) {
		const r = this.getAttribute("position");
		if (r === void 0) {
			const i = [];
			for (let s = 0, n = t.length; s < n; s++) {
				const a = t[s];
				i.push(a.x, a.y, a.z || 0);
			}
			this.setAttribute("position", new Ql(i, 3));
		} else {
			const i = Math.min(t.length, r.count);
			for (let s = 0; s < i; s++) {
				const n = t[s];
				r.setXYZ(s, n.x, n.y, n.z || 0);
			}
			t.length > r.count && Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), r.needsUpdate = !0;
		}
		return this;
	}
	computeBoundingBox() {
		this.boundingBox === null && (this.boundingBox = new Wt());
		const t = this.attributes.position, r = this.morphAttributes.position;
		if (t && t.isGLBufferAttribute) {
			At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new L(-1 / 0, -1 / 0, -1 / 0), new L(1 / 0, 1 / 0, 1 / 0));
			return;
		}
		if (t !== void 0) {
			if (this.boundingBox.setFromBufferAttribute(t), r) for (let i = 0, s = r.length; i < s; i++) {
				const n = r[i];
				Kt.setFromBufferAttribute(n), this.morphTargetsRelative ? (Rt.addVectors(this.boundingBox.min, Kt.min), this.boundingBox.expandByPoint(Rt), Rt.addVectors(this.boundingBox.max, Kt.max), this.boundingBox.expandByPoint(Rt)) : (this.boundingBox.expandByPoint(Kt.min), this.boundingBox.expandByPoint(Kt.max));
			}
		} else this.boundingBox.makeEmpty();
		(isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && At("BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The \"position\" attribute is likely to have NaN values.", this);
	}
	computeBoundingSphere() {
		this.boundingSphere === null && (this.boundingSphere = new ih());
		const t = this.attributes.position, r = this.morphAttributes.position;
		if (t && t.isGLBufferAttribute) {
			At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new L(), 1 / 0);
			return;
		}
		if (t) {
			const i = this.boundingSphere.center;
			if (Kt.setFromBufferAttribute(t), r) for (let n = 0, a = r.length; n < a; n++) {
				const o = r[n];
				Or.setFromBufferAttribute(o), this.morphTargetsRelative ? (Rt.addVectors(Kt.min, Or.min), Kt.expandByPoint(Rt), Rt.addVectors(Kt.max, Or.max), Kt.expandByPoint(Rt)) : (Kt.expandByPoint(Or.min), Kt.expandByPoint(Or.max));
			}
			Kt.getCenter(i);
			let s = 0;
			for (let n = 0, a = t.count; n < a; n++) Rt.fromBufferAttribute(t, n), s = Math.max(s, i.distanceToSquared(Rt));
			if (r) for (let n = 0, a = r.length; n < a; n++) {
				const o = r[n], h = this.morphTargetsRelative;
				for (let c = 0, u = o.count; c < u; c++) Rt.fromBufferAttribute(o, c), h && (rr.fromBufferAttribute(t, c), Rt.add(rr)), s = Math.max(s, i.distanceToSquared(Rt));
			}
			this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && At("BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The \"position\" attribute is likely to have NaN values.", this);
		}
	}
	computeTangents() {
		const t = this.index, r = this.attributes;
		if (t === null || r.position === void 0 || r.normal === void 0 || r.uv === void 0) {
			At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
			return;
		}
		const i = r.position, s = r.normal, n = r.uv;
		let a = this.getAttribute("tangent");
		(a === void 0 || a.count !== i.count) && (a = new vt(new Float32Array(4 * i.count), 4), this.setAttribute("tangent", a));
		const o = [], h = [];
		for (let I = 0; I < i.count; I++) o[I] = new L(), h[I] = new L();
		const c = new L(), u = new L(), l = new L(), f = new Ce(), d = new Ce(), m = new Ce(), y = new L(), p = new L();
		function g(I, G, T) {
			c.fromBufferAttribute(i, I), u.fromBufferAttribute(i, G), l.fromBufferAttribute(i, T), f.fromBufferAttribute(n, I), d.fromBufferAttribute(n, G), m.fromBufferAttribute(n, T), u.sub(c), l.sub(c), d.sub(f), m.sub(f);
			const C = 1 / (d.x * m.y - m.x * d.y);
			isFinite(C) && (y.copy(u).multiplyScalar(m.y).addScaledVector(l, -d.y).multiplyScalar(C), p.copy(l).multiplyScalar(d.x).addScaledVector(u, -m.x).multiplyScalar(C), o[I].add(y), o[G].add(y), o[T].add(y), h[I].add(p), h[G].add(p), h[T].add(p));
		}
		let _ = this.groups;
		_.length === 0 && (_ = [{
			start: 0,
			count: t.count
		}]);
		for (let I = 0, G = _.length; I < G; ++I) {
			const T = _[I], C = T.start, z = T.count;
			for (let O = C, D = C + z; O < D; O += 3) g(t.getX(O + 0), t.getX(O + 1), t.getX(O + 2));
		}
		const M = new L(), b = new L(), w = new L(), E = new L();
		function A(I) {
			w.fromBufferAttribute(s, I), E.copy(w);
			const G = o[I];
			M.copy(G), M.sub(w.multiplyScalar(w.dot(G))).normalize(), b.crossVectors(E, G);
			const T = b.dot(h[I]) < 0 ? -1 : 1;
			a.setXYZW(I, M.x, M.y, M.z, T);
		}
		for (let I = 0, G = _.length; I < G; ++I) {
			const T = _[I], C = T.start, z = T.count;
			for (let O = C, D = C + z; O < D; O += 3) A(t.getX(O + 0)), A(t.getX(O + 1)), A(t.getX(O + 2));
		}
		this._transformed = !0;
	}
	computeVertexNormals() {
		const t = this.index, r = this.getAttribute("position");
		if (r !== void 0) {
			let i = this.getAttribute("normal");
			if (i === void 0 || i.count !== r.count) i = new vt(new Float32Array(r.count * 3), 3), this.setAttribute("normal", i);
			else for (let f = 0, d = i.count; f < d; f++) i.setXYZ(f, 0, 0, 0);
			const s = new L(), n = new L(), a = new L(), o = new L(), h = new L(), c = new L(), u = new L(), l = new L();
			if (t) for (let f = 0, d = t.count; f < d; f += 3) {
				const m = t.getX(f + 0), y = t.getX(f + 1), p = t.getX(f + 2);
				s.fromBufferAttribute(r, m), n.fromBufferAttribute(r, y), a.fromBufferAttribute(r, p), u.subVectors(a, n), l.subVectors(s, n), u.cross(l), o.fromBufferAttribute(i, m), h.fromBufferAttribute(i, y), c.fromBufferAttribute(i, p), o.add(u), h.add(u), c.add(u), i.setXYZ(m, o.x, o.y, o.z), i.setXYZ(y, h.x, h.y, h.z), i.setXYZ(p, c.x, c.y, c.z);
			}
			else for (let f = 0, d = r.count; f < d; f += 3) s.fromBufferAttribute(r, f + 0), n.fromBufferAttribute(r, f + 1), a.fromBufferAttribute(r, f + 2), u.subVectors(a, n), l.subVectors(s, n), u.cross(l), i.setXYZ(f + 0, u.x, u.y, u.z), i.setXYZ(f + 1, u.x, u.y, u.z), i.setXYZ(f + 2, u.x, u.y, u.z);
			this.normalizeNormals(), i.needsUpdate = !0;
		}
	}
	normalizeNormals() {
		const t = this.attributes.normal;
		for (let r = 0, i = t.count; r < i; r++) Rt.fromBufferAttribute(t, r), Rt.normalize(), t.setXYZ(r, Rt.x, Rt.y, Rt.z);
	}
	toNonIndexed() {
		function t(o, h) {
			const c = o.array, u = o.itemSize, l = o.normalized, f = new c.constructor(h.length * u);
			let d = 0, m = 0;
			for (let y = 0, p = h.length; y < p; y++) {
				o.isInterleavedBufferAttribute ? d = h[y] * o.data.stride + o.offset : d = h[y] * u;
				for (let g = 0; g < u; g++) f[m++] = c[d++];
			}
			return new vt(f, u, l);
		}
		if (this.index === null) return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
		const r = new sh(), i = this.index.array, s = this.attributes;
		for (const o in s) {
			const h = t(s[o], i);
			r.setAttribute(o, h);
		}
		const n = this.morphAttributes;
		for (const o in n) {
			const h = [], c = n[o];
			for (let u = 0, l = c.length; u < l; u++) {
				const f = t(c[u], i);
				h.push(f);
			}
			r.morphAttributes[o] = h;
		}
		r.morphTargetsRelative = this.morphTargetsRelative;
		const a = this.groups;
		for (let o = 0, h = a.length; o < h; o++) {
			const c = a[o];
			r.addGroup(c.start, c.count, c.materialIndex);
		}
		return r;
	}
	toJSON() {
		const t = { metadata: {
			version: 4.7,
			type: "BufferGeometry",
			generator: "BufferGeometry.toJSON"
		} };
		if (t.uuid = this.uuid, t.type = this.parameters !== void 0 && this._transformed === !0 ? "BufferGeometry" : this.type, t.name = this.name, Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0 && this._transformed !== !0) {
			const h = this.parameters;
			for (const c in h) h[c] !== void 0 && (t[c] = h[c]);
			return t;
		}
		t.data = { attributes: {} };
		const r = this.index;
		r !== null && (t.data.index = {
			type: r.array.constructor.name,
			array: Array.prototype.slice.call(r.array)
		});
		const i = this.attributes;
		for (const h in i) {
			const c = i[h];
			t.data.attributes[h] = c.toJSON(t.data);
		}
		const s = {};
		let n = !1;
		for (const h in this.morphAttributes) {
			const c = this.morphAttributes[h], u = [];
			for (let l = 0, f = c.length; l < f; l++) {
				const d = c[l];
				u.push(d.toJSON(t.data));
			}
			u.length > 0 && (s[h] = u, n = !0);
		}
		n && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
		const a = this.groups;
		a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
		const o = this.boundingSphere;
		return o !== null && (t.data.boundingSphere = o.toJSON()), t;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(t) {
		this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
		const r = {};
		this.name = t.name;
		const i = t.index;
		i !== null && this.setIndex(i.clone());
		const s = t.attributes;
		for (const c in s) {
			const u = s[c];
			this.setAttribute(c, u.clone(r));
		}
		const n = t.morphAttributes;
		for (const c in n) {
			const u = [], l = n[c];
			for (let f = 0, d = l.length; f < d; f++) u.push(l[f].clone(r));
			this.morphAttributes[c] = u;
		}
		this.morphTargetsRelative = t.morphTargetsRelative;
		const a = t.groups;
		for (let c = 0, u = a.length; c < u; c++) {
			const l = a[c];
			this.addGroup(l.start, l.count, l.materialIndex);
		}
		const o = t.boundingBox;
		o !== null && (this.boundingBox = o.clone());
		const h = t.boundingSphere;
		return h !== null && (this.boundingSphere = h.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this._transformed = t._transformed, this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
};
const Us = new L(), ru = new L(), iu = new We();
var zt = class {
	constructor(e = new L(1, 0, 0), t = 0) {
		this.isPlane = !0, this.normal = e, this.constant = t;
	}
	set(e, t) {
		return this.normal.copy(e), this.constant = t, this;
	}
	setComponents(e, t, r, i) {
		return this.normal.set(e, t, r), this.constant = i, this;
	}
	setFromNormalAndCoplanarPoint(e, t) {
		return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
	}
	setFromCoplanarPoints(e, t, r) {
		const i = Us.subVectors(r, t).cross(ru.subVectors(e, t)).normalize();
		return this.setFromNormalAndCoplanarPoint(i, e), this;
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
	intersectLine(e, t, r = !0) {
		const i = e.delta(Us), s = this.normal.dot(i);
		if (s === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
		const n = -(e.start.dot(this.normal) + this.constant) / s;
		return r === !0 && (n < 0 || n > 1) ? null : t.copy(e.start).addScaledVector(i, n);
	}
	intersectsLine(e) {
		const t = this.distanceToPoint(e.start), r = this.distanceToPoint(e.end);
		return t < 0 && r > 0 || r < 0 && t > 0;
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
		const r = t || iu.getNormalMatrix(e), i = this.coplanarPoint(Us).applyMatrix4(e), s = this.normal.applyMatrix3(r).normalize();
		return this.constant = -i.dot(s), this;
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
const Ue = new ih(), su = new Ce(.5, .5), Ni = new L();
var dn = class {
	constructor(e = new zt(), t = new zt(), r = new zt(), i = new zt(), s = new zt(), n = new zt()) {
		this.planes = [
			e,
			t,
			r,
			i,
			s,
			n
		];
	}
	set(e, t, r, i, s, n) {
		const a = this.planes;
		return a[0].copy(e), a[1].copy(t), a[2].copy(r), a[3].copy(i), a[4].copy(s), a[5].copy(n), this;
	}
	copy(e) {
		const t = this.planes;
		for (let r = 0; r < 6; r++) t[r].copy(e.planes[r]);
		return this;
	}
	setFromProjectionMatrix(e, t = un, r = !1) {
		const i = this.planes, s = e.elements, n = s[0], a = s[1], o = s[2], h = s[3], c = s[4], u = s[5], l = s[6], f = s[7], d = s[8], m = s[9], y = s[10], p = s[11], g = s[12], _ = s[13], M = s[14], b = s[15];
		if (i[0].setComponents(h - n, f - c, p - d, b - g).normalize(), i[1].setComponents(h + n, f + c, p + d, b + g).normalize(), i[2].setComponents(h + a, f + u, p + m, b + _).normalize(), i[3].setComponents(h - a, f - u, p - m, b - _).normalize(), r) i[4].setComponents(o, l, y, M).normalize(), i[5].setComponents(h - o, f - l, p - y, b - M).normalize();
		else if (i[4].setComponents(h - o, f - l, p - y, b - M).normalize(), t === 2e3) i[5].setComponents(h + o, f + l, p + y, b + M).normalize();
		else if (t === 2001) i[5].setComponents(o, l, y, M).normalize();
		else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
		return this;
	}
	intersectsObject(e) {
		if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), Ue.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
		else {
			const t = e.geometry;
			t.boundingSphere === null && t.computeBoundingSphere(), Ue.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
		}
		return this.intersectsSphere(Ue);
	}
	intersectsSprite(e) {
		Ue.center.set(0, 0, 0);
		const t = su.distanceTo(e.center);
		return Ue.radius = .7071067811865476 + t, Ue.applyMatrix4(e.matrixWorld), this.intersectsSphere(Ue);
	}
	intersectsSphere(e) {
		const t = this.planes, r = e.center, i = -e.radius;
		for (let s = 0; s < 6; s++) if (t[s].distanceToPoint(r) < i) return !1;
		return !0;
	}
	intersectsBox(e) {
		const t = this.planes;
		for (let r = 0; r < 6; r++) {
			const i = t[r];
			if (Ni.x = i.normal.x > 0 ? e.max.x : e.min.x, Ni.y = i.normal.y > 0 ? e.max.y : e.min.y, Ni.z = i.normal.z > 0 ? e.max.z : e.min.z, i.distanceToPoint(Ni) < 0) return !1;
		}
		return !0;
	}
	containsPoint(e) {
		const t = this.planes;
		for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(e) < 0) return !1;
		return !0;
	}
	clone() {
		return new this.constructor().copy(this);
	}
};
function ir(e, t) {
	return !e || e.constructor === t ? e : typeof t.BYTES_PER_ELEMENT == "number" ? new t(e) : Array.prototype.slice.call(e);
}
function ks(e) {
	return e !== void 0 && e.inTangents !== void 0 && e.outTangents !== void 0;
}
var ni = class {
	constructor(e, t, r, i) {
		this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = i !== void 0 ? i : new t.constructor(r), this.sampleValues = t, this.valueSize = r, this.settings = null, this.DefaultSettings_ = {};
	}
	evaluate(e) {
		const t = this.parameterPositions;
		let r = this._cachedIndex, i = t[r], s = t[r - 1];
		t: {
			e: {
				let n;
				r: {
					i: if (!(e < i)) {
						for (let a = r + 2;;) {
							if (i === void 0) {
								if (e < s) break i;
								return r = t.length, this._cachedIndex = r, this.copySampleValue_(r - 1);
							}
							if (r === a) break;
							if (s = i, i = t[++r], e < i) break e;
						}
						n = t.length;
						break r;
					}
					if (!(e >= s)) {
						const a = t[1];
						e < a && (r = 2, s = a);
						for (let o = r - 2;;) {
							if (s === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
							if (r === o) break;
							if (i = s, s = t[--r - 1], e >= s) break e;
						}
						n = r, r = 0;
						break r;
					}
					break t;
				}
				for (; r < n;) {
					const a = r + n >>> 1;
					e < t[a] ? n = a : r = a + 1;
				}
				if (i = t[r], s = t[r - 1], s === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
				if (i === void 0) return r = t.length, this._cachedIndex = r, this.copySampleValue_(r - 1);
			}
			this._cachedIndex = r, this.intervalChanged_(r, s, i);
		}
		return this.interpolate_(r, s, e, i);
	}
	getSettings_() {
		return this.settings || this.DefaultSettings_;
	}
	copySampleValue_(e) {
		const t = this.resultBuffer, r = this.sampleValues, i = this.valueSize, s = e * i;
		for (let n = 0; n !== i; ++n) t[n] = r[s + n];
		return t;
	}
	interpolate_() {
		throw new Error("THREE.Interpolant: Call to abstract method.");
	}
	intervalChanged_() {}
}, nu = class extends ni {
	constructor(e, t, r, i) {
		super(e, t, r, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
			endingStart: va,
			endingEnd: va
		};
	}
	intervalChanged_(e, t, r) {
		const i = this.parameterPositions;
		let s = e - 2, n = e + 1, a = i[s], o = i[n];
		if (a === void 0) switch (this.getSettings_().endingStart) {
			case Ma:
				s = e, a = 2 * t - r;
				break;
			case xa:
				s = i.length - 2, a = t + i[s] - i[s + 1];
				break;
			default: s = e, a = r;
		}
		if (o === void 0) switch (this.getSettings_().endingEnd) {
			case Ma:
				n = e, o = 2 * r - t;
				break;
			case xa:
				n = 1, o = r + i[1] - i[0];
				break;
			default: n = e - 1, o = t;
		}
		const h = (r - t) * .5, c = this.valueSize;
		this._weightPrev = h / (t - a), this._weightNext = h / (o - r), this._offsetPrev = s * c, this._offsetNext = n * c;
	}
	interpolate_(e, t, r, i) {
		const s = this.resultBuffer, n = this.sampleValues, a = this.valueSize, o = e * a, h = o - a, c = this._offsetPrev, u = this._offsetNext, l = this._weightPrev, f = this._weightNext, d = (r - t) / (i - t), m = d * d, y = m * d, p = -l * y + 2 * l * m - l * d, g = (1 + l) * y + (-1.5 - 2 * l) * m + (-.5 + l) * d + 1, _ = (-1 - f) * y + (1.5 + f) * m + .5 * d, M = f * y - f * m;
		for (let b = 0; b !== a; ++b) s[b] = p * n[c + b] + g * n[h + b] + _ * n[o + b] + M * n[u + b];
		return s;
	}
}, au = class extends ni {
	constructor(e, t, r, i) {
		super(e, t, r, i);
	}
	interpolate_(e, t, r, i) {
		const s = this.resultBuffer, n = this.sampleValues, a = this.valueSize, o = e * a, h = o - a, c = (r - t) / (i - t), u = 1 - c;
		for (let l = 0; l !== a; ++l) s[l] = n[h + l] * u + n[o + l] * c;
		return s;
	}
}, ou = class extends ni {
	constructor(e, t, r, i) {
		super(e, t, r, i);
	}
	interpolate_(e) {
		return this.copySampleValue_(e - 1);
	}
}, hu = class extends ni {
	interpolate_(e, t, r, i) {
		const s = this.resultBuffer, n = this.sampleValues, a = this.valueSize, o = e * a, h = o - a, c = this.inTangents, u = this.outTangents;
		if (!c || !u) {
			const d = (r - t) / (i - t), m = 1 - d;
			for (let y = 0; y !== a; ++y) s[y] = n[h + y] * m + n[o + y] * d;
			return s;
		}
		const l = a * 2, f = e - 1;
		for (let d = 0; d !== a; ++d) {
			const m = n[h + d], y = n[o + d], p = f * l + d * 2, g = u[p], _ = u[p + 1], M = e * l + d * 2, b = c[M], w = c[M + 1], E = lu(r, t, g, b, i);
			s[d] = nh(E, m, _, w, y);
		}
		return s;
	}
};
function nh(e, t, r, i, s) {
	const n = 1 - e;
	return n * n * n * t + 3 * n * n * e * r + 3 * n * e * e * i + e * e * e * s;
}
function cu(e, t, r, i, s) {
	const n = 1 - e;
	return 3 * n * n * (r - t) + 6 * n * e * (i - r) + 3 * e * e * (s - i);
}
function lu(e, t, r, i, s) {
	let n = (e - t) / (s - t);
	for (let a = 0; a < 8; a++) {
		const o = nh(n, t, r, i, s) - e;
		if (Math.abs(o) < 1e-10) break;
		const h = cu(n, t, r, i, s);
		if (Math.abs(h) < 1e-10) break;
		n = Math.max(0, Math.min(1, n - o / h));
	}
	return n;
}
var fe = class {
	constructor(e, t, r, i) {
		if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
		if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
		this.name = e, this.times = ir(t, this.TimeBufferType), this.values = ir(r, this.ValueBufferType), this.setInterpolation(i || this.DefaultInterpolation);
	}
	static toJSON(e) {
		const t = e.constructor;
		let r;
		if (t.toJSON !== this.toJSON) r = t.toJSON(e);
		else {
			r = {
				name: e.name,
				times: ir(e.times, Array),
				values: ir(e.values, Array)
			};
			const i = e.getInterpolation();
			i !== e.DefaultInterpolation && (r.interpolation = i), ks(e.settings) && (r.settings = {
				inTangents: ir(e.settings.inTangents, Array),
				outTangents: ir(e.settings.outTangents, Array)
			});
		}
		return r.type = e.ValueTypeName, r;
	}
	InterpolantFactoryMethodDiscrete(e) {
		return new ou(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodLinear(e) {
		return new au(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodSmooth(e) {
		return new nu(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodBezier(e) {
		const t = new hu(this.times, this.values, this.getValueSize(), e);
		return this.settings && (t.inTangents = this.settings.inTangents, t.outTangents = this.settings.outTangents), t;
	}
	setInterpolation(e) {
		let t;
		switch (e) {
			case ts:
				t = this.InterpolantFactoryMethodDiscrete;
				break;
			case ln:
				t = this.InterpolantFactoryMethodLinear;
				break;
			case Rs:
				t = this.InterpolantFactoryMethodSmooth;
				break;
			case _a: t = this.InterpolantFactoryMethodBezier;
		}
		if (t === void 0) {
			const r = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
			if (this.createInterpolant === void 0) if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
			else throw new Error(r);
			return Bt("KeyframeTrack:", r), this;
		}
		return this.createInterpolant = t, this;
	}
	getInterpolation() {
		switch (this.createInterpolant) {
			case this.InterpolantFactoryMethodDiscrete: return ts;
			case this.InterpolantFactoryMethodLinear: return ln;
			case this.InterpolantFactoryMethodSmooth: return Rs;
			case this.InterpolantFactoryMethodBezier: return _a;
		}
	}
	getValueSize() {
		return this.values.length / this.times.length;
	}
	shift(e) {
		if (e !== 0) {
			const t = this.times;
			for (let r = 0, i = t.length; r !== i; ++r) t[r] += e;
		}
		return this;
	}
	scale(e) {
		if (e !== 1) {
			const t = this.times;
			for (let r = 0, i = t.length; r !== i; ++r) t[r] *= e;
			ks(this.settings) && (Ba(this.settings.inTangents, e), Ba(this.settings.outTangents, e));
		}
		return this;
	}
	trim(e, t) {
		const r = this.times, i = r.length;
		let s = 0, n = i - 1;
		for (; s !== i && r[s] < e;) ++s;
		for (; n !== -1 && r[n] > t;) --n;
		if (++n, s !== 0 || n !== i) {
			s >= n && (n = Math.max(n, 1), s = n - 1);
			const a = this.getValueSize();
			this.times = r.slice(s, n), this.values = this.values.slice(s * a, n * a);
		}
		return this;
	}
	validate() {
		let e = !0;
		const t = this.getValueSize();
		t - Math.floor(t) !== 0 && (At("KeyframeTrack: Invalid value size in track.", this), e = !1);
		const r = this.times, i = this.values, s = r.length;
		s === 0 && (At("KeyframeTrack: Track is empty.", this), e = !1);
		let n = null;
		for (let a = 0; a !== s; a++) {
			const o = r[a];
			if (typeof o == "number" && isNaN(o)) {
				At("KeyframeTrack: Time is not a valid number.", this, a, o), e = !1;
				break;
			}
			if (n !== null && n > o) {
				At("KeyframeTrack: Out of order keys.", this, a, o, n), e = !1;
				break;
			}
			n = o;
		}
		if (i !== void 0 && Bl(i)) for (let a = 0, o = i.length; a !== o; ++a) {
			const h = i[a];
			if (isNaN(h)) {
				At("KeyframeTrack: Value is not a valid number.", this, a, h), e = !1;
				break;
			}
		}
		return e;
	}
	optimize() {
		const e = this.times.slice(), t = this.values.slice(), r = this.getValueSize(), i = this.getInterpolation() === Rs, s = e.length - 1;
		let n = 1;
		for (let a = 1; a < s; ++a) {
			let o = !1;
			const h = e[a];
			if (h !== e[a + 1] && (a !== 1 || h !== e[0])) if (i) o = !0;
			else {
				const c = a * r, u = c - r, l = c + r;
				for (let f = 0; f !== r; ++f) {
					const d = t[c + f];
					if (d !== t[u + f] || d !== t[l + f]) {
						o = !0;
						break;
					}
				}
			}
			if (o) {
				if (a !== n) {
					e[n] = e[a];
					const c = a * r, u = n * r;
					for (let l = 0; l !== r; ++l) t[u + l] = t[c + l];
				}
				++n;
			}
		}
		if (s > 0) {
			e[n] = e[s];
			for (let a = s * r, o = n * r, h = 0; h !== r; ++h) t[o + h] = t[a + h];
			++n;
		}
		return n !== e.length ? (this.times = e.slice(0, n), this.values = t.slice(0, n * r)) : (this.times = e, this.values = t), this;
	}
	clone() {
		const e = this.times.slice(), t = this.values.slice(), r = new this.constructor(this.name, e, t);
		return r.createInterpolant = this.createInterpolant, ks(this.settings) && (r.settings = {
			inTangents: this.settings.inTangents.slice(),
			outTangents: this.settings.outTangents.slice()
		}), r;
	}
};
function Ba(e, t) {
	for (let r = 0, i = e.length; r !== i; r += 2) e[r] *= t;
}
fe.prototype.ValueTypeName = "";
fe.prototype.TimeBufferType = Float32Array;
fe.prototype.ValueBufferType = Float32Array;
fe.prototype.DefaultInterpolation = ln;
var ai = class extends fe {
	constructor(e, t, r) {
		super(e, t, r);
	}
};
ai.prototype.ValueTypeName = "bool";
ai.prototype.ValueBufferType = Array;
ai.prototype.DefaultInterpolation = ts;
ai.prototype.InterpolantFactoryMethodLinear = void 0;
ai.prototype.InterpolantFactoryMethodSmooth = void 0;
var uu = class extends fe {
	constructor(e, t, r, i) {
		super(e, t, r, i);
	}
};
uu.prototype.ValueTypeName = "color";
var fu = class extends fe {
	constructor(e, t, r, i) {
		super(e, t, r, i);
	}
};
fu.prototype.ValueTypeName = "number";
var du = class extends ni {
	constructor(e, t, r, i) {
		super(e, t, r, i);
	}
	interpolate_(e, t, r, i) {
		const s = this.resultBuffer, n = this.sampleValues, a = this.valueSize, o = (r - t) / (i - t);
		let h = e * a;
		for (let c = h + a; h !== c; h += 4) wr.slerpFlat(s, 0, n, h - a, n, h, o);
		return s;
	}
}, ah = class extends fe {
	constructor(e, t, r, i) {
		super(e, t, r, i);
	}
	InterpolantFactoryMethodLinear(e) {
		return new du(this.times, this.values, this.getValueSize(), e);
	}
};
ah.prototype.ValueTypeName = "quaternion";
ah.prototype.InterpolantFactoryMethodSmooth = void 0;
var oi = class extends fe {
	constructor(e, t, r) {
		super(e, t, r);
	}
};
oi.prototype.ValueTypeName = "string";
oi.prototype.ValueBufferType = Array;
oi.prototype.DefaultInterpolation = ts;
oi.prototype.InterpolantFactoryMethodLinear = void 0;
oi.prototype.InterpolantFactoryMethodSmooth = void 0;
var mu = class extends fe {
	constructor(e, t, r, i) {
		super(e, t, r, i);
	}
};
mu.prototype.ValueTypeName = "vector";
var yu = class {
	constructor(e, t, r) {
		const i = this;
		let s = !1, n = 0, a = 0, o;
		const h = [];
		this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = r, this._abortController = null, this.itemStart = function(c) {
			a++, s === !1 && i.onStart !== void 0 && i.onStart(c, n, a), s = !0;
		}, this.itemEnd = function(c) {
			n++, i.onProgress !== void 0 && i.onProgress(c, n, a), n === a && (s = !1, i.onLoad !== void 0 && i.onLoad());
		}, this.itemError = function(c) {
			i.onError !== void 0 && i.onError(c);
		}, this.resolveURL = function(c) {
			return c = c.normalize("NFC"), o ? o(c) : c;
		}, this.setURLModifier = function(c) {
			return o = c, this;
		}, this.addHandler = function(c, u) {
			return h.push(c, u), this;
		}, this.removeHandler = function(c) {
			const u = h.indexOf(c);
			return u !== -1 && h.splice(u, 2), this;
		}, this.getHandler = function(c) {
			for (let u = 0, l = h.length; u < l; u += 2) {
				const f = h[u], d = h[u + 1];
				if (f.global && (f.lastIndex = 0), f.test(c)) return d;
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
const gu = new yu();
var pu = class {
	constructor(e) {
		this.manager = e !== void 0 ? e : gu, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {}, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
	}
	load() {}
	loadAsync(e, t) {
		const r = this;
		return new Promise(function(i, s) {
			r.load(e, i, t, s);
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
pu.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const _u = "\\[\\]\\.:\\/", vu = /* @__PURE__ */ new RegExp("[\\[\\]\\.:\\/]", "g"), Cn = "[^\\[\\]\\.:\\/]", Mu = "[^" + _u.replace("\\.", "") + "]", xu = /((?:WC+[\/:])*)/.source.replace("WC", Cn), bu = /(WCOD+)?/.source.replace("WCOD", Mu), Eu = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Cn), wu = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", Cn), Su = new RegExp("^" + xu + bu + Eu + wu + "$"), Au = [
	"material",
	"materials",
	"bones",
	"map"
];
var Tu = class {
	constructor(e, t, r) {
		const i = r || St.parseTrackName(t);
		this._targetGroup = e, this._bindings = e.subscribe_(t, i);
	}
	getValue(e, t) {
		this.bind();
		const r = this._targetGroup.nCachedObjects_, i = this._bindings[r];
		i !== void 0 && i.getValue(e, t);
	}
	setValue(e, t) {
		const r = this._bindings;
		for (let i = this._targetGroup.nCachedObjects_, s = r.length; i !== s; ++i) r[i].setValue(e, t);
	}
	bind() {
		const e = this._bindings;
		for (let t = this._targetGroup.nCachedObjects_, r = e.length; t !== r; ++t) e[t].bind();
	}
	unbind() {
		const e = this._bindings;
		for (let t = this._targetGroup.nCachedObjects_, r = e.length; t !== r; ++t) e[t].unbind();
	}
}, St = class or {
	constructor(t, r, i) {
		this.path = r, this.parsedPath = i || or.parseTrackName(r), this.node = or.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
	}
	static create(t, r, i) {
		return t && t.isAnimationObjectGroup ? new or.Composite(t, r, i) : new or(t, r, i);
	}
	static sanitizeNodeName(t) {
		return t.replace(/\s/g, "_").replace(vu, "");
	}
	static parseTrackName(t) {
		const r = Su.exec(t);
		if (r === null) throw new Error("THREE.PropertyBinding: Cannot parse trackName: " + t);
		const i = {
			nodeName: r[2],
			objectName: r[3],
			objectIndex: r[4],
			propertyName: r[5],
			propertyIndex: r[6]
		}, s = i.nodeName && i.nodeName.lastIndexOf(".");
		if (s !== void 0 && s !== -1) {
			const n = i.nodeName.substring(s + 1);
			Au.indexOf(n) !== -1 && (i.nodeName = i.nodeName.substring(0, s), i.objectName = n);
		}
		if (i.propertyName === null || i.propertyName.length === 0) throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + t);
		return i;
	}
	static findNode(t, r) {
		if (r === void 0 || r === "" || r === "." || r === -1 || r === t.name || r === t.uuid) return t;
		if (t.skeleton) {
			const i = t.skeleton.getBoneByName(r);
			if (i !== void 0) return i;
		}
		if (t.children) {
			const i = function(n) {
				for (let a = 0; a < n.length; a++) {
					const o = n[a];
					if (o.name === r || o.uuid === r) return o;
					const h = i(o.children);
					if (h) return h;
				}
				return null;
			}, s = i(t.children);
			if (s) return s;
		}
		return null;
	}
	_getValue_unavailable() {}
	_setValue_unavailable() {}
	_getValue_direct(t, r) {
		t[r] = this.targetObject[this.propertyName];
	}
	_getValue_array(t, r) {
		const i = this.resolvedProperty;
		for (let s = 0, n = i.length; s !== n; ++s) t[r++] = i[s];
	}
	_getValue_arrayElement(t, r) {
		t[r] = this.resolvedProperty[this.propertyIndex];
	}
	_getValue_toArray(t, r) {
		this.resolvedProperty.toArray(t, r);
	}
	_setValue_direct(t, r) {
		this.targetObject[this.propertyName] = t[r];
	}
	_setValue_direct_setNeedsUpdate(t, r) {
		this.targetObject[this.propertyName] = t[r], this.targetObject.needsUpdate = !0;
	}
	_setValue_direct_setMatrixWorldNeedsUpdate(t, r) {
		this.targetObject[this.propertyName] = t[r], this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_array(t, r) {
		const i = this.resolvedProperty;
		for (let s = 0, n = i.length; s !== n; ++s) i[s] = t[r++];
	}
	_setValue_array_setNeedsUpdate(t, r) {
		const i = this.resolvedProperty;
		for (let s = 0, n = i.length; s !== n; ++s) i[s] = t[r++];
		this.targetObject.needsUpdate = !0;
	}
	_setValue_array_setMatrixWorldNeedsUpdate(t, r) {
		const i = this.resolvedProperty;
		for (let s = 0, n = i.length; s !== n; ++s) i[s] = t[r++];
		this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_arrayElement(t, r) {
		this.resolvedProperty[this.propertyIndex] = t[r];
	}
	_setValue_arrayElement_setNeedsUpdate(t, r) {
		this.resolvedProperty[this.propertyIndex] = t[r], this.targetObject.needsUpdate = !0;
	}
	_setValue_arrayElement_setMatrixWorldNeedsUpdate(t, r) {
		this.resolvedProperty[this.propertyIndex] = t[r], this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_fromArray(t, r) {
		this.resolvedProperty.fromArray(t, r);
	}
	_setValue_fromArray_setNeedsUpdate(t, r) {
		this.resolvedProperty.fromArray(t, r), this.targetObject.needsUpdate = !0;
	}
	_setValue_fromArray_setMatrixWorldNeedsUpdate(t, r) {
		this.resolvedProperty.fromArray(t, r), this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_getValue_unbound(t, r) {
		this.bind(), this.getValue(t, r);
	}
	_setValue_unbound(t, r) {
		this.bind(), this.setValue(t, r);
	}
	bind() {
		let t = this.node;
		const r = this.parsedPath, i = r.objectName, s = r.propertyName;
		let n = r.propertyIndex;
		if (t || (t = or.findNode(this.rootNode, r.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) {
			Bt("PropertyBinding: No target node found for track: " + this.path + ".");
			return;
		}
		if (i) {
			let c = r.objectIndex;
			switch (i) {
				case "materials":
					if (!t.material) {
						At("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!t.material.materials) {
						At("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
						return;
					}
					t = t.material.materials;
					break;
				case "bones":
					if (!t.skeleton) {
						At("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
						return;
					}
					t = t.skeleton.bones;
					for (let u = 0; u < t.length; u++) if (t[u].name === c) {
						c = u;
						break;
					}
					break;
				case "map":
					if ("map" in t) {
						t = t.map;
						break;
					}
					if (!t.material) {
						At("PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!t.material.map) {
						At("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
						return;
					}
					t = t.material.map;
					break;
				default:
					if (t[i] === void 0) {
						At("PropertyBinding: Can not bind to objectName of node undefined.", this);
						return;
					}
					t = t[i];
			}
			if (c !== void 0) {
				if (t[c] === void 0) {
					At("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
					return;
				}
				t = t[c];
			}
		}
		const a = t[s];
		if (a === void 0) {
			At("PropertyBinding: Trying to update property for track: " + r.nodeName + "." + s + " but it wasn't found.", t);
			return;
		}
		let o = this.Versioning.None;
		this.targetObject = t, t.isMaterial === !0 ? o = this.Versioning.NeedsUpdate : t.isObject3D === !0 && (o = this.Versioning.MatrixWorldNeedsUpdate);
		let h = this.BindingType.Direct;
		if (n !== void 0) {
			if (s === "morphTargetInfluences") {
				if (!t.geometry) {
					At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
					return;
				}
				if (!t.geometry.morphAttributes) {
					At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
					return;
				}
				t.morphTargetDictionary[n] !== void 0 && (n = t.morphTargetDictionary[n]);
			}
			h = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = n;
		} else a.fromArray !== void 0 && a.toArray !== void 0 ? (h = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (h = this.BindingType.EntireArray, this.resolvedProperty = a) : this.propertyName = s;
		this.getValue = this.GetterByBindingType[h], this.setValue = this.SetterByBindingTypeAndVersioning[h][o];
	}
	unbind() {
		this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
	}
};
St.Composite = Tu;
St.prototype.BindingType = {
	Direct: 0,
	EntireArray: 1,
	ArrayElement: 2,
	HasFromToArray: 3
};
St.prototype.Versioning = {
	None: 0,
	NeedsUpdate: 1,
	MatrixWorldNeedsUpdate: 2
};
St.prototype.GetterByBindingType = [
	St.prototype._getValue_direct,
	St.prototype._getValue_array,
	St.prototype._getValue_arrayElement,
	St.prototype._getValue_toArray
];
St.prototype.SetterByBindingTypeAndVersioning = [
	[
		St.prototype._setValue_direct,
		St.prototype._setValue_direct_setNeedsUpdate,
		St.prototype._setValue_direct_setMatrixWorldNeedsUpdate
	],
	[
		St.prototype._setValue_array,
		St.prototype._setValue_array_setNeedsUpdate,
		St.prototype._setValue_array_setMatrixWorldNeedsUpdate
	],
	[
		St.prototype._setValue_arrayElement,
		St.prototype._setValue_arrayElement_setNeedsUpdate,
		St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
	],
	[
		St.prototype._setValue_fromArray,
		St.prototype._setValue_fromArray_setNeedsUpdate,
		St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
	]
];
(class oh {
	static {
		oh.prototype.isMatrix2 = !0;
	}
	constructor(t, r, i, s) {
		this.elements = [
			1,
			0,
			0,
			1
		], t !== void 0 && this.set(t, r, i, s);
	}
	identity() {
		return this.set(1, 0, 0, 1), this;
	}
	fromArray(t, r = 0) {
		for (let i = 0; i < 4; i++) this.elements[i] = t[i + r];
		return this;
	}
	set(t, r, i, s) {
		const n = this.elements;
		return n[0] = t, n[2] = r, n[1] = i, n[3] = s, this;
	}
});
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "186" } }));
typeof window < "u" && (window.__THREE__ ? Bt("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "186");
function Pu(e) {
	e("EPSG:4326", "+title=WGS 84 (long/lat) +proj=longlat +ellps=WGS84 +datum=WGS84 +units=degrees"), e("EPSG:4269", "+title=NAD83 (long/lat) +proj=longlat +a=6378137.0 +b=6356752.31414036 +ellps=GRS80 +datum=NAD83 +units=degrees"), e("EPSG:3857", "+title=WGS 84 / Pseudo-Mercator +proj=merc +a=6378137 +b=6378137 +lat_ts=0.0 +lon_0=0.0 +x_0=0.0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +no_defs");
	for (var t = 1; t <= 60; ++t) e("EPSG:" + (32600 + t), "+proj=utm +zone=" + t + " +datum=WGS84 +units=m"), e("EPSG:" + (32700 + t), "+proj=utm +zone=" + t + " +south +datum=WGS84 +units=m");
	e.WGS84 = e["EPSG:4326"], e["EPSG:3785"] = e["EPSG:3857"], e.GOOGLE = e["EPSG:3857"], e["EPSG:900913"] = e["EPSG:3857"], e["EPSG:102113"] = e["EPSG:3857"];
}
var La = 6378137, Ru = 6356752.314, Fa = .0066943799901413165, Hr = 484813681109536e-20, k = Math.PI / 2, Nu = .16666666666666666, Iu = .04722222222222222, Cu = .022156084656084655, hh = 1e-10, It = .017453292519943295, Mr = 57.29577951308232, ut = Math.PI / 4, Qr = Math.PI * 2, Nt = 3.14159265359, $t = {};
$t.greenwich = 0;
$t.lisbon = -9.131906111111;
$t.paris = 2.337229166667;
$t.bogota = -74.080916666667;
$t.madrid = -3.687938888889;
$t.rome = 12.452333333333;
$t.bern = 7.439583333333;
$t.jakarta = 106.807719444444;
$t.ferro = -17.666666666667;
$t.brussels = 4.367975;
$t.stockholm = 18.058277777778;
$t.athens = 23.7163375;
$t.oslo = 10.722916666667;
var Ou = {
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
}, Da = /[\s_\-\/\(\)]/g;
function Ge(e, t) {
	if (e[t]) return e[t];
	for (var r = Object.keys(e), i = t.toLowerCase().replace(Da, ""), s = -1, n, a; ++s < r.length;) if (n = r[s], a = n.toLowerCase().replace(Da, ""), a === i) return e[n];
}
function mn(e) {
	var t = {}, r = e.split("+").map(function(o) {
		return o.trim();
	}).filter(function(o) {
		return o;
	}).reduce(function(o, h) {
		var c = h.split("=");
		return c.push(!0), o[c[0].toLowerCase()] = c[1], o;
	}, {}), i, s, n, a = {
		proj: "projName",
		datum: "datumCode",
		rf: function(o) {
			t.rf = parseFloat(o);
		},
		lat_0: function(o) {
			t.lat0 = o * It;
		},
		lat_1: function(o) {
			t.lat1 = o * It;
		},
		lat_2: function(o) {
			t.lat2 = o * It;
		},
		lat_ts: function(o) {
			t.lat_ts = o * It;
		},
		lon_0: function(o) {
			t.long0 = o * It;
		},
		lon_1: function(o) {
			t.long1 = o * It;
		},
		lon_2: function(o) {
			t.long2 = o * It;
		},
		alpha: function(o) {
			t.alpha = parseFloat(o) * It;
		},
		gamma: function(o) {
			t.rectified_grid_angle = parseFloat(o) * It;
		},
		lonc: function(o) {
			t.longc = o * It;
		},
		x_0: function(o) {
			t.x0 = parseFloat(o);
		},
		y_0: function(o) {
			t.y0 = parseFloat(o);
		},
		k_0: function(o) {
			t.k0 = parseFloat(o);
		},
		k: function(o) {
			t.k0 = parseFloat(o);
		},
		a: function(o) {
			t.a = parseFloat(o);
		},
		b: function(o) {
			t.b = parseFloat(o);
		},
		r: function(o) {
			t.a = t.b = parseFloat(o);
		},
		r_a: function() {
			t.R_A = !0;
		},
		zone: function(o) {
			t.zone = parseInt(o, 10);
		},
		south: function() {
			t.utmSouth = !0;
		},
		towgs84: function(o) {
			t.datum_params = o.split(",").map(function(h) {
				return parseFloat(h);
			});
		},
		to_meter: function(o) {
			t.to_meter = parseFloat(o);
		},
		units: function(o) {
			t.units = o;
			var h = Ge(Ou, o);
			h && (t.to_meter = h.to_meter);
		},
		from_greenwich: function(o) {
			t.from_greenwich = o * It;
		},
		pm: function(o) {
			t.from_greenwich = (Ge($t, o) || parseFloat(o)) * It;
		},
		nadgrids: function(o) {
			o === "@null" ? t.datumCode = "none" : t.nadgrids = o;
		},
		axis: function(o) {
			var h = "ewnsud";
			o.length === 3 && h.indexOf(o.substr(0, 1)) !== -1 && h.indexOf(o.substr(1, 1)) !== -1 && h.indexOf(o.substr(2, 1)) !== -1 && (t.axis = o);
		},
		approx: function() {
			t.approx = !0;
		}
	};
	for (i in r) s = r[i], i in a ? (n = a[i], typeof n == "function" ? n(s) : t[n] = s) : t[i] = s;
	return typeof t.datumCode == "string" && t.datumCode !== "WGS84" && (t.datumCode = t.datumCode.toLowerCase()), t;
}
var ch = class {
	static getId(e) {
		const t = e.find((r) => Array.isArray(r) && r[0] === "ID");
		return t && t.length >= 3 ? {
			authority: t[1],
			code: parseInt(t[2], 10)
		} : null;
	}
	static convertUnit(e, t = "unit") {
		if (!e || e.length < 3) return {
			type: t,
			name: "unknown",
			conversion_factor: null
		};
		const r = e[1], i = parseFloat(e[2]) || null, s = e.find((n) => Array.isArray(n) && n[0] === "ID");
		return {
			type: t,
			name: r,
			conversion_factor: i,
			id: s ? {
				authority: s[1],
				code: parseInt(s[2], 10)
			} : null
		};
	}
	static convertAxis(e) {
		const t = e[1] || "Unknown";
		let r;
		const i = t.match(/^\((.)\)$/);
		if (i) {
			const h = i[1].toUpperCase();
			if (h === "E") r = "east";
			else if (h === "N") r = "north";
			else if (h === "U") r = "up";
			else throw new Error(`Unknown axis abbreviation: ${h}`);
		} else r = e[2] ? e[2].toLowerCase() : "unknown";
		const s = e.find((h) => Array.isArray(h) && h[0] === "ORDER"), n = s ? parseInt(s[1], 10) : null, a = e.find((h) => Array.isArray(h) && (h[0] === "LENGTHUNIT" || h[0] === "ANGLEUNIT" || h[0] === "SCALEUNIT")), o = this.convertUnit(a);
		return {
			name: t,
			direction: r,
			unit: o,
			order: n
		};
	}
	static extractAxes(e) {
		return e.filter((t) => Array.isArray(t) && t[0] === "AXIS").map((t) => this.convertAxis(t)).sort((t, r) => (t.order || 0) - (r.order || 0));
	}
	static convert(e, t = {}) {
		switch (e[0]) {
			case "PROJCRS":
				t.type = "ProjectedCRS", t.name = e[1], t.base_crs = e.find((l) => Array.isArray(l) && l[0] === "BASEGEOGCRS") ? this.convert(e.find((l) => Array.isArray(l) && l[0] === "BASEGEOGCRS")) : null, t.conversion = e.find((l) => Array.isArray(l) && l[0] === "CONVERSION") ? this.convert(e.find((l) => Array.isArray(l) && l[0] === "CONVERSION")) : null;
				const r = e.find((l) => Array.isArray(l) && l[0] === "CS");
				r && (t.coordinate_system = {
					type: r[1],
					axis: this.extractAxes(e)
				});
				const i = e.find((l) => Array.isArray(l) && l[0] === "LENGTHUNIT");
				if (i) {
					const l = this.convertUnit(i);
					t.coordinate_system.unit = l;
				}
				t.id = this.getId(e);
				break;
			case "BASEGEOGCRS":
			case "GEOGCRS":
				t.type = "GeographicCRS", t.name = e[1];
				const s = e.find((l) => Array.isArray(l) && (l[0] === "DATUM" || l[0] === "ENSEMBLE"));
				if (s) {
					const l = this.convert(s);
					s[0] === "ENSEMBLE" ? t.datum_ensemble = l : t.datum = l;
					const f = e.find((d) => Array.isArray(d) && d[0] === "PRIMEM");
					f && f[1] !== "Greenwich" && (l.prime_meridian = {
						name: f[1],
						longitude: parseFloat(f[2])
					});
				}
				t.coordinate_system = {
					type: "ellipsoidal",
					axis: this.extractAxes(e)
				}, t.id = this.getId(e);
				break;
			case "DATUM":
				t.type = "GeodeticReferenceFrame", t.name = e[1], t.ellipsoid = e.find((l) => Array.isArray(l) && l[0] === "ELLIPSOID") ? this.convert(e.find((l) => Array.isArray(l) && l[0] === "ELLIPSOID")) : null;
				break;
			case "ENSEMBLE":
				t.type = "DatumEnsemble", t.name = e[1], t.members = e.filter((l) => Array.isArray(l) && l[0] === "MEMBER").map((l) => ({
					type: "DatumEnsembleMember",
					name: l[1],
					id: this.getId(l)
				}));
				const n = e.find((l) => Array.isArray(l) && l[0] === "ENSEMBLEACCURACY");
				n && (t.accuracy = parseFloat(n[1]));
				const a = e.find((l) => Array.isArray(l) && l[0] === "ELLIPSOID");
				a && (t.ellipsoid = this.convert(a)), t.id = this.getId(e);
				break;
			case "ELLIPSOID":
				t.type = "Ellipsoid", t.name = e[1], t.semi_major_axis = parseFloat(e[2]), t.inverse_flattening = parseFloat(e[3]), e.find((l) => Array.isArray(l) && l[0] === "LENGTHUNIT") && this.convert(e.find((l) => Array.isArray(l) && l[0] === "LENGTHUNIT"), t);
				break;
			case "CONVERSION":
				t.type = "Conversion", t.name = e[1], t.method = e.find((l) => Array.isArray(l) && l[0] === "METHOD") ? this.convert(e.find((l) => Array.isArray(l) && l[0] === "METHOD")) : null, t.parameters = e.filter((l) => Array.isArray(l) && l[0] === "PARAMETER").map((l) => this.convert(l));
				break;
			case "METHOD":
				t.type = "Method", t.name = e[1], t.id = this.getId(e);
				break;
			case "PARAMETER":
				t.type = "Parameter", t.name = e[1], t.value = parseFloat(e[2]), t.unit = this.convertUnit(e.find((l) => Array.isArray(l) && (l[0] === "LENGTHUNIT" || l[0] === "ANGLEUNIT" || l[0] === "SCALEUNIT"))), t.id = this.getId(e);
				break;
			case "BOUNDCRS":
				t.type = "BoundCRS";
				const o = e.find((l) => Array.isArray(l) && l[0] === "SOURCECRS");
				if (o) {
					const l = o.find((f) => Array.isArray(f));
					t.source_crs = l ? this.convert(l) : null;
				}
				const h = e.find((l) => Array.isArray(l) && l[0] === "TARGETCRS");
				if (h) {
					const l = h.find((f) => Array.isArray(f));
					t.target_crs = l ? this.convert(l) : null;
				}
				const c = e.find((l) => Array.isArray(l) && l[0] === "ABRIDGEDTRANSFORMATION");
				c ? t.transformation = this.convert(c) : t.transformation = null;
				break;
			case "ABRIDGEDTRANSFORMATION":
				if (t.type = "Transformation", t.name = e[1], t.method = e.find((l) => Array.isArray(l) && l[0] === "METHOD") ? this.convert(e.find((l) => Array.isArray(l) && l[0] === "METHOD")) : null, t.parameters = e.filter((l) => Array.isArray(l) && (l[0] === "PARAMETER" || l[0] === "PARAMETERFILE")).map((l) => {
					if (l[0] === "PARAMETER") return this.convert(l);
					if (l[0] === "PARAMETERFILE") return {
						name: l[1],
						value: l[2],
						id: {
							authority: "EPSG",
							code: 8656
						}
					};
				}), t.parameters.length === 7) {
					const l = t.parameters[6];
					l.name === "Scale difference" && (l.value = Math.round((l.value - 1) * 1e12) / 1e6);
				}
				t.id = this.getId(e);
				break;
			case "AXIS":
				t.coordinate_system || (t.coordinate_system = {
					type: "unspecified",
					axis: []
				}), t.coordinate_system.axis.push(this.convertAxis(e));
				break;
			case "LENGTHUNIT":
				const u = this.convertUnit(e, "LinearUnit");
				t.coordinate_system && t.coordinate_system.axis && t.coordinate_system.axis.forEach((l) => {
					l.unit || (l.unit = u);
				}), u.conversion_factor && u.conversion_factor !== 1 && t.semi_major_axis && (t.semi_major_axis = {
					value: t.semi_major_axis,
					unit: u
				});
				break;
			default: t.keyword = e[0];
		}
		return t;
	}
}, Gu = class extends ch {
	static convert(e, t = {}) {
		return super.convert(e, t), t.coordinate_system && t.coordinate_system.subtype === "Cartesian" && delete t.coordinate_system, t.usage && delete t.usage, t;
	}
}, zu = class extends ch {
	static convert(e, t = {}) {
		super.convert(e, t);
		const r = e.find((s) => Array.isArray(s) && s[0] === "CS");
		r && (t.coordinate_system = {
			subtype: r[1],
			axis: this.extractAxes(e)
		});
		const i = e.find((s) => Array.isArray(s) && s[0] === "USAGE");
		if (i) {
			const s = i.find((o) => Array.isArray(o) && o[0] === "SCOPE"), n = i.find((o) => Array.isArray(o) && o[0] === "AREA"), a = i.find((o) => Array.isArray(o) && o[0] === "BBOX");
			t.usage = {}, s && (t.usage.scope = s[1]), n && (t.usage.area = n[1]), a && (t.usage.bbox = a.slice(1));
		}
		return t;
	}
};
function Bu(e) {
	return e.find((t) => Array.isArray(t) && t[0] === "USAGE") ? "2019" : (e.find((t) => Array.isArray(t) && t[0] === "CS") || e[0] === "BOUNDCRS" || e[0] === "PROJCRS" || e[0], "2015");
}
function Lu(e) {
	return (Bu(e) === "2019" ? zu : Gu).convert(e);
}
function Fu(e) {
	const t = e.toUpperCase();
	return t.includes("PROJCRS") || t.includes("GEOGCRS") || t.includes("BOUNDCRS") || t.includes("VERTCRS") || t.includes("LENGTHUNIT") || t.includes("ANGLEUNIT") || t.includes("SCALEUNIT") ? "WKT2" : (t.includes("PROJCS") || t.includes("GEOGCS") || t.includes("LOCAL_CS") || t.includes("VERT_CS") || t.includes("UNIT"), "WKT1");
}
var Du = qu, ti = 1, lh = 2, uh = 3, rs = 4, fh = 5, On = -1, Uu = /\s/, ku = /[A-Za-z]/, Vu = /[A-Za-z84_]/, gs = /[,\]]/, dh = /[\d\.E\-\+]/;
function pe(e) {
	if (typeof e != "string") throw new Error("not a string");
	this.text = e.trim(), this.level = 0, this.place = 0, this.root = null, this.stack = [], this.currentObject = null, this.state = ti;
}
pe.prototype.readCharicter = function() {
	var e = this.text[this.place++];
	if (this.state !== rs) for (; Uu.test(e);) {
		if (this.place >= this.text.length) return;
		e = this.text[this.place++];
	}
	switch (this.state) {
		case ti: return this.neutral(e);
		case lh: return this.keyword(e);
		case rs: return this.quoted(e);
		case fh: return this.afterquote(e);
		case uh: return this.number(e);
		case On: return;
	}
};
pe.prototype.afterquote = function(e) {
	if (e === "\"") {
		this.word += "\"", this.state = rs;
		return;
	}
	if (gs.test(e)) {
		this.word = this.word.trim(), this.afterItem(e);
		return;
	}
	throw new Error(`havn't handled "` + e + "\" in afterquote yet, index " + this.place);
};
pe.prototype.afterItem = function(e) {
	if (e === ",") {
		this.word !== null && this.currentObject.push(this.word), this.word = null, this.state = ti;
		return;
	}
	if (e === "]") {
		this.level--, this.word !== null && (this.currentObject.push(this.word), this.word = null), this.state = ti, this.currentObject = this.stack.pop(), this.currentObject || (this.state = On);
		return;
	}
};
pe.prototype.number = function(e) {
	if (dh.test(e)) {
		this.word += e;
		return;
	}
	if (gs.test(e)) {
		this.word = parseFloat(this.word), this.afterItem(e);
		return;
	}
	throw new Error(`havn't handled "` + e + "\" in number yet, index " + this.place);
};
pe.prototype.quoted = function(e) {
	if (e === "\"") {
		this.state = fh;
		return;
	}
	this.word += e;
};
pe.prototype.keyword = function(e) {
	if (Vu.test(e)) {
		this.word += e;
		return;
	}
	if (e === "[") {
		var t = [];
		t.push(this.word), this.level++, this.root === null ? this.root = t : this.currentObject.push(t), this.stack.push(this.currentObject), this.currentObject = t, this.state = ti;
		return;
	}
	if (gs.test(e)) {
		this.afterItem(e);
		return;
	}
	throw new Error(`havn't handled "` + e + "\" in keyword yet, index " + this.place);
};
pe.prototype.neutral = function(e) {
	if (ku.test(e)) {
		this.word = e, this.state = lh;
		return;
	}
	if (e === "\"") {
		this.word = "", this.state = rs;
		return;
	}
	if (dh.test(e)) {
		this.word = e, this.state = uh;
		return;
	}
	if (gs.test(e)) {
		this.afterItem(e);
		return;
	}
	throw new Error(`havn't handled "` + e + "\" in neutral yet, index " + this.place);
};
pe.prototype.output = function() {
	for (; this.place < this.text.length;) this.readCharicter();
	if (this.state === On) return this.root;
	throw new Error("unable to parse string \"" + this.text + "\". State is " + this.state);
};
function qu(e) {
	return new pe(e).output();
}
function Vs(e, t, r) {
	Array.isArray(t) && (r.unshift(t), t = null);
	var i = t ? {} : e, s = r.reduce(function(n, a) {
		return cr(a, n), n;
	}, i);
	t && (e[t] = s);
}
function cr(e, t) {
	if (!Array.isArray(e)) {
		t[e] = !0;
		return;
	}
	var r = e.shift();
	if (r === "PARAMETER" && (r = e.shift()), e.length === 1) {
		if (Array.isArray(e[0])) {
			t[r] = {}, cr(e[0], t[r]);
			return;
		}
		t[r] = e[0];
		return;
	}
	if (!e.length) {
		t[r] = !0;
		return;
	}
	if (r === "TOWGS84") {
		t[r] = e;
		return;
	}
	if (r === "AXIS") {
		r in t || (t[r] = []), t[r].push(e);
		return;
	}
	Array.isArray(r) || (t[r] = {});
	var i;
	switch (r) {
		case "UNIT":
		case "PRIMEM":
		case "VERT_DATUM":
			t[r] = {
				name: e[0].toLowerCase(),
				convert: e[1]
			}, e.length === 3 && cr(e[2], t[r]);
			return;
		case "SPHEROID":
		case "ELLIPSOID":
			t[r] = {
				name: e[0],
				a: e[1],
				rf: e[2]
			}, e.length === 4 && cr(e[3], t[r]);
			return;
		case "EDATUM":
		case "ENGINEERINGDATUM":
		case "LOCAL_DATUM":
		case "DATUM":
		case "VERT_CS":
		case "VERTCRS":
		case "VERTICALCRS":
			e[0] = ["name", e[0]], Vs(t, r, e);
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
			e[0] = ["name", e[0]], Vs(t, r, e), t[r].type = r;
			return;
		default:
			for (i = -1; ++i < e.length;) if (!Array.isArray(e[i])) return cr(e, t[r]);
			return Vs(t, r, e);
	}
}
var ju = .017453292519943295;
function ne(e) {
	return e * ju;
}
function mh(e) {
	const t = (e.projName || "").toLowerCase().replace(/_/g, " ");
	!e.long0 && e.longc && (t === "albers conic equal area" || t === "lambert azimuthal equal area") && (e.long0 = e.longc), !e.lat_ts && e.lat1 && (t === "stereographic south pole" || t === "polar stereographic (variant b)") ? (e.lat0 = ne(e.lat1 > 0 ? 90 : -90), e.lat_ts = e.lat1, delete e.lat1) : !e.lat_ts && e.lat0 && (t === "polar stereographic" || t === "polar stereographic (variant a)") && (e.lat_ts = e.lat0, e.lat0 = ne(e.lat0 > 0 ? 90 : -90), delete e.lat1);
}
function Ua(e) {
	let t = {
		units: null,
		to_meter: void 0
	};
	return typeof e == "string" ? (t.units = e.toLowerCase(), t.units === "metre" && (t.units = "meter"), t.units === "meter" && (t.to_meter = 1)) : e && e.name && (t.units = e.name.toLowerCase(), t.units === "metre" && (t.units = "meter"), t.to_meter = e.conversion_factor), t;
}
function ka(e) {
	return typeof e == "object" ? e.value * e.unit.conversion_factor : e;
}
function Va(e, t) {
	e.ellipsoid.radius ? (t.a = e.ellipsoid.radius, t.rf = 0) : (t.a = ka(e.ellipsoid.semi_major_axis), e.ellipsoid.inverse_flattening !== void 0 ? t.rf = e.ellipsoid.inverse_flattening : e.ellipsoid.semi_major_axis !== void 0 && e.ellipsoid.semi_minor_axis !== void 0 && (t.rf = t.a / (t.a - ka(e.ellipsoid.semi_minor_axis))));
}
function is(e, t = {}) {
	return !e || typeof e != "object" ? e : e.type === "BoundCRS" ? (is(e.source_crs, t), e.transformation && (e.transformation.method && e.transformation.method.name === "NTv2" ? t.nadgrids = e.transformation.parameters[0].value : t.datum_params = e.transformation.parameters.map((r) => r.value)), t) : (Object.keys(e).forEach((r) => {
		const i = e[r];
		if (i !== null) switch (r) {
			case "name":
				if (t.srsCode) break;
				t.name = i, t.srsCode = i;
				break;
			case "type":
				i === "GeographicCRS" ? t.projName = "longlat" : i === "ProjectedCRS" && e.conversion && e.conversion.method && (t.projName = e.conversion.method.name);
				break;
			case "datum":
			case "datum_ensemble":
				i.ellipsoid && (t.ellps = i.ellipsoid.name, Va(i, t)), i.prime_meridian && (t.from_greenwich = i.prime_meridian.longitude * Math.PI / 180);
				break;
			case "ellipsoid":
				t.ellps = i.name, Va(i, t);
				break;
			case "prime_meridian":
				t.long0 = (i.longitude || 0) * Math.PI / 180;
				break;
			case "coordinate_system":
				if (i.axis) {
					if (t.axis = i.axis.map((s) => {
						const n = s.direction;
						if (n === "east") return "e";
						if (n === "north") return "n";
						if (n === "west") return "w";
						if (n === "south") return "s";
						throw new Error(`Unknown axis direction: ${n}`);
					}).join("") + "u", i.unit) {
						const { units: s, to_meter: n } = Ua(i.unit);
						t.units = s, t.to_meter = n;
					} else if (i.axis[0] && i.axis[0].unit) {
						const { units: s, to_meter: n } = Ua(i.axis[0].unit);
						t.units = s, t.to_meter = n;
					}
				}
				break;
			case "id":
				i.authority && i.code && (t.title = i.authority + ":" + i.code);
				break;
			case "conversion":
				i.method && i.method.name && (t.projName = i.method.name), i.parameters && i.parameters.forEach((s) => {
					const n = s.name.toLowerCase().replace(/\s+/g, "_"), a = s.value;
					s.unit && s.unit.conversion_factor ? t[n] = a * s.unit.conversion_factor : s.unit === "degree" ? t[n] = a * Math.PI / 180 : t[n] = a;
				});
				break;
			case "unit":
				i.name && (t.units = i.name.toLowerCase(), t.units === "metre" && (t.units = "meter")), i.conversion_factor && (t.to_meter = i.conversion_factor);
				break;
			case "base_crs": is(i, t), t.datumCode = i.id ? i.id.authority + "_" + i.id.code : i.name;
		}
	}), t.latitude_of_false_origin !== void 0 && (t.lat0 = t.latitude_of_false_origin), t.longitude_of_false_origin !== void 0 && (t.long0 = t.longitude_of_false_origin), t.latitude_of_standard_parallel !== void 0 && (t.lat0 = t.latitude_of_standard_parallel, t.lat1 = t.latitude_of_standard_parallel), t.latitude_of_1st_standard_parallel !== void 0 && (t.lat1 = t.latitude_of_1st_standard_parallel), t.latitude_of_2nd_standard_parallel !== void 0 && (t.lat2 = t.latitude_of_2nd_standard_parallel), t.latitude_of_projection_centre !== void 0 && (t.lat0 = t.latitude_of_projection_centre), t.longitude_of_projection_centre !== void 0 && (t.longc = t.longitude_of_projection_centre), t.easting_at_false_origin !== void 0 && (t.x0 = t.easting_at_false_origin), t.northing_at_false_origin !== void 0 && (t.y0 = t.northing_at_false_origin), t.latitude_of_natural_origin !== void 0 && (t.lat0 = t.latitude_of_natural_origin), t.longitude_of_natural_origin !== void 0 && (t.long0 = t.longitude_of_natural_origin), t.longitude_of_origin !== void 0 && (t.long0 = t.longitude_of_origin), t.false_easting !== void 0 && (t.x0 = t.false_easting), t.easting_at_projection_centre && (t.x0 = t.easting_at_projection_centre), t.false_northing !== void 0 && (t.y0 = t.false_northing), t.northing_at_projection_centre && (t.y0 = t.northing_at_projection_centre), t.standard_parallel_1 !== void 0 && (t.lat1 = t.standard_parallel_1), t.standard_parallel_2 !== void 0 && (t.lat2 = t.standard_parallel_2), t.scale_factor_at_natural_origin !== void 0 && (t.k0 = t.scale_factor_at_natural_origin), t.scale_factor_at_projection_centre !== void 0 && (t.k0 = t.scale_factor_at_projection_centre), t.scale_factor_on_pseudo_standard_parallel !== void 0 && (t.k0 = t.scale_factor_on_pseudo_standard_parallel), t.azimuth !== void 0 && (t.alpha = t.azimuth), t.azimuth_at_projection_centre !== void 0 && (t.alpha = t.azimuth_at_projection_centre), t.angle_from_rectified_to_skew_grid && (t.rectified_grid_angle = t.angle_from_rectified_to_skew_grid), mh(t), t);
}
var Hu = [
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
function Wu(e, t) {
	var r = t[0], i = t[1];
	!(r in e) && i in e && (e[r] = e[i], t.length === 3 && (e[r] = t[2](e[r])));
}
function yh(e) {
	for (var t = Object.keys(e), r = 0, i = t.length; r < i; ++r) {
		var s = t[r];
		Hu.indexOf(s) !== -1 && $u(e[s]), typeof e[s] == "object" && yh(e[s]);
	}
}
function $u(e) {
	if (e.AUTHORITY) {
		var t = Object.keys(e.AUTHORITY)[0];
		t && t in e.AUTHORITY && (e.title = t + ":" + e.AUTHORITY[t]);
	}
	if (e.type === "GEOGCS" ? e.projName = "longlat" : e.type === "LOCAL_CS" ? (e.projName = "identity", e.local = !0) : typeof e.PROJECTION == "object" ? e.projName = Object.keys(e.PROJECTION)[0] : e.projName = e.PROJECTION, e.AXIS) {
		for (var r = "", i = 0, s = e.AXIS.length; i < s; ++i) {
			var n = [e.AXIS[i][0].toLowerCase(), e.AXIS[i][1].toLowerCase()];
			n[0].indexOf("north") !== -1 || (n[0] === "y" || n[0] === "lat") && n[1] === "north" ? r += "n" : n[0].indexOf("south") !== -1 || (n[0] === "y" || n[0] === "lat") && n[1] === "south" ? r += "s" : n[0].indexOf("east") !== -1 || (n[0] === "x" || n[0] === "lon") && n[1] === "east" ? r += "e" : (n[0].indexOf("west") !== -1 || (n[0] === "x" || n[0] === "lon") && n[1] === "west") && (r += "w");
		}
		r.length === 2 && (r += "u"), r.length === 3 && (e.axis = r);
	}
	e.UNIT && (e.units = e.UNIT.name.toLowerCase(), e.units === "metre" && (e.units = "meter"), e.UNIT.convert && (e.type === "GEOGCS" ? e.DATUM && e.DATUM.SPHEROID && (e.to_meter = e.UNIT.convert * e.DATUM.SPHEROID.a) : e.to_meter = e.UNIT.convert));
	var a = e.GEOGCS;
	e.type === "GEOGCS" && (a = e), a && (a.DATUM ? e.datumCode = a.DATUM.name.toLowerCase() : e.datumCode = a.name.toLowerCase(), e.datumCode.slice(0, 2) === "d_" && (e.datumCode = e.datumCode.slice(2)), e.datumCode === "new_zealand_1949" && (e.datumCode = "nzgd49"), (e.datumCode === "wgs_1984" || e.datumCode === "world_geodetic_system_1984") && (e.PROJECTION === "Mercator_Auxiliary_Sphere" && (e.sphere = !0), e.datumCode = "wgs84"), e.datumCode === "belge_1972" && (e.datumCode = "rnb72"), a.DATUM && a.DATUM.SPHEROID && (e.ellps = a.DATUM.SPHEROID.name.replace("_19", "").replace(/[Cc]larke\_18/, "clrk"), e.ellps.toLowerCase().slice(0, 13) === "international" && (e.ellps = "intl"), e.a = a.DATUM.SPHEROID.a, e.rf = parseFloat(a.DATUM.SPHEROID.rf, 10)), a.DATUM && a.DATUM.TOWGS84 && (e.datum_params = a.DATUM.TOWGS84), ~e.datumCode.indexOf("osgb_1936") && (e.datumCode = "osgb36"), ~e.datumCode.indexOf("osni_1952") && (e.datumCode = "osni52"), (~e.datumCode.indexOf("tm65") || ~e.datumCode.indexOf("geodetic_datum_of_1965")) && (e.datumCode = "ire65"), e.datumCode === "ch1903+" && (e.datumCode = "ch1903"), ~e.datumCode.indexOf("israel") && (e.datumCode = "isr93")), e.b && !isFinite(e.b) && (e.b = e.a), e.rectified_grid_angle && (e.rectified_grid_angle = ne(e.rectified_grid_angle));
	function o(c) {
		return c * (e.to_meter || 1);
	}
	var h = function(c) {
		return Wu(e, c);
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
			ne
		],
		["longitude_of_center", "Longitude_Of_Center"],
		["longitude_of_center", "Longitude_of_center"],
		[
			"longc",
			"longitude_of_center",
			ne
		],
		[
			"x0",
			"false_easting",
			o
		],
		[
			"y0",
			"false_northing",
			o
		],
		[
			"long0",
			"central_meridian",
			ne
		],
		[
			"lat0",
			"latitude_of_origin",
			ne
		],
		[
			"lat0",
			"standard_parallel_1",
			ne
		],
		[
			"lat1",
			"standard_parallel_1",
			ne
		],
		[
			"lat2",
			"standard_parallel_2",
			ne
		],
		["azimuth", "Azimuth"],
		[
			"alpha",
			"azimuth",
			ne
		],
		["srsCode", "name"]
	].forEach(h), mh(e);
}
function yn(e) {
	if (typeof e == "object") return is(e);
	const t = Fu(e);
	var r = Du(e);
	if (t === "WKT2") return is(Lu(r));
	var i = r[0], s = {};
	return cr(r, s), yh(s), s[i];
}
function Ft(e) {
	var t = this;
	if (arguments.length === 2) {
		var r = arguments[1];
		typeof r == "string" ? r.charAt(0) === "+" ? Ft[e] = mn(arguments[1]) : Ft[e] = yn(arguments[1]) : Ft[e] = r;
	} else if (arguments.length === 1) {
		if (Array.isArray(e)) return e.map(function(i) {
			return Array.isArray(i) ? Ft.apply(t, i) : Ft(i);
		});
		if (typeof e == "string") {
			if (e in Ft) return Ft[e];
		} else "EPSG" in e ? Ft["EPSG:" + e.EPSG] = e : "ESRI" in e ? Ft["ESRI:" + e.ESRI] = e : "IAU2000" in e ? Ft["IAU2000:" + e.IAU2000] = e : console.log(e);
		return;
	}
}
Pu(Ft);
function Yu(e) {
	return typeof e == "string";
}
function Xu(e) {
	return e in Ft;
}
function Ku(e) {
	return e.indexOf("+") !== 0 && e.indexOf("[") !== -1 || typeof e == "object" && !("srsCode" in e);
}
var Zu = [
	"3857",
	"900913",
	"3785",
	"102113"
];
function Ju(e) {
	var t = Ge(e, "authority");
	if (t) {
		var r = Ge(t, "epsg");
		return r && Zu.indexOf(r) > -1;
	}
}
function Qu(e) {
	var t = Ge(e, "extension");
	if (t) return Ge(t, "proj4");
}
function tf(e) {
	return e[0] === "+";
}
function ef(e) {
	if (Yu(e)) {
		if (Xu(e)) return Ft[e];
		if (Ku(e)) {
			var t = yn(e);
			if (Ju(t)) return Ft["EPSG:3857"];
			var r = Qu(t);
			return r ? mn(r) : t;
		}
		if (tf(e)) return mn(e);
	} else return "projName" in e ? e : yn(e);
}
function qa(e, t) {
	e = e || {};
	var r, i;
	if (!t) return e;
	for (i in t) r = t[i], r !== void 0 && (e[i] = r);
	return e;
}
function ue(e, t, r) {
	var i = e * t;
	return r / Math.sqrt(1 - i * i);
}
function hi(e) {
	return e < 0 ? -1 : 1;
}
function W(e) {
	return Math.abs(e) <= 3.14159265359 ? e : e - hi(e) * Qr;
}
function he(e, t, r) {
	var i = e * r, s = .5 * e;
	return i = Math.pow((1 - i) / (1 + i), s), Math.tan(.5 * (k - t)) / i;
}
function ei(e, t) {
	for (var r = .5 * e, i, s, n = k - 2 * Math.atan(t), a = 0; a <= 15; a++) if (i = e * Math.sin(n), s = k - 2 * Math.atan(t * Math.pow((1 - i) / (1 + i), r)) - n, n += s, Math.abs(s) <= 1e-10) return n;
	return -9999;
}
function rf() {
	var e = this.b / this.a;
	this.es = 1 - e * e, "x0" in this || (this.x0 = 0), "y0" in this || (this.y0 = 0), this.e = Math.sqrt(this.es), this.lat_ts ? this.sphere ? this.k0 = Math.cos(this.lat_ts) : this.k0 = ue(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) : this.k0 || (this.k ? this.k0 = this.k : this.k0 = 1);
}
function sf(e) {
	var t = e.x, r = e.y;
	if (r * 57.29577951308232 > 90 && r * 57.29577951308232 < -90 && t * 57.29577951308232 > 180 && t * 57.29577951308232 < -180) return null;
	var i, s;
	if (Math.abs(Math.abs(r) - k) <= 1e-10) return null;
	if (this.sphere) i = this.x0 + this.a * this.k0 * W(t - this.long0), s = this.y0 + this.a * this.k0 * Math.log(Math.tan(ut + .5 * r));
	else {
		var n = Math.sin(r), a = he(this.e, r, n);
		i = this.x0 + this.a * this.k0 * W(t - this.long0), s = this.y0 - this.a * this.k0 * Math.log(a);
	}
	return e.x = i, e.y = s, e;
}
function nf(e) {
	var t = e.x - this.x0, r = e.y - this.y0, i, s;
	if (this.sphere) s = k - 2 * Math.atan(Math.exp(-r / (this.a * this.k0)));
	else {
		var n = Math.exp(-r / (this.a * this.k0));
		if (s = ei(this.e, n), s === -9999) return null;
	}
	return i = W(this.long0 + t / (this.a * this.k0)), e.x = i, e.y = s, e;
}
function hf() {}
function ja(e) {
	return e;
}
var uf = [{
	init: rf,
	forward: sf,
	inverse: nf,
	names: [
		"Mercator",
		"Popular Visualisation Pseudo Mercator",
		"Mercator_1SP",
		"Mercator_Auxiliary_Sphere",
		"Mercator_Variant_A",
		"merc"
	]
}, {
	init: hf,
	forward: ja,
	inverse: ja,
	names: ["longlat", "identity"]
}], Ve = {}, lr = [];
function gh(e, t) {
	var r = lr.length;
	return e.names ? (lr[r] = e, e.names.forEach(function(i) {
		Ve[i.toLowerCase()] = r;
	}), this) : (console.log(t), !0);
}
function ph(e) {
	return e.replace(/[-\(\)\s]+/g, " ").trim().replace(/ /g, "_");
}
function ff(e) {
	if (!e) return !1;
	var t = e.toLowerCase();
	if (typeof Ve[t] < "u" && lr[Ve[t]] || (t = ph(t), t in Ve && lr[Ve[t]])) return lr[Ve[t]];
}
function df() {
	uf.forEach(gh);
}
var mf = {
	start: df,
	add: gh,
	get: ff
}, _h = {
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
const yf = _h.WGS84;
function gf(e, t, r, i) {
	var s = e * e, n = t * t, a = (s - n) / s, o = 0;
	i ? (e *= 1 - a * (Nu + a * (Iu + a * Cu)), s = e * e, a = 0) : o = Math.sqrt(a);
	var h = (s - n) / n;
	return {
		es: a,
		e: o,
		ep2: h
	};
}
function pf(e, t, r, i, s) {
	if (!e) {
		var n = Ge(_h, i);
		n || (n = yf), e = n.a, t = n.b, r = n.rf;
	}
	return r && !t && (t = (1 - 1 / r) * e), (r === 0 || Math.abs(e - t) < 1e-10) && (s = !0, t = e), {
		a: e,
		b: t,
		rf: r,
		sphere: s
	};
}
var ji = {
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
for (var _f in ji) {
	var qs = ji[_f];
	qs.datumName && (ji[qs.datumName] = qs);
}
function vf(e, t, r, i, s, n, a) {
	var o = {};
	return e === void 0 || e === "none" ? o.datum_type = 5 : o.datum_type = 4, t && (o.datum_params = t.map(parseFloat), (o.datum_params[0] !== 0 || o.datum_params[1] !== 0 || o.datum_params[2] !== 0) && (o.datum_type = 1), o.datum_params.length > 3 && (o.datum_params[3] !== 0 || o.datum_params[4] !== 0 || o.datum_params[5] !== 0 || o.datum_params[6] !== 0) && (o.datum_type = 2, o.datum_params[3] *= Hr, o.datum_params[4] *= Hr, o.datum_params[5] *= Hr, o.datum_params[6] = o.datum_params[6] / 1e6 + 1)), a && (o.datum_type = 3, o.grids = a), o.a = r, o.b = i, o.es = s, o.ep2 = n, o;
}
var Gn = {};
function Mf(e, t, r) {
	return t instanceof ArrayBuffer ? xf(e, t, r) : { ready: bf(e, t) };
}
function xf(e, t, r) {
	var i = !0;
	r !== void 0 && r.includeErrorFields === !1 && (i = !1);
	var s = new DataView(t), n = Sf(s), a = Af(s, n), o = {
		header: a,
		subgrids: Tf(s, a, n, i)
	};
	return Gn[e] = o, o;
}
async function bf(e, t) {
	for (var r = [], i = await t.getImageCount(), s = i - 1; s >= 0; s--) {
		var n = await t.getImage(s), a = await n.readRasters(), o = [n.getWidth(), n.getHeight()], h = n.getBoundingBox().map(Ha), c = [n.fileDirectory.ModelPixelScale[0], n.fileDirectory.ModelPixelScale[1]].map(Ha), u = h[0] + (o[0] - 1) * c[0], l = h[3] - (o[1] - 1) * c[1], f = a[0], d = a[1], m = [];
		for (let g = o[1] - 1; g >= 0; g--) for (let _ = o[0] - 1; _ >= 0; _--) {
			var y = g * o[0] + _;
			m.push([-Ie(d[y]), Ie(f[y])]);
		}
		r.push({
			del: c,
			lim: o,
			ll: [-u, l],
			cvs: m
		});
	}
	var p = {
		header: { nSubgrids: i },
		subgrids: r
	};
	return Gn[e] = p, p;
}
function Ef(e) {
	return e === void 0 ? null : e.split(",").map(wf);
}
function wf(e) {
	if (e.length === 0) return null;
	var t = e[0] === "@";
	return t && (e = e.slice(1)), e === "null" ? {
		name: "null",
		mandatory: !t,
		grid: null,
		isNull: !0
	} : {
		name: e,
		mandatory: !t,
		grid: Gn[e] || null,
		isNull: !1
	};
}
function Ha(e) {
	return e * Math.PI / 180;
}
function Ie(e) {
	return e / 3600 * Math.PI / 180;
}
function Sf(e) {
	var t = e.getInt32(8, !1);
	return t === 11 ? !1 : (t = e.getInt32(8, !0), t !== 11 && console.warn("Failed to detect nadgrid endian-ness, defaulting to little-endian"), !0);
}
function Af(e, t) {
	return {
		nFields: e.getInt32(8, t),
		nSubgridFields: e.getInt32(24, t),
		nSubgrids: e.getInt32(40, t),
		shiftType: gn(e, 56, 64).trim(),
		fromSemiMajorAxis: e.getFloat64(120, t),
		fromSemiMinorAxis: e.getFloat64(136, t),
		toSemiMajorAxis: e.getFloat64(152, t),
		toSemiMinorAxis: e.getFloat64(168, t)
	};
}
function gn(e, t, r) {
	return String.fromCharCode.apply(null, new Uint8Array(e.buffer.slice(t, r)));
}
function Tf(e, t, r, i) {
	for (var s = 176, n = [], a = 0; a < t.nSubgrids; a++) {
		var o = Rf(e, s, r), h = Nf(e, s, o, r, i), c = Math.round(1 + (o.upperLongitude - o.lowerLongitude) / o.longitudeInterval), u = Math.round(1 + (o.upperLatitude - o.lowerLatitude) / o.latitudeInterval);
		n.push({
			ll: [Ie(o.lowerLongitude), Ie(o.lowerLatitude)],
			del: [Ie(o.longitudeInterval), Ie(o.latitudeInterval)],
			lim: [c, u],
			count: o.gridNodeCount,
			cvs: Pf(h)
		});
		var l = 16;
		i === !1 && (l = 8), s += 176 + o.gridNodeCount * l;
	}
	return n;
}
function Pf(e) {
	return e.map(function(t) {
		return [Ie(t.longitudeShift), Ie(t.latitudeShift)];
	});
}
function Rf(e, t, r) {
	return {
		name: gn(e, t + 8, t + 16).trim(),
		parent: gn(e, t + 24, t + 24 + 8).trim(),
		lowerLatitude: e.getFloat64(t + 72, r),
		upperLatitude: e.getFloat64(t + 88, r),
		lowerLongitude: e.getFloat64(t + 104, r),
		upperLongitude: e.getFloat64(t + 120, r),
		latitudeInterval: e.getFloat64(t + 136, r),
		longitudeInterval: e.getFloat64(t + 152, r),
		gridNodeCount: e.getInt32(t + 168, r)
	};
}
function Nf(e, t, r, i, s) {
	var n = t + 176, a = 16;
	s === !1 && (a = 8);
	for (var o = [], h = 0; h < r.gridNodeCount; h++) {
		var c = {
			latitudeShift: e.getFloat32(n + h * a, i),
			longitudeShift: e.getFloat32(n + h * a + 4, i)
		};
		s !== !1 && (c.latitudeAccuracy = e.getFloat32(n + h * a + 8, i), c.longitudeAccuracy = e.getFloat32(n + h * a + 12, i)), o.push(c);
	}
	return o;
}
function ce(e, t) {
	if (!(this instanceof ce)) return new ce(e);
	this.forward = null, this.inverse = null, this.name, this.title, t = t || function(c) {
		if (c) throw c;
	};
	var r = ef(e);
	if (typeof r != "object") {
		t("Could not parse to valid json: " + e);
		return;
	}
	var i = ce.projections.get(r.projName);
	if (!i) {
		t("Could not get projection name from: " + e);
		return;
	}
	if (r.datumCode && r.datumCode !== "none") {
		var s = Ge(ji, r.datumCode);
		s && (r.datum_params = r.datum_params || (s.towgs84 ? s.towgs84.split(",") : null), r.ellps = s.ellipse, r.datumName = s.datumName ? s.datumName : r.datumCode);
	}
	r.k0 = r.k0 || 1, r.axis = r.axis || "enu", r.ellps = r.ellps || "wgs84", r.lat1 = r.lat1 || r.lat0;
	var n = pf(r.a, r.b, r.rf, r.ellps, r.sphere), a = gf(n.a, n.b, n.rf, r.R_A), o = Ef(r.nadgrids), h = r.datum || vf(r.datumCode, r.datum_params, n.a, n.b, a.es, a.ep2, o);
	qa(this, r), qa(this, i), this.a = n.a, this.b = n.b, this.rf = n.rf, this.sphere = n.sphere, this.es = a.es, this.e = a.e, this.ep2 = a.ep2, this.datum = h, "init" in this && typeof this.init == "function" && this.init(), t(null, this);
}
ce.projections = mf;
ce.projections.start();
function If(e, t) {
	return e.datum_type !== t.datum_type || e.a !== t.a || Math.abs(e.es - t.es) > 5e-11 ? !1 : e.datum_type === 1 ? e.datum_params[0] === t.datum_params[0] && e.datum_params[1] === t.datum_params[1] && e.datum_params[2] === t.datum_params[2] : e.datum_type === 2 ? e.datum_params[0] === t.datum_params[0] && e.datum_params[1] === t.datum_params[1] && e.datum_params[2] === t.datum_params[2] && e.datum_params[3] === t.datum_params[3] && e.datum_params[4] === t.datum_params[4] && e.datum_params[5] === t.datum_params[5] && e.datum_params[6] === t.datum_params[6] : !0;
}
function vh(e, t, r) {
	var i = e.x, s = e.y, n = e.z ? e.z : 0, a, o, h, c;
	if (s < -k && s > -1.001 * k) s = -k;
	else if (s > k && s < 1.001 * k) s = k;
	else {
		if (s < -k) return {
			x: -1 / 0,
			y: -1 / 0,
			z: e.z
		};
		if (s > k) return {
			x: 1 / 0,
			y: 1 / 0,
			z: e.z
		};
	}
	return i > Math.PI && (i -= 2 * Math.PI), o = Math.sin(s), c = Math.cos(s), h = o * o, a = r / Math.sqrt(1 - t * h), {
		x: (a + n) * c * Math.cos(i),
		y: (a + n) * c * Math.sin(i),
		z: (a * (1 - t) + n) * o
	};
}
function Mh(e, t, r, i) {
	var s = 1e-12, n = s * s, a = 30, o, h, c, u, l, f, d, m, y, p, g, _, M, b = e.x, w = e.y, E = e.z ? e.z : 0, A, I, G;
	if (o = Math.sqrt(b * b + w * w), h = Math.sqrt(b * b + w * w + E * E), o / r < s) {
		if (A = 0, h / r < s) return I = k, G = -i, {
			x: e.x,
			y: e.y,
			z: e.z
		};
	} else A = Math.atan2(w, b);
	c = E / h, u = o / h, l = 1 / Math.sqrt(1 - t * (2 - t) * u * u), m = u * (1 - t) * l, y = c * l, M = 0;
	do
		M++, d = r / Math.sqrt(1 - t * y * y), G = o * m + E * y - d * (1 - t * y * y), f = t * d / (d + G), l = 1 / Math.sqrt(1 - f * (2 - f) * u * u), p = u * (1 - f) * l, g = c * l, _ = g * m - p * y, m = p, y = g;
	while (_ * _ > n && M < a);
	return I = Math.atan(g / Math.abs(p)), {
		x: A,
		y: I,
		z: G
	};
}
function Cf(e, t, r) {
	if (t === 1) return {
		x: e.x + r[0],
		y: e.y + r[1],
		z: e.z + r[2]
	};
	if (t === 2) {
		var i = r[0], s = r[1], n = r[2], a = r[3], o = r[4], h = r[5], c = r[6];
		return {
			x: c * (e.x - h * e.y + o * e.z) + i,
			y: c * (h * e.x + e.y - a * e.z) + s,
			z: c * (-o * e.x + a * e.y + e.z) + n
		};
	}
}
function Of(e, t, r) {
	if (t === 1) return {
		x: e.x - r[0],
		y: e.y - r[1],
		z: e.z - r[2]
	};
	if (t === 2) {
		var i = r[0], s = r[1], n = r[2], a = r[3], o = r[4], h = r[5], c = r[6], u = (e.x - i) / c, l = (e.y - s) / c, f = (e.z - n) / c;
		return {
			x: u + h * l - o * f,
			y: -h * u + l + a * f,
			z: o * u - a * l + f
		};
	}
}
function Ii(e) {
	return e === 1 || e === 2;
}
function Gf(e, t, r) {
	if (If(e, t) || e.datum_type === 5 || t.datum_type === 5) return r;
	var i = e.a, s = e.es;
	if (e.datum_type === 3) {
		if (Wa(e, !1, r) !== 0) return;
		i = La, s = Fa;
	}
	var n = t.a, a = t.b, o = t.es;
	if (t.datum_type === 3 && (n = La, a = Ru, o = Fa), s === o && i === n && !Ii(e.datum_type) && !Ii(t.datum_type)) return r;
	if (r = vh(r, s, i), Ii(e.datum_type) && (r = Cf(r, e.datum_type, e.datum_params)), Ii(t.datum_type) && (r = Of(r, t.datum_type, t.datum_params)), r = Mh(r, o, n, a), !(t.datum_type === 3 && Wa(t, !0, r) !== 0)) return r;
}
function Wa(e, t, r) {
	if (e.grids === null || e.grids.length === 0) return console.log("Grid shift grids not found"), -1;
	var i = {
		x: -r.x,
		y: r.y
	}, s = {
		x: NaN,
		y: NaN
	}, n = [];
	t: for (var a = 0; a < e.grids.length; a++) {
		var o = e.grids[a];
		if (n.push(o.name), o.isNull) {
			s = i;
			break;
		}
		if (o.grid === null) {
			if (o.mandatory) return console.log("Unable to find mandatory grid '" + o.name + "'"), -1;
			continue;
		}
		for (var h = o.grid.subgrids, c = 0, u = h.length; c < u; c++) {
			var l = h[c], f = (Math.abs(l.del[1]) + Math.abs(l.del[0])) / 1e4, d = l.ll[0] - f, m = l.ll[1] - f, y = l.ll[0] + (l.lim[0] - 1) * l.del[0] + f, p = l.ll[1] + (l.lim[1] - 1) * l.del[1] + f;
			if (!(m > i.y || d > i.x || p < i.y || y < i.x) && (s = zf(i, t, l), !isNaN(s.x))) break t;
		}
	}
	return isNaN(s.x) ? (console.log("Failed to find a grid shift table for location '" + -i.x * Mr + " " + i.y * Mr + " tried: '" + n + "'"), -1) : (r.x = -s.x, r.y = s.y, 0);
}
function zf(e, t, r) {
	var i = {
		x: NaN,
		y: NaN
	};
	if (isNaN(e.x)) return i;
	var s = {
		x: e.x,
		y: e.y
	};
	s.x -= r.ll[0], s.y -= r.ll[1], s.x = W(s.x - Math.PI) + Math.PI;
	var n = $a(s, r);
	if (t) {
		if (isNaN(n.x)) return i;
		n.x = s.x - n.x, n.y = s.y - n.y;
		var a = 9, o = 1e-12, h, c;
		do {
			if (c = $a(n, r), isNaN(c.x)) {
				console.log("Inverse grid shift iteration failed, presumably at grid edge.  Using first approximation.");
				break;
			}
			h = {
				x: s.x - (c.x + n.x),
				y: s.y - (c.y + n.y)
			}, n.x += h.x, n.y += h.y;
		} while (a-- && Math.abs(h.x) > o && Math.abs(h.y) > o);
		if (a < 0) return console.log("Inverse grid shift iterator failed to converge."), i;
		i.x = W(n.x + r.ll[0]), i.y = n.y + r.ll[1];
	} else isNaN(n.x) || (i.x = e.x + n.x, i.y = e.y + n.y);
	return i;
}
function $a(e, t) {
	var r = {
		x: e.x / t.del[0],
		y: e.y / t.del[1]
	}, i = {
		x: Math.floor(r.x),
		y: Math.floor(r.y)
	}, s = {
		x: r.x - 1 * i.x,
		y: r.y - 1 * i.y
	}, n = {
		x: NaN,
		y: NaN
	}, a;
	if (i.x < 0 || i.x >= t.lim[0] || i.y < 0 || i.y >= t.lim[1]) return n;
	a = i.y * t.lim[0] + i.x;
	var o = {
		x: t.cvs[a][0],
		y: t.cvs[a][1]
	};
	a++;
	var h = {
		x: t.cvs[a][0],
		y: t.cvs[a][1]
	};
	a += t.lim[0];
	var c = {
		x: t.cvs[a][0],
		y: t.cvs[a][1]
	};
	a--;
	var u = {
		x: t.cvs[a][0],
		y: t.cvs[a][1]
	}, l = s.x * s.y, f = s.x * (1 - s.y), d = (1 - s.x) * (1 - s.y), m = (1 - s.x) * s.y;
	return n.x = d * o.x + f * h.x + m * u.x + l * c.x, n.y = d * o.y + f * h.y + m * u.y + l * c.y, n;
}
function Ya(e, t, r) {
	var i = r.x, s = r.y, n = r.z || 0, a, o, h, c = {};
	for (h = 0; h < 3; h++) if (!(t && h === 2 && r.z === void 0)) switch (h === 0 ? (a = i, "ew".indexOf(e.axis[h]) !== -1 ? o = "x" : o = "y") : h === 1 ? (a = s, "ns".indexOf(e.axis[h]) !== -1 ? o = "y" : o = "x") : (a = n, o = "z"), e.axis[h]) {
		case "e":
			c[o] = a;
			break;
		case "w":
			c[o] = -a;
			break;
		case "n":
			c[o] = a;
			break;
		case "s":
			c[o] = -a;
			break;
		case "u":
			r[o] !== void 0 && (c.z = a);
			break;
		case "d":
			r[o] !== void 0 && (c.z = -a);
			break;
		default: return null;
	}
	return c;
}
function xh(e) {
	var t = {
		x: e[0],
		y: e[1]
	};
	return e.length > 2 && (t.z = e[2]), e.length > 3 && (t.m = e[3]), t;
}
function Bf(e) {
	Xa(e.x), Xa(e.y);
}
function Xa(e) {
	if (typeof Number.isFinite == "function") {
		if (Number.isFinite(e)) return;
		throw new TypeError("coordinates must be finite numbers");
	}
	if (typeof e != "number" || e !== e || !isFinite(e)) throw new TypeError("coordinates must be finite numbers");
}
function Lf(e, t) {
	return (e.datum.datum_type === 1 || e.datum.datum_type === 2 || e.datum.datum_type === 3) && t.datumCode !== "WGS84" || (t.datum.datum_type === 1 || t.datum.datum_type === 2 || t.datum.datum_type === 3) && e.datumCode !== "WGS84";
}
function ss(e, t, r, i) {
	var s;
	Array.isArray(r) ? r = xh(r) : r = {
		x: r.x,
		y: r.y,
		z: r.z,
		m: r.m
	};
	var n = r.z !== void 0;
	if (Bf(r), e.datum && t.datum && Lf(e, t) && (s = new ce("WGS84"), r = ss(e, s, r, i), e = s), i && e.axis !== "enu" && (r = Ya(e, !1, r)), e.projName === "longlat") r = {
		x: r.x * It,
		y: r.y * It,
		z: r.z || 0
	};
	else if (e.to_meter && (r = {
		x: r.x * e.to_meter,
		y: r.y * e.to_meter,
		z: r.z || 0
	}), r = e.inverse(r), !r) return;
	if (e.from_greenwich && (r.x += e.from_greenwich), r = Gf(e.datum, t.datum, r), !!r) return r = r, t.from_greenwich && (r = {
		x: r.x - t.from_greenwich,
		y: r.y,
		z: r.z || 0
	}), t.projName === "longlat" ? r = {
		x: r.x * Mr,
		y: r.y * Mr,
		z: r.z || 0
	} : (r = t.forward(r), t.to_meter && (r = {
		x: r.x / t.to_meter,
		y: r.y / t.to_meter,
		z: r.z || 0
	})), i && t.axis !== "enu" ? Ya(t, !0, r) : (r && !n && delete r.z, r);
}
var Ka = ce("WGS84");
function js(e, t, r, i) {
	var s, n, a;
	return Array.isArray(r) ? (s = ss(e, t, r, i) || {
		x: NaN,
		y: NaN
	}, r.length > 2 ? typeof e.name < "u" && e.name === "geocent" || typeof t.name < "u" && t.name === "geocent" ? typeof s.z == "number" ? [
		s.x,
		s.y,
		s.z
	].concat(r.slice(3)) : [
		s.x,
		s.y,
		r[2]
	].concat(r.slice(3)) : [s.x, s.y].concat(r.slice(2)) : [s.x, s.y]) : (n = ss(e, t, r, i), a = Object.keys(r), a.length === 2 || a.forEach(function(o) {
		if (typeof e.name < "u" && e.name === "geocent" || typeof t.name < "u" && t.name === "geocent") {
			if (o === "x" || o === "y" || o === "z") return;
		} else if (o === "x" || o === "y") return;
		n[o] = r[o];
	}), n);
}
function Ci(e) {
	return e instanceof ce ? e : typeof e == "object" && "oProj" in e ? e.oProj : ce(e);
}
function Ff(e, t, r) {
	var i, s, n = !1, a;
	return typeof t > "u" ? (s = Ci(e), i = Ka, n = !0) : (typeof t.x < "u" || Array.isArray(t)) && (r = t, s = Ci(e), i = Ka, n = !0), i || (i = Ci(e)), s || (s = Ci(t)), r ? js(i, s, r) : (a = {
		forward: function(o, h) {
			return js(i, s, o, h);
		},
		inverse: function(o, h) {
			return js(s, i, o, h);
		}
	}, n && (a.oProj = s), a);
}
var Za = 6, bh = "AJSAJS", Eh = "AFAFAF", ur = 65, Vt = 73, ee = 79, Ur = 86, kr = 90, Df = {
	forward: wh,
	inverse: Uf,
	toPoint: Sh
};
function wh(e, t) {
	return t = t || 5, qf(kf({
		lat: e[1],
		lon: e[0]
	}), t);
}
function Uf(e) {
	var t = zn(Th(e.toUpperCase()));
	return t.lat && t.lon ? [
		t.lon,
		t.lat,
		t.lon,
		t.lat
	] : [
		t.left,
		t.bottom,
		t.right,
		t.top
	];
}
function Sh(e) {
	var t = zn(Th(e.toUpperCase()));
	return t.lat && t.lon ? [t.lon, t.lat] : [(t.left + t.right) / 2, (t.top + t.bottom) / 2];
}
function Hs(e) {
	return e * (Math.PI / 180);
}
function Ja(e) {
	return 180 * (e / Math.PI);
}
function kf(e) {
	var t = e.lat, r = e.lon, i = 6378137, s = .00669438, n = .9996, a, o, h, c, u, l, f, d = Hs(t), m = Hs(r), y, p = Math.floor((r + 180) / 6) + 1;
	r === 180 && (p = 60), t >= 56 && t < 64 && r >= 3 && r < 12 && (p = 32), t >= 72 && t < 84 && (r >= 0 && r < 9 ? p = 31 : r >= 9 && r < 21 ? p = 33 : r >= 21 && r < 33 ? p = 35 : r >= 33 && r < 42 && (p = 37)), a = (p - 1) * 6 - 180 + 3, y = Hs(a), o = s / (1 - s), h = i / Math.sqrt(1 - s * Math.sin(d) * Math.sin(d)), c = Math.tan(d) * Math.tan(d), u = o * Math.cos(d) * Math.cos(d), l = Math.cos(d) * (m - y), f = i * ((1 - s / 4 - 3 * s * s / 64 - 5 * s * s * s / 256) * d - (3 * s / 8 + 3 * s * s / 32 + 45 * s * s * s / 1024) * Math.sin(2 * d) + (15 * s * s / 256 + 45 * s * s * s / 1024) * Math.sin(4 * d) - 35 * s * s * s / 3072 * Math.sin(6 * d));
	var g = n * h * (l + (1 - c + u) * l * l * l / 6 + (5 - 18 * c + c * c + 72 * u - 58 * o) * l * l * l * l * l / 120) + 5e5, _ = n * (f + h * Math.tan(d) * (l * l / 2 + (5 - c + 9 * u + 4 * u * u) * l * l * l * l / 24 + (61 - 58 * c + c * c + 600 * u - 330 * o) * l * l * l * l * l * l / 720));
	return t < 0 && (_ += 1e7), {
		northing: Math.round(_),
		easting: Math.round(g),
		zoneNumber: p,
		zoneLetter: Vf(t)
	};
}
function zn(e) {
	var t = e.northing, r = e.easting, i = e.zoneLetter, s = e.zoneNumber;
	if (s < 0 || s > 60) return null;
	var n = .9996, a = 6378137, o = .00669438, h, c = (1 - Math.sqrt(1 - o)) / (1 + Math.sqrt(1 - o)), u, l, f, d, m, y, p, g, _, M = r - 5e5, b = t;
	i < "N" && (b -= 1e7), p = (s - 1) * 6 - 180 + 3, h = o / (1 - o), y = b / n, g = y / (a * (1 - o / 4 - 3 * o * o / 64 - 5 * o * o * o / 256)), _ = g + (3 * c / 2 - 27 * c * c * c / 32) * Math.sin(2 * g) + (21 * c * c / 16 - 55 * c * c * c * c / 32) * Math.sin(4 * g) + 151 * c * c * c / 96 * Math.sin(6 * g), u = a / Math.sqrt(1 - o * Math.sin(_) * Math.sin(_)), l = Math.tan(_) * Math.tan(_), f = h * Math.cos(_) * Math.cos(_), d = a * (1 - o) / Math.pow(1 - o * Math.sin(_) * Math.sin(_), 1.5), m = M / (u * n);
	var w = _ - u * Math.tan(_) / d * (m * m / 2 - (5 + 3 * l + 10 * f - 4 * f * f - 9 * h) * m * m * m * m / 24 + (61 + 90 * l + 298 * f + 45 * l * l - 252 * h - 3 * f * f) * m * m * m * m * m * m / 720);
	w = Ja(w);
	var E = (m - (1 + 2 * l + f) * m * m * m / 6 + (5 - 2 * f + 28 * l - 3 * f * f + 8 * h + 24 * l * l) * m * m * m * m * m / 120) / Math.cos(_);
	E = p + Ja(E);
	var A;
	if (e.accuracy) {
		var I = zn({
			northing: e.northing + e.accuracy,
			easting: e.easting + e.accuracy,
			zoneLetter: e.zoneLetter,
			zoneNumber: e.zoneNumber
		});
		A = {
			top: I.lat,
			right: I.lon,
			bottom: w,
			left: E
		};
	} else A = {
		lat: w,
		lon: E
	};
	return A;
}
function Vf(e) {
	var t = "Z";
	return 84 >= e && e >= 72 ? t = "X" : 72 > e && e >= 64 ? t = "W" : 64 > e && e >= 56 ? t = "V" : 56 > e && e >= 48 ? t = "U" : 48 > e && e >= 40 ? t = "T" : 40 > e && e >= 32 ? t = "S" : 32 > e && e >= 24 ? t = "R" : 24 > e && e >= 16 ? t = "Q" : 16 > e && e >= 8 ? t = "P" : 8 > e && e >= 0 ? t = "N" : 0 > e && e >= -8 ? t = "M" : -8 > e && e >= -16 ? t = "L" : -16 > e && e >= -24 ? t = "K" : -24 > e && e >= -32 ? t = "J" : -32 > e && e >= -40 ? t = "H" : -40 > e && e >= -48 ? t = "G" : -48 > e && e >= -56 ? t = "F" : -56 > e && e >= -64 ? t = "E" : -64 > e && e >= -72 ? t = "D" : -72 > e && e >= -80 && (t = "C"), t;
}
function qf(e, t) {
	var r = "00000" + e.easting, i = "00000" + e.northing;
	return e.zoneNumber + e.zoneLetter + jf(e.easting, e.northing, e.zoneNumber) + r.substr(r.length - 5, t) + i.substr(i.length - 5, t);
}
function jf(e, t, r) {
	var i = Ah(r);
	return Hf(Math.floor(e / 1e5), Math.floor(t / 1e5) % 20, i);
}
function Ah(e) {
	var t = e % Za;
	return t === 0 && (t = Za), t;
}
function Hf(e, t, r) {
	var i = r - 1, s = bh.charCodeAt(i), n = Eh.charCodeAt(i), a = s + e - 1, o = n + t, h = !1;
	return a > kr && (a = a - kr + ur - 1, h = !0), (a === Vt || s < Vt && a > Vt || (a > Vt || s < Vt) && h) && a++, (a === ee || s < ee && a > ee || (a > ee || s < ee) && h) && (a++, a === Vt && a++), a > kr && (a = a - kr + ur - 1), o > Ur ? (o = o - Ur + ur - 1, h = !0) : h = !1, (o === Vt || n < Vt && o > Vt || (o > Vt || n < Vt) && h) && o++, (o === ee || n < ee && o > ee || (o > ee || n < ee) && h) && (o++, o === Vt && o++), o > Ur && (o = o - Ur + ur - 1), String.fromCharCode(a) + String.fromCharCode(o);
}
function Th(e) {
	if (e && e.length === 0) throw "MGRSPoint coverting from nothing";
	for (var t = e.length, r = null, i = "", s, n = 0; !/[A-Z]/.test(s = e.charAt(n));) {
		if (n >= 2) throw "MGRSPoint bad conversion from: " + e;
		i += s, n++;
	}
	var a = parseInt(i, 10);
	if (n === 0 || n + 3 > t) throw "MGRSPoint bad conversion from: " + e;
	var o = e.charAt(n++);
	if (o <= "A" || o === "B" || o === "Y" || o >= "Z" || o === "I" || o === "O") throw "MGRSPoint zone letter " + o + " not handled: " + e;
	r = e.substring(n, n += 2);
	for (var h = Ah(a), c = Wf(r.charAt(0), h), u = $f(r.charAt(1), h); u < Yf(o);) u += 2e6;
	var l = t - n;
	if (l % 2 !== 0) throw `MGRSPoint has to have an even number 
of digits after the zone letter and two 100km letters - front 
half for easting meters, second half for 
northing meters` + e;
	var f = l / 2, d = 0, m = 0, y, p, g, _, M;
	return f > 0 && (y = 1e5 / Math.pow(10, f), p = e.substring(n, n + f), d = parseFloat(p) * y, g = e.substring(n + f), m = parseFloat(g) * y), _ = d + c, M = m + u, {
		easting: _,
		northing: M,
		zoneLetter: o,
		zoneNumber: a,
		accuracy: y
	};
}
function Wf(e, t) {
	for (var r = bh.charCodeAt(t - 1), i = 1e5, s = !1; r !== e.charCodeAt(0);) {
		if (r++, r === Vt && r++, r === ee && r++, r > kr) {
			if (s) throw "Bad character: " + e;
			r = ur, s = !0;
		}
		i += 1e5;
	}
	return i;
}
function $f(e, t) {
	if (e > "V") throw "MGRSPoint given invalid Northing " + e;
	for (var r = Eh.charCodeAt(t - 1), i = 0, s = !1; r !== e.charCodeAt(0);) {
		if (r++, r === Vt && r++, r === ee && r++, r > Ur) {
			if (s) throw "Bad character: " + e;
			r = ur, s = !0;
		}
		i += 1e5;
	}
	return i;
}
function Yf(e) {
	var t;
	switch (e) {
		case "C":
			t = 11e5;
			break;
		case "D":
			t = 2e6;
			break;
		case "E":
			t = 28e5;
			break;
		case "F":
			t = 37e5;
			break;
		case "G":
			t = 46e5;
			break;
		case "H":
			t = 55e5;
			break;
		case "J":
			t = 64e5;
			break;
		case "K":
			t = 73e5;
			break;
		case "L":
			t = 82e5;
			break;
		case "M":
			t = 91e5;
			break;
		case "N":
			t = 0;
			break;
		case "P":
			t = 8e5;
			break;
		case "Q":
			t = 17e5;
			break;
		case "R":
			t = 26e5;
			break;
		case "S":
			t = 35e5;
			break;
		case "T":
			t = 44e5;
			break;
		case "U":
			t = 53e5;
			break;
		case "V":
			t = 62e5;
			break;
		case "W":
			t = 7e6;
			break;
		case "X":
			t = 79e5;
			break;
		default: t = -1;
	}
	if (t >= 0) return t;
	throw "Invalid zone letter: " + e;
}
function xr(e, t, r) {
	if (!(this instanceof xr)) return new xr(e, t, r);
	if (Array.isArray(e)) this.x = e[0], this.y = e[1], this.z = e[2] || 0;
	else if (typeof e == "object") this.x = e.x, this.y = e.y, this.z = e.z || 0;
	else if (typeof e == "string" && typeof t > "u") {
		var i = e.split(",");
		this.x = parseFloat(i[0]), this.y = parseFloat(i[1]), this.z = parseFloat(i[2]) || 0;
	} else this.x = e, this.y = t, this.z = r || 0;
	console.warn("proj4.Point will be removed in version 3, use proj4.toPoint");
}
xr.fromMGRS = function(e) {
	return new xr(Sh(e));
};
xr.prototype.toMGRS = function(e) {
	return wh([this.x, this.y], e);
};
var Xf = 1, Kf = .25, Qa = .046875, to = .01953125, eo = .01068115234375, Zf = .75, Jf = .46875, Qf = .013020833333333334, t0 = .007120768229166667, e0 = .3645833333333333, r0 = .005696614583333333, i0 = .3076171875;
function Bn(e) {
	var t = [];
	t[0] = Xf - e * (Kf + e * (Qa + e * (to + e * eo))), t[1] = e * (Zf - e * (Qa + e * (to + e * eo)));
	var r = e * e;
	return t[2] = r * (Jf - e * (Qf + e * t0)), r *= e, t[3] = r * (e0 - e * r0), t[4] = r * e * i0, t;
}
function Sr(e, t, r, i) {
	return r *= t, t *= t, i[0] * e - r * (i[1] + t * (i[2] + t * (i[3] + t * i[4])));
}
var s0 = 20;
function Ln(e, t, r) {
	for (var i = 1 / (1 - t), s = e, n = s0; n; --n) {
		var a = Math.sin(s), o = 1 - t * a * a;
		if (o = (Sr(s, a, Math.cos(s), r) - e) * (o * Math.sqrt(o)) * i, s -= o, Math.abs(o) < 1e-10) return s;
	}
	return s;
}
function n0() {
	this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.lat0 = this.lat0 !== void 0 ? this.lat0 : 0, this.es && (this.en = Bn(this.es), this.ml0 = Sr(this.lat0, Math.sin(this.lat0), Math.cos(this.lat0), this.en));
}
function a0(e) {
	var t = e.x, r = e.y, i = W(t - this.long0), s, n, a, o = Math.sin(r), h = Math.cos(r);
	if (this.es) {
		var u = h * i, l = Math.pow(u, 2), f = this.ep2 * Math.pow(h, 2), d = Math.pow(f, 2), m = Math.pow(Math.abs(h) > 1e-10 ? Math.tan(r) : 0, 2), y = Math.pow(m, 2);
		s = 1 - this.es * Math.pow(o, 2), u = u / Math.sqrt(s);
		var p = Sr(r, o, h, this.en);
		n = this.a * (this.k0 * u * (1 + l / 6 * (1 - m + f + l / 20 * (5 - 18 * m + y + 14 * f - 58 * m * f + l / 42 * (61 + 179 * y - y * m - 479 * m))))) + this.x0, a = this.a * (this.k0 * (p - this.ml0 + o * i * u / 2 * (1 + l / 12 * (5 - m + 9 * f + 4 * d + l / 30 * (61 + y - 58 * m + 270 * f - 330 * m * f + l / 56 * (1385 + 543 * y - y * m - 3111 * m)))))) + this.y0;
	} else {
		var c = h * Math.sin(i);
		if (Math.abs(Math.abs(c) - 1) < 1e-10) return 93;
		if (n = .5 * this.a * this.k0 * Math.log((1 + c) / (1 - c)) + this.x0, a = h * Math.cos(i) / Math.sqrt(1 - Math.pow(c, 2)), c = Math.abs(a), c >= 1) {
			if (c - 1 > 1e-10) return 93;
			a = 0;
		} else a = Math.acos(a);
		r < 0 && (a = -a), a = this.a * this.k0 * (a - this.lat0) + this.y0;
	}
	return e.x = n, e.y = a, e;
}
function o0(e) {
	var t, r, i, s, n = (e.x - this.x0) * (1 / this.a), a = (e.y - this.y0) * (1 / this.a);
	if (this.es) if (t = this.ml0 + a / this.k0, r = Ln(t, this.es, this.en), Math.abs(r) < k) {
		var l = Math.sin(r), f = Math.cos(r), d = Math.abs(f) > 1e-10 ? Math.tan(r) : 0, m = this.ep2 * Math.pow(f, 2), y = Math.pow(m, 2), p = Math.pow(d, 2), g = Math.pow(p, 2);
		t = 1 - this.es * Math.pow(l, 2);
		var _ = n * Math.sqrt(t) / this.k0, M = Math.pow(_, 2);
		t = t * d, i = r - t * M / (1 - this.es) * .5 * (1 - M / 12 * (5 + 3 * p - 9 * m * p + m - 4 * y - M / 30 * (61 + 90 * p - 252 * m * p + 45 * g + 46 * m - M / 56 * (1385 + 3633 * p + 4095 * g + 1574 * g * p)))), s = W(this.long0 + _ * (1 - M / 6 * (1 + 2 * p + m - M / 20 * (5 + 28 * p + 24 * g + 8 * m * p + 6 * m - M / 42 * (61 + 662 * p + 1320 * g + 720 * g * p)))) / f);
	} else i = k * hi(a), s = 0;
	else {
		var o = Math.exp(n / this.k0), h = .5 * (o - 1 / o), c = this.lat0 + a / this.k0, u = Math.cos(c);
		t = Math.sqrt((1 - Math.pow(u, 2)) / (1 + Math.pow(h, 2))), i = Math.asin(t), a < 0 && (i = -i), h === 0 && u === 0 ? s = 0 : s = W(Math.atan2(h, u) + this.long0);
	}
	return e.x = s, e.y = i, e;
}
var Hi = {
	init: n0,
	forward: a0,
	inverse: o0,
	names: ["Fast_Transverse_Mercator", "Fast Transverse Mercator"]
};
function Ph(e) {
	var t = Math.exp(e);
	return t = (t - 1 / t) / 2, t;
}
function Ht(e, t) {
	e = Math.abs(e), t = Math.abs(t);
	var r = Math.max(e, t), i = Math.min(e, t) / (r || 1);
	return r * Math.sqrt(1 + Math.pow(i, 2));
}
function c0(e) {
	var t = 1 + e, r = t - 1;
	return r === 0 ? e : e * Math.log(t) / r;
}
function l0(e) {
	var t = Math.abs(e);
	return t = c0(t * (1 + t / (Ht(1, t) + 1))), e < 0 ? -t : t;
}
function Fn(e, t) {
	for (var r = 2 * Math.cos(2 * t), i = e.length - 1, s = e[i], n = 0, a; --i >= 0;) a = -n + r * s + e[i], n = s, s = a;
	return t + a * Math.sin(2 * t);
}
function u0(e, t) {
	for (var r = 2 * Math.cos(t), i = e.length - 1, s = e[i], n = 0, a; --i >= 0;) a = -n + r * s + e[i], n = s, s = a;
	return Math.sin(t) * a;
}
function f0(e) {
	var t = Math.exp(e);
	return t = (t + 1 / t) / 2, t;
}
function Rh(e, t, r) {
	for (var i = Math.sin(t), s = Math.cos(t), n = Ph(r), a = f0(r), o = 2 * s * a, h = -2 * i * n, c = e.length - 1, u = e[c], l = 0, f = 0, d = 0, m, y; --c >= 0;) m = f, y = l, f = u, l = d, u = -m + o * f - h * l + e[c], d = -y + h * f + o * l;
	return o = i * a, h = s * n, [o * u - h * d, o * d + h * u];
}
function d0() {
	if (!this.approx && (isNaN(this.es) || this.es <= 0)) throw new Error("Incorrect elliptical usage. Try using the +approx option in the proj string, or PROJECTION[\"Fast_Transverse_Mercator\"] in the WKT.");
	this.approx && (Hi.init.apply(this), this.forward = Hi.forward, this.inverse = Hi.inverse), this.x0 = this.x0 !== void 0 ? this.x0 : 0, this.y0 = this.y0 !== void 0 ? this.y0 : 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0, this.lat0 = this.lat0 !== void 0 ? this.lat0 : 0, this.cgb = [], this.cbg = [], this.utg = [], this.gtu = [];
	var e = this.es / (1 + Math.sqrt(1 - this.es)), t = e / (2 - e), r = t;
	this.cgb[0] = t * (2 + t * (-2 / 3 + t * (-2 + t * (116 / 45 + t * (26 / 45 + t * (-2854 / 675)))))), this.cbg[0] = t * (-2 + t * (2 / 3 + t * (4 / 3 + t * (-82 / 45 + t * (32 / 45 + t * (4642 / 4725)))))), r = r * t, this.cgb[1] = r * (7 / 3 + t * (-1.6 + t * (-227 / 45 + t * (2704 / 315 + t * (2323 / 945))))), this.cbg[1] = r * (5 / 3 + t * (-16 / 15 + t * (-13 / 9 + t * (904 / 315 + t * (-1522 / 945))))), r = r * t, this.cgb[2] = r * (56 / 15 + t * (-136 / 35 + t * (-1262 / 105 + t * (73814 / 2835)))), this.cbg[2] = r * (-26 / 15 + t * (34 / 21 + t * (1.6 + t * (-12686 / 2835)))), r = r * t, this.cgb[3] = r * (4279 / 630 + t * (-332 / 35 + t * (-399572 / 14175))), this.cbg[3] = r * (1237 / 630 + t * (-2.4 + t * (-24832 / 14175))), r = r * t, this.cgb[4] = r * (4174 / 315 + t * (-144838 / 6237)), this.cbg[4] = r * (-734 / 315 + t * (109598 / 31185)), r = r * t, this.cgb[5] = r * (601676 / 22275), this.cbg[5] = r * (444337 / 155925), r = Math.pow(t, 2), this.Qn = this.k0 / (1 + t) * (1 + r * (.25 + r * (1 / 64 + r / 256))), this.utg[0] = t * (-.5 + t * (2 / 3 + t * (-37 / 96 + t * (1 / 360 + t * (81 / 512 + t * (-96199 / 604800)))))), this.gtu[0] = t * (.5 + t * (-2 / 3 + t * (5 / 16 + t * (41 / 180 + t * (-127 / 288 + t * (7891 / 37800)))))), this.utg[1] = r * (-1 / 48 + t * (-1 / 15 + t * (437 / 1440 + t * (-46 / 105 + t * (1118711 / 3870720))))), this.gtu[1] = r * (13 / 48 + t * (-.6 + t * (557 / 1440 + t * (281 / 630 + t * (-1983433 / 1935360))))), r = r * t, this.utg[2] = r * (-17 / 480 + t * (37 / 840 + t * (209 / 4480 + t * (-5569 / 90720)))), this.gtu[2] = r * (61 / 240 + t * (-103 / 140 + t * (15061 / 26880 + t * (167603 / 181440)))), r = r * t, this.utg[3] = r * (-4397 / 161280 + t * (11 / 504 + t * (830251 / 7257600))), this.gtu[3] = r * (49561 / 161280 + t * (-179 / 168 + t * (6601661 / 7257600))), r = r * t, this.utg[4] = r * (-4583 / 161280 + t * (108847 / 3991680)), this.gtu[4] = r * (34729 / 80640 + t * (-3418889 / 1995840)), r = r * t, this.utg[5] = r * -.03233083094085698, this.gtu[5] = r * .6650675310896665;
	var i = Fn(this.cbg, this.lat0);
	this.Zb = -this.Qn * (i + u0(this.gtu, 2 * i));
}
function m0(e) {
	var t = W(e.x - this.long0), r = e.y;
	r = Fn(this.cbg, r);
	var i = Math.sin(r), s = Math.cos(r), n = Math.sin(t), a = Math.cos(t);
	r = Math.atan2(i, a * s), t = Math.atan2(n * s, Ht(i, s * a)), t = l0(Math.tan(t));
	var o = Rh(this.gtu, 2 * r, 2 * t);
	r = r + o[0], t = t + o[1];
	var h, c;
	return Math.abs(t) <= 2.623395162778 ? (h = this.a * (this.Qn * t) + this.x0, c = this.a * (this.Qn * r + this.Zb) + this.y0) : (h = 1 / 0, c = 1 / 0), e.x = h, e.y = c, e;
}
function y0(e) {
	var t = (e.x - this.x0) * (1 / this.a), r = (e.y - this.y0) * (1 / this.a);
	r = (r - this.Zb) / this.Qn, t = t / this.Qn;
	var i, s;
	if (Math.abs(t) <= 2.623395162778) {
		var n = Rh(this.utg, 2 * r, 2 * t);
		r = r + n[0], t = t + n[1], t = Math.atan(Ph(t));
		var a = Math.sin(r), o = Math.cos(r), h = Math.sin(t), c = Math.cos(t);
		r = Math.atan2(a * c, Ht(h, c * o)), t = Math.atan2(h, c * o), i = W(t + this.long0), s = Fn(this.cgb, r);
	} else i = 1 / 0, s = 1 / 0;
	return e.x = i, e.y = s, e;
}
var Wi = {
	init: d0,
	forward: m0,
	inverse: y0,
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
function p0(e, t) {
	if (e === void 0) {
		if (e = Math.floor((W(t) + Math.PI) * 30 / Math.PI) + 1, e < 0) return 0;
		if (e > 60) return 60;
	}
	return e;
}
function v0() {
	var e = p0(this.zone, this.long0);
	if (e === void 0) throw new Error("unknown utm zone");
	this.lat0 = 0, this.long0 = (6 * Math.abs(e) - 183) * It, this.x0 = 5e5, this.y0 = this.utmSouth ? 1e7 : 0, this.k0 = .9996, Wi.init.apply(this), this.forward = Wi.forward, this.inverse = Wi.inverse;
}
var x0 = {
	init: v0,
	names: ["Universal Transverse Mercator System", "utm"],
	dependsOn: "etmerc"
};
function Dn(e, t) {
	return Math.pow((1 - e) / (1 + e), t);
}
var b0 = 20;
function E0() {
	var e = Math.sin(this.lat0), t = Math.cos(this.lat0);
	t *= t, this.rc = Math.sqrt(1 - this.es) / (1 - this.es * e * e), this.C = Math.sqrt(1 + this.es * t * t / (1 - this.es)), this.phic0 = Math.asin(e / this.C), this.ratexp = .5 * this.C * this.e, this.K = Math.tan(.5 * this.phic0 + ut) / (Math.pow(Math.tan(.5 * this.lat0 + ut), this.C) * Dn(this.e * e, this.ratexp));
}
function w0(e) {
	var t = e.x, r = e.y;
	return e.y = 2 * Math.atan(this.K * Math.pow(Math.tan(.5 * r + ut), this.C) * Dn(this.e * Math.sin(r), this.ratexp)) - k, e.x = this.C * t, e;
}
function S0(e) {
	for (var t = 1e-14, r = e.x / this.C, i = e.y, s = Math.pow(Math.tan(.5 * i + ut) / this.K, 1 / this.C), n = b0; n > 0 && (i = 2 * Math.atan(s * Dn(this.e * Math.sin(e.y), -.5 * this.e)) - k, !(Math.abs(i - e.y) < t)); --n) e.y = i;
	return n ? (e.x = r, e.y = i, e) : null;
}
var Un = {
	init: E0,
	forward: w0,
	inverse: S0,
	names: ["gauss"]
};
function T0() {
	Un.init.apply(this), this.rc && (this.sinc0 = Math.sin(this.phic0), this.cosc0 = Math.cos(this.phic0), this.R2 = 2 * this.rc, this.title || (this.title = "Oblique Stereographic Alternative"));
}
function P0(e) {
	var t, r, i, s;
	return e.x = W(e.x - this.long0), Un.forward.apply(this, [e]), t = Math.sin(e.y), r = Math.cos(e.y), i = Math.cos(e.x), s = this.k0 * this.R2 / (1 + this.sinc0 * t + this.cosc0 * r * i), e.x = s * r * Math.sin(e.x), e.y = s * (this.cosc0 * t - this.sinc0 * r * i), e.x = this.a * e.x + this.x0, e.y = this.a * e.y + this.y0, e;
}
function R0(e) {
	var t, r, i, s, n;
	if (e.x = (e.x - this.x0) / this.a, e.y = (e.y - this.y0) / this.a, e.x /= this.k0, e.y /= this.k0, n = Ht(e.x, e.y)) {
		var a = 2 * Math.atan2(n, this.R2);
		t = Math.sin(a), r = Math.cos(a), s = Math.asin(r * this.sinc0 + e.y * t * this.cosc0 / n), i = Math.atan2(e.x * t, n * this.cosc0 * r - e.y * this.sinc0 * t);
	} else s = this.phic0, i = 0;
	return e.x = i, e.y = s, Un.inverse.apply(this, [e]), e.x = W(e.x + this.long0), e;
}
var I0 = {
	init: T0,
	forward: P0,
	inverse: R0,
	names: [
		"Stereographic_North_Pole",
		"Oblique_Stereographic",
		"sterea",
		"Oblique Stereographic Alternative",
		"Double_Stereographic"
	]
};
function kn(e, t, r) {
	return t *= r, Math.tan(.5 * (k + e)) * Math.pow((1 - t) / (1 + t), .5 * r);
}
function C0() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.coslat0 = Math.cos(this.lat0), this.sinlat0 = Math.sin(this.lat0), this.sphere ? this.k0 === 1 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= 1e-10 && (this.k0 = .5 * (1 + hi(this.lat0) * Math.sin(this.lat_ts))) : (Math.abs(this.coslat0) <= 1e-10 && (this.lat0 > 0 ? this.con = 1 : this.con = -1), this.cons = Math.sqrt(Math.pow(1 + this.e, 1 + this.e) * Math.pow(1 - this.e, 1 - this.e)), this.k0 === 1 && !isNaN(this.lat_ts) && Math.abs(this.coslat0) <= 1e-10 && Math.abs(Math.cos(this.lat_ts)) > 1e-10 && (this.k0 = .5 * this.cons * ue(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)) / he(this.e, this.con * this.lat_ts, this.con * Math.sin(this.lat_ts))), this.ms1 = ue(this.e, this.sinlat0, this.coslat0), this.X0 = 2 * Math.atan(kn(this.lat0, this.sinlat0, this.e)) - k, this.cosX0 = Math.cos(this.X0), this.sinX0 = Math.sin(this.X0));
}
function O0(e) {
	var t = e.x, r = e.y, i = Math.sin(r), s = Math.cos(r), n, a, o, h, c, u, l = W(t - this.long0);
	return Math.abs(Math.abs(t - this.long0) - Math.PI) <= 1e-10 && Math.abs(r + this.lat0) <= 1e-10 ? (e.x = NaN, e.y = NaN, e) : this.sphere ? (n = 2 * this.k0 / (1 + this.sinlat0 * i + this.coslat0 * s * Math.cos(l)), e.x = this.a * n * s * Math.sin(l) + this.x0, e.y = this.a * n * (this.coslat0 * i - this.sinlat0 * s * Math.cos(l)) + this.y0, e) : (a = 2 * Math.atan(kn(r, i, this.e)) - k, h = Math.cos(a), o = Math.sin(a), Math.abs(this.coslat0) <= 1e-10 ? (c = he(this.e, r * this.con, this.con * i), u = 2 * this.a * this.k0 * c / this.cons, e.x = this.x0 + u * Math.sin(t - this.long0), e.y = this.y0 - this.con * u * Math.cos(t - this.long0), e) : (Math.abs(this.sinlat0) < 1e-10 ? (n = 2 * this.a * this.k0 / (1 + h * Math.cos(l)), e.y = n * o) : (n = 2 * this.a * this.k0 * this.ms1 / (this.cosX0 * (1 + this.sinX0 * o + this.cosX0 * h * Math.cos(l))), e.y = n * (this.cosX0 * o - this.sinX0 * h * Math.cos(l)) + this.y0), e.x = n * h * Math.sin(l) + this.x0, e));
}
function G0(e) {
	e.x -= this.x0, e.y -= this.y0;
	var t, r, i, s, n, a = Math.sqrt(e.x * e.x + e.y * e.y);
	if (this.sphere) {
		var o = 2 * Math.atan(a / (2 * this.a * this.k0));
		return t = this.long0, r = this.lat0, a <= 1e-10 ? (e.x = t, e.y = r, e) : (r = Math.asin(Math.cos(o) * this.sinlat0 + e.y * Math.sin(o) * this.coslat0 / a), Math.abs(this.coslat0) < 1e-10 ? this.lat0 > 0 ? t = W(this.long0 + Math.atan2(e.x, -1 * e.y)) : t = W(this.long0 + Math.atan2(e.x, e.y)) : t = W(this.long0 + Math.atan2(e.x * Math.sin(o), a * this.coslat0 * Math.cos(o) - e.y * this.sinlat0 * Math.sin(o))), e.x = t, e.y = r, e);
	} else if (Math.abs(this.coslat0) <= 1e-10) {
		if (a <= 1e-10) return r = this.lat0, t = this.long0, e.x = t, e.y = r, e;
		e.x *= this.con, e.y *= this.con, i = a * this.cons / (2 * this.a * this.k0), r = this.con * ei(this.e, i), t = this.con * W(this.con * this.long0 + Math.atan2(e.x, -1 * e.y));
	} else s = 2 * Math.atan(a * this.cosX0 / (2 * this.a * this.k0 * this.ms1)), t = this.long0, a <= 1e-10 ? n = this.X0 : (n = Math.asin(Math.cos(s) * this.sinX0 + e.y * Math.sin(s) * this.cosX0 / a), t = W(this.long0 + Math.atan2(e.x * Math.sin(s), a * this.cosX0 * Math.cos(s) - e.y * this.sinX0 * Math.sin(s)))), r = -1 * ei(this.e, Math.tan(.5 * (k + n)));
	return e.x = t, e.y = r, e;
}
var B0 = {
	init: C0,
	forward: O0,
	inverse: G0,
	names: [
		"stere",
		"Stereographic_South_Pole",
		"Polar_Stereographic_variant_A",
		"Polar_Stereographic_variant_B",
		"Polar_Stereographic"
	],
	ssfn_: kn
};
function L0() {
	var e = this.lat0;
	this.lambda0 = this.long0;
	var t = Math.sin(e), r = this.a, i = 1 / this.rf, s = 2 * i - Math.pow(i, 2), n = this.e = Math.sqrt(s);
	this.R = this.k0 * r * Math.sqrt(1 - s) / (1 - s * Math.pow(t, 2)), this.alpha = Math.sqrt(1 + s / (1 - s) * Math.pow(Math.cos(e), 4)), this.b0 = Math.asin(t / this.alpha);
	var a = Math.log(Math.tan(Math.PI / 4 + this.b0 / 2)), o = Math.log(Math.tan(Math.PI / 4 + e / 2)), h = Math.log((1 + n * t) / (1 - n * t));
	this.K = a - this.alpha * o + this.alpha * n / 2 * h;
}
function F0(e) {
	var t = Math.log(Math.tan(Math.PI / 4 - e.y / 2)), r = this.e / 2 * Math.log((1 + this.e * Math.sin(e.y)) / (1 - this.e * Math.sin(e.y))), i = -this.alpha * (t + r) + this.K, s = 2 * (Math.atan(Math.exp(i)) - Math.PI / 4), n = this.alpha * (e.x - this.lambda0), a = Math.atan(Math.sin(n) / (Math.sin(this.b0) * Math.tan(s) + Math.cos(this.b0) * Math.cos(n))), o = Math.asin(Math.cos(this.b0) * Math.sin(s) - Math.sin(this.b0) * Math.cos(s) * Math.cos(n));
	return e.y = this.R / 2 * Math.log((1 + Math.sin(o)) / (1 - Math.sin(o))) + this.y0, e.x = this.R * a + this.x0, e;
}
function D0(e) {
	for (var t = e.x - this.x0, r = e.y - this.y0, i = t / this.R, s = 2 * (Math.atan(Math.exp(r / this.R)) - Math.PI / 4), n = Math.asin(Math.cos(this.b0) * Math.sin(s) + Math.sin(this.b0) * Math.cos(s) * Math.cos(i)), a = Math.atan(Math.sin(i) / (Math.cos(this.b0) * Math.cos(i) - Math.sin(this.b0) * Math.tan(s))), o = this.lambda0 + a / this.alpha, h = 0, c = n, u = -1e3, l = 0; Math.abs(c - u) > 1e-7;) {
		if (++l > 20) return;
		h = 1 / this.alpha * (Math.log(Math.tan(Math.PI / 4 + n / 2)) - this.K) + this.e * Math.log(Math.tan(Math.PI / 4 + Math.asin(this.e * Math.sin(c)) / 2)), u = c, c = 2 * Math.atan(Math.exp(h)) - Math.PI / 2;
	}
	return e.x = o, e.y = c, e;
}
var k0 = {
	init: L0,
	forward: F0,
	inverse: D0,
	names: ["somerc"]
}, hr = 1e-7;
function V0(e) {
	var t = [
		"Hotine_Oblique_Mercator",
		"Hotine_Oblique_Mercator_variant_A",
		"Hotine_Oblique_Mercator_Azimuth_Natural_Origin"
	], r = typeof e.projName == "object" ? Object.keys(e.projName)[0] : e.projName;
	return "no_uoff" in e || "no_off" in e || t.indexOf(r) !== -1 || t.indexOf(ph(r)) !== -1;
}
function q0() {
	var e, t, r, i, s, n, a, o, h, c, u = 0, l, f = 0, d = 0, m = 0, y = 0, p = 0, g = 0;
	this.no_off = V0(this), this.no_rot = "no_rot" in this;
	var _ = !1;
	"alpha" in this && (_ = !0);
	var M = !1;
	if ("rectified_grid_angle" in this && (M = !0), _ && (g = this.alpha), M && (u = this.rectified_grid_angle), _ || M) f = this.longc;
	else if (d = this.long1, y = this.lat1, m = this.long2, p = this.lat2, Math.abs(y - p) <= hr || (e = Math.abs(y)) <= hr || Math.abs(e - k) <= hr || Math.abs(Math.abs(this.lat0) - k) <= hr || Math.abs(Math.abs(p) - k) <= hr) throw new Error();
	var b = 1 - this.es;
	t = Math.sqrt(b), Math.abs(this.lat0) > 1e-10 ? (o = Math.sin(this.lat0), r = Math.cos(this.lat0), e = 1 - this.es * o * o, this.B = r * r, this.B = Math.sqrt(1 + this.es * this.B * this.B / b), this.A = this.B * this.k0 * t / e, i = this.B * t / (r * Math.sqrt(e)), s = i * i - 1, s <= 0 ? s = 0 : (s = Math.sqrt(s), this.lat0 < 0 && (s = -s)), this.E = s += i, this.E *= Math.pow(he(this.e, this.lat0, o), this.B)) : (this.B = 1 / t, this.A = this.k0, this.E = i = s = 1), _ || M ? (_ ? (l = Math.asin(Math.sin(g) / i), M || (u = g)) : (l = u, g = Math.asin(i * Math.sin(l))), this.lam0 = f - Math.asin(.5 * (s - 1 / s) * Math.tan(l)) / this.B) : (n = Math.pow(he(this.e, y, Math.sin(y)), this.B), a = Math.pow(he(this.e, p, Math.sin(p)), this.B), s = this.E / n, h = (a - n) / (a + n), c = this.E * this.E, c = (c - a * n) / (c + a * n), e = d - m, e < -Math.PI ? m -= Qr : e > Math.PI && (m += Qr), this.lam0 = W(.5 * (d + m) - Math.atan(c * Math.tan(.5 * this.B * (d - m)) / h) / this.B), l = Math.atan(2 * Math.sin(this.B * W(d - this.lam0)) / (s - 1 / s)), u = g = Math.asin(i * Math.sin(l))), this.singam = Math.sin(l), this.cosgam = Math.cos(l), this.sinrot = Math.sin(u), this.cosrot = Math.cos(u), this.rB = 1 / this.B, this.ArB = this.A * this.rB, this.BrA = 1 / this.ArB, this.no_off ? this.u_0 = 0 : (this.u_0 = Math.abs(this.ArB * Math.atan(Math.sqrt(i * i - 1) / Math.cos(g))), this.lat0 < 0 && (this.u_0 = -this.u_0)), s = .5 * l, this.v_pole_n = this.ArB * Math.log(Math.tan(ut - s)), this.v_pole_s = this.ArB * Math.log(Math.tan(ut + s));
}
function j0(e) {
	var t = {}, r, i, s, n, a, o, h, c;
	if (e.x = e.x - this.lam0, Math.abs(Math.abs(e.y) - k) > 1e-10) {
		if (a = this.E / Math.pow(he(this.e, e.y, Math.sin(e.y)), this.B), o = 1 / a, r = .5 * (a - o), i = .5 * (a + o), n = Math.sin(this.B * e.x), s = (r * this.singam - n * this.cosgam) / i, Math.abs(Math.abs(s) - 1) < 1e-10) throw new Error();
		c = .5 * this.ArB * Math.log((1 - s) / (1 + s)), o = Math.cos(this.B * e.x), Math.abs(o) < hr ? h = this.A * e.x : h = this.ArB * Math.atan2(r * this.cosgam + n * this.singam, o);
	} else c = e.y > 0 ? this.v_pole_n : this.v_pole_s, h = this.ArB * e.y;
	return this.no_rot ? (t.x = h, t.y = c) : (h -= this.u_0, t.x = c * this.cosrot + h * this.sinrot, t.y = h * this.cosrot - c * this.sinrot), t.x = this.a * t.x + this.x0, t.y = this.a * t.y + this.y0, t;
}
function H0(e) {
	var t, r, i, s, n, a, o, h = {};
	if (e.x = (e.x - this.x0) * (1 / this.a), e.y = (e.y - this.y0) * (1 / this.a), this.no_rot ? (r = e.y, t = e.x) : (r = e.x * this.cosrot - e.y * this.sinrot, t = e.y * this.cosrot + e.x * this.sinrot + this.u_0), i = Math.exp(-this.BrA * r), s = .5 * (i - 1 / i), n = .5 * (i + 1 / i), a = Math.sin(this.BrA * t), o = (a * this.cosgam + s * this.singam) / n, Math.abs(Math.abs(o) - 1) < 1e-10) h.x = 0, h.y = o < 0 ? -k : k;
	else {
		if (h.y = this.E / Math.sqrt((1 + o) / (1 - o)), h.y = ei(this.e, Math.pow(h.y, 1 / this.B)), h.y === 1 / 0) throw new Error();
		h.x = -this.rB * Math.atan2(s * this.cosgam - a * this.singam, Math.cos(this.BrA * t));
	}
	return h.x += this.lam0, h;
}
var $0 = {
	init: q0,
	forward: j0,
	inverse: H0,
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
function Y0() {
	if (this.lat2 || (this.lat2 = this.lat1), this.k0 || (this.k0 = 1), this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, !(Math.abs(this.lat1 + this.lat2) < 1e-10)) {
		var e = this.b / this.a;
		this.e = Math.sqrt(1 - e * e);
		var t = Math.sin(this.lat1), r = Math.cos(this.lat1), i = ue(this.e, t, r), s = he(this.e, this.lat1, t), n = Math.sin(this.lat2), a = Math.cos(this.lat2), o = ue(this.e, n, a), h = he(this.e, this.lat2, n), c = Math.abs(Math.abs(this.lat0) - k) < 1e-10 ? 0 : he(this.e, this.lat0, Math.sin(this.lat0));
		Math.abs(this.lat1 - this.lat2) > 1e-10 ? this.ns = Math.log(i / o) / Math.log(s / h) : this.ns = t, isNaN(this.ns) && (this.ns = t), this.f0 = i / (this.ns * Math.pow(s, this.ns)), this.rh = this.a * this.f0 * Math.pow(c, this.ns), this.title || (this.title = "Lambert Conformal Conic");
	}
}
function X0(e) {
	var t = e.x, r = e.y;
	Math.abs(2 * Math.abs(r) - Math.PI) <= 1e-10 && (r = hi(r) * (k - 2 * hh));
	var i = Math.abs(Math.abs(r) - k), s, n;
	if (i > 1e-10) s = he(this.e, r, Math.sin(r)), n = this.a * this.f0 * Math.pow(s, this.ns);
	else {
		if (i = r * this.ns, i <= 0) return null;
		n = 0;
	}
	var a = this.ns * W(t - this.long0);
	return e.x = this.k0 * (n * Math.sin(a)) + this.x0, e.y = this.k0 * (this.rh - n * Math.cos(a)) + this.y0, e;
}
function K0(e) {
	var t, r, i, s, n, a = (e.x - this.x0) / this.k0, o = this.rh - (e.y - this.y0) / this.k0;
	this.ns > 0 ? (t = Math.sqrt(a * a + o * o), r = 1) : (t = -Math.sqrt(a * a + o * o), r = -1);
	var h = 0;
	if (t !== 0 && (h = Math.atan2(r * a, r * o)), t !== 0 || this.ns > 0) {
		if (r = 1 / this.ns, i = Math.pow(t / (this.a * this.f0), r), s = ei(this.e, i), s === -9999) return null;
	} else s = -k;
	return n = W(h / this.ns + this.long0), e.x = n, e.y = s, e;
}
var J0 = {
	init: Y0,
	forward: X0,
	inverse: K0,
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
function Q0() {
	this.a = 6377397.155, this.es = .006674372230614, this.e = Math.sqrt(this.es), this.lat0 || (this.lat0 = .863937979737193), this.long0 || (this.long0 = .4334234309119251), this.k0 || (this.k0 = .9999), this.s45 = .785398163397448, this.s90 = 2 * this.s45, this.fi0 = this.lat0, this.e2 = this.es, this.e = Math.sqrt(this.e2), this.alfa = Math.sqrt(1 + this.e2 * Math.pow(Math.cos(this.fi0), 4) / (1 - this.e2)), this.uq = 1.04216856380474, this.u0 = Math.asin(Math.sin(this.fi0) / this.alfa), this.g = Math.pow((1 + this.e * Math.sin(this.fi0)) / (1 - this.e * Math.sin(this.fi0)), this.alfa * this.e / 2), this.k = Math.tan(this.u0 / 2 + this.s45) / Math.pow(Math.tan(this.fi0 / 2 + this.s45), this.alfa) * this.g, this.k1 = this.k0, this.n0 = this.a * Math.sqrt(1 - this.e2) / (1 - this.e2 * Math.pow(Math.sin(this.fi0), 2)), this.s0 = 1.37008346281555, this.n = Math.sin(this.s0), this.ro0 = this.k1 * this.n0 / Math.tan(this.s0), this.ad = this.s90 - this.uq;
}
function td(e) {
	var t, r, i, s, n, a, o, h = e.x, c = e.y, u = W(h - this.long0);
	return t = Math.pow((1 + this.e * Math.sin(c)) / (1 - this.e * Math.sin(c)), this.alfa * this.e / 2), r = 2 * (Math.atan(this.k * Math.pow(Math.tan(c / 2 + this.s45), this.alfa) / t) - this.s45), i = -u * this.alfa, s = Math.asin(Math.cos(this.ad) * Math.sin(r) + Math.sin(this.ad) * Math.cos(r) * Math.cos(i)), n = Math.asin(Math.cos(r) * Math.sin(i) / Math.cos(s)), a = this.n * n, o = this.ro0 * Math.pow(Math.tan(this.s0 / 2 + this.s45), this.n) / Math.pow(Math.tan(s / 2 + this.s45), this.n), e.y = o * Math.cos(a) / 1, e.x = o * Math.sin(a) / 1, this.czech || (e.y *= -1, e.x *= -1), e;
}
function ed(e) {
	var t, r, i, s, n, a, o, h, c = e.x;
	e.x = e.y, e.y = c, this.czech || (e.y *= -1, e.x *= -1), a = Math.sqrt(e.x * e.x + e.y * e.y), n = Math.atan2(e.y, e.x), s = n / Math.sin(this.s0), i = 2 * (Math.atan(Math.pow(this.ro0 / a, 1 / this.n) * Math.tan(this.s0 / 2 + this.s45)) - this.s45), t = Math.asin(Math.cos(this.ad) * Math.sin(i) - Math.sin(this.ad) * Math.cos(i) * Math.cos(s)), r = Math.asin(Math.cos(i) * Math.sin(s) / Math.cos(t)), e.x = this.long0 - r / this.alfa, o = t, h = 0;
	var u = 0;
	do
		e.y = 2 * (Math.atan(Math.pow(this.k, -1 / this.alfa) * Math.pow(Math.tan(t / 2 + this.s45), 1 / this.alfa) * Math.pow((1 + this.e * Math.sin(o)) / (1 - this.e * Math.sin(o)), this.e / 2)) - this.s45), Math.abs(o - e.y) < 1e-10 && (h = 1), o = e.y, u += 1;
	while (h === 0 && u < 15);
	return u >= 15 ? null : e;
}
var id = {
	init: Q0,
	forward: td,
	inverse: ed,
	names: ["Krovak", "krovak"]
};
function Dt(e, t, r, i, s) {
	return e * s - t * Math.sin(2 * s) + r * Math.sin(4 * s) - i * Math.sin(6 * s);
}
function ci(e) {
	return 1 - .25 * e * (1 + e / 16 * (3 + 1.25 * e));
}
function li(e) {
	return .375 * e * (1 + .25 * e * (1 + .46875 * e));
}
function ui(e) {
	return .05859375 * e * e * (1 + .75 * e);
}
function fi(e) {
	return e * e * e * (35 / 3072);
}
function Vn(e, t, r) {
	var i = t * r;
	return e / Math.sqrt(1 - i * i);
}
function Be(e) {
	return Math.abs(e) < k ? e : e - hi(e) * Math.PI;
}
function ns(e, t, r, i, s) {
	var n = e / t, a;
	for (var o = 0; o < 15; o++) if (a = (e - (t * n - r * Math.sin(2 * n) + i * Math.sin(4 * n) - s * Math.sin(6 * n))) / (t - 2 * r * Math.cos(2 * n) + 4 * i * Math.cos(4 * n) - 6 * s * Math.cos(6 * n)), n += a, Math.abs(a) <= 1e-10) return n;
	return NaN;
}
function sd() {
	this.sphere || (this.e0 = ci(this.es), this.e1 = li(this.es), this.e2 = ui(this.es), this.e3 = fi(this.es), this.ml0 = this.a * Dt(this.e0, this.e1, this.e2, this.e3, this.lat0));
}
function nd(e) {
	var t, r, i = e.x, s = e.y;
	if (i = W(i - this.long0), this.sphere) t = this.a * Math.asin(Math.cos(s) * Math.sin(i)), r = this.a * (Math.atan2(Math.tan(s), Math.cos(i)) - this.lat0);
	else {
		var n = Math.sin(s), a = Math.cos(s), o = Vn(this.a, this.e, n), h = Math.tan(s) * Math.tan(s), c = i * Math.cos(s), u = c * c, l = this.es * a * a / (1 - this.es), f = this.a * Dt(this.e0, this.e1, this.e2, this.e3, s);
		t = o * c * (1 - u * h * (1 / 6 - (8 - h + 8 * l) * u / 120)), r = f - this.ml0 + o * n / a * u * (.5 + (5 - h + 6 * l) * u / 24);
	}
	return e.x = t + this.x0, e.y = r + this.y0, e;
}
function ad(e) {
	e.x -= this.x0, e.y -= this.y0;
	var t = e.x / this.a, r = e.y / this.a, i, s;
	if (this.sphere) {
		var n = r + this.lat0;
		i = Math.asin(Math.sin(n) * Math.cos(t)), s = Math.atan2(Math.tan(t), Math.cos(n));
	} else {
		var o = ns(this.ml0 / this.a + r, this.e0, this.e1, this.e2, this.e3);
		if (Math.abs(Math.abs(o) - k) <= 1e-10) return e.x = this.long0, e.y = k, r < 0 && (e.y *= -1), e;
		var h = Vn(this.a, this.e, Math.sin(o)), c = h * h * h / this.a / this.a * (1 - this.es), u = Math.pow(Math.tan(o), 2), l = t * this.a / h, f = l * l;
		i = o - h * Math.tan(o) / c * l * l * (.5 - (1 + 3 * u) * l * l / 24), s = l * (1 - f * (u / 3 + (1 + 3 * u) * u * f / 15)) / Math.cos(o);
	}
	return e.x = W(s + this.long0), e.y = Be(i), e;
}
var hd = {
	init: sd,
	forward: nd,
	inverse: ad,
	names: [
		"Cassini",
		"Cassini_Soldner",
		"cass"
	]
};
function Oe(e, t) {
	var r;
	return e > 1e-7 ? (r = e * t, (1 - e * e) * (t / (1 - r * r) - .5 / e * Math.log((1 - r) / (1 + r)))) : 2 * t;
}
function cd() {
	var e = Math.abs(this.lat0);
	if (Math.abs(e - k) < 1e-10 ? this.mode = this.lat0 < 0 ? 1 : 2 : Math.abs(e) < 1e-10 ? this.mode = 3 : this.mode = 4, this.es > 0) {
		var t;
		switch (this.qp = Oe(this.e, 1), this.mmf = .5 / (1 - this.es), this.apa = _d(this.es), this.mode) {
			case 2:
				this.dd = 1;
				break;
			case 1:
				this.dd = 1;
				break;
			case 3:
				this.rq = Math.sqrt(.5 * this.qp), this.dd = 1 / this.rq, this.xmf = 1, this.ymf = .5 * this.qp;
				break;
			case 4: this.rq = Math.sqrt(.5 * this.qp), t = Math.sin(this.lat0), this.sinb1 = Oe(this.e, t) / this.qp, this.cosb1 = Math.sqrt(1 - this.sinb1 * this.sinb1), this.dd = Math.cos(this.lat0) / (Math.sqrt(1 - this.es * t * t) * this.rq * this.cosb1), this.ymf = (this.xmf = this.rq) / this.dd, this.xmf *= this.dd;
		}
	} else this.mode === 4 && (this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0));
}
function ld(e) {
	var t, r, i, s, n, a, o, h, c, u, l = e.x, f = e.y;
	if (l = W(l - this.long0), this.sphere) {
		if (n = Math.sin(f), u = Math.cos(f), i = Math.cos(l), this.mode === this.OBLIQ || this.mode === this.EQUIT) {
			if (r = this.mode === this.EQUIT ? 1 + u * i : 1 + this.sinph0 * n + this.cosph0 * u * i, r <= 1e-10) return null;
			r = Math.sqrt(2 / r), t = r * u * Math.sin(l), r *= this.mode === this.EQUIT ? n : this.cosph0 * n - this.sinph0 * u * i;
		} else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
			if (this.mode === this.N_POLE && (i = -i), Math.abs(f + this.lat0) < 1e-10) return null;
			r = ut - f * .5, r = 2 * (this.mode === this.S_POLE ? Math.cos(r) : Math.sin(r)), t = r * Math.sin(l), r *= i;
		}
	} else {
		switch (o = 0, h = 0, c = 0, i = Math.cos(l), s = Math.sin(l), n = Math.sin(f), a = Oe(this.e, n), (this.mode === this.OBLIQ || this.mode === this.EQUIT) && (o = a / this.qp, h = Math.sqrt(1 - o * o)), this.mode) {
			case this.OBLIQ:
				c = 1 + this.sinb1 * o + this.cosb1 * h * i;
				break;
			case this.EQUIT:
				c = 1 + h * i;
				break;
			case this.N_POLE:
				c = k + f, a = this.qp - a;
				break;
			case this.S_POLE: c = f - k, a = this.qp + a;
		}
		if (Math.abs(c) < 1e-10) return null;
		switch (this.mode) {
			case this.OBLIQ:
			case this.EQUIT:
				c = Math.sqrt(2 / c), this.mode === this.OBLIQ ? r = this.ymf * c * (this.cosb1 * o - this.sinb1 * h * i) : r = (c = Math.sqrt(2 / (1 + h * i))) * o * this.ymf, t = this.xmf * c * h * s;
				break;
			case this.N_POLE:
			case this.S_POLE: a >= 0 ? (t = (c = Math.sqrt(a)) * s, r = i * (this.mode === this.S_POLE ? c : -c)) : t = r = 0;
		}
	}
	return e.x = this.a * t + this.x0, e.y = this.a * r + this.y0, e;
}
function ud(e) {
	e.x -= this.x0, e.y -= this.y0;
	var t = e.x / this.a, r = e.y / this.a, i, s, n, a, o, h, c;
	if (this.sphere) {
		var u = 0, l, f = 0;
		if (l = Math.sqrt(t * t + r * r), s = l * .5, s > 1) return null;
		switch (s = 2 * Math.asin(s), (this.mode === this.OBLIQ || this.mode === this.EQUIT) && (f = Math.sin(s), u = Math.cos(s)), this.mode) {
			case this.EQUIT:
				s = Math.abs(l) <= 1e-10 ? 0 : Math.asin(r * f / l), t *= f, r = u * l;
				break;
			case this.OBLIQ:
				s = Math.abs(l) <= 1e-10 ? this.lat0 : Math.asin(u * this.sinph0 + r * f * this.cosph0 / l), t *= f * this.cosph0, r = (u - Math.sin(s) * this.sinph0) * l;
				break;
			case this.N_POLE:
				r = -r, s = k - s;
				break;
			case this.S_POLE: s -= k;
		}
		i = r === 0 && (this.mode === this.EQUIT || this.mode === this.OBLIQ) ? 0 : Math.atan2(t, r);
	} else {
		if (c = 0, this.mode === this.OBLIQ || this.mode === this.EQUIT) {
			if (t /= this.dd, r *= this.dd, h = Math.sqrt(t * t + r * r), h < 1e-10) return e.x = this.long0, e.y = this.lat0, e;
			a = 2 * Math.asin(.5 * h / this.rq), n = Math.cos(a), t *= a = Math.sin(a), this.mode === this.OBLIQ ? (c = n * this.sinb1 + r * a * this.cosb1 / h, o = this.qp * c, r = h * this.cosb1 * n - r * this.sinb1 * a) : (c = r * a / h, o = this.qp * c, r = h * n);
		} else if (this.mode === this.N_POLE || this.mode === this.S_POLE) {
			if (this.mode === this.N_POLE && (r = -r), o = t * t + r * r, !o) return e.x = this.long0, e.y = this.lat0, e;
			c = 1 - o / this.qp, this.mode === this.S_POLE && (c = -c);
		}
		i = Math.atan2(t, r), s = vd(Math.asin(c), this.apa);
	}
	return e.x = W(this.long0 + i), e.y = s, e;
}
var fd = .3333333333333333, dd = .17222222222222222, md = .10257936507936508, yd = .06388888888888888, gd = .0664021164021164, pd = .016415012942191543;
function _d(e) {
	var t, r = [];
	return r[0] = e * fd, t = e * e, r[0] += t * dd, r[1] = t * yd, t *= e, r[0] += t * md, r[1] += t * gd, r[2] = t * pd, r;
}
function vd(e, t) {
	var r = e + e;
	return e + t[0] * Math.sin(r) + t[1] * Math.sin(r + r) + t[2] * Math.sin(r + r + r);
}
var xd = {
	init: cd,
	forward: ld,
	inverse: ud,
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
function ze(e) {
	return Math.abs(e) > 1 && (e = e > 1 ? 1 : -1), Math.asin(e);
}
function bd() {
	Math.abs(this.lat1 + this.lat2) < 1e-10 || (this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e3 = Math.sqrt(this.es), this.sin_po = Math.sin(this.lat1), this.cos_po = Math.cos(this.lat1), this.t1 = this.sin_po, this.con = this.sin_po, this.ms1 = ue(this.e3, this.sin_po, this.cos_po), this.qs1 = Oe(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat2), this.cos_po = Math.cos(this.lat2), this.t2 = this.sin_po, this.ms2 = ue(this.e3, this.sin_po, this.cos_po), this.qs2 = Oe(this.e3, this.sin_po), this.sin_po = Math.sin(this.lat0), this.cos_po = Math.cos(this.lat0), this.t3 = this.sin_po, this.qs0 = Oe(this.e3, this.sin_po), Math.abs(this.lat1 - this.lat2) > 1e-10 ? this.ns0 = (this.ms1 * this.ms1 - this.ms2 * this.ms2) / (this.qs2 - this.qs1) : this.ns0 = this.con, this.c = this.ms1 * this.ms1 + this.ns0 * this.qs1, this.rh = this.a * Math.sqrt(this.c - this.ns0 * this.qs0) / this.ns0);
}
function Ed(e) {
	var t = e.x, r = e.y;
	this.sin_phi = Math.sin(r), this.cos_phi = Math.cos(r);
	var i = Oe(this.e3, this.sin_phi), s = this.a * Math.sqrt(this.c - this.ns0 * i) / this.ns0, n = this.ns0 * W(t - this.long0), a = s * Math.sin(n) + this.x0, o = this.rh - s * Math.cos(n) + this.y0;
	return e.x = a, e.y = o, e;
}
function wd(e) {
	var t, r, i, s, n, a;
	return e.x -= this.x0, e.y = this.rh - e.y + this.y0, this.ns0 >= 0 ? (t = Math.sqrt(e.x * e.x + e.y * e.y), i = 1) : (t = -Math.sqrt(e.x * e.x + e.y * e.y), i = -1), s = 0, t !== 0 && (s = Math.atan2(i * e.x, i * e.y)), i = t * this.ns0 / this.a, this.sphere ? a = Math.asin((this.c - i * i) / (2 * this.ns0)) : (r = (this.c - i * i) / this.ns0, a = this.phi1z(this.e3, r)), n = W(s / this.ns0 + this.long0), e.x = n, e.y = a, e;
}
function Sd(e, t) {
	var r, i, s, n, a, o = ze(.5 * t);
	if (e < 1e-10) return o;
	for (var h = e * e, c = 1; c <= 25; c++) if (r = Math.sin(o), i = Math.cos(o), s = e * r, n = 1 - s * s, a = .5 * n * n / i * (t / (1 - h) - r / n + .5 / e * Math.log((1 - s) / (1 + s))), o = o + a, Math.abs(a) <= 1e-7) return o;
	return null;
}
var Td = {
	init: bd,
	forward: Ed,
	inverse: wd,
	names: [
		"Albers_Conic_Equal_Area",
		"Albers_Equal_Area",
		"Albers",
		"aea"
	],
	phi1z: Sd
};
function Pd() {
	this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0), this.infinity_dist = 1e3 * this.a, this.rc = 1;
}
function Rd(e) {
	var t, r, i, s, n, a, o, h, c = e.x, u = e.y;
	return i = W(c - this.long0), t = Math.sin(u), r = Math.cos(u), s = Math.cos(i), a = this.sin_p14 * t + this.cos_p14 * r * s, n = 1, a > 0 || Math.abs(a) <= 1e-10 ? (o = this.x0 + this.a * n * r * Math.sin(i) / a, h = this.y0 + this.a * n * (this.cos_p14 * t - this.sin_p14 * r * s) / a) : (o = this.x0 + this.infinity_dist * r * Math.sin(i), h = this.y0 + this.infinity_dist * (this.cos_p14 * t - this.sin_p14 * r * s)), e.x = o, e.y = h, e;
}
function Nd(e) {
	var t, r, i, s, n, a;
	return e.x = (e.x - this.x0) / this.a, e.y = (e.y - this.y0) / this.a, e.x /= this.k0, e.y /= this.k0, (t = Math.sqrt(e.x * e.x + e.y * e.y)) ? (s = Math.atan2(t, this.rc), r = Math.sin(s), i = Math.cos(s), a = ze(i * this.sin_p14 + e.y * r * this.cos_p14 / t), n = Math.atan2(e.x * r, t * this.cos_p14 * i - e.y * this.sin_p14 * r), n = W(this.long0 + n)) : (a = this.phic0, n = 0), e.x = n, e.y = a, e;
}
var Cd = {
	init: Pd,
	forward: Rd,
	inverse: Nd,
	names: ["gnom"]
};
function Od(e, t) {
	var r = 1 - (1 - e * e) / (2 * e) * Math.log((1 - e) / (1 + e));
	if (Math.abs(Math.abs(t) - r) < 1e-6) return t < 0 ? -1 * k : k;
	for (var i = Math.asin(.5 * t), s, n, a, o, h = 0; h < 30; h++) if (n = Math.sin(i), a = Math.cos(i), o = e * n, s = Math.pow(1 - o * o, 2) / (2 * a) * (t / (1 - e * e) - n / (1 - o * o) + .5 / e * Math.log((1 - o) / (1 + o))), i += s, Math.abs(s) <= 1e-10) return i;
	return NaN;
}
function Gd() {
	this.sphere || (this.k0 = ue(this.e, Math.sin(this.lat_ts), Math.cos(this.lat_ts)));
}
function zd(e) {
	var t = e.x, r = e.y, i, s, n = W(t - this.long0);
	if (this.sphere) i = this.x0 + this.a * n * Math.cos(this.lat_ts), s = this.y0 + this.a * Math.sin(r) / Math.cos(this.lat_ts);
	else {
		var a = Oe(this.e, Math.sin(r));
		i = this.x0 + this.a * this.k0 * n, s = this.y0 + this.a * a * .5 / this.k0;
	}
	return e.x = i, e.y = s, e;
}
function Bd(e) {
	e.x -= this.x0, e.y -= this.y0;
	var t, r;
	return this.sphere ? (t = W(this.long0 + e.x / this.a / Math.cos(this.lat_ts)), r = Math.asin(e.y / this.a * Math.cos(this.lat_ts))) : (r = Od(this.e, 2 * e.y * this.k0 / this.a), t = W(this.long0 + e.x / (this.a * this.k0))), e.x = t, e.y = r, e;
}
var Fd = {
	init: Gd,
	forward: zd,
	inverse: Bd,
	names: ["cea"]
};
function Dd() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Equidistant Cylindrical (Plate Carre)", this.rc = Math.cos(this.lat_ts);
}
function Ud(e) {
	var t = e.x, r = e.y, i = W(t - this.long0), s = Be(r - this.lat0);
	return e.x = this.x0 + this.a * i * this.rc, e.y = this.y0 + this.a * s, e;
}
function kd(e) {
	var t = e.x, r = e.y;
	return e.x = W(this.long0 + (t - this.x0) / (this.a * this.rc)), e.y = Be(this.lat0 + (r - this.y0) / this.a), e;
}
var qd = {
	init: Dd,
	forward: Ud,
	inverse: kd,
	names: [
		"Equirectangular",
		"Equidistant_Cylindrical",
		"Equidistant_Cylindrical_Spherical",
		"eqc"
	]
}, ro = 20;
function jd() {
	this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = ci(this.es), this.e1 = li(this.es), this.e2 = ui(this.es), this.e3 = fi(this.es), this.ml0 = this.a * Dt(this.e0, this.e1, this.e2, this.e3, this.lat0);
}
function Hd(e) {
	var t = e.x, r = e.y, i, s, n, a = W(t - this.long0);
	if (n = a * Math.sin(r), this.sphere) Math.abs(r) <= 1e-10 ? (i = this.a * a, s = -1 * this.a * this.lat0) : (i = this.a * Math.sin(n) / Math.tan(r), s = this.a * (Be(r - this.lat0) + (1 - Math.cos(n)) / Math.tan(r)));
	else if (Math.abs(r) <= 1e-10) i = this.a * a, s = -1 * this.ml0;
	else {
		var o = Vn(this.a, this.e, Math.sin(r)) / Math.tan(r);
		i = o * Math.sin(n), s = this.a * Dt(this.e0, this.e1, this.e2, this.e3, r) - this.ml0 + o * (1 - Math.cos(n));
	}
	return e.x = i + this.x0, e.y = s + this.y0, e;
}
function Wd(e) {
	var t, r, i = e.x - this.x0, s = e.y - this.y0, n, a, o, h, c;
	if (this.sphere) if (Math.abs(s + this.a * this.lat0) <= 1e-10) t = W(i / this.a + this.long0), r = 0;
	else {
		a = this.lat0 + s / this.a, o = i * i / this.a / this.a + a * a, h = a;
		var u;
		for (n = ro; n; --n) if (u = Math.tan(h), c = -1 * (a * (h * u + 1) - h - .5 * (h * h + o) * u) / ((h - a) / u - 1), h += c, Math.abs(c) <= 1e-10) {
			r = h;
			break;
		}
		t = W(this.long0 + Math.asin(i * Math.tan(h) / this.a) / Math.sin(r));
	}
	else if (Math.abs(s + this.ml0) <= 1e-10) r = 0, t = W(this.long0 + i / this.a);
	else {
		a = (this.ml0 + s) / this.a, o = i * i / this.a / this.a + a * a, h = a;
		var l, f, d, m, y;
		for (n = ro; n; --n) if (y = this.e * Math.sin(h), l = Math.sqrt(1 - y * y) * Math.tan(h), f = this.a * Dt(this.e0, this.e1, this.e2, this.e3, h), d = this.e0 - 2 * this.e1 * Math.cos(2 * h) + 4 * this.e2 * Math.cos(4 * h) - 6 * this.e3 * Math.cos(6 * h), m = f / this.a, c = (a * (l * m + 1) - m - .5 * l * (m * m + o)) / (this.es * Math.sin(2 * h) * (m * m + o - 2 * a * m) / (4 * l) + (a - m) * (l * d - 2 / Math.sin(2 * h)) - d), h -= c, Math.abs(c) <= 1e-10) {
			r = h;
			break;
		}
		l = Math.sqrt(1 - this.es * Math.pow(Math.sin(r), 2)) * Math.tan(r), t = W(this.long0 + Math.asin(i * l / this.a) / Math.sin(r));
	}
	return e.x = t, e.y = r, e;
}
var Yd = {
	init: jd,
	forward: Hd,
	inverse: Wd,
	names: [
		"Polyconic",
		"American_Polyconic",
		"poly"
	]
};
function Xd() {
	this.A = [], this.A[1] = .6399175073, this.A[2] = -.1358797613, this.A[3] = .063294409, this.A[4] = -.02526853, this.A[5] = .0117879, this.A[6] = -.0055161, this.A[7] = .0026906, this.A[8] = -.001333, this.A[9] = 67e-5, this.A[10] = -34e-5, this.B_re = [], this.B_im = [], this.B_re[1] = .7557853228, this.B_im[1] = 0, this.B_re[2] = .249204646, this.B_im[2] = .003371507, this.B_re[3] = -.001541739, this.B_im[3] = .04105856, this.B_re[4] = -.10162907, this.B_im[4] = .01727609, this.B_re[5] = -.26623489, this.B_im[5] = -.36249218, this.B_re[6] = -.6870983, this.B_im[6] = -1.1651967, this.C_re = [], this.C_im = [], this.C_re[1] = 1.3231270439, this.C_im[1] = 0, this.C_re[2] = -.577245789, this.C_im[2] = -.007809598, this.C_re[3] = .508307513, this.C_im[3] = -.112208952, this.C_re[4] = -.15094762, this.C_im[4] = .18200602, this.C_re[5] = 1.01418179, this.C_im[5] = 1.64497696, this.C_re[6] = 1.9660549, this.C_im[6] = 2.5127645, this.D = [], this.D[1] = 1.5627014243, this.D[2] = .5185406398, this.D[3] = -.03333098, this.D[4] = -.1052906, this.D[5] = -.0368594, this.D[6] = .007317, this.D[7] = .0122, this.D[8] = .00394, this.D[9] = -.0013;
}
function Kd(e) {
	var t, r = e.x, i = e.y - this.lat0, s = r - this.long0, n = i / Hr * 1e-5, a = s, o = 1, h = 0;
	for (t = 1; t <= 10; t++) o = o * n, h = h + this.A[t] * o;
	var c = h, u = a, l = 1, f = 0, d, m, y = 0, p = 0;
	for (t = 1; t <= 6; t++) d = l * c - f * u, m = f * c + l * u, l = d, f = m, y = y + this.B_re[t] * l - this.B_im[t] * f, p = p + this.B_im[t] * l + this.B_re[t] * f;
	return e.x = p * this.a + this.x0, e.y = y * this.a + this.y0, e;
}
function Zd(e) {
	var t, r = e.x, i = e.y, s = r - this.x0, n = (i - this.y0) / this.a, a = s / this.a, o = 1, h = 0, c, u, l = 0, f = 0;
	for (t = 1; t <= 6; t++) c = o * n - h * a, u = h * n + o * a, o = c, h = u, l = l + this.C_re[t] * o - this.C_im[t] * h, f = f + this.C_im[t] * o + this.C_re[t] * h;
	for (var d = 0; d < this.iterations; d++) {
		var m = l, y = f, p, g, _ = n, M = a;
		for (t = 2; t <= 6; t++) p = m * l - y * f, g = y * l + m * f, m = p, y = g, _ = _ + (t - 1) * (this.B_re[t] * m - this.B_im[t] * y), M = M + (t - 1) * (this.B_im[t] * m + this.B_re[t] * y);
		m = 1, y = 0;
		var b = this.B_re[1], w = this.B_im[1];
		for (t = 2; t <= 6; t++) p = m * l - y * f, g = y * l + m * f, m = p, y = g, b = b + t * (this.B_re[t] * m - this.B_im[t] * y), w = w + t * (this.B_im[t] * m + this.B_re[t] * y);
		var E = b * b + w * w;
		l = (_ * b + M * w) / E, f = (M * b - _ * w) / E;
	}
	var A = l, I = f, G = 1, T = 0;
	for (t = 1; t <= 9; t++) G = G * A, T = T + this.D[t] * G;
	var C = this.lat0 + T * Hr * 1e5;
	return e.x = this.long0 + I, e.y = C, e;
}
var Qd = {
	init: Xd,
	forward: Kd,
	inverse: Zd,
	names: ["New_Zealand_Map_Grid", "nzmg"]
};
function t1() {}
function e1(e) {
	var t = e.x, r = e.y, i = W(t - this.long0), s = this.x0 + this.a * i, n = this.y0 + this.a * Math.log(Math.tan(Math.PI / 4 + r / 2.5)) * 1.25;
	return e.x = s, e.y = n, e;
}
function r1(e) {
	e.x -= this.x0, e.y -= this.y0;
	var t = W(this.long0 + e.x / this.a), r = 2.5 * (Math.atan(Math.exp(.8 * e.y / this.a)) - Math.PI / 4);
	return e.x = t, e.y = r, e;
}
var s1 = {
	init: t1,
	forward: e1,
	inverse: r1,
	names: ["Miller_Cylindrical", "mill"]
}, n1 = 20;
function a1() {
	this.sphere ? (this.n = 1, this.m = 0, this.es = 0, this.C_y = Math.sqrt((this.m + 1) / this.n), this.C_x = this.C_y / (this.m + 1)) : this.en = Bn(this.es);
}
function o1(e) {
	var t, r, i = e.x, s = e.y;
	if (i = W(i - this.long0), this.sphere) {
		if (!this.m) s = this.n !== 1 ? Math.asin(this.n * Math.sin(s)) : s;
		else for (var n = this.n * Math.sin(s), a = n1; a; --a) {
			var o = (this.m * s + Math.sin(s) - n) / (this.m + Math.cos(s));
			if (s -= o, Math.abs(o) < 1e-10) break;
		}
		t = this.a * this.C_x * i * (this.m + Math.cos(s)), r = this.a * this.C_y * s;
	} else {
		var h = Math.sin(s), c = Math.cos(s);
		r = this.a * Sr(s, h, c, this.en), t = this.a * i * c / Math.sqrt(1 - this.es * h * h);
	}
	return e.x = t, e.y = r, e;
}
function h1(e) {
	var t, r, i, s;
	return e.x -= this.x0, i = e.x / this.a, e.y -= this.y0, t = e.y / this.a, this.sphere ? (t /= this.C_y, i = i / (this.C_x * (this.m + Math.cos(t))), this.m ? t = ze((this.m * t + Math.sin(t)) / this.n) : this.n !== 1 && (t = ze(Math.sin(t) / this.n)), i = W(i + this.long0), t = Be(t)) : (t = Ln(e.y / this.a, this.es, this.en), s = Math.abs(t), s < k ? (s = Math.sin(t), r = this.long0 + e.x * Math.sqrt(1 - this.es * s * s) / (this.a * Math.cos(t)), i = W(r)) : s - 1e-10 < k && (i = this.long0)), e.x = i, e.y = t, e;
}
var l1 = {
	init: a1,
	forward: o1,
	inverse: h1,
	names: ["Sinusoidal", "sinu"]
};
function u1() {}
function f1(e) {
	for (var t = e.x, r = e.y, i = W(t - this.long0), s = r, n = Math.PI * Math.sin(r);;) {
		var a = -(s + Math.sin(s) - n) / (1 + Math.cos(s));
		if (s += a, Math.abs(a) < 1e-10) break;
	}
	s /= 2, Math.PI / 2 - Math.abs(r) < 1e-10 && (i = 0);
	var o = .900316316158 * this.a * i * Math.cos(s) + this.x0, h = 1.4142135623731 * this.a * Math.sin(s) + this.y0;
	return e.x = o, e.y = h, e;
}
function d1(e) {
	var t, r;
	e.x -= this.x0, e.y -= this.y0, r = e.y / (1.4142135623731 * this.a), Math.abs(r) > .999999999999 && (r = .999999999999), t = Math.asin(r);
	var i = W(this.long0 + e.x / (.900316316158 * this.a * Math.cos(t)));
	i < -Math.PI && (i = -Math.PI), i > Math.PI && (i = Math.PI), r = (2 * t + Math.sin(2 * t)) / Math.PI, Math.abs(r) > 1 && (r = 1);
	var s = Math.asin(r);
	return e.x = i, e.y = s, e;
}
var y1 = {
	init: u1,
	forward: f1,
	inverse: d1,
	names: ["Mollweide", "moll"]
};
function g1() {
	Math.abs(this.lat1 + this.lat2) < 1e-10 || (this.lat2 = this.lat2 || this.lat1, this.temp = this.b / this.a, this.es = 1 - Math.pow(this.temp, 2), this.e = Math.sqrt(this.es), this.e0 = ci(this.es), this.e1 = li(this.es), this.e2 = ui(this.es), this.e3 = fi(this.es), this.sin_phi = Math.sin(this.lat1), this.cos_phi = Math.cos(this.lat1), this.ms1 = ue(this.e, this.sin_phi, this.cos_phi), this.ml1 = Dt(this.e0, this.e1, this.e2, this.e3, this.lat1), Math.abs(this.lat1 - this.lat2) < 1e-10 ? this.ns = this.sin_phi : (this.sin_phi = Math.sin(this.lat2), this.cos_phi = Math.cos(this.lat2), this.ms2 = ue(this.e, this.sin_phi, this.cos_phi), this.ml2 = Dt(this.e0, this.e1, this.e2, this.e3, this.lat2), this.ns = (this.ms1 - this.ms2) / (this.ml2 - this.ml1)), this.g = this.ml1 + this.ms1 / this.ns, this.ml0 = Dt(this.e0, this.e1, this.e2, this.e3, this.lat0), this.rh = this.a * (this.g - this.ml0));
}
function p1(e) {
	var t = e.x, r = e.y, i;
	if (this.sphere) i = this.a * (this.g - r);
	else {
		var s = Dt(this.e0, this.e1, this.e2, this.e3, r);
		i = this.a * (this.g - s);
	}
	var n = this.ns * W(t - this.long0), a = this.x0 + i * Math.sin(n), o = this.y0 + this.rh - i * Math.cos(n);
	return e.x = a, e.y = o, e;
}
function _1(e) {
	e.x -= this.x0, e.y = this.rh - e.y + this.y0;
	var t, r, i, s;
	this.ns >= 0 ? (r = Math.sqrt(e.x * e.x + e.y * e.y), t = 1) : (r = -Math.sqrt(e.x * e.x + e.y * e.y), t = -1);
	var n = 0;
	if (r !== 0 && (n = Math.atan2(t * e.x, t * e.y)), this.sphere) return s = W(this.long0 + n / this.ns), i = Be(this.g - r / this.a), e.x = s, e.y = i, e;
	return i = ns(this.g - r / this.a, this.e0, this.e1, this.e2, this.e3), s = W(this.long0 + n / this.ns), e.x = s, e.y = i, e;
}
var M1 = {
	init: g1,
	forward: p1,
	inverse: _1,
	names: ["Equidistant_Conic", "eqdc"]
};
function x1() {
	this.R = this.a;
}
function b1(e) {
	var t = e.x, r = e.y, i = W(t - this.long0), s, n;
	Math.abs(r) <= 1e-10 && (s = this.x0 + this.R * i, n = this.y0);
	var a = ze(2 * Math.abs(r / Math.PI));
	(Math.abs(i) <= 1e-10 || Math.abs(Math.abs(r) - k) <= 1e-10) && (s = this.x0, r >= 0 ? n = this.y0 + Math.PI * this.R * Math.tan(.5 * a) : n = this.y0 + Math.PI * this.R * -Math.tan(.5 * a));
	var o = .5 * Math.abs(Math.PI / i - i / Math.PI), h = o * o, c = Math.sin(a), u = Math.cos(a), l = u / (c + u - 1), f = l * l, d = l * (2 / c - 1), m = d * d, y = Math.PI * this.R * (o * (l - m) + Math.sqrt(h * (l - m) * (l - m) - (m + h) * (f - m))) / (m + h);
	i < 0 && (y = -y), s = this.x0 + y;
	var p = h + l;
	return y = Math.PI * this.R * (d * p - o * Math.sqrt((m + h) * (h + 1) - p * p)) / (m + h), r >= 0 ? n = this.y0 + y : n = this.y0 - y, e.x = s, e.y = n, e;
}
function E1(e) {
	var t, r, i, s, n, a, o, h, c, u, l, f, d;
	return e.x -= this.x0, e.y -= this.y0, l = Math.PI * this.R, i = e.x / l, s = e.y / l, n = i * i + s * s, a = -Math.abs(s) * (1 + n), o = a - 2 * s * s + i * i, h = -2 * a + 1 + 2 * s * s + n * n, d = s * s / h + (2 * o * o * o / h / h / h - 9 * a * o / h / h) / 27, c = (a - o * o / 3 / h) / h, u = 2 * Math.sqrt(-c / 3), l = 3 * d / c / u, Math.abs(l) > 1 && (l >= 0 ? l = 1 : l = -1), f = Math.acos(l) / 3, e.y >= 0 ? r = (-u * Math.cos(f + Math.PI / 3) - o / 3 / h) * Math.PI : r = -(-u * Math.cos(f + Math.PI / 3) - o / 3 / h) * Math.PI, Math.abs(i) < 1e-10 ? t = this.long0 : t = W(this.long0 + Math.PI * (n - 1 + Math.sqrt(1 + 2 * (i * i - s * s) + n * n)) / 2 / i), e.x = t, e.y = r, e;
}
var S1 = {
	init: x1,
	forward: b1,
	inverse: E1,
	names: [
		"Van_der_Grinten_I",
		"VanDerGrinten",
		"Van_der_Grinten",
		"vandg"
	]
};
function A1(e, t, r, i, s, n) {
	const a = i - t, o = Math.atan((1 - n) * Math.tan(e)), h = Math.atan((1 - n) * Math.tan(r)), c = Math.sin(o), u = Math.cos(o), l = Math.sin(h), f = Math.cos(h);
	let d = a, m, y = 100, p, g, _, M, b, w, E, A, I, G, T, C, z, O;
	do {
		if (p = Math.sin(d), g = Math.cos(d), _ = Math.sqrt(f * p * (f * p) + (u * l - c * f * g) * (u * l - c * f * g)), _ === 0) return {
			azi1: 0,
			s12: 0
		};
		M = c * l + u * f * g, b = Math.atan2(_, M), w = u * f * p / _, E = 1 - w * w, A = E !== 0 ? M - 2 * c * l / E : 0, I = n / 16 * E * (4 + n * (4 - 3 * E)), m = d, d = a + (1 - I) * n * w * (b + I * _ * (A + I * M * (-1 + 2 * A * A)));
	} while (Math.abs(d - m) > 1e-12 && --y > 0);
	return y === 0 ? {
		azi1: NaN,
		s12: NaN
	} : (G = E * (s * s - s * (1 - n) * (s * (1 - n))) / (s * (1 - n) * (s * (1 - n))), T = 1 + G / 16384 * (4096 + G * (-768 + G * (320 - 175 * G))), C = G / 1024 * (256 + G * (-128 + G * (74 - 47 * G))), z = C * _ * (A + C / 4 * (M * (-1 + 2 * A * A) - C / 6 * A * (-3 + 4 * _ * _) * (-3 + 4 * A * A))), O = s * (1 - n) * T * (b - z), {
		azi1: Math.atan2(f * p, u * l - c * f * g),
		s12: O
	});
}
function T1(e, t, r, i, s, n) {
	const a = Math.atan((1 - n) * Math.tan(e)), o = Math.sin(a), h = Math.cos(a), c = Math.sin(r), u = Math.cos(r), l = Math.atan2(o, h * u), f = h * c, d = 1 - f * f, m = d * (s * s - s * (1 - n) * (s * (1 - n))) / (s * (1 - n) * (s * (1 - n))), y = 1 + m / 16384 * (4096 + m * (-768 + m * (320 - 175 * m))), p = m / 1024 * (256 + m * (-128 + m * (74 - 47 * m)));
	let g = i / (s * (1 - n) * y), _, M = 100, b, w, E, A;
	do
		b = Math.cos(2 * l + g), w = Math.sin(g), E = Math.cos(g), A = p * w * (b + p / 4 * (E * (-1 + 2 * b * b) - p / 6 * b * (-3 + 4 * w * w) * (-3 + 4 * b * b))), _ = g, g = i / (s * (1 - n) * y) + A;
	while (Math.abs(g - _) > 1e-12 && --M > 0);
	if (M === 0) return {
		lat2: NaN,
		lon2: NaN
	};
	const I = o * w - h * E * u, G = Math.atan2(o * E + h * w * u, (1 - n) * Math.sqrt(f * f + I * I)), T = Math.atan2(w * c, h * E - o * w * u), C = n / 16 * d * (4 + n * (4 - 3 * d));
	return {
		lat2: G,
		lon2: t + (T - (1 - C) * n * f * (g + C * w * (b + C * E * (-1 + 2 * b * b))))
	};
}
function P1() {
	this.sin_p12 = Math.sin(this.lat0), this.cos_p12 = Math.cos(this.lat0), this.f = this.es / (1 + Math.sqrt(1 - this.es));
}
function R1(e) {
	var t = e.x, r = e.y, i = Math.sin(e.y), s = Math.cos(e.y), n = W(t - this.long0), a, o, h, c, u, l, f, d, m, y, p;
	return this.sphere ? Math.abs(this.sin_p12 - 1) <= 1e-10 ? (e.x = this.x0 + this.a * (k - r) * Math.sin(n), e.y = this.y0 - this.a * (k - r) * Math.cos(n), e) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (e.x = this.x0 + this.a * (k + r) * Math.sin(n), e.y = this.y0 + this.a * (k + r) * Math.cos(n), e) : (m = this.sin_p12 * i + this.cos_p12 * s * Math.cos(n), f = Math.acos(m), d = f ? f / Math.sin(f) : 1, e.x = this.x0 + this.a * d * s * Math.sin(n), e.y = this.y0 + this.a * d * (this.cos_p12 * i - this.sin_p12 * s * Math.cos(n)), e) : (a = ci(this.es), o = li(this.es), h = ui(this.es), c = fi(this.es), Math.abs(this.sin_p12 - 1) <= 1e-10 ? (u = this.a * Dt(a, o, h, c, k), l = this.a * Dt(a, o, h, c, r), e.x = this.x0 + (u - l) * Math.sin(n), e.y = this.y0 - (u - l) * Math.cos(n), e) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (u = this.a * Dt(a, o, h, c, k), l = this.a * Dt(a, o, h, c, r), e.x = this.x0 + (u + l) * Math.sin(n), e.y = this.y0 + (u + l) * Math.cos(n), e) : Math.abs(t) < 1e-10 && Math.abs(r - this.lat0) < 1e-10 ? (e.x = e.y = 0, e) : (y = A1(this.lat0, this.long0, r, t, this.a, this.f), p = y.azi1, e.x = y.s12 * Math.sin(p), e.y = y.s12 * Math.cos(p), e));
}
function N1(e) {
	e.x -= this.x0, e.y -= this.y0;
	var t, r, i, s, n, a, o, h, c, u, l, f, d, m, y, p;
	return this.sphere ? (t = Math.sqrt(e.x * e.x + e.y * e.y), t > 2 * k * this.a ? void 0 : (r = t / this.a, i = Math.sin(r), s = Math.cos(r), n = this.long0, Math.abs(t) <= 1e-10 ? a = this.lat0 : (a = ze(s * this.sin_p12 + e.y * i * this.cos_p12 / t), o = Math.abs(this.lat0) - k, Math.abs(o) <= 1e-10 ? this.lat0 >= 0 ? n = W(this.long0 + Math.atan2(e.x, -e.y)) : n = W(this.long0 - Math.atan2(-e.x, e.y)) : n = W(this.long0 + Math.atan2(e.x * i, t * this.cos_p12 * s - e.y * this.sin_p12 * i))), e.x = n, e.y = a, e)) : (h = ci(this.es), c = li(this.es), u = ui(this.es), l = fi(this.es), Math.abs(this.sin_p12 - 1) <= 1e-10 ? (f = this.a * Dt(h, c, u, l, k), t = Math.sqrt(e.x * e.x + e.y * e.y), d = f - t, a = ns(d / this.a, h, c, u, l), n = W(this.long0 + Math.atan2(e.x, -1 * e.y)), e.x = n, e.y = a, e) : Math.abs(this.sin_p12 + 1) <= 1e-10 ? (f = this.a * Dt(h, c, u, l, k), t = Math.sqrt(e.x * e.x + e.y * e.y), d = t - f, a = ns(d / this.a, h, c, u, l), n = W(this.long0 + Math.atan2(e.x, e.y)), e.x = n, e.y = a, e) : (m = Math.atan2(e.x, e.y), y = Math.sqrt(e.x * e.x + e.y * e.y), p = T1(this.lat0, this.long0, m, y, this.a, this.f), e.x = p.lon2, e.y = p.lat2, e));
}
var C1 = {
	init: P1,
	forward: R1,
	inverse: N1,
	names: ["Azimuthal_Equidistant", "aeqd"]
};
function O1() {
	this.sin_p14 = Math.sin(this.lat0), this.cos_p14 = Math.cos(this.lat0);
}
function G1(e) {
	var t, r, i, s, n, a, o, h, c = e.x, u = e.y;
	return i = W(c - this.long0), t = Math.sin(u), r = Math.cos(u), s = Math.cos(i), a = this.sin_p14 * t + this.cos_p14 * r * s, n = 1, (a > 0 || Math.abs(a) <= 1e-10) && (o = this.a * n * r * Math.sin(i), h = this.y0 + this.a * n * (this.cos_p14 * t - this.sin_p14 * r * s)), e.x = o, e.y = h, e;
}
function z1(e) {
	var t, r, i, s, n, a, o;
	return e.x -= this.x0, e.y -= this.y0, t = Math.sqrt(e.x * e.x + e.y * e.y), r = ze(t / this.a), i = Math.sin(r), s = Math.cos(r), a = this.long0, Math.abs(t) <= 1e-10 ? (o = this.lat0, e.x = a, e.y = o, e) : (o = ze(s * this.sin_p14 + e.y * i * this.cos_p14 / t), n = Math.abs(this.lat0) - k, Math.abs(n) <= 1e-10 ? (this.lat0 >= 0 ? a = W(this.long0 + Math.atan2(e.x, -e.y)) : a = W(this.long0 - Math.atan2(-e.x, e.y)), e.x = a, e.y = o, e) : (a = W(this.long0 + Math.atan2(e.x * i, t * this.cos_p14 * s - e.y * this.sin_p14 * i)), e.x = a, e.y = o, e));
}
var L1 = {
	init: O1,
	forward: G1,
	inverse: z1,
	names: ["ortho"]
}, wt = {
	FRONT: 1,
	RIGHT: 2,
	BACK: 3,
	LEFT: 4,
	TOP: 5,
	BOTTOM: 6
}, ft = {
	AREA_0: 1,
	AREA_1: 2,
	AREA_2: 3,
	AREA_3: 4
};
function F1() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.lat0 = this.lat0 || 0, this.long0 = this.long0 || 0, this.lat_ts = this.lat_ts || 0, this.title = this.title || "Quadrilateralized Spherical Cube", this.lat0 >= k - ut / 2 ? this.face = wt.TOP : this.lat0 <= -(k - ut / 2) ? this.face = wt.BOTTOM : Math.abs(this.long0) <= ut ? this.face = wt.FRONT : Math.abs(this.long0) <= k + ut ? this.face = this.long0 > 0 ? wt.RIGHT : wt.LEFT : this.face = wt.BACK, this.es !== 0 && (this.one_minus_f = 1 - (this.a - this.b) / this.a, this.one_minus_f_squared = this.one_minus_f * this.one_minus_f);
}
function D1(e) {
	var t = {
		x: 0,
		y: 0
	}, r, i, s, n, a, o, h = { value: 0 };
	if (e.x -= this.long0, this.es !== 0 ? r = Math.atan(this.one_minus_f_squared * Math.tan(e.y)) : r = e.y, i = e.x, this.face === wt.TOP) n = k - r, i >= ut && i <= k + ut ? (h.value = ft.AREA_0, s = i - k) : i > k + ut || i <= -(k + ut) ? (h.value = ft.AREA_1, s = i > 0 ? i - Nt : i + Nt) : i > -(k + ut) && i <= -ut ? (h.value = ft.AREA_2, s = i + k) : (h.value = ft.AREA_3, s = i);
	else if (this.face === wt.BOTTOM) n = k + r, i >= ut && i <= k + ut ? (h.value = ft.AREA_0, s = -i + k) : i < ut && i >= -ut ? (h.value = ft.AREA_1, s = -i) : i < -ut && i >= -(k + ut) ? (h.value = ft.AREA_2, s = -i - k) : (h.value = ft.AREA_3, s = i > 0 ? -i + Nt : -i - Nt);
	else {
		var c, u, l, f, d, m, y;
		this.face === wt.RIGHT ? i = pr(i, +k) : this.face === wt.BACK ? i = pr(i, +Nt) : this.face === wt.LEFT && (i = pr(i, -k)), f = Math.sin(r), d = Math.cos(r), m = Math.sin(i), y = Math.cos(i), c = d * y, u = d * m, l = f, this.face === wt.FRONT ? (n = Math.acos(c), s = Oi(n, l, u, h)) : this.face === wt.RIGHT ? (n = Math.acos(u), s = Oi(n, l, -c, h)) : this.face === wt.BACK ? (n = Math.acos(-c), s = Oi(n, l, -u, h)) : this.face === wt.LEFT ? (n = Math.acos(-u), s = Oi(n, l, c, h)) : (n = s = 0, h.value = ft.AREA_0);
	}
	return o = Math.atan(12 / Nt * (s + Math.acos(Math.sin(s) * Math.cos(ut)) - k)), a = Math.sqrt((1 - Math.cos(n)) / (Math.cos(o) * Math.cos(o)) / (1 - Math.cos(Math.atan(1 / Math.cos(s))))), h.value === ft.AREA_1 ? o += k : h.value === ft.AREA_2 ? o += Nt : h.value === ft.AREA_3 && (o += 1.5 * Nt), t.x = a * Math.cos(o), t.y = a * Math.sin(o), t.x = t.x * this.a + this.x0, t.y = t.y * this.a + this.y0, e.x = t.x, e.y = t.y, e;
}
function U1(e) {
	var t = {
		lam: 0,
		phi: 0
	}, r, i, s, n, a, o, h, c, u, l = { value: 0 };
	if (e.x = (e.x - this.x0) / this.a, e.y = (e.y - this.y0) / this.a, i = Math.atan(Math.sqrt(e.x * e.x + e.y * e.y)), r = Math.atan2(e.y, e.x), e.x >= 0 && e.x >= Math.abs(e.y) ? l.value = ft.AREA_0 : e.y >= 0 && e.y >= Math.abs(e.x) ? (l.value = ft.AREA_1, r -= k) : e.x < 0 && -e.x >= Math.abs(e.y) ? (l.value = ft.AREA_2, r = r < 0 ? r + Nt : r - Nt) : (l.value = ft.AREA_3, r += k), u = Nt / 12 * Math.tan(r), a = Math.sin(u) / (Math.cos(u) - 1 / Math.sqrt(2)), o = Math.atan(a), s = Math.cos(r), n = Math.tan(i), h = 1 - s * s * n * n * (1 - Math.cos(Math.atan(1 / Math.cos(o)))), h < -1 ? h = -1 : h > 1 && (h = 1), this.face === wt.TOP) c = Math.acos(h), t.phi = k - c, l.value === ft.AREA_0 ? t.lam = o + k : l.value === ft.AREA_1 ? t.lam = o < 0 ? o + Nt : o - Nt : l.value === ft.AREA_2 ? t.lam = o - k : t.lam = o;
	else if (this.face === wt.BOTTOM) c = Math.acos(h), t.phi = c - k, l.value === ft.AREA_0 ? t.lam = -o + k : l.value === ft.AREA_1 ? t.lam = -o : l.value === ft.AREA_2 ? t.lam = -o - k : t.lam = o < 0 ? -o - Nt : -o + Nt;
	else {
		var f = h, d, m;
		u = f * f, u >= 1 ? m = 0 : m = Math.sqrt(1 - u) * Math.sin(o), u += m * m, u >= 1 ? d = 0 : d = Math.sqrt(1 - u), l.value === ft.AREA_1 ? (u = d, d = -m, m = u) : l.value === ft.AREA_2 ? (d = -d, m = -m) : l.value === ft.AREA_3 && (u = d, d = m, m = -u), this.face === wt.RIGHT ? (u = f, f = -d, d = u) : this.face === wt.BACK ? (f = -f, d = -d) : this.face === wt.LEFT && (u = f, f = d, d = -u), t.phi = Math.acos(-m) - k, t.lam = Math.atan2(d, f), this.face === wt.RIGHT ? t.lam = pr(t.lam, -k) : this.face === wt.BACK ? t.lam = pr(t.lam, -Nt) : this.face === wt.LEFT && (t.lam = pr(t.lam, +k));
	}
	if (this.es !== 0) {
		var y = t.phi < 0 ? 1 : 0, p = Math.tan(t.phi), g = this.b / Math.sqrt(p * p + this.one_minus_f_squared);
		t.phi = Math.atan(Math.sqrt(this.a * this.a - g * g) / (this.one_minus_f * g)), y && (t.phi = -t.phi);
	}
	return t.lam += this.long0, e.x = t.lam, e.y = t.phi, e;
}
function Oi(e, t, r, i) {
	var s;
	return e < 1e-10 ? (i.value = ft.AREA_0, s = 0) : (s = Math.atan2(t, r), Math.abs(s) <= ut ? i.value = ft.AREA_0 : s > ut && s <= k + ut ? (i.value = ft.AREA_1, s -= k) : s > k + ut || s <= -(k + ut) ? (i.value = ft.AREA_2, s = s >= 0 ? s - Nt : s + Nt) : (i.value = ft.AREA_3, s += k)), s;
}
function pr(e, t) {
	var r = e + t;
	return r < -3.14159265359 ? r += Qr : r > 3.14159265359 && (r -= Qr), r;
}
var V1 = {
	init: F1,
	forward: D1,
	inverse: U1,
	names: [
		"Quadrilateralized Spherical Cube",
		"Quadrilateralized_Spherical_Cube",
		"qsc"
	]
}, pn = [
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
], Vr = [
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
], Nh = .8487, Ih = 1.3523, Ch = Mr / 5, q1 = 1 / Ch, fr = 18, as = function(e, t) {
	return e[0] + t * (e[1] + t * (e[2] + t * e[3]));
}, j1 = function(e, t) {
	return e[1] + t * (2 * e[2] + t * 3 * e[3]);
};
function H1(e, t, r, i) {
	for (var s = t; i; --i) {
		var n = e(s);
		if (s -= n, Math.abs(n) < r) break;
	}
	return s;
}
function W1() {
	this.x0 = this.x0 || 0, this.y0 = this.y0 || 0, this.long0 = this.long0 || 0, this.es = 0, this.title = this.title || "Robinson";
}
function $1(e) {
	var t = W(e.x - this.long0), r = Math.abs(e.y), i = Math.floor(r * Ch);
	i < 0 ? i = 0 : i >= fr && (i = fr - 1), r = Mr * (r - q1 * i);
	var s = {
		x: as(pn[i], r) * t,
		y: as(Vr[i], r)
	};
	return e.y < 0 && (s.y = -s.y), s.x = s.x * this.a * Nh + this.x0, s.y = s.y * this.a * Ih + this.y0, s;
}
function Y1(e) {
	var t = {
		x: (e.x - this.x0) / (this.a * Nh),
		y: Math.abs(e.y - this.y0) / (this.a * Ih)
	};
	if (t.y >= 1) t.x /= pn[fr][0], t.y = e.y < 0 ? -k : k;
	else {
		var r = Math.floor(t.y * fr);
		for (r < 0 ? r = 0 : r >= fr && (r = fr - 1);;) if (Vr[r][0] > t.y) --r;
		else if (Vr[r + 1][0] <= t.y) ++r;
		else break;
		var i = Vr[r], s = 5 * (t.y - i[0]) / (Vr[r + 1][0] - i[0]);
		s = H1(function(n) {
			return (as(i, n) - t.y) / j1(i, n);
		}, s, hh, 100), t.x /= as(pn[r], s), t.y = (5 * r + s) * It, e.y < 0 && (t.y = -t.y);
	}
	return t.x = W(t.x + this.long0), t;
}
var K1 = {
	init: W1,
	forward: $1,
	inverse: Y1,
	names: ["Robinson", "robin"]
};
function Z1() {
	this.name = "geocent";
}
function J1(e) {
	return vh(e, this.es, this.a);
}
function Q1(e) {
	return Mh(e, this.es, this.a, this.b);
}
var em = {
	init: Z1,
	forward: J1,
	inverse: Q1,
	names: [
		"Geocentric",
		"geocentric",
		"geocent",
		"Geocent"
	]
}, Gt = {
	N_POLE: 0,
	S_POLE: 1,
	EQUIT: 2,
	OBLIQ: 3
}, Gr = {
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
function rm() {
	if (Object.keys(Gr).forEach(function(r) {
		if (typeof this[r] > "u") this[r] = Gr[r].def;
		else {
			if (Gr[r].num && isNaN(this[r])) throw new Error("Invalid parameter value, must be numeric " + r + " = " + this[r]);
			Gr[r].num && (this[r] = parseFloat(this[r]));
		}
		Gr[r].degrees && (this[r] = this[r] * It);
	}.bind(this)), Math.abs(Math.abs(this.lat0) - k) < 1e-10 ? this.mode = this.lat0 < 0 ? Gt.S_POLE : Gt.N_POLE : Math.abs(this.lat0) < 1e-10 ? this.mode = Gt.EQUIT : (this.mode = Gt.OBLIQ, this.sinph0 = Math.sin(this.lat0), this.cosph0 = Math.cos(this.lat0)), this.pn1 = this.h / this.a, this.pn1 <= 0 || this.pn1 > 1e10) throw new Error("Invalid height");
	this.p = 1 + this.pn1, this.rp = 1 / this.p, this.h1 = 1 / this.pn1, this.pfact = (this.p + 1) * this.h1, this.es = 0;
	var e = this.tilt, t = this.azi;
	this.cg = Math.cos(t), this.sg = Math.sin(t), this.cw = Math.cos(e), this.sw = Math.sin(e);
}
function im(e) {
	e.x -= this.long0;
	var t = Math.sin(e.y), r = Math.cos(e.y), i = Math.cos(e.x), s, n;
	switch (this.mode) {
		case Gt.OBLIQ:
			n = this.sinph0 * t + this.cosph0 * r * i;
			break;
		case Gt.EQUIT:
			n = r * i;
			break;
		case Gt.S_POLE:
			n = -t;
			break;
		case Gt.N_POLE: n = t;
	}
	switch (n = this.pn1 / (this.p - n), s = n * r * Math.sin(e.x), this.mode) {
		case Gt.OBLIQ:
			n *= this.cosph0 * t - this.sinph0 * r * i;
			break;
		case Gt.EQUIT:
			n *= t;
			break;
		case Gt.N_POLE:
			n *= -(r * i);
			break;
		case Gt.S_POLE: n *= r * i;
	}
	var a = n * this.cg + s * this.sg, o = 1 / (a * this.sw * this.h1 + this.cw);
	return s = (s * this.cg - n * this.sg) * this.cw * o, n = a * o, e.x = s * this.a, e.y = n * this.a, e;
}
function sm(e) {
	e.x /= this.a, e.y /= this.a;
	var t = {
		x: e.x,
		y: e.y
	}, r, i, s = 1 / (this.pn1 - e.y * this.sw);
	r = this.pn1 * e.x * s, i = this.pn1 * e.y * this.cw * s, e.x = r * this.cg + i * this.sg, e.y = i * this.cg - r * this.sg;
	var n = Ht(e.x, e.y);
	if (Math.abs(n) < 1e-10) t.x = 0, t.y = e.y;
	else {
		var a, o = 1 - n * n * this.pfact;
		switch (o = (this.p - Math.sqrt(o)) / (this.pn1 / n + n / this.pn1), a = Math.sqrt(1 - o * o), this.mode) {
			case Gt.OBLIQ:
				t.y = Math.asin(a * this.sinph0 + e.y * o * this.cosph0 / n), e.y = (a - this.sinph0 * Math.sin(t.y)) * n, e.x *= o * this.cosph0;
				break;
			case Gt.EQUIT:
				t.y = Math.asin(e.y * o / n), e.y = a * n, e.x *= o;
				break;
			case Gt.N_POLE:
				t.y = Math.asin(a), e.y = -e.y;
				break;
			case Gt.S_POLE: t.y = -Math.asin(a);
		}
		t.x = Math.atan2(e.x, e.y);
	}
	return e.x = t.x + this.long0, e.y = t.y, e;
}
var am = {
	init: rm,
	forward: im,
	inverse: sm,
	names: ["Tilted_Perspective", "tpers"]
};
function om() {
	if (this.flip_axis = this.sweep === "x" ? 1 : 0, this.h = Number(this.h), this.radius_g_1 = this.h / this.a, this.radius_g_1 <= 0 || this.radius_g_1 > 1e10) throw new Error();
	if (this.radius_g = 1 + this.radius_g_1, this.C = this.radius_g * this.radius_g - 1, this.es !== 0) {
		var e = 1 - this.es, t = 1 / e;
		this.radius_p = Math.sqrt(e), this.radius_p2 = e, this.radius_p_inv2 = t, this.shape = "ellipse";
	} else this.radius_p = 1, this.radius_p2 = 1, this.radius_p_inv2 = 1, this.shape = "sphere";
	this.title || (this.title = "Geostationary Satellite View");
}
function hm(e) {
	var t = e.x, r = e.y, i, s, n, a;
	if (t = t - this.long0, this.shape === "ellipse") {
		r = Math.atan(this.radius_p2 * Math.tan(r));
		var o = this.radius_p / Ht(this.radius_p * Math.cos(r), Math.sin(r));
		if (s = o * Math.cos(t) * Math.cos(r), n = o * Math.sin(t) * Math.cos(r), a = o * Math.sin(r), (this.radius_g - s) * s - n * n - a * a * this.radius_p_inv2 < 0) return e.x = NaN, e.y = NaN, e;
		i = this.radius_g - s, this.flip_axis ? (e.x = this.radius_g_1 * Math.atan(n / Ht(a, i)), e.y = this.radius_g_1 * Math.atan(a / i)) : (e.x = this.radius_g_1 * Math.atan(n / i), e.y = this.radius_g_1 * Math.atan(a / Ht(n, i)));
	} else this.shape === "sphere" && (i = Math.cos(r), s = Math.cos(t) * i, n = Math.sin(t) * i, a = Math.sin(r), i = this.radius_g - s, this.flip_axis ? (e.x = this.radius_g_1 * Math.atan(n / Ht(a, i)), e.y = this.radius_g_1 * Math.atan(a / i)) : (e.x = this.radius_g_1 * Math.atan(n / i), e.y = this.radius_g_1 * Math.atan(a / Ht(n, i))));
	return e.x = e.x * this.a, e.y = e.y * this.a, e;
}
function cm(e) {
	var t = -1, r = 0, i = 0, s, n, a, o;
	if (e.x = e.x / this.a, e.y = e.y / this.a, this.shape === "ellipse") {
		this.flip_axis ? (i = Math.tan(e.y / this.radius_g_1), r = Math.tan(e.x / this.radius_g_1) * Ht(1, i)) : (r = Math.tan(e.x / this.radius_g_1), i = Math.tan(e.y / this.radius_g_1) * Ht(1, r));
		var h = i / this.radius_p;
		if (s = r * r + h * h + t * t, n = 2 * this.radius_g * t, a = n * n - 4 * s * this.C, a < 0) return e.x = NaN, e.y = NaN, e;
		o = (-n - Math.sqrt(a)) / (2 * s), t = this.radius_g + o * t, r *= o, i *= o, e.x = Math.atan2(r, t), e.y = Math.atan(i * Math.cos(e.x) / t), e.y = Math.atan(this.radius_p_inv2 * Math.tan(e.y));
	} else if (this.shape === "sphere") {
		if (this.flip_axis ? (i = Math.tan(e.y / this.radius_g_1), r = Math.tan(e.x / this.radius_g_1) * Math.sqrt(1 + i * i)) : (r = Math.tan(e.x / this.radius_g_1), i = Math.tan(e.y / this.radius_g_1) * Math.sqrt(1 + r * r)), s = r * r + i * i + t * t, n = 2 * this.radius_g * t, a = n * n - 4 * s * this.C, a < 0) return e.x = NaN, e.y = NaN, e;
		o = (-n - Math.sqrt(a)) / (2 * s), t = this.radius_g + o * t, r *= o, i *= o, e.x = Math.atan2(r, t), e.y = Math.atan(i * Math.cos(e.x) / t);
	}
	return e.x = e.x + this.long0, e;
}
var um = {
	init: om,
	forward: hm,
	inverse: cm,
	names: [
		"Geostationary Satellite View",
		"Geostationary_Satellite",
		"geos"
	]
}, Wr = 1.340264, $r = -.081106, Yr = 893e-6, Xr = .003796, os = Math.sqrt(3) / 2;
function fm() {
	this.es = 0, this.long0 = this.long0 !== void 0 ? this.long0 : 0;
}
function dm(e) {
	var t = W(e.x - this.long0), r = e.y, i = Math.asin(os * Math.sin(r)), s = i * i, n = s * s * s;
	return e.x = t * Math.cos(i) / (os * (Wr + 3 * $r * s + n * (7 * Yr + 9 * Xr * s))), e.y = i * (Wr + $r * s + n * (Yr + Xr * s)), e.x = this.a * e.x + this.x0, e.y = this.a * e.y + this.y0, e;
}
function mm(e) {
	e.x = (e.x - this.x0) / this.a, e.y = (e.y - this.y0) / this.a;
	for (var t = 1e-9, r = 12, i = e.y, s, n, a, o, h, c = 0; c < r && (s = i * i, n = s * s * s, a = i * (Wr + $r * s + n * (Yr + Xr * s)) - e.y, o = Wr + 3 * $r * s + n * (7 * Yr + 9 * Xr * s), i -= h = a / o, !(Math.abs(h) < t)); ++c);
	return s = i * i, n = s * s * s, e.x = os * e.x * (Wr + 3 * $r * s + n * (7 * Yr + 9 * Xr * s)) / Math.cos(i), e.y = Math.asin(Math.sin(i) / os), e.x = W(e.x + this.long0), e;
}
var gm = {
	init: fm,
	forward: dm,
	inverse: mm,
	names: [
		"eqearth",
		"Equal Earth",
		"Equal_Earth"
	]
}, ri = 1e-10;
function pm() {
	var e;
	if (this.phi1 = this.lat1, Math.abs(this.phi1) < ri) throw new Error();
	this.es ? (this.en = Bn(this.es), this.m1 = Sr(this.phi1, this.am1 = Math.sin(this.phi1), e = Math.cos(this.phi1), this.en), this.am1 = e / (Math.sqrt(1 - this.es * this.am1 * this.am1) * this.am1), this.inverse = vm, this.forward = _m) : (Math.abs(this.phi1) + ri >= k ? this.cphi1 = 0 : this.cphi1 = 1 / Math.tan(this.phi1), this.inverse = xm, this.forward = Mm);
}
function _m(e) {
	var t = W(e.x - (this.long0 || 0)), r = e.y, i = this.am1 + this.m1 - Sr(r, s = Math.sin(r), n = Math.cos(r), this.en), s = n * t / (i * Math.sqrt(1 - this.es * s * s)), n;
	return e.x = i * Math.sin(s), e.y = this.am1 - i * Math.cos(s), e.x = this.a * e.x + (this.x0 || 0), e.y = this.a * e.y + (this.y0 || 0), e;
}
function vm(e) {
	e.x = (e.x - (this.x0 || 0)) / this.a, e.y = (e.y - (this.y0 || 0)) / this.a;
	var t, r = Ht(e.x, e.y = this.am1 - e.y), i, s = Ln(this.am1 + this.m1 - r, this.es, this.en);
	if ((t = Math.abs(s)) < k) t = Math.sin(s), i = r * Math.atan2(e.x, e.y) * Math.sqrt(1 - this.es * t * t) / Math.cos(s);
	else if (Math.abs(t - k) <= ri) i = 0;
	else throw new Error();
	return e.x = W(i + (this.long0 || 0)), e.y = Be(s), e;
}
function Mm(e) {
	var t = W(e.x - (this.long0 || 0)), r = e.y, i, s = this.cphi1 + this.phi1 - r;
	return Math.abs(s) > ri ? (e.x = s * Math.sin(i = t * Math.cos(r) / s), e.y = this.cphi1 - s * Math.cos(i)) : e.x = e.y = 0, e.x = this.a * e.x + (this.x0 || 0), e.y = this.a * e.y + (this.y0 || 0), e;
}
function xm(e) {
	e.x = (e.x - (this.x0 || 0)) / this.a, e.y = (e.y - (this.y0 || 0)) / this.a;
	var t, r, i = Ht(e.x, e.y = this.cphi1 - e.y);
	if (r = this.cphi1 + this.phi1 - i, Math.abs(r) > k) throw new Error();
	return Math.abs(Math.abs(r) - k) <= ri ? t = 0 : t = i * Math.atan2(e.x, e.y) / Math.cos(r), e.x = W(t + (this.long0 || 0)), e.y = Be(r), e;
}
var Em = {
	init: pm,
	names: ["bonne", "Bonne (Werner lat_1=90)"]
};
function wm(e) {
	e.Proj.projections.add(Hi), e.Proj.projections.add(Wi), e.Proj.projections.add(x0), e.Proj.projections.add(I0), e.Proj.projections.add(B0), e.Proj.projections.add(k0), e.Proj.projections.add($0), e.Proj.projections.add(J0), e.Proj.projections.add(id), e.Proj.projections.add(hd), e.Proj.projections.add(xd), e.Proj.projections.add(Td), e.Proj.projections.add(Cd), e.Proj.projections.add(Fd), e.Proj.projections.add(qd), e.Proj.projections.add(Yd), e.Proj.projections.add(Qd), e.Proj.projections.add(s1), e.Proj.projections.add(l1), e.Proj.projections.add(y1), e.Proj.projections.add(M1), e.Proj.projections.add(S1), e.Proj.projections.add(C1), e.Proj.projections.add(L1), e.Proj.projections.add(V1), e.Proj.projections.add(K1), e.Proj.projections.add(em), e.Proj.projections.add(am), e.Proj.projections.add(um), e.Proj.projections.add(gm), e.Proj.projections.add(Em);
}
const Kr = Object.assign(Ff, {
	defaultDatum: "WGS84",
	Proj: ce,
	WGS84: new ce("WGS84"),
	Point: xr,
	toPoint: xh,
	defs: Ft,
	nadgrid: Mf,
	transform: ss,
	mgrs: Df,
	version: "__VERSION__"
});
wm(Kr);
Ho("@carma-commons/utils proj4helpers is deprecated: Use @carma-geo/proj");
Kr("EPSG:3857"), Kr("EPSG:4326"), Kr("+proj=utm +zone=32 +ellps=GRS80 +units=m +no_defs");
const Oh = {
	TWO_D: "2d",
	THREE_D: "3d",
	UNSET: "unset"
};
Oh.TWO_D;
Oh.THREE_D;
Ho("@carma-commons/utils window is deprecated, use @carma-commons/dom/window instead");
const Sm = 256 * 1024 ** 2, Gh = (e) => al({
	capacityBytes: Sm,
	adaptiveCapacity: !0,
	producerEpoch: e
}), _n = 1e3, zh = (e, t) => `${Math.round(e * _n)}/${Math.round(t * _n)}`, pt = {
	WEST: "west",
	SOUTH: "south",
	EAST: "east",
	NORTH: "north"
}, hs = (e) => {
	const t = new Uint8Array(e.positions.length / 3);
	for (const f of Object.values(e.boundaryEdges)) for (const d of f) t[d] = 1;
	const r = t.slice(), i = e.indices;
	for (let f = 0; f < i.length; f += 3) (t[i[f]] || t[i[f + 1]] || t[i[f + 2]]) && (r[i[f]] = r[i[f + 1]] = r[i[f + 2]] = 1);
	const s = [], n = r.slice();
	for (let f = 0; f < i.length; f += 3) if (r[i[f]] || r[i[f + 1]] || r[i[f + 2]]) for (let d = 0; d < 3; d++) s.push(i[f + d]), n[i[f + d]] = 1;
	const a = [];
	for (let f = 0; f < n.length; f++) n[f] && a.push(f);
	const o = Uint32Array.from(a), h = new Uint32Array(n.length), c = new Float32Array(o.length * 3), u = new Float32Array(c.length);
	o.forEach((f, d) => {
		h[f] = d, c.set(e.positions.subarray(f * 3, f * 3 + 3), d * 3), u.set(e.normals.subarray(f * 3, f * 3 + 3), d * 3);
	});
	const l = (f) => e.boundaryEdges[f].map((d) => h[d]);
	return {
		...e,
		positions: c,
		normals: u,
		indices: Uint32Array.from(s, (f) => h[f]),
		boundaryEdges: {
			west: l(pt.WEST),
			east: l(pt.EAST),
			north: l(pt.NORTH),
			south: l(pt.SOUTH)
		},
		sourceIndices: o,
		normalTargets: Uint32Array.from(a.filter((f) => r[f]), (f) => h[f])
	};
}, Am = (e, t) => {
	const r = [...e].sort((a, o) => a.id.level - o.id.level || a.id.y - o.id.y || a.id.x - o.id.x || a.key.localeCompare(o.key)).map((a) => ({
		...a,
		positions: a.positions.slice(),
		normals: a.normals.slice()
	})), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
	r.forEach((a, o) => {
		const h = /* @__PURE__ */ new Set();
		for (const c of Object.values(a.boundaryEdges)) for (const u of c) {
			if (h.has(u)) continue;
			h.add(u);
			const l = u * 3, f = `${a.id.level}/${zh(a.positions[l], a.positions[l + 2])}`, d = i.get(f) ?? [];
			d.push({
				tile: o,
				vertex: u
			}), i.set(f, d);
		}
	});
	const n = [...i.values()].filter((a) => a.length > 1 && a.every((o) => a.every((h) => {
		const c = Math.abs(r[o.tile].id.x - r[h.tile].id.x), u = Math.abs(r[o.tile].id.y - r[h.tile].id.y);
		return o.tile === h.tile || c <= 1 && u <= 1 && c + u > 0;
	})));
	for (const a of n) {
		const o = a[0], h = r[o.tile].positions, c = h[o.vertex * 3], u = h[o.vertex * 3 + 2], l = a.reduce((f, d) => f + r[d.tile].positions[d.vertex * 3 + 1], 0) / a.length;
		for (const f of a) {
			const d = r[f.tile].positions;
			d[f.vertex * 3] = c, d[f.vertex * 3 + 1] = l, d[f.vertex * 3 + 2] = u, s.add(f.tile);
		}
	}
	for (const a of s) {
		const o = r[a], h = o.positions, c = o.normals, u = o.indices;
		c.fill(0);
		for (let l = 0; l < u.length; l += 3) {
			const f = u[l] * 3, d = u[l + 1] * 3, m = u[l + 2] * 3, y = h[m] - h[d], p = h[m + 1] - h[d + 1], g = h[m + 2] - h[d + 2], _ = h[f] - h[d], M = h[f + 1] - h[d + 1], b = h[f + 2] - h[d + 2], w = p * b - g * M, E = g * _ - y * b, A = y * M - p * _;
			for (const I of [
				f,
				d,
				m
			]) c[I] += w, c[I + 1] += E, c[I + 2] += A;
		}
	}
	for (const a of n) {
		let o = 0, h = 0, c = 0;
		for (const u of a) {
			const l = r[u.tile].normals, f = u.vertex * 3;
			o += l[f], h += l[f + 1], c += l[f + 2];
		}
		for (const u of a) {
			const l = r[u.tile].normals, f = u.vertex * 3;
			l[f] = o, l[f + 1] = h, l[f + 2] = c;
		}
	}
	return [...s].filter((a) => !t || t.has(r[a].key)).map((a) => {
		const o = r[a], h = o.normals;
		for (let l = 0; l < h.length; l += 3) {
			const f = Math.hypot(h[l], h[l + 1], h[l + 2]);
			f && (h[l] /= f, h[l + 1] /= f, h[l + 2] /= f);
		}
		const c = new si();
		c.setAttribute("position", new vt(o.positions, 3)), c.computeBoundingBox(), c.computeBoundingSphere();
		const u = {
			key: o.key,
			positions: o.positions,
			normals: o.normals,
			indices: o.indices,
			boundaryState: void 0,
			box: {
				min: c.boundingBox.min.toArray(),
				max: c.boundingBox.max.toArray()
			},
			sphere: {
				center: c.boundingSphere.center.toArray(),
				radius: c.boundingSphere.radius
			}
		};
		return c.dispose(), u;
	});
}, io = "equal-level-two-ring-topology-v0.1", so = 8, Tm = 8388608, Pm = 2097152, Re = /* @__PURE__ */ new Map();
let Gi = 0, Ws = 0, Rm;
const Nm = (e) => [
	e.indices,
	e.sourceIndices,
	e.normalTargets,
	...Object.values(e.boundaryEdges)
], $i = (e) => Nm(e).reduce((t, r) => t + r.byteLength, 0), Bh = async (e) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", e)), (t) => t.toString(16).padStart(2, "0")).join(""), $s = () => Rm ??= (async () => {
	const e = await Bh(new TextEncoder().encode(io + hs.toString()));
	return Gh(`terrain-edge-topology:${e}`).register("terrain-edge-topology", io);
})().catch(() => null), Im = async (e) => {
	const t = [
		e.indices,
		e.boundaryEdges.west,
		e.boundaryEdges.east,
		e.boundaryEdges.north,
		e.boundaryEdges.south
	], r = new Uint32Array([
		e.positions.length / 3,
		e.indices.BYTES_PER_ELEMENT,
		...t.map((n) => n.length)
	]), i = new Uint8Array(r.byteLength + t.reduce((n, a) => n + a.byteLength, 0));
	i.set(new Uint8Array(r.buffer));
	let s = r.byteLength;
	for (const n of t) i.set(new Uint8Array(n.buffer, n.byteOffset, n.byteLength), s), s += n.byteLength;
	return Bh(i);
}, Cm = (e, t) => {
	if (!e || typeof e != "object") return !1;
	const r = e;
	if (!(r.sourceIndices instanceof Uint32Array) || !(r.normalTargets instanceof Uint32Array) || !(r.indices instanceof Uint32Array) || r.indices.length % 3 || !r.boundaryEdges) return !1;
	const i = r.sourceIndices.length;
	for (let s = 0; s < i; s++) if (r.sourceIndices[s] >= t.positions.length / 3 || s > 0 && r.sourceIndices[s] <= r.sourceIndices[s - 1]) return !1;
	if ([...r.indices, ...r.normalTargets].some((s) => s >= i)) return !1;
	for (const s of [
		pt.WEST,
		pt.EAST,
		pt.NORTH,
		pt.SOUTH
	]) {
		const n = r.boundaryEdges[s], a = t.boundaryEdges[s];
		if (!(n instanceof Uint32Array) || n.length !== a.length || n.some((o, h) => o >= i || r.sourceIndices[o] !== a[h])) return !1;
	}
	return !0;
}, Ys = (e, t) => {
	const r = Re.get(e);
	for (r && (Gi -= $i(r)), Re.delete(e), Re.set(e, t), Gi += $i(t); Gi > Tm || Re.size > 64;) {
		const i = Re.keys().next().value;
		Gi -= $i(Re.get(i)), Re.delete(i);
	}
}, no = (e, t) => {
	const r = new Float32Array(t.sourceIndices.length * 3), i = new Float32Array(r.length);
	return t.sourceIndices.forEach((s, n) => {
		r.set(e.positions.subarray(s * 3, s * 3 + 3), n * 3), i.set(e.normals.subarray(s * 3, s * 3 + 3), n * 3);
	}), {
		...e,
		positions: r,
		normals: i,
		indices: t.indices.slice(),
		sourceIndices: t.sourceIndices.slice(),
		normalTargets: t.normalTargets.slice(),
		boundaryEdges: {
			west: t.boundaryEdges.west.slice(),
			east: t.boundaryEdges.east.slice(),
			north: t.boundaryEdges.north.slice(),
			south: t.boundaryEdges.south.slice()
		}
	};
}, Om = async (e) => {
	let t;
	try {
		t = await Im(e);
	} catch {
		return hs(e);
	}
	const r = Re.get(t);
	if (r) return Ys(t, r), no(e, r);
	let i;
	const s = performance.now();
	try {
		const l = (async () => (await (await $s())?.get(t, { touch: !1 }))?.value)(), f = await Promise.race([l, new Promise((d) => {
			i = setTimeout(() => d(null), so);
		})]);
		if (performance.now() - s < so && Cm(f, e)) {
			const d = no(e, f), m = performance.now() - s;
			return Ys(t, f), $s().then((y) => y?.updateCosts(t, { restoreMs: m })).catch(() => {}), d;
		}
	} catch {} finally {
		clearTimeout(i);
	}
	const n = performance.now(), a = hs(e), o = performance.now() - n, h = {
		indices: a.indices,
		sourceIndices: a.sourceIndices,
		normalTargets: a.normalTargets,
		boundaryEdges: a.boundaryEdges
	}, c = structuredClone(h);
	Ys(t, c);
	const u = $i(c);
	return Ws + u <= Pm && (Ws += u, $s().then((l) => l?.put(t, c, {
		bytes: u,
		recomputeMs: o
	})).catch(() => {}).finally(() => {
		Ws -= u;
	})), a;
}, Gm = new Uint8Array([
	0,
	97,
	115,
	109,
	1,
	0,
	0,
	0,
	1,
	21,
	3,
	96,
	4,
	127,
	124,
	124,
	124,
	0,
	96,
	1,
	127,
	1,
	124,
	96,
	5,
	127,
	127,
	127,
	127,
	127,
	0,
	3,
	4,
	3,
	0,
	1,
	2,
	5,
	5,
	1,
	1,
	1,
	128,
	16,
	7,
	20,
	2,
	6,
	109,
	101,
	109,
	111,
	114,
	121,
	2,
	0,
	7,
	110,
	111,
	114,
	109,
	97,
	108,
	115,
	0,
	2,
	10,
	216,
	3,
	3,
	47,
	0,
	32,
	0,
	32,
	0,
	42,
	2,
	0,
	187,
	32,
	1,
	160,
	182,
	56,
	2,
	0,
	32,
	0,
	32,
	0,
	42,
	2,
	4,
	187,
	32,
	2,
	160,
	182,
	56,
	2,
	4,
	32,
	0,
	32,
	0,
	42,
	2,
	8,
	187,
	32,
	3,
	160,
	182,
	56,
	2,
	8,
	11,
	8,
	0,
	32,
	0,
	42,
	2,
	0,
	187,
	11,
	156,
	3,
	2,
	8,
	127,
	10,
	124,
	32,
	2,
	65,
	0,
	32,
	3,
	65,
	12,
	108,
	252,
	11,
	0,
	3,
	64,
	32,
	1,
	32,
	5,
	65,
	4,
	108,
	106,
	33,
	12,
	32,
	12,
	40,
	2,
	0,
	65,
	12,
	108,
	33,
	6,
	32,
	12,
	40,
	2,
	4,
	65,
	12,
	108,
	33,
	7,
	32,
	12,
	40,
	2,
	8,
	65,
	12,
	108,
	33,
	8,
	32,
	0,
	32,
	6,
	106,
	33,
	9,
	32,
	0,
	32,
	7,
	106,
	33,
	10,
	32,
	0,
	32,
	8,
	106,
	33,
	11,
	32,
	9,
	16,
	1,
	32,
	10,
	16,
	1,
	161,
	33,
	13,
	32,
	9,
	65,
	4,
	106,
	16,
	1,
	32,
	10,
	65,
	4,
	106,
	16,
	1,
	161,
	33,
	14,
	32,
	9,
	65,
	8,
	106,
	16,
	1,
	32,
	10,
	65,
	8,
	106,
	16,
	1,
	161,
	33,
	15,
	32,
	11,
	16,
	1,
	32,
	10,
	16,
	1,
	161,
	33,
	16,
	32,
	11,
	65,
	4,
	106,
	16,
	1,
	32,
	10,
	65,
	4,
	106,
	16,
	1,
	161,
	33,
	17,
	32,
	11,
	65,
	8,
	106,
	16,
	1,
	32,
	10,
	65,
	8,
	106,
	16,
	1,
	161,
	33,
	18,
	32,
	17,
	32,
	15,
	162,
	32,
	18,
	32,
	14,
	162,
	161,
	33,
	19,
	32,
	18,
	32,
	13,
	162,
	32,
	16,
	32,
	15,
	162,
	161,
	33,
	20,
	32,
	16,
	32,
	14,
	162,
	32,
	17,
	32,
	13,
	162,
	161,
	33,
	21,
	32,
	2,
	32,
	6,
	106,
	32,
	19,
	32,
	20,
	32,
	21,
	16,
	0,
	32,
	2,
	32,
	7,
	106,
	32,
	19,
	32,
	20,
	32,
	21,
	16,
	0,
	32,
	2,
	32,
	8,
	106,
	32,
	19,
	32,
	20,
	32,
	21,
	16,
	0,
	32,
	5,
	65,
	3,
	106,
	33,
	5,
	32,
	5,
	32,
	4,
	73,
	13,
	0,
	11,
	65,
	0,
	33,
	5,
	3,
	64,
	32,
	2,
	32,
	5,
	65,
	12,
	108,
	106,
	33,
	12,
	32,
	12,
	16,
	1,
	33,
	19,
	32,
	12,
	65,
	4,
	106,
	16,
	1,
	33,
	20,
	32,
	12,
	65,
	8,
	106,
	16,
	1,
	33,
	21,
	32,
	19,
	32,
	19,
	162,
	32,
	20,
	32,
	20,
	162,
	160,
	32,
	21,
	32,
	21,
	162,
	160,
	159,
	33,
	22,
	32,
	22,
	68,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	97,
	4,
	64,
	68,
	0,
	0,
	0,
	0,
	0,
	0,
	240,
	63,
	33,
	22,
	11,
	68,
	0,
	0,
	0,
	0,
	0,
	0,
	240,
	63,
	32,
	22,
	163,
	33,
	22,
	32,
	12,
	32,
	19,
	32,
	22,
	162,
	182,
	56,
	2,
	0,
	32,
	12,
	32,
	20,
	32,
	22,
	162,
	182,
	56,
	2,
	4,
	32,
	12,
	32,
	21,
	32,
	22,
	162,
	182,
	56,
	2,
	8,
	32,
	5,
	65,
	1,
	106,
	33,
	5,
	32,
	5,
	32,
	3,
	73,
	13,
	0,
	11,
	11
]), zm = 65536, Bm = 0x8000000;
let qe, ao;
const Lm = () => (ao ??= (async () => {
	try {
		const { instance: e } = await WebAssembly.instantiate(Gm);
		return qe = e.exports, !0;
	} catch {
		return !1;
	}
})(), ao), Fm = (e, t, r) => {
	if (!qe || t.length % 3 !== 0) return !1;
	if (e.length === 0 || t.length === 0) return r.fill(0), !0;
	const i = e.byteLength, s = i + t.length * Uint32Array.BYTES_PER_ELEMENT, n = s + r.byteLength;
	if (n > Bm) return !1;
	try {
		const a = n - qe.memory.buffer.byteLength;
		a > 0 && qe.memory.grow(Math.ceil(a / zm));
		const o = qe.memory.buffer;
		return new Float32Array(o, 0, e.length).set(e), new Uint32Array(o, i, t.length).set(t), qe.normals(0, i, s, e.length / 3, t.length), r.set(new Float32Array(o, s, r.length)), !0;
	} catch {
		return qe = void 0, !1;
	}
}, di = (e) => {
	const t = e.getAttribute("position"), r = e.getIndex();
	let i = e.getAttribute("normal");
	if (!(t instanceof vt) || !(t.array instanceof Float32Array) || t.itemSize !== 3 || t.normalized || !r || !(r.array instanceof Uint16Array || r.array instanceof Uint32Array) || r.itemSize !== 1 || r.normalized || i && (!(i instanceof vt) || !(i.array instanceof Float32Array) || i.itemSize !== 3 || i.normalized || i.count !== t.count)) {
		e.computeVertexNormals();
		return;
	}
	const s = t.array, n = r.array;
	i || (i = new vt(new Float32Array(s.length), 3), e.setAttribute("normal", i));
	const a = i.array;
	if (Fm(s, n, a)) {
		i.needsUpdate = !0;
		return;
	}
	a.fill(0);
	for (let o = 0; o < n.length; o += 3) {
		const h = n[o] * 3, c = n[o + 1] * 3, u = n[o + 2] * 3, l = s[u] - s[c], f = s[u + 1] - s[c + 1], d = s[u + 2] - s[c + 2], m = s[h] - s[c], y = s[h + 1] - s[c + 1], p = s[h + 2] - s[c + 2], g = f * p - d * y, _ = d * m - l * p, M = l * y - f * m;
		a[h] += g, a[h + 1] += _, a[h + 2] += M, a[c] += g, a[c + 1] += _, a[c + 2] += M, a[u] += g, a[u + 1] += _, a[u + 2] += M;
	}
	for (let o = 0; o < a.length; o += 3) {
		const h = a[o], c = a[o + 1], u = a[o + 2], l = 1 / (Math.sqrt(h * h + c * c + u * u) || 1);
		a[o] = h * l, a[o + 1] = c * l, a[o + 2] = u * l;
	}
	i.needsUpdate = !0;
}, Dm = ({ tile: e }) => {
	const t = e.u.length;
	if (t === 0 || e.v.length !== t || e.heightMeters.length !== t) throw new RangeError("Terrain tile vertex arrays have different sizes");
	if (e.indices.length % 3 !== 0) throw new RangeError("Terrain tile indices must describe triangles");
	if (![
		e.bounds.west,
		e.bounds.south,
		e.bounds.east,
		e.bounds.north
	].every(Number.isFinite) || e.bounds.west >= e.bounds.east || e.bounds.south >= e.bounds.north) throw new RangeError("Terrain tile bounds are invalid");
	for (let r = 0; r < t; r += 1) if (!Number.isFinite(e.u[r]) || !Number.isFinite(e.v[r]) || !Number.isFinite(e.heightMeters[r])) throw new TypeError("Terrain tile vertices must be finite");
	for (let r = 0; r < e.indices.length; r += 1) {
		const i = e.indices[r];
		if (!Number.isInteger(i) || i < 0 || i >= t) throw new RangeError("Terrain tile index is outside the vertex array");
	}
}, oo = 1e-10, Um = (e, t, r) => {
	const i = t.indices, s = e.length / 3 < 65536 ? new Uint16Array(i.length) : new Uint32Array(i.length);
	let n = 0;
	for (let a = 0; a < i.length; a += 3) {
		const o = i[a], h = i[a + 1], c = i[a + 2], u = e[o * 3], l = e[o * 3 + 2], f = e[h * 3], d = e[h * 3 + 2], m = e[c * 3], y = e[c * 3 + 2];
		if (r === "geographic") {
			const p = f - u, g = e[h * 3 + 1] - e[o * 3 + 1], _ = d - l, M = m - u, b = e[c * 3 + 1] - e[o * 3 + 1], w = y - l, E = g * w - _ * b, A = _ * M - p * w, I = p * b - g * M;
			if (E * E + A * A + I * I <= oo ** 2) continue;
			const G = (t.u[h] - t.u[o]) * (t.v[c] - t.v[o]) - (t.v[h] - t.v[o]) * (t.u[c] - t.u[o]);
			s[n] = o, s[n + 1] = G < 0 ? c : h, s[n + 2] = G < 0 ? h : c;
		} else {
			const p = (d - l) * (m - u) - (f - u) * (y - l);
			if (Math.abs(p) <= oo) continue;
			s[n] = o, s[n + 1] = p > 0 ? h : c, s[n + 2] = p > 0 ? c : h;
		}
		n += 3;
	}
	if (n === 0) throw new RangeError("Terrain tile does not contain a renderable triangle");
	return s.subarray(0, n);
}, Lh = (e, t) => {
	const r = new Float32Array(e.u.length * 3), i = new L(), s = (n) => {
		if (t(e.bounds.west + e.u[n] * (e.bounds.east - e.bounds.west), e.bounds.south + e.v[n] * (e.bounds.north - e.bounds.south), e.heightMeters[n], i), !Number.isFinite(i.x) || !Number.isFinite(i.y) || !Number.isFinite(i.z)) throw new TypeError("Terrain projector returned a non-finite vertex");
		r[n * 3] = i.x, r[n * 3 + 1] = i.y, r[n * 3 + 2] = i.z;
	};
	for (let n = 0; n < e.u.length; n += 1) s(n);
	return r;
}, Fh = (e) => {
	if (Dm(e), e.normalBuffer && e.normalBuffer.length !== e.tile.u.length * 3) throw new RangeError("Terrain normal buffer has a different vertex count");
	const { tile: t, projectToWorld: r, triangleOrientation: i = "local-up" } = e, s = Lh(t, r), n = new si();
	return n.setAttribute("position", new vt(s, 3)), n.setIndex(new vt(Um(s, t, i), 1)), e.normalBuffer ? n.setAttribute("normal", new vt(e.normalBuffer, 3)) : di(n), n.computeBoundingBox(), n.computeBoundingSphere(), n;
}, km = "+proj=utm +zone=32 +ellps=GRS80 +units=m +no_defs", Vm = "+proj=geocent +datum=WGS84 +units=m +no_defs +type=crs", qr = {
	EPSG25832: "EPSG:25832",
	EPSG3857: "EPSG:3857",
	EPSG4326: "EPSG:4326",
	EPSG4978: "EPSG:4978"
}, qm = {
	[qr.EPSG25832]: km,
	[qr.EPSG3857]: void 0,
	[qr.EPSG4326]: void 0,
	[qr.EPSG4978]: Vm
}, jm = ["EPSG:4326", "EPSG:3857"], Hm = (e, t) => {
	console.groupCollapsed("Managed projection registration");
	for (const r of Object.values(e)) jm.includes(r) ? console.debug(`Managed ${r} is predefined`) : t[r] ? (console.debug(`Managed ${r} registered with definition ${t[r]}`), Kr.defs(r, t[r])) : console.warn(`No definition found for ${r}`);
	console.groupEnd();
};
Hm(qr, qm);
const Dh = Wo;
const Uh = Dh / 180, kh = 180 / Dh;
function ii(e) {
	return e === void 0 ? void 0 : e * Uh;
}
function ho(e) {
	return e === void 0 ? void 0 : e * kh;
}
function ge(e) {
	return e === void 0 ? void 0 : e * Uh;
}
function vn(e) {
	return e === void 0 ? void 0 : e * kh;
}
const mi = {
	DE_DE: "de-DE",
	EN_US: "en-US"
};
mi.DE_DE;
mi.DE_DE;
mi.EN_US, {
	ADAPTIVE: "adaptive",
	METERS: "meters"
}.ADAPTIVE;
mi.EN_US;
mi.DE_DE;
const $m = (e) => -e, He = {
	name: "WGS 84",
	semiMajorAxis: 6378137,
	semiMinorAxis: 6356752.314245179
}, Ym = (e, t) => {
	const r = He.semiMajorAxis, i = ii(e), s = ii(t);
	return [r * i, r * Math.log(Math.tan(Math.PI / 4 + s / 2))];
}, Xm = (e, t) => {
	const r = He.semiMajorAxis;
	return [ho(e / r), ho(2 * Math.atan(Math.exp(t / r)) - Math.PI / 2)];
}, dr = He.semiMajorAxis, co = He.semiMinorAxis, br = (dr * dr - co * co) / (dr * dr), Km = (e) => 1 - br * e * e, Mn = (e) => dr / Math.sqrt(Km(e)), Zm = (e, t, r, i) => {
	const s = Math.sin(t), n = Math.cos(t), a = Math.sin(e), o = Math.cos(e), h = Mn(s), c = (h + r) * n * o, u = (h + r) * n * a, l = (h * (1 - br) + r) * s;
	return i ? (i.set(c, u, l), i) : new L(c, u, l);
}, Jm = 6, Qm = 1e-15, ty = (e) => {
	const t = e.x, r = e.y, i = e.z, s = Math.sqrt(t * t + r * r), n = Math.atan2(r, t);
	let a = Math.atan2(i, s * (1 - br)), o = 0;
	for (let h = 0; h < Jm; h++) {
		const c = Mn(Math.sin(a));
		o = s / Math.cos(a) - c;
		const u = Math.atan2(i, s * (1 - br * c / (c + o)));
		if (Math.abs(u - a) < Qm) {
			a = u;
			break;
		}
		a = u;
	}
	return o = s / Math.cos(a) - Mn(Math.sin(a)), {
		longitude: n,
		latitude: a,
		altitude: o
	};
}, ey = (e, t) => {
	const r = ty(e), i = r.longitude, s = r.latitude, n = Math.sin(i), a = Math.cos(i), o = Math.sin(s), h = Math.cos(s), c = -n, u = a, l = 0, f = -o * a, d = -o * n, m = h, y = h * a, p = h * n, g = o, _ = e.x, M = e.y, b = e.z, w = -(c * _ + u * M + l * b), E = -(f * _ + d * M + m * b), A = -(y * _ + p * M + g * b), I = t ?? new _t();
	return I.set(c, u, l, w, f, d, m, E, y, p, g, A, 0, 0, 0, 1), I;
};
new _t();
new _t();
new L();
const ps = (e) => {
	const t = Math.max(1, e?.maximumCacheEntries ?? 1 / 0), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	let s, n;
	const a = (h, c, u, l) => {
		let f = r.get(h);
		if (!f) {
			const y = ge(h);
			f = [Math.cos(y), Math.sin(y)], r.size >= t && r.clear(), r.set(h, f);
		}
		let d = c === s ? n : i.get(c);
		if (!d) {
			const y = ge(c), p = Math.sin(y);
			d = [
				Math.cos(y),
				p,
				dr / Math.sqrt(1 - br * p * p)
			], i.size >= t && i.clear(), i.set(c, d);
		}
		s = c, n = d;
		const m = d[2] + u;
		return l.set(m * d[0] * f[0], m * d[0] * f[1], (d[2] * (1 - br) + u) * d[1]);
	}, o = new L();
	return Object.assign(a, {
		cacheStats: () => ({
			columns: r.size,
			rows: i.size,
			numericBytes: (r.size * 3 + i.size * 4) * Float64Array.BYTES_PER_ELEMENT
		}),
		direction: (h, c, u, l) => {
			let f = r.get(h), d = c === s ? n : i.get(c);
			(!f || !d) && (a(h, c, 0, o), f = r.get(h), d = i.get(c)), s = c, n = d;
			const [m, y] = f, [p, g] = d, { x: _, y: M, z: b } = u;
			return l.set(-_ * y + M * p * m + b * g * m, _ * m + M * p * y + b * g * y, M * g - b * p);
		}
	});
}, ry = (e, t, r = new _t()) => {
	if (![
		e.west,
		e.south,
		e.east,
		e.north,
		...t
	].every(Number.isFinite) || e.west > e.east || e.south > e.north || e.west < -180 || e.east > 180 || e.south < -90 || e.north > 90 || t[0] > t[1] || t[0] <= -6e6) throw new RangeError("Geodetic patch needs non-wrapping bounds and an ordered height interval");
	const i = new Wt(), s = ps(), n = new L(), a = r.elements;
	for (let o = 0; o < 3; o++) {
		const h = a[o], c = a[o + 4], u = a[o + 8], l = [e.west, e.east], f = vn(Math.atan2(c, h));
		for (const d of [
			-180,
			0,
			180
		]) {
			const m = f + d;
			m >= e.west && m <= e.east && l.push(m);
		}
		for (const d of l) {
			const m = ge(d), y = vn(Math.atan2(u, h * Math.cos(m) + c * Math.sin(m))), p = [e.south, e.north];
			for (const g of [
				-180,
				0,
				180
			]) {
				const _ = y + g;
				_ >= e.south && _ <= e.north && p.push(_);
			}
			for (const g of p) for (const _ of t) i.expandByPoint(s(d, g, _, n).applyMatrix4(r));
		}
	}
	return i;
}, jt = {
	format: "carma-gcg2016-uint16-tile-set-v4",
	supportedRegion: [
		6,
		50,
		8,
		52
	],
	rootTileSizeDegrees: 2,
	elevationCoverage: [
		6.48883,
		50.831527,
		7.764078,
		51.597321
	],
	elevationCoverageSource: "NRW_DGM1_DHHN2016_TERRARIUM_TERRAIN.bounds in libraries/commons/resources/src/lib/de.nrw.wuppertal/terrain.ts",
	samplePartition: "source pixel centers, no duplicated halo",
	sampleEncoding: {
		id: "base64-uint16-rowdelta",
		quantumMeters: 25e-5,
		noDataCode: 65535,
		steps: "index on a 0.5 mm lattice, row delta, uint16 little-endian, base64",
		maximumDeviationFromSourceFloat32Meters: .00010263061523119177
	},
	source: {
		fileName: "de_bkg_gcg2016.tif",
		sha256: "598f18324dea7f8e72421d18add7ac6228259adf91eeb335cc9c27d98484f7ac",
		byteLength: 995647,
		description: "BKG GCG2016 GeoTIFF distributed with PROJ",
		provider: "Bundesamt für Kartographie und Geodäsie (BKG)",
		credit: "(c) Bundesamt für Kartographie und Geodäsie - BKG - Deutschland",
		license: "CC-BY-4.0",
		licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
		sourceUrl: "https://gdz.bkg.bund.de/index.php/default/quasigeoid-der-bundesrepublik-deutschland-quasigeoid.html",
		documentationUrl: "https://sgx.geodatenzentrum.de/web_public/gdz/dokumentation/deu/quasigeoid.pdf",
		adaptation: "spatially subset to the tiles the bundled elevation coverage reaches and repackaged as independently loadable CARMA TypeScript payload modules; sample values are stored as indices on a 0.25 mm lattice, delta-coded per raster row",
		horizontalCrs: "EPSG:10283 (ETRS89/DREF91/2016)"
	},
	sourceGrid: {
		width: 950,
		height: 1052,
		firstLongitude: 3.25625,
		firstLatitude: 55.979166667,
		stepLongitude: .0125,
		stepLatitude: -.008333333333967649,
		sampleEncoding: "source Float32"
	},
	runtimeMethod: "BKG-compatible natural bicubic spline over a local five-by-five stencil of the stored lattice samples",
	referenceMethod: "same spline evaluated directly against the complete source GeoTIFF array",
	officialReferenceValidation: {
		date: "2026-07-16",
		method: "five-by-five natural spline reconstructed from BKG gintbs and compared with its millimeter-rounded output",
		packageUrl: "https://daten.gdz.bkg.bund.de/produkte/sonstige/quasigeoid/aktuell/quasigeoid.geo89.de.zip",
		archiveSha256: "d5a40a20ae4cdb372c6ca27dbf742c1f46d8e28be282a12ef083fb93b823c67a",
		windowsExecutableSha256: "6326645be3f0c34bcfb1ca05af48e504c65c9c502fc427af27c7b21e8c6c7813",
		linuxExecutableSha256: "77b73e922cd06d4b212514b5cd50e121de237b7f27b9510a85fe8432591f05c6",
		binaryGridSha256: "f76662e147c4fcc381390a7b3a49f75fe7459cefb011a9d5c80a4e2b31a73c99",
		mesh2024Region: [
			7.011041137873773,
			51.16418982648588,
			7.31648523301344,
			51.319169007294846
		],
		pointCount: 321201,
		officialOutputResolutionMeters: .001,
		maximumDistanceToRoundedOfficialOutputMeters: .000501833693043352
	},
	bilinearComparison: {
		region: [
			7.011041137873773,
			51.16418982648588,
			7.31648523301344,
			51.319169007294846
		],
		pointCount: 2883601,
		maximumAbsoluteDifferenceMeters: .0009526398344519293,
		meanAbsoluteDifferenceMeters: .00019786990211275216,
		rmseMeters: .00025106759117135785,
		p99AbsoluteDifferenceMeters: .000650242044784477
	},
	verificationSeed: 4064,
	verificationRandomPointsPerTile: 1e5,
	verificationEdgePointsPerTile: 16384,
	totalSupportedVerificationPointCount: 91654,
	maximumVerifiedDifferenceMeters: .00016821054506976907,
	elevationCoverageVerification: {
		pointCount: 116384,
		supportedPointCount: 116384,
		pointsTheBundledTilesCannotServe: 0,
		maximumAbsoluteErrorMeters: .0001612059620299533
	},
	verification: [{
		tileId: "N50E006",
		candidatePointCount: 116384,
		supportedPointCount: 91654,
		pointsResolvedOnlyByFullGrid: 15304,
		maximumAbsoluteErrorMeters: .00016821054506976907,
		p999AbsoluteErrorMeters: .00013857839928510136,
		rmseMeters: 5966284134927772e-20
	}]
}, iy = { N50E006: () => import("./N50E006-ECizosys.js").then((e) => e.default) }, sy = "carma-gcg2016-uint16-tile-v4", ny = "base64-uint16-rowdelta";
var zr = class extends Error {
	tileId;
	constructor(e, t) {
		super(`Failed to load vertical-offset tile ${e}: ${t instanceof Error ? t.message : String(t)}`, { cause: t }), this.name = "VerticalOffsetTileLoadError", this.tileId = e;
	}
}, ae = class extends Error {
	tileId;
	constructor(e, t) {
		super(`Invalid vertical-offset tile ${e}: ${t}`), this.name = "InvalidVerticalOffsetTileError", this.tileId = e;
	}
}, Xs = class extends RangeError {
	longitude;
	latitude;
	constructor(e, t, r) {
		super(`No vertical-offset sample for ${e.toFixed(8)}, ${t.toFixed(8)}: ${r}`), this.name = "UnsupportedVerticalOffsetRegionError", this.longitude = e, this.latitude = t;
	}
};
const lo = 1, Br = 5, ay = (e) => {
	const t = globalThis.atob(e), r = new Uint8Array(t.length);
	for (let i = 0; i < t.length; i += 1) r[i] = t.charCodeAt(i);
	return r;
}, oy = (e, t, r, i, s, n, a) => {
	const o = t * r;
	if (e.byteLength !== o * Uint16Array.BYTES_PER_ELEMENT) throw new RangeError(`decoded byte length ${e.byteLength} does not match ${o} samples`);
	const h = new DataView(e.buffer, e.byteOffset, e.byteLength), c = new Float32Array(o);
	for (let u = 0; u < r; u += 1) {
		let l = 0;
		for (let f = 0; f < t; f += 1) {
			const d = u * t + f;
			l = l + h.getUint16(d * Uint16Array.BYTES_PER_ELEMENT, !0) & 65535, c[d] = l === n && a !== null ? a : i + l * s;
		}
	}
	return c;
}, zi = (e, t) => {
	const r = t < 0 ? "S" : "N", i = e < 0 ? "W" : "E";
	return `${r}${Math.abs(t).toString().padStart(2, "0")}${i}${Math.abs(e).toString().padStart(3, "0")}`;
}, Bi = (e, t, r, i) => ({
	west: r.west + Math.floor((e - r.west) / i) * i,
	south: r.south + Math.floor((t - r.south) / i) * i
}), Yi = (e) => typeof e == "object" && e !== null, hy = (e) => Yi(e) && "default" in e ? e.default : e, cy = (e, t) => {
	if (!Yi(e)) throw new ae(t, "module does not export an object");
	if (e.id !== t) throw new ae(t, `loader returned tile ${String(e.id)}`);
	if (e.format !== sy) throw new ae(t, `unsupported format ${String(e.format)}`);
	if (!Array.isArray(e.bounds) || e.bounds.length !== 4 || e.bounds.some((i) => !Number.isFinite(i))) throw new ae(t, "bounds must contain four finite numbers");
	if (!Yi(e.grid)) throw new ae(t, "grid definition is missing");
	const { grid: r } = e;
	if (!Number.isFinite(r.firstLongitude) || !Number.isFinite(r.firstLatitude) || !Number.isFinite(r.stepLongitude) || r.stepLongitude === 0 || !Number.isFinite(r.stepLatitude) || r.stepLatitude === 0 || !Number.isInteger(r.columnStart) || !Number.isInteger(r.rowStart) || !Number.isInteger(r.width) || Number(r.width) <= 0 || !Number.isInteger(r.height) || Number(r.height) <= 0 || r.noDataValue !== null && !Number.isFinite(r.noDataValue)) throw new ae(t, "grid contains invalid coordinates, dimensions, or NoData value");
	if (!Yi(e.values) || e.values.encoding !== ny || typeof e.values.data != "string" || !Number.isFinite(e.values.offsetMeters) || !Number.isFinite(e.values.quantumMeters) || Number(e.values.quantumMeters) <= 0 || !Number.isInteger(e.values.noDataCode)) throw new ae(t, "values use an unsupported encoding or contain no data");
	return e;
}, ly = (e, t) => {
	const r = cy(e, t);
	r.grid.width * r.grid.height;
	let i;
	try {
		i = oy(ay(r.values.data), r.grid.width, r.grid.height, r.values.offsetMeters, r.values.quantumMeters, r.values.noDataCode, r.grid.noDataValue);
	} catch (s) {
		throw new ae(r.id, `cannot decode Float32 values: ${s instanceof Error ? s.message : String(s)}`);
	}
	return {
		source: r,
		values: i
	};
}, uy = (e, t) => {
	const r = e.source.grid, i = t.source.grid;
	if (i.firstLongitude !== r.firstLongitude || i.firstLatitude !== r.firstLatitude || i.stepLongitude !== r.stepLongitude || i.stepLatitude !== r.stepLatitude || i.noDataValue !== r.noDataValue) throw new ae(t.source.id, `grid definition or NoData value differs from ${e.source.id}`);
}, fy = (e, t, r) => {
	const { grid: i } = e.source, s = t - i.columnStart, n = r - i.rowStart;
	if (s < 0 || n < 0 || s >= i.width || n >= i.height) throw new ae(e.source.id, `does not contain source sample column ${t}, row ${r}`);
	return e.values[n * i.width + s];
}, uo = (e, t) => {
	const r = [
		0,
		0,
		0,
		0,
		0
	], i = [
		0,
		0,
		0,
		0,
		0
	];
	for (let h = 1; h < 4; h += 1) {
		const u = .5 * r[h - 1] + 2;
		r[h] = -.5 / u;
		const l = e[h + 1] - 2 * e[h] + e[h - 1];
		i[h] = (3 * l - .5 * i[h - 1]) / u;
	}
	for (let h = 3; h >= 0; h -= 1) r[h] = r[h] * r[h + 1] + i[h];
	const s = Math.floor(t), n = s + 1, a = n - t, o = t - s;
	return a * e[s] + o * e[n] + ((a * a * a - a) * r[s] + (o * o * o - o) * r[n]) / 6;
}, dy = ({ supportedRegion: e, rootTileSizeDegrees: t, tileLoaders: r }) => {
	if (!Number.isFinite(e.west) || !Number.isFinite(e.south) || !Number.isFinite(e.east) || !Number.isFinite(e.north) || e.east <= e.west || e.north <= e.south) throw new RangeError("supportedRegion must contain finite, increasing bounds");
	if (!Number.isFinite(t) || t <= 0) throw new RangeError("rootTileSizeDegrees must be a positive number");
	const i = /* @__PURE__ */ new Map(), s = (u, l) => {
		if (!Number.isFinite(u) || !Number.isFinite(l)) throw new TypeError("Longitude and latitude must be finite numbers");
		if (u < e.west || u >= e.east || l < e.south || l >= e.north) throw new Xs(u, l, "coordinate lies outside the supported region");
	}, n = (u) => {
		const l = i.get(u);
		if (l) return l;
		const f = r[u];
		if (!f) return;
		const d = f().then(hy).then((m) => ly(m, u)).catch((m) => {
			throw i.delete(u), m instanceof ae ? m : new zr(u, m);
		});
		return i.set(u, d), d;
	}, a = async (u) => {
		const l = n(u);
		if (!l) throw new zr(u, /* @__PURE__ */ new Error("no tile loader is configured"));
		return l;
	}, o = async (u, l, f) => {
		const { grid: d } = u.source, m = (l - d.firstLongitude) / d.stepLongitude, y = (f - d.firstLatitude) / d.stepLatitude, p = Math.floor(m), g = Math.floor(y), _ = p - lo, M = g - lo, b = Array.from({ length: 25 }, (G, T) => ({
			column: _ + T % Br,
			row: M + Math.floor(T / Br)
		})), w = /* @__PURE__ */ new Map([[u.source.id, u]]), E = /* @__PURE__ */ new Set();
		for (const { column: G, row: T } of b) {
			const C = d.firstLongitude + G * d.stepLongitude, z = d.firstLatitude + T * d.stepLatitude;
			if (C < e.west || C >= e.east || z < e.south || z >= e.north) throw new Xs(l, f, "the five-by-five source stencil leaves the supported region");
			const O = Bi(C, z, e, t);
			E.add(zi(O.west, O.south));
		}
		await Promise.all([...E].map(async (G) => {
			if (w.has(G)) return;
			const T = await a(G);
			uy(u, T), w.set(G, T);
		}));
		const A = b.map(({ column: G, row: T }) => {
			const C = d.firstLongitude + G * d.stepLongitude, z = d.firstLatitude + T * d.stepLatitude, O = Bi(C, z, e, t), D = zi(O.west, O.south), V = w.get(D);
			if (!V) throw new zr(D, /* @__PURE__ */ new Error("required tile did not finish loading"));
			return fy(V, G, T);
		});
		if (A.some((G) => !Number.isFinite(G) || d.noDataValue !== null && G === d.noDataValue)) throw new Xs(l, f, "the source grid contains NoData");
		const I = Array.from({ length: Br }, (G, T) => uo(A.slice(T * Br, (T + 1) * Br), m - _));
		return {
			offset: uo(I, y - M),
			tileIds: [...E].sort()
		};
	}, h = async (u, l) => {
		s(u, l);
		const { west: f, south: d } = Bi(u, l, e, t), m = zi(f, d), y = n(m);
		if (!y) throw new zr(m, /* @__PURE__ */ new Error("no tile loader is configured"));
		return o(await y, u, l);
	};
	return {
		async getOffset(u, l) {
			return (await h(u, l)).offset;
		},
		queryOffset: h,
		prefetch: async (u, l, f = 1) => {
			if (s(u, l), !Number.isFinite(f) || f < 0) throw new RangeError("prefetch radius must be a finite non-negative number");
			const d = Bi(u, l, e, t), m = Math.floor(f), y = [];
			for (let p = -m; p <= m; p += 1) for (let g = -m; g <= m; g += 1) {
				const _ = d.west + g * t, M = d.south + p * t;
				if (_ < e.west || _ >= e.east || M < e.south || M >= e.north) continue;
				const b = zi(_, M), w = n(b);
				if (!w) throw new zr(b, /* @__PURE__ */ new Error("no tile loader is configured"));
				y.push(w);
			}
			await Promise.all(y);
		},
		clearCache() {
			i.clear();
		},
		get cachedTileCount() {
			return i.size;
		}
	};
}, [my, yy, gy, py] = jt.supportedRegion;
dy({
	supportedRegion: {
		west: my,
		south: yy,
		east: gy,
		north: py
	},
	rootTileSizeDegrees: jt.rootTileSizeDegrees,
	tileLoaders: iy
});
jt.sampleEncoding.quantumMeters + jt.officialReferenceValidation.maximumDistanceToRoundedOfficialOutputMeters, jt.sampleEncoding.quantumMeters, jt.sampleEncoding.maximumDeviationFromSourceFloat32Meters, jt.officialReferenceValidation.pointCount, jt.officialReferenceValidation.maximumDistanceToRoundedOfficialOutputMeters, jt.officialReferenceValidation.officialOutputResolutionMeters, jt.totalSupportedVerificationPointCount, jt.maximumVerifiedDifferenceMeters, jt.bilinearComparison.pointCount, jt.bilinearComparison.maximumAbsoluteDifferenceMeters, jt.bilinearComparison.rmseMeters;
const qn = (e, t, r = 0) => {
	const i = Zm(ge(e), ge(t), r), s = ey(i).elements, n = new _t().set(s[0], s[4], s[8], s[12], s[2], s[6], s[10], s[14], -s[1], -s[5], -s[9], -s[13], 0, 0, 0, 1);
	return {
		origin: i,
		localFromEcef: n,
		ecefFromLocal: n.clone().invert()
	};
}, xn = 2 * Math.PI * He.semiMajorAxis;
(2 * He.semiMajorAxis + He.semiMinorAxis) / 3;
const bn = 85.051129, Ks = ii(bn);
ii(51.2);
const My = (e) => {
	if (e > Ks) return console.warn("latitude is greater than max web mercator latitude, clamping applied"), Ks;
	const t = $m(Ks);
	return e < t ? (console.warn("latitude is smaller than min web mercator latitude, clamping applied"), t) : e;
}, xy = (e) => {
	const t = My(e);
	return 1 / Math.cos(t);
}, by = (e, t, { tileSize: r = 256 } = {}) => {
	const i = xy(t);
	return xn / (i * Math.pow(2, e) * r);
};
new _t().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1);
const Lr = {
	ELLIPSOID: "ellipsoid-mercator",
	SPHERE: "axis-fitted-sphere",
	SPHERE_GLOBAL: "global-fit-sphere",
	AEQD: "spherical-aeqd"
}, Se = {
	LUT: "lut",
	EXACT: "exact"
}, Ae = {
	OFF: "off",
	CAMERA: "camera-tangent",
	CAMERA_METRIC: "camera-metric",
	SPHERE: "fixed-sphere",
	SPHERE_GLOBAL: "global-fit-sphere",
	AEQD_CAMERA: "aeqd-camera-fit",
	ELLIPSOID_LUT: "ellipsoid-lut",
	ELLIPSOID_EXACT: "ellipsoid-exact"
};
Ae.OFF, Se.LUT, Ae.CAMERA, Se.LUT, Ae.CAMERA_METRIC, Se.LUT, Ae.SPHERE, Lr.SPHERE, Se.LUT, Ae.SPHERE_GLOBAL, Lr.SPHERE_GLOBAL, Se.LUT, Ae.AEQD_CAMERA, Lr.AEQD, Se.LUT, Ae.ELLIPSOID_LUT, Lr.ELLIPSOID, Se.LUT, Ae.ELLIPSOID_EXACT, Lr.ELLIPSOID, Se.EXACT;
[
	31,
	32,
	33
].map((e) => `EPSG:${25800 + e}`).map((e) => `${e}+7837`);
const wy = (e, t, r) => {
	const i = (e.bounds.west + e.bounds.east) / 2, s = (e.bounds.south + e.bounds.north) / 2, n = r?.frame ?? qn(i, s), a = r?.project ?? ps(), o = Fh({
		tile: e,
		triangleOrientation: "geographic",
		normalBuffer: r?.normalBuffer,
		projectToWorld: (l, f, d, m) => a(l, f, d + (t?.(l, f) ?? 0), m).applyMatrix4(n.localFromEcef)
	}), h = new Wt(), c = o.getAttribute("position"), u = new L();
	for (let l = 0; l < c.count; l++) h.expandByPoint(u.fromBufferAttribute(c, l).applyMatrix4(n.ecefFromLocal));
	return {
		geometry: o,
		ecefFromLocal: n.ecefFromLocal.clone(),
		ecefBounds: h,
		localBounds: o.boundingBox.clone()
	};
};
const Sy = (e, t, r) => {
	const i = Uint8Array.from(t, (o) => Math.abs(o - r) <= .001 ? 1 : 0);
	if (!i.some(Boolean)) return {
		geometry: e,
		reliefVertexMask: new Uint8Array(t.length).fill(1)
	};
	const s = e.getIndex();
	if (!s) throw new TypeError("Projected terrain geometry must be indexed");
	const n = [], a = new Uint8Array(t.length);
	for (let o = 0; o < s.count; o += 3) {
		const h = s.getX(o), c = s.getX(o + 1), u = s.getX(o + 2);
		i[h] || i[c] || i[u] || (n.push(h, c, u), a[h] = a[c] = a[u] = 1);
	}
	return n.length ? (e.setIndex(n), di(e), e.computeBoundingBox(), e.computeBoundingSphere(), {
		geometry: e,
		reliefVertexMask: a
	}) : (e.dispose(), {
		geometry: null,
		reliefVertexMask: a
	});
}, Li = .01, Ay = (e = Li) => {
	if (!Number.isFinite(e) || e <= 0) return 0;
	if (e >= .01) return Li;
	const t = Math.ceil(Math.log2(Li / e));
	return t > 16 ? 0 : Li / 2 ** t;
}, Te = /* @__PURE__ */ new Map(), Ty = 4, mo = 2097152, Py = (e, t, r, i, s, n) => {
	const a = Math.min(r - 2, Math.max(0, Math.floor(s))), o = Math.min(i - 2, Math.max(0, Math.floor(n))), h = s - a, c = n - o, u = (o + 1) * t + a + 1;
	if (h + c <= 1) {
		const f = e[u];
		return f + h * (e[u + 1] - f) + c * (e[u + t] - f);
	}
	const l = e[u + t + 1];
	return l + (1 - h) * (e[u + t] - l) + (1 - c) * (e[u + 1] - l);
}, Ry = (e, t, r, i, s, n) => {
	const [a, o, h] = e, c = ([E, A]) => t[(A + 1) * r + E + 1], u = c(a), l = c(o), f = c(h), d = (o[0] - a[0]) * (h[1] - a[1]) - (h[0] - a[0]) * (o[1] - a[1]);
	if (!d || ![
		u,
		l,
		f
	].every(Number.isFinite)) return Number.POSITIVE_INFINITY;
	const m = ((l - u) * (h[1] - a[1]) - (f - u) * (o[1] - a[1])) / d, y = ((o[0] - a[0]) * (f - u) - (h[0] - a[0]) * (l - u)) / d;
	let p = 0;
	const g = (E, A) => {
		const I = Py(t, r, i, s, E, A), G = u + m * (E - a[0]) + y * (A - a[1]), T = Math.abs(I - G);
		p = Number.isFinite(T) ? Math.max(p, T) : 1 / 0;
	}, _ = Math.min(a[0], o[0], h[0]), M = Math.max(a[0], o[0], h[0]), b = Math.min(a[1], o[1], h[1]), w = Math.max(a[1], o[1], h[1]);
	for (let E = b; E <= w; E += 1) for (let A = _; A <= M; A += 1) {
		const I = ((A - a[0]) * (h[1] - a[1]) - (h[0] - a[0]) * (E - a[1])) / d, G = ((o[0] - a[0]) * (E - a[1]) - (A - a[0]) * (o[1] - a[1])) / d;
		if (I >= 0 && G >= 0 && I + G <= 1 && g(A, E), p > n) return p;
	}
	for (let E = 0; E < 3; E += 1) {
		const A = e[E], I = e[(E + 1) % 3];
		for (let G = 0; G < 3; G += 1) {
			const T = G === 2 ? A[0] + A[1] : A[G], C = G === 2 ? I[0] + I[1] : I[G];
			if (T !== C) for (let z = Math.ceil(Math.min(T, C)); z <= Math.max(T, C); z += 1) {
				const O = (z - T) / (C - T);
				if (g(A[0] + O * (I[0] - A[0]), A[1] + O * (I[1] - A[1])), p > n) return p;
			}
		}
	}
	return p;
}, Ny = (e, t, r, i, s) => {
	const n = [e, t], a = [e, t + r], o = [e + r, t], h = [e + r, t + r];
	if (e !== 1 && t !== 1 && e + r !== i && t + r !== s) return [[
		n,
		a,
		o
	], [
		o,
		a,
		h
	]];
	const c = [];
	for (let l = 0; l < r; l += e === 1 ? 1 : r) c.push([e, t + l]);
	for (let l = 0; l < r; l += t + r === s ? 1 : r) c.push([e + l, t + r]);
	for (let l = 0; l < r; l += e + r === i ? 1 : r) c.push([e + r, t + r - l]);
	for (let l = 0; l < r; l += t === 1 ? 1 : r) c.push([e + r - l, t]);
	const u = [e + r / 2, t + r / 2];
	return c.map((l, f) => [
		u,
		l,
		c[(f + 1) % c.length]
	]);
}, Iy = (e, t, r, i) => {
	const s = t + 2, n = s + 1, a = e[n], o = e[n + 1] - a, h = e[n + s] - a;
	let c = 0;
	for (let u = 0; u < r; u += 1) for (let l = 0; l < t; l += 1) {
		const f = Math.abs(e[(u + 1) * s + l + 1] - (a + o * l + h * u));
		if (!Number.isFinite(f) || f * 2 > i) return 1 / 0;
		c = Math.max(c, f);
	}
	return c * 2;
}, Cy = (e, t, r, i) => {
	const s = t + 2;
	if (!Number.isInteger(t) || !Number.isInteger(r) || t < 8 || r < 8 || e.length !== s * (r + 2) || !Number.isFinite(i) || i < 0) return null;
	const n = Iy(e, t, r, i);
	for (const a of [4, 2]) {
		const o = 1 + Math.floor((t - 3) / a) * a, h = 1 + Math.floor((r - 3) / a) * a;
		if (o <= 1 || h <= 1) continue;
		const c = `${t}/${r}/${a}`, u = Te.get(c);
		if (u && Number.isFinite(n)) return {
			indices: u.slice(),
			stride: a,
			maximumErrorMeters: n
		};
		const l = [];
		let f = 0, d = !0;
		for (let p = 1; p < h && d; p += a) for (let g = 1; g < o && d; g += a) for (const _ of Ny(g, p, a, o, h)) {
			if (f = Math.max(f, Number.isFinite(n) ? n : Ry(_, e, s, t, r, i)), f > i) {
				d = !1;
				break;
			}
			for (const [M, b] of _) l.push((b + 1) * s + M + 1);
		}
		if (!d) continue;
		const m = [];
		for (let p = 0; p <= r; p += 1) for (let g = 0; g <= t; g += 1) {
			if (p >= 2 && p <= h && g >= 2 && g <= o) continue;
			const _ = p * s + g;
			m.push(_, _ + s, _ + 1, _ + 1, _ + s, _ + s + 1);
		}
		const y = new Uint32Array(m.length + l.length);
		if (!(y.length >= (t + 1) * (r + 1) * 6)) {
			if (y.set(m), y.set(l, m.length), y.byteLength <= mo) {
				let p = [...Te.values()].reduce((g, _) => g + _.byteLength, 0);
				for (; Te.size && (Te.size >= Ty || p + y.byteLength > mo);) {
					const g = Te.keys().next().value;
					p -= Te.get(g).byteLength, Te.delete(g);
				}
				Te.set(c, y.slice());
			}
			return {
				indices: y,
				stride: a,
				maximumErrorMeters: f
			};
		}
	}
	return null;
}, Er = ({ level: e, x: t, y: r }) => `${e}/${t}/${r}`, Oy = (e) => Math.max(-85.051129, Math.min(bn, e)), yo = (e, t) => (e + 180) / 360 * 2 ** t, go = (e, t) => {
	const r = ge(Oy(e));
	return (1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * 2 ** t;
}, cs = (e, t) => vn(Math.atan(Math.sinh(Math.PI * (1 - 2 * e / 2 ** t)))), Vh = ({ level: e, x: t, y: r }) => {
	const i = 2 ** e;
	if (![
		e,
		t,
		r
	].every(Number.isInteger) || e < 0 || t < 0 || r < 0 || t >= i || r >= i) throw new RangeError("Terrain tile coordinates must be non-negative integers");
}, jn = ({ level: e, x: t, y: r }) => {
	Vh({
		level: e,
		x: t,
		y: r
	});
	const i = 2 ** e;
	return {
		west: t / i * 360 - 180,
		south: cs(r + 1, e),
		east: (t + 1) / i * 360 - 180,
		north: cs(r, e)
	};
}, Gy = (e, t) => e.west < t[2] && e.east > t[0] && e.south < t[3] && e.north > t[1], zy = (e, t, r) => e * 256 + t + r / 256 - 32768, Xi = (e, t, r) => {
	const i = Math.max(0, Math.min(e.width - 1, t)), s = Math.max(0, Math.min(e.height - 1, r)), n = Math.floor(i), a = Math.floor(s), o = (a * e.width + n) * 4, h = zy(e.pixels[o], e.pixels[o + 1], e.pixels[o + 2]), c = i - n, u = s - a;
	if (c === 0 && u === 0) return h;
	const l = Xi(e, Math.min(n + 1, e.width - 1), a), f = Xi(e, n, Math.min(a + 1, e.height - 1)), d = Xi(e, Math.min(n + 1, e.width - 1), Math.min(a + 1, e.height - 1)), m = h * (1 - c) + l * c, y = f * (1 - c) + d * c;
	return m * (1 - u) + y * u;
}, qh = (e, t, r, i) => {
	const s = r >= Math.max(t.width, t.height), n = s ? t.width + 1 : r, a = s ? t.height + 1 : r, o = n + 1, h = o * (a + 1), c = jn(e), u = new Float32Array(h), l = new Float32Array(h), f = new Float32Array(h), d = new Uint32Array(a + 1), m = new Uint32Array(o), y = new Uint32Array(a + 1), p = new Uint32Array(o);
	let g = Number.POSITIVE_INFINITY, _ = Number.NEGATIVE_INFINITY;
	for (let w = 0; w <= a; w += 1) {
		const E = s ? Math.max(0, Math.min(1, (w - .5) / t.height)) : w / a, A = c.north - c.south, I = (cs(e.y + E, e.level) - c.south) / A, G = (cs(e.y + w / a, e.level) - c.south) / A;
		for (let T = 0; T <= n; T += 1) {
			const C = w * o + T, z = s ? Math.max(0, Math.min(1, (T - .5) / t.width)) : T / n, O = w === 0 || w === a ? T / n : z, D = T === 0 || T === n ? w / a : E, V = T === 0 || T === n ? G : I, Y = Xi(t, s ? O * t.width - .5 : Math.round(O * (t.width - 1)), s ? D * t.height - .5 : Math.round(D * (t.height - 1)));
			u[C] = O, l[C] = V, f[C] = Y, g = Math.min(g, Y), _ = Math.max(_, Y);
		}
	}
	for (let w = 0; w <= a; w += 1) d[w] = w * o, y[w] = w * o + n;
	for (let w = 0; w < o; w += 1) p[w] = w, m[w] = a * o + w;
	const M = new Uint32Array(n * a * 6);
	let b = 0;
	for (let w = 0; w < a; w += 1) for (let E = 0; E < n; E += 1) {
		const A = w * o + E, I = A + 1, G = A + o, T = G + 1;
		M[b++] = A, M[b++] = G, M[b++] = I, M[b++] = I, M[b++] = G, M[b++] = T;
	}
	return {
		id: e,
		bounds: c,
		u,
		v: l,
		heightMeters: f,
		minimumHeightMeters: g,
		maximumHeightMeters: _,
		indices: M,
		westIndices: d,
		southIndices: m,
		eastIndices: y,
		northIndices: p,
		geometricErrorMeters: i,
		byteLength: [
			u,
			l,
			f,
			M,
			d,
			m,
			y,
			p
		].reduce((w, E) => w + E.byteLength, 0)
	};
}, By = (e, t, r, i) => {
	const s = Ay(i), n = qh(e, t, Math.max(t.width, t.height), r), a = Cy(n.heightMeters, t.width, t.height, s);
	return a ? {
		...n,
		indices: a.indices,
		reconstructionErrorMeters: a.maximumErrorMeters,
		maximumMeshErrorMeters: s,
		rasterStride: a.stride,
		byteLength: n.byteLength - n.indices.byteLength + a.indices.byteLength
	} : {
		...n,
		reconstructionErrorMeters: 0,
		maximumMeshErrorMeters: s,
		rasterStride: 1
	};
}, jh = 2 * Math.PI * 6371008.8, Hh = (e) => jh * Math.cos(e * Math.PI / 180), Wh = (e) => (180 + e) / 360, $h = (e) => (180 - 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + e * Math.PI / 360))) / 360, _s = (e, t) => e / Hh(t), Ly = (e) => e * 360 - 180, Hn = (e) => {
	const t = 180 - e * 360;
	return 360 / Math.PI * Math.atan(Math.exp(t * Math.PI / 180)) - 90;
}, Fy = (e, t) => e * Hh(Hn(t)), Yh = (e, t, r = 0) => ({
	x: Wh(e),
	y: $h(t),
	z: _s(r, t)
}), Xh = (e) => 1 / jh * (1 / Math.cos(Hn(e) * Math.PI / 180)), Kh = (e) => {
	const t = Xh(e.y), r = e.z / t, i = /* @__PURE__ */ new Map();
	let s, n;
	return (a, o, h, c) => {
		let u = o === s ? n : i.get(o);
		return u || (u = {
			northing: ($h(o) - e.y) / t,
			heightScale: _s(1, o) / t
		}, i.set(o, u)), s = o, n = u, c.set((Wh(a) - e.x) / t, h * u.heightScale - r, u.northing);
	};
}, Dy = async (e) => {
	const t = await createImageBitmap(e, {
		colorSpaceConversion: "none",
		premultiplyAlpha: "none"
	});
	try {
		const r = (typeof OffscreenCanvas == "function" ? new OffscreenCanvas(t.width, t.height) : Object.assign(document.createElement("canvas"), {
			width: t.width,
			height: t.height
		})).getContext("2d", { willReadFrequently: !0 });
		if (!r || !("getImageData" in r)) throw new Error("A 2D canvas is required to decode raster DEM tiles");
		r.drawImage(t, 0, 0);
		const i = r.getImageData(0, 0, t.width, t.height).data;
		return {
			width: t.width,
			height: t.height,
			pixels: i
		};
	} finally {
		t.close();
	}
}, Uy = "native-raster-extents-v1";
const Zs = 5, po = (e) => {
	const t = /* @__PURE__ */ new Map();
	if (!(e instanceof Float64Array) || e.length % Zs !== 0 || e.length > 16384 * Zs) return t;
	for (let r = 0; r < e.length; r += Zs) {
		const i = {
			level: e[r],
			x: e[r + 1],
			y: e[r + 2]
		}, s = e[r + 3], n = e[r + 4];
		try {
			Vh(i);
		} catch {
			return /* @__PURE__ */ new Map();
		}
		if (i.level > 30 || !Number.isFinite(s) || !Number.isFinite(n) || s > n) return /* @__PURE__ */ new Map();
		t.set(Er(i), [s, n]);
	}
	return t;
}, ky = (e) => {
	const t = [...e].slice(-16384);
	return new Float64Array(t.flatMap(([r, i]) => [...r.split("/").map(Number), ...i]));
}, Vy = (e, t) => {
	const r = po(e);
	for (const [i, s] of po(t)) {
		const n = r.get(i);
		r.delete(i), r.set(i, n ? [Math.min(n[0], s[0]), Math.max(n[1], s[1])] : s);
	}
	return ky(r);
}, Pt = {
	NATIVE: "native",
	BINARY: "binary",
	MESHOPT: "meshopt"
}, _o = { TERRAIN_COMPONENT_V1: "terrain-component-v1" }, Js = { WORKER_STORAGE_RESTORE: "worker-storage-restore" }, ls = {
	COARSE: "coarse",
	FULL: "full"
}, qy = { INDEXEDDB: "indexeddb" }, vo = "terrain-cache-formats-v1:meshopt-0.25-exact", jy = 6048e5, sr = 64 * 1024 ** 2, Mo = 6e4;
let qt = null, Ki = null, Qs = !1;
const Fr = (e) => {
	qt?.owner === e && (qt = null, Ki !== null && clearTimeout(Ki), Ki = null);
}, Hy = (e) => {
	const t = e.tile, r = [
		t.u,
		t.v,
		t.heightMeters,
		t.indices,
		t.westIndices,
		t.southIndices,
		t.eastIndices,
		t.northIndices,
		e.reliefVertexMask
	];
	return e.geometry && r.push(e.geometry.positions, e.geometry.normals, e.geometry.indices), e.presentation && r.push(e.presentation.native.normals, e.presentation.native.indices, e.presentation.geometry.positions, e.presentation.geometry.normals, e.presentation.geometry.indices), [...new Set(r.map((i) => i.buffer))].reduce((i, s) => i + s.byteLength, 0);
}, tn = () => typeof navigator > "u" ? "no-browser" : `${navigator.userAgent}|${navigator.hardwareConcurrency}`, Wy = (e) => e <= 4 * 1024 ** 2 ? ls.COARSE : ls.FULL, xo = (e) => e === Pt.NATIVE || e === Pt.BINARY || e === Pt.MESHOPT, $y = (e, t, r, i) => {
	const s = e.register(t, r), n = e.register("terrain-cache-strategies", vo), a = e.register("terrain-cache-probes", vo), o = Symbol("terrain-cache-strategy");
	let h = !1;
	const c = /* @__PURE__ */ new Set(), u = (y) => `${tn()}|${r}|${Wy(y)}`, l = async (y, p = !0) => {
		if (typeof navigator > "u") return null;
		const g = u(y), _ = (await (p ? n.get(g) : n.get(g, { touch: !1 })))?.value, M = _ ? Date.now() - _.measuredAt : -1;
		return _ && _.environment === tn() && _.scope === Js.WORKER_STORAGE_RESTORE && xo(_.format) && M >= 0 && M <= jy ? _ : null;
	}, f = async (y, p) => {
		if (p === Pt.NATIVE) return y;
		const g = p === Pt.MESHOPT ? await (await import("./projected-terrain-meshopt-codec-zTpAnwLX.js")).encodeProjectedTerrainMeshoptRecord(y) : y;
		return {
			kind: _o.TERRAIN_COMPONENT_V1,
			format: p,
			payload: ul(g, { maxBytes: sr })
		};
	}, d = async (y) => {
		if (i(y)) return y;
		if (!y || typeof y != "object") return null;
		const p = y;
		if (p.kind !== _o.TERRAIN_COMPONENT_V1 || !(p.payload instanceof Blob) || p.format !== Pt.BINARY && p.format !== Pt.MESHOPT) return null;
		try {
			const g = await fl(p.payload, { maxBytes: sr }), _ = p.format === Pt.MESHOPT ? await (await import("./projected-terrain-meshopt-codec-zTpAnwLX.js")).decodeProjectedTerrainMeshoptRecord(g) : g;
			return i(_) ? _ : null;
		} catch {
			return null;
		}
	};
	let m = !1;
	return {
		decode: d,
		dispose() {
			h = !0, c.clear(), Fr(o);
		},
		canWrite(y) {
			return !h && !c.has(y);
		},
		async inspectProfiles() {
			return {
				backend: qy.INDEXEDDB,
				scope: Js.WORKER_STORAGE_RESTORE,
				profiles: {
					[ls.COARSE]: await l(1, !1),
					[ls.FULL]: await l(sr, !1)
				},
				suppressedKeyCount: c.size,
				pendingSeed: qt?.owner === o && qt.expiresAt > Date.now() ? {
					bytes: qt.row.bytes,
					observedReuseCount: qt.row.hits,
					expiresAt: qt.expiresAt,
					prepareMs: qt.prepareMs
				} : null
			};
		},
		async updateCosts(y, p) {
			if (!h && Number.isFinite(p) && p > 0) try {
				const g = performance.now(), _ = (await s.inspect())?.find((b) => b.key === y), M = await e.stats();
				if (_ && M && Number.isSafeInteger(_.hits) && _.hits >= 1 && _.recomputeMs !== void 0 && Number.isFinite(_.recomputeMs) && _.recomputeMs >= 0 && !Pn({
					..._,
					restoreMs: p
				}, M.minimumSavingRatio) && (c.delete(y), c.add(y), c.size > 256 && c.delete(c.values().next().value), !qt && !Qs && typeof navigator < "u" && navigator.locks && _.recomputeMs > 0 && _.bytes <= sr)) {
					Qs = !0;
					try {
						const b = await s.get(y, { touch: !1 }), w = b ? await d(b.value) : null, E = w ? Math.max(_.bytes, Hy(w)) : 0;
						!h && w && E > 0 && E <= sr && (qt = {
							owner: o,
							entry: w,
							row: {
								..._,
								bytes: E,
								restoreMs: p
							},
							expiresAt: Date.now() + Mo,
							prepareMs: performance.now() - g
						}, Ki = setTimeout(() => Fr(o), Mo));
					} finally {
						Qs = !1;
					}
				}
			} catch {}
			return s.updateCosts(y, { restoreMs: p });
		},
		async encode(y, p) {
			try {
				if (h || typeof navigator > "u" || typeof Blob > "u" || !await e.stats()) return null;
				const g = (await l(p))?.format ?? Pt.BINARY, _ = y.presentation && g === Pt.MESHOPT ? Pt.BINARY : g, M = await f(y, _);
				return {
					payload: M,
					bytes: "payload" in M ? M.payload.size : p
				};
			} catch {
				return null;
			}
		},
		async calibrate(y) {
			if (h || m || y?.aborted || typeof navigator > "u" || !navigator.locks) return !1;
			m = !0;
			try {
				return await navigator.locks.request("carma-terrain-cache-calibration", {
					ifAvailable: !0,
					mode: "exclusive"
				}, async (p) => {
					if (!p || y?.aborted) return !1;
					const g = await s.inspect();
					qt?.owner === o && qt.expiresAt <= Date.now() && Fr(o);
					const _ = qt?.owner === o ? qt : null, M = [..._ ? [_.row] : [], ...(g ?? []).filter((b) => b.key !== _?.row.key)].filter((b) => (b.hits ?? 0) >= 1 && b.bytes <= sr && b.recomputeMs !== void 0 && b.restoreMs !== void 0);
					for (const b of M) {
						if (y?.aborted) return !1;
						const w = await l(b.bytes);
						if (w && (w.format !== Pt.NATIVE || (b.hits ?? 0) < Math.max(2, w.observedReuseCount * 2))) {
							b === _?.row && Fr(o);
							continue;
						}
						const E = b === _?.row, A = E ? null : await s.get(b.key, { touch: !1 }), I = E ? _.entry : A ? await d(A.value) : null;
						if (!I) continue;
						E && Fr(o);
						const G = performance.now(), T = [];
						try {
							const C = [];
							for (const Y of [
								Pt.NATIVE,
								Pt.BINARY,
								Pt.MESHOPT
							]) {
								if (I.presentation && Y === Pt.MESHOPT) continue;
								if (y?.aborted) return !1;
								const Z = performance.now(), $ = await f(I, Y);
								if (y?.aborted) return !1;
								const Q = "payload" in $ ? $.payload.size : b.bytes, et = crypto.randomUUID();
								if (T.push(et), !await a.put(et, $, { bytes: Q })) return !1;
								const ct = performance.now() - Z + (E ? _.prepareMs : 0), mt = [];
								for (let Yt = -1; Yt < 5; Yt += 1) {
									if (y?.aborted || (await new Promise((tt) => setTimeout(tt, 0)), y?.aborted)) return !1;
									const Ut = performance.now(), Lt = await a.get(et, { touch: !1 });
									if (y?.aborted) return !1;
									const U = Lt ? await d(Lt.value) : null, H = performance.now() - Ut;
									if (!U || !Zh(I, U)) return !1;
									Yt >= 0 && mt.push(H);
								}
								C.push({
									id: Y,
									samplesMs: mt,
									prepareMs: ct,
									bytes: Q,
									parityVerified: !0
								}), await a.remove(et);
							}
							const z = C.find((Y) => Y.id === Pt.NATIVE), O = yl(z, C.filter((Y) => Y.id !== Pt.NATIVE), b.hits ?? 0), D = xo(O.winnerId) ? O.winnerId : Pt.NATIVE, V = {
								environment: tn(),
								measuredAt: Date.now(),
								format: D,
								scope: Js.WORKER_STORAGE_RESTORE,
								observedReuseCount: b.hits ?? 0,
								audit: O
							};
							return y?.aborted ? !1 : n.put(u(b.bytes), V, {
								bytes: new TextEncoder().encode(JSON.stringify(V)).byteLength,
								recomputeMs: performance.now() - G
							});
						} finally {
							await Promise.all(T.map((C) => a.remove(C)));
						}
					}
					return !1;
				});
			} finally {
				m = !1;
			}
		}
	};
}, Zh = (e, t) => {
	if (ArrayBuffer.isView(e)) {
		if (!ArrayBuffer.isView(t) || e.constructor !== t.constructor || e.byteLength !== t.byteLength) return !1;
		const r = new Uint8Array(e.buffer, e.byteOffset, e.byteLength), i = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
		return r.every((s, n) => s === i[n]);
	}
	if (e && typeof e == "object") {
		if (!t || typeof t != "object") return !1;
		const r = Object.entries(e), i = Object.entries(t);
		return r.length === i.length && r.every(([s, n]) => Object.hasOwn(t, s) && Zh(n, t[s]));
	}
	return Object.is(e, t);
}, ke = {
	databaseName: "carma-terrain-geometry-cache",
	storeName: "projected_tiles",
	lockName: "carma-legacy-projected-terrain-cache-cleanup",
	timeoutMs: 1e3
}, Yy = () => new Promise((e) => {
	let t = !1, r = null, i = null, s = () => {};
	const n = new Promise((c) => {
		s = c;
	}), a = (c) => {
		if (!t) {
			if (t = !0, clearTimeout(o), !c && i) try {
				i.abort();
			} catch {}
			if (r) try {
				r.close();
			} catch {}
			s(), e(c);
		}
	}, o = setTimeout(() => a(!1), ke.timeoutMs), h = async () => {
		const c = globalThis.indexedDB;
		if (!c || typeof c.databases != "function" || typeof c.open != "function") {
			a(!1);
			return;
		}
		const u = await c.databases();
		if (t) return;
		if (!u.some((f) => f.name === ke.databaseName)) {
			a(!1);
			return;
		}
		const l = c.open(ke.databaseName);
		l.onerror = () => a(!1), l.onblocked = () => a(!1), l.onupgradeneeded = () => {
			try {
				l.transaction?.abort();
			} catch {}
			try {
				l.result.close();
			} catch {}
			a(!1);
		}, l.onsuccess = () => {
			const f = l.result;
			if (t) {
				f.close();
				return;
			}
			r = f, r.onversionchange = () => a(!1);
			try {
				if (!r.objectStoreNames.contains(ke.storeName)) {
					a(!1);
					return;
				}
				i = r.transaction(ke.storeName, "readwrite"), i.oncomplete = () => a(!0), i.onabort = () => a(!1), i.onerror = () => a(!1), i.objectStore(ke.storeName).clear().onerror = () => a(!1);
			} catch {
				a(!1);
			}
		};
	};
	try {
		const c = globalThis.navigator?.locks;
		typeof c?.request == "function" ? c.request(ke.lockName, {
			mode: "exclusive",
			ifAvailable: !0
		}, async (u) => {
			if (!u || t) {
				a(!1);
				return;
			}
			await h(), await n;
		}).catch(() => a(!1)) : h().catch(() => a(!1));
	} catch {
		a(!1);
	}
}), Xy = (e, t) => {
	if (!e || typeof e != "object") return !1;
	const r = e, i = r.geometry, s = r.native, n = (a) => !!(a && Array.isArray(a.bounds) && a.bounds.length === 6 && a.bounds.every(Number.isFinite) && a.bounds.every((o, h) => h >= 3 || o <= a.bounds[h + 3]) && Array.isArray(a.sphere) && a.sphere.length === 4 && a.sphere.every(Number.isFinite) && a.sphere[3] >= 0);
	return !!(r.mode === "ecef" && Array.isArray(r.origin) && r.origin.length === 2 && r.origin.every(Number.isFinite) && i?.positions instanceof Float32Array && i.positions.length === t * 3 && i.normals instanceof Float32Array && i.normals.length === t * 3 && (i.indices instanceof Uint16Array || i.indices instanceof Uint32Array) && i.indices.length > 0 && i.indices.length % 3 === 0 && i.indices.every((a) => a < t) && n(i) && s?.normals instanceof Float32Array && s.normals.length === t * 3 && s.indices instanceof Uint32Array && s.indices.length > 0 && s.indices.length % 3 === 0 && s.indices.every((a) => a < t) && n(s));
}, Jh = (e, t) => ({
	positions: Lh(e, Kh(Yh(t.origin[0], t.origin[1]))),
	...t.native
}), bo = "prepared-raster-dem-presentation-v0.1", Eo = "terrain-projected", wo = Do({
	production: !0,
	assetUrl: typeof document > "u" && typeof location < "u" ? location.href : ""
}), Pe = (e, t) => e instanceof t, Ky = (e) => {
	if (!e || typeof e != "object") return !1;
	const t = e, r = t.id, i = t.bounds;
	return !!(r && [
		r.level,
		r.x,
		r.y
	].every(Number.isInteger) && i && [
		i.west,
		i.south,
		i.east,
		i.north
	].every(Number.isFinite) && Pe(t.u, Float32Array) && Pe(t.v, Float32Array) && Pe(t.heightMeters, Float32Array) && t.u.length === t.v.length && t.u.length === t.heightMeters.length && Pe(t.indices, Uint32Array) && Pe(t.westIndices, Uint32Array) && Pe(t.southIndices, Uint32Array) && Pe(t.eastIndices, Uint32Array) && Pe(t.northIndices, Uint32Array) && Number.isFinite(t.minimumHeightMeters) && Number.isFinite(t.maximumHeightMeters) && Number.isFinite(t.geometricErrorMeters) && Number.isFinite(t.byteLength) && (t.maximumMeshErrorMeters === void 0 || Number.isFinite(t.maximumMeshErrorMeters) && t.maximumMeshErrorMeters >= 0 && t.maximumMeshErrorMeters <= .01 && Number.isFinite(t.reconstructionErrorMeters) && t.reconstructionErrorMeters >= 0 && t.reconstructionErrorMeters <= t.maximumMeshErrorMeters && [
		1,
		2,
		4
	].includes(t.rasterStride)));
}, Zy = (e) => {
	if (!e || typeof e != "object") return !1;
	const t = e;
	if (!Array.isArray(t.bounds) || t.bounds.length !== 6 || !t.bounds.every(Number.isFinite) || !Array.isArray(t.sphere) || t.sphere.length !== 4 || !t.sphere.every(Number.isFinite) || t.sphere[3] < 0 || !(t.positions instanceof Float32Array) || !(t.normals instanceof Float32Array) || !(t.indices instanceof Uint32Array) || t.positions.length === 0 || t.positions.length % 3 !== 0 || t.normals.length !== t.positions.length || t.indices.length === 0 || t.indices.length % 3 !== 0) return !1;
	const r = t.positions.length / 3;
	for (const i of t.indices) if (i >= r) return !1;
	return !0;
}, Jy = (e) => {
	if (!e || typeof e != "object") return !1;
	const t = e;
	return !!(Ky(t.tile) && (t.geometry === null || Zy(t.geometry)) && t.reliefVertexMask instanceof Uint8Array && t.reliefVertexMask.length === t.tile.u.length && (t.presentation === void 0 || Xy(t.presentation, t.tile.u.length)));
}, Qy = (e) => {
	const t = Gh(e);
	return {
		manager: t,
		heightMetadata: t.register("terrain-height-metadata", Uy),
		records: t.register(Eo, bo),
		strategy: $y(t, Eo, bo, Jy),
		activeJobs: 0
	};
}, nr = /* @__PURE__ */ new Map(), tg = 4;
let So = !1;
const Le = async (e, t, r) => {
	const i = Do({
		production: !0,
		assetUrl: e ?? ""
	});
	if (!i || !wo) return t;
	const s = JSON.stringify([i, wo]);
	let n = nr.get(s);
	if (!n) {
		if (nr.size >= tg) {
			const a = [...nr].find(([, o]) => o.activeJobs === 0);
			if (!a) return t;
			a[1].strategy.dispose(), a[1].manager.close(), nr.delete(a[0]);
		}
		n = Qy(s);
	}
	nr.delete(s), nr.set(s, n), n.activeJobs += 1;
	try {
		return await r(n);
	} finally {
		n.activeJobs -= 1;
	}
}, eg = (e, t) => t?.aborted ? Promise.resolve(!1) : Le(e, !1, async ({ manager: r, strategy: i }) => (await r.cleanupObsoleteEpochs(), !So && !t?.aborted && (So = !0, await Yy()), t?.aborted ? !1 : i.calibrate(t))), rg = (e, t, r) => Le(t, null, async ({ records: i, strategy: s }) => {
	const n = await s.decode((await i.get(e, {
		tree: r,
		touch: !1
	}))?.value);
	return n?.presentation ? {
		...n,
		geometry: Jh(n.tile, n.presentation)
	} : n;
}), ig = (e, t) => Le(t, null, async ({ heightMetadata: r }) => (await r.get(e))?.value ?? null), sg = (e, t, r) => Le(r, !1, async ({ heightMetadata: i }) => typeof navigator > "u" || !navigator.locks?.request ? !1 : navigator.locks.request(`terrain-height-metadata:${r}:${e}`, async () => {
	const s = (await i.get(e))?.value, n = Vy(s, t);
	return i.put(e, n, { bytes: n.byteLength });
})), ng = (e, t, r, i, s, n) => Le(s, !1, async ({ records: a, strategy: o }) => {
	if (!o.canWrite(e)) return !1;
	let h = t;
	if (t.presentation && t.geometry) {
		const u = Jh(t.tile, t.presentation);
		if (u.positions.length !== t.geometry.positions.length || !u.positions.every((l, f) => l === t.geometry.positions[f])) return !1;
		h = {
			...t,
			geometry: null
		};
	}
	const c = await o.encode(h, r - (t.presentation ? t.geometry?.positions.byteLength ?? 0 : 0));
	return c ? a.put(e, c.payload, {
		bytes: c.bytes,
		recomputeMs: i,
		tree: n
	}) : !1;
}), ag = (e, t, r) => Le(r, !1, ({ records: i }) => i.protectTree(e, t, { replace: !0 })), og = (e, t, r) => Le(r, 0, ({ records: i }) => i.markTreeUsed(e, t)), hg = (e, t, r) => Le(r, !1, ({ strategy: i }) => i.updateCosts(e, t)), Ao = (e, t) => `${Math.min(e, t)}/${Math.max(e, t)}`, Qh = (e, t) => {
	if (t.length === 0) return;
	const r = e.getAttribute("position").array, i = e.getAttribute("normal").array, s = e.index.array, n = t.reduce((m, y) => m + y.vertices.length, 0), a = new Float32Array(r.length + (n + t.length) * 3), o = new Float32Array(a.length);
	a.set(r), o.set(i);
	let h = r.length / 3;
	const c = /* @__PURE__ */ new Map(), u = new Uint8Array(r.length / 3);
	for (const { a: m, b: y, vertices: p } of t) {
		u[m] = u[y] = 1;
		const g = [m];
		for (const _ of p) a.set(_.position, h * 3), o.set(_.normal, h * 3), g.push(h++);
		g.push(y), c.set(Ao(m, y), g);
	}
	const l = new Uint32Array(s.length + n * 6 + t.length * 12);
	let f = 0;
	const d = (m, y, p) => {
		l[f++] = m, l[f++] = y, l[f++] = p;
	};
	for (let m = 0; m < s.length; m += 3) {
		const y = s[m], p = s[m + 1], g = s[m + 2];
		if (u[y] + u[p] + u[g] < 2) {
			d(y, p, g);
			continue;
		}
		const _ = [
			y,
			p,
			g
		], M = _.map((w, E) => {
			const A = c.get(Ao(w, _[(E + 1) % 3]));
			return A && (A[0] === w ? A : [...A].reverse());
		}), b = M.filter(Boolean).length;
		if (b === 0) d(_[0], _[1], _[2]);
		else if (b === 1) {
			const w = M.findIndex(Boolean), E = M[w];
			for (let A = 0; A < E.length - 1; A++) d(E[A], E[A + 1], _[(w + 2) % 3]);
		} else {
			const w = h++;
			for (let A = 0; A < 3; A++) a[w * 3 + A] = _.reduce((I, G) => I + a[G * 3 + A], 0) / 3, o[w * 3 + A] = _.reduce((I, G) => I + o[G * 3 + A], 0) / 3;
			const E = _.flatMap((A, I) => M[I]?.slice(0, -1) ?? [A]);
			for (let A = 0; A < E.length; A++) d(w, E[A], E[(A + 1) % E.length]);
		}
	}
	e.setAttribute("position", new vt(a.subarray(0, h * 3), 3)), e.setAttribute("normal", new vt(o.subarray(0, h * 3), 3)), e.setIndex(new vt(l.subarray(0, f), 1));
}, us = {
	X: "x",
	Z: "z"
}, To = [
	pt.WEST,
	pt.SOUTH,
	pt.EAST,
	pt.NORTH
], _r = .001, Fi = (e) => {
	switch (e) {
		case pt.WEST: return pt.EAST;
		case pt.EAST: return pt.WEST;
		case pt.SOUTH: return pt.NORTH;
		case pt.NORTH: return pt.SOUTH;
	}
}, cg = (e) => e === pt.WEST || e === pt.EAST ? us.X : us.Z, Wn = (e, t) => {
	const { vertices: r } = e;
	if (r.length === 0 || t < e.minimum - _r || t > e.maximum + _r) return null;
	if (r.length === 1) return [r[0], r[0]];
	let i = 1, s = r.length - 1;
	for (; i < s;) {
		const n = i + s >> 1;
		r[n].parameter < t - _r ? i = n + 1 : s = n;
	}
	return [r[i - 1], r[i]];
}, Po = (e, t) => {
	const r = Wn(e, t);
	if (!r) return null;
	const [i, s] = r, n = s.parameter - i.parameter;
	return Math.abs(n) <= _r ? i.normal.clone() : i.normal.clone().lerp(s.normal, Jr((t - i.parameter) / n, 0, 1)).normalize();
}, en = (e, t) => {
	const r = Wn(e, t);
	if (!r) return null;
	const [i, s] = r, n = s.parameter - i.parameter;
	return Math.abs(n) <= _r ? i.height : i.height + (s.height - i.height) * Jr((t - i.parameter) / n, 0, 1);
}, lg = (e, t = {}) => {
	const r = new Map(e.map((m) => {
		const y = new si();
		return y.setAttribute("position", new vt(m.positions, 3)), y.setAttribute("normal", new vt(m.normals, 3)), y.setIndex(new vt(m.indices, 1)), [m.key, {
			id: m.id,
			reliefMesh: { geometry: y },
			boundaryEdges: m.boundaryEdges,
			boundaryBaseHeights: m.boundaryBaseHeights
		}];
	})), i = new Set(r.keys()), s = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
	for (const [m, y] of r) {
		if (!i.has(m)) continue;
		const { reliefMesh: p } = y;
		if (!p) continue;
		const g = p.geometry.getAttribute("position");
		for (const M of To) {
			const b = y.boundaryEdges[M], w = y.boundaryBaseHeights[M];
			for (let E = 0; E < b.length; E += 1) g.setY(b[E], w[E]);
		}
		g.needsUpdate = !0;
		const _ = p.geometry.getAttribute("normal");
		for (const M of To) {
			const b = y.boundaryEdges[M], w = cg(M), E = [];
			for (const C of b) {
				const z = new L(_.getX(C), _.getY(C), _.getZ(C));
				if (z.lengthSq() <= Number.EPSILON) continue;
				const O = `${m}/${C}`, D = n.get(O) ?? {
					record: y,
					index: C,
					normalSum: z.clone(),
					contributorCount: 0
				};
				n.set(O, D), E.push({
					accumulator: D,
					parameter: w === us.X ? g.getZ(C) : g.getX(C),
					height: g.getY(C),
					normal: z
				});
			}
			if (E.sort((C, z) => C.parameter - z.parameter), E.length === 0) continue;
			const A = w === us.X ? g.getX(E[0].accumulator.index) : g.getZ(E[0].accumulator.index), I = `${w}/${Math.round(A * _n)}`, G = {
				side: M,
				level: y.id.level,
				vertices: E,
				minimum: E[0].parameter,
				maximum: E[E.length - 1].parameter
			}, T = s.get(I) ?? [];
			T.push(G), s.set(I, T);
		}
	}
	const a = /* @__PURE__ */ new Map(), o = (m, y, p = m.accumulator.record.id.level) => {
		const { record: g, index: _ } = m.accumulator, M = `${Er(g.id)}/${_}`, b = a.get(M) ?? {
			record: g,
			index: _,
			sum: 0,
			count: 0,
			referenceLevel: p
		};
		p > b.referenceLevel || (p < b.referenceLevel && (b.sum = 0, b.count = 0, b.referenceLevel = p), b.sum += y, b.count += 1, a.set(M, b));
	};
	for (const m of s.values()) for (let y = 0; y < m.length; y += 1) {
		const p = m[y];
		for (let g = y + 1; g < m.length; g += 1) {
			const _ = m[g];
			if (Fi(p.side) === _.side && p.level === _.level) {
				for (const M of p.vertices) {
					const b = en(_, M.parameter);
					b !== null && o(M, (M.height + b) / 2);
				}
				for (const M of _.vertices) {
					const b = en(p, M.parameter);
					b !== null && o(M, (M.height + b) / 2);
				}
			}
		}
	}
	for (const m of a.values()) m.record.reliefMesh.geometry.getAttribute("position").setY(m.index, m.sum / m.count);
	const h = /* @__PURE__ */ new Map();
	for (const m of n.values()) {
		const { record: y, index: p } = m, g = y.reliefMesh.geometry.getAttribute("position"), _ = zh(g.getX(p), g.getZ(p)), M = y.id.level, b = h.get(_) ?? {
			members: [],
			level: M,
			sum: 0,
			count: 0
		};
		b.members.push(m), M < b.level && (b.level = M, b.sum = 0, b.count = 0), M === b.level && (b.sum += g.getY(p), b.count += 1), h.set(_, b);
	}
	for (const m of h.values()) if (!(m.members.length < 2)) for (const { record: y, index: p } of m.members) y.reliefMesh.geometry.getAttribute("position").setY(p, m.sum / m.count);
	const c = [...new Set(e.map((m) => m.id.level))].sort((m, y) => m - y);
	for (const m of c.slice(1)) {
		a.clear();
		for (const y of s.values()) {
			for (const p of y) for (const g of p.vertices) g.height = g.accumulator.record.reliefMesh.geometry.getAttribute("position").getY(g.accumulator.index);
			for (const p of y) if (p.level === m) {
				for (const g of y) if (!(g.level >= m || Fi(p.side) !== g.side)) for (const _ of p.vertices) {
					const M = en(g, _.parameter);
					M !== null && o(_, M, g.level);
				}
			}
		}
		for (const y of a.values()) y.record.reliefMesh.geometry.getAttribute("position").setY(y.index, y.sum / y.count);
		for (const y of h.values()) {
			const p = y.members.filter((b) => b.record.id.level <= m);
			if (!p.length) continue;
			const g = Math.min(...p.map((b) => b.record.id.level));
			let _ = p.filter((b) => b.record.id.level === g);
			if (g === m) {
				const b = (E) => a.get(`${Er(E.record.id)}/${E.index}`)?.referenceLevel ?? Number.POSITIVE_INFINITY, w = Math.min(..._.map(b));
				_ = _.filter((E) => b(E) === w);
			}
			const M = _.reduce((b, w) => b + w.record.reliefMesh.geometry.getAttribute("position").getY(w.index), 0) / _.length;
			for (const b of p) b.record.id.level === m && b.record.reliefMesh.geometry.getAttribute("position").setY(b.index, M);
		}
	}
	const u = t.captureBoundaryState ? new Map([...r].map(([m, y]) => {
		const p = [...new Set(Object.values(y.boundaryEdges).flatMap((_) => [..._]))].sort((_, M) => _ - M), g = y.reliefMesh.geometry.getAttribute("position");
		return [m, {
			indices: p,
			values: p.map((_) => g.getY(_))
		}];
	})) : null;
	for (const m of r.values()) {
		const y = m.reliefMesh.geometry;
		y.getAttribute("position").needsUpdate = !0, di(y);
	}
	for (const m of n.values()) {
		const y = m.record.reliefMesh.geometry.getAttribute("normal");
		m.normalSum.set(y.getX(m.index), y.getY(m.index), y.getZ(m.index)), m.contributorCount = 0;
	}
	for (const m of s.values()) for (const y of m) for (const p of y.vertices) {
		const { record: g, index: _ } = p.accumulator, M = g.reliefMesh.geometry.getAttribute("normal");
		p.normal.set(M.getX(_), M.getY(_), M.getZ(_));
	}
	for (const m of s.values()) for (let y = 0; y < m.length; y += 1) {
		const p = m[y];
		for (let g = y + 1; g < m.length; g += 1) {
			const _ = m[g];
			if (Fi(p.side) !== _.side) continue;
			const M = Math.max(p.minimum, _.minimum);
			if (!(Math.min(p.maximum, _.maximum) - M <= _r)) {
				for (const b of p.vertices) {
					const w = Po(_, b.parameter);
					w && (b.accumulator.normalSum.add(w), b.accumulator.contributorCount += 1);
				}
				for (const b of _.vertices) {
					const w = Po(p, b.parameter);
					w && (b.accumulator.normalSum.add(w), b.accumulator.contributorCount += 1);
				}
			}
		}
	}
	const l = /* @__PURE__ */ new Set();
	for (const m of n.values()) {
		if (m.contributorCount === 0 || m.normalSum.lengthSq() === 0) continue;
		m.normalSum.normalize();
		const y = m.record.reliefMesh.geometry.getAttribute("normal");
		y.setXYZ(m.index, m.normalSum.x, m.normalSum.y, m.normalSum.z), l.add(y);
	}
	for (const m of l) m.needsUpdate = !0;
	for (const { members: m, level: y } of h.values()) {
		if (m.length < 2) continue;
		const p = new L();
		for (const { record: g, index: _ } of m) g.id.level === y && p.add(new L().fromBufferAttribute(g.reliefMesh.geometry.getAttribute("normal"), _));
		if (p.lengthSq() !== 0) {
			p.normalize();
			for (const { record: g, index: _ } of m) g.reliefMesh.geometry.getAttribute("normal").setXYZ(_, p.x, p.y, p.z);
		}
	}
	const f = /* @__PURE__ */ new Map();
	for (const m of s.values()) for (const y of [...m].sort((p, g) => p.level - g.level)) {
		const p = y.vertices[0]?.accumulator.record;
		if (!p) continue;
		const g = p.reliefMesh.geometry, _ = g.getAttribute("position"), M = g.getAttribute("normal");
		for (const b of m) if (!(b.level <= y.level || b.side !== Fi(y.side))) for (const w of b.vertices) {
			const E = Wn(y, w.parameter);
			if (!E) continue;
			const [A, I] = E, G = A.accumulator.index, T = I.accumulator.index, C = I.parameter - A.parameter, z = C > 0 ? Jr((w.parameter - A.parameter) / C, 0, 1) : 0, O = w.accumulator.record.reliefMesh.geometry, D = O.getAttribute("position"), V = O.getAttribute("normal"), Y = w.accumulator.index, Z = new L().fromBufferAttribute(_, G).lerp(new L().fromBufferAttribute(_, T), z), $ = new L().fromBufferAttribute(M, G).lerp(new L().fromBufferAttribute(M, T), z);
			if (D.setXYZ(Y, Z.x, Z.y, Z.z), V.setXYZ(Y, $.x, $.y, $.z), z <= 1e-6 || z >= 1 - 1e-6) continue;
			const Q = f.get(p) ?? /* @__PURE__ */ new Map();
			f.set(p, Q);
			const et = `${G}/${T}`, ct = Q.get(et) ?? {
				a: G,
				b: T,
				vertices: []
			};
			Q.set(et, ct);
			const mt = new L().fromBufferAttribute(D, Y).toArray();
			ct.vertices.some((Yt) => Yt.position[0] === mt[0] && Yt.position[2] === mt[2]) || ct.vertices.push({
				position: mt,
				normal: new L().fromBufferAttribute(V, Y).toArray()
			});
		}
	}
	for (const [m, y] of f) {
		const p = m.reliefMesh.geometry, g = p.getAttribute("position");
		for (const { a: _, b: M, vertices: b } of y.values()) {
			const w = Math.abs(g.getX(M) - g.getX(_)) > Math.abs(g.getZ(M) - g.getZ(_)) ? 0 : 2;
			b.sort((E, A) => E.position[w] - A.position[w]);
		}
		Qh(p, [...y.values()]);
	}
	const d = t.outputKeys && new Set(t.outputKeys);
	return [...r].flatMap(([m, y]) => {
		const p = y.reliefMesh.geometry;
		if (d && !d.has(m)) return p.dispose(), [];
		p.computeBoundingBox(), p.computeBoundingSphere();
		const g = u?.get(m);
		if (g) {
			const M = p.getAttribute("position"), b = p.getAttribute("normal");
			for (const A of g.indices) g.values.push(M.getX(A), M.getY(A), M.getZ(A), b.getX(A), b.getY(A), b.getZ(A));
			const w = new Map(g.indices.map((A, I) => [A, I])), E = f.get(y);
			g.values.push(E?.size ?? 0);
			for (const A of E?.values() ?? []) {
				g.values.push(w.get(A.a), w.get(A.b), A.vertices.length);
				for (const I of A.vertices) g.values.push(...I.position, ...I.normal);
			}
		}
		const _ = {
			key: m,
			positions: p.getAttribute("position").array,
			normals: p.getAttribute("normal").array,
			indices: p.index.array,
			box: {
				min: p.boundingBox.min.toArray(),
				max: p.boundingBox.max.toArray()
			},
			sphere: {
				center: p.boundingSphere.center.toArray(),
				radius: p.boundingSphere.radius
			},
			...g ? { boundaryState: new Float32Array(g.values) } : {}
		};
		return p.dispose(), [_];
	});
}, ug = (e) => {
	const t = new Uint8Array(e.positions.length / 3);
	for (const u of Object.values(e.boundaryEdges)) for (const l of u) t[l] = 1;
	const r = t.slice(), i = [];
	for (let u = 0; u < e.indices.length; u += 3) {
		const l = e.indices[u], f = e.indices[u + 1], d = e.indices[u + 2];
		!t[l] && !t[f] && !t[d] || (i.push(l, f, d), r[l] = r[f] = r[d] = 1);
	}
	const s = [], n = new Uint32Array(r.length);
	for (let u = 0; u < r.length; u++) r[u] && (n[u] = s.length, s.push(u));
	const a = new Float32Array(s.length * 3), o = new Float32Array(a.length);
	s.forEach((u, l) => {
		a.set(e.positions.subarray(u * 3, u * 3 + 3), l * 3), o.set(e.normals.subarray(u * 3, u * 3 + 3), l * 3);
	});
	const h = e.indices instanceof Uint16Array ? new Uint16Array(i.length) : new Uint32Array(i.length);
	i.forEach((u, l) => {
		h[l] = n[u];
	});
	const c = (u) => e.boundaryEdges[u].map((l) => n[l]);
	return {
		...e,
		positions: a,
		normals: o,
		indices: h,
		boundaryEdges: {
			west: c(pt.WEST),
			south: c(pt.SOUTH),
			east: c(pt.EAST),
			north: c(pt.NORTH)
		}
	};
}, fg = (e, t = {}) => {
	if (t.prepareEqualLevelShells) return {
		updates: [],
		shells: e.map(hs)
	};
	if (t.sameLevelOnly) return { updates: Am(e, t.outputKeys ? new Set(t.outputKeys) : void 0) };
	if (t.applyBoundaryStates) {
		const a = t.applyBoundaryStates;
		return { updates: e.map((o) => {
			const h = a[o.key];
			if (!h) throw new Error("Missing solved terrain boundary state");
			const c = [...new Set(Object.values(o.boundaryEdges).flatMap((g) => [...g]))].sort((g, _) => g - _), u = new si();
			u.setAttribute("position", new vt(o.positions, 3)), u.setAttribute("normal", new vt(o.normals, 3)), u.setIndex(new vt(o.indices, 1));
			const l = u.getAttribute("position");
			c.forEach((g, _) => l.setY(g, h[_])), di(u);
			const f = u.getAttribute("normal");
			let d = c.length;
			for (const g of c) l.setXYZ(g, h[d++], h[d++], h[d++]), f.setXYZ(g, h[d++], h[d++], h[d++]);
			const m = [], y = h[d++];
			for (let g = 0; g < y; g++) {
				const _ = c[h[d++]], M = c[h[d++]], b = h[d++], w = [];
				for (let E = 0; E < b; E++) w.push({
					position: Array.from(h.subarray(d, d + 3)),
					normal: Array.from(h.subarray(d + 3, d + 6))
				}), d += 6;
				m.push({
					a: _,
					b: M,
					vertices: w
				});
			}
			Qh(u, m), u.computeBoundingBox(), u.computeBoundingSphere();
			const p = {
				key: o.key,
				positions: u.getAttribute("position").array,
				normals: u.getAttribute("normal").array,
				indices: u.index.array,
				box: {
					min: u.boundingBox.min.toArray(),
					max: u.boundingBox.max.toArray()
				},
				sphere: {
					center: u.boundingSphere.center.toArray(),
					radius: u.boundingSphere.radius
				}
			};
			return u.dispose(), p;
		}) };
	}
	const r = new Set(t.prepareShellKeys), i = e.filter((a) => r.has(a.key)).map(ug);
	if (t.prepareOnly) return {
		updates: [],
		shells: i
	};
	const s = new Map(i.map((a) => [a.key, a])), n = t.probeOnly ? e.map((a) => {
		const o = s.get(a.key);
		return o ? {
			...o,
			positions: o.positions.slice(),
			normals: o.normals.slice(),
			indices: o.indices.slice()
		} : a;
	}) : e;
	return {
		updates: lg(n, t),
		...i.length > 0 ? { shells: i } : {}
	};
}, Ro = (e) => {
	if (!Number.isFinite(e.west) || !Number.isFinite(e.south) || !Number.isFinite(e.east) || !Number.isFinite(e.north) || e.west > e.east || e.south > e.north) throw new RangeError("Expected finite, ordered geographic bounds; split antimeridian-wrapping bounds before intersection");
}, tc = (e, t) => {
	Ro(e), Ro(t);
	const r = Math.max(e.west, t.west), i = Math.max(e.south, t.south), s = Math.min(e.east, t.east), n = Math.min(e.north, t.north);
	return r < s && i < n ? {
		west: r,
		south: i,
		east: s,
		north: n
	} : null;
}, dg = (e, t, r, i, s) => e * t / (2 * Math.tan(ge(r) / 2) * Math.max(1, i) * s), mg = [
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
], yg = [
	new zt(new L(1, 0, 0), 1),
	new zt(new L(-1, 0, 0), 1),
	new zt(new L(0, 1, 0), 1),
	new zt(new L(0, -1, 0), 1)
], gg = (e, t) => {
	const r = [], i = t.elements;
	for (const a of e) {
		const o = i[3] * a.x + i[7] * a.y + i[11] * a.z + i[15];
		if (!(o > 0)) continue;
		const h = Math.max(-1, Math.min(1, (i[0] * a.x + i[4] * a.y + i[8] * a.z + i[12]) / o)), c = Math.max(-1, Math.min(1, (i[1] * a.x + i[5] * a.y + i[9] * a.z + i[13]) / o));
		Number.isFinite(h) && Number.isFinite(c) && r.push({
			x: h,
			y: c
		});
	}
	if (r.sort((a, o) => a.x - o.x || a.y - o.y), r.length < 3) return 0;
	const s = (a, o, h) => (o.x - a.x) * (h.y - a.y) - (o.y - a.y) * (h.x - a.x), n = (a) => {
		const o = [];
		for (const h of a) {
			for (; o.length >= 2 && s(o[o.length - 2], o[o.length - 1], h) <= 0;) o.pop();
			o.push(h);
		}
		return o.slice(0, -1);
	};
	return $o([...n(r), ...n([...r].reverse())]);
}, pg = (e, t, r, i, s) => {
	if (!r.standardProjection || e.min.x === e.max.x || e.min.y === e.max.y || e.min.z === e.max.z || !r.frustum.planes.slice(4).every(({ normal: f, constant: d }) => f.x * (f.x < 0 ? t.max.x : t.min.x) + f.y * (f.y < 0 ? t.max.y : t.min.y) + f.z * (f.z < 0 ? t.max.z : t.min.z) + d > 0)) return;
	const n = (r.orthographic ? r.backward : r.position).clone();
	if (s && (r.orthographic ? n.transformDirection(s) : n.applyMatrix4(s)), !r.orthographic && e.containsPoint(n)) return;
	const a = i ? r.clipFromWorld.clone().multiply(i) : r.clipFromWorld, o = [];
	for (const f of [e.min.x, e.max.x]) for (const d of [e.min.y, e.max.y]) for (const m of [e.min.z, e.max.z]) o.push(new L(f, d, m).applyMatrix4(a));
	const h = yg.filter((f) => o.some((d) => f.distanceToPoint(d) < 0)), c = r.viewFromClip.elements;
	let u = 0, l = Number.POSITIVE_INFINITY;
	for (let f = 0; f < 3; f++) {
		const d = n.getComponent(f), m = r.orthographic ? d < 0 ? 0 : d > 0 ? 1 : -1 : d < e.min.getComponent(f) ? 0 : d > e.max.getComponent(f) ? 1 : -1;
		if (m === -1) continue;
		const y = mg[f][m].map((g) => o[g]), p = h.length ? Tl(y, h, { epsilon: 0 }) : y;
		u += $o(p);
		for (const g of p) {
			const _ = (c[2] * g.x + c[6] * g.y + c[10] * g.z + c[14]) / (c[3] * g.x + c[7] * g.y + c[11] * g.z + c[15]);
			l = Math.min(l, -_);
		}
	}
	return {
		area: u,
		depth: l
	};
}, ec = {
	RECEIVER: "receiver",
	GEOMETRY: "geometry"
}, mr = {
	PREFETCH: -1,
	SECONDARY: 0,
	PRIMARY: 1,
	FOCUS: 2,
	COVERAGE_REPAIR: 3,
	VIEWPORT_FILL: 4
}, _g = (e) => {
	const t = e.map((c) => {
		const u = new _t().fromArray(c.matrixWorld), l = new _t().fromArray(c.projectionMatrix), f = l.clone().multiply(u.clone().invert()), d = new dn().setFromProjectionMatrix(f, c.coordinateSystem, c.reversedDepth), m = new L().setFromMatrixPosition(u), y = l.elements, p = y[15] !== 0, g = y[3] === 0 && y[7] === 0 && (p ? y[11] === 0 && y[15] === 1 && y[8] === 0 && y[9] === 0 : y[11] === -1 && y[15] === 0 && y[12] === 0 && y[13] === 0), _ = Math.max(Math.abs(l.elements[0]) * c.viewport[0], Math.abs(l.elements[5]) * c.viewport[1]) / 2, M = new L().setFromMatrixScale(u), b = Math.min(M.x, M.y, M.z);
		return {
			...c,
			priority: c.priority ?? mr.PRIMARY,
			frustum: d,
			position: m,
			orthographic: p,
			standardProjection: g,
			backward: new L().setFromMatrixColumn(u, 2),
			viewFromClip: l.clone().invert(),
			focal: _,
			minimumScale: b,
			worldToView: u.clone().invert(),
			clipToWorld: f.clone().invert(),
			clipFromWorld: f
		};
	}), r = new L(), i = new Wt(), s = new _t(), n = new _t(), a = new L(), o = [], h = {
		required: !1,
		receiver: !1,
		errorRatio: 0,
		visibleAreaPixels: 0,
		priority: Number.NEGATIVE_INFINITY
	};
	return {
		views: t,
		intersectionVertices(c, u, l) {
			if (c.isEmpty() || ![...c.min.toArray(), ...c.max.toArray()].every(Number.isFinite)) return [];
			const f = c.getCenter(new L()), d = c.getSize(new L()).multiplyScalar(.5), m = Math.max(...c.min.toArray().map(Math.abs), ...c.max.toArray().map(Math.abs)), y = Math.max(d.length() * 2e-9, Math.max(1, m) * Number.EPSILON * 64), p = y * y;
			let g;
			const _ = l?.clone().invert(), M = [], b = new L(), w = new L(), E = new L(), A = new L();
			for (const I of t) {
				if (u !== void 0 && I.id !== u) continue;
				const G = [];
				for (const C of I.frustum.planes) {
					const z = C.clone();
					_ && z.applyMatrix4(_), z.constant += z.normal.dot(f);
					const { normal: O, constant: D } = z;
					D - Math.abs(O.x) * d.x - Math.abs(O.y) * d.y - Math.abs(O.z) * d.z > y * (Math.abs(O.x) + Math.abs(O.y) + Math.abs(O.z)) || G.push(z);
				}
				if (G.length === 0) {
					for (const C of [-d.x, d.x]) for (const z of [-d.y, d.y]) for (const O of [-d.z, d.z]) A.set(C, z, O), M.some((D) => D.distanceToSquared(A) <= p) || M.push(A.clone());
					continue;
				}
				g ??= [
					new zt(new L(1, 0, 0), d.x),
					new zt(new L(-1, 0, 0), d.x),
					new zt(new L(0, 1, 0), d.y),
					new zt(new L(0, -1, 0), d.y),
					new zt(new L(0, 0, 1), d.z),
					new zt(new L(0, 0, -1), d.z)
				];
				const T = [...g, ...G];
				for (let C = 0; C < T.length - 2; C++) {
					const z = T[C];
					for (let O = C + 1; O < T.length - 1; O++) {
						const D = T[O];
						for (let V = O + 1; V < T.length; V++) {
							const Y = T[V];
							b.crossVectors(D.normal, Y.normal);
							const Z = z.normal.dot(b);
							Math.abs(Z) <= 1e-12 || (w.crossVectors(Y.normal, z.normal), E.crossVectors(z.normal, D.normal), A.copy(b).multiplyScalar(-z.constant).addScaledVector(w, -D.constant).addScaledVector(E, -Y.constant).divideScalar(Z), !(![
								A.x,
								A.y,
								A.z
							].every(Number.isFinite) || T.some(($) => $.distanceToPoint(A) < -y) || M.some(($) => $.distanceToSquared(A) <= p)) && M.push(A.clone()));
						}
					}
				}
			}
			return M.map((I) => (I.add(f), l ? I.applyMatrix4(l) : I));
		},
		evaluate(c, u, l, f = !1, d, m = f) {
			if (h.required = !1, h.receiver = !1, h.errorRatio = 0, h.visibleAreaPixels = 0, o.length = 0, h.contributions = m ? o : void 0, h.priority = Number.NEGATIVE_INFINITY, c.isEmpty()) return h;
			const y = d ? i.copy(c).applyMatrix4(d) : c, p = f && d ? s.copy(d).invert() : void 0;
			for (const g of t) {
				if (g.id === l || !g.frustum.intersectsBox(y)) continue;
				const _ = g.orthographic && g.frustum.planes.every(({ normal: C, constant: z }) => C.x * (C.x < 0 ? y.max.x : y.min.x) + C.y * (C.y < 0 ? y.max.y : y.min.y) + C.z * (C.z < 0 ? y.max.z : y.min.z) + z >= 0), M = f ? pg(c, y, g, d, p) : void 0;
				if (M && !Number.isFinite(M.depth)) continue;
				let b = _;
				if (g.orthographic && !f && !b) for (let C = 0; C < 8 && !b; C++) r.set(C & 4 ? c.max.x : c.min.x, C & 2 ? c.max.y : c.min.y, C & 1 ? c.max.z : c.min.z), d && r.applyMatrix4(d), b = g.frustum.containsPoint(r);
				const w = !M && (f || g.orthographic && !b) ? this.intersectionVertices(c, g.id, d) : void 0;
				let E = 0, A = 0;
				if (w?.length === 0) continue;
				f && (E = (M?.area ?? gg(w, g.clipFromWorld)) * g.viewport[0] * g.viewport[1] / 4, A = E / (g.viewport[0] * g.viewport[1]), h.visibleAreaPixels = Math.max(h.visibleAreaPixels, E));
				let I = g.minimumScale;
				if (!g.orthographic && M) I = Math.max(Number.EPSILON, M.depth * g.minimumScale);
				else if (!g.orthographic) {
					const C = d ? n.copy(g.worldToView).multiply(d).elements : g.worldToView.elements, z = a.set(C[2] > 0 ? c.max.x : c.min.x, C[6] > 0 ? c.max.y : c.min.y, C[10] > 0 ? c.max.z : c.min.z);
					d && z.applyMatrix4(d);
					const O = w ?? (g.frustum.containsPoint(z) ? [z] : this.intersectionVertices(c, g.id, d));
					if (O.length === 0) continue;
					let D = Number.POSITIVE_INFINITY;
					for (const V of O) D = Math.min(D, -V.applyMatrix4(g.worldToView).z);
					I = Math.max(Number.EPSILON, D * g.minimumScale);
				}
				const G = u * g.focal / I, T = G / g.errorTargetPixels;
				h.required = !0, h.priority = Math.max(h.priority, g.priority), h.receiver ||= g.role === ec.RECEIVER, h.errorRatio = Math.max(h.errorRatio, T), m && o.push({
					id: g.id,
					role: g.role,
					priority: g.priority,
					errorPixels: G,
					errorTargetPixels: g.errorTargetPixels,
					errorRatio: T,
					visibleAreaPixels: E,
					visibleAreaFraction: A
				});
			}
			return h;
		}
	};
}, vg = 8, vr = 1e-6, Mg = [
	"x",
	"y",
	"z"
], xg = (e, t, r) => {
	let i = Number.POSITIVE_INFINITY;
	for (const s of Mg) {
		const n = r[s];
		if (Math.abs(n) <= Number.EPSILON) continue;
		const a = n > 0 ? (t.max[s] - e.min[s]) / n : (t.min[s] - e.max[s]) / n;
		i = Math.min(i, a);
	}
	return Number.isFinite(i) ? Math.max(0, i) : 0;
}, No = (e) => !e.isEmpty() && Number.isFinite(e.min.x) && Number.isFinite(e.min.y) && Number.isFinite(e.min.z) && Number.isFinite(e.max.x) && Number.isFinite(e.max.y) && Number.isFinite(e.max.z), En = (e, t, r, i, s = -1) => {
	e.receiverGeometricError = Math.min(e.receiverGeometricError, t), e.receiverContentLevel = Math.max(e.receiverContentLevel ?? -1, s), e.receiverCenterness = Math.max(e.receiverCenterness, r), e.receiverPixelsPerMeter = Math.max(e.receiverPixelsPerMeter ?? 0, i);
}, bg = (e) => {
	const t = new Wt().makeEmpty();
	for (const r of e) t.union(r.bounds);
	return t;
}, wn = (e) => {
	const t = bg(e);
	let r = Number.POSITIVE_INFINITY, i = 0, s = 0, n = -1;
	for (const u of e) r = Math.min(r, u.geometricError), n = Math.max(n, u.contentLevel), i = Math.max(i, u.centerness), s = Math.max(s, u.pixelsPerMeter);
	if (e.length <= vg) return {
		bounds: t,
		minimumGeometricError: r,
		maximumContentLevel: n,
		receiverCenterness: i,
		maximumPixelsPerMeter: s,
		receivers: e
	};
	const a = t.getSize(new L()), o = a.x >= a.y && a.x >= a.z ? "x" : a.y >= a.z ? "y" : "z", h = [...e].sort((u, l) => (u.bounds.min[o] + u.bounds.max[o]) / 2 - (l.bounds.min[o] + l.bounds.max[o]) / 2), c = Math.floor(h.length / 2);
	return {
		bounds: t,
		minimumGeometricError: r,
		maximumContentLevel: n,
		receiverCenterness: i,
		maximumPixelsPerMeter: s,
		left: wn(h.slice(0, c)),
		right: wn(h.slice(c))
	};
}, Sn = (e, t, r, i) => {
	if (e.bounds.intersectsBox(t)) {
		if (!i && t.containsBox(e.bounds)) {
			En(r, e.minimumGeometricError, e.receiverCenterness, e.maximumPixelsPerMeter, e.maximumContentLevel);
			return;
		}
		if (e.receivers) {
			for (const s of e.receivers) rc(s, t) && (i?.push(s), En(r, s.geometricError, s.centerness, s.pixelsPerMeter, s.contentLevel));
			return;
		}
		e.left && Sn(e.left, t, r, i), e.right && Sn(e.right, t, r, i);
	}
}, rc = (e, t) => {
	const r = e.sourceBounds;
	if (t.max.z < r.min.z - vr || t.min.z > r.max.z + e.maximumCasterDistance + vr) return !1;
	const i = Math.min(e.maximumCasterDistance, Math.max(0, t.max.z - r.min.z)) * e.angularSlope + vr;
	return t.max.x >= r.min.x - i && t.min.x <= r.max.x + i && t.max.y >= r.min.y - i && t.min.y <= r.max.y + i;
}, Eg = (e, t, r = 0) => {
	if (!Number.isFinite(r) || r < 0 || r >= Math.PI / 2) return null;
	const i = t.clone(), s = Math.tan(r), n = [];
	for (const l of e) {
		const f = l.casterGeometricError ?? l.geometricError, d = l.boundsTransform ? i.clone().multiply(l.boundsTransform) : i, m = l.vertices ? new Wt().setFromPoints(l.vertices.map((_) => _.clone().applyMatrix4(d))) : l.bounds.clone().applyMatrix4(d), y = m.clone();
		if (!No(y)) continue;
		const p = Math.max(0, l.maximumCasterDistance);
		y.max.z += p;
		const g = p * s;
		y.expandByScalar(vr + g), n.push({
			bounds: y,
			sourceBounds: m,
			maximumCasterDistance: p,
			angularSlope: s,
			geometricError: Number.isFinite(f) && f >= 0 ? f : Number.MAX_VALUE,
			contentLevel: l.contentLevel ?? -1,
			centerness: Jr(l.centerness, 0, 1),
			pixelsPerMeter: l.geometricError > vr && Number.isFinite(l.screenErrorPixels) && l.screenErrorPixels > 0 ? l.screenErrorPixels / l.geometricError : 0
		});
	}
	if (n.length === 0) return null;
	const a = wn(n), o = Math.max(vr, a.bounds.max.z - a.bounds.min.z), h = new Wt(), c = new _t(), u = /* @__PURE__ */ new WeakMap();
	return {
		sourceCount: n.length,
		match(l, f, d, m) {
			const y = m && u.get(m.key);
			if (y?.localBounds.equals(l) && (d ? y.localTransform?.equals(d) : y.localTransform === void 0)) return Object.assign(f, y.result), y.receivers.length > 0;
			if (c.copy(i), d && c.multiply(d), h.copy(l).applyMatrix4(c), !No(h)) return !1;
			f.receiverGeometricError = Number.POSITIVE_INFINITY, f.receiverContentLevel = -1, f.receiverCenterness = 0, f.receiverPixelsPerMeter = 0, f.lightFacing = Jr((h.max.z - a.bounds.min.z) / o, 0, 1);
			const p = m?.parent && u.get(m.parent), g = [];
			if (p?.projectedBounds.containsBox(h)) for (const _ of p.receivers) rc(_, h) && (g.push(_), En(f, _.geometricError, _.centerness, _.pixelsPerMeter, _.contentLevel));
			else Sn(a, h, f, m ? g : void 0);
			return m && u.set(m.key, {
				localBounds: l.clone(),
				localTransform: d?.clone(),
				projectedBounds: h.clone(),
				receivers: g,
				result: { ...f }
			}), f.receiverGeometricError !== Number.POSITIVE_INFINITY;
		}
	};
}, wg = (e, t, r) => {
	if (r < e.minzoom || r > e.maxzoom) return [];
	const i = tc(t, e.bounds);
	if (!i) return [];
	const { west: s, south: n, east: a, north: o } = i, h = 2 ** r, c = 1e-10, u = Math.max(0, Math.floor(yo(s, r))), l = Math.min(h - 1, Math.floor(yo(a - c, r))), f = Math.max(0, Math.floor(go(o - c, r))), d = Math.min(h - 1, Math.floor(go(n + c, r))), m = [];
	for (let y = f; y <= d; y += 1) for (let p = u; p <= l; p += 1) m.push({
		level: r,
		x: p,
		y
	});
	return m;
}, Sg = (e, t) => by(t, ii((e.bounds.south + e.bounds.north) / 2), { tileSize: e.meshSegments }), Ag = (e, t) => t.level >= e.minzoom && t.level <= e.maxzoom && Gy(jn(t), [
	e.bounds.west,
	e.bounds.south,
	e.bounds.east,
	e.bounds.north
]), Tg = (e) => ({
	getTileGridIdsForBounds: (t, r) => wg(e, t, r),
	getTileBounds: jn,
	getTileGeometricError: (t) => Sg(e, t),
	getTileDataAvailable: (t) => Ag(e, t)
}), ic = (e, t, r, i, s, n) => {
	const a = ge(t), o = (e + 180) / 360, [, h] = Ym(0, t), c = .5 - h / xn, [, u] = Xm(0, (.5 - i[1]) * xn), l = ge(u), f = r * s * Math.cos(l) / Math.cos(a);
	return n.set((o - i[0]) / s, (f - i[2]) / s, (c - i[1]) / s);
}, Pg = (e, t, r, i, s = new Wt()) => {
	s.makeEmpty();
	const n = new L();
	for (const a of [e.west, e.east]) for (const o of [e.south, e.north]) for (const h of t) s.expandByPoint(ic(a, o, h, r, i, n));
	return s;
}, Rg = (e) => {
	const t = qn(...e), r = ps({ maximumCacheEntries: 2048 }), i = /* @__PURE__ */ new Map(), s = t.localFromEcef.clone();
	return {
		...t,
		project: (n, a, o, h) => r(n, a, o, h).applyMatrix4(t.localFromEcef),
		bounds: (n, a, o = new Wt()) => {
			s.equals(t.localFromEcef) || (i.clear(), s.copy(t.localFromEcef));
			const h = [
				n.west,
				n.south,
				n.east,
				n.north,
				...a
			].join(":");
			let c = i.get(h);
			return c ? i.delete(h) : (c = ry(n, a, t.localFromEcef), i.size >= 512 && i.delete(i.keys().next().value)), i.set(h, c), o.copy(c);
		}
	};
}, Io = 1024 ** 2, fs = {
	firstImageMaxErrorPixels: 64,
	coarseRefinementErrorPixels: 20,
	memoryCheckIntervalMs: 1e3,
	heapPauseFraction: .8,
	heapResumeFraction: .65,
	prefetchMarginFovFactor: 1.25,
	idleRingTanMultipliers: [
		2.25,
		4.3,
		8.2,
		17,
		43
	],
	idleRingRefinePassLimit: 5,
	idleRingLevelStep: 1,
	idleRingAnchorPixels: null,
	extentFloorAncestorErrorFactor: 4,
	idleRingBudgetFraction: .9,
	idleRingRefineTraversalBudgetMs: 6,
	idleRingRefineIntervalMs: 1500,
	extentResidentBytesPerTransferByte: 7.6,
	extentMemoryShare: .1,
	extentMemoryShareMin: .05,
	extentMemoryShareMax: .15,
	memoryTargetStep: 1.5,
	memoryTargetRaiseAfterMs: 2e3,
	memoryTargetRelaxAfterMs: 6e3,
	memoryTargetRelaxBelow: .6,
	memoryTargetProbeHeadroom: .1,
	memoryTargetOverCeiling: 1.05,
	residentOverhead: 1.5,
	cacheDriftSlackMinBytes: 64 * Io,
	cacheDriftSlackEstimates: 8,
	cacheRetentionFraction: .75,
	cacheUnloadPercent: .05,
	cacheBoundsReapplyBytes: 8 * Io,
	minimumRequestConcurrency: 4,
	maximumRequestConcurrency: 64
}, Ng = (e, t, r, i) => {
	const s = fs.idleRingAnchorPixels ?? e;
	return Math.max(i, s / 2 ** Math.max(0, r)) * 2 ** (Math.max(1, t) * fs.idleRingLevelStep);
}, Ig = "terrain-base-ring";
function Cg(e) {
	if (e.baseLevel === void 0) return {
		baseLevel: void 0,
		views: []
	};
	if (!Number.isInteger(e.baseLevel)) throw new RangeError("Terrain resident base level must be an integer");
	return {
		baseLevel: Math.max(e.source.minzoom, Math.min(e.maximumLevel, e.baseLevel)),
		views: fs.idleRingTanMultipliers.map((t, r) => {
			const i = [...e.renderCamera.projectionMatrix];
			return i[0] /= t, i[5] /= t, {
				id: `${Ig}-${r + 1}`,
				projectionMatrix: i,
				matrixWorld: e.renderCamera.matrixWorld,
				coordinateSystem: e.renderCamera.coordinateSystem ?? 2e3,
				reversedDepth: e.renderCamera.reversedDepth ?? !1,
				viewport: e.viewport,
				errorTargetPixels: Ng(Math.max(e.initialErrorTargetPixels, e.errorTargetPixels), r + 1, e.baseRingRefinementPasses ?? fs.idleRingRefinePassLimit, e.errorTargetPixels),
				priority: mr.PREFETCH,
				role: ec.GEOMETRY
			};
		})
	};
}
const Di = { SOURCE: "source" }, Zt = ({ id: e, kind: t }) => `${t}:${Er(e)}`, Dr = (e, t) => e.getTileDataAvailable(t), Ui = (e, t) => e.getTileGeometricError(t), Co = (e) => ({
	projectionMatrix: new _t().fromArray([...e.projectionMatrix]),
	matrixWorldInverse: new _t().fromArray([...e.matrixWorldInverse]),
	matrixWorld: new _t().fromArray([...e.matrixWorld]),
	position: new L(...e.position),
	fov: e.fov,
	coordinateSystem: e.coordinateSystem,
	reversedDepth: e.reversedDepth,
	isOrthographicCamera: e.isOrthographicCamera
}), Og = (e, t = Tg(e.source)) => {
	const [r, i] = e.viewportFocusNdc ?? [0, 0], s = Cg(e), n = _g([...e.cameraViews ?? [], ...s.views]), a = Co(e.renderCamera), o = new dn().setFromProjectionMatrix(new _t().multiplyMatrices(a.projectionMatrix, a.matrixWorldInverse), a.coordinateSystem, a.reversedDepth), h = e.shadow ? Co(e.shadow.camera) : null, c = h ? new dn().setFromProjectionMatrix(new _t().multiplyMatrices(h.projectionMatrix, h.matrixWorldInverse), h.coordinateSystem, h.reversedDepth) : null, u = new _t().fromArray([...e.rootMatrixWorld]), l = e.geodeticOrigin ? Rg(e.geodeticOrigin) : null, f = new L(...e.boundsPaddingMeters ?? [
		0,
		0,
		0
	]), d = u.clone().invert(), m = new L(...e.lodCameraPosition).applyMatrix4(d), y = e.shadow && h?.isOrthographicCamera ? (() => {
		const U = new _t().multiplyMatrices(h.projectionMatrix, h.matrixWorldInverse).multiply(u).elements, H = (tt) => Math.hypot(U[tt] * e.shadow.shadowMapSize[0] / 2, U[tt + 1] * e.shadow.shadowMapSize[1] / 2);
		return Math.max(H(0), H(4), H(8));
	})() : 0, p = e.shadow ? {
		west: Math.min(e.viewportBounds.west, e.shadow.bounds.west),
		south: Math.min(e.viewportBounds.south, e.shadow.bounds.south),
		east: Math.max(e.viewportBounds.east, e.shadow.bounds.east),
		north: Math.max(e.viewportBounds.north, e.shadow.bounds.north)
	} : e.viewportBounds, g = /* @__PURE__ */ new Map(), _ = (U) => {
		const H = Zt(U), tt = g.get(H);
		if (tt) return tt;
		const nt = t.getTileBounds(U.id), yt = e.knownHeightRanges[Er(U.id)] ?? e.unknownHeightRange, st = l ? l.bounds(nt, yt) : Pg(nt, yt, e.origin, e.meterScale), rt = st.clone().expandByVector(f).applyMatrix4(u), at = yt[0] === e.unknownHeightRange[0] && yt[1] === e.unknownHeightRange[1], gt = l && !at ? l.bounds(nt, e.unknownHeightRange).union(st) : st.clone();
		if (!l && U.id.level < e.maximumLevel) for (const yi of [nt.west, nt.east]) for (const $e of [nt.south, nt.north]) for (const Ar of e.unknownHeightRange) gt.expandByPoint(ic(yi, $e, Ar, e.origin, e.meterScale, new L()));
		gt.expandByVector(f), gt.applyMatrix4(u);
		const Jt = rt.getCenter(new L()).applyMatrix4(a.matrixWorldInverse).applyMatrix4(a.projectionMatrix), Mt = {
			intersectsViewport: o.intersectsBox(gt),
			intersectsShadow: c?.intersectsBox(gt) ?? !1,
			localBoundingBox: st,
			distance: (Jt.x - r) ** 2 + (Jt.y - i) ** 2,
			cameraRequired: !1,
			cameraReceiver: !1,
			cameraErrorRatio: 0,
			intersectsObserver: !1,
			intersectsSun: !1,
			priority: Number.NEGATIVE_INFINITY
		};
		Mt.intersectsObserver = Mt.intersectsViewport, Mt.intersectsSun = Mt.intersectsShadow;
		const _e = n.evaluate(gt, Ui(t, U.id.level) * u.getMaxScaleOnAxis());
		return Mt.cameraRequired = _e.required, Mt.cameraReceiver = _e.receiver, Mt.cameraErrorRatio = _e.errorRatio, Mt.priority = Math.max(_e.priority, Mt.intersectsObserver || Mt.intersectsSun ? mr.PRIMARY : s.baseLevel !== void 0 ? mr.PREFETCH : Number.NEGATIVE_INFINITY), Mt.intersectsViewport ||= _e.receiver, Mt.intersectsShadow ||= _e.required, g.set(H, Mt), Mt;
	}, M = (U) => _(U).intersectsViewport, b = (U) => _(U).intersectsShadow, w = (U) => {
		if (s.baseLevel !== void 0) return t.getTileGridIdsForBounds(e.source.bounds, U).filter((at) => Dr(t, at));
		const H = t.getTileGridIdsForBounds(e.viewportBounds, U);
		let tt = 0, nt = 0;
		for (const at of H) {
			const gt = t.getTileBounds(at);
			tt = Math.max(tt, gt.east - gt.west), nt = Math.max(nt, gt.north - gt.south);
		}
		const yt = {
			west: e.viewportBounds.west - tt,
			south: Math.max(-90, e.viewportBounds.south - nt),
			east: e.viewportBounds.east + tt,
			north: Math.min(90, e.viewportBounds.north + nt)
		}, st = {
			west: Math.min(p.west, yt.west),
			south: Math.min(p.south, yt.south),
			east: Math.max(p.east, yt.east),
			north: Math.max(p.north, yt.north)
		}, rt = /* @__PURE__ */ new Map();
		for (const at of [st, ...(e.cameraViews ?? []).map((gt) => gt.bounds)]) for (const gt of t.getTileGridIdsForBounds(at, U)) rt.set(Er(gt), gt);
		return [...rt.values()].filter((at) => Dr(t, at));
	};
	let E = s.baseLevel ?? e.minimumLevel, A = w(E).flatMap((U) => {
		const H = {
			id: U,
			kind: Di.SOURCE
		};
		return s.baseLevel !== void 0 || M(H) || b(H) ? [H] : [];
	});
	for (; s.baseLevel === void 0 && A.length > e.maxSelectionTiles && E > 0;) E -= 1, A = w(E).flatMap((U) => {
		const H = {
			id: U,
			kind: Di.SOURCE
		};
		return M(H) || b(H) ? [H] : [];
	});
	const I = new Map(A.map((U) => [Zt(U), U])), G = e.maxSelectionTiles + (s.baseLevel !== void 0 ? A.length : 0), T = (U) => {
		const H = _(U), tt = Math.max(1, H.localBoundingBox.distanceToPoint(m)), nt = H.intersectsObserver ? dg(Ui(t, U.id.level), e.viewport[1], e.renderCamera.fov, tt, e.errorTargetPixels) : 0, yt = H.cameraReceiver ? Math.max(nt, H.cameraErrorRatio) : nt, st = H.intersectsSun ? Ui(t, U.id.level) * y / (e.errorTargetPixels * 2 ** e.shadowLevelOffset) : 0;
		return {
			entry: U,
			viewportErrorRatio: yt,
			shadowErrorRatio: Math.max(st, H.cameraErrorRatio),
			intersectsViewport: H.intersectsViewport,
			viewportCenterDistanceSquared: H.distance,
			priority: H.priority
		};
	}, C = (U) => {
		const H = [], tt = (st, rt) => st.priority !== rt.priority ? st.priority > rt.priority ? 1 : -1 : Number(st.intersectsViewport) - Number(rt.intersectsViewport) || U(st) - U(rt), nt = (st, rt) => {
			const at = H[st];
			H[st] = H[rt], H[rt] = at;
		}, yt = (st) => {
			let rt = st;
			for (;;) {
				const at = 2 * rt + 1, gt = at + 1;
				let Jt = rt;
				if (at < H.length && tt(H[at], H[Jt]) > 0 && (Jt = at), gt < H.length && tt(H[gt], H[Jt]) > 0 && (Jt = gt), Jt === rt) break;
				nt(Jt, rt), rt = Jt;
			}
		};
		return {
			get size() {
				return H.length;
			},
			push(st) {
				H.push(st);
				let rt = H.length - 1;
				for (; rt > 0;) {
					const at = rt - 1 >> 1;
					if (tt(H[at], H[rt]) >= 0) break;
					nt(at, rt), rt = at;
				}
			},
			pop() {
				const st = H[0], rt = H.pop();
				return H.length > 0 && (H[0] = rt, yt(0)), st;
			}
		};
	}, z = (U) => U.intersectsViewport ? U.viewportErrorRatio : U.shadowErrorRatio, O = C(z);
	for (const U of A) {
		const H = T(U);
		O.push(H);
	}
	((U, H) => {
		for (; U.size > 0;) {
			const tt = U.pop();
			if (H(tt) <= 1 || tt.entry.id.level >= e.maximumLevel) continue;
			const nt = [];
			let yt = !1;
			for (let st = 0; st < 2; st += 1) for (let rt = 0; rt < 2; rt += 1) {
				const at = {
					level: tt.entry.id.level + 1,
					x: tt.entry.id.x * 2 + rt,
					y: tt.entry.id.y * 2 + st
				}, gt = {
					id: at,
					kind: Di.SOURCE
				};
				Dr(t, at) ? nt.push(gt) : yt ||= tc(t.getTileBounds(at), e.source.bounds) !== null;
			}
			if (!(yt || !nt.length || I.size + nt.length - 1 > G)) {
				I.delete(Zt(tt.entry));
				for (const st of nt) {
					I.set(Zt(st), st);
					const rt = T(st);
					U.push(rt);
				}
			}
		}
	})(O, z);
	const V = (U, H) => H >= U.id.level ? U : {
		kind: Di.SOURCE,
		id: {
			level: H,
			x: U.id.x >> U.id.level - H,
			y: U.id.y >> U.id.level - H
		}
	}, Y = (U) => Zt(V(U, E));
	if (h) {
		const U = new Wt(new L(-1, -1, -1), new L(1, 1, 1)).applyMatrix4(h.projectionMatrix.clone().invert()).applyMatrix4(h.matrixWorld), H = new L(0, 0, 1).transformDirection(h.matrixWorld), tt = h.matrixWorldInverse.clone().multiply(u), nt = [...I.values()].filter(M).map((rt) => {
			const at = _(rt).localBoundingBox;
			return {
				bounds: at,
				maximumCasterDistance: xg(at.clone().applyMatrix4(u), U, H),
				geometricError: Ui(t, rt.id.level),
				centerness: 1 / (1 + _(rt).distance)
			};
		}), yt = Eg(nt, tt, e.shadow?.casterAngularRadiusRadians), st = {
			receiverGeometricError: 0,
			receiverCenterness: 0,
			lightFacing: 0
		};
		if (yt) {
			const rt = new Set([...I.values()].filter((at) => M(at) || _(at).cameraRequired || yt.match(_(at).localBoundingBox, st)).map(Y));
			for (const [at, gt] of I) s.baseLevel === void 0 && !rt.has(Y(gt)) && I.delete(at);
		}
	}
	const Z = (U) => ({
		...U,
		priority: Math.max(_(U).priority, U.id.level > E ? _(V(U, U.id.level - 1)).priority : Number.NEGATIVE_INFINITY)
	}), $ = (U, H) => {
		const tt = U.priority ?? mr.PRIMARY, nt = H.priority ?? mr.PRIMARY;
		return tt !== nt ? tt > nt ? -1 : 1 : (M(U) ? 0 : 1) - (M(H) ? 0 : 1) || _(U).distance - _(H).distance;
	}, Q = [...I.values()].map(Z).sort($), et = new Set(Q.filter(M).map(Y)), ct = Q.filter((U) => et.has(Y(U))), mt = ct.map((U) => {
		for (let H = E; H < U.id.level; H += 1) {
			const tt = V(U, H);
			if (Dr(t, tt.id) && T(tt).viewportErrorRatio * e.errorTargetPixels <= e.initialErrorTargetPixels) return H;
		}
		return U.id.level;
	}), Yt = ct.reduce((U, H, tt) => Math.max(U, H.id.level - mt[tt]), 0), Ut = [];
	for (let U = Math.min(e.maximumLevel, ...mt); U >= E; U -= 1) {
		const H = /* @__PURE__ */ new Map();
		for (const tt of ct) {
			const nt = V(tt, U);
			H.set(Zt(nt), nt);
		}
		if (!(H.size > 4 && U > E) && [...H.values()].every((tt) => Dr(t, tt.id))) {
			Ut.push([...H.values()].map(Z).sort($));
			break;
		}
	}
	for (let U = 0; U <= Yt; U += 1) {
		const H = /* @__PURE__ */ new Map();
		ct.forEach((yt, st) => {
			const rt = V(yt, mt[st] + U);
			H.set(Zt(rt), rt);
		});
		const tt = [...H.values()], nt = tt.filter((yt) => !tt.some((st) => st.id.level < yt.id.level && Zt(V(yt, st.id.level)) === Zt(st))).map(Z).sort($);
		Ut.push(nt);
	}
	const Lt = /* @__PURE__ */ new Map();
	for (const U of Ut) for (const H of U) Lt.set(Zt(H), H);
	for (const U of Q) Lt.set(Zt(U), U);
	return {
		entries: Q,
		viewportStages: Ut,
		loadEntries: [...Lt.values()],
		signature: Q.map((U) => `${Zt(U)}@${U.priority}`).sort().join("|") + (r !== 0 || i !== 0 ? `|focus:${r},${i}` : ""),
		viewportElevationSignature: Q.filter(M).map(Zt).sort().join("|")
	};
}, sc = (e, t) => {
	if (e === t) return !0;
	if (e.constructor !== t.constructor || e.length !== t.length) return !1;
	for (let r = 0; r < e.length; r++) if (e[r] !== t[r]) return !1;
	return !0;
}, Gg = 8, Oo = 2048, zg = (e) => {
	const { bounds: t } = e.tile, r = qn((t.west + t.east) / 2, (t.south + t.north) / 2), i = ps({ maximumCacheEntries: Oo }), s = Yh(e.origin[0], e.origin[1]), n = Xh(s.y), a = /* @__PURE__ */ new Map();
	return {
		frame: r,
		project: i,
		mercator: s,
		scale: n,
		tileFromEcef: r.ecefFromLocal.clone().invert(),
		verticalScale: (o) => {
			let h = a.get(o);
			return h === void 0 && (h = _s(1, o) / n, a.size >= Oo && a.clear(), a.set(o, h)), h;
		},
		numericBytes: () => i.cacheStats().numericBytes + a.size * 2 * Float64Array.BYTES_PER_ELEMENT + (r.ecefFromLocal.elements.length + r.localFromEcef.elements.length * 2 + 3) * Float64Array.BYTES_PER_ELEMENT
	};
}, ar = /* @__PURE__ */ new Map(), Bg = (e) => {
	const { bounds: t } = e.tile, r = JSON.stringify([
		...e.origin,
		t.west,
		t.south,
		t.east,
		t.north
	]);
	let i = ar.get(r);
	return ar.delete(r), i || (i = zg(e)), ar.set(r, i), ar.size > Gg && ar.delete(ar.keys().next().value), i;
}, Lg = (e, t) => {
	const { tile: r, positions: i, normals: s, indices: n } = e, a = Bg(e), { mercator: o, scale: h } = a, { bounds: c } = r, u = e.nativeBaseHeights ?? new Float32Array(r.u.length);
	if (!e.nativeBaseHeights) for (let w = 0; w < r.u.length; w++) u[w] = _s(r.heightMeters[w], c.south + r.v[w] * (c.north - c.south)) / h;
	const l = i.length / 3, f = l === r.u.length ? r.u : new Float64Array(l), d = l === r.v.length ? r.v : new Float64Array(l), m = new Float64Array(l);
	for (let w = 0; w < l; w++) if (w < r.u.length) {
		f !== r.u && (f[w] = r.u[w]), d !== r.v && (d[w] = r.v[w]);
		const E = a.verticalScale(c.south + r.v[w] * (c.north - c.south));
		m[w] = r.heightMeters[w] + (i[w * 3 + 1] - u[w]) / E;
	} else {
		const E = o.x + i[w * 3] * h, A = o.y + i[w * 3 + 2] * h;
		f[w] = (Ly(E) - c.west) / (c.east - c.west), d[w] = (Hn(A) - c.south) / (c.north - c.south), m[w] = Fy(i[w * 3 + 1] * h, A);
	}
	const y = wy({
		bounds: c,
		u: f,
		v: d,
		heightMeters: m,
		indices: n
	}, t, {
		...a,
		normalBuffer: new Float32Array(l * 3)
	}), p = sc(y.geometry.index.array, n);
	p && y.geometry.setIndex(new vt(n, 1));
	const g = y.geometry.getAttribute("normal"), { tileFromEcef: _, project: M } = a, b = new L();
	for (let w = 0; w < l; w++) b.fromArray(s, w * 3), M.direction(c.west + f[w] * (c.east - c.west), c.south + d[w] * (c.north - c.south), b, b).transformDirection(_), g.setXYZ(w, b.x, b.y, b.z);
	return {
		...y,
		nativeBaseHeights: u,
		indicesUnchanged: p
	};
}, Fg = async (e, t) => {
	if (e.kind === it.MARK_CACHE_USED) return {
		kind: e.kind,
		updated: await og(e.identity, e.nodes, e.producerAssetUrl)
	};
	if (e.kind === it.PROTECT_CACHE) return {
		kind: e.kind,
		protected: await ag(e.identity, e.nodes, e.producerAssetUrl)
	};
	if (e.kind === it.READ_HEIGHT_METADATA) return {
		kind: e.kind,
		ranges: await ig(e.key, e.producerAssetUrl)
	};
	if (e.kind === it.WRITE_HEIGHT_METADATA) return {
		kind: e.kind,
		stored: await sg(e.key, e.ranges, e.producerAssetUrl)
	};
	if (e.kind === it.CALIBRATE_CACHE) return {
		kind: it.CALIBRATE_CACHE,
		calibrated: await eg(e.producerAssetUrl, t)
	};
	if (e.kind === it.WRITE_CACHE) return {
		kind: it.WRITE_CACHE,
		stored: await ng(e.key, e.entry, e.bytes, e.recomputeMs, e.producerAssetUrl, e.tree)
	};
	if (e.kind === it.CACHE_COST) return {
		kind: it.CACHE_COST,
		updated: await hg(e.key, e.restoreMs, e.producerAssetUrl)
	};
	if (e.kind === it.READ_CACHE) return {
		kind: it.READ_CACHE,
		entry: await rg(e.key, e.producerAssetUrl, e.tree)
	};
	if (e.kind === it.SELECT) return {
		kind: it.SELECT,
		selection: Og(e.input)
	};
	if (e.kind === it.PARTITION) {
		const i = new si();
		i.setAttribute("position", new vt(e.positions, 3)), i.setIndex(new vt(e.indices, 1));
		const s = Sy(i, e.heights, e.noDataHeightMeters);
		return s.geometry && !s.geometry.getAttribute("normal") && di(s.geometry), {
			kind: it.PARTITION,
			geometry: s.geometry ? rn(s.geometry) : null,
			reliefVertexMask: s.reliefVertexMask
		};
	}
	if (e.kind === it.STITCH && e.prepareEqualLevelShells) return {
		kind: it.STITCH,
		updates: [],
		shells: await Promise.all(e.inputs.map(Om))
	};
	if (e.kind === it.STITCH) return {
		kind: it.STITCH,
		...fg(e.inputs, e)
	};
	if (e.kind === it.DECODE || e.kind === it.REMESH) {
		const i = performance.now(), s = e.kind === it.DECODE ? await Dy(e.blob) : e.raster, n = performance.now(), a = e.maximumMeshSegments, o = a !== void 0 && Number.isFinite(a) && a >= 2 && a < Math.max(s.width, s.height) ? qh(e.id, s, Math.floor(a), e.error) : By(e.id, s, e.error, e.maximumMeshErrorMeters);
		return {
			kind: e.kind,
			raster: s,
			tile: {
				...o,
				timings: {
					decodeMs: n - i,
					meshMs: performance.now() - n
				}
			}
		};
	}
	if (e.kind === it.PROJECT_ECEF) {
		const i = performance.now(), s = Lg(e.input);
		return {
			kind: e.kind,
			...rn(s.geometry),
			indicesUnchanged: s.indicesUnchanged,
			nativeBaseHeights: s.nativeBaseHeights,
			ecefBounds: {
				min: s.ecefBounds.min.toArray(),
				max: s.ecefBounds.max.toArray()
			},
			recomputeMs: performance.now() - i
		};
	}
	const r = Fh({
		tile: e.tile,
		projectToWorld: Kh(e.origin)
	});
	return {
		kind: it.PROJECT,
		indicesUnchanged: sc(r.index.array, e.tile.indices),
		...rn(r)
	};
}, rn = (e) => {
	e.boundingBox || e.computeBoundingBox(), e.boundingSphere || e.computeBoundingSphere();
	const t = {
		positions: e.getAttribute("position").array,
		normals: e.getAttribute("normal").array,
		indices: e.index.array,
		box: {
			min: e.boundingBox.min.toArray(),
			max: e.boundingBox.max.toArray()
		},
		sphere: {
			center: e.boundingSphere.center.toArray(),
			radius: e.boundingSphere.radius
		}
	};
	return e.dispose(), t;
}, Dg = (e) => e.kind === it.READ_HEIGHT_METADATA ? e.ranges ? [e.ranges.buffer] : [] : e.kind === it.READ_CACHE ? e.entry ? [.../* @__PURE__ */ new Set([
	...Object.values(e.entry.tile).flatMap((t) => ArrayBuffer.isView(t) ? [t.buffer] : []),
	e.entry.reliefVertexMask.buffer,
	...e.entry.presentation ? [
		e.entry.presentation.geometry.positions.buffer,
		e.entry.presentation.geometry.normals.buffer,
		e.entry.presentation.geometry.indices.buffer
	] : [],
	...e.entry.geometry ? [
		e.entry.geometry.positions.buffer,
		e.entry.geometry.normals.buffer,
		e.entry.geometry.indices.buffer
	] : []
])] : [] : e.kind === it.SELECT || e.kind === it.WRITE_HEIGHT_METADATA || e.kind === it.WRITE_CACHE || e.kind === it.CACHE_COST || e.kind === it.PROTECT_CACHE || e.kind === it.MARK_CACHE_USED || e.kind === it.CALIBRATE_CACHE ? [] : e.kind === it.PARTITION ? [e.reliefVertexMask.buffer, ...e.geometry ? [
	e.geometry.positions.buffer,
	e.geometry.normals.buffer,
	e.geometry.indices.buffer
] : []] : e.kind === it.STITCH ? [.../* @__PURE__ */ new Set([...e.updates.flatMap((t) => [
	t.positions.buffer,
	t.normals.buffer,
	t.indices.buffer,
	...t.boundaryState ? [t.boundaryState.buffer] : []
]), ...(e.shells ?? []).flatMap((t) => [
	...t.sourceIndices ? [t.sourceIndices] : [],
	...t.normalTargets ? [t.normalTargets] : [],
	t.positions,
	t.normals,
	t.indices,
	...Object.values(t.boundaryEdges),
	...Object.values(t.boundaryBaseHeights)
].map((r) => r.buffer))])] : e.kind === it.PROJECT_ECEF ? [
	e.positions.buffer,
	e.normals.buffer,
	e.indices.buffer,
	e.nativeBaseHeights.buffer
] : e.kind === it.PROJECT ? [
	e.positions.buffer,
	e.normals.buffer,
	e.indices.buffer
] : [e.raster.pixels.buffer, ...[
	e.tile.u,
	e.tile.v,
	e.tile.heightMeters,
	e.tile.indices,
	e.tile.westIndices,
	e.tile.eastIndices,
	e.tile.northIndices,
	e.tile.southIndices
].map((t) => t.buffer)], Ug = Lm(), kg = [
	it.PROJECT,
	it.PROJECT_ECEF,
	it.PARTITION,
	it.STITCH
];
let ki = null;
self.onmessage = async (e) => {
	if (!e.data) return;
	if (e.data.kind === $c.CANCEL_CURRENT) {
		ki?.abort();
		return;
	}
	const t = new AbortController();
	ki = t;
	try {
		kg.includes(e.data.kind) && await Ug;
		const r = await Fg(e.data, t.signal);
		self.postMessage({ result: r }, { transfer: Dg(r) });
	} catch (r) {
		self.postMessage({ error: r instanceof Error ? r.message : String(r) });
	} finally {
		ki === t && (ki = null);
	}
};
