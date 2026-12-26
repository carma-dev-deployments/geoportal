const a = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), i = self;
i.onmessage = (o) => {
	const e = o.data;
	if ("cancel" in e) {
		d.has(e.id) && a.add(e.id);
		return;
	}
	d.add(e.id), (async () => {
		let s;
		try {
			if (s = await createImageBitmap(e.frame, e.options), a.has(e.id)) {
				s.close(), s = void 0, i.postMessage({
					id: e.id,
					cancelled: !0
				});
				return;
			}
			i.postMessage({
				id: e.id,
				bitmap: s
			}, [s]), s = void 0;
		} catch (t) {
			a.has(e.id) ? i.postMessage({
				id: e.id,
				cancelled: !0
			}) : i.postMessage({
				id: e.id,
				error: t instanceof Error ? t.message : String(t)
			});
		} finally {
			s?.close(), e.frame.close(), a.delete(e.id), d.delete(e.id);
		}
	})();
};
