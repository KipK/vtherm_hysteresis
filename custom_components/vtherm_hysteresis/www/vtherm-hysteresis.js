// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, _ = g ? g.emptyScript : "", v = h.reactiveElementPolyfillSupport, y = (e, t) => e, b = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, ee = (e, t) => !l(e, t), x = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	useDefault: !1,
	hasChanged: ee
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var S = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = x) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? x;
	}
	static _$Ei() {
		if (this.hasOwnProperty(y("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(y("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(y("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? b : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? b : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ee)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
S.elementStyles = [], S.shadowRootOptions = { mode: "open" }, S[y("elementProperties")] = /* @__PURE__ */ new Map(), S[y("finalized")] = /* @__PURE__ */ new Map(), v?.({ ReactiveElement: S }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var C = globalThis, te = (e) => e, w = C.trustedTypes, ne = w ? w.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, re = "$lit$", T = `lit$${Math.random().toFixed(9).slice(2)}$`, ie = "?" + T, E = `<${ie}>`, D = document, O = () => D.createComment(""), ae = (e) => e === null || typeof e != "object" && typeof e != "function", oe = Array.isArray, se = (e) => oe(e) || typeof e?.[Symbol.iterator] == "function", ce = "[ 	\n\f\r]", le = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ue = /-->/g, de = />/g, fe = RegExp(`>|${ce}(?:([^\\s"'>=/]+)(${ce}*=${ce}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), pe = /'/g, me = /"/g, he = /^(?:script|style|textarea|title)$/i, ge = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), k = ge(1), A = ge(2), _e = Symbol.for("lit-noChange"), j = Symbol.for("lit-nothing"), ve = /* @__PURE__ */ new WeakMap(), ye = D.createTreeWalker(D, 129);
function be(e, t) {
	if (!oe(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ne === void 0 ? t : ne.createHTML(t);
}
var xe = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = le;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === le ? c[1] === "!--" ? o = ue : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = fe) : (he.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = fe) : o = de : o === fe ? c[0] === ">" ? (o = i ?? le, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? fe : c[3] === "\"" ? me : pe) : o === me || o === pe ? o = fe : o === ue || o === de ? o = le : (o = fe, i = void 0);
		let d = o === fe && e[t + 1].startsWith("/>") ? " " : "";
		a += o === le ? n + E : l >= 0 ? (r.push(s), n.slice(0, l) + re + n.slice(l) + T + d) : n + T + (l === -2 ? t : d);
	}
	return [be(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, Se = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = xe(t, n);
		if (this.el = e.createElement(l, r), ye.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = ye.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(re)) {
					let t = u[o++], n = i.getAttribute(e).split(T), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? De : r[1] === "?" ? Oe : r[1] === "@" ? ke : Ee
					}), i.removeAttribute(e);
				} else e.startsWith(T) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (he.test(i.tagName)) {
					let e = i.textContent.split(T), t = e.length - 1;
					if (t > 0) {
						i.textContent = w ? w.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], O()), ye.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], O());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ie) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(T, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += T.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = D.createElement("template");
		return n.innerHTML = e, n;
	}
};
function Ce(e, t, n = e, r) {
	if (t === _e) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ae(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = Ce(e, i._$AS(e, t.values), i, r)), t;
}
var we = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? D).importNode(t, !0);
		ye.currentNode = r;
		let i = ye.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new Te(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new Ae(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = ye.nextNode(), a++);
		}
		return ye.currentNode = D, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, Te = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = j, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = Ce(this, e, t), ae(e) ? e === j || e == null || e === "" ? (this._$AH !== j && this._$AR(), this._$AH = j) : e !== this._$AH && e !== _e && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? se(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== j && ae(this._$AH) ? this._$AA.nextSibling.data = e : this.T(D.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Se.createElement(be(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new we(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = ve.get(e.strings);
		return t === void 0 && ve.set(e.strings, t = new Se(e)), t;
	}
	k(t) {
		oe(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(O()), this.O(O()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = te(e).nextSibling;
			te(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, Ee = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = j, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = j;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = Ce(this, e, t, 0), a = !ae(e) || e !== this._$AH && e !== _e, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = Ce(this, r[n + o], t, o), s === _e && (s = this._$AH[o]), a ||= !ae(s) || s !== this._$AH[o], s === j ? e = j : e !== j && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === j ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, De = class extends Ee {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === j ? void 0 : e;
	}
}, Oe = class extends Ee {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== j);
	}
}, ke = class extends Ee {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = Ce(this, e, t, 0) ?? j) === _e) return;
		let n = this._$AH, r = e === j && n !== j || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== j && (n === j || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, Ae = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		Ce(this, e);
	}
};
(0, C.litHtmlPolyfillSupport)?.(Se, Te), (C.litHtmlVersions ??= []).push("3.3.3");
var je = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new Te(t.insertBefore(O(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, Me = globalThis, Ne = class extends S {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = je(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return _e;
	}
};
Ne._$litElement$ = !0, Ne.finalized = !0, Me.litElementHydrateSupport?.({ LitElement: Ne }), (0, Me.litElementPolyfillSupport)?.({ LitElement: Ne }), (Me.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/property.js
var Pe = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	hasChanged: ee
}, Fe = (e = Pe, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function M(e) {
	return (t, n) => typeof n == "object" ? Fe(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function N(e) {
	return M({
		...e,
		state: !0,
		attribute: !1
	});
}
// node_modules/@kipk/load-ha-components/dist/load-ha-components.js
var Ie = 1e4, Le = class extends Error {
	result;
	cause;
	constructor(e, t) {
		super(e.missing.length > 0 ? `Unable to load Home Assistant components: ${e.missing.join(", ")}` : "Unable to load Home Assistant components"), this.name = "HaComponentsLoadError", this.result = Ue(e), this.cause = t;
	}
}, Re = [
	"ha-form",
	"ha-icon",
	"ha-icon-button",
	"ha-selector",
	"ha-input",
	"ha-entity-picker",
	"ha-select",
	"ha-dialog",
	"ha-sortable",
	"ha-svg-icon",
	"ha-alert",
	"ha-button"
], ze = {
	"ha-target-picker": ["history"],
	"ha-date-range-picker": ["history"],
	"ha-time-input": ["history"],
	"ha-textarea": ["history"],
	"ha-country-picker": ["config-general"],
	"ha-currency-picker": ["config-general"],
	"ha-language-picker": ["config-general"],
	"ha-timezone-picker": ["config-general"],
	"ha-map": ["config-general"],
	"ha-entity-marker": ["config-general"],
	"ha-select-box": ["config-general"],
	"ha-label-picker": ["config-labels"],
	"ha-media-player-picker": ["media-browser"],
	"ha-tts-voice-picker": ["media-browser"],
	"ha-media-player-browse": ["media-browser"],
	"ha-media-browser-thumbnail": ["media-browser"],
	"ha-media-manage-button": ["media-browser"],
	"ha-browse-media-manual": ["media-browser"],
	"ha-browse-media-tts": ["media-browser"]
}, Be = [
	"config-automation",
	"history",
	"config-general",
	"config-labels",
	"media-browser"
], Ve = /* @__PURE__ */ new Map(), He;
function Ue(e) {
	return {
		requested: [...e.requested],
		alreadyDefined: [...e.alreadyDefined],
		loaded: [...e.loaded],
		missing: [...e.missing],
		attemptedStrategies: [...e.attemptedStrategies]
	};
}
function We(e) {
	let t = e ?? Re, n = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = e.trim();
		t && n.add(t);
	}
	return [...n];
}
function Ge(e) {
	return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : Ie;
}
function Ke(e) {
	return e === "card" ? "card" : "targeted";
}
function P(e, t) {
	let n = Error(e);
	return t !== void 0 && (n.cause = t), n;
}
function qe(e, t, n) {
	let r, i = Promise.resolve(e).catch((e) => {
		throw P(`Failed while ${n}`, e);
	}), a = new Promise((e, i) => {
		r = setTimeout(() => {
			i(P(`Timed out while ${n}`));
		}, t);
	});
	return Promise.race([i, a]).finally(() => {
		r !== void 0 && clearTimeout(r);
	});
}
function Je() {
	return typeof window < "u" && typeof document < "u" && Ye();
}
function Ye() {
	return typeof customElements < "u" && customElements !== null && typeof customElements.get == "function" && typeof customElements.whenDefined == "function";
}
function Xe(e) {
	return customElements.get(e) !== void 0;
}
function Ze(e) {
	return ze[e] ?? ["config-automation"];
}
function Qe(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) for (let e of Ze(n)) t.add(e);
	return [...t];
}
function $e(e, t, n) {
	let r = e?.routes?.[t]?.load;
	if (typeof r != "function") throw P(`No load() route for ${t} in ${n}`);
	return r;
}
async function et(e, t, n) {
	if (!Je()) throw P("A DOM environment is required to load Home Assistant components");
	await qe(customElements.whenDefined("partial-panel-resolver"), n, "waiting for partial-panel-resolver");
	let r = document.createElement("partial-panel-resolver");
	if (!r) throw P("Failed to create partial-panel-resolver");
	let i = { [t]: {
		url_path: t,
		component_name: e
	} }, a;
	if (typeof r._getRoutes == "function") a = r._getRoutes(i);
	else if (typeof r._updateRoutes == "function") {
		r.hass = { panels: i };
		let e = r._updateRoutes();
		typeof e == "object" && e && "then" in e && typeof e.then == "function" && Promise.resolve(e).catch(() => void 0), a = r.routerOptions;
	} else throw P("partial-panel-resolver exposes neither _getRoutes() nor _updateRoutes()");
	await qe($e(a, t, "partial-panel-resolver").call(a?.routes?.[t]), n, `loading ${e} panel`);
}
function tt(e) {
	if (He) return He;
	let t;
	return t = (async () => {
		await et("config", "tmp", e), await qe(customElements.whenDefined("ha-panel-config"), e, "waiting for ha-panel-config");
		let t = document.createElement("ha-panel-config");
		if (!t) throw P("Failed to create ha-panel-config");
		if (!t.routerOptions?.routes) throw P("ha-panel-config exposes no routes");
		return t.routerOptions;
	})().catch((e) => {
		throw He === t && (He = void 0), e;
	}), He = t, t;
}
async function nt(e, t) {
	let n = await tt(t);
	await qe($e(n, e, "ha-panel-config").call(n.routes?.[e]), t, `loading ${e} route`);
}
function rt(e) {
	return et("history", "history", e);
}
function it(e) {
	return et("media-browser", "media-browser", e);
}
var at = {
	"config-automation": (e) => nt("automation", e),
	history: rt,
	"config-general": (e) => nt("general", e),
	"config-labels": (e) => nt("labels", e),
	"media-browser": it
};
function ot(e, t) {
	let n = Ve.get(e);
	if (n) return n;
	let r;
	return r = at[e](t).catch((t) => {
		throw Ve.get(e) === r && Ve.delete(e), t;
	}), Ve.set(e, r), r;
}
function st(e, t, n) {
	let r = e.filter((e) => !Xe(e)), i = new Set(t);
	return {
		requested: [...e],
		alreadyDefined: [...t],
		loaded: e.filter((e) => !i.has(e) && !r.includes(e)),
		missing: r,
		attemptedStrategies: [...n]
	};
}
function ct(e, t, n) {
	for (let [r, i] of t) (n === "card" || e.some((e) => Ze(e).includes(r))) && Ve.get(r) === i && Ve.delete(r);
}
async function lt(e, t) {
	let n = We(e), r = [], i = Ye() ? n.filter(Xe) : [];
	if (i.length === n.length) return st(n, i, r);
	if (!Je()) {
		let e = new Set(i);
		throw new Le({
			requested: [...n],
			alreadyDefined: [...i],
			loaded: [],
			missing: n.filter((t) => !e.has(t)),
			attemptedStrategies: r
		}, P("A DOM environment is required to load Home Assistant components"));
	}
	let a = Ge(t?.timeoutMs), o = Ke(t?.discovery), s = /* @__PURE__ */ new Map(), c;
	try {
		for (let e of Qe(n.filter((e) => !i.includes(e)))) {
			if (!n.filter((e) => !Xe(e)).some((t) => Ze(t).includes(e))) continue;
			r.push(e);
			let t = ot(e, a);
			s.set(e, t), await t;
		}
		if (o === "card") for (let e of Be) {
			if (s.has(e)) continue;
			if (n.every(Xe)) break;
			r.push(e);
			let t = ot(e, a);
			s.set(e, t), await t;
		}
	} catch (e) {
		c = e;
	}
	let l = st(n, i, r);
	if (c !== void 0 || l.missing.length > 0) throw ct(l.missing, s, o), new Le(l, c);
	return l;
}
// node_modules/@kipk/ha-better-history/dist/all.js
var ut = /* @__PURE__ */ new Set(["unknown", "unavailable"]);
function dt(e) {
	return e == null || typeof e == "string" && ut.has(e);
}
function ft(e) {
	if (!(dt(e) || typeof e != "string" || e.trim() === "")) return e;
}
function pt(e) {
	if (dt(e)) return;
	if (typeof e == "number") return Number.isFinite(e) ? e : void 0;
	if (typeof e != "string" || e.trim() === "") return;
	let t = Number(e);
	return Number.isFinite(t) ? t : void 0;
}
function mt(e) {
	return typeof e == "number" && Number.isFinite(e) && e !== 0 && e !== 1 ? e : void 0;
}
function F() {
	return typeof performance < "u" ? performance.now() : Date.now();
}
function I(e, t, n) {
	e && console.debug("[ha-better-history][perf]", t, n);
}
async function ht(e, t = {}) {
	let n = Math.max(1, Math.floor(t.concurrency ?? 1)), r = [], i = 0, a = 0, o = 0, s = (n, r) => {
		t.onEvent?.({
			event: n,
			taskId: r,
			queuedCount: Math.max(e.length - i, 0),
			activeCount: a,
			completedCount: o
		});
	};
	s("queue.start");
	async function c() {
		for (; i < e.length;) {
			if (t.isCancelled?.()) {
				s("queue.cancelled");
				return;
			}
			let n = e[i++];
			a += 1, s("queue.task_start", n.id);
			try {
				let e = typeof performance < "u" ? performance.now() : Date.now(), i = {
					task: n,
					value: await n.run(),
					durationMs: (typeof performance < "u" ? performance.now() : Date.now()) - e
				};
				r.push(i), o += 1, s("queue.task_complete", n.id), await t.onResult?.(i);
			} finally {
				--a;
			}
		}
	}
	return await Promise.all(Array.from({ length: Math.min(n, e.length) }, () => c())), r;
}
function gt(e) {
	return e.map((e) => {
		let t = mt(e.multiplier);
		return JSON.stringify(t === void 0 ? [e.id, e.valueType] : [
			e.id,
			e.valueType,
			t
		]);
	}).sort().join(",");
}
var _t = 6e4, vt = 3, yt = 350, bt = 216e5, xt = 36e5, St = 432e5, Ct = 2500, wt = 8e3, Tt = 15e3, Et = 300, Dt = 700, Ot = 1100, kt = 80;
function At(e) {
	if (e.length <= 2) return e;
	let t = [e[0]];
	for (let n = 1; n < e.length - 1; n++) {
		let r = e[n], i = e[n - 1], a = e[n + 1];
		(r.value !== i.value || a.value !== r.value) && t.push(r);
	}
	return t.push(e[e.length - 1]), t;
}
var jt = class extends Error {
	constructor(e) {
		super(`History chunk timed out after ${e}ms`), this.name = "HistoryChunkTimeoutError";
	}
};
function Mt(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Nt(e, t) {
	return t.reduce((e, t) => Mt(e) ? e[t] : void 0, e);
}
function Pt(e) {
	return e[e.length - 1] ?? "";
}
function Ft(e) {
	return e instanceof Error ? e.message : String(e);
}
function It(e) {
	if (!Mt(e)) return;
	let t = e.status ?? e.statusCode ?? e.status_code;
	return typeof t == "number" ? t : void 0;
}
function Lt(e) {
	if (!Mt(e)) return "";
	let t = e.code;
	return typeof t == "string" ? t.toLowerCase() : "";
}
function Rt(e) {
	if (e instanceof jt) return !0;
	let t = It(e);
	if (t !== void 0) return t === 408 || t === 429 || t >= 500;
	let n = Ft(e).toLowerCase(), r = `${Lt(e)} ${n}`;
	return r.includes("timeout") || r.includes("timed out") || r.includes("network") || r.includes("failed to fetch") || r.includes("connection") || r.includes("temporarily unavailable") || r.includes("unavailable") || r.includes("aborted");
}
function zt(e, t) {
	let n = Math.floor(Math.random() * Math.max(1, t));
	return t * 2 ** Math.max(0, e - 1) + n;
}
function Bt(e) {
	return new Promise((t) => setTimeout(t, e));
}
function Vt(e = 80) {
	let t = globalThis.requestIdleCallback;
	return t ? new Promise((n) => t(() => n(), { timeout: e })) : new Promise((e) => {
		typeof requestAnimationFrame == "function" ? requestAnimationFrame(() => e()) : setTimeout(e, 0);
	});
}
async function Ht(e, t) {
	let n;
	try {
		return await Promise.race([e, new Promise((e, r) => {
			n = setTimeout(() => r(new jt(t)), t);
		})]);
	} finally {
		n !== void 0 && clearTimeout(n);
	}
}
function Ut(e) {
	if (typeof e == "number" && Number.isFinite(e)) return "number";
	if (typeof e == "boolean") return "boolean";
	if (typeof e == "string" && e !== "") return "string";
}
function Wt(e) {
	let t = Number(e.state), n = e.attributes.unit_of_measurement, r = e.attributes.state_class, i = typeof r == "string" && r.trim() !== "" || typeof n == "string" && n.trim() !== "", a = dt(e.state) && i ? "number" : Ut(Number.isFinite(t) ? t : e.state);
	if (a) return {
		id: `state:${e.entity_id}`,
		kind: "entity_state",
		entityId: e.entity_id,
		label: e.attributes.friendly_name && typeof e.attributes.friendly_name == "string" ? e.attributes.friendly_name : e.entity_id,
		valueType: a,
		unit: a === "number" && typeof n == "string" && n !== "" ? n : void 0
	};
}
function Gt(e, t, n) {
	let r = Nt(e.attributes, t), i = Ut(typeof r == "string" && Number.isFinite(Number(r)) ? Number(r) : r);
	if (i) return {
		id: `attr:${e.entity_id}:${t.join(".")}`,
		kind: "entity_attribute",
		entityId: e.entity_id,
		label: n ?? Pt(t),
		path: t,
		valueType: i
	};
}
function Kt(e, t, n = 1) {
	if (t === "number") {
		let t = pt(e), r = t === void 0 ? void 0 : t * n;
		return r !== void 0 && Number.isFinite(r) ? r : null;
	}
	return t === "boolean" ? typeof e == "boolean" ? e : null : ft(e) ?? null;
}
function qt(e, t) {
	let n = mt(t.multiplier);
	if (t.kind === "entity_state") return Kt(e.state ?? e.s, t.valueType, n);
	let r = e.attributes ?? e.a;
	return Mt(r) ? Kt(Nt(r, t.path ?? []), t.valueType, n) : void 0;
}
function Jt(e) {
	if (e === null) return;
	let t = Number(e);
	return Number.isFinite(t) ? t : void 0;
}
function Yt(e) {
	let t = e.findIndex((e) => e.value !== null);
	return t === 0 || e.length === 0 ? e : t === -1 ? [] : e.slice(t);
}
function Xt(e) {
	if (typeof e.lu == "number") return e.lu * 1e3;
	let t = e.last_updated ?? e.last_changed;
	return t ? Date.parse(t) : NaN;
}
function Zt(e, t, n) {
	if (e.length === 0) return e;
	let r = t.getTime(), i = Math.min(n.getTime(), Date.now()), a = [...e].sort((e, t) => e.time - t.time), o = a[0], s = a[a.length - 1];
	return [
		...o.time > r && o.value !== null ? [{
			time: r,
			value: o.value
		}] : [],
		...a,
		...s.time < i && s.value !== null ? [{
			time: i,
			value: s.value
		}] : []
	];
}
function Qt(e, t) {
	let n = /* @__PURE__ */ new Map();
	if (Array.isArray(e)) return e.forEach((e, r) => {
		let i = e[0]?.entity_id ?? t[r];
		i && n.set(i, e);
	}), n;
	for (let [t, r] of Object.entries(e)) Array.isArray(r) && n.set(t, r);
	return n;
}
function $t(e, t, n = Date.now()) {
	let r = e.states[t.entityId];
	if (!r) return;
	let i = {
		entity_id: r.entity_id,
		state: r.state,
		last_changed: r.last_changed,
		last_updated: r.last_updated,
		attributes: r.attributes
	}, a = qt(i, t), o = Xt(i), s = Number.isFinite(o) ? o : n;
	return a === void 0 || !Number.isFinite(s) ? void 0 : {
		time: s,
		value: a
	};
}
function en(e, t, n, r) {
	let i = $t(e, t, n.getTime());
	return !i || i.value === null ? [] : [{
		time: n.getTime(),
		value: i.value
	}, {
		time: Math.min(r.getTime(), Date.now()),
		value: i.value
	}];
}
var tn = class {
	constructor() {
		this._entities = /* @__PURE__ */ new Map();
	}
	hasStates(e) {
		return (this._entities.get(e)?.states.length ?? 0) > 0;
	}
	hasFullStates(e) {
		let t = this._entities.get(e);
		return t !== void 0 && t.fullCoverage.length > 0 && t.states.length > 0;
	}
	hasCoverage(e, t, n, r) {
		let i = this._entities.get(e);
		return i ? rn(r === "full" ? i.fullCoverage : [...i.stateCoverage, ...i.fullCoverage], t.getTime(), n.getTime()) : !1;
	}
	missingIntervals(e, t, n, r) {
		let i = this._entities.get(e);
		return on(i ? r === "full" ? i.fullCoverage : [...i.stateCoverage, ...i.fullCoverage] : [], t.getTime(), n.getTime()).map((e) => ({
			start: new Date(e.startTime),
			end: new Date(e.endTime)
		}));
	}
	integrate(e, t, n, r, i) {
		let a = this._entities.get(e) ?? {
			states: [],
			stateCoverage: [],
			fullCoverage: []
		};
		a.states = sn([...a.states, ...t]), a.stateCoverage = nn([...a.stateCoverage, {
			startTime: n.getTime(),
			endTime: r.getTime()
		}]), i === "full" && (a.fullCoverage = nn([...a.fullCoverage, {
			startTime: n.getTime(),
			endTime: r.getTime()
		}])), this._entities.set(e, a);
	}
	buildSeries(e, t, n, r) {
		let i = e.kind === "entity_attribute" ? "full" : "state", a = this.coverageEnd(e.entityId, n, r, i);
		return fn(e, this._entities.get(e.entityId)?.states ?? [], t, n, new Date(a));
	}
	coverageEnd(e, t, n, r) {
		let i = this._entities.get(e);
		return i ? an(r === "full" ? i.fullCoverage : [...i.stateCoverage, ...i.fullCoverage], t.getTime(), n.getTime()) : n.getTime();
	}
};
function nn(e) {
	let t = e.filter((e) => e.endTime > e.startTime).sort((e, t) => e.startTime - t.startTime), n = [];
	for (let e of t) {
		let t = n[n.length - 1];
		t && e.startTime <= t.endTime + 1 ? t.endTime = Math.max(t.endTime, e.endTime) : n.push({ ...e });
	}
	return n;
}
function rn(e, t, n) {
	return an(e, t, n) >= n - 1;
}
function an(e, t, n) {
	if (n <= t) return n;
	let r = t;
	for (let t of nn(e)) if (!(t.endTime < r)) {
		if (t.startTime > r + 1) break;
		if (r = Math.max(r, t.endTime), r >= n - 1) return n;
	}
	return r;
}
function on(e, t, n) {
	if (n <= t) return [];
	let r = [], i = t;
	for (let t of nn(e)) if (!(t.endTime <= i) && (t.startTime > i + 1 && r.push({
		startTime: i,
		endTime: Math.min(t.startTime, n)
	}), i = Math.max(i, t.endTime), i >= n)) break;
	return i < n && r.push({
		startTime: i,
		endTime: n
	}), r;
}
function sn(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = Xt(n);
		Number.isFinite(e) && t.set(e, n);
	}
	return [...t.entries()].sort(([e], [t]) => e - t).map(([, e]) => e);
}
function cn(e, t) {
	let n = t.normalizeDurationMs + t.mergeDurationMs + t.buildDurationMs, r = t.stateCount >= Tt || t.requestDurationMs >= Ot, i = r || t.stateCount >= wt || t.requestDurationMs >= Dt || n >= kt, a = t.stateCount <= Ct && t.requestDurationMs <= Et && n <= kt / 2;
	return i && e > xt ? {
		nextChunkMs: Math.max(xt, Math.floor(e / (r ? 4 : 2))),
		reason: "decrease"
	} : a && e < St ? {
		nextChunkMs: Math.min(St, e * 2),
		reason: "increase"
	} : {
		nextChunkMs: e,
		reason: "keep"
	};
}
async function ln(e, t, n, r, i, a, o) {
	if (e.callWS) return e.callWS({
		type: "history/history_during_period",
		start_time: n.toISOString(),
		end_time: r.toISOString(),
		entity_ids: t,
		minimal_response: i,
		no_attributes: a,
		significant_changes_only: o
	});
	let s = new URLSearchParams({
		filter_entity_id: t.join(","),
		end_time: r.toISOString()
	});
	return i && s.set("minimal_response", "1"), a && s.set("no_attributes", "1"), o && s.set("significant_changes_only", "1"), e.callApi("GET", `history/period/${encodeURIComponent(n.toISOString())}?${s.toString()}`);
}
async function un(e, t) {
	let n = 1;
	for (;;) {
		if (t.isCancelled?.()) throw Error("History request cancelled");
		let r = t.onPerformance ? F() : 0;
		try {
			t.onPerformance?.({
				event: "history.chunk_attempt",
				details: {
					taskId: t.taskId,
					attempt: n,
					maxAttempts: t.maxAttempts,
					timeoutMs: t.timeoutMs
				}
			});
			let i = await Ht(e(), t.timeoutMs);
			return t.onPerformance?.({
				event: "history.chunk_success",
				details: {
					taskId: t.taskId,
					attempt: n,
					durationMs: Math.round(F() - r)
				}
			}), i;
		} catch (e) {
			let i = Rt(e), a = i && n < t.maxAttempts && !t.isCancelled?.();
			if (t.onPerformance?.({
				event: a ? "history.chunk_retry" : "history.chunk_error",
				details: {
					taskId: t.taskId,
					attempt: n,
					maxAttempts: t.maxAttempts,
					retryable: i,
					error: Ft(e),
					durationMs: Math.round(F() - r)
				}
			}), !a) throw e;
			await Bt(zt(n, t.retryBaseDelayMs)), n += 1;
		}
	}
}
async function dn(e, t, n, r, i, a, o = {}) {
	if (!e.callWS && !e.callApi) throw Error("Home Assistant history API is unavailable");
	let s = [...new Set(t.map((e) => e.entityId))], c = new Set(t.filter((e) => e.kind === "entity_state").map((e) => e.entityId)), l = new Set(t.filter((e) => e.kind === "entity_attribute").map((e) => e.entityId)), u = s.filter((e) => c.has(e)), d = s.filter((e) => l.has(e)), f = o.accumulator ?? new tn(), p = [], m = Math.max(1, Math.floor(o.chunkTimeoutMs ?? _t)), h = Math.max(1, Math.floor(o.maxChunkAttempts ?? vt)), g = Math.max(0, Math.floor(o.chunkRetryBaseDelayMs ?? yt)), _ = (e, t) => un(t, {
		taskId: e,
		timeoutMs: m,
		maxAttempts: h,
		retryBaseDelayMs: g,
		isCancelled: o.isCancelled,
		onPerformance: a
	}), v = /* @__PURE__ */ new Map(), y = (e, t, n, r, i, a, o) => {
		let s = [
			r,
			t.toISOString(),
			n.toISOString(),
			i ? "minimal" : "full",
			a ? "noattr" : "attrs",
			o ? "significant" : "all"
		].join("|"), c = v.get(s);
		c ? c.entityIds.push(e) : v.set(s, {
			entityIds: [e],
			start: t,
			end: n,
			coverageKind: r,
			minimalResponse: i,
			noAttributes: a,
			significantChangesOnly: o
		});
	}, b = [];
	for (let e of u) for (let t of f.missingIntervals(e, n, r, "state")) y(e, t.start, t.end, "state", !0, !0, !0);
	for (let e of d) for (let t of f.missingIntervals(e, n, r, "full")) b.push({
		entityId: e,
		start: t.start,
		end: t.end
	});
	let ee = b.reduce((e, t) => {
		let n = t.end.getTime() - t.start.getTime();
		return e + Math.max(1, Math.ceil(n / bt));
	}, 0), x = v.size + ee, S = 0, C = /* @__PURE__ */ new Set(), te = async (s, c, l) => {
		let u = S;
		if (S += 1, o.isCancelled?.()) return {
			stateCount: 0,
			requestDurationMs: Math.round(l),
			normalizeDurationMs: 0,
			mergeDurationMs: 0,
			buildDurationMs: 0
		};
		await Vt();
		let d = F(), p = Qt(c, s.entityIds), m = F() - d, h = [...p.values()].reduce((e, t) => e + t.length, 0);
		a?.({
			event: "history.batch",
			details: {
				batchIndex: u,
				batchCount: x,
				entityCount: s.entityIds.length,
				stateCount: h,
				requestDurationMs: Math.round(l),
				normalizeDurationMs: Math.round(m)
			}
		});
		let g = F(), _ = /* @__PURE__ */ new Set();
		for (let [e, t] of p) f.integrate(e, t, s.start, s.end, s.coverageKind), _.add(e), C.add(e);
		let v = F() - g;
		a?.({
			event: "history.merge",
			details: {
				batchIndex: u,
				entityCount: s.entityIds.length,
				stateCount: h,
				mergeDurationMs: Math.round(v)
			}
		});
		let y = 0;
		if (i) {
			await Vt();
			let o = F(), c = /* @__PURE__ */ new Set();
			for (let i of t) ((s.coverageKind === "full" ? i.kind === "entity_attribute" : i.kind === "entity_state") && _.has(i.entityId) || !w.has(i.id)) && (i.kind === "entity_attribute" ? f.hasFullStates(i.entityId) : f.hasStates(i.entityId)) && (w.set(i.id, f.buildSeries(i, e, n, r)), c.add(i.id));
			let l = t.map((e) => w.get(e.id)).filter((e) => e !== void 0);
			y = F() - o, a?.({
				event: "history.progress_series",
				details: {
					batchIndex: u,
					seriesCount: l.length,
					pointCount: l.reduce((e, t) => e + t.points.length, 0),
					buildDurationMs: Math.round(y)
				}
			}), i(l, [...c]), await Vt(120);
		}
		return {
			stateCount: h,
			requestDurationMs: Math.round(l),
			normalizeDurationMs: Math.round(m),
			mergeDurationMs: Math.round(v),
			buildDurationMs: Math.round(y)
		};
	};
	for (let t of v.values()) {
		let n = t.coverageKind === "full" ? "attr" : "state", r = [...new Set(t.entityIds)], i = `${n}:${r.join(",")}:${t.start.toISOString()}:${t.end.toISOString()}`;
		p.push({
			id: i,
			entityIds: r,
			start: t.start,
			end: t.end,
			coverageKind: t.coverageKind,
			run: () => _(i, () => ln(e, r, t.start, t.end, t.minimalResponse, t.noAttributes, t.significantChangesOnly))
		});
	}
	a?.({
		event: "history.start",
		details: {
			sourceCount: t.length,
			entityCount: s.length,
			batchCount: x,
			attributeChunkHours: bt / 36e5,
			minAttributeChunkHours: xt / 36e5,
			maxAttributeChunkHours: St / 36e5,
			adaptiveAttributeChunks: b.length > 0,
			cachedSourceCount: t.filter((e) => f.hasCoverage(e.entityId, n, r, e.kind === "entity_attribute" ? "full" : "state")).length,
			chunkTimeoutMs: m,
			maxChunkAttempts: h,
			rangeHours: Math.round((r.getTime() - n.getTime()) / 36e3) / 100
		}
	});
	let w = /* @__PURE__ */ new Map();
	for (let i of t) (i.kind === "entity_attribute" ? f.hasFullStates(i.entityId) : f.hasStates(i.entityId)) && w.set(i.id, f.buildSeries(i, e, n, r));
	await ht(p, {
		concurrency: o.concurrency ?? 1,
		isCancelled: o.isCancelled,
		onEvent: (e) => {
			a?.({
				event: `history.${e.event}`,
				details: {
					taskId: e.taskId,
					queuedCount: e.queuedCount,
					activeCount: e.activeCount,
					completedCount: e.completedCount
				}
			});
		},
		onResult: async ({ task: e, value: t, durationMs: n }) => {
			await te(e, t, n);
		}
	});
	let ne = 0;
	for (let t of b) {
		let n = bt;
		for (let r = t.start.getTime(); r < t.end.getTime() && !o.isCancelled?.();) {
			let i = new Date(r), o = new Date(Math.min(r + n, t.end.getTime())), s = o.getTime() - i.getTime(), c = `attr:${t.entityId}:${i.toISOString()}:${o.toISOString()}`;
			a?.({
				event: "history.queue.task_start",
				details: {
					taskId: c,
					queuedCount: void 0,
					activeCount: 1,
					completedCount: ne
				}
			});
			let l = F(), u = await _(c, () => ln(e, [t.entityId], i, o, !1, !1, !1)), d = F() - l;
			ne += 1, a?.({
				event: "history.queue.task_complete",
				details: {
					taskId: c,
					queuedCount: void 0,
					activeCount: 0,
					completedCount: ne
				}
			});
			let f = await te({
				id: c,
				entityIds: [t.entityId],
				start: i,
				end: o,
				coverageKind: "full"
			}, u, d), p = cn(n, f);
			a?.({
				event: "history.adaptive_chunk",
				details: {
					taskId: c,
					entityId: t.entityId,
					chunkHours: Math.round(s / 36e3) / 100,
					nextChunkHours: Math.round(p.nextChunkMs / 36e3) / 100,
					stateCount: f.stateCount,
					requestDurationMs: f.requestDurationMs,
					processingDurationMs: f.normalizeDurationMs + f.mergeDurationMs + f.buildDurationMs,
					reason: p.reason
				}
			}), n = p.nextChunkMs, r = o.getTime();
		}
	}
	let re = a ? F() : 0, T = t.map((t) => {
		let i = w.get(t.id);
		return i && !C.has(t.entityId) ? i : f.buildSeries(t, e, n, r);
	}), ie = a ? F() - re : 0;
	return a?.({
		event: "history.final_series",
		details: {
			seriesCount: T.length,
			pointCount: T.reduce((e, t) => e + t.points.length, 0),
			buildDurationMs: Math.round(ie)
		}
	}), T;
}
function fn(e, t, n, r, i) {
	let a = [];
	for (let n of t) {
		let t = qt(n, e), r = Xt(n);
		t !== void 0 && Number.isFinite(r) && (t !== null || a[a.length - 1]?.value !== null) && a.push({
			time: r,
			value: t
		});
	}
	return {
		source: e,
		points: At(Yt(a.length > 0 ? Zt(a, r, i) : en(n, e, r, i)))
	};
}
var pn = 6e4, mn = 48;
function hn(e) {
	requestAnimationFrame(() => requestAnimationFrame(e));
}
function gn(e) {
	return e instanceof Error ? e.message : String(e);
}
function _n(e) {
	return `${e.kind === "entity_attribute" ? "full" : "state"}:${e.entityId}`;
}
function vn(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) {
		let r = e[n], i = t[n];
		if (r.source.id !== i.source.id || r.source.valueType !== i.source.valueType || r.points.length !== i.points.length) return !1;
		for (let e = 0; e < r.points.length; e++) {
			let t = r.points[e], n = i.points[e];
			if (t.time !== n.time || t.value !== n.value) return !1;
		}
	}
	return !0;
}
function yn(e, t) {
	if (t.value === null && !bn(e, t.time)) return e;
	let n = e.findIndex((e) => e.time === t.time);
	if (n !== -1) {
		if (e[n].value === t.value) return e;
		let r = [...e];
		return r[n] = t, r;
	}
	let r = -1;
	for (let n = e.length - 1; n >= 0; n--) if (e[n].time < t.time) {
		r = n;
		break;
	}
	let i = r === -1 ? void 0 : e[r];
	if (i?.value === t.value) {
		let n;
		for (let t = r - 1; t >= 0; t--) if (e[t].time < i.time) {
			n = e[t];
			break;
		}
		if (n?.value === t.value) {
			let n = [...e];
			return n[r] = t, n.sort((e, t) => e.time - t.time);
		}
		return [...e, t].sort((e, t) => e.time - t.time);
	}
	return [...e, t].sort((e, t) => e.time - t.time);
}
function bn(e, t) {
	for (let n = e.length - 1; n >= 0; n--) if (e[n].time < t) return e[n].value !== null;
	return !1;
}
function xn(e, t) {
	let n = e.findIndex((e) => e.time >= t);
	if (n === -1) return Yt(e.length > 1 ? [e[e.length - 1]] : e);
	let r = Math.max(0, n - 1);
	return r === 0 ? e : Yt(e.slice(r));
}
var Sn = class {
	constructor(e) {
		this.series = [], this.changedSourceIds = /* @__PURE__ */ new Set(), this.loading = !1, this.error = "", this.debugPerformance = !1, this._prevKey = "", this._nextSessionId = 0, this._progressUpdateScheduled = !1, this._lastProgressUpdateMs = 0, this.host = e, e.addController(this);
	}
	hostConnected() {}
	hostDisconnected() {}
	_createSession(e, t, n) {
		this._session && (this._session.cancelled = !0);
		let r = {
			id: ++this._nextSessionId,
			startTime: t.getTime(),
			endTime: n.getTime(),
			cancelled: !1,
			activeLoads: 0,
			sources: [...e],
			sourceStates: new Map(e.map((e) => [e.id, "queued"])),
			activeEntityLoads: /* @__PURE__ */ new Map(),
			accumulator: new tn()
		};
		return this._session = r, r;
	}
	_cancelSession() {
		this._session && (this._session.cancelled = !0), this._session = void 0, this._progressUpdateScheduled = !1;
	}
	_activeSession(e, t) {
		let n = this._session;
		if (n && !n.cancelled) return n.startTime === e.getTime() && n.endTime === t.getTime() ? n : void 0;
	}
	_isCurrentSession(e) {
		return this._session === e && !e.cancelled;
	}
	_addSessionSources(e, t) {
		let n = new Set(e.sources.map((e) => e.id));
		for (let r of t) n.has(r.id) || (n.add(r.id), e.sources.push(r));
	}
	_hasActiveEntityLoad(e, t) {
		return (e.activeEntityLoads.get(_n(t)) ?? 0) > 0;
	}
	_beginLoad(e, t) {
		e.activeLoads += 1;
		for (let n of t) {
			e.sourceStates.set(n.id, "loading");
			let t = _n(n);
			e.activeEntityLoads.set(t, (e.activeEntityLoads.get(t) ?? 0) + 1);
		}
	}
	_completeLoad(e, t) {
		e.activeLoads = Math.max(0, e.activeLoads - 1);
		for (let n of t) {
			let t = _n(n), r = Math.max(0, (e.activeEntityLoads.get(t) ?? 0) - 1);
			r > 0 ? e.activeEntityLoads.set(t, r) : e.activeEntityLoads.delete(t);
		}
		this.loading = e.activeLoads > 0;
	}
	_sessionSources(e, t) {
		return t.filter((t) => e.sourceStates.has(t.source.id));
	}
	_hasAccumulatorSeries(e, t) {
		return t.kind === "entity_attribute" ? e.accumulator.hasFullStates(t.entityId) : e.accumulator.hasStates(t.entityId);
	}
	_availableSessionSeries(e, t, n, r, i) {
		let a = this._sessionSources(e, i), o = new Set(a.map((e) => e.source.id));
		for (let i of e.sources) !o.has(i.id) && e.sourceStates.has(i.id) && this._hasAccumulatorSeries(e, i) && (a.push(e.accumulator.buildSeries(i, t, n, r)), o.add(i.id));
		return a;
	}
	_requestProgressUpdate(e) {
		if (this._progressUpdateScheduled) return;
		this._progressUpdateScheduled = !0;
		let t = F() - this._lastProgressUpdateMs, n = Math.max(0, mn - t);
		setTimeout(() => {
			requestAnimationFrame(() => {
				this._progressUpdateScheduled = !1, this._isCurrentSession(e) && (this._lastProgressUpdateMs = F(), this.host.requestUpdate());
			});
		}, n);
	}
	fetch(e, t, n, r) {
		let i = `${gt(t)}|${n.getTime()}|${r.getTime()}`;
		if (i === this._prevKey && !this.error) return;
		if (this._prevKey = i, t.length === 0) {
			this.series = [], this.changedSourceIds = /* @__PURE__ */ new Set(), this.loading = !1, this.error = "", this.host.requestUpdate();
			return;
		}
		if (!e) {
			this.series = [], this.changedSourceIds = /* @__PURE__ */ new Set(), this.loading = !1, this.error = "No hass object", this.host.requestUpdate();
			return;
		}
		let a = this._createSession(t, n, r), o = F();
		this.series = [], this.changedSourceIds = /* @__PURE__ */ new Set(), this.loading = !0, this.error = "", this._beginLoad(a, t), this.debugPerformance && I(this.debugPerformance, "controller.fetch_start", {
			sessionId: a.id,
			sourceCount: t.length,
			rangeHours: Math.round((r.getTime() - n.getTime()) / 36e3) / 100
		}), this.host.requestUpdate(), dn(e, a.sources, n, r, (t, i) => {
			if (!this._isCurrentSession(a)) return;
			let o = F(), s = this._availableSessionSeries(a, e, n, r, t);
			this.series = this._mergeSeries(this.series.filter((e) => !a.sources.some((t) => t.id === e.source.id)), s), this.changedSourceIds = new Set(i);
			for (let e of s) a.sourceStates.set(e.source.id, "partial");
			this._requestProgressUpdate(a), this.debugPerformance && I(this.debugPerformance, "controller.progress_update", {
				sessionId: a.id,
				sourceCount: t.length,
				pointCount: t.reduce((e, t) => e + t.points.length, 0),
				updateDurationMs: Math.round(F() - o)
			});
		}, this.debugPerformance ? (e) => {
			I(this.debugPerformance, e.event, e.details);
		} : void 0, {
			isCancelled: () => !this._isCurrentSession(a),
			chunkTimeoutMs: pn,
			accumulator: a.accumulator
		}).then((i) => {
			this._isCurrentSession(a) && hn(() => {
				if (!this._isCurrentSession(a)) return;
				let s = F(), c = this._availableSessionSeries(a, e, n, r, i), l = this._mergeSeries(this.series.filter((e) => !a.sources.some((t) => t.id === e.source.id)), c);
				vn(this.series, l) || (this.series = l), this.changedSourceIds = /* @__PURE__ */ new Set();
				for (let e of c) a.sourceStates.set(e.source.id, "ready");
				this._completeLoad(a, t), this.host.requestUpdate(), this.debugPerformance && I(this.debugPerformance, "controller.fetch_complete", {
					sessionId: a.id,
					sourceCount: i.length,
					pointCount: i.reduce((e, t) => e + t.points.length, 0),
					totalDurationMs: Math.round(F() - o),
					updateDurationMs: Math.round(F() - s)
				});
			});
		}).catch((e) => {
			if (this._isCurrentSession(a)) {
				for (let e of t) a.sourceStates.set(e.id, "error");
				this.error = gn(e), this._completeLoad(a, t), this.host.requestUpdate(), this.debugPerformance && I(this.debugPerformance, "controller.fetch_error", {
					sessionId: a.id,
					totalDurationMs: Math.round(F() - o),
					error: this.error
				});
			}
		});
	}
	setImportedSeries(e, t, n) {
		this._cancelSession(), this.series = e, this.changedSourceIds = new Set(e.map((e) => e.source.id)), this.loading = !1, this.error = "", this._prevKey = `${gt(e.map((e) => e.source))}|${t.getTime()}|${n.getTime()}`, this.host.requestUpdate();
	}
	setError(e) {
		this._cancelSession(), this.changedSourceIds = /* @__PURE__ */ new Set(), this.loading = !1, this.error = e, this.host.requestUpdate();
	}
	clearChangedSourceIds() {
		this.changedSourceIds.size !== 0 && (this.changedSourceIds = /* @__PURE__ */ new Set());
	}
	addSources(e, t, n, r) {
		if (!e || t.length === 0) return;
		let i = this._activeSession(n, r) ?? this._createSession(this.series.map((e) => e.source), n, r), a = /* @__PURE__ */ new Set([...this.series.map((e) => e.source.id), ...i.sourceStates.keys()]), o = t.filter((e) => !a.has(e.id));
		if (o.length === 0) return;
		let s = new Set(i.activeEntityLoads.keys());
		this._addSessionSources(i, o);
		let c = o.filter((e) => !this._hasActiveEntityLoad(i, e)), l = new Set(c.map((e) => e.id)), u = i.sources.filter((e) => l.has(e.id) || !s.has(_n(e))), d = F();
		for (let e of o) i.sourceStates.set(e.id, c.includes(e) ? "queued" : "loading");
		if (c.length === 0) {
			let t = this._availableSessionSeries(i, e, n, r, []);
			if (t.length > 0) {
				this._mergePartial(t), this.changedSourceIds = new Set(t.map((e) => e.source.id));
				for (let e of t) i.sourceStates.set(e.source.id, "partial");
			}
			this.loading = i.activeLoads > 0, this._requestProgressUpdate(i), this.debugPerformance && I(this.debugPerformance, "controller.add_sources_joined_active_load", {
				sessionId: i.id,
				sourceCount: o.length,
				existingSourceCount: this.series.length
			});
		} else this.loading = !0, this._beginLoad(i, c), this.debugPerformance && I(this.debugPerformance, "controller.add_sources_start", {
			sessionId: i.id,
			sourceCount: c.length,
			joinedActiveSourceCount: o.length - c.length,
			existingSourceCount: this.series.length,
			rangeHours: Math.round((r.getTime() - n.getTime()) / 36e3) / 100
		}), this.host.requestUpdate(), dn(e, u, n, r, (t, a) => {
			if (!this._isCurrentSession(i)) return;
			let o = F(), s = this._availableSessionSeries(i, e, n, r, t);
			this._mergePartial(s), this.changedSourceIds = new Set(a);
			for (let e of s) i.sourceStates.set(e.source.id, "partial");
			this._requestProgressUpdate(i), this.debugPerformance && I(this.debugPerformance, "controller.add_sources_progress", {
				sessionId: i.id,
				sourceCount: t.length,
				pointCount: t.reduce((e, t) => e + t.points.length, 0),
				mergeDurationMs: Math.round(F() - o)
			});
		}, this.debugPerformance ? (e) => {
			I(this.debugPerformance, e.event, e.details);
		} : void 0, {
			isCancelled: () => !this._isCurrentSession(i),
			chunkTimeoutMs: pn,
			accumulator: i.accumulator
		}).then((t) => {
			this._isCurrentSession(i) && hn(() => {
				if (!this._isCurrentSession(i)) return;
				let a = F(), o = this._availableSessionSeries(i, e, n, r, t), s = this._mergeSeries(this.series, o);
				vn(this.series, s) || (this.series = s), this.changedSourceIds = /* @__PURE__ */ new Set();
				for (let e of o) i.sourceStates.set(e.source.id, "ready");
				this._completeLoad(i, c), this.host.requestUpdate(), this.debugPerformance && I(this.debugPerformance, "controller.add_sources_complete", {
					sessionId: i.id,
					sourceCount: t.length,
					pointCount: t.reduce((e, t) => e + t.points.length, 0),
					totalDurationMs: Math.round(F() - d),
					mergeDurationMs: Math.round(F() - a)
				});
			});
		}).catch((e) => {
			if (this._isCurrentSession(i)) {
				for (let e of c) i.sourceStates.set(e.id, "error");
				this.error = gn(e), this._completeLoad(i, c), this.host.requestUpdate(), this.debugPerformance && I(this.debugPerformance, "controller.add_sources_error", {
					sessionId: i.id,
					totalDurationMs: Math.round(F() - d),
					error: this.error
				});
			}
		});
	}
	updateLivePoints(e, t, n, r) {
		if (!e || t.length === 0 || this.series.length === 0) return;
		let i = n.getTime(), a = r.getTime(), o = !1, s = new Map(t.map((e) => [e.id, e])), c = this.series.map((t) => {
			let n = s.get(t.source.id);
			if (!n) return t;
			let r = $t(e, n, a);
			if (!r) return t;
			let c = {
				...r,
				time: Math.min(Math.max(r.time, i), a)
			}, l = xn(yn(t.points, c), i);
			return l === t.points ? t : (o = !0, {
				...t,
				points: l
			});
		});
		o && (this.series = c, this.changedSourceIds = /* @__PURE__ */ new Set(), this.host.requestUpdate());
	}
	_mergeSeries(e, t) {
		let n = [...e];
		for (let e of t) {
			let t = n.findIndex((t) => t.source.id === e.source.id);
			t === -1 ? n.push(e) : n[t] = e;
		}
		return n;
	}
	_mergePartial(e) {
		this.series = this._mergeSeries(this.series, e);
	}
	removeSources(e) {
		if (e.length === 0) return;
		let t = new Set(e);
		this.series = this.series.filter((e) => !t.has(e.source.id)), this.changedSourceIds = /* @__PURE__ */ new Set();
		for (let t of e) this._session?.sourceStates.delete(t);
		this._prevKey = `${gt(this.series.map((e) => e.source))}|`, this.host.requestUpdate();
	}
}, Cn = [
	"#ff9800",
	"#42a5f5",
	"#66bb6a",
	"#ec407a",
	"#ab47bc",
	"#26a69a"
], wn = {
	current_temperature: "#42a5f5",
	temperature: "#ff9800"
}, Tn = new Set(Object.values(wn)), En = Cn.filter((e) => !Tn.has(e)), Dn = /* @__PURE__ */ new Set([
	"primary",
	"accent",
	"red",
	"pink",
	"purple",
	"deep-purple",
	"indigo",
	"blue",
	"light-blue",
	"cyan",
	"teal",
	"green",
	"light-green",
	"lime",
	"yellow",
	"amber",
	"orange",
	"deep-orange",
	"brown",
	"grey",
	"blue-grey"
]);
function On(e) {
	return En[e % En.length];
}
function kn(e) {
	return e.trim().toLowerCase();
}
function An(e) {
	return typeof CSS > "u" || typeof CSS.supports != "function" || CSS.supports("color", e);
}
function jn(e) {
	let t = e.trim();
	if (!t) return;
	let n = t.replace(/[\s_-]+/g, "").toLowerCase();
	if (Dn.has(t)) return `var(--${t}-color, ${n !== t && An(n) ? n : t})`;
	if (An(t)) return t;
	if (n !== t && An(n)) return n;
}
function Mn(e) {
	return `hsl(${(e * 137.508 % 360).toFixed(1)} 68% 52%)`;
}
function Nn(e, t, n) {
	let r = jn(e);
	if (r && !t.has(kn(r))) return r;
	let i = [
		...En.slice(n % En.length),
		...En.slice(0, n % En.length),
		...Cn
	];
	for (let e of i) if (!t.has(kn(e))) return e;
	let a = n, o = Mn(a);
	for (; t.has(kn(o));) a += 1, o = Mn(a);
	return o;
}
function Pn(e) {
	return kn(e);
}
function Fn(e) {
	let t = e?.trim().toLowerCase();
	if (t) {
		if (t === "°c" || t === "c" || t === "celsius") return "c";
		if (t === "°f" || t === "f" || t === "fahrenheit") return "f";
		if (t === "k" || t === "kelvin") return "k";
	}
}
function L(e) {
	return Fn(e) !== void 0;
}
function In(e, t) {
	let n = Fn(e), r = Fn(t);
	return n !== void 0 && n === r;
}
function Ln(e) {
	let t = Fn(e);
	return t ? `temperature:${t}` : e && e.trim() !== "" ? e : "__unitless__";
}
function Rn(e) {
	if (!Number.isFinite(e) || Number.isInteger(e)) return 0;
	let t = e.toString().toLowerCase();
	if (t.includes("e-")) {
		let [e, n] = t.split("e-"), r = e.split(".")[1]?.length ?? 0;
		return Math.min(r + Number(n), 4);
	}
	return Math.min(t.split(".")[1]?.length ?? 0, 4);
}
function zn(e, t) {
	let n = 10 ** t;
	return Math.round(e * n) / n;
}
function Bn(e, t, n = 5) {
	if (!Number.isFinite(e) || !Number.isFinite(t)) return [e, t];
	let r = Math.abs(t - e);
	if (r < 1e-10) return [e];
	let i = Vn(r / (Math.max(n, 2) - 1)), a = Math.floor(e / i) * i, o = Math.ceil(t / i) * i, s = i * 1e-8, c = [];
	for (let e = a; e <= o + s; e += i) c.push(Hn(e, i));
	return c;
}
function Vn(e) {
	if (e <= 0) return 1;
	let t = Math.floor(Math.log10(Math.abs(e))), n = e / 10 ** t, r;
	return r = n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10, r * 10 ** t;
}
function Hn(e, t) {
	let n = Math.max(0, -Math.floor(Math.log10(Math.abs(t) || 1)) + 1);
	return parseFloat(e.toFixed(n));
}
function Un(e) {
	let t = 0;
	for (let n of e) {
		let [e, r = "0"] = String(n).toLowerCase().split("e"), i = e.split(".")[1]?.length ?? 0;
		t = Math.max(t, i - Number(r));
	}
	return t;
}
function Wn(e, t, n) {
	let r = t - e;
	if (r < 1e-6) {
		let r = Math.max(Math.abs(t) * .05, 1);
		return {
			min: zn(e - r, n),
			max: zn(t + r, n)
		};
	}
	let i = Math.max(r * .08, 10 ** -n), a = 10 ** n, o = Math.ceil(i * a) / a;
	return {
		min: zn(e - o, n),
		max: zn(t + o, n)
	};
}
function Gn(e) {
	return 28 + (Math.max(e, 1) - 1) * 214 + 180 + 18;
}
var Kn = .1, qn = 12, Jn = 2.5;
function Yn(e) {
	return Math.max(e.max - e.min, 1e-9);
}
function Xn(e) {
	return (e.min + e.max) / 2;
}
function Zn(e) {
	return Math.log10(Math.max(Math.abs(e), 1e-9));
}
function Qn(e, t) {
	let n = Math.abs(Zn(Yn(e)) - Zn(Yn(t))), r = Math.abs(Zn(Xn(e)) - Zn(Xn(t))), i = $n(e.unit) === $n(t.unit) ? 0 : 2;
	return n + r * .6 + i;
}
function $n(e) {
	return Ln(e);
}
function er(e) {
	return e.length > 0 && e.every((e) => L(e.unit));
}
function tr(e) {
	if (e.length < 2) return !1;
	let t = Math.min(...e.map((e) => e.min)), n = Math.max(...e.map((e) => e.max)), r = Math.max(n - t, 1e-9), i = e.map((e) => e.max - e.min).filter((e) => e > 1e-6);
	if (i.length < 2) return !1;
	let a = Math.min(...i), o = Math.max(...i), s = i.find((e) => e / r <= Kn);
	return s !== void 0 && r / s >= Jn && (o / Math.max(a, 1e-9) >= qn || r / a >= qn);
}
function nr(e) {
	let t = e[0], n = e[1], r = -1e400;
	for (let i = 0; i < e.length; i++) for (let a = i + 1; a < e.length; a++) {
		let o = Qn(e[i], e[a]);
		o > r && (r = o, t = e[i], n = e[a]);
	}
	return t.order <= n.order ? [t, n] : [n, t];
}
function rr(e, t) {
	let n = e.filter((e) => e.scalePreference === "primary"), r = e.filter((e) => e.scalePreference === "secondary"), i = e.filter((e) => e.scalePreference === "auto");
	if (r.length > 0 && r.length < e.length) return [[...n, ...i], r];
	if (n.length > 0 || !t || !tr(e)) return [e, []];
	let [a, o] = nr(e), s = [], c = [];
	for (let t of e) t.id === a.id ? s.push(t) : t.id === o.id ? c.push(t) : Qn(t, a) <= Qn(t, o) ? s.push(t) : c.push(t);
	return [s, c];
}
function ir(e, t) {
	let n = ar(e);
	return n.length >= 2 ? [n[0].series, n[1].series] : rr(e, t);
}
function ar(e) {
	let t = [];
	for (let n of e) {
		let e = $n(n.unit), r = t.find((t) => t.unit === e);
		r ? r.series.push(n) : t.push({
			unit: e,
			series: [n]
		});
	}
	return t;
}
function or(e) {
	let t = ar(e);
	if (t.length <= 2) return [e];
	let n = [];
	for (let e = 0; e < t.length; e += 2) n.push(t.slice(e, e + 2).flatMap((e) => e.series));
	return n;
}
function sr(e, t, n, r, i) {
	let a = Math.min(...r.map((e) => e.min)), o = Math.max(...r.map((e) => e.max)), s = Math.max(...r.map((e) => e.precision)), c = Wn(a, o, s), l = Bn(c.min, c.max);
	return {
		ids: new Set(r.map((e) => e.id)),
		graphKey: e,
		sourceGraphKey: t,
		axis: n,
		min: c.min,
		max: c.max,
		precision: Math.max(s, Un(l)),
		ticks: l,
		top: i,
		height: 180
	};
}
function cr(e, t = {}) {
	let n = t.autoScaleSplit ?? !0, r = [];
	for (let [t, n] of e.entries()) {
		if (n.valueType !== "number" && n.valueType !== "boolean") continue;
		let e = n.points.flatMap((e) => Jt(e.value) ?? []), i = n.scaleMode === "manual" && n.scaleMin !== void 0 ? n.scaleMin : 0, a = n.scaleMode === "manual" && n.scaleMax !== void 0 ? n.scaleMax : 1, o = n.valueType === "boolean" ? 0 : e.length > 0 ? Math.min(...e) : Math.min(i, a), s = n.valueType === "boolean" ? 1 : e.length > 0 ? Math.max(...e) : Math.max(i, a), c = n.valueType === "boolean" || e.length === 0 ? 0 : Math.max(...e.map((e) => Rn(e))), l = n.valueType === "boolean" ? "group:boolean" : n.scaleGroupKey, u = r.find((e) => e.key === l);
		u || (u = {
			key: l,
			series: []
		}, r.push(u)), n.scaleMode === "manual" && (n.scaleMin !== void 0 && (o = Math.min(o, n.scaleMin)), n.scaleMax !== void 0 && (s = Math.max(s, n.scaleMax))), u.series.push({
			id: n.id,
			unit: n.unit,
			min: o,
			max: s,
			precision: c,
			scalePreference: n.scalePreference,
			order: t
		});
	}
	let i = 0;
	return r.flatMap((e) => (e.key === "group:boolean" ? [e.series] : or(e.series)).flatMap((t, r) => {
		let a = r === 0 ? e.key : `${e.key}::unit-graph:${r + 1}`, o = n && e.key !== "group:temperature" && !er(t), [s, c] = e.key === "group:boolean" ? [t, []] : ir(t, o), l = 28 + i++ * 214, u = sr(a, e.key, "left", s, l);
		return c.length > 0 ? [u, sr(a, e.key, "right", c, l)] : [u];
	}));
}
function lr(e, t, n, r) {
	let i = r * 4;
	if (e.length <= i) return e;
	let a = /* @__PURE__ */ new Map();
	e.forEach((e, i) => {
		let o = Math.floor(n + (e.time - t.start) / (t.end - t.start) * r), s = a.get(o);
		s ? s.push({
			...e,
			index: i
		}) : a.set(o, [{
			...e,
			index: i
		}]);
	});
	let o = /* @__PURE__ */ new Map();
	for (let e of a.values()) {
		let t = e[0], n = e[e.length - 1], r = e.reduce((e, t) => t.value < e.value ? t : e, t), i = e.reduce((e, t) => t.value > e.value ? t : e, t);
		for (let e of [
			t,
			r,
			i,
			n
		]) o.set(e.index, e);
	}
	return [...o.values()].sort((e, t) => e.index - t.index).map(({ time: e, value: t }) => ({
		time: e,
		value: t
	}));
}
function ur(e, t) {
	return 40 + (e - t.start) / (t.end - t.start) * 640;
}
function dr(e, t) {
	let n = t.max - t.min;
	if (n < 1e-6) return t.top + t.height / 2;
	let r = t.height - 10;
	return t.top + 5 + r - (e - t.min) / n * r;
}
function fr(e, t) {
	if (e.length === 0) return;
	if (t <= e[0].time) return e[0].value;
	let n = e[e.length - 1];
	if (t >= n.time) return n.value;
	for (let n = 0; n < e.length - 1; n++) {
		let r = e[n], i = e[n + 1];
		if (t >= r.time && t <= i.time) {
			let e = i.time - r.time;
			return e <= 0 ? r.value : r.value + (t - r.time) / e * (i.value - r.value);
		}
	}
}
function pr(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (!n.id.startsWith("attr:")) continue;
		let e = n.id.split(":");
		if (e.length < 3) continue;
		let r = e[1], i = e.slice(2).join(":");
		t.has(r) || t.set(r, {});
		let a = t.get(r);
		i === "current_temperature" || i === "temperature" && !a.temp ? a.temp = n.id : i === "hvac_action" && (a.hvac = n.id);
	}
	for (let [, e] of t) if (e.temp && e.hvac) return {
		tempId: e.temp,
		hvacId: e.hvac
	};
}
function mr(e, t, n) {
	let r = pr(e);
	if (!r) return [];
	let i = e.find((e) => e.id === r.tempId), a = e.find((e) => e.id === r.hvacId);
	if (!i || !a) return [];
	let o = t.find((e) => e.ids.has(i.id));
	if (!o) return [];
	let s = i.points.flatMap((e) => {
		let t = Jt(e.value);
		return t === void 0 ? [] : [{
			time: e.time,
			value: t
		}];
	}).sort((e, t) => e.time - t.time);
	return s.length === 0 ? [] : hr(a.points, n).filter((e) => e.value === "heating").reduce((e, t) => {
		let n = e[e.length - 1];
		return n && Math.abs(n.end - t.start) < 1 ? n.end = t.end : e.push({
			start: t.start,
			end: t.end
		}), e;
	}, []).flatMap(({ start: e, end: t }, r) => {
		let i = [
			{
				time: e,
				value: fr(s, e)
			},
			...s.filter((n) => n.time > e && n.time < t),
			{
				time: t,
				value: fr(s, t)
			}
		].filter((e) => e.value !== void 0);
		if (i.length === 0) return [];
		let c = o.top + o.height, l = [
			`${ur(e, n).toFixed(1)},${c.toFixed(1)}`,
			...i.map((e) => `${ur(e.time, n).toFixed(1)},${dr(e.value, o).toFixed(1)}`),
			`${ur(t, n).toFixed(1)},${c.toFixed(1)}`
		].join(" ");
		return [{
			id: `${a.id}:heat:${r}`,
			points: l
		}];
	});
}
function hr(e, t) {
	let n = Date.now(), r = [...e].sort((e, t) => e.time - t.time), i = r.findIndex((e) => e.time >= t.start), a = i === -1 ? r.length : i, o = a > 0 ? r.slice(a - 1) : r;
	return o.flatMap((e, r) => {
		let i = Math.max(e.time, t.start), a = Math.min(o[r + 1]?.time ?? t.end, t.end, n);
		return a > i ? [{
			start: i,
			end: a,
			value: e.value
		}] : [];
	});
}
var gr = 36;
function R(e, t) {
	return 40 + (e - t.start) / (t.end - t.start) * 640;
}
function z(e, t) {
	let n = t.max - t.min;
	if (n < 1e-6) return t.top + t.height / 2;
	let r = t.height - 10;
	return t.top + 5 + r - (e - t.min) / n * r;
}
function _r(e, t) {
	return t.find((t) => t.ids.has(e.id));
}
function vr(e, t) {
	return yr(e, t, !0);
}
function yr(e, t, n) {
	let r = Date.now(), i = [...e.points].sort((e, t) => e.time - t.time), a = i.findIndex((e) => e.time >= t.start), o = a === -1 ? i.length : a, s = o > 0 ? i.slice(o - 1) : i;
	return s.flatMap((e, i) => {
		let a = Math.max(e.time, t.start), o = s[i + 1]?.time, c = n ? t.end : e.time, l = Math.min(o ?? c, t.end, r), u = e.value;
		return l > a && u !== null ? [{
			start: a,
			end: l,
			value: u
		}] : [];
	});
}
var br = /* @__PURE__ */ new Set([
	"off",
	"idle",
	"none",
	"false"
]);
function xr(e, t, n, r) {
	if (typeof e == "boolean") return e ? t : "var(--better-history-muted-color, var(--secondary-text-color, #888))";
	let i = String(e);
	return br.has(i.toLowerCase()) ? "var(--better-history-muted-color, var(--secondary-text-color, #888))" : (n.has(i) || n.set(i, Cn[(r + n.size) % Cn.length]), n.get(i));
}
function Sr(e, t) {
	return e + 34 + Math.max(t - 1, 0) * 14;
}
function Cr(e, t, n, r) {
	return e.flatMap((e) => {
		if (e.valueType !== "number" && e.valueType !== "boolean" || e.lineMode === "column") return [];
		let i = _r(e, t);
		if (!i) return [];
		let { path: a, pathLength: o, endX: s } = wr(e, n, i, r);
		return [{
			id: e.id,
			color: e.color,
			path: a,
			pathLength: o,
			endX: s,
			lineWidth: e.lineWidth
		}];
	});
}
function wr(e, t, n, r) {
	let i = e.lineMode === "line" ? Pr : Nr, a = Tr(Er(e.points, t, e.lineMode, r)).map((e) => lr(e, t, 40, 640)), o = a.map((e) => i(e, t, n)), s = a[a.length - 1], c = s?.[s.length - 1];
	return {
		path: o.map((e) => `M${e.points}`).join(" "),
		pathLength: o.reduce((e, t) => e + t.pathLength, 0),
		endX: c ? Number(R(c.time, t).toFixed(1)) : 0,
		displayPoints: a.flat()
	};
}
function Tr(e) {
	let t = [], n = [];
	for (let r of e) {
		if (r.value !== null) {
			n.push({
				time: r.time,
				value: r.value
			});
			continue;
		}
		let e = n[n.length - 1];
		e && (r.time > e.time && n.push({
			time: r.time,
			value: e.value
		}), t.push(n), n = []);
	}
	return n.length > 0 && t.push(n), t;
}
function Er(e, t, n, r) {
	let i = e.map((e) => ({
		time: e.time,
		value: Jt(e.value) ?? null
	})).sort((e, t) => e.time - t.time), a = i.filter((e) => e.time >= t.start && e.time <= t.end);
	if (n === "line") return Or(i, a, t);
	let o = [...i].reverse().find((e) => e.time < t.start), s = o && (a.length === 0 || a[0].time > t.start) ? [{
		time: t.start,
		value: o.value
	}, ...a] : a, c = s[s.length - 1];
	return r.extendStairToEnd && c && c.time < t.end ? [...s, {
		time: t.end,
		value: c.value
	}] : s;
}
function Dr(e, t, n) {
	if (!e || !t || e.value === null || e.time === t.time || e.time > n || t.time < n) return;
	if (t.value === null) return {
		time: n,
		value: e.value
	};
	let r = (n - e.time) / (t.time - e.time);
	return {
		time: n,
		value: e.value + (t.value - e.value) * r
	};
}
function Or(e, t, n) {
	let r = [...e].reverse().find((e) => e.time < n.start), i = e.find((e) => e.time > n.start), a = [...e].reverse().find((e) => e.time < n.end), o = e.find((e) => e.time > n.end), s = t[0]?.time === n.start ? void 0 : Dr(r, i, n.start), c = t[t.length - 1]?.time === n.end ? void 0 : Dr(a, o, n.end);
	return [
		s,
		...t,
		c
	].filter((e) => e !== void 0);
}
function kr(e) {
	return e.min <= 0 && e.max >= 0 ? 0 : e.min > 0 ? e.min : e.max;
}
function Ar(e, t, n, r) {
	return e.flatMap((e) => {
		if (e.valueType !== "number" && e.valueType !== "boolean" || e.lineMode !== "column") return [];
		let i = _r(e, t);
		if (!i) return [];
		let a = z(kr(i), i);
		return yr(e, n, r.extendColumnToEnd).flatMap((t, r) => {
			let o = Jt(t.value);
			if (o === void 0) return [];
			let s = R(t.start, n), c = R(t.end, n), l = z(o, i), u = Math.max(c - s, 1);
			return [{
				id: `${e.id}:${r}`,
				x: s,
				y: Math.min(l, a),
				width: u,
				height: Math.max(Math.abs(a - l), 1),
				fill: e.color
			}];
		});
	});
}
function jr(e, t, n) {
	let r = t + 10, i = 0;
	return e.flatMap((e, t) => {
		if (e.valueType === "number" || e.valueType === "boolean") return [];
		let a = r + i * 14;
		i += 1;
		let o = /* @__PURE__ */ new Map();
		return vr(e, n).reduce((n, r) => {
			let i = xr(r.value, e.color, o, t), a = n[n.length - 1];
			return a && a.fill === i && Math.abs(a.end - r.start) < 1 ? a.end = r.end : n.push({
				start: r.start,
				end: r.end,
				fill: i
			}), n;
		}, []).map((t, r) => {
			let i = R(t.start, n), o = Math.max(R(t.end, n) - i, 1);
			return {
				id: `${e.id}:${r}`,
				x: i,
				y: a,
				width: o,
				fill: t.fill
			};
		});
	});
}
function Mr(e) {
	return e.flatMap((e) => {
		let t = e.height - 10;
		return e.ticks.map((n) => ({
			y: e.top + 5 + t - (n - e.min) / (e.max - e.min) * t,
			value: Fr(n, Un(e.ticks))
		}));
	});
}
function Nr(e, t, n) {
	if (e.length === 0) return {
		points: "",
		pathLength: 0
	};
	if (e.length === 1) return {
		points: `${R(e[0].time, t).toFixed(1)},${z(e[0].value, n).toFixed(1)}`,
		pathLength: 0
	};
	let r = [], i = 0;
	for (let a = 0; a < e.length - 1; a++) {
		let o = e[a], s = e[a + 1], c = R(o.time, t), l = z(o.value, n), u = R(s.time, t), d = z(s.value, n);
		a === 0 && r.push(`${c.toFixed(1)},${l.toFixed(1)}`), r.push(`${u.toFixed(1)},${l.toFixed(1)}`), r.push(`${u.toFixed(1)},${d.toFixed(1)}`), i += Math.abs(u - c) + Math.abs(d - l);
	}
	return {
		points: r.join(" "),
		pathLength: i
	};
}
function Pr(e, t, n) {
	if (e.length === 0) return {
		points: "",
		pathLength: 0
	};
	let r = 0, i;
	return {
		points: e.map((e) => {
			let a = R(e.time, t), o = z(e.value, n);
			return i && (r += Math.hypot(a - i.x, o - i.y)), i = {
				x: a,
				y: o
			}, `${a.toFixed(1)},${o.toFixed(1)}`;
		}).join(" "),
		pathLength: r
	};
}
function Fr(e, t) {
	let n = e.toFixed(Math.min(20, Math.max(0, t))), r = n.includes(".") ? n.replace(/\.?0+$/, "") : n;
	return r === "-0" ? "0" : r;
}
var Ir = 6e4, B = 60 * Ir, V = 24 * B, Lr = [
	10 * Ir,
	15 * Ir,
	20 * Ir,
	30 * Ir,
	B,
	2 * B,
	3 * B,
	4 * B,
	6 * B,
	8 * B,
	12 * B,
	V,
	2 * V,
	3 * V,
	7 * V,
	14 * V,
	30 * V,
	60 * V,
	90 * V
];
function Rr(e, t) {
	for (let n of Lr) if (e / n <= t) return n;
	return Lr[Lr.length - 1];
}
function zr(e, t, n = 12) {
	let r = t - e;
	if (r <= 0) return [];
	let i = Rr(r, n), a = [], o = Math.ceil(e / i) * i;
	for (let e = o; e < t; e += i) {
		let t = new Date(e);
		a.push({
			time: e,
			bold: t.getHours() === 0 && t.getMinutes() === 0
		});
	}
	return a;
}
function Br(e, t) {
	let n = new Date(e), r = t / V;
	if (r > 88) {
		let e = n.toLocaleString("default", { month: "short" }), t = n.getFullYear();
		return n.getMonth() === 0 ? `${e} ${t}` : e;
	}
	if (r > 35) {
		let e = n.toLocaleString("default", { month: "short" });
		return `${n.getDate()} ${e}`;
	}
	if (r > 7) return `${n.getDate()}/${n.getMonth() + 1}`;
	if (r > 2) return n.toLocaleString("default", { weekday: "short" });
	let i = String(n.getHours()).padStart(2, "0"), a = String(n.getMinutes()).padStart(2, "0");
	return r > .5 ? `${i}:${a}` : `${i}:${a}:${String(n.getSeconds()).padStart(2, "0")}`;
}
function Vr(e, t) {
	let n = [], r;
	for (let i of e) if (i.time < t.start) r = i;
	else {
		if (i.time > t.end) break;
		n.push(i);
	}
	return r ? [r, ...n] : n;
}
function Hr(e, t) {
	return e.map((e) => ({
		...e,
		points: Vr(e.points, t)
	}));
}
function Ur(e) {
	return e.valueType === "boolean" ? "group:boolean" : e.scaleGroupKey;
}
function Wr(e) {
	return Ln(e);
}
function Gr(e, t) {
	let n = Ur(e);
	if (n === "group:boolean") return n;
	let r = [];
	for (let e of t) {
		let t = Wr(e.unit);
		r.includes(t) || r.push(t);
	}
	let i = r.indexOf(Wr(e.unit));
	return i < 0 || r.length <= 2 || i < 2 ? n : `${n}::unit-graph:${Math.floor(i / 2) + 1}`;
}
function Kr(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	for (let t of e) {
		if (t.valueType !== "number" && t.valueType !== "boolean") continue;
		let e = Ur(t);
		i.set(e, [...i.get(e) ?? [], t]);
	}
	for (let e of t) {
		if (e.valueType !== "number" && e.valueType !== "boolean") continue;
		let t = Ur(e);
		r.set(t, [...r.get(t) ?? [], e]);
	}
	return [...i.entries()].flatMap(([e, t]) => Hr(r.get(e) ?? t, n));
}
function qr(e, t, n, r = !1, i = 12, a = !0, o = !0) {
	let s = { extendStairToEnd: a }, c = { extendColumnToEnd: a }, l = cr(Kr(e, t, n), { autoScaleSplit: o }), u = Gn(new Set(l.map((e) => e.graphKey)).size), d = e.filter((e) => e.valueType !== "number" && e.valueType !== "boolean").length, f = zr(n.start, n.end, i), p = n.end - n.start;
	return {
		allSeries: e,
		visibleSeries: t,
		timeBounds: n,
		extendStairToEnd: a,
		numericScales: l,
		plotBottom: u,
		chartHeight: Sr(u, d),
		numericLines: Cr(t, l, n, s),
		numericColumns: Ar(t, l, n, c),
		segments: jr(t, u, n),
		heatingAreas: r ? [] : mr(t, l, n),
		yAxisLabels: Mr(l),
		xAxisLabels: f.map((e) => ({
			x: R(e.time, n),
			label: Br(e.time, p),
			bold: e.bold
		}))
	};
}
function Jr(e) {
	return `${e.time}\u0000${e.value}`;
}
function Yr(e, t, n) {
	return e.map((e) => `M${R(e.time, t).toFixed(2)},${z(e.value, n).toFixed(2)}h0`).join("");
}
function Xr(e, t, n, r, i) {
	let a = [], o = [];
	for (let s of e) {
		if (s.valueType !== "number" && s.valueType !== "boolean" || s.lineMode === "column") continue;
		let e = _r(s, t);
		if (!e) continue;
		let c = {
			...e,
			top: 28,
			height: i
		}, { path: l, pathLength: u, endX: d, displayPoints: f } = wr(s, n, c, r);
		if (a.push({
			id: s.id,
			color: s.color,
			path: l,
			pathLength: u,
			endX: d,
			lineWidth: s.lineWidth
		}), !s.showPoints) continue;
		let p = new Set(s.points.flatMap((e) => {
			let t = Jt(e.value);
			return t === void 0 ? [] : [Jr({
				time: e.time,
				value: t
			})];
		})), m = Yr(f.filter((e) => p.has(Jr(e))), n, c);
		m && o.push({
			id: s.id,
			color: s.color,
			path: m,
			radius: s.pointRadius
		});
	}
	return {
		lines: a,
		pointMarkers: o
	};
}
function Zr(e, t, n, r, i) {
	return e.filter((e) => (e.valueType === "number" || e.valueType === "boolean") && e.lineMode === "column").flatMap((e) => {
		let a = _r(e, t);
		if (!a) return [];
		let o = {
			...a,
			top: 28,
			height: r
		}, s = z(kr(o), o);
		return yr(e, n, i.extendColumnToEnd).flatMap((t, r) => {
			let i = Jt(t.value);
			if (i === void 0) return [];
			let a = R(t.start, n), c = R(t.end, n), l = z(i, o);
			return [{
				id: `${e.id}:${r}`,
				x: a,
				y: Math.min(l, s),
				width: Math.max(c - a, 1),
				height: Math.max(Math.abs(s - l), 1),
				fill: e.color
			}];
		});
	});
}
function Qr(e, t, n) {
	return e.filter((e) => e.valueType !== "number" && e.valueType !== "boolean").flatMap((e, r) => {
		let i = t + r * 14, a = /* @__PURE__ */ new Map();
		return vr(e, n).reduce((t, n) => {
			let i = xr(n.value, e.color, a, r), o = t[t.length - 1];
			return o && o.fill === i && Math.abs(o.end - n.start) < 1 ? o.end = n.end : t.push({
				start: n.start,
				end: n.end,
				fill: i
			}), t;
		}, []).map((t, r) => {
			let a = R(t.start, n), o = Math.max(R(t.end, n) - a, 1);
			return {
				id: `${e.id}:${r}`,
				x: a,
				y: i,
				width: o,
				fill: t.fill
			};
		});
	});
}
function $r(e) {
	return Math.max(2, Math.min(5, Math.floor((e - 10) / gr) + 1));
}
function ei(e, t) {
	let n = t - 10, r = $r(t), i = Bn(e.min, e.max, r), a = Math.max(Math.abs(e.max - e.min), 1) * 1e-9, o = i.filter((t) => t >= e.min - a && t <= e.max + a), s = o.length > 0 ? o : [e.min, e.max], c = s.length > 1 ? Math.abs(s[1] - s[0]) / (e.max - e.min) * n : n, l = Math.max(1, Math.ceil(gr / Math.max(c, 1e-9))), u = s.filter((e, t) => t % l === 0), d = Un(u);
	return u.map((t) => ({
		y: 33 + n - (t - e.min) / (e.max - e.min) * n,
		value: Fr(t, d)
	}));
}
function ti(e, t, n) {
	let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
	return {
		allSeries: e.map((e, t) => {
			let a = Nn(e.color, r, n * Cn.length + t);
			return r.add(Pn(a)), i.set(e.id, a), a === e.color ? e : {
				...e,
				color: a
			};
		}),
		visibleSeries: t.map((e) => {
			let t = i.get(e.id);
			return t && t !== e.color ? {
				...e,
				color: t
			} : e;
		})
	};
}
function ni(e, t, n, r) {
	return e.filter((e) => {
		let i = Ur(e), a = t.findIndex((e) => e.keys.includes(i)), o = a < 0 ? t.findIndex((t) => t.entityIds.has(e.entity)) : -1;
		return a === n || o === n || r && a < 0 && o < 0 && n === 0;
	});
}
function ri(e, t = 12, n = 180) {
	let r = [], i = e.timeBounds, a = e.allSeries.filter((e) => e.valueType !== "number" && e.valueType !== "boolean"), o = e.visibleSeries.filter((e) => e.valueType !== "number" && e.valueType !== "boolean"), s = i.end - i.start, c = zr(i.start, i.end, t).map((e) => ({
		x: R(e.time, i),
		label: Br(e.time, s),
		bold: e.bold
	}));
	if (e.numericScales.length === 0 && a.length > 0) {
		let e = o.length, t = 28 + n + 16 + 6, s = e > 0 ? 22 + e * 14 : 0, l = 28 + n + s + 18, u = l + (e > 0 ? 0 : 16), d = ti(a, o, 0);
		r.push({
			series: d.visibleSeries,
			allSeries: d.allSeries,
			scales: [],
			graphHeight: n,
			svgHeight: l,
			canvasHeight: u,
			lines: [],
			pointMarkers: [],
			columns: [],
			segments: Qr(d.visibleSeries, t, i),
			yLabels: [],
			rightYLabels: [],
			xLabels: c,
			heatingAreas: []
		});
	}
	let l = [...new Set(e.numericScales.map((e) => e.graphKey))], u = l.map((t) => {
		let n = e.numericScales.filter((e) => e.graphKey === t), r = new Set(n.flatMap((e) => [...e.ids])), i = new Set(e.allSeries.filter((e) => (e.valueType === "number" || e.valueType === "boolean") && r.has(e.id)).map((e) => e.entity));
		return {
			keys: [.../* @__PURE__ */ new Set([t, n[0]?.sourceGraphKey ?? t])],
			entityIds: i
		};
	});
	for (let t = 0; t < l.length; t++) {
		let s = l[t], d = e.numericScales.filter((e) => e.graphKey === s), f = d.find((e) => e.axis === "left") ?? d[0], p = d.find((e) => e.axis === "right"), m = new Set(d.flatMap((e) => [...e.ids])), h = d[0]?.sourceGraphKey ?? s, g = e.allSeries.filter((e) => (e.valueType === "number" || e.valueType === "boolean") && Ur(e) === h), _ = g.filter((e) => Gr(e, g) === s), v = e.visibleSeries.filter((e) => m.has(e.id)), y = ni(o, u, t, !0), b = ni(a, u, t, !0), ee = [...v, ...y], x = ti([..._, ...b], ee, t), S = x.visibleSeries.filter((e) => e.valueType !== "number" && e.valueType !== "boolean"), C = S.length, te = 28 + n + 16 + 6, w = C > 0 ? 22 + C * 14 : 0, ne = 28 + n + w + 18, re = ne + (C > 0 ? 0 : 16), T = ei(f, n), ie = p ? ei(p, n) : [], E = d.map((e) => ({
			...e,
			top: 28,
			height: n
		})), D = E.find((e) => e.axis === "left") ?? E[0], O = Xr(x.visibleSeries, E, i, { extendStairToEnd: e.extendStairToEnd }, n);
		r.push({
			series: x.visibleSeries,
			allSeries: x.allSeries,
			scale: D,
			scales: E,
			graphHeight: n,
			svgHeight: ne,
			canvasHeight: re,
			lines: O.lines,
			pointMarkers: O.pointMarkers,
			columns: Zr(x.visibleSeries, E, i, n, { extendColumnToEnd: e.extendStairToEnd }),
			segments: Qr(S, te, i),
			yLabels: T,
			rightYLabels: ie,
			xLabels: c,
			heatingAreas: e.heatingAreas.length > 0 ? mr(e.visibleSeries, E, i) : []
		});
	}
	return r;
}
function ii(e) {
	return typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 20 ? e : void 0;
}
function ai(e) {
	return e.trim() === "" ? void 0 : ii(Number(e));
}
function oi(e, t, n, r) {
	return ii(r) ?? (!n && t.startsWith("sensor.") ? ii(e?.entities?.[t]?.display_precision) : void 0);
}
var si = /* @__PURE__ */ new Map();
function ci(e, t) {
	switch (e?.locale?.number_format) {
		case "comma_decimal": return "en-US";
		case "decimal_comma": return "de";
		case "space_comma": return "fr";
		case "quote_decimal": return "de-CH";
		case "none": return "en-US";
		case "system": return;
		default: return t ?? e?.locale?.language ?? e?.language;
	}
}
function li(e, t, n) {
	let r = ii(t);
	if (typeof e != "number" || !Number.isFinite(e) || r === void 0) return String(e);
	let i = `${n ?? ""}:${r}`, a = si.get(i);
	if (!a) {
		let e = {
			minimumFractionDigits: r,
			maximumFractionDigits: r,
			useGrouping: !1
		};
		try {
			a = new Intl.NumberFormat(n, e);
		} catch {
			a = new Intl.NumberFormat("en", e);
		}
		si.set(i, a);
	}
	let o = a.format(e);
	return /^-0(?:[.,]0+)?$/.test(o) ? o.slice(1) : o;
}
function ui(e) {
	let { spanLeft: t, spanRight: n, tooltipWidth: r, containerWidth: i, previous: a } = e, o = 14 + r + 8, s = (e) => n + o + e <= i, c = () => t - o >= 0;
	return a === "left" ? s(32) ? "right" : c() ? "left" : s(0) ? "right" : void 0 : s(0) ? "right" : c() ? "left" : void 0;
}
function di(e, t, n) {
	return e === "right" ? n + 14 : t - 14;
}
var fi = .5;
function pi(e) {
	return Math.max(170, Math.round(e * fi));
}
function mi(e) {
	let { spanLeft: t, spanRight: n, graphLeft: r, graphWidth: i, tooltipWidth: a, previous: o } = e, s = 14 + a + 8, c = r + i - n >= s, l = t - r >= s, u = (t + n) / 2 - r < i / 2 ? "right" : "left";
	return o === "right" && c ? "right" : o === "left" && l ? "left" : c && l ? u : c ? "right" : l ? "left" : u;
}
function hi(e, t, n) {
	return e === "right" ? {
		anchorX: t + n - 8,
		anchorEdge: "right"
	} : {
		anchorX: t + 8,
		anchorEdge: "left"
	};
}
function gi(e, t, n, r) {
	let i = Math.max(n, r - t);
	return Math.min(Math.max(e - t / 2, n), i);
}
var _i = 240, vi = 8;
function yi(e, t, n) {
	return t + (e - 40) / 640 * n;
}
var bi = class {
	constructor(e) {
		this.tooltip = void 0, this._series = [], this._cacheKey = "", this._timeBounds = {
			start: 0,
			end: 1
		}, this._host = e, e.addController(this);
	}
	hostConnected() {}
	hostDisconnected() {
		this._frame !== void 0 && (cancelAnimationFrame(this._frame), this._frame = void 0);
	}
	hostUpdated() {
		if (!this.tooltip) return;
		let e = this._host.renderRoot?.querySelector?.(".tooltip");
		if (!(e instanceof HTMLElement)) return;
		let { height: t, width: n } = e.getBoundingClientRect(), r = this.tooltip.rowCount, i = this._measuredTooltip;
		t <= 0 || n <= 0 || i?.rowCount === r && Math.abs(i.height - t) < 1 && Math.abs(i.width - n) < 1 || (this._measuredTooltip = {
			rowCount: r,
			height: t,
			width: n
		}, this._apply());
	}
	sync(e, t, n, r, i, a) {
		this._timeBounds = i, this._language = a, this._rebuildCache(e, t, n);
	}
	_rebuildCache(e, t, n) {
		let r = JSON.stringify([
			e,
			n,
			this._language,
			t.map((e) => e.points.length)
		]);
		(this._fetchedRef !== t || this._cacheKey !== r) && (this._fetchedRef = t, this._cacheKey = r, this._series = e.filter((e) => !n.includes(e.id)).flatMap((e) => {
			let n = t.find((t) => t.source.id === e.id);
			return !n || n.points.length === 0 ? [] : [{
				id: e.id,
				label: e.label,
				color: e.color,
				decimals: e.decimals,
				unit: e.unit,
				points: n.points
			}];
		}), this._clear());
	}
	handlePointerMove(e) {
		let t = this._svgPoint(e);
		this._queuePoint(t);
	}
	_queuePoint(e) {
		e ? (this._pendingPoint = e, this._frame === void 0 && (this._frame = requestAnimationFrame(() => {
			this._frame = void 0, this._apply();
		}))) : this._clear();
	}
	handlePointerLeave() {
		this._pendingPoint = void 0, this._clear();
	}
	_clear() {
		this.tooltip !== void 0 && (this.tooltip = void 0, this._host.requestUpdate(), this._emit());
	}
	_apply() {
		let e = this._pendingPoint;
		if (!e) return;
		let t = this._timeAt(e.x), n = this._series.filter((t) => e.activeIds.has(t.id)), r = this._nearestPoint(n, t);
		if (!r) {
			this.tooltip !== void 0 && (this.tooltip = void 0, this._host.requestUpdate(), this._emit());
			return;
		}
		let i = r.time, a = n.flatMap((e) => {
			let t = this._pointAtOrBefore(e.points, i);
			return t && t.value !== null ? [{
				label: e.label,
				color: e.color,
				value: li(t.value, e.decimals, this._language),
				unit: e.unit
			}] : [];
		}), o = a.length, s = this._tooltipHeight(o), c = R(i, this._timeBounds), { placement: l, anchorX: u, anchorEdge: d, y: f } = this._layout(e, c, s);
		if (a.length === 0) {
			this.tooltip !== void 0 && (this.tooltip = void 0, this._host.requestUpdate(), this._emit());
			return;
		}
		if (this.tooltip?.time === i && this.tooltip.activeLeft === e.activeLeft && this.tooltip.activeTop === e.activeTop && this.tooltip.activeWidth === e.activeWidth && this.tooltip.activeHeight === e.activeHeight && this.tooltip.activeKey === e.activeKey && Math.abs(this.tooltip.tooltipX - Math.min(Math.max(e.x, 120), 600)) < 1 && Math.abs(this.tooltip.y - f) < 1 && Math.abs(this.tooltip.anchorX - u) < 1 && this.tooltip.anchorEdge === d && this.tooltip.touch === e.touchLike && this.tooltip.placement === l && this.tooltip.rowCount === o) return;
		let p = Math.min(Math.max(e.x, 120), 600);
		this.tooltip = {
			x: c,
			tooltipX: p,
			y: f,
			anchorX: u,
			anchorEdge: d,
			touch: e.touchLike,
			placement: l,
			rowCount: o,
			activeLeft: e.activeLeft,
			activeTop: e.activeTop,
			activeWidth: e.activeWidth,
			activeHeight: e.activeHeight,
			activeKey: e.activeKey,
			time: i,
			values: a
		}, this._host.requestUpdate(), this._emit();
	}
	_layout(e, t, n) {
		let r = yi(t, e.activeLeft, e.activeWidth), i = Math.min(e.left, r), a = Math.max(e.left, r), o = this.tooltip?.placement, s = o === "left" || o === "right" ? o : void 0;
		if (e.touchLike) {
			let t = mi({
				spanLeft: i,
				spanRight: a,
				graphLeft: e.activeLeft,
				graphWidth: e.activeWidth,
				tooltipWidth: this._tooltipWidth(),
				previous: s
			}), r = this._minTooltipTop(e), o = Math.max(r, this._maxTooltipBottom(e) - n);
			return {
				placement: t,
				...hi(t, e.activeLeft, e.activeWidth),
				y: Math.min(Math.max(e.activeTop + vi, r), o)
			};
		}
		let c = ui({
			spanLeft: i,
			spanRight: a,
			tooltipWidth: this._tooltipWidth(),
			containerWidth: e.containerWidth,
			previous: s
		});
		if (c) return {
			placement: c,
			anchorX: di(c, i, a),
			anchorEdge: c === "right" ? "left" : "right",
			y: gi(e.y, n, this._minTooltipTop(e), this._maxTooltipBottom(e))
		};
		let l = this._placement(e, n);
		return {
			placement: l,
			anchorX: e.left,
			anchorEdge: "left",
			y: this._tooltipY(e, l, n)
		};
	}
	_placement(e, t) {
		let n = e.activeTop + e.activeHeight - e.y < 120 ? "above" : "below", r = this._minTooltipTop(e), i = this._maxTooltipBottom(e), a = this._tooltipAnchorY(e) - t - 10, o = this._tooltipAnchorY(e) + t + 10, s = a >= r, c = o <= i;
		return n === "above" && s ? "above" : n === "below" && c ? "below" : s ? "above" : c ? "below" : this._tooltipAnchorY(e) - r >= i - this._tooltipAnchorY(e) ? "above" : "below";
	}
	_tooltipY(e, t, n) {
		let r = t === "above" ? this._tooltipAnchorY(e) - n - 10 : this._tooltipAnchorY(e) + 10, i = this._minTooltipTop(e), a = Math.max(i, this._maxTooltipBottom(e) - n);
		return Math.min(Math.max(r, i), a);
	}
	_tooltipAnchorY(e) {
		return Math.min(Math.max(e.y, e.activeTop + 28), e.activeTop + e.activeHeight - 28);
	}
	_tooltipHeight(e) {
		return this._measuredTooltip?.rowCount === e ? this._measuredTooltip.height : 34 + e * 18;
	}
	_tooltipWidth() {
		return this._measuredTooltip?.width ?? _i;
	}
	_minTooltipTop(e) {
		return Math.max(8, e.viewportTop + 8);
	}
	_maxTooltipBottom(e) {
		return Math.max(this._minTooltipTop(e) + 40, e.viewportBottom - 8);
	}
	_emit() {
		this._host.dispatchEvent(new CustomEvent("tooltip-changed", {
			detail: this.tooltip ? {
				time: this.tooltip.time,
				values: this.tooltip.values
			} : null,
			bubbles: !0,
			composed: !0
		}));
	}
	_nearest(e, t) {
		if (e.length === 0) return;
		let n = 0, r = e.length - 1;
		for (; n < r;) {
			let i = Math.floor((n + r) / 2);
			e[i].time < t ? n = i + 1 : r = i;
		}
		let i = e[n], a = n > 0 ? e[n - 1] : void 0;
		return a && Math.abs(a.time - t) < Math.abs(i.time - t) ? a : i;
	}
	_nearestPoint(e, t) {
		let n, r = 1e400;
		for (let i of e) {
			if (this._pointAtOrBefore(i.points, t)?.value === null) continue;
			let e = this._nearest(i.points, t);
			if (!e) continue;
			let a = Math.abs(e.time - t);
			a < r && (n = e, r = a);
		}
		return n;
	}
	_pointAtOrBefore(e, t) {
		if (e.length === 0) return;
		let n = 0, r = e.length - 1;
		for (; n < r;) {
			let i = Math.ceil((n + r) / 2);
			e[i].time <= t ? n = i : r = i - 1;
		}
		return e[n].time <= t ? e[n] : void 0;
	}
	_timeAt(e) {
		let t = Math.min(Math.max((e - 40) / 640, 0), 1);
		return this._timeBounds.start + t * (this._timeBounds.end - this._timeBounds.start);
	}
	_svgPoint(e, t = e.currentTarget) {
		if (!(t instanceof Element)) return;
		let n = e.composedPath().find((e) => e instanceof HTMLElement && e.classList.contains("graph-canvas"));
		if (!n) return;
		let r = new Set((n.dataset.seriesIds ?? "").split("|").filter((e) => e !== ""));
		if (r.size === 0) return;
		let i = t.getBoundingClientRect(), a = n.getBoundingClientRect(), o = window.innerHeight || document.documentElement.clientHeight || i.height;
		if (e.clientX < a.left || e.clientX > a.right || e.clientY < a.top || e.clientY > a.bottom) return;
		let s = a.left - i.left, c = a.top - i.top;
		return {
			x: 40 + (e.clientX - a.left) / a.width * 640,
			y: e.clientY - i.top,
			left: e.clientX - i.left,
			containerWidth: i.width,
			viewportTop: Math.max(0, -i.top),
			viewportBottom: Math.min(i.height, o - i.top),
			activeLeft: s,
			activeTop: c,
			activeWidth: a.width,
			activeHeight: a.height,
			activeIds: r,
			activeKey: [...r].join("|"),
			touchLike: e.pointerType === "touch" || window.matchMedia("(hover: none) and (pointer: coarse)").matches
		};
	}
	renderTooltip() {
		if (!this.tooltip) return j;
		let { placement: e, activeLeft: t, activeWidth: n } = this.tooltip, r = yi(this.tooltip.x, t, n), i = yi(this.tooltip.tooltipX, t, n), { anchorEdge: a, touch: o } = this.tooltip, s = o ? `max-width:min(${pi(n)}px,calc(100% - 16px));` : "", c = e === "left" || e === "right" ? `left:${this.tooltip.anchorX.toFixed(1)}px;top:${this.tooltip.y.toFixed(1)}px;transform:${a === "right" ? "translateX(-100%)" : "none"};${s}` : `left:clamp(150px,${i.toFixed(1)}px,calc(100% - 150px));top:${this.tooltip.y.toFixed(1)}px;transform:translateX(-50%);`;
		return k`
      <div class="tooltip-axis-pointer" style=${`left:${r.toFixed(1)}px;top:${this.tooltip.activeTop.toFixed(1)}px;height:${this.tooltip.activeHeight.toFixed(1)}px;`}></div>
      <div
        class="tooltip"
        data-placement=${e}
        ?data-touch=${o}
        style=${c}
      >
        <div class="tooltip-time">${new Date(this.tooltip.time).toLocaleString()}</div>
        ${this.tooltip.values.map((e) => k`
            <div class="tooltip-row">
              <span class="tooltip-dot" style=${`background:${e.color}`}></span>
              ${o ? j : k`<span class="tooltip-label">${e.label}</span>`}
              <span>${e.unit ? `${e.value}\u00a0${e.unit}` : e.value}</span>
            </div>
          `)}
      </div>
    `;
	}
}, xi = "temperature";
function Si(e) {
	return e.join(".");
}
function Ci(e) {
	return e?.toLowerCase() === xi;
}
function wi(e, t) {
	if (!e || !t) return;
	let n = t[Si(e)];
	return typeof n == "string" && n !== "" ? n : void 0;
}
function Ti(e) {
	return {
		id: e.id,
		kind: e.attribute ? "entity_attribute" : "entity_state",
		entityId: e.entity,
		label: e.label,
		path: e.attribute,
		valueType: e.valueType,
		unit: e.unit,
		decimals: e.decimals,
		multiplier: e.multiplier,
		scalePreference: e.scalePreference
	};
}
var Ei = 24, Di = "2.5", Oi = 2.5, ki = [
	"current_temperature",
	"temperature",
	"hvac_action"
];
function Ai(e) {
	return e.scaleMode === "manual" && (e.scaleMin !== void 0 || e.scaleMax !== void 0);
}
function ji(e) {
	return /* @__PURE__ */ new Date(Math.floor(e.getTime() / 1e3) * 1e3);
}
function Mi(e) {
	if (e !== void 0) return Array.isArray(e) ? e : e.split(".");
}
function Ni(e) {
	return e === "line" || e === "column" ? e : "stair";
}
function Pi(e) {
	return typeof e == "number" ? Number.isFinite(e) && e >= 0 ? String(e) : Di : typeof e == "string" && e.trim() !== "" ? e.trim() : Di;
}
function Fi(e) {
	return typeof e != "number" || !Number.isFinite(e) || e <= 0 ? Oi : Math.min(8, Math.max(1, e));
}
function Ii(e) {
	return e === "primary" || e === "secondary" ? e : "auto";
}
function Li(e, t) {
	return t ? `attr:${e}:${t.join(".")}` : `state:${e}`;
}
function Ri(e) {
	return e[e.length - 1] ?? "";
}
function zi(e, t, n) {
	let r = e?.states[t];
	return r ? n ? Gt(r, n)?.valueType ?? "string" : Wt(r)?.valueType ?? "string" : "number";
}
function Bi(e, t, n) {
	let r = e?.states[t];
	return !r || dt(n ? n.reduce((e, t) => typeof e == "object" && e ? e[t] : void 0, r.attributes) : r.state);
}
function Vi(e) {
	let t = typeof e.unit == "string" && e.unit.trim() !== "", n = typeof e.scaleMin == "number" && Number.isFinite(e.scaleMin) || typeof e.scaleMax == "number" && Number.isFinite(e.scaleMax);
	return t || n;
}
function Hi(e, t, n, r) {
	if (r) return r;
	if (n) return Ri(n);
	let i = e?.states[t]?.attributes.friendly_name;
	return typeof i == "string" && i !== "" ? i : t;
}
function Ui(e, t, n, r, i) {
	if (r !== void 0) return r || void 0;
	if (n) return wi(n, i);
	let a = e?.states[t]?.attributes.unit_of_measurement;
	return typeof a == "string" && a !== "" ? a : void 0;
}
function Wi(e, t, n, r) {
	return n ? `group:${n}` : r === "number" && t ? `unit:${t}` : `series:${e}`;
}
function Gi(e, t) {
	let n = t?.length === 1 ? t[0] : void 0;
	return e.startsWith("climate.") && (n === "current_temperature" || n === "temperature");
}
function Ki(e) {
	return Gi(e.entity, e.attribute);
}
function qi(e, t, n, r, i, a) {
	let o = Mi(e.attribute), s = Li(e.entity, o), c = zi(n, e.entity, o), l = Bi(n, e.entity, o) && Vi(e) ? "number" : c, u = Ui(n, e.entity, o, e.unit, r), d = e.group ?? e.scaleGroup ?? (Gi(e.entity, o) ? "temperature" : void 0);
	return {
		id: s,
		entity: e.entity,
		attribute: o,
		forced: e.forced ?? !0,
		label: Hi(n, e.entity, o, e.label),
		color: e.color ?? On(t),
		unit: u,
		decimals: ii(e.decimals),
		multiplier: mt(e.multiplier),
		scaleGroupKey: Wi(s, u, d, l),
		scaleMode: e.scaleMode ?? "auto",
		scaleMin: e.scaleMin,
		scaleMax: e.scaleMax,
		scalePreference: Ii(e.scalePreference),
		lineMode: Ni(e.lineMode ?? i),
		lineWidth: Pi(e.lineWidth ?? a),
		showPoints: e.showPoints === !0,
		pointRadius: Fi(e.pointRadius),
		valueType: l
	};
}
function Ji(e, t, n, r, i) {
	let a = n?.states[e];
	if (!a) {
		let n = `state:${e}`;
		return {
			id: n,
			entity: e,
			forced: !0,
			label: e,
			color: On(t),
			scaleGroupKey: `series:${n}`,
			scaleMode: "auto",
			scalePreference: "auto",
			lineMode: Ni(r),
			lineWidth: Pi(i),
			showPoints: !1,
			pointRadius: Oi,
			valueType: "number"
		};
	}
	let o = Wt(a);
	if (o) return {
		id: o.id,
		entity: e,
		forced: !0,
		label: o.label,
		color: On(t),
		unit: o.unit,
		scaleGroupKey: Wi(o.id, o.unit, void 0, o.valueType),
		scaleMode: "auto",
		scalePreference: "auto",
		lineMode: Ni(r),
		lineWidth: Pi(i),
		showPoints: !1,
		pointRadius: Oi,
		valueType: o.valueType
	};
}
function Yi(e, t) {
	let n = t?.states[e]?.attributes, r = n?.temperature_unit;
	if (typeof r == "string" && r !== "") return r;
	let i = n?.unit_of_measurement;
	if (typeof i == "string" && i !== "") return i;
	let a = t?.config?.unit_system?.temperature;
	return typeof a == "string" && a !== "" ? a : void 0;
}
function Xi(e, t, n) {
	if (e.attribute || !e.entity.startsWith("climate.") || !n?.states[e.entity]) return [e];
	let r = Yi(e.entity, n), i = e.scaleGroupKey.startsWith("group:") ? e.scaleGroupKey.slice(6) : void 0;
	return [e, ...ki.map((a) => {
		let o = [a], s = Li(e.entity, o), c = zi(n, e.entity, o), l = wn[a] ?? On(t()), u = a === "current_temperature" || a === "temperature" ? r : void 0, d = a === "hvac_action" ? void 0 : i ?? "temperature";
		return {
			id: s,
			entity: e.entity,
			attribute: o,
			forced: e.forced,
			label: a,
			color: l,
			unit: u,
			scaleGroupKey: Wi(s, u, d, c),
			scaleMode: "auto",
			scalePreference: e.scalePreference,
			lineMode: e.lineMode,
			lineWidth: e.lineWidth,
			showPoints: e.showPoints,
			pointRadius: e.pointRadius,
			valueType: c
		};
	})];
}
function Zi(e) {
	return e.find((e) => e.scaleGroupKey === "group:temperature" && e.unit && L(e.unit))?.unit ?? e.find((e) => e.unit && L(e.unit))?.unit;
}
function Qi(e) {
	let t = Zi(e), n = e.some((e) => e.scaleGroupKey === "group:temperature");
	return e.map((e) => {
		let r = Ci(e.unit), i = Ki(e), a = t && (r || In(e.unit, t) || e.unit === void 0 && i) ? t : e.unit, o = e.scaleGroupKey;
		if (a && o.startsWith("unit:")) {
			let e = o.slice(5);
			(r && e === "temperature" || In(e, a)) && (o = `unit:${a}`);
		}
		return n && e.valueType === "number" && a && L(a) && o.startsWith("unit:") && !Ai(e) && (o = "group:temperature"), a !== e.unit || o !== e.scaleGroupKey ? {
			...e,
			unit: a,
			scaleGroupKey: o
		} : e;
	});
}
function $i(e) {
	let { config: t, hass: n } = e, r = e.attributeUnits ?? t?.attributeUnits, i = t?.endDate ?? e.endDate ?? /* @__PURE__ */ new Date(), a = t?.hours ?? e.hours ?? Ei, o = t?.startDate ?? e.startDate ?? /* @__PURE__ */ new Date(i.getTime() - a * 36e5), s = t?.lineMode ?? e.lineMode, c = t?.lineWidth ?? e.lineWidth, l;
	l = t?.series && t.series.length > 0 ? t.series.map((e, t) => qi(e, t, n, r, s, c)) : (t?.defaultEntities ?? e.entities ?? []).map((e, t) => Ji(e, t, n, s, c)).filter((e) => e !== void 0);
	let u = l.length;
	return l = l.flatMap((e) => Xi(e, () => u++, n)), l = Qi(l), {
		startDate: ji(o),
		endDate: ji(i),
		showDatePicker: t?.showDatePicker ?? e.showDatePicker ?? !1,
		showEntityPicker: t?.showEntityPicker ?? e.showEntityPicker ?? !1,
		showLegend: t?.showLegend ?? e.showLegend ?? !0,
		showTooltip: t?.showTooltip ?? e.showTooltip ?? !0,
		showGrid: t?.showGrid ?? e.showGrid ?? !0,
		showScale: t?.showScale ?? e.showScale ?? !0,
		autoScaleSplit: t?.autoScaleSplit ?? e.autoScaleSplit ?? !0,
		width: t?.width ?? e.width ?? "100%",
		height: t?.height ?? e.height,
		backgroundColor: t?.backgroundColor ?? e.backgroundColor,
		title: t?.title ?? e.title,
		titleFontFamily: t?.titleFontFamily ?? e.titleFontFamily,
		titleFontSize: t?.titleFontSize ?? e.titleFontSize,
		titleColor: t?.titleColor ?? e.titleColor,
		language: e.language ?? n?.locale?.language ?? n?.language,
		series: l,
		disableClimateOverlay: t?.disableClimateOverlay ?? !1
	};
}
var ea = {
	loading: "ui.common.loading",
	empty: "ui.components.history_charts.no_history_found",
	error: "ui.components.history_charts.error",
	add_target: "ui.components.target-picker.add_target",
	attributes: "ui.dialogs.more_info_control.attributes",
	back: "ui.common.back",
	done: "ui.common.done",
	search_entity: "ui.components.entity.entity-picker.search"
}, ta = {
	en: {
		decimals: "Decimals",
		select_attributes: "Select attributes",
		no_series: "No series configured",
		no_entity_selected: "No entity selected",
		error_timeout: "The request timed out. Please try again.",
		tools: "Tools",
		view_range: "View range",
		reset_zoom: "Reset zoom",
		line_mode: "Display mode",
		mode_stair: "Stair",
		mode_line: "Line",
		mode_column: "Columns",
		export_data: "Export",
		import_data: "Import",
		done: "Done",
		search_entity: "Search entity",
		search_attributes: "Search attributes",
		attribute_unit: "Unit",
		attribute_unit_placeholder: "Auto",
		group: "Group",
		group_placeholder: "Default",
		no_matching_attributes: "No matching attributes",
		attribute_results_limited: "Showing first 50 matches"
	},
	fr: {
		decimals: "Décimales",
		select_attributes: "Sélectionner les attributs",
		no_series: "Aucune série configurée",
		no_entity_selected: "Aucune entité sélectionnée",
		error_timeout: "La requête a expiré. Veuillez réessayer.",
		tools: "Outils",
		view_range: "Plage affichée",
		reset_zoom: "Réinitialiser le zoom",
		line_mode: "Mode d'affichage",
		mode_stair: "Escalier",
		mode_line: "Ligne",
		mode_column: "Colonnes",
		export_data: "Exporter",
		import_data: "Importer",
		done: "Terminé",
		search_entity: "Rechercher une entité",
		search_attributes: "Rechercher des attributs",
		attribute_unit: "Unité",
		attribute_unit_placeholder: "Auto",
		group: "Groupe",
		group_placeholder: "Défaut",
		no_matching_attributes: "Aucun attribut correspondant",
		attribute_results_limited: "50 premiers résultats affichés"
	},
	cs: {
		decimals: "Desetinná místa",
		select_attributes: "Vybrat atributy",
		no_series: "Není nakonfigurována žádná série",
		no_entity_selected: "Nebyla vybrána žádná entita",
		error_timeout: "Požadavek vypršel. Zkuste to prosím znovu.",
		tools: "Nástroje",
		view_range: "Rozsah zobrazení",
		reset_zoom: "Obnovit přiblížení",
		line_mode: "Režim zobrazení",
		mode_stair: "Schody",
		mode_line: "Čára",
		mode_column: "Sloupce",
		export_data: "Exportovat",
		import_data: "Importovat",
		search_attributes: "Hledat atributy",
		no_matching_attributes: "Žádné odpovídající atributy",
		attribute_results_limited: "Zobrazuje se prvních 50 shod"
	},
	de: {
		decimals: "Dezimalstellen",
		select_attributes: "Attribute auswählen",
		no_series: "Keine Serie konfiguriert",
		no_entity_selected: "Keine Entität ausgewählt",
		error_timeout: "Die Anfrage ist abgelaufen. Bitte erneut versuchen.",
		tools: "Werkzeuge",
		view_range: "Anzeigebereich",
		reset_zoom: "Zoom zurücksetzen",
		line_mode: "Anzeigemodus",
		mode_stair: "Stufen",
		mode_line: "Linie",
		mode_column: "Spalten",
		export_data: "Exportieren",
		import_data: "Importieren",
		done: "Fertig",
		search_entity: "Entität suchen",
		search_attributes: "Attribute suchen",
		attribute_unit: "Einheit",
		attribute_unit_placeholder: "Auto",
		group: "Gruppe",
		group_placeholder: "Standard",
		no_matching_attributes: "Keine passenden Attribute",
		attribute_results_limited: "Die ersten 50 Treffer werden angezeigt"
	},
	el: {
		decimals: "Δεκαδικά ψηφία",
		select_attributes: "Επιλογή χαρακτηριστικών",
		no_series: "Δεν έχει ρυθμιστεί σειρά",
		no_entity_selected: "Δεν έχει επιλεγεί οντότητα",
		error_timeout: "Το αίτημα έληξε χρονικά. Παρακαλώ δοκιμάστε ξανά.",
		tools: "Εργαλεία",
		view_range: "Εύρος προβολής",
		reset_zoom: "Επαναφορά ζουμ",
		line_mode: "Λειτουργία εμφάνισης",
		mode_stair: "Σκάλα",
		mode_line: "Γραμμή",
		mode_column: "Στήλες",
		export_data: "Εξαγωγή",
		import_data: "Εισαγωγή",
		done: "Τέλος",
		search_entity: "Αναζήτηση οντότητας",
		search_attributes: "Αναζήτηση χαρακτηριστικών",
		attribute_unit: "Μονάδα",
		attribute_unit_placeholder: "Αυτόματο",
		group: "Ομάδα",
		group_placeholder: "Προεπιλογή",
		no_matching_attributes: "Δεν βρέθηκαν χαρακτηριστικά",
		attribute_results_limited: "Εμφανίζονται οι πρώτες 50 αντιστοιχίες"
	},
	it: {
		decimals: "Decimali",
		select_attributes: "Seleziona attributi",
		no_series: "Nessuna serie configurata",
		no_entity_selected: "Nessuna entità selezionata",
		error_timeout: "La richiesta è scaduta. Riprova.",
		tools: "Strumenti",
		view_range: "Intervallo visualizzato",
		reset_zoom: "Reimposta zoom",
		line_mode: "Modalità di visualizzazione",
		mode_stair: "Gradini",
		mode_line: "Linea",
		mode_column: "Colonne",
		export_data: "Esporta",
		import_data: "Importa",
		done: "Fatto",
		search_entity: "Cerca entità",
		search_attributes: "Cerca attributi",
		attribute_unit: "Unità",
		attribute_unit_placeholder: "Auto",
		group: "Gruppo",
		group_placeholder: "Predefinito",
		no_matching_attributes: "Nessun attributo corrispondente",
		attribute_results_limited: "Mostrate le prime 50 corrispondenze"
	},
	pl: {
		decimals: "Miejsca dziesiętne",
		select_attributes: "Wybierz atrybuty",
		no_series: "Nie skonfigurowano serii",
		no_entity_selected: "Nie wybrano encji",
		error_timeout: "Upłynął limit czasu żądania. Spróbuj ponownie.",
		tools: "Narzędzia",
		view_range: "Zakres widoku",
		reset_zoom: "Resetuj powiększenie",
		line_mode: "Tryb wyświetlania",
		mode_stair: "Schodkowy",
		mode_line: "Linia",
		mode_column: "Kolumny",
		export_data: "Eksportuj",
		import_data: "Importuj",
		done: "Gotowe",
		search_entity: "Wyszukaj encję",
		search_attributes: "Szukaj atrybutów",
		attribute_unit: "Jednostka",
		attribute_unit_placeholder: "Auto",
		group: "Grupa",
		group_placeholder: "Domyślny",
		no_matching_attributes: "Brak pasujących atrybutów",
		attribute_results_limited: "Pokazano pierwsze 50 wyników"
	},
	ru: {
		decimals: "Знаки после запятой",
		select_attributes: "Выбрать атрибуты",
		no_series: "Серии не настроены",
		no_entity_selected: "Сущность не выбрана",
		error_timeout: "Время ожидания запроса истекло. Повторите попытку.",
		tools: "Инструменты",
		view_range: "Диапазон просмотра",
		reset_zoom: "Сбросить масштаб",
		line_mode: "Режим отображения",
		mode_stair: "Ступени",
		mode_line: "Линия",
		mode_column: "Столбцы",
		export_data: "Экспорт",
		import_data: "Импорт",
		done: "Готово",
		search_entity: "Поиск сущности",
		search_attributes: "Поиск атрибутов",
		attribute_unit: "Единица",
		attribute_unit_placeholder: "Авто",
		group: "Группа",
		group_placeholder: "По умолчанию",
		no_matching_attributes: "Подходящие атрибуты не найдены",
		attribute_results_limited: "Показаны первые 50 совпадений"
	},
	sk: {
		decimals: "Desatinné miesta",
		select_attributes: "Vybrať atribúty",
		no_series: "Nie je nakonfigurovaná žiadna séria",
		no_entity_selected: "Nie je vybraná žiadna entita",
		error_timeout: "Časový limit požiadavky vypršal. Skúste to znova.",
		tools: "Nástroje",
		view_range: "Rozsah zobrazenia",
		reset_zoom: "Obnoviť priblíženie",
		line_mode: "Režim zobrazenia",
		mode_stair: "Schody",
		mode_line: "Čiara",
		mode_column: "Stĺpce",
		export_data: "Exportovať",
		import_data: "Importovať",
		done: "Hotovo",
		search_entity: "Hľadať entitu",
		search_attributes: "Hľadať atribúty",
		attribute_unit: "Jednotka",
		attribute_unit_placeholder: "Auto",
		group: "Skupina",
		group_placeholder: "Predvolené",
		no_matching_attributes: "Žiadne zodpovedajúce atribúty",
		attribute_results_limited: "Zobrazuje sa prvých 50 zhôd"
	}
};
function H(e, t) {
	let n = ea[t];
	if (n && e?.localize) {
		let t = e.localize(n);
		if (t) return t;
	}
	return ta[e?.locale?.language?.split("-")[0] ?? e?.language?.split("-")[0] ?? "en"]?.[t] ?? ta.en?.[t] ?? t;
}
var na = o`
  :host {
    display: flex;
    flex-direction: column;
    container-type: inline-size;
    isolation: isolate;
    min-height: var(--better-history-min-height, 360px);
    font-family: var(--better-history-font-family, inherit);
    user-select: none;
    -webkit-user-select: none;
  }

  .root {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    user-select: none;
    -webkit-user-select: none;
  }

  .chart-layout {
    flex: 1;
    min-height: 0;
    min-width: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr);
  }

  .chart-layout > .chart-area {
    grid-row: 1;
    grid-column: 1;
    min-height: 0;
    min-width: 0;
  }

  .surface-header {
    grid-row: 1;
    grid-column: 1;
    z-index: 3;
    align-self: start;
    pointer-events: none;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin: 0 calc(40 / 720 * 100%) 0;
    padding: 7px 8px;
    background: color-mix(in srgb, var(--better-history-bg, var(--card-background-color, #1e1e2e)) 95%, var(--primary-text-color, #fff) 5%);
    border: 1px solid var(--better-history-border-color, var(--divider-color, #444));
    border-radius: var(--better-history-radius, 8px);
    box-sizing: border-box;
  }

  .surface-header > * {
    pointer-events: auto;
  }

  .surface-header:empty {
    display: none;
  }

  .surface-header .controls-bar,
  .surface-header .tools-panel {
    margin: 0;
  }

  .surface-header .tools-panel {
    position: static;
    top: auto;
    z-index: auto;
    background: none;
    border: 0;
    border-radius: 0;
    padding: 0;
  }

  .graph-title {
    margin: 0 0 8px;
    color: var(--better-history-title-color, var(--primary-text-color, inherit));
    font-family: var(--better-history-title-font-family, inherit);
    font-size: var(--better-history-title-font-size, var(--ha-font-size-xl, 20px));
    font-weight: 500;
    line-height: 1.25;
  }

  .chart-area {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  .chart-surface {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: safe center;
    position: relative;
    overflow-y: var(--better-history-surface-overflow-y, auto);
    padding: 16px;
    padding-top: var(--better-history-surface-header-offset, 16px);
    flex: 1;
    min-height: 0;
  }

  svg {
    width: 100%;
    display: block;
    touch-action: pan-y;
  }

  .axis {
    stroke: var(--better-history-border-color, var(--divider-color, #444));
    stroke-width: 1;
  }

  .axis.tick {
    stroke-width: 1;
  }

  .grid-line {
    stroke: var(--better-history-border-color, var(--divider-color, #444));
    stroke-width: 1;
    opacity: 0.45;
    vector-effect: non-scaling-stroke;
  }

  .x-axis-label {
    position: absolute;
    font-size: 11px;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    font-family: inherit;
    white-space: nowrap;
    pointer-events: none;
    transform: translateX(-50%);
    box-sizing: border-box;
    line-height: 1;
  }

  .x-axis-label--bold {
    font-weight: 600;
    color: var(--better-history-text-color, var(--primary-text-color, #fff));
  }

  .graph-separator {
    stroke: var(--better-history-border-color, var(--divider-color, #444));
    stroke-width: 1.2;
    stroke-dasharray: 3 5;
    opacity: 0.64;
  }

  .line {
    fill: none;
    stroke-width: var(--better-history-line-width, 2.5);
    stroke-linecap: round;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }

  .point-markers {
    fill: none;
    stroke-width: var(--better-history-point-diameter, 5);
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
    pointer-events: none;
  }

  .column {
    opacity: 0.62;
    vector-effect: non-scaling-stroke;
  }

  .segment {
    opacity: 0.7;
  }

  .segment-border {
    stroke-width: 1.5;
    stroke-opacity: 0.6;
    vector-effect: non-scaling-stroke;
  }

  .climate-heating-area {
    fill: var(--better-history-accent-color, var(--accent-color, #ff9800));
    opacity: 0.22;
  }

  .y-axis-label {
    position: absolute;
    font-size: 11px;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    transform: translateY(-50%);
    white-space: nowrap;
    pointer-events: none;
    box-sizing: border-box;
    line-height: 1;
    z-index: 1;
  }

  .y-axis-label--left,
  .y-axis-label--right {
    width: 100%;
  }

  .y-axis-label--left {
    right: 0;
    padding-right: var(--axis-label-gap);
    text-align: right;
  }

  .y-axis-label--right {
    left: 0;
    padding-left: var(--axis-label-gap);
    text-align: left;
  }

  .tooltip-axis-pointer {
    position: absolute;
    top: 0;
    width: 0;
    border-left: 1px dashed var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4)));
    opacity: 0.9;
    pointer-events: none;
    transform: translateX(-0.5px);
    z-index: 2;
  }

  .chart-graphs {
    display: flex;
    flex-direction: column;
    gap: 0;
    position: relative;
    contain: layout;
  }

  .graph-section {
    display: flex;
    flex-direction: column;
  }

  .graph-row {
    --axis-label-gap: 5px;
    display: grid;
    grid-template-columns: var(--axis-left-gutter, 0px) minmax(0, 1fr) var(--axis-right-gutter, 0px);
    min-width: 0;
  }

  .axis-labels {
    min-width: 0;
    position: relative;
  }

  .axis-color-dots {
    position: absolute;
    display: flex;
    gap: 0;
    min-width: 20px;
    min-height: 24px;
    align-items: center;
    padding: 12px 14px;
    border-radius: 14px;
    pointer-events: auto;
    z-index: 2;
  }

  .axis-color-dots--left {
    right: calc(var(--axis-label-gap) * -1 - 14px);
    justify-content: flex-end;
  }

  .axis-color-dots--right {
    left: calc(var(--axis-label-gap) * -1 - 14px);
    justify-content: flex-start;
  }

  .axis-color-dot-hit {
    position: relative;
    display: inline-flex;
    width: 10px;
    height: 24px;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    flex: 0 0 auto;
  }

  .axis-color-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--better-history-bg, var(--card-background-color, #1e1e2e)) 70%, transparent);
    transition: transform 120ms ease, box-shadow 120ms ease, opacity 120ms ease;
  }

  .axis-color-dot-hit[draggable="true"] {
    cursor: grab;
    touch-action: none;
    -webkit-touch-callout: none;
  }

  .axis-color-dot-hit[draggable="true"]:hover .axis-color-dot {
    transform: scale(1.85);
    box-shadow:
      0 0 0 1px color-mix(in srgb, var(--better-history-bg, var(--card-background-color, #1e1e2e)) 70%, transparent),
      0 0 0 4px color-mix(in srgb, currentColor 14%, transparent);
  }

  .axis-color-dot-hit[draggable="false"] {
    cursor: default;
  }

  .axis-color-dot-hit[dragging] {
    cursor: grabbing;
    opacity: 0.65;
  }

  .axis-color-dot-hit[dragging] .axis-color-dot {
    transform: scale(1.85);
  }

  .axis-drop-preview {
    display: inline-flex;
    width: 7px;
    height: 7px;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    flex: 0 0 auto;
    pointer-events: none;
    animation: axis-drop-preview-in 120ms ease-out;
  }

  .axis-drop-preview .axis-color-dot {
    opacity: 0.95;
  }

  @keyframes axis-drop-preview-in {
    from {
      opacity: 0;
      transform: translateX(var(--axis-drop-preview-offset, 0)) scale(0.75);
    }
    to {
      opacity: 1;
      transform: translateX(0) scale(1);
    }
  }

  .axis-color-dots--left {
    --axis-drop-preview-offset: 6px;
  }

  .axis-color-dots--right {
    --axis-drop-preview-offset: -6px;
  }

  .axis-touch-drag-preview {
    display: none;
    position: fixed;
    pointer-events: none;
    z-index: 200;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    transform: translate(-50%, -50%);
    box-shadow:
      0 0 0 2px color-mix(in srgb, var(--better-history-bg, var(--card-background-color, #1e1e2e)) 80%, transparent),
      0 2px 8px rgb(0 0 0 / 30%);
  }

  @media (pointer: coarse) {
    .axis-color-dots {
      gap: 0;
      padding-inline: 18px;
    }

    .axis-color-dot-hit {
      width: 12px;
      height: 24px;
    }

    .axis-color-dot {
      width: 9px;
      height: 9px;
    }
  }

  .graph-canvas {
    min-width: 0;
    position: relative;
    overflow: hidden;
    touch-action: pan-y;
  }

  .chart-graphs[zoomed] .graph-canvas {
    cursor: grab;
  }

  .graph-canvas[graph-dragging] {
    cursor: grabbing;
  }

  .graph-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin: 3px calc(40 / 720 * 100%) 0;
    padding: 0 6px 8px 6px;
    font-size: 12px;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    box-sizing: border-box;
  }

  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    border: 0;
    background: transparent;
    color: inherit;
    padding: 0;
    font: inherit;
    cursor: pointer;
  }

  .legend-item[hidden-series] {
    opacity: 0.38;
  }

  .swatch {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    flex: 0 0 auto;
    box-sizing: border-box;
  }

  .legend-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 160px;
  }

  .tooltip {
    position: absolute;
    z-index: 2;
    min-width: 170px;
    width: max-content;
    max-width: min(300px, calc(100% - 16px));
    padding: 8px;
    border-radius: var(--better-history-radius, 8px);
    background: color-mix(in srgb, var(--better-history-bg, var(--card-background-color, #1e1e2e)) 88%, #000 12%);
    border: 1px solid var(--better-history-border-color, var(--divider-color, #444));
    box-shadow: 0 8px 20px rgb(0 0 0 / 28%);
    color: var(--better-history-text-color, var(--primary-text-color, #fff));
    font-size: 12px;
    pointer-events: none;
    box-sizing: border-box;
    transition: left 90ms ease-out, top 90ms ease-out;
    will-change: left, top, transform;
  }

  /* Beside the cursor the tooltip may switch sides; sliding across the cursor would look broken. */
  .tooltip[data-placement="left"],
  .tooltip[data-placement="right"] {
    transition: top 90ms ease-out;
  }

  .tooltip-time {
    margin-bottom: 6px;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    font-size: 11px;
  }

  .tooltip-row {
    display: grid;
    grid-template-columns: 8px minmax(0, 1fr) auto;
    align-items: center;
    gap: 6px;
    margin-top: 3px;
  }

  /* Touch tooltips show colored dots and values only, so they stay narrow. */
  .tooltip[data-touch] {
    min-width: 0;
  }

  .tooltip[data-touch] .tooltip-row {
    grid-template-columns: 8px auto;
  }

  .tooltip-label {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .tooltip-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  .empty,
  .error {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    padding: 20px;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    text-align: center;
    font-size: 13px;
    box-sizing: border-box;
  }

  .error {
    color: #ff6b6b;
  }

  .controls-bar {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin: 0 calc(40 / 720 * 100%) 8px;
    box-sizing: border-box;
  }

  .controls-bar:empty {
    display: none;
  }

  .tool-icon-button,
  .mode-button,
  .tool-action-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--better-history-border-color, var(--divider-color, #444));
    background: transparent;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    cursor: pointer;
    box-sizing: border-box;
    font: inherit;
  }

  .mode-button[active] {
    color: var(--better-history-text-color, var(--primary-text-color, #fff));
    background: color-mix(in srgb, var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4))) 18%, transparent);
    border-color: var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4)));
  }

  .tool-icon-button ha-icon,
  .mode-button ha-icon,
  .tool-action-button ha-icon {
    --mdc-icon-size: 18px;
  }

  .tools-panel {
    display: block;
    margin: 0 calc(40 / 720 * 100%) 8px;
    padding: 7px 8px;
    position: sticky;
    top: 0;
    z-index: 4;
    border: 1px solid var(--better-history-border-color, var(--divider-color, #444));
    border-radius: var(--better-history-radius, 8px);
    background: color-mix(in srgb, var(--better-history-bg, var(--card-background-color, #1e1e2e)) 96%, var(--primary-text-color, #fff) 4%);
    box-sizing: border-box;
  }

  .tool-range {
    min-width: 0;
  }

  .tool-range-row,
  .tool-actions,
  .range-values {
    display: flex;
    align-items: center;
  }

  .tool-range-row {
    gap: 8px;
  }

  .tool-range-control {
    flex: 1 1 auto;
    min-width: 120px;
  }

  .tool-label {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    color: var(--better-history-text-color, var(--primary-text-color, #fff));
    font-size: 11px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .tool-label ha-icon {
    --mdc-icon-size: 16px;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
  }

  .tool-icon-button {
    width: 24px;
    height: 24px;
    border-radius: var(--better-history-radius, 8px);
  }

  .range-values {
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 0;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    font-size: 10px;
  }

  .range-slider-stack {
    position: relative;
    height: 34px;
    display: flex;
    align-items: center;
    padding: 0 2px;
    cursor: ew-resize;
    touch-action: none;
  }

  .range-slider-stack::before {
    content: "";
    position: absolute;
    left: 2px;
    right: 2px;
    top: 50%;
    height: 3px;
    border-radius: 999px;
    background:
      linear-gradient(
        90deg,
        transparent,
        color-mix(in srgb, var(--better-history-border-color, var(--divider-color, #444)) 72%, transparent) 12%,
        color-mix(in srgb, var(--better-history-border-color, var(--divider-color, #444)) 72%, transparent) 88%,
        transparent
      );
    transform: translateY(-50%);
    box-shadow: inset 0 1px 1px rgb(0 0 0 / 14%);
  }

  .range-selection {
    position: absolute;
    top: 50%;
    height: 12px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4))) 16%, transparent);
    transform: translateY(-50%);
    pointer-events: none;
    box-shadow: 0 0 8px color-mix(in srgb, var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4))) 26%, transparent);
    z-index: 1;
  }

  .range-selection,
  .range-selection-hit {
    min-width: 0;
  }

  .range-selection::before,
  .range-selection-hit::before {
    content: "";
    position: absolute;
    left: 6px;
    right: 6px;
    top: 50%;
    height: 2px;
    border-radius: inherit;
    background: color-mix(in srgb, var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4))) 82%, var(--primary-text-color, #fff) 18%);
    transform: translateY(-50%);
  }

  .range-selection-hit {
    position: absolute;
    left: 2px;
    right: 2px;
    top: 0;
    bottom: 0;
    min-width: 18px;
    border-radius: 999px;
    background: transparent;
    cursor: grab;
    pointer-events: none;
    touch-action: none;
    z-index: 1;
  }

  .range-selection-hit::before {
    display: none;
  }

  .range-selection-hit[dragging] {
    cursor: grabbing;
  }

  .range-slider {
    position: absolute;
    inset: 0;
    width: 100%;
    margin: 0;
    appearance: none;
    background: transparent;
    cursor: ew-resize;
    pointer-events: none;
    z-index: 2;
  }

  .range-slider::-webkit-slider-runnable-track {
    height: 34px;
    background: transparent;
  }

  .range-slider::-moz-range-track {
    height: 34px;
    background: transparent;
  }

  .range-slider::-webkit-slider-thumb {
    appearance: none;
    width: 12px;
    height: 18px;
    margin-top: 3px;
    border: 0;
    border-radius: 999px;
    background: color-mix(in srgb, var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4))) 86%, var(--primary-text-color, #fff) 14%);
    box-shadow:
      0 0 0 2px color-mix(in srgb, var(--better-history-bg, var(--card-background-color, #1e1e2e)) 88%, transparent),
      0 1px 4px rgb(0 0 0 / 18%);
    pointer-events: none;
  }

  .range-slider::-moz-range-thumb {
    width: 12px;
    height: 18px;
    border: 0;
    border-radius: 999px;
    background: color-mix(in srgb, var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4))) 86%, var(--primary-text-color, #fff) 14%);
    box-shadow:
      0 0 0 2px color-mix(in srgb, var(--better-history-bg, var(--card-background-color, #1e1e2e)) 88%, transparent),
      0 1px 4px rgb(0 0 0 / 18%);
    pointer-events: none;
  }

  .range-slider:focus-visible::-webkit-slider-thumb {
    outline: 1px solid var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4)));
    outline-offset: 3px;
  }

  .range-slider:focus-visible::-moz-range-thumb {
    outline: 1px solid var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4)));
    outline-offset: 3px;
  }

  .tool-actions {
    justify-content: flex-end;
    gap: 6px;
    min-width: 0;
  }

  .mode-switch {
    display: inline-flex;
    overflow: hidden;
    border-radius: var(--better-history-radius, 8px);
    border: 1px solid var(--better-history-border-color, var(--divider-color, #444));
  }

  .mode-button {
    width: 30px;
    height: 30px;
    border: 0;
    border-right: 1px solid var(--better-history-border-color, var(--divider-color, #444));
    transition: background-color 120ms ease;
  }

  .mode-button:last-child {
    border-right: 0;
  }

  .tool-action-button {
    width: 32px;
    height: 32px;
    padding: 0;
    border-radius: var(--better-history-radius, 8px);
    color: var(--better-history-text-color, var(--primary-text-color, #fff));
    font-size: 12px;
    transition: background-color 120ms ease;
  }

  .mode-button:hover,
  .tool-action-button:not(:disabled):hover {
    background: color-mix(in srgb, var(--primary-color, #03a9f4) 12%, transparent);
  }

  .tool-reset-button {
    flex: 0 0 auto;
  }

  .tool-action-button:disabled {
    cursor: not-allowed;
    opacity: 0.42;
    color: var(--better-history-muted-color, var(--disabled-text-color, var(--secondary-text-color, #888)));
    background: color-mix(in srgb, var(--better-history-muted-color, var(--secondary-text-color, #888)) 12%, transparent);
    border-color: color-mix(in srgb, var(--better-history-muted-color, var(--divider-color, #444)) 55%, transparent);
  }

  @container (max-width: 360px) {
    .tool-range-row {
      flex-wrap: wrap;
    }

    .tool-range-control {
      flex: 1 1 0;
      min-width: 0;
    }

    .tool-actions {
      flex: 1 1 100%;
    }

    .tool-actions {
      justify-content: flex-end;
    }
  }

  @container (max-width: 560px) {
    .surface-header {
      margin-left: 0;
      margin-right: 0;
    }

    .date-picker-wrapper,
    .entity-picker {
      flex-basis: 100%;
      width: 100%;
    }

    .entity-add-trigger {
      width: fit-content;
      max-width: 100%;
    }
  }

  @media (max-width: 700px) {
    .surface-header {
      margin-left: 0;
      margin-right: 0;
    }
  }

  @media (hover: none) and (pointer: coarse) {
    .controls-bar {
      flex-direction: column;
      align-items: stretch;
    }

    .tools-panel {
      grid-template-columns: 1fr;
      padding: 8px;
    }

    .tool-actions {
      flex: 1 1 100%;
      justify-content: flex-end;
    }

    .tool-range-row {
      flex-wrap: wrap;
    }

    .tool-range-control {
      flex: 1 1 0;
      min-width: 0;
    }

    .range-slider-stack,
    .range-slider::-webkit-slider-runnable-track,
    .range-slider::-moz-range-track {
      height: 44px;
    }

    .range-selection {
      height: 18px;
    }

    .range-selection-hit {
      min-width: 44px;
    }

    .range-slider::-webkit-slider-thumb {
      width: 14px;
      height: 22px;
      margin-top: 4px;
    }

    .range-slider::-moz-range-thumb {
      width: 14px;
      height: 22px;
    }

    .date-picker-wrapper {
      width: 100%;
      max-width: 100%;
    }

    .date-picker-wrapper ha-date-range-picker {
      width: 100%;
    }
  }

  .date-picker-wrapper {
    flex: 0 1 auto;
    width: fit-content;
    max-width: 100%;
    min-width: 0;
    overflow: visible;
  }

  .date-picker-wrapper ha-date-range-picker {
    display: block;
  }

  .entity-picker {
    position: relative;
    flex: 1 1 0;
    width: 100%;
    min-width: 0;
    max-width: 100%;
    display: block;
  }

  @container (max-width: 560px) {
    .entity-picker {
      flex: 0 1 auto;
      width: 100%;
    }
  }

  @media (hover: none) and (pointer: coarse) {
    .entity-picker {
      flex: 0 1 auto;
      width: 100%;
    }
  }

  .entity-picker-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
    width: 100%;
    max-width: 100%;
  }

  .entity-picker-row--native {
    display: block;
  }

  .entity-picker-row--native .target-chip-row {
    margin-top: 6px;
  }

  .source-chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    align-items: center;
    width: 100%;
    max-width: 100%;
  }

  .entity-trigger {
    flex: 0 0 auto;
    max-width: 100%;
    width: fit-content;
  }

  .target-picker {
    display: block;
    width: 100%;
    max-width: 100%;
    --ha-generic-picker-max-width: 400px;
  }

  .target-picker-done {
    display: block;
    margin: 8px 0 0 auto;
    padding: 7px 16px;
    border: 0;
    border-radius: var(--ha-button-border-radius, 18px);
    background: var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
    font: inherit;
    cursor: pointer;
  }

  .target-picker-done:hover {
    background: var(--primary-color, #03a9f4);
    filter: brightness(0.94);
  }

  .entity-add-trigger {
    width: fit-content;
  }

  .entity-add-trigger ha-icon {
    --mdc-icon-size: 20px;
  }

  .history-loading-indicator {
    position: absolute;
    top: 16px;
    right: 8px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 24px;
    padding: 0 8px;
    border: 1px solid var(--better-history-border-color, var(--divider-color, #444));
    border-radius: 999px;
    background: color-mix(in srgb, var(--better-history-bg, var(--card-background-color, #1e1e2e)) 88%, var(--primary-color, #03a9f4) 12%);
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    box-shadow: 0 2px 8px rgb(0 0 0 / 14%);
    font-size: 11px;
    line-height: 1;
    pointer-events: none;
    transform: translateY(-50%);
    z-index: 1;
  }

  .history-loading-spinner {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    border: 2px solid color-mix(in srgb, var(--better-history-muted-color, var(--secondary-text-color, #888)) 28%, transparent);
    border-top-color: var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4)));
    box-sizing: border-box;
    animation: better-history-spin 850ms linear infinite;
  }

  @keyframes better-history-spin {
    to {
      transform: rotate(360deg);
    }
  }

  .entity-menu,
  .entity-select-menu {
    position: fixed;
    top: -9999px;
    left: -9999px;
    display: none;
    width: min(420px, calc(100vw - 48px));
    max-height: 420px;
    padding: 12px;
    overflow: hidden;
    border: var(--wa-panel-border-width, 1px) var(--wa-panel-border-style, solid) var(--wa-color-surface-border, var(--divider-color, rgba(0, 0, 0, 0.12)));
    border-radius: var(--wa-panel-border-radius, var(--ha-dialog-border-radius, var(--ha-border-radius-3xl, 24px)));
    background: var(--wa-color-surface-raised, var(--card-background-color, #fff));
    box-shadow: var(--wa-shadow-m, var(--ha-box-shadow-m, 0 4px 8px rgba(0, 0, 0, 0.08)));
    box-sizing: border-box;
    z-index: 100;
  }

  .entity-menu[open],
  .entity-select-menu[open] {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    gap: 8px;
  }

  .entity-select-menu[open] {
    grid-template-rows: auto minmax(0, auto);
    max-height: 360px;
  }

  .entity-select-results {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-height: 0;
    overflow-y: auto;
  }

  .entity-select-result {
    background: transparent;
    border: 0;
    border-radius: var(--better-history-radius, 8px);
    color: var(--better-history-text-color, var(--primary-text-color, #fff));
    cursor: pointer;
    display: flex;
    flex-direction: column;
    font: inherit;
    gap: 1px;
    min-width: 0;
    padding: 8px;
    text-align: left;
  }

  .entity-select-result:hover {
    background: rgba(var(--rgb-primary-text-color, 255, 255, 255), 0.08);
  }

  .entity-menu-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .entity-menu-title {
    font-size: var(--wa-font-size-m, var(--ha-font-size-m, 14px));
    font-weight: var(--wa-font-weight-body, var(--ha-font-weight-normal, 400));
    color: var(--wa-color-text-normal, var(--primary-text-color));
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    margin-right: 8px;
  }

  .entity-menu-close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border: 0;
    background: transparent;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    cursor: pointer;
    font-size: 14px;
    flex-shrink: 0;
  }

  .entity-list {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    min-width: 0;
  }

  .source-chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 32px;
    padding: 0 8px 0 3px;
    border-radius: 20px;
    border: var(--wa-border-width-md, 1.5px) solid;
    background: var(--card-background-color, var(--better-history-bg, #1e1e2e));
    box-sizing: border-box;
    max-width: 100%;
    overflow: hidden;
    flex-shrink: 0;
    user-select: none;
    -webkit-user-select: none;
  }

  .source-chip[draggable="true"] {
    cursor: grab;
  }

  .source-chip[draggable="true"]:active {
    cursor: grabbing;
  }

  .source-chip[dragging] {
    opacity: 0.48;
    outline: 2px solid var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4)));
    outline-offset: 2px;
  }

  .source-chip.entity-source-chip {
    border-color: var(--better-history-accent-color, var(--primary-color, #03a9f4));
  }

  .source-chip.attr-source-chip {
    border-color: var(--ha-color-amber-80, #ffb74d);
  }

  .source-chip.group-target-chip {
    border-color: var(--secondary-text-color, #888);
  }

  .group-target-chip .source-chip-icon {
    background: color-mix(in srgb, var(--secondary-text-color, #888) 20%, transparent);
  }

  .source-chip-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .entity-source-chip .source-chip-icon {
    background: color-mix(in srgb, var(--better-history-accent-color, var(--primary-color, #03a9f4)) 20%, transparent);
  }

  .attr-source-chip .source-chip-icon {
    background: color-mix(in srgb, var(--ha-color-amber-80, #ffb74d) 20%, transparent);
  }

  .source-chip-icon ha-icon {
    --mdc-icon-size: 16px;
  }

  .source-chip-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: var(--wa-font-size-s, 13px);
    color: var(--primary-text-color, var(--better-history-text-color, #fff));
  }

  .source-chip-remove {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color, #888);
    cursor: pointer;
    flex-shrink: 0;
    padding: 0;
    font-size: 12px;
    line-height: 1;
  }

  .source-chip-remove:disabled {
    cursor: default;
    opacity: 0.4;
  }

  .source-chip-remove:hover {
    background: color-mix(in srgb, var(--secondary-text-color, #888) 15%, transparent);
    color: var(--primary-text-color, #fff);
  }

  .source-settings-popover {
    position: fixed;
    top: -9999px;
    left: -9999px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 260px;
    padding: 12px;
    border: var(--wa-panel-border-width, 1px) var(--wa-panel-border-style, solid) var(--wa-color-surface-border, var(--divider-color, rgba(0, 0, 0, 0.12)));
    border-radius: var(--better-history-radius, 8px);
    background: var(--wa-color-surface-raised, var(--card-background-color, #fff));
    box-shadow: var(--wa-shadow-m, var(--ha-box-shadow-m, 0 4px 8px rgba(0, 0, 0, 0.08)));
    box-sizing: border-box;
    z-index: 110;
  }

  .entity-actions-popover {
    position: fixed;
    top: -9999px;
    left: -9999px;
    min-width: max-content;
    padding: 4px;
    border: var(--wa-panel-border-width, 1px) var(--wa-panel-border-style, solid) var(--wa-color-surface-border, var(--divider-color, rgba(0, 0, 0, 0.12)));
    border-radius: var(--better-history-radius, 8px);
    background: var(--wa-color-surface-raised, var(--card-background-color, #fff));
    box-shadow: var(--wa-shadow-m, var(--ha-box-shadow-m, 0 4px 8px rgba(0, 0, 0, 0.08)));
    box-sizing: border-box;
    z-index: 110;
  }

  .entity-actions-item {
    display: block;
    width: 100%;
    min-height: 36px;
    padding: 0 12px;
    border: 0;
    border-radius: calc(var(--better-history-radius, 8px) - 2px);
    background: transparent;
    color: var(--wa-color-text-normal, var(--primary-text-color, #111));
    cursor: pointer;
    font: inherit;
    text-align: left;
    white-space: nowrap;
  }

  .entity-actions-item:hover,
  .entity-actions-item:focus-visible {
    background: color-mix(in srgb, var(--primary-text-color, #111) 10%, transparent);
    outline: none;
  }

  .source-settings-field {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    color: var(--wa-color-text-normal, var(--primary-text-color));
    font-size: var(--wa-font-size-s, 13px);
  }

  .source-settings-input {
    box-sizing: border-box;
    width: 100%;
    height: 34px;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--better-history-radius, 8px);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color, #111);
    font: inherit;
    padding: 0 10px;
  }

  .source-settings-input:focus {
    border-color: var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4)));
    outline: none;
  }

  .source-settings-close {
    align-self: flex-end;
    min-height: 32px;
    border: 0;
    border-radius: var(--better-history-radius, 8px);
    background: var(--better-history-info-color, var(--info-color, var(--primary-color, #03a9f4)));
    color: var(--text-primary-color, #fff);
    cursor: pointer;
    font: inherit;
    padding: 0 12px;
  }

  .entity-browser {
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .entity-browser-title {
    font-size: var(--wa-font-size-m, var(--ha-font-size-m, 14px));
    font-weight: var(--wa-font-weight-body, var(--ha-font-weight-normal, 400));
    color: var(--wa-color-text-normal, var(--primary-text-color));
    margin-bottom: 2px;
  }

  .entity-breadcrumb {
    display: flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    margin-bottom: 6px;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    font-size: 12px;
  }

  .entity-crumb {
    border: 0;
    background: transparent;
    color: inherit;
    padding: 0;
    font: inherit;
    cursor: pointer;
  }

  .entity-breadcrumb-sep {
    opacity: 0.5;
  }

  .entity-browser-list {
    overflow-y: auto;
    flex: 1;
    min-height: 0;
  }

  .entity-browser-entries {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .entity-browser-entry {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 6px 8px;
    border-radius: var(--better-history-radius, 8px);
    cursor: pointer;
    font-size: 13px;
    color: var(--better-history-text-color, var(--primary-text-color, #fff));
  }

  .entity-browser-entry:hover {
    background: rgba(var(--rgb-primary-text-color, 255, 255, 255), 0.08);
  }

  .entity-browser-entry--disabled {
    cursor: default;
    opacity: 0.45;
  }

  .entity-browser-entry--disabled:hover {
    background: transparent;
  }

  .entity-browser-entry--present {
    cursor: default;
    color: var(--ha-color-amber-80, #ffb74d);
    background: color-mix(in srgb, var(--ha-color-amber-80, #ffb74d) 14%, transparent);
    box-shadow: inset 3px 0 0 var(--ha-color-amber-80, #ffb74d);
  }

  .entity-browser-entry--present:hover {
    background: color-mix(in srgb, var(--ha-color-amber-80, #ffb74d) 14%, transparent);
  }

  .entity-browser-entry--removable {
    cursor: pointer;
  }

  .entity-browser-entry--removable:hover {
    background: color-mix(in srgb, var(--ha-color-amber-80, #ffb74d) 22%, transparent);
  }

  .entity-browser-entry--present .entity-browser-entry-type,
  .entity-browser-entry--present .entity-browser-entry-arrow {
    color: inherit;
    opacity: 0.78;
  }

  .entity-browser-entry-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    gap: 1px;
  }

  .entity-browser-entry-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .entity-browser-entry-secondary {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    font-size: 11px;
    line-height: 1.25;
  }

  .entity-browser-entry-type,
  .entity-browser-entry-arrow {
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    font-size: 11px;
    flex-shrink: 0;
  }

  .entity-browser-search {
    width: 100%;
    margin: 4px 0 6px;
  }

  .entity-browser-search-input {
    width: 100%;
    height: 32px;
    padding: 0 10px;
    border: 1px solid var(--better-history-border-color, var(--divider-color, #444));
    border-radius: var(--better-history-radius, 8px);
    background: color-mix(in srgb, var(--wa-color-surface-raised, var(--card-background-color, #fff)) 92%, var(--primary-text-color, #000) 8%);
    box-sizing: border-box;
    color: var(--better-history-text-color, var(--primary-text-color, #fff));
    font: inherit;
    font-size: 13px;
    outline: none;
  }

  .entity-browser-search-input::placeholder {
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
  }

  .entity-browser-search-input:focus {
    border-color: var(--better-history-accent-color, var(--primary-color, #03a9f4));
    box-shadow: 0 0 0 1px var(--better-history-accent-color, var(--primary-color, #03a9f4));
  }

  .entity-browser-search-results {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .entity-browser-search-empty,
  .entity-browser-search-count {
    padding: 8px;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    font-size: 12px;
  }

  .entity-browser-back {
    padding: 6px 8px;
    cursor: pointer;
    font-size: 12px;
    color: var(--better-history-accent-color, var(--primary-color, #03a9f4));
    border-radius: var(--ha-card-border-radius, 12px);
  }

  .entity-browser-back:hover {
    background: rgba(var(--rgb-primary-text-color, 255, 255, 255), 0.08);
  }

  .entity-browser-entity {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 8px 10px;
    border-radius: var(--better-history-radius, 8px);
    border: 1px solid var(--better-history-border-color, var(--divider-color, #444));
    color: var(--better-history-text-color, var(--primary-text-color, #fff));
    cursor: pointer;
    margin-bottom: 6px;
  }

  .entity-browser-entity:hover {
    background: color-mix(in srgb, var(--better-history-accent-color, var(--primary-color, #03a9f4)) 10%, transparent);
  }

  .entity-browser-entity--disabled {
    cursor: default;
    opacity: 0.45;
    border-style: dashed;
  }

  .entity-browser-entity--disabled:hover {
    background: transparent;
  }

  .entity-browser-entity--present {
    cursor: default;
    color: var(--better-history-accent-color, var(--primary-color, #03a9f4));
    border-color: color-mix(in srgb, var(--better-history-accent-color, var(--primary-color, #03a9f4)) 62%, var(--better-history-border-color, var(--divider-color, #444)));
    background: color-mix(in srgb, var(--better-history-accent-color, var(--primary-color, #03a9f4)) 14%, transparent);
    box-shadow: inset 3px 0 0 var(--better-history-accent-color, var(--primary-color, #03a9f4));
  }

  .entity-browser-entity--present:hover {
    background: color-mix(in srgb, var(--better-history-accent-color, var(--primary-color, #03a9f4)) 14%, transparent);
  }

  .entity-browser-entity--removable {
    cursor: pointer;
  }

  .entity-browser-entity--removable:hover {
    background: color-mix(in srgb, var(--better-history-accent-color, var(--primary-color, #03a9f4)) 22%, transparent);
  }

  .entity-browser-entity-id {
    font-size: 13px;
    font-weight: 500;
    color: var(--better-history-text-color, var(--primary-text-color, #fff));
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .entity-browser-section-title {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    padding: 2px 8px 4px;
    margin-top: 2px;
  }

  .entity-browser-empty {
    padding: 12px;
    color: var(--better-history-muted-color, var(--secondary-text-color, #888));
    font-size: 13px;
    text-align: center;
  }
`, ra = [
	"ha-icon",
	"ha-button",
	"ha-icon-button",
	"ha-svg-icon",
	"ha-entity-picker",
	"ha-input-chip",
	"ha-assist-chip",
	"ha-generic-picker"
], ia;
function aa() {
	return ra.every((e) => customElements.get(e)) ? Promise.resolve() : (ia ??= ma(ra, "Home Assistant UI components").catch((e) => {
		throw ia = void 0, e;
	}), ia);
}
var oa;
function sa() {
	return customElements.get("ha-date-range-picker") ? Promise.resolve() : (oa ??= ma(["ha-date-range-picker"], "ha-date-range-picker").catch((e) => {
		throw oa = void 0, e;
	}), oa);
}
var ca, la = !1, ua = !1;
function da() {
	return la || customElements.get("ha-target-picker") ? (la = !0, Promise.resolve(!0)) : (ca ??= fa().finally(() => {
		la || (ca = void 0);
	}), ca);
}
async function fa() {
	try {
		await lt(["ha-target-picker"]), la = customElements.get("ha-target-picker") !== void 0, la || pa();
	} catch (e) {
		pa(e);
	}
	return la;
}
function pa(e) {
	ua || (ua = !0, e instanceof Le ? console.warn(`[ha-better-history] Failed to load ha-target-picker. Missing: ${e.result.missing.join(", ") || "unknown"}. Falling back to entity-only selection.`, e.cause ?? e) : console.warn("[ha-better-history] Failed to load ha-target-picker. Falling back to entity-only selection.", e));
}
async function ma(e, t) {
	try {
		await lt(e);
		let t = e.filter((e) => !customElements.get(e));
		if (t.length > 0) throw Error(`Components were not registered: ${t.join(", ")}`);
	} catch (e) {
		throw e instanceof Le ? console.warn(`[ha-better-history] Failed to load ${t}. Missing: ${e.result.missing.join(", ") || "unknown"}.`, e.cause ?? e) : console.warn(`[ha-better-history] Failed to load ${t}.`, e), e;
	}
}
function ha() {
	return customElements.get("ha-date-range-picker") !== void 0;
}
async function ga() {
	try {
		await sa();
	} catch {}
}
function _a(e) {
	return e.composedPath().some((e) => {
		let t = e.localName;
		return t === "ha-icon-button-prev" || t === "ha-icon-button-next";
	});
}
function va(e) {
	let t = (t) => {
		_a(t) || e.onOpen?.();
	};
	return k`
    <div
      class="date-picker-wrapper"
      @click=${t}
    >
      <ha-date-range-picker
        .hass=${e.hass}
        .startDate=${e.startDate}
        .endDate=${e.endDate}
        time-picker
        extended-presets
        @wa-show=${t}
        @picker-closed=${() => e.onClose?.()}
        @value-changed=${(t) => {
		let n = t.detail, r = n.value?.startDate ?? n.startDate, i = n.value?.endDate ?? n.endDate;
		r instanceof Date && i instanceof Date && e.onChange(r, i);
	}}
      ></ha-date-range-picker>
    </div>
  `;
}
function ya(e = window.history.state) {
	return typeof e == "object" && !!e && ("dialog" in e || "dialogData" in e || "opensDialog" in e);
}
var ba = [
	"entity_id",
	"label_id",
	"floor_id",
	"area_id",
	"device_id"
], xa = [
	"label_id",
	"floor_id",
	"area_id",
	"device_id"
], Sa;
function Ca(e) {
	let t = (Array.isArray(e) ? e : e === void 0 ? [] : [e]).filter((e) => typeof e == "string").map((e) => e.trim()).filter(Boolean), n = [...new Set(t)];
	return n.length > 0 ? n : void 0;
}
function U(e) {
	let t = {};
	for (let n of ba) {
		let r = Ca(e?.[n]);
		r && (t[n] = r);
	}
	return t;
}
function wa(e) {
	return ba.every((t) => Ca(e?.[t]) === void 0);
}
function Ta(e, t) {
	let n = U(e), r = U(t), i = {};
	for (let e of ba) i[e] = [...n[e] ?? [], ...r[e] ?? []];
	return U(i);
}
function Ea(e, t, n) {
	let r = U(e);
	return U({
		...r,
		[t]: (r[t] ?? []).filter((e) => e !== n)
	});
}
function Da(e, t) {
	let n = U(e), r = U(t);
	return ba.every((e) => (n[e] ?? []).join("\n") === (r[e] ?? []).join("\n"));
}
function W(e) {
	return U(e).entity_id ?? [];
}
function Oa(e, t) {
	let n = U(e), r = U(t);
	return xa.some((e) => {
		let t = new Set(r[e] ?? []);
		return (n[e] ?? []).some((e) => !t.has(e));
	});
}
function ka(e, t) {
	let n = ba.map((e) => `${e}:${(t[e] ?? []).join(",")}`).join("|");
	if (Sa?.selectionKey === n && Sa.entities === e.entities && Sa.devices === e.devices && Sa.areas === e.areas) return Sa;
	let r = new Set(t.entity_id ?? []), i = new Set(t.label_id ?? []), a = new Set(t.floor_id ?? []), o = new Set(t.area_id ?? []), s = new Set(t.device_id ?? []), c = r.size, l = Object.values(e.areas ?? {}).filter((e) => e !== void 0), u = Object.values(e.devices ?? {}).filter((e) => e !== void 0), d = Object.values(e.entities ?? {}).filter((e) => e !== void 0);
	for (let e of i) {
		for (let t of l) (t.labels ?? []).includes(e) && o.add(t.area_id);
		for (let t of u) (t.labels ?? []).includes(e) && s.add(t.id);
		for (let t of d) (t.labels ?? []).includes(e) && r.add(t.entity_id);
	}
	for (let e of a) for (let t of l) t.floor_id === e && o.add(t.area_id);
	for (let e of o) {
		for (let t of u) t.area_id === e && s.add(t.id);
		for (let t of d) t.area_id === e && r.add(t.entity_id);
	}
	for (let e of s) for (let t of d) t.device_id === e && r.add(t.entity_id);
	let f = {
		selectionKey: n,
		entities: e.entities,
		devices: e.devices,
		areas: e.areas,
		candidates: [...r],
		explicitCount: c
	};
	return Sa = f, f;
}
function Aa(e, t) {
	let { candidates: n, explicitCount: r } = ka(e, U(t));
	return n.filter((t, n) => n < r || e.states[t] !== void 0);
}
function ja(e, t) {
	return Aa(e, t).map((t) => e.states[t]).filter((e) => e !== void 0).map(Wt).filter((e) => e !== void 0);
}
var Ma = 8, Na = 50, Pa = 20, Fa = [
	{
		name: "search_labels.entityName",
		weight: 10
	},
	{
		name: "search_labels.friendlyName",
		weight: 8
	},
	{
		name: "search_labels.deviceName",
		weight: 7
	},
	{
		name: "search_labels.areaName",
		weight: 6
	},
	{
		name: "search_labels.domainName",
		weight: 6
	},
	{
		name: "search_labels.entityId",
		weight: 3
	}
];
function Ia(e) {
	for (let t of e.composedPath()) {
		if (!t || typeof t != "object") continue;
		let e = t.dataset;
		if (e && e.targetType !== void 0) return e.targetType !== "entity" || typeof e.targetId != "string" || e.targetId.trim() === "" ? void 0 : {
			host: t,
			entityId: e.targetId
		};
	}
}
function La(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Ra(e) {
	return typeof e.attributes.friendly_name == "string" ? e.attributes.friendly_name : e.entity_id;
}
function za(e) {
	return typeof e == "string" && e.trim() !== "" ? e : void 0;
}
function Ba(...e) {
	return e.find((e) => za(e) !== void 0);
}
function Va(e) {
	return e.split(".")[0] ?? e;
}
function Ha(e) {
	return e.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function Ua(e, t) {
	let n = Ra(t), r = e.entities?.[t.entity_id], i = r?.device_id ? e.devices?.[r.device_id] : void 0, a = r?.area_id ?? i?.area_id, o = a ? e.areas?.[a] : void 0, s = Ba(r?.name_by_user, r?.name, r?.original_name, n) ?? t.entity_id, c = Ba(i?.name_by_user, i?.name), l = Ba(o?.name), u = Va(t.entity_id);
	return {
		id: t.entity_id,
		primary: n,
		secondary: t.entity_id,
		sorting_label: [n, t.entity_id].join("_"),
		search_labels: {
			entityName: s,
			friendlyName: n,
			deviceName: c ?? null,
			areaName: l ?? null,
			domainName: u,
			entityId: t.entity_id
		}
	};
}
function Wa(e, t) {
	return e ? (t ?? Object.values(e.states).filter((e) => e !== void 0)).map((t) => Ua(e, t)) : [];
}
function Ga(e, t) {
	if (e === t) return 0;
	if (Math.abs(e.length - t.length) > 2) return 3;
	let n = Array.from({ length: t.length + 1 }, (e, t) => t), r = Array(t.length + 1);
	for (let i = 1; i <= e.length; i += 1) {
		r[0] = i;
		for (let a = 1; a <= t.length; a += 1) {
			let o = e[i - 1] === t[a - 1] ? 0 : 1;
			r[a] = Math.min(r[a - 1] + 1, n[a] + 1, n[a - 1] + o);
		}
		n.splice(0, n.length, ...r);
	}
	return n[t.length] ?? 3;
}
function Ka(e) {
	return [
		e.primary,
		e.secondary,
		e.id,
		...Object.values(e.search_labels).filter((e) => typeof e == "string")
	].filter((e) => typeof e == "string").map(Ha);
}
function qa(e, t) {
	let n;
	for (let r of t) {
		if (r === e) {
			n = Math.max(n ?? 0, 120);
			continue;
		}
		let t = r.split(/[\s_.-]+/).filter(Boolean);
		t.some((t) => t === e) ? n = Math.max(n ?? 0, 110) : t.some((t) => t.startsWith(e)) ? n = Math.max(n ?? 0, 95) : r.includes(e) ? n = Math.max(n ?? 0, 80) : e.length >= 4 && t.some((t) => Ga(e, t) <= 1) && (n = Math.max(n ?? 0, 65));
	}
	return n;
}
function Ja(e, t, n = Pa) {
	let r = Ha(t).split(/\s+/).filter(Boolean);
	return r.length === 0 ? [] : e.map((e) => {
		let t = Ka(e), n = 0;
		for (let e of r) {
			let r = qa(e, t);
			if (r === void 0) return;
			n += r;
		}
		return {
			item: e,
			score: n
		};
	}).filter((e) => e !== void 0).sort((e, t) => t.score - e.score || e.item.primary.localeCompare(t.item.primary)).slice(0, n).map((e) => e.item);
}
var Ya = !1;
async function Xa() {
	if (!Ya) {
		try {
			await aa();
		} catch {}
		Ya = Za();
	}
}
function Za() {
	return customElements.get("ha-generic-picker") !== void 0;
}
function Qa(e) {
	let t = e.selectedEntityId && e.hass ? e.hass.states[e.selectedEntityId] : void 0, n = ko(e);
	return k`
    <div class="entity-picker"
      @picker-opened=${e.onEntityPickerOpened}
      @picker-closed=${e.onEntityPickerClosed}
    >
      <div class="entity-menu" ?open=${e.menuOpen} @click=${(e) => e.stopPropagation()}>
        <div class="entity-menu-top">
          <span class="entity-menu-title">${t ? Ra(t) : ""}</span>
          <button class="entity-menu-close" @click=${e.onCloseMenu}>&#x2715;</button>
        </div>
        ${xo(e)}
      </div>
      <div
        class="entity-picker-row ${e.targetPickerReady ? "entity-picker-row--native" : ""}"
        @dragover=${(t) => e.onSourceDragOver(void 0, t)}
        @drop=${(t) => e.onSourceDrop(void 0, t)}
      >
        ${e.targetPickerReady ? k`
              ${co(e)}
              ${so(e, n)}
            ` : k`
              ${e.hideEmptyPickerState ? uo(e) : lo(e)}
              ${n.map((t) => ho(t, e))}
            `}
      </div>
      ${e.hideEmptyPickerState && !e.targetPickerReady ? fo(e) : j}
      ${e.loading ? k`
            <div class="history-loading-indicator" role="status" aria-label=${H(e.hass, "loading")}>
              <span class="history-loading-spinner"></span>
              <span class="history-loading-text">${H(e.hass, "loading")}</span>
            </div>
          ` : j}
      ${go(e)}
      ${yo(e)}
    </div>
  `;
}
var $a = /* @__PURE__ */ new WeakMap(), eo = Object.freeze({}), to = [
	"entity_id",
	"device_id",
	"area_id",
	"floor_id",
	"label_id"
], no = {
	entity_id: "entity",
	device_id: "device",
	area_id: "area",
	floor_id: "floor",
	label_id: "label"
};
function ro(e) {
	return e.replace(/_/g, " ");
}
function io(e, t, n) {
	switch (t) {
		case "entity_id": {
			let r = e?.states[n];
			return {
				key: t,
				id: n,
				label: r ? Ra(r) : n,
				secondary: r ? n : void 0,
				icon: r ? mo(r) : "mdi:shape-outline"
			};
		}
		case "device_id": {
			let r = e?.devices?.[n];
			return {
				key: t,
				id: n,
				label: Ba(r?.name_by_user, r?.name) ?? n,
				icon: "mdi:devices"
			};
		}
		case "area_id": return {
			key: t,
			id: n,
			label: Ba(e?.areas?.[n]?.name) ?? ro(n),
			icon: "mdi:texture-box"
		};
		case "floor_id": return {
			key: t,
			id: n,
			label: Ba(e?.floors?.[n]?.name) ?? ro(n),
			icon: "mdi:home-floor-1"
		};
		case "label_id": return {
			key: t,
			id: n,
			label: ro(n),
			icon: "mdi:label-outline"
		};
	}
}
function ao(e) {
	let t = U(e.targetSelection);
	return to.flatMap((n) => (t[n] ?? []).map((t) => io(e.hass, n, t)));
}
function oo(e, t) {
	let n = !!(t.disableTargetPickerWhileLoading && t.loading);
	return k`
    <div
      class="source-chip target-chip ${e.key === "entity_id" ? "entity-source-chip" : "group-target-chip"}"
      data-target-type=${no[e.key]}
      data-target-id=${e.id}
      title=${e.secondary ?? e.label}
    >
      <span class="source-chip-icon"><ha-icon .icon=${e.icon}></ha-icon></span>
      <span class="source-chip-label">${e.label}</span>
      <button
        class="source-chip-remove"
        ?disabled=${n}
        @click=${(n) => {
		n.preventDefault(), n.stopPropagation(), t.onTargetSelectionChanged?.(Ea(t.targetSelection, e.key, e.id));
	}}
      >&#x2715;</button>
    </div>
  `;
}
function so(e, t) {
	let n = ao(e);
	if (n.length === 0 && t.length === 0) return j;
	let r = (t) => {
		let n = Ia(t);
		n && e.explicitTargetEntityIds?.includes(n.entityId) && e.onEntityActionsOpen?.(n.entityId, n.host, t) && (t.preventDefault(), t.stopPropagation());
	}, i = (e) => {
		let t = e.currentTarget && $a.get(e.currentTarget);
		t?.timer !== void 0 && clearTimeout(t.timer);
	};
	return k`
    <div
      class="source-chip-row target-chip-row"
      @contextmenu=${r}
      @pointerdown=${(t) => {
		if (i(t), t.button !== 0 || t.pointerType === "mouse") return;
		let n = Ia(t), r = t.currentTarget;
		if (!r || !n || !e.explicitTargetEntityIds?.includes(n.entityId)) return;
		let a = {
			x: t.clientX,
			y: t.clientY,
			suppressClick: !1,
			timer: void 0
		};
		a.timer = setTimeout(() => {
			a.timer = void 0, n.host.isConnected && (a.suppressClick = e.onEntityActionsOpen?.(n.entityId, n.host, t) === !0, setTimeout(() => {
				a.suppressClick = !1;
			}, 1e3));
		}, 560), $a.set(r, a);
	}}
      @pointermove=${(e) => {
		let t = e.currentTarget && $a.get(e.currentTarget);
		t && (Math.abs(e.clientX - t.x) > 8 || Math.abs(e.clientY - t.y) > 8) && i(e);
	}}
      @pointerup=${i}
      @pointercancel=${i}
      @pointerleave=${i}
      @click=${{
		capture: !0,
		handleEvent(e) {
			let t = e.currentTarget && $a.get(e.currentTarget);
			t?.suppressClick && (t.suppressClick = !1, e.preventDefault(), e.stopPropagation());
		}
	}}
    >
      ${n.map((t) => oo(t, e))}
      ${t.map((t) => ho(t, e))}
    </div>
  `;
}
function co(e) {
	return k`
    <ha-target-picker
      class="target-picker"
      .hass=${e.hass}
      .value=${eo}
      .disabled=${!!(e.disableTargetPickerWhileLoading && e.loading)}
      @value-changed=${(t) => {
		let n = t.detail?.value, r = Ta(e.targetSelection, n);
		Da(r, e.targetSelection) || e.onTargetSelectionChanged?.(r);
	}}
    ></ha-target-picker>
  `;
}
function lo(e) {
	return k`
    <ha-generic-picker
      class="entity-trigger"
      .hass=${e.hass}
      .addButtonLabel=${H(e.hass, "add_target")}
      .value=${""}
      .getItems=${e.getItems}
      .emptyLabel=${""}
      .searchLabel=${H(e.hass, "search_entity")}
      .searchKeys=${Fa}
      @value-changed=${(t) => {
		let n = t.detail.value;
		n && e.onEntitySelected(n);
	}}
    ></ha-generic-picker>
  `;
}
function uo(e) {
	let t = H(e.hass, "add_target");
	return k`
    <ha-button
      class="entity-trigger entity-add-trigger"
      size="s"
      appearance="filled"
      @click=${e.onEntityPickerOpened}
    >
      <ha-icon icon="mdi:playlist-plus" slot="start"></ha-icon>
      ${t}
    </ha-button>
  `;
}
function fo(e) {
	let t = H(e.hass, "search_entity"), n = e.entitySearch ?? "", r = n.trim() ? e.getAdditionalItems(n).filter(po) : [];
	return k`
    <div class="entity-select-menu" ?open=${e.entityPickerOpen} @click=${(e) => e.stopPropagation()}>
      <input
        class="entity-browser-search-input"
        type="search"
        .value=${n}
        placeholder=${t}
        aria-label=${t}
        @input=${(t) => e.onEntitySearchChanged?.(t.target.value)}
        @click=${(e) => e.stopPropagation()}
        @keydown=${(e) => e.stopPropagation()}
      />
      ${r.length > 0 ? k`
        <div class="entity-select-results">
          ${r.map((t) => k`
            <button
              class="entity-select-result"
              @click=${() => {
		e.onEntitySearchChanged?.(""), e.onEntitySelected(t.id);
	}}
            >
              <span class="entity-browser-entry-label">${t.primary}</span>
              ${t.secondary ? k`<span class="entity-browser-entry-secondary">${t.secondary}</span>` : j}
            </button>
          `)}
        </div>
      ` : j}
    </div>
  `;
}
function po(e) {
	return La(e) && typeof e.id == "string" && typeof e.primary == "string";
}
function mo(e) {
	let t = e.attributes.icon;
	return typeof t == "string" && t ? t : {
		climate: "mdi:thermostat",
		sensor: "mdi:eye",
		binary_sensor: "mdi:radiobox-marked",
		light: "mdi:lightbulb",
		switch: "mdi:toggle-switch",
		input_boolean: "mdi:toggle-switch",
		fan: "mdi:fan",
		cover: "mdi:window-shutter",
		lock: "mdi:lock",
		media_player: "mdi:cast",
		vacuum: "mdi:robot-vacuum",
		camera: "mdi:camera",
		weather: "mdi:weather-partly-cloudy",
		device_tracker: "mdi:map-marker",
		person: "mdi:account",
		sun: "mdi:white-balance-sunny",
		alarm_control_panel: "mdi:shield",
		automation: "mdi:robot",
		script: "mdi:script-text",
		scene: "mdi:palette",
		timer: "mdi:timer"
	}[e.entity_id.split(".")[0]] ?? "mdi:bookmark";
}
function ho(e, t) {
	let n = Do(e.id, t), r = To(e.id, t), i = e.kind === "entity_state", a = t.hass?.states[e.entityId], o = i ? "entity-source-chip" : "attr-source-chip", s = t.draggingSourceId === e.id, c = (e.kind === "entity_attribute" || e.kind === "entity_state") && r && !n, l, u, d = () => {
		l !== void 0 && (clearTimeout(l), l = void 0), u = void 0;
	}, f = (n) => {
		c && (n.preventDefault(), n.stopPropagation(), t.onSourceSettingsOpen(e, n));
	};
	return k`
    <div
      class="source-chip ${o}"
      data-source-id=${e.id}
      draggable=${r && !n}
      ?dragging=${s}
      @contextmenu=${f}
      @pointerdown=${(e) => {
		c && e.button === 0 && (u = {
			x: e.clientX,
			y: e.clientY
		}, l = setTimeout(() => {
			l = void 0, f(e);
		}, 560));
	}}
      @pointermove=${(e) => {
		u && (Math.abs(e.clientX - u.x) > 8 || Math.abs(e.clientY - u.y) > 8) && d();
	}}
      @pointerup=${d}
      @pointercancel=${d}
      @pointerleave=${d}
      @dragstart=${(i) => {
		d(), r && !n && t.onSourceDragStart(e.id, i);
	}}
      @dragend=${() => {
		d(), t.onSourceDragEnd();
	}}
      @dragover=${(i) => {
		r && !n && t.onSourceDragOver(e.id, i);
	}}
      @drop=${(n) => t.onSourceDrop(e.id, n)}
    >
      <span class="source-chip-icon">
        ${i && a ? k`<ha-icon .icon=${mo(a)}></ha-icon>` : k`<ha-icon .icon=${bo(e.valueType)}></ha-icon>`}
      </span>
      <span class="source-chip-label">${e.label}</span>
      ${n ? j : k`<button
            class="source-chip-remove"
            @click=${(n) => {
		n.preventDefault(), t.onSourceRemoved(e.id);
	}}
          >&#x2715;</button>`}
    </div>
  `;
}
function go(e) {
	return e.sourceSettingsSourceId ? k`
    <div
      class="source-settings-popover"
      data-source-settings-popover
      @click=${(e) => e.stopPropagation()}
      @pointerdown=${(e) => e.stopPropagation()}
      @keydown=${(t) => {
		t.stopPropagation(), t.key === "Escape" && e.onSourceSettingsClose();
	}}
    >
      ${e.sourceSettingsNumeric ? _o(e, e.sourceSettingsDecimals, (t) => e.onSourceSettingsDecimalsChanged?.(t)) : j}
      <label class="source-settings-field">
        <span>${H(e.hass, "attribute_unit")}</span>
        <input
          class="source-settings-input"
          .value=${e.sourceSettingsUnit ?? ""}
          placeholder=${H(e.hass, "attribute_unit_placeholder")}
          @input=${(t) => e.onSourceSettingsUnitChanged(t.target.value)}
        />
      </label>
      <label class="source-settings-field">
        <span>${H(e.hass, "group")}</span>
        <input
          class="source-settings-input"
          .value=${e.sourceSettingsGroup ?? ""}
          placeholder=${H(e.hass, "group_placeholder")}
          @input=${(t) => e.onSourceSettingsGroupChanged(t.target.value)}
        />
      </label>
      <button class="source-settings-close" @click=${e.onSourceSettingsClose}>
        ${H(e.hass, "done")}
      </button>
    </div>
  ` : j;
}
function _o(e, t, n) {
	return k`
    <label class="source-settings-field">
      <span>${H(e.hass, "decimals")}</span>
      <input
        class="source-settings-input"
        type="number"
        min="0"
        max="20"
        step="1"
        .value=${t === void 0 ? "" : String(t)}
        placeholder=${H(e.hass, "attribute_unit_placeholder")}
        @change=${(e) => {
		let t = e.target;
		t.validity.valid && n(t.value);
	}}
      />
    </label>
  `;
}
function vo(e, t, n, r, i) {
	return k`
    <label class="source-settings-field">
      <span>${H(e.hass, t)}</span>
      <input
        class="source-settings-input"
        .value=${n ?? ""}
        placeholder=${H(e.hass, r)}
        @change=${(e) => i(e.target.value)}
      />
    </label>
  `;
}
function yo(e) {
	let t = e.entityActionsEntityId;
	return t ? k`
    <div
      class="entity-actions-popover"
      data-entity-actions-popover
      role="menu"
      @click=${(e) => e.stopPropagation()}
      @pointerdown=${(e) => e.stopPropagation()}
      @keydown=${(t) => {
		t.stopPropagation(), t.key === "Escape" && e.onEntityActionsClose?.();
	}}
    >
      ${e.hass?.states[t] && Wt(e.hass.states[t])?.valueType === "number" && e.onEntityDecimalsChanged ? k`
            ${_o(e, e.entityActionsDecimals, (n) => e.onEntityDecimalsChanged?.(t, n))}
            ${vo(e, "attribute_unit", e.entityActionsUnit, "attribute_unit_placeholder", (n) => e.onEntityUnitChanged?.(t, n))}
            ${vo(e, "group", e.entityActionsGroup, "group_placeholder", (n) => e.onEntityGroupChanged?.(t, n))}
          ` : j}
      <button
        class="entity-actions-item"
        role="menuitem"
        @click=${() => e.onEntityAttributesSelect?.(t)}
      >
        ${H(e.hass, "select_attributes")}
      </button>
      <button class="entity-actions-item" @click=${e.onEntityActionsClose}>${H(e.hass, "done")}</button>
    </div>
  ` : j;
}
function bo(e) {
	switch (e) {
		case "number": return "mdi:chart-line";
		case "string": return "mdi:text";
		case "boolean": return "mdi:toggle-switch";
		default: return "mdi:code-tags";
	}
}
function xo(e) {
	let t = e.selectedEntityId && e.hass ? e.hass.states[e.selectedEntityId] : void 0, n = e.path, r = t ? (() => {
		if (n.length === 0) return t.attributes;
		let e = t.attributes;
		for (let t of n) {
			if (!La(e)) return;
			e = e[t];
		}
		return e;
	})() : void 0;
	return k`
    <div class="entity-browser">
      ${So(t, e)}
      <div class="entity-browser-list">
        ${t ? Co(t, n, La(r) ? r : {}, e) : k`<div class="entity-browser-empty">${H(e.hass, "no_entity_selected")}</div>`}
      </div>
    </div>
  `;
}
function So(e, t) {
	return !e || t.path.length === 0 ? k`` : k`
    <div class="entity-breadcrumb">
      ${t.path.map((e, n) => k`
          ${n > 0 ? k`<span class="entity-breadcrumb-sep">/</span>` : j}
          <button class="entity-crumb" @click=${() => t.onBreadcrumbClick(t.path.slice(0, n + 1))}>${e}</button>
        `)}
    </div>
  `;
}
function Co(e, t, n, r) {
	let i = Object.entries(n).sort(([e], [t]) => e.localeCompare(t)), a = i.some(([n, r]) => La(r) ? !0 : Ut(r) !== void 0 && !!Gt(e, [...t, n]));
	return k`
    <div class="entity-browser-entries">
      ${t.length > 0 ? k`
            <div class="entity-browser-back" @click=${() => r.onBreadcrumbClick(t.slice(0, -1))}>
              &#x2190; ${H(r.hass, "back")}
            </div>
          ` : k`
            ${Mo(e, r)}
            ${a ? k`
                  <div class="entity-browser-section-title">${H(r.hass, "attributes")}</div>
                  ${wo(r)}
                ` : j}
          `}
      ${t.length === 0 && r.attributeSearch.trim() ? Fo(e, r) : i.map(([n, i]) => No(e, n, i, t, r))}
    </div>
  `;
}
function wo(e) {
	let t = H(e.hass, "search_attributes");
	return k`
    <div class="entity-browser-search">
      <input
        class="entity-browser-search-input"
        type="search"
        .value=${e.attributeSearch}
        placeholder=${t}
        aria-label=${t}
        @input=${(t) => e.onAttributeSearchChanged(t.target.value)}
        @click=${(e) => e.stopPropagation()}
        @keydown=${(e) => e.stopPropagation()}
      />
    </div>
  `;
}
function To(e, t) {
	return t.selectedSources.some((t) => t.id === e);
}
function Eo(e, t) {
	return (t.resolved?.series ?? []).some((t) => t.id === e);
}
function Do(e, t) {
	return (t.resolved?.series ?? []).some((t) => t.id === e && t.forced !== !1);
}
function Oo(e) {
	return {
		id: e.id,
		kind: e.attribute ? "entity_attribute" : "entity_state",
		entityId: e.entity,
		label: e.label,
		path: e.attribute,
		valueType: e.valueType,
		unit: e.unit,
		scalePreference: e.scalePreference
	};
}
function ko(e) {
	let t = [...(e.resolved?.series ?? []).filter((e) => e.forced === !1).map(Oo), ...e.selectedSources.filter((e) => e.kind === "entity_attribute")], n = /* @__PURE__ */ new Set();
	return t.filter((e) => !n.has(e.id) && (n.add(e.id), !0));
}
function Ao(e, t) {
	if (t.targetEntityIds?.includes(e)) return !0;
	let n = t.selectedSources.some((t) => t.entityId === e), r = (t.resolved?.series ?? []).some((t) => t.entity === e);
	return n || r;
}
function jo(e, t) {
	if (!e.entity_id.startsWith("climate.")) return !1;
	let n = t.selectedSources.some((t) => t.entityId.startsWith("climate.") && t.entityId !== e.entity_id), r = (t.resolved?.series ?? []).some((t) => t.entity.startsWith("climate.") && t.entity !== e.entity_id);
	return n || r;
}
function Mo(e, t) {
	let n = Wt(e);
	return n ? jo(e, t) ? k`
      <div class="entity-browser-entity entity-browser-entity--disabled">
        <span class="entity-browser-entry-label">${e.entity_id}</span>
      </div>
    ` : t.explicitTargetEntityIds?.includes(e.entity_id) ? k`
      <div class="entity-browser-entity entity-browser-entity--present entity-browser-entity--removable" @click=${() => t.onEntityStateRemoved?.(e.entity_id)}>
        <span class="entity-browser-entry-label">${e.entity_id}</span>
      </div>
    ` : t.targetEntityIds?.includes(e.entity_id) ? k`
      <div class="entity-browser-entity entity-browser-entity--present entity-browser-entity--forced">
        <span class="entity-browser-entry-label">${e.entity_id}</span>
      </div>
    ` : To(n.id, t) ? k`
      <div class="entity-browser-entity entity-browser-entity--present entity-browser-entity--removable" @click=${() => t.onSourceRemoved(n.id)}>
        <span class="entity-browser-entry-label">${e.entity_id}</span>
      </div>
    ` : Eo(n.id, t) ? Do(n.id, t) ? k`
      <div class="entity-browser-entity entity-browser-entity--present entity-browser-entity--forced">
        <span class="entity-browser-entry-label">${e.entity_id}</span>
      </div>
    ` : k`
        <div class="entity-browser-entity entity-browser-entity--present entity-browser-entity--removable" @click=${() => t.onSourceRemoved(n.id)}>
          <span class="entity-browser-entry-label">${e.entity_id}</span>
        </div>
      ` : Ao(e.entity_id, t) ? k`
      <div class="entity-browser-entity entity-browser-entity--disabled">
        <span class="entity-browser-entry-label">${e.entity_id}</span>
      </div>
    ` : k`
    <div class="entity-browser-entity" @click=${() => t.onEntityStateAdded ? t.onEntityStateAdded(e.entity_id) : t.onSourceAdded(n)}>
      <span class="entity-browser-entry-label">${e.entity_id}</span>
    </div>
  ` : j;
}
function No(e, t, n, r, i) {
	if (La(n)) return k`
      <div class="entity-browser-entry" @click=${() => i.onBreadcrumbClick([...r, t])}>
        <span class="entity-browser-entry-label">${t}</span>
        <span class="entity-browser-entry-arrow">&#x203A;</span>
      </div>
    `;
	let a = Ut(n), o = [...r, t];
	if (!a) return j;
	let s = Gt(e, o);
	return s ? Po({
		label: t,
		source: s,
		type: a,
		opts: i
	}) : j;
}
function Po(e) {
	let { label: t, source: n, type: r, opts: i, secondary: a } = e, o = k`
    <span class="entity-browser-entry-text">
      <span class="entity-browser-entry-label">${t}</span>
      ${a ? k`<span class="entity-browser-entry-secondary">${a}</span>` : j}
    </span>
    <span class="entity-browser-entry-type">${r}</span>
  `;
	return To(n.id, i) ? k`
      <div class="entity-browser-entry entity-browser-entry--present entity-browser-entry--removable" @click=${() => i.onSourceRemoved(n.id)}>
        ${o}
      </div>
    ` : Eo(n.id, i) ? Do(n.id, i) ? k`
      <div class="entity-browser-entry entity-browser-entry--present entity-browser-entry--forced">
        ${o}
      </div>
    ` : k`
        <div class="entity-browser-entry entity-browser-entry--present entity-browser-entry--removable" @click=${() => i.onSourceRemoved(n.id)}>
          ${o}
        </div>
      ` : k`
    <div class="entity-browser-entry" @click=${() => i.onSourceAdded(n)}>
      ${o}
    </div>
  `;
}
function Fo(e, t) {
	let n = Io(e, e.attributes, t.attributeSearch), r = n.slice(0, Na);
	return r.length === 0 ? k`<div class="entity-browser-search-empty">${H(t.hass, "no_matching_attributes")}</div>` : k`
    <div class="entity-browser-search-results">
      ${r.map((e) => Po({
		label: e.key,
		source: e.source,
		type: e.valueType,
		opts: t,
		secondary: e.dottedPath
	}))}
      ${n.length > r.length ? k`<div class="entity-browser-search-count">${H(t.hass, "attribute_results_limited")}</div>` : j}
    </div>
  `;
}
function Io(e, t, n) {
	let r = n.trim().toLocaleLowerCase();
	if (!r) return [];
	let i = [], a = (t, n, o) => {
		if (!(o > Ma)) for (let [s, c] of Object.entries(t)) {
			let t = [...n, s];
			if (La(c)) {
				a(c, t, o + 1);
				continue;
			}
			let l = Ut(c), u = l ? Gt(e, t) : void 0;
			l && u && Lo(t, c).includes(r) && i.push({
				key: s,
				dottedPath: t.join("."),
				valueType: l,
				source: u
			});
		}
	};
	return a(t, [], 0), i.sort((e, t) => {
		let n = Ro(e, r), i = Ro(t, r);
		return n === i ? e.dottedPath.length === t.dottedPath.length ? e.dottedPath.localeCompare(t.dottedPath) : e.dottedPath.length - t.dottedPath.length : n - i;
	});
}
function Lo(e, t) {
	let n = typeof t == "string" || typeof t == "number" || typeof t == "boolean" ? String(t) : "";
	return [
		...e,
		e.join("."),
		n
	].join(" ").toLocaleLowerCase();
}
function Ro(e, t) {
	let n = e.key.toLocaleLowerCase(), r = e.dottedPath.toLocaleLowerCase();
	return n.startsWith(t) ? 0 : r.startsWith(t) ? 1 : n.includes(t) ? 2 : r.includes(t) ? 3 : 4;
}
function zo(e) {
	return Array.isArray(e) ? e.join(".") : e;
}
function Bo(e) {
	let t = zo(e.attribute);
	return t ? `attr:${e.entity}:${t}` : `state:${e.entity}`;
}
function Vo(e) {
	return {
		...e,
		...Array.isArray(e.attribute) ? { attribute: [...e.attribute] } : {}
	};
}
function Ho(e) {
	let t = e.scalePreference === "primary" || e.scalePreference === "secondary" ? e.scalePreference : void 0, n = e.group ?? e.scaleGroup;
	return {
		entity: e.entityId,
		...e.kind === "entity_attribute" && e.path?.length ? { attribute: e.path.join(".") } : {},
		forced: !0,
		label: e.label,
		...e.unit === void 0 ? {} : { unit: e.unit },
		...ii(e.decimals) === void 0 ? {} : { decimals: e.decimals },
		...mt(e.multiplier) === void 0 ? {} : { multiplier: e.multiplier },
		...n === void 0 ? {} : { group: n },
		...t ? { scalePreference: t } : {}
	};
}
function Uo(e) {
	let t = e.config?.series?.length ? e.config.series.map(Vo) : (e.config?.defaultEntities?.length ? e.config.defaultEntities : e.entities ?? []).map((e) => ({
		entity: e,
		forced: !0
	})), n = new Set(e.removedConfigSourceIds), r = [
		...t.filter((e) => !n.has(Bo(e))),
		...e.targetSources.map(Ho),
		...e.selectedSources.map(Ho),
		...e.pendingSources.map(Ho)
	], i = /* @__PURE__ */ new Set(), a = [];
	for (let t of r) {
		let n = Bo(t);
		if (i.has(n)) continue;
		i.add(n);
		let r = Vo(t), o = e.scalePreferences[n], s = o === "primary" || o === "secondary" ? o : r.scalePreference;
		s === "primary" || s === "secondary" ? r.scalePreference = s : delete r.scalePreference, a.push(r);
	}
	return a;
}
function Wo(e, t) {
	let n = e.start.getTime(), r = Math.min(e.end.getTime(), t);
	return Number.isFinite(n) && Number.isFinite(r) && r > n ? {
		start: new Date(n),
		end: new Date(r)
	} : void 0;
}
function Go(e) {
	let t = typeof e.hours == "number" && Number.isFinite(e.hours) && e.hours > 0 ? e.hours : 24;
	if (e.rollingRelativeRange && !e.viewRangeZoomed) return {
		mode: "relative",
		hours: t
	};
	let n = e.now ?? Date.now(), r = Wo(e.viewRange, n) ?? Wo(e.loadedRange, n) ?? {
		start: /* @__PURE__ */ new Date(n - 864e5),
		end: new Date(n)
	};
	return {
		mode: "absolute",
		startDate: r.start,
		endDate: r.end
	};
}
function Ko(e) {
	return e === "stair" || e === "line" || e === "column" ? e : void 0;
}
function qo(e) {
	return {
		series: Uo(e),
		range: Go(e),
		lineMode: Ko(e.runtimeLineMode) ?? Ko(e.config?.lineMode) ?? Ko(e.lineMode) ?? "stair",
		importedData: e.importedData
	};
}
function G(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
var Jo = 60, Yo = 1e3, Xo = 24, Zo = 28, Qo = 720, $o = 1e3, es = 18, ts = 44, ns = 12, rs = 14, is = .0025, as = .012, os = 48, ss = .5, cs = 2, ls = 6, us = 10, ds = 24, fs = 5, ps = .1, ms = 10, hs = 1.15, gs = 48, _s = .34, vs = .72, ys = 720, bs = 2, xs = 46, Ss = 22, Cs = [
	"current_temperature",
	"temperature",
	"hvac_action"
], ws = /* @__PURE__ */ new Set(["current_temperature", "temperature"]), Ts = 5, Es = "haBetterHistory", Ds = 50;
function Os(e) {
	let t = 0;
	for (let n of e) t += n >= "0" && n <= "9" ? 6.2 : n === "." || n === "," ? 3.2 : n === "-" ? 4 : 6.2;
	return Math.ceil(t);
}
function ks(e, t = 0) {
	let n = Math.max(0, ...e.map((e) => Os(e.value))), r = t > 0 ? t * 10 : 0, i = Math.max(n, r);
	return i > 0 ? i + Ts : 0;
}
function As(e) {
	return Ln(e);
}
function js(e) {
	let t = e?.trim();
	if (!t || !/^\d+$/.test(t)) return;
	let n = Number(t);
	return Number.isSafeInteger(n) && n > 0 ? n : void 0;
}
function Ms(e) {
	return e.group ?? e.scaleGroup;
}
function Ns(e) {
	return e.id.startsWith("attr:climate.") && (e.id.endsWith(":current_temperature") || e.id.endsWith(":temperature"));
}
function Ps(e) {
	return e.find((e) => e.scaleGroupKey === "group:temperature" && e.unit && L(e.unit))?.unit ?? e.find((e) => e.unit && L(e.unit))?.unit;
}
function Fs(e) {
	let t = Ps(e);
	return t ? e.map((e) => {
		let n = In(e.unit, t) || e.unit === void 0 && Ns(e) ? t : e.unit;
		return n === e.unit ? e : {
			...e,
			unit: n
		};
	}) : e;
}
var K = class extends Ne {
	constructor(...e) {
		super(...e), this._targetSettings = {}, this.hours = 24, this.showDatePicker = !1, this.showEntityPicker = !1, this.showImportButton = !1, this.showExportButton = !0, this.showTimeRangeSelector = !0, this.showLineModeButtons = !0, this.showLegend = !0, this.showTooltip = !0, this.showGrid = !0, this.showScale = !0, this.autoScaleSplit = !0, this.showControls = !0, this.debugPerformance = !1, this.toolsOpen = !1, this._hiddenSeriesIds = [], this._liveNow = Date.now(), this._datePickerReady = !1, this._entityComponentsReady = !1, this._targetPickerReady = !1, this._targetPickerLoadComplete = !1, this._attributeMenuOpen = !1, this._attributeSearch = "", this._path = [], this._selectedSources = [], this._selectedTargets = {}, this._removedConfigSourceIds = [], this._scalePreferences = {}, this._customEntityIds = [], this._entityPickerOpen = !1, this._datePickerOpen = !1, this._pendingAddedSources = [], this._data = new Sn(this), this._tooltip = new bi(this), this._browserHistoryInstanceId = `hbh-${Math.random().toString(36).slice(2)}`, this._prevClipX = /* @__PURE__ */ new Map(), this._prevStartTime = 0, this._prevEndTime = 0, this._prevContainerWidth = 0, this._wasLoading = !1, this._suppressLineAnimation = !1, this._suppressLiveRangeAnimation = !1, this._dragDropCommitted = !1, this._lastPickerOverlayOpen = !1, this._lastPointerDownInside = !1, this._syncingBrowserHistory = !1, this._datePickerHistoryClosing = !1, this._selectingEntityForAttributeMenu = !1, this._importedSeriesMeta = /* @__PURE__ */ new Map(), this._importedSources = [], this._importedDataActive = !1, this._containerWidth = 0, this._chartSurfaceHeight = 0, this._chartSurfaceConstrained = !1, this._surfaceHeaderContentHeight = 0, this._lastContentHeight = 0, this._graphTouchPointers = /* @__PURE__ */ new Map(), this._handleBrowserPopState = (e) => {
			let t = this._browserHistoryEntry(e.state);
			this._datePickerHistoryClosing = !1, this._syncingBrowserHistory = !0;
			try {
				if (!t) {
					this._closeBrowserHistoryOverlays();
					return;
				}
				this._openBrowserHistoryLayer(t.layer);
			} finally {
				this._syncingBrowserHistory = !1;
			}
		}, this._lastFetchKey = "", this._lastFetchSources = [], this._lastHassResolveTime = 0, this._getEntityPickerItems = () => Wa(this.hass), this._getAdditionalEntityPickerItems = (e) => {
			if (!this.hass || !e?.trim()) return [];
			let t = new Set(this._pickerEntities().map((e) => e.entity_id));
			return Ja(Wa(this.hass, Object.values(this.hass.states).filter((e) => e !== void 0).filter((e) => !t.has(e.entity_id))), e);
		}, this._handleDocumentPointerDown = (e) => {
			this._lastPointerDownInside = this._isEventInsideAttributeOverlay(e), (this._attributeMenuOpen || this._sourceSettingsSourceId || this._entityActionsEntityId) && (this._lastPointerDownInside || (e.stopPropagation(), e.stopImmediatePropagation()));
		}, this._handleDocumentClick = (e) => {
			if (!this._attributeMenuOpen && !this._sourceSettingsSourceId && !this._entityActionsEntityId) {
				this._lastPointerDownInside = !1;
				return;
			}
			let t = this._lastPointerDownInside;
			this._lastPointerDownInside = !1, t || this._isEventInsideAttributeOverlay(e) || (this._entityActionsEntityId ? (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation(), this._closeEntityActions()) : this._sourceSettingsSourceId ? (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation(), this._sourceSettingsSourceId = void 0) : (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation(), this._closeAttributeMenu()));
		};
	}
	static {
		this.styles = na;
	}
	getRuntimeConfigSnapshot() {
		return qo({
			config: this.config,
			entities: this.entities,
			targetSources: this._targetSources(),
			selectedSources: this._selectedSources,
			pendingSources: this._pendingAddedSources,
			removedConfigSourceIds: this._removedConfigSourceIds,
			scalePreferences: this._scalePreferences,
			rollingRelativeRange: this._usesRollingRelativeRange(),
			viewRangeZoomed: this._isViewRangeZoomed(),
			hours: this.config?.hours ?? this.hours ?? 24,
			viewRange: this._effectiveViewRange(),
			loadedRange: this._effectiveDateRange(),
			runtimeLineMode: this._runtimeLineMode,
			lineMode: this.lineMode,
			importedData: this._importedDataActive
		});
	}
	connectedCallback() {
		super.connectedCallback(), aa().catch(() => void 0), document.addEventListener("pointerdown", this._handleDocumentPointerDown, !0), document.addEventListener("click", this._handleDocumentClick, !0), window.addEventListener("popstate", this._handleBrowserPopState), this._resizeObserver = new ResizeObserver((e) => {
			for (let t of e) if (t.target === this) {
				let e = Math.round(t.contentRect.width);
				e !== this._containerWidth && (this._containerWidth = e);
			} else t.target === this._observedChartSurface && this._syncChartSurfaceSize(t.contentRect.height);
		}), this._resizeObserver.observe(this);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("pointerdown", this._handleDocumentPointerDown, !0), document.removeEventListener("click", this._handleDocumentClick, !0), window.removeEventListener("popstate", this._handleBrowserPopState), this._datePickerHistoryClosing = !1, this._resizeObserver?.disconnect(), this._resizeObserver = void 0, this._surfaceHeaderObserver?.disconnect(), this._surfaceHeaderObserver = void 0, this._resetGraphGestureState(), this._sourceAddBatchTimer !== void 0 && (clearTimeout(this._sourceAddBatchTimer), this._sourceAddBatchTimer = void 0), this._pendingAttributeOpenTimer !== void 0 && (clearTimeout(this._pendingAttributeOpenTimer), this._pendingAttributeOpenTimer = void 0), this._closeEntityActions(), this._stopLiveClock();
	}
	_maxXTicks() {
		if (this._containerWidth <= 0) return 12;
		let e = Math.max(3, Math.floor(this._containerWidth * 640 / 36e3));
		return this._chartSurfaceHeight > 0 && this._chartSurfaceHeight < 120 ? Math.max(3, Math.min(e, Math.floor(this._chartSurfaceHeight / 24))) : e;
	}
	_observeChartSurface() {
		let e = this.renderRoot.querySelector(".chart-surface");
		e !== this._observedChartSurface && (this._observedChartSurface && this._resizeObserver?.unobserve(this._observedChartSurface), this._observedChartSurface = e ?? void 0, e ? (this._resizeObserver?.observe(e), this._syncChartSurfaceSize(e.getBoundingClientRect().height)) : this._chartSurfaceHeight !== 0 && (this._chartSurfaceHeight = 0, this._chartSurfaceConstrained = !1));
	}
	_syncChartSurfaceSize(e) {
		let t = Math.round(e), n = this._observedChartSurface?.querySelector(".chart-graphs"), r = n ? Math.round(n.offsetHeight) : 0;
		if (this._measureGraphLayout(n ?? void 0, r), this._lastContentHeight > 0 && r > 0 && r === this._lastContentHeight && Math.abs(t - this._chartSurfaceHeight) > bs) return;
		this._lastContentHeight = r;
		let i = r < t - bs || t < r - bs, a = t < this._chartSurfaceHeight - bs, o = this._graphGroupRenderCache?.graphHeight ?? 180, s = this._chartSurfaceConstrained && o !== 180;
		i || a || s ? (this._chartSurfaceHeight !== t && (this._chartSurfaceHeight = t), this._chartSurfaceConstrained ||= !0, this._syncSurfaceHeaderOffset(this._surfaceHeaderContentHeight)) : (this._chartSurfaceHeight !== 0 && (this._chartSurfaceHeight = 0), this._chartSurfaceConstrained &&= !1);
	}
	_observeSurfaceHeader() {
		let e = this.renderRoot.querySelector(".surface-header");
		e !== this._observedSurfaceHeader && (this._surfaceHeaderObserver && this._observedSurfaceHeader && this._surfaceHeaderObserver.unobserve(this._observedSurfaceHeader), this._observedSurfaceHeader && !e && (this._surfaceHeaderContentHeight = 0, this._syncSurfaceHeaderOffset(0)), this._observedSurfaceHeader = e ?? void 0, e && (this._surfaceHeaderObserver ||= new ResizeObserver((e) => {
			for (let t of e) this._surfaceHeaderContentHeight = t.contentRect.height, this._syncSurfaceHeaderOffset(t.contentRect.height);
		}), this._surfaceHeaderObserver.observe(e)));
	}
	_measureGraphLayout(e, t) {
		if (!e || t <= 0) return;
		let n = e.querySelectorAll(".graph-section").length, r = this._graphGroupRenderCache?.graphHeight;
		if (n <= 0 || r === void 0) return;
		let i = Math.max(0, t - n * r);
		this._measuredGraphLayout = {
			graphCount: n,
			graphHeight: r,
			overheadHeight: i
		};
	}
	_syncSurfaceHeaderOffset(e) {
		let t = this.renderRoot.querySelector(".chart-surface");
		if (!t) return;
		if (e <= 0) {
			t.style.getPropertyValue("--better-history-surface-header-offset") && t.style.removeProperty("--better-history-surface-header-offset");
			return;
		}
		let n = t.querySelector(".chart-graphs"), r = Math.round(t.getBoundingClientRect().height), i = n ? Math.round(n.offsetHeight) : 0, a = i > r - bs, o = Math.max(0, (r - i) / 2), s = e + 10 - o, c = t.style.getPropertyValue("--better-history-surface-header-offset"), l = c !== "";
		if (this._chartSurfaceConstrained || a) {
			let r = Math.ceil(e + 10);
			if (c === `${r}px`) return;
			this._lastContentHeight = n ? Math.round(n.offsetHeight) : 0, t.style.setProperty("--better-history-surface-header-offset", `${r}px`);
			return;
		}
		if (s <= 0) {
			if (!l || s > -2) return;
			this._lastContentHeight = n ? Math.round(n.offsetHeight) : 0, t.style.removeProperty("--better-history-surface-header-offset");
			return;
		}
		let u = Math.ceil(2 * s);
		c !== `${u}px` && (this._lastContentHeight = n ? Math.round(n.offsetHeight) : 0, t.style.setProperty("--better-history-surface-header-offset", `${u}px`));
	}
	_effectiveStartDate() {
		return this._usesRollingRelativeRange() ? new Date(Date.now() - this._relativeRangeMs()) : this._rangeStart ?? this.startDate ?? this.config?.startDate ?? new Date(Date.now() - this._relativeRangeMs());
	}
	_effectiveEndDate() {
		if (this._usesRollingRelativeRange()) return /* @__PURE__ */ new Date();
		let e = this._requestedEndDate(), t = this._liveNow || Date.now();
		return e.getTime() > t ? new Date(t) : e;
	}
	_requestedEndDate() {
		return this._rangeEnd ?? this.endDate ?? this.config?.endDate ?? /* @__PURE__ */ new Date();
	}
	_rangeExtendsFuture() {
		return this._requestedEndDate().getTime() > Date.now();
	}
	_relativeRangeMs() {
		return (this.config?.hours ?? this.hours ?? 24) * 36e5;
	}
	_usesRollingRelativeRange() {
		return !this._importedDataActive && !this._rangeStart && !this._rangeEnd && !this.startDate && !this.endDate && !this.config?.startDate && !this.config?.endDate;
	}
	_effectiveDateRange() {
		if (this._usesRollingRelativeRange()) {
			let e = /* @__PURE__ */ new Date();
			return {
				start: new Date(e.getTime() - this._relativeRangeMs()),
				end: e
			};
		}
		return {
			start: this._effectiveStartDate(),
			end: this._effectiveEndDate()
		};
	}
	_syncLiveClock() {
		if (!this._rangeExtendsFuture()) {
			this._stopLiveClock();
			return;
		}
		if (this._liveNowTimer !== void 0) return;
		let e = Date.now();
		this._viewEnd &&= new Date(e), this._liveNow = e, this._liveNowTimer = setInterval(() => {
			if (!this._rangeExtendsFuture()) {
				this._stopLiveClock();
				return;
			}
			let e = this._effectiveEndDate().getTime(), t = !this._viewEnd || Math.abs(this._viewEnd.getTime() - e) <= Yo * 2, n = Date.now();
			this._liveNow = n, t && (this._viewEnd = new Date(n));
		}, Yo);
	}
	_stopLiveClock() {
		this._liveNowTimer !== void 0 && (clearInterval(this._liveNowTimer), this._liveNowTimer = void 0);
	}
	_browserHistoryEntry(e = window.history.state) {
		let t = typeof e == "object" && e ? e[Es] : void 0;
		if (typeof t != "object" || !t) return;
		let n = t;
		if (n.instanceId === this._browserHistoryInstanceId && (n.layer === "date-picker" || n.layer === "target-picker" || n.layer === "attribute-picker")) return {
			instanceId: n.instanceId,
			layer: n.layer
		};
	}
	_browserHistoryState(e) {
		return {
			...typeof window.history.state == "object" && window.history.state !== null ? window.history.state : {},
			[Es]: {
				instanceId: this._browserHistoryInstanceId,
				layer: e
			}
		};
	}
	_pushBrowserHistoryLayer(e) {
		this._syncingBrowserHistory || this._browserHistoryEntry()?.layer !== e && (ya() || window.history.pushState(this._browserHistoryState(e), "", window.location.href));
	}
	_replaceBrowserHistoryLayer(e) {
		this._syncingBrowserHistory || ya() || window.history.replaceState(this._browserHistoryState(e), "", window.location.href);
	}
	_closeBrowserHistoryLayer(e, t) {
		!this._syncingBrowserHistory && this._browserHistoryEntry()?.layer === e ? window.history.back() : t();
	}
	_openBrowserHistoryLayer(e) {
		this._datePickerOpen = e === "date-picker", this._entityPickerOpen = e === "target-picker", this._attributeMenuOpen = e === "attribute-picker", e === "date-picker" && this.renderRoot.querySelector("ha-date-range-picker")?.open?.(), e !== "attribute-picker" && (this._attributeSearch = "");
	}
	_closeBrowserHistoryOverlays() {
		this._datePickerOpen && this._closeDatePickerOverlay(), (this._attributeMenuOpen || this._entityPickerOpen) && this._closePickerOverlay();
	}
	_closePickerOverlay() {
		this._attributeMenuOpen = !1, this._entityPickerOpen = !1, this._attributeSearch = "", this._sourceSettingsSourceId = void 0, this._closeEntityActions();
	}
	_closeDatePickerOverlay() {
		this._datePickerOpen && (this._datePickerOpen = !1, this.renderRoot.querySelector("ha-date-range-picker")?.shadowRoot?.querySelector("date-range-picker")?.dispatchEvent(new Event("cancel-date-picker", {
			bubbles: !0,
			composed: !0
		})));
	}
	_effectiveLineMode() {
		return this._runtimeLineMode ?? this.config?.lineMode ?? this.lineMode;
	}
	_effectiveViewRange() {
		let e = this._resolved?.startDate ?? this._effectiveStartDate(), t = this._rangeExtendsFuture() ? this._effectiveEndDate() : this._resolved?.endDate ?? this._effectiveEndDate(), n = this._viewStart && this._viewStart.getTime() >= e.getTime() ? this._viewStart : e, r = this._viewEnd && this._viewEnd.getTime() <= t.getTime() ? this._viewEnd : t;
		if (r.getTime() <= n.getTime()) return {
			start: e,
			end: t
		};
		let i = this._minViewSpanMs();
		if (r.getTime() - n.getTime() >= i) return {
			start: n,
			end: r
		};
		let a = e.getTime(), o = t.getTime(), s = Math.min(Math.max(n.getTime(), a), o - i);
		return {
			start: new Date(s),
			end: new Date(s + i)
		};
	}
	_pickerEntities() {
		return this.hass ? [...this.config?.defaultEntities ?? [], ...this._customEntityIds].filter((e) => typeof e == "string" && e !== "").filter((e, t, n) => n.indexOf(e) === t).map((e) => this.hass?.states[e]).filter((e) => e !== void 0) : [];
	}
	_fetchSources() {
		let e = [], t = /* @__PURE__ */ new Set();
		if (this._resolved && !this._importedDataActive) for (let n of this._activeResolvedSeries()) t.has(n.id) || (t.add(n.id), e.push(Ti(n)));
		let n = this._importedDataActive ? this._importedSources : [...this._targetSources(), ...this._selectedSources];
		for (let r of n) for (let n of this._expandedSelectedSources(r)) t.has(n.id) || (t.add(n.id), e.push(n));
		return e;
	}
	_selectedSourcesForDisplay() {
		let e = /* @__PURE__ */ new Set(), t = [], n = this._importedDataActive ? this._importedSources : [
			...this._targetSources(),
			...this._selectedSources,
			...this._pendingAddedSources
		];
		for (let r of n) e.has(r.id) || (e.add(r.id), t.push(r));
		return t;
	}
	_targetEntityIds() {
		return this.hass ? Aa(this.hass, this._selectedTargets) : [];
	}
	_targetSources() {
		return this.hass ? ja(this.hass, this._selectedTargets).map((e) => {
			let t = this._targetSettings[e.entityId];
			return {
				...e,
				decimals: t?.decimals,
				unit: t?.unit ?? e.unit,
				group: t?.group
			};
		}) : [];
	}
	_isDefaultSource(e) {
		return this._activeResolvedSeries().some((t) => t.id === e.id && t.forced !== !1);
	}
	_activeResolvedSeries() {
		return this._resolved ? this._resolved.series.filter((e) => !this._removedConfigSourceIds.includes(e.id)) : [];
	}
	_activeResolvedConfig() {
		if (this._resolved) return {
			...this._resolved,
			series: this._activeResolvedSeries()
		};
	}
	_reconcileRemovedConfigSourceIds(e) {
		if (this._removedConfigSourceIds.length === 0) return;
		let t = new Set(e.series.filter((e) => e.forced === !1).map((e) => e.id)), n = this._removedConfigSourceIds.filter((e) => t.has(e));
		n.length !== this._removedConfigSourceIds.length && (this._removedConfigSourceIds = n);
	}
	_resolvedTemperatureUnit() {
		return this._resolved?.series.find((e) => e.scaleGroupKey === "group:temperature" && e.unit && L(e.unit))?.unit;
	}
	_resolvedSourceValueTypePromotionPending() {
		if (!this.hass || this._importedDataActive) return !1;
		let e = new Set(this._activeResolvedSeries().map((e) => e.id));
		return this._lastFetchSources.some((t) => {
			if (!e.has(t.id) || t.valueType !== "string") return !1;
			let n = this.hass?.states[t.entityId];
			if (!n) return !1;
			let r = t.kind === "entity_attribute" ? Gt(n, t.path ?? []) : Wt(n);
			return r !== void 0 && r.valueType !== "string";
		});
	}
	willUpdate(e) {
		this._data.debugPerformance = this.debugPerformance || this.config?.debugPerformance === !0;
		let t = this._usesRollingRelativeRange(), n = this._effectiveDateRange(), r = n.start.getTime(), i = n.end.getTime(), a = this._rangeExtendsFuture();
		this._syncLiveClock(), e.has("hass") && (a || t) && this._data.updateLivePoints(this.hass, this._lastFetchSources, new Date(r), new Date(i));
		let o = r !== this._prevStartTime || i !== this._prevEndTime, s = this._containerWidth !== this._prevContainerWidth, c = e.has("_rangeStart") || e.has("_rangeEnd") || e.has("startDate") || e.has("endDate") || e.has("config") || e.has("hours"), l = (a || t) && o && !s && !c;
		this._suppressLiveRangeAnimation = l, (o || s) && (l || this._prevClipX.clear(), this._prevStartTime = r, this._prevEndTime = i, this._prevContainerWidth = this._containerWidth), this._data.loading && this._data.series.length === 0 && this._prevClipX.clear();
		let u = /* @__PURE__ */ "_rangeStart._rangeEnd._selectedSources._selectedTargets._removedConfigSourceIds._scalePreferences.hass.config.entities.hours.startDate.endDate.showDatePicker.showEntityPicker.showLegend.showTooltip.showGrid.showScale.autoScaleSplit.width.height.lineMode.lineWidth.backgroundColor.graphTitle.titleFontFamily.titleFontSize.titleColor.language.debugPerformance.attributeUnits._runtimeLineMode".split(".");
		if (u.some((t) => e.has(t))) {
			let r = !u.some((t) => t !== "hass" && e.has(t));
			if ((e.has("config") || e.has("entities")) && (this._importedDataActive = !1, this._importedSeriesMeta.clear(), this._importedSources = []), r) {
				let e = Math.floor(Date.now() / 1e3) * 1e3, n = this._resolvedSourceValueTypePromotionPending();
				if ((a || t) && this._lastFetchKey && (this._lastHassResolveTime = e, !t && !n) || !t && e === this._lastHassResolveTime && this._lastFetchKey && !n) return;
				this._lastHassResolveTime = e;
			}
			let i = $i({
				config: this.config,
				entities: this.entities,
				hours: this.hours,
				startDate: n.start,
				endDate: n.end,
				showDatePicker: this.showDatePicker,
				showEntityPicker: this.showEntityPicker,
				showLegend: this.showLegend,
				showTooltip: this.showTooltip,
				showGrid: this.showGrid,
				showScale: this.showScale,
				autoScaleSplit: this.autoScaleSplit,
				width: this.width,
				height: this.height,
				lineMode: this._effectiveLineMode(),
				lineWidth: this.lineWidth,
				backgroundColor: this.backgroundColor,
				title: this.graphTitle,
				titleFontFamily: this.titleFontFamily,
				titleFontSize: this.titleFontSize,
				titleColor: this.titleColor,
				language: this.language,
				hass: this.hass,
				attributeUnits: this.attributeUnits
			});
			this._reconcileRemovedConfigSourceIds(i), this._resolved = i, this._rangeStart || this._rangeEnd || t || (this._rangeStart = i.startDate, this._rangeEnd = i.endDate), this._viewStart || this._viewEnd || t || (this._viewStart = i.startDate, this._viewEnd = i.endDate);
			let o = this._fetchSources(), s = gt(o), c = t ? `${s}|rolling|${this._relativeRangeMs()}` : `${s}|${i.startDate.getTime()}|${i.endDate.getTime()}`;
			if (c !== this._lastFetchKey) {
				let e = s === gt(this._lastFetchSources) && this._lastFetchKey !== "";
				if (this._lastFetchSources.length > 0 && !e) {
					let e = new Set(this._lastFetchSources.map((e) => e.id)), t = new Set(o.map((e) => e.id)), n = o.filter((t) => !e.has(t.id)), r = this._lastFetchSources.filter((e) => !t.has(e.id)).map((e) => e.id);
					n.length > 0 && r.length === 0 ? (this._lastFetchKey = c, this._lastFetchSources = o, this._data.addSources(this.hass, n, i.startDate, i.endDate)) : r.length > 0 && n.length === 0 ? (this._lastFetchKey = c, this._lastFetchSources = o, this._data.removeSources(r)) : (this._lastFetchKey = c, this._lastFetchSources = o, this._data.fetch(this.hass, o, i.startDate, i.endDate));
				} else this._lastFetchKey = c, this._lastFetchSources = o, this._data.fetch(this.hass, o, i.startDate, i.endDate);
			}
			i.showDatePicker && !this._datePickerReady && ga().then(() => {
				this._datePickerReady = ha();
			}), i.showEntityPicker && !this._entityComponentsReady && Xa().then(() => {
				this._entityComponentsReady = Za();
			}), i.showEntityPicker && !this._targetPickerReady && da().then((e) => {
				this._targetPickerReady = e && customElements.get("ha-target-picker") !== void 0, this._targetPickerLoadComplete = !0;
			});
		}
	}
	updated(e) {
		this._observeChartSurface(), this._observeSurfaceHeader(), e.has("_attributeMenuOpen") && this._attributeMenuOpen && this._positionEntityMenu(), e.has("_sourceSettingsSourceId") && this._sourceSettingsSourceId && this._positionSourceSettingsPopover(), e.has("_entityActionsEntityId") && this._entityActionsEntityId && (this._positionEntityActionsPopover(), this.renderRoot.querySelector(".entity-actions-item")?.focus()), (e.has("_attributeMenuOpen") || e.has("_entityPickerOpen") || e.has("_datePickerOpen") || e.has("_sourceSettingsSourceId") || e.has("_entityActionsEntityId")) && this._emitPickerOverlayState(), this._emitGraphVisibilityState(), this._animateClipPaths(), this._data.clearChangedSourceIds(), this._wasLoading = this._data.loading, this._suppressLiveRangeAnimation = !1;
	}
	_emitPickerOverlayState() {
		let e = this._datePickerOpen || this._attributeMenuOpen || this._entityPickerOpen || this._sourceSettingsSourceId !== void 0 || this._entityActionsEntityId !== void 0;
		e !== this._lastPickerOverlayOpen && (this._lastPickerOverlayOpen = e, this.dispatchEvent(new CustomEvent("picker-overlay-changed", {
			detail: { open: e },
			bubbles: !0,
			composed: !0
		})));
	}
	_onDateRangeChanged(e, t) {
		this._rangeStart = e, this._rangeEnd = t, this._viewStart = e, this._viewEnd = t, this.dispatchEvent(new CustomEvent("range-changed", {
			detail: {
				startDate: e,
				endDate: t
			},
			bubbles: !0,
			composed: !0
		})), this.requestUpdate();
	}
	_onDatePickerOpened() {
		this._datePickerOpen || this._datePickerHistoryClosing || (this._datePickerOpen = !0, this._pushBrowserHistoryLayer("date-picker"));
	}
	_onDatePickerClosed() {
		this._datePickerOpen && (this._datePickerOpen = !1, this._datePickerHistoryClosing = !this._syncingBrowserHistory && this._browserHistoryEntry()?.layer === "date-picker", this._datePickerHistoryClosing && window.history.back());
	}
	_pickScaleGroup(e, t, n) {
		if (e.valueType !== "number") return `series:${e.id}`;
		let r = Ms(e);
		if (r) {
			let e = js(r);
			if (e !== void 0) {
				let r = (n ?? this._scaleGraphKeys(t))[e - 1];
				if (r) return r;
			}
			return `group:${r}`;
		}
		let i = e.entityId.startsWith("climate.") && e.path?.length === 1 && ws.has(e.path[0]);
		if (e.unit) {
			let n = t.find((t) => t.valueType === "number" && (t.unit === e.unit || In(t.unit, e.unit)));
			if (n) return n.scaleGroupKey;
			let r = this._resolved?.series.find((t) => t.valueType === "number" && (t.unit === e.unit || In(t.unit, e.unit)));
			if (r) return r.scaleGroupKey;
			let i = this._resolved?.series.find((e) => e.scaleGroupKey === "group:temperature");
			if (i && L(e.unit)) return i.scaleGroupKey;
			let a = t.find((e) => e.scaleGroupKey === "group:temperature");
			if (a && L(e.unit)) return a.scaleGroupKey;
		}
		if (i) {
			let e = t.find((e) => e.valueType === "number" && e.unit !== void 0 && L(e.unit));
			return e ? e.scaleGroupKey : "group:temperature";
		}
		return e.unit ? `unit:${e.unit}` : `series:${e.id}`;
	}
	_scaleGraphKeys(e) {
		return [...new Set(e.filter((e) => e.valueType === "number" || e.valueType === "boolean").map((e) => e.valueType === "boolean" ? "group:boolean" : e.scaleGroupKey))];
	}
	_usesScaleGraphAlias(e) {
		return e.valueType === "number" && js(Ms(e)) !== void 0;
	}
	_renderSeriesFromSource(e, t, n, r, i = e.unit) {
		let a = e.entityId.startsWith("climate.") && e.path?.length === 1 ? e.path[0] : void 0, o = this._importedSeriesMeta.get(e.id);
		return {
			id: e.id,
			entity: e.entityId,
			label: e.label,
			color: o?.color ?? (a ? wn[a] : void 0) ?? On(r),
			unit: i,
			decimals: e.decimals,
			scaleGroupKey: n,
			scaleMode: "auto",
			scalePreference: this._effectiveScalePreference(e.id, e.scalePreference ?? o?.scalePreference),
			lineMode: this._runtimeLineMode ?? o?.lineMode ?? this._defaultLineMode(),
			lineWidth: this._defaultLineWidth(),
			showPoints: o?.showPoints ?? !1,
			pointRadius: o?.pointRadius ?? 2.5,
			valueType: e.valueType,
			points: t?.points ?? []
		};
	}
	_unitForScaleGroup(e, t, n) {
		if (!e.unit || !L(e.unit)) return e.unit;
		let r = n.find((n) => n.scaleGroupKey === t && In(n.unit, e.unit));
		return r?.unit ? r.unit : this._activeResolvedSeries().find((n) => n.scaleGroupKey === t && In(n.unit, e.unit))?.unit ?? e.unit;
	}
	_defaultLineMode() {
		let e = this._effectiveLineMode();
		return e === "line" || e === "column" ? e : "stair";
	}
	_defaultLineWidth() {
		let e = this.config?.lineWidth ?? this.lineWidth;
		return typeof e == "number" ? Number.isFinite(e) && e >= 0 ? String(e) : "2.5" : typeof e == "string" && e.trim() !== "" ? e.trim() : "2.5";
	}
	_effectiveScalePreference(e, t) {
		return this._scalePreferences[e] ?? t ?? "auto";
	}
	_showImportButton() {
		return this.showImportButton || this.config?.showImportButton === !0;
	}
	_showExportButton() {
		return this.config?.showExportButton !== !1 && this.showExportButton;
	}
	_showTimeRangeSelector() {
		return this.config?.showTimeRangeSelector !== !1 && this.showTimeRangeSelector;
	}
	_allSeriesHaveExplicitLineMode() {
		if (this._selectedSourcesForDisplay().length > 0) return !1;
		if (this.config?.lineMode != null) return !0;
		let e = this.config?.series;
		return e && e.length > 0 ? e.every((e) => e.lineMode != null) : !1;
	}
	_showLineModeButtons() {
		return !this._allSeriesHaveExplicitLineMode() && this.config?.showLineModeButtons !== !1 && this.showLineModeButtons;
	}
	_hasForcedConfigSeries() {
		return this._activeResolvedSeries().some((e) => e.forced !== !1);
	}
	_buildRenderSeries() {
		if (!this._resolved && !this._importedDataActive) return [];
		let e = this._importedDataActive ? [] : this._activeResolvedSeries().flatMap((e) => {
			let t = this._data.series.find((t) => t.source.id === e.id);
			return [{
				id: e.id,
				entity: e.entity,
				label: e.label,
				color: e.color,
				unit: e.unit,
				decimals: e.decimals,
				scaleGroupKey: e.scaleGroupKey,
				scaleMode: e.scaleMode,
				scaleMin: e.scaleMin,
				scaleMax: e.scaleMax,
				scalePreference: this._effectiveScalePreference(e.id, e.scalePreference),
				lineMode: this._runtimeLineMode ?? e.lineMode,
				lineWidth: e.lineWidth,
				showPoints: e.showPoints,
				pointRadius: e.pointRadius,
				valueType: e.valueType,
				points: t?.points ?? []
			}];
		}), t = [], n = new Set(e.map((e) => e.id));
		for (let e of this._selectedSourcesForDisplay()) for (let r of this._expandedSelectedSources(e)) {
			if (n.has(r.id)) continue;
			let e = this._data.series.find((e) => e.source.id === r.id);
			n.add(r.id), t.push({
				source: r,
				fetched: e
			});
		}
		let r = [...e], i = /* @__PURE__ */ new Map();
		for (let { source: e, fetched: n } of t) {
			if (this._usesScaleGraphAlias(e)) continue;
			let t = this._pickScaleGroup(e, r), a = this._unitForScaleGroup(e, t, r);
			i.set(e.id, {
				scaleGroupKey: t,
				unit: a
			}), r.push(this._renderSeriesFromSource(e, n, t, r.length, a));
		}
		let a = this._scaleGraphKeys(r);
		for (let { source: n, fetched: o } of t) {
			let t = i.get(n.id), s = t?.scaleGroupKey ?? this._pickScaleGroup(n, e, a);
			e.push(this._renderSeriesFromSource(n, o, s, e.length, t?.unit ?? this._unitForScaleGroup(n, s, r)));
		}
		return Fs(e);
	}
	_chartSourceKey() {
		return [...(this._importedDataActive ? [] : this._activeResolvedSeries()).map((e) => [
			e.id,
			e.label,
			e.color,
			e.unit ?? "",
			e.decimals ?? "",
			e.scaleGroupKey,
			e.scaleMode,
			e.scaleMin ?? "",
			e.scaleMax ?? "",
			this._effectiveScalePreference(e.id, e.scalePreference),
			e.lineMode,
			e.lineWidth,
			e.showPoints,
			e.pointRadius,
			e.valueType
		].join("~")) ?? [], ...this._selectedSourcesForDisplay().flatMap((e) => this._expandedSelectedSources(e)).map((e) => [
			e.id,
			e.label,
			e.kind,
			e.unit ?? "",
			e.decimals ?? "",
			Ms(e) ?? "",
			this._effectiveScalePreference(e.id, e.scalePreference),
			e.valueType,
			this._defaultLineMode(),
			this._defaultLineWidth(),
			!1,
			Oi
		].join("~"))].join("|");
	}
	_chartData() {
		let e = this._hiddenSeriesIds.join("|"), t = this._chartSourceKey(), n = this._chartRenderCache, r = this._effectiveViewRange(), i = r.start.getTime(), a = r.end.getTime(), o = this._containerWidth, s = !this._data.loading, c = this._resolved?.autoScaleSplit ?? !0;
		if (n && n.seriesRef === this._data.series && n.sourceKey === t && n.hiddenKey === e && n.startTime === i && n.endTime === a && n.extendStairToEnd === s && n.autoScaleSplit === c && n.containerWidth === o) return n.data;
		let l = this._maxXTicks(), u = this._buildRenderSeries(), d = u.filter((e) => !this._hiddenSeriesIds.includes(e.id)), f = {
			start: i,
			end: Math.max(a, i + 1)
		}, p = this._data.debugPerformance, m = p ? F() : 0, h = qr(u, d, f, this._resolved?.disableClimateOverlay ?? !1, l, s, c), g = p ? F() - m : 0;
		return p && I(p, "chart.build_data", {
			allSeriesCount: u.length,
			visibleSeriesCount: d.length,
			pointCount: d.reduce((e, t) => e + t.points.length, 0),
			groupCount: h.numericScales.length,
			segmentCount: h.segments.length,
			lineCount: h.numericLines.length,
			buildDurationMs: Math.round(g)
		}), this._chartRenderCache = {
			seriesRef: this._data.series,
			sourceKey: t,
			hiddenKey: e,
			startTime: i,
			endTime: a,
			extendStairToEnd: s,
			autoScaleSplit: c,
			containerWidth: o,
			data: h
		}, h;
	}
	_graphGroups(e) {
		let t = this._maxXTicks(), n = this._graphHeightFor(e), r = this._graphGroupRenderCache;
		if (r && r.dataRef === e && r.maxXTicks === t && r.graphHeight === n) return r.groups;
		let i = ri(e, t, n);
		return this._graphGroupRenderCache = {
			dataRef: e,
			maxXTicks: t,
			graphHeight: n,
			groups: i
		}, i;
	}
	_lineDomKey(e, t) {
		return `${t}:${e}`;
	}
	_safeLineDomId(e) {
		return e.replace(/[^a-zA-Z0-9]/g, "_");
	}
	_shouldAnimateLine(e, t, n = e.endX) {
		let r = this._prevClipX.get(t) ?? 0;
		return this._data.loading && !this._suppressLineAnimation && !this._suppressLiveRangeAnimation && this._data.changedSourceIds.has(e.id) && n > r;
	}
	_graphHeightFor(e) {
		if (!this._chartSurfaceConstrained || this._chartSurfaceHeight <= 0) return 180;
		let t = this._graphCountFor(e), n = this._measuredGraphLayout?.graphCount === t ? this._measuredGraphLayout.overheadHeight : void 0, r = this._estimatedGraphOverhead(e, t), i = n ?? r, a = this._chartSurfaceHeight - i, o = this._containerWidth > 0 ? this._containerWidth * 640 / 720 : 640, s = Math.max(180, Math.min(Math.floor(o * _s), Math.floor(this._chartSurfaceHeight / t * vs), ys)), c = Math.floor(Math.max(0, a) / t);
		return Math.max(gs, Math.min(c, s));
	}
	_graphCountFor(e) {
		return Math.max(new Set(e.numericScales.map((e) => e.graphKey)).size, +!!e.allSeries.some((e) => e.valueType !== "number" && e.valueType !== "boolean"), 1);
	}
	_estimatedGraphOverhead(e, t) {
		let n = e.allSeries.filter((e) => e.valueType !== "number" && e.valueType !== "boolean").length, r = this._resolved?.showLegend ?? !0 ? t * 30 : 0;
		return t * 62 + r + (n > 0 ? 10 + n * 14 : 0);
	}
	_graphAxisGutters(e) {
		if (!(this._resolved?.showScale ?? !0)) return {
			left: "0px",
			right: "0px"
		};
		let t = 0, n = 0;
		for (let r of e) {
			let e = this._axisSeriesDots(r, "left"), i = this._axisSeriesDots(r, "right"), a = e.length || +!!this._draggingAxisSeriesId, o = i.length || +!!this._draggingAxisSeriesId;
			t = Math.max(t, ks(r.yLabels, a)), n = Math.max(n, ks(r.rightYLabels, o));
		}
		return {
			left: `${t}px`,
			right: `${n}px`
		};
	}
	_renderGraphGroup(e, t, n) {
		let r = this._resolved?.showLegend ?? !0, i = this._resolved?.showGrid ?? !0, a = this._resolved?.showScale ?? !0, o = e.series.map((e) => e.id).join("|"), s = a ? this._axisSeriesDots(e, "left") : [], c = a ? this._axisSeriesDots(e, "right") : [], l = 28 + e.graphHeight, u = l + 3, d = l + 16 + 6;
		return k`
      <div class="graph-section">
        <div class="graph-row" style=${`--axis-label-gap:${Ts}px;--axis-left-gutter:${n.left};--axis-right-gutter:${n.right};`}>
          <div
            class="axis-labels axis-labels--left"
            style="height:${e.canvasHeight}px"
            @dragover=${(e) => this._onAxisDragOver("left", e)}
            @dragleave=${(e) => this._onAxisDragLeave("left", e)}
            @drop=${(t) => this._onAxisDrop(e, "left", t)}
          >
            ${a ? this._renderAxisColorDots(e, s, "left") : j}
            ${a ? e.yLabels.map((e) => k`<span class="y-axis-label y-axis-label--left" style="top:${e.y.toFixed(1)}px;">${e.value}</span>`) : j}
          </div>
          <div
            class="graph-canvas"
            data-series-ids=${o}
            style="height:${e.canvasHeight}px"
            @wheel=${(e) => this._onGraphWheel(e)}
            @pointerdown=${(e) => this._onGraphPointerDown(e)}
            @pointermove=${(e) => this._onGraphPointerMove(e)}
            @pointerup=${(e) => this._onGraphPointerEnd(e)}
            @pointercancel=${(e) => this._onGraphPointerEnd(e)}
          >
            <svg
              viewBox="${40} 0 ${640} ${e.svgHeight}"
              height="${e.svgHeight}"
              preserveAspectRatio="none"
            >
              ${i ? e.xLabels.map((e) => A`
                      <line class="grid-line grid-line--vertical" x1=${e.x.toFixed(1)} y1=${18} x2=${e.x.toFixed(1)} y2=${l}></line>
                    `) : j}
              ${i ? e.yLabels.map((e) => A`
                      <line class="grid-line grid-line--horizontal" x1=${40} y1=${e.y.toFixed(1)} x2=${680} y2=${e.y.toFixed(1)}></line>
                    `) : j}
              <defs>
                ${e.lines.map((n) => {
			let r = this._lineDomKey(n.id, t), i = this._safeLineDomId(r), a = `clip-${i}`, o = `rect-${i}`, s = n.endX;
			return A`
                    <clipPath id=${a}>
                      <rect id=${o} x="0" y="0" width=${this._shouldAnimateLine(n, r, s) ? this._prevClipX.get(r) ?? 0 : s} height=${e.svgHeight}></rect>
                    </clipPath>
                  `;
		})}
              </defs>
              ${e.heatingAreas.map((e) => A`<polygon class="climate-heating-area" points=${e.points}></polygon>`)}
              ${e.columns.map((e) => A`<rect class="column" x=${e.x.toFixed(1)} y=${e.y.toFixed(1)} width=${e.width.toFixed(1)} height=${e.height.toFixed(1)} fill=${e.fill}></rect>`)}
              ${e.lines.map((e) => {
			let n = this._lineDomKey(e.id, t), r = `clip-${this._safeLineDomId(n)}`, i = e.endX, a = this._shouldAnimateLine(e, n, i);
			return A`<path class="line" style=${`--better-history-line-width:${e.lineWidth};`} clip-path="url(#${r})" data-line-id=${e.id} data-line-dom-key=${n} data-animate-clip=${a ? "true" : j} data-target-x=${i} d=${e.path} stroke=${e.color}></path>`;
		})}
              ${e.pointMarkers.map((e) => {
			let n = this._lineDomKey(e.id, t), r = `clip-${this._safeLineDomId(n)}`;
			return A`
                  <path
                    class="point-markers"
                    style=${`--better-history-point-diameter:${e.radius * 2};`}
                    clip-path="url(#${r})"
                    d=${e.path}
                    stroke=${e.color}
                  ></path>
                `;
		})}
              ${e.segments.map((e) => A`<rect class="segment" x=${e.x} y=${e.y} width=${e.width} height="9" fill=${e.fill}></rect>`)}
              ${e.series.filter((e) => e.valueType !== "number" && e.valueType !== "boolean").map((e, t) => A`<rect class="segment-border" x=${40} y=${d + t * 14} width=${640} height="9" fill="none" stroke=${e.color}></rect>`)}
              ${a ? A`<line class="axis" x1=${40} y1=${18} x2=${40} y2=${l}></line>` : j}
              ${a && e.rightYLabels.length > 0 ? A`<line class="axis" x1=${680} y1=${18} x2=${680} y2=${l}></line>` : j}
              ${a ? A`<line class="axis" x1=${40} y1=${l} x2=${680} y2=${l}></line>` : j}
              ${a && e.scale ? e.yLabels.map((e) => A`
                      <line class="axis tick" x1=${40} y1=${e.y.toFixed(1)} x2=${44} y2=${e.y.toFixed(1)}></line>
                    `) : j}
              ${a ? e.rightYLabels.map((e) => A`
                      <line class="axis tick" x1=${676} y1=${e.y.toFixed(1)} x2=${680} y2=${e.y.toFixed(1)}></line>
                    `) : j}
            </svg>
            ${a ? e.xLabels.map((e) => {
			let t = ((e.x - 40) / 640 * 100).toFixed(2);
			return k`<span class="x-axis-label ${e.bold ? "x-axis-label--bold" : ""}" style="left:${t}%;top:${u}px;">${e.label}</span>`;
		}) : j}
          </div>
          <div
            class="axis-labels axis-labels--right"
            style="height:${e.canvasHeight}px"
            @dragover=${(e) => this._onAxisDragOver("right", e)}
            @dragleave=${(e) => this._onAxisDragLeave("right", e)}
            @drop=${(t) => this._onAxisDrop(e, "right", t)}
          >
            ${a ? this._renderAxisColorDots(e, c, "right") : j}
            ${a ? e.rightYLabels.map((e) => k`<span class="y-axis-label y-axis-label--right" style="top:${e.y.toFixed(1)}px;">${e.value}</span>`) : j}
          </div>
        </div>
        ${r && e.allSeries.length > 0 ? k`
            <div class="graph-legend">
              ${e.allSeries.map((e) => k`
                  <button class="legend-item" ?hidden-series=${this._hiddenSeriesIds.includes(e.id)} @click=${() => this._toggleSeries(e.id)}>
                    <span class="swatch" style=${e.valueType === "string" ? `background:color-mix(in srgb,${e.color} 30%,transparent);border:1px solid ${e.color};` : `background:${e.color};`}></span>
                    <span class="legend-label">${e.label}</span>
                  </button>
                `)}
            </div>
          ` : j}
      </div>
    `;
	}
	_axisSeriesDots(e, t) {
		let n = new Set(e.scales.filter((e) => e.axis === t).flatMap((e) => [...e.ids]));
		return e.series.filter((e) => (e.valueType === "number" || e.valueType === "boolean") && n.has(e.id));
	}
	_renderAxisColorDots(e, t, n) {
		let r = this._draggingAxisSeriesId;
		if (t.length === 0 && !r) return j;
		let i = this._axisDropTarget === n && r ? this._canDropAxisSeries(e, r, n) ? "valid" : "invalid" : void 0, a = i === "valid" && r ? e.series.find((e) => e.id === r)?.color : void 0;
		return k`
      <span
        class="axis-color-dots axis-color-dots--${n}"
        style="top:${1}px;"
        data-drop-state=${i ?? j}
        @dragover=${(e) => this._onAxisDragOver(n, e)}
        @dragleave=${() => this._onAxisDragLeave(n)}
        @drop=${(t) => this._onAxisDrop(e, n, t)}
        @touchstart=${(t) => this._onAxisDotsTouchStart(e, n, t)}
      >
        ${a && n === "left" ? k`<span class="axis-drop-preview"><span class="axis-color-dot" style="background:${a};"></span></span>` : j}
        ${t.map((t) => {
			let r = this._canDragAxisSeries(e, t.id, n);
			return k`
            <span
              class="axis-color-dot-hit axis-color-dot-hit--${n}"
              style="color:${t.color};"
              data-series-id=${t.id}
              draggable=${r}
              ?dragging=${this._draggingAxisSeriesId === t.id}
              title=${t.label}
              @dragstart=${(r) => this._onAxisDotDragStart(e, t.id, n, r)}
              @dragend=${() => this._onAxisDotDragEnd()}
              @contextmenu=${(e) => e.preventDefault()}
            >
              <span class="axis-color-dot" style="background:${t.color};"></span>
            </span>
          `;
		})}
        ${a && n === "right" ? k`<span class="axis-drop-preview"><span class="axis-color-dot" style="background:${a};"></span></span>` : j}
      </span>
    `;
	}
	_axisDraggableSeries(e) {
		let t = e.series.filter((e) => e.valueType === "number" || e.valueType === "boolean"), n = new Set(t.map((e) => As(e.unit)));
		return t.length >= 2 && n.size === 1 ? t : [];
	}
	_canDragAxisSeries(e, t, n) {
		return this._canDropAxisSeries(e, t, n === "left" ? "right" : "left");
	}
	_canDropAxisSeries(e, t, n) {
		let r = this._axisDraggableSeries(e).find((e) => e.id === t);
		if (!r) return !1;
		let i = e.scales.find((e) => e.axis === n);
		return i ? e.series.filter((e) => i.ids.has(e.id)).every((e) => As(e.unit) === As(r.unit)) : n === "right";
	}
	_onAxisDotDragStart(e, t, n, r) {
		this._canDragAxisSeries(e, t, n) ? (this._draggingAxisSeriesId = t, r.dataTransfer?.setData("text/plain", t), r.dataTransfer && (r.dataTransfer.effectAllowed = "move")) : r.preventDefault();
	}
	_clearAxisDrag() {
		this._draggingAxisSeriesId = void 0, this._axisDropTarget = void 0;
	}
	_onAxisDotDragEnd() {
		this._clearAxisDrag();
	}
	_onAxisDragOver(e, t) {
		(this._draggingAxisSeriesId ?? t.dataTransfer?.getData("text/plain")) && (this._axisDropTarget = e, t.preventDefault(), t.dataTransfer && (t.dataTransfer.dropEffect = "move"));
	}
	_onAxisDragLeave(e, t) {
		let n = t?.currentTarget, r = t?.relatedTarget;
		n instanceof Node && r instanceof Node && n.contains(r) || this._axisDropTarget === e && (this._axisDropTarget = void 0);
	}
	_onAxisDrop(e, t, n) {
		let r = this._draggingAxisSeriesId ?? n?.dataTransfer?.getData("text/plain");
		r && (n?.preventDefault(), this._axisDropTarget = void 0, this._canDropAxisSeries(e, r, t) && (this._scalePreferences = {
			...this._scalePreferences,
			[r]: t === "right" ? "secondary" : "primary"
		}));
	}
	_onAxisDotsTouchStart(e, t, n) {
		let r = n.touches?.[0], i = n.currentTarget;
		if (!r || !i) return;
		let a = this._nearestAxisDot(i, r.clientX, r.clientY);
		a && this._onAxisDotTouchStart(e, a, t, n);
	}
	_nearestAxisDot(e, t, n) {
		let r;
		return e.querySelectorAll(".axis-color-dot-hit[data-series-id]").forEach((e) => {
			let i = e.dataset.seriesId;
			if (!i) return;
			let a = e.getBoundingClientRect(), o = a.left + a.width / 2, s = a.top + a.height / 2, c = Math.hypot(t - o, n - s);
			(!r || c < r.distance) && (r = {
				id: i,
				distance: c
			});
		}), r?.id;
	}
	_onAxisDotTouchStart(e, t, n, r) {
		if (!this._canDragAxisSeries(e, t, n)) return;
		r.preventDefault();
		let i = e.series.find((e) => e.id === t);
		if (!i) return;
		let a = r.currentTarget?.closest(".graph-row");
		this._draggingAxisSeriesId = t;
		let o = this.renderRoot?.querySelector(".axis-touch-drag-preview");
		if (o) {
			o.style.display = "block", o.style.background = i.color;
			let e = r.touches?.[0];
			e && this._positionAxisTouchPreview(o, e);
		}
		let s = (e) => {
			e.preventDefault();
			let t = e.touches[0];
			t && (this._axisDropTarget = a ? this._touchDropTarget(a, t.clientX, t.clientY) : void 0, o && this._positionAxisTouchPreview(o, t));
		}, c = () => {
			document.removeEventListener("touchmove", s), document.removeEventListener("touchend", c), document.removeEventListener("touchcancel", c), o && (o.style.display = "none", o.style.background = "");
			let t = this._axisDropTarget;
			t && this._onAxisDrop(e, t), this._clearAxisDrag();
		};
		document.addEventListener("touchmove", s, { passive: !1 }), document.addEventListener("touchend", c), document.addEventListener("touchcancel", c);
	}
	_positionAxisTouchPreview(e, t) {
		e.style.left = `${t.clientX}px`, e.style.top = `${t.clientY - xs}px`;
	}
	_touchDropTarget(e, t, n) {
		let r = e.querySelector(".axis-labels--left"), i = e.querySelector(".axis-labels--right");
		if (r && this._isTouchInsideAxisDropZone(r, t, n)) return "left";
		if (i && this._isTouchInsideAxisDropZone(i, t, n)) return "right";
	}
	_isTouchInsideAxisDropZone(e, t, n) {
		let r = e.getBoundingClientRect();
		return t >= r.left - Ss && t <= r.right + Ss && n >= r.top && n <= r.bottom;
	}
	_animateClipPaths() {
		let e = this.renderRoot;
		e && e.querySelectorAll("path[data-line-id]").forEach((t) => {
			let n = t.getAttribute("data-line-id"), r = t.getAttribute("data-line-dom-key") ?? n, i = Number(t.getAttribute("data-target-x"));
			if (!n || !r || !Number.isFinite(i)) return;
			let a = this._prevClipX.get(r) ?? 0, o = this._safeLineDomId(r), s = e.querySelector(`#rect-${o}`);
			if (s instanceof SVGRectElement) {
				if (t.getAttribute("data-animate-clip") !== "true") {
					s.style.removeProperty("transition"), s.setAttribute("width", i.toString()), this._prevClipX.set(r, i);
					return;
				}
				s.style.setProperty("transition", "none"), s.setAttribute("width", a.toString()), s.getBoundingClientRect(), s.style.setProperty("transition", "width 0.9s cubic-bezier(0.25, 0.1, 0.25, 1)"), s.setAttribute("width", i.toString()), this._prevClipX.set(r, i);
			}
			t.removeAttribute("data-animate-clip");
		});
	}
	_renderChartBody() {
		if (this._data.error) {
			this._queueGraphVisible(!1);
			let e = /timed?\s*out/i.test(this._data.error);
			return k`<div class="error">${H(this.hass, e ? "error_timeout" : "error")}</div>`;
		}
		if (!this._resolved || this._resolved.series.length === 0 && this._selectedSourcesForDisplay().length === 0) return this._queueGraphVisible(!1), j;
		let e = this._chartData(), t = e.visibleSeries.some((e) => e.points.length > 0), n = this._resolved.showTooltip, r = this._graphGroups(e), i = this._graphAxisGutters(r), a = r.length > 0 && (t || this._data.loading), o = this._isViewRangeZoomed();
		this._queueGraphVisible(a), this._suppressLineAnimation = this._wasLoading && !this._data.loading;
		let s = r.reduce((e, t) => e + t.canvasHeight, 0);
		if (t && n) {
			let t = r.flatMap((e) => e.allSeries.map((e) => ({
				id: e.id,
				label: e.label,
				color: e.color,
				decimals: oi(this.hass, e.entity, e.id.startsWith("attr:"), e.decimals),
				unit: e.unit
			})));
			this._tooltip.sync(t, this._data.series, this._hiddenSeriesIds, s, e.timeBounds, ci(this.hass, this.language));
		}
		return k`
      <div class="chart-surface">
        ${a ? k`
              <div class="chart-graphs"
                ?zoomed=${o}
                @pointermove=${n ? (e) => this._tooltip.handlePointerMove(e) : j}
                @pointerleave=${n ? () => this._tooltip.handlePointerLeave() : j}
              >
                ${r.map((e, t) => this._renderGraphGroup(e, t, i))}
                ${n ? this._tooltip.renderTooltip() : j}
              </div>` : this._data.loading ? j : k`<div class="empty">${H(this.hass, "empty")}</div>`}
      </div>
    `;
	}
	_renderEntityPickerUI() {
		if (!this._resolved?.showEntityPicker || !this._entityComponentsReady || !this._targetPickerLoadComplete) return j;
		let e = this._entityActionsEntityId ? this._targetSources().find((e) => e.entityId === this._entityActionsEntityId) : void 0;
		return Qa({
			hass: this.hass,
			menuOpen: this._attributeMenuOpen,
			entityPickerOpen: this._entityPickerOpen,
			selectedEntityId: this._selectedEntityId,
			path: this._path,
			selectedSources: this._selectedSources,
			targetSelection: this._selectedTargets,
			targetPickerReady: this._targetPickerReady,
			disableTargetPickerWhileLoading: !0,
			targetEntityIds: this._targetEntityIds(),
			explicitTargetEntityIds: W(this._selectedTargets),
			draggingSourceId: this._draggingSourceId,
			resolved: this._activeResolvedConfig(),
			loading: this._data.loading,
			attributeSearch: this._attributeSearch,
			getItems: this._getEntityPickerItems,
			getAdditionalItems: this._getAdditionalEntityPickerItems,
			onEntityPickerOpened: () => this._onEntityPickerOpened(),
			onEntityPickerClosed: () => this._onEntityPickerClosed(),
			onEntitySelected: (e) => this._onEntitySelected(e),
			onTargetSelectionChanged: (e) => this._onTargetSelectionChanged(e),
			onEntityActionsOpen: (e, t, n) => this._openEntityActions(e, t, n),
			onEntityStateAdded: (e) => this._setExplicitTargetEntity(e, !0, !1),
			onEntityStateRemoved: (e) => this._setExplicitTargetEntity(e, !1, !1),
			onAttributeSearchChanged: (e) => {
				this._attributeSearch = e;
			},
			onSourceAdded: (e) => this._addSource(e),
			onSourceRemoved: (e) => this._removeSource(e),
			onSourceDragStart: (e, t) => this._onSourceDragStart(e, t),
			onSourceDragOver: (e, t) => this._onSourceDragOver(e, t),
			onSourceDragEnd: () => this._onSourceDragEnd(),
			onSourceDrop: (e, t) => this._onSourceDrop(e, t),
			sourceSettingsSourceId: this._sourceSettingsSourceId,
			sourceSettingsUnit: this._sourceSettingsSource()?.unit,
			sourceSettingsGroup: this._sourceSettingsSource() ? Ms(this._sourceSettingsSource()) : void 0,
			sourceSettingsNumeric: this._sourceSettingsSource()?.valueType === "number",
			sourceSettingsDecimals: this._sourceSettingsSource()?.decimals,
			entityActionsEntityId: this._entityActionsEntityId,
			onEntityActionsClose: () => this._closeEntityActions(),
			onEntityAttributesSelect: () => this._selectAttributesFromEntityActions(),
			entityActionsDecimals: this._entityActionsEntityId ? this._targetSettings[this._entityActionsEntityId]?.decimals : void 0,
			entityActionsUnit: e?.unit,
			entityActionsGroup: e ? Ms(e) : void 0,
			...this._activeResolvedSeries().some((e) => e.id === `state:${this._entityActionsEntityId}`) ? {} : {
				onEntityDecimalsChanged: (e, t) => this._updateTargetSettings(e, { decimals: ai(t) }),
				onEntityUnitChanged: (e, t) => this._updateTargetSettings(e, { unit: t.trim() || void 0 }),
				onEntityGroupChanged: (e, t) => this._updateTargetSettings(e, { group: t.trim() || void 0 })
			},
			onSourceSettingsOpen: (e) => this._openSourceSettings(e),
			onSourceSettingsClose: () => {
				this._sourceSettingsSourceId = void 0;
			},
			onSourceSettingsDecimalsChanged: (e) => this._updateSourceSettings({ decimals: ai(e) }),
			onSourceSettingsUnitChanged: (e) => {
				let t = e.trim();
				this._updateSourceSettings({ unit: t || void 0 });
			},
			onSourceSettingsGroupChanged: (e) => {
				let t = e.trim();
				this._updateSourceSettings({
					group: t || void 0,
					scaleGroup: void 0
				});
			},
			onBreadcrumbClick: (e) => {
				this._path = e;
			},
			onCloseMenu: () => this._closeAttributeMenu()
		});
	}
	_rangePercent(e, t) {
		let n = this._resolved?.startDate.getTime() ?? this._effectiveStartDate().getTime(), r = this._rangeExtendsFuture() ? this._effectiveEndDate().getTime() : this._resolved?.endDate.getTime() ?? this._effectiveEndDate().getTime(), i = Math.max(r - n, 1), a = e?.getTime() ?? t.getTime();
		return Math.round((a - n) / i * 1e3);
	}
	_loadedRangeMs() {
		let e = this._resolved?.startDate.getTime() ?? this._effectiveStartDate().getTime(), t = this._rangeExtendsFuture() ? this._effectiveEndDate().getTime() : this._resolved?.endDate.getTime() ?? this._effectiveEndDate().getTime(), n = Math.max(t, e + 1);
		return {
			start: e,
			end: n,
			span: n - e
		};
	}
	_isViewRangeZoomed() {
		let e = this._loadedRangeMs(), t = this._effectiveViewRange();
		return t.end.getTime() - t.start.getTime() < e.span - 1;
	}
	_zoomGraphViewAt(e, t, n, r, i, a = .25, o = 4) {
		let s = this._effectiveViewRange(), c = r ?? s.start.getTime(), l = i ?? s.end.getTime(), u = Math.max(1, l - c), d = Math.max(1, u * Math.min(o, Math.max(a, t))), f = Math.max(0, Math.min(1, e)), p = c + f * u - f * d;
		this._setViewRangeMs(p, p + d, n);
	}
	_panGraphView(e, t, n, r) {
		if (t <= 0) return;
		let i = Math.max(1, r - n), a = n - e / t * i;
		this._setViewRangeMs(a, a + i, t);
	}
	_wheelDeltaPx(e) {
		return e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
	}
	_isTrackpadPinchWheel(e) {
		return e.deltaMode === 0 && Math.abs(e.deltaY) < os;
	}
	_onGraphWheel(e) {
		if (!(e.ctrlKey || e.metaKey)) return;
		let t = e.currentTarget;
		if (!(t instanceof HTMLElement)) return;
		let n = t.getBoundingClientRect();
		if (n.width <= 0) return;
		e.preventDefault(), e.stopPropagation();
		let r = (e.clientX - n.left) / n.width, i = this._isTrackpadPinchWheel(e), a = i ? as : is, o = Math.exp(this._wheelDeltaPx(e) * a);
		this._zoomGraphViewAt(r, o, n.width, void 0, void 0, i ? ss : void 0, i ? cs : void 0);
	}
	_onGraphPointerDown(e) {
		let t = e.currentTarget;
		if (t instanceof HTMLElement) {
			if (e.pointerType === "mouse") {
				if (e.button !== 0 || !this._isViewRangeZoomed()) return;
				let n = t.getBoundingClientRect();
				if (n.width <= 0) return;
				let r = this._effectiveViewRange();
				this._graphMouseDrag = {
					pointerId: e.pointerId,
					startX: e.clientX,
					startY: e.clientY,
					startViewStart: r.start.getTime(),
					startViewEnd: r.end.getTime(),
					width: n.width,
					active: !1,
					target: t
				}, t.setPointerCapture(e.pointerId);
			} else if (e.pointerType === "touch" && (this._graphTouchPointers.set(e.pointerId, {
				x: e.clientX,
				y: e.clientY
			}), this._graphTouchPointers.size === 2)) {
				for (let e of this._graphTouchPointers.keys()) t.setPointerCapture(e);
				this._startGraphTouchGesture(t);
			}
		}
	}
	_onGraphPointerMove(e) {
		e.pointerType === "mouse" && this._graphMouseDrag?.pointerId === e.pointerId ? this._moveGraphMouseDrag(e) : e.pointerType === "touch" && this._graphTouchPointers.has(e.pointerId) && (this._graphTouchPointers.set(e.pointerId, {
			x: e.clientX,
			y: e.clientY
		}), this._moveGraphTouchGesture(e));
	}
	_onGraphPointerEnd(e) {
		this._graphMouseDrag?.pointerId === e.pointerId && this._endGraphMouseDrag(e.pointerId), e.pointerType === "touch" && (this._graphTouchPointers.delete(e.pointerId), this._graphTouchPointers.size < 2 && this._endGraphTouchGesture());
	}
	_moveGraphMouseDrag(e) {
		let t = this._graphMouseDrag;
		if (!t) return;
		let n = e.clientX - t.startX, r = e.clientY - t.startY;
		if (!t.active) {
			if (Math.max(Math.abs(n), Math.abs(r)) < ls) return;
			if (Math.abs(r) > Math.abs(n)) {
				this._endGraphMouseDrag(e.pointerId);
				return;
			}
			t.active = !0, t.target.toggleAttribute("graph-dragging", !0), this._tooltip.handlePointerLeave();
		}
		e.preventDefault(), e.stopPropagation(), this._panGraphView(n, t.width, t.startViewStart, t.startViewEnd);
	}
	_endGraphMouseDrag(e) {
		let t = this._graphMouseDrag;
		t && (t.target.toggleAttribute("graph-dragging", !1), t.target.hasPointerCapture(e) && t.target.releasePointerCapture(e), this._graphMouseDrag = void 0);
	}
	_startGraphTouchGesture(e) {
		let t = this._graphTouchPair();
		if (!t) return;
		let n = e.getBoundingClientRect();
		if (n.width <= 0) return;
		let [r, i] = t, a = (r.x + i.x) / 2, o = (r.y + i.y) / 2, s = this._effectiveViewRange();
		this._graphTouchGesture = {
			mode: "pending",
			startCenterX: a,
			startCenterY: o,
			startDistanceX: Math.abs(r.x - i.x),
			startDistanceY: Math.abs(r.y - i.y),
			startViewStart: s.start.getTime(),
			startViewEnd: s.end.getTime(),
			width: n.width,
			anchorPercent: (a - n.left) / n.width,
			target: e
		};
	}
	_moveGraphTouchGesture(e) {
		let t = this._graphTouchGesture, n = this._graphTouchPair();
		if (!t || !n) return;
		let [r, i] = n, a = (r.x + i.x) / 2, o = (r.y + i.y) / 2, s = Math.abs(r.x - i.x), c = Math.abs(r.y - i.y), l = Math.abs(s - t.startDistanceX), u = Math.abs(a - t.startCenterX), d = Math.max(Math.abs(o - t.startCenterY), Math.abs(c - t.startDistanceY));
		if (t.mode === "pending") {
			let e = Math.max(l, u), n = Math.max(e, d), r = Math.max(s, t.startDistanceX) >= ds;
			if (n < us) return;
			if (d > e * hs) {
				t.mode = "scroll";
				return;
			}
			if (r && l >= us && l >= u * 1.35) t.mode = "pinch";
			else {
				t.mode = "scroll";
				return;
			}
			this._tooltip.handlePointerLeave();
		}
		if (t.mode !== "scroll" && (e.preventDefault(), e.stopPropagation(), t.mode === "pinch")) {
			let e = (Math.max(1, s) - t.startDistanceX) / t.width;
			this._zoomGraphViewAt(t.anchorPercent, Math.exp(-e * fs), t.width, t.startViewStart, t.startViewEnd, ps, ms);
		}
	}
	_graphTouchPair() {
		let e = Array.from(this._graphTouchPointers.values());
		if (!(e.length < 2)) return [e[0], e[1]];
	}
	_endGraphTouchGesture() {
		this._graphTouchGesture?.target.toggleAttribute("graph-dragging", !1), this._graphTouchGesture = void 0, this._graphTouchPointers.clear();
	}
	_resetGraphGestureState() {
		this._graphMouseDrag?.target.toggleAttribute("graph-dragging", !1), this._graphTouchGesture?.target.toggleAttribute("graph-dragging", !1), this._graphMouseDrag = void 0, this._graphTouchGesture = void 0, this._graphTouchPointers.clear();
	}
	_rangeSliderTrackWidthPx(e) {
		let t = (e?.closest(".range-slider-stack") ?? this.renderRoot.querySelector(".range-slider-stack"))?.getBoundingClientRect().width ?? 0;
		return t > 0 ? t : void 0;
	}
	_minViewRangeGapPx() {
		return window.matchMedia?.("(hover: none) and (pointer: coarse)").matches ? Zo : Xo;
	}
	_rangeThumbHalfWidthPx() {
		return (window.matchMedia?.("(hover: none) and (pointer: coarse)").matches ? rs : ns) / 2;
	}
	_rangeThumbHitWidthPx() {
		return window.matchMedia?.("(hover: none) and (pointer: coarse)").matches ? ts : es;
	}
	_minViewSpanMs(e = this._rangeSliderTrackWidthPx()) {
		let { span: t } = this._loadedRangeMs(), n = this._minViewRangeGapPx(), r = Math.max(e ?? Qo, n), i = Math.ceil(t * n / r), a = Math.min(6e4, Math.max(1, Math.floor(t / 1e3)));
		return Math.min(t, Math.max(1, i, a));
	}
	_minViewRangeStep(e) {
		let t = this._loadedRangeMs();
		return Math.max(1, Math.ceil(this._minViewSpanMs(e) / t.span * $o));
	}
	_percentFromRangePointer(e, t) {
		return Math.round(Math.max(0, Math.min(t.width, e.clientX - t.left)) / t.width * $o);
	}
	_setViewRangeMs(e, t, n) {
		let r = this._loadedRangeMs(), i = this._minViewSpanMs(n), a = Math.max(t - e, i), o = Math.min(a, r.span), s = Math.min(Math.max(e, r.start), r.end - o), c = s + o;
		this._viewStart = new Date(s), this._viewEnd = new Date(c), this.dispatchEvent(new CustomEvent("view-range-changed", {
			detail: {
				start: this._viewStart,
				end: this._viewEnd
			},
			bubbles: !0,
			composed: !0
		}));
	}
	_dateFromRangePercent(e) {
		let t = this._resolved?.startDate.getTime() ?? this._effectiveStartDate().getTime(), n = this._rangeExtendsFuture() ? this._effectiveEndDate().getTime() : this._resolved?.endDate.getTime() ?? this._effectiveEndDate().getTime();
		return new Date(t + Math.max(0, Math.min($o, e)) / $o * (n - t));
	}
	_formatRangeDate(e) {
		return e.toLocaleString(this._resolved?.language ?? void 0, {
			month: "short",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		});
	}
	_setViewRangePartPercent(e, t, n, r) {
		let i = this._effectiveViewRange(), a = this._rangePercent(i.start, i.start), o = this._rangePercent(i.end, i.end), s = this._minViewRangeStep(n), c;
		e === "start" ? (c = Math.min(Math.max(t, 0), o - s), r && (r.value = String(c)), this._setViewRangeMs(this._dateFromRangePercent(c).getTime(), i.end.getTime(), n)) : (c = Math.max(Math.min(t, $o), a + s), r && (r.value = String(c)), this._setViewRangeMs(i.start.getTime(), this._dateFromRangePercent(c).getTime(), n));
	}
	_setViewRangePart(e, t) {
		let n = t.currentTarget;
		this._setViewRangePartPercent(e, Number(n.value), this._rangeSliderTrackWidthPx(n), n);
	}
	_startRangeSelectionDrag(e, t, n) {
		let r = t.getBoundingClientRect();
		if (r.width <= 0) return;
		let i = this._loadedRangeMs(), a = this._effectiveViewRange(), o = a.start.getTime(), s = a.end.getTime() - o;
		if (s >= i.span - 1) return;
		e.preventDefault(), e.stopPropagation();
		let c = e.clientX;
		t.setPointerCapture(e.pointerId), n.toggleAttribute("dragging", !0);
		let l = (e) => {
			e.preventDefault();
			let t = (e.clientX - c) / r.width * i.span, n = Math.min(Math.max(o + t, i.start), i.end - s);
			this._setViewRangeMs(n, n + s);
		}, u = () => {
			n.toggleAttribute("dragging", !1), t.removeEventListener("pointermove", l), t.removeEventListener("pointerup", u), t.removeEventListener("pointercancel", u);
		};
		t.addEventListener("pointermove", l), t.addEventListener("pointerup", u), t.addEventListener("pointercancel", u);
	}
	_startRangeThumbDrag(e, t, n, r) {
		e.preventDefault(), e.stopPropagation();
		let i = this._rangeSliderTrackWidthPx(t), a = (e) => {
			let r = t.getBoundingClientRect();
			r.width > 0 && this._setViewRangePartPercent(n, this._percentFromRangePointer(e, r), r.width);
		}, o = (e) => {
			e.preventDefault(), a(e);
		}, s = () => {
			t.removeEventListener("pointermove", o), t.removeEventListener("pointerup", s), t.removeEventListener("pointercancel", s);
		};
		t.setPointerCapture(e.pointerId), this._setViewRangePartPercent(n, r, i), t.addEventListener("pointermove", o), t.addEventListener("pointerup", s), t.addEventListener("pointercancel", s);
	}
	_onRangeSliderStackPointerDown(e) {
		if (e.button !== 0) return;
		let t = e.currentTarget, n = t.querySelector(".range-selection-hit");
		if (!(n instanceof HTMLElement)) return;
		let r = t.getBoundingClientRect();
		if (r.width <= 0) return;
		let i = this._effectiveViewRange(), a = this._rangePercent(i.start, i.start), o = this._rangePercent(i.end, i.end), s = a / $o * r.width, c = o / $o * r.width, l = Math.max(0, Math.min(r.width, e.clientX - r.left)), u = this._percentFromRangePointer(e, r), d = this._rangeThumbHalfWidthPx(), f = this._rangeThumbHitWidthPx(), p = s <= f, m = c >= r.width - f, h = Math.max(0, s - f), g = Math.min(r.width, s + (p ? f : d)), _ = Math.max(0, c - (m ? f : d)), v = Math.min(r.width, c + f);
		if (l > g && l < _ || g >= _ && l >= s && l <= c) {
			this._startRangeSelectionDrag(e, t, n);
			return;
		}
		let y = l >= h && l <= g ? "start" : l >= _ && l <= v ? "end" : Math.abs(l - s) <= Math.abs(l - c) ? "start" : "end";
		this._startRangeThumbDrag(e, t, y, u);
	}
	_resetViewRange() {
		this._resolved && (this._viewStart = this._resolved.startDate, this._viewEnd = this._rangeExtendsFuture() ? this._effectiveEndDate() : this._resolved.endDate, this.dispatchEvent(new CustomEvent("view-range-changed", {
			detail: {
				start: this._viewStart,
				end: this._viewEnd
			},
			bubbles: !0,
			composed: !0
		})));
	}
	_setRuntimeLineMode(e) {
		this._runtimeLineMode = e;
	}
	_exportData() {
		let e = this._effectiveViewRange(), t = this._buildRenderSeries().filter((e) => !this._hiddenSeriesIds.includes(e.id)).map((t) => ({
			id: t.id,
			entityId: t.id.startsWith("attr:") ? t.id.slice(5).split(":")[0] : t.id.replace(/^state:/, ""),
			attribute: t.id.startsWith("attr:") ? t.id.slice(5).split(":").slice(1).join(":") : void 0,
			label: t.label,
			unit: t.unit,
			decimals: oi(this.hass, t.entity, t.id.startsWith("attr:"), t.decimals),
			valueType: t.valueType,
			lineMode: t.lineMode,
			showPoints: t.showPoints,
			pointRadius: t.pointRadius,
			scalePreference: t.scalePreference,
			color: t.color,
			points: t.points.filter((t) => t.time >= e.start.getTime() && t.time <= e.end.getTime()).map((e) => ({
				timestamp: new Date(e.time).toISOString(),
				value: e.value
			}))
		})), n = {
			format: "ha-better-history-series-v1",
			exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
			loadedRange: {
				start: this._resolved?.startDate.toISOString(),
				end: (this._rangeExtendsFuture() ? this._effectiveEndDate() : this._resolved?.endDate)?.toISOString()
			},
			viewRange: {
				start: e.start.toISOString(),
				end: e.end.toISOString()
			},
			series: t
		}, r = new Blob([JSON.stringify(n, null, 2)], { type: "application/json" }), i = URL.createObjectURL(r), a = document.createElement("a"), o = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
		a.href = i, a.download = `ha-better-history-${o}.json`, a.click(), URL.revokeObjectURL(i);
	}
	_importData() {
		let e = document.createElement("input");
		e.type = "file", e.accept = "application/json,.json", e.addEventListener("change", () => {
			let t = e.files?.[0];
			t && t.text().then((e) => this._applyImportedData(JSON.parse(e))).catch(() => this._data.setError("Invalid import file"));
		}, { once: !0 }), e.click();
	}
	_applyImportedData(e) {
		if (!this._isExportPayload(e)) {
			this._data.setError("Unsupported import format");
			return;
		}
		let t = this._parseImportedSeries(e.series ?? []);
		if (!t) {
			this._data.setError("Invalid import data");
			return;
		}
		let n = this._parseDate(e.viewRange?.start), r = this._parseDate(e.viewRange?.end), i = this._parseDate(e.loadedRange?.start) ?? n, a = this._parseDate(e.loadedRange?.end) ?? r;
		if (!n || !r || !i || !a || i.getTime() >= a.getTime()) {
			this._data.setError("Invalid import range");
			return;
		}
		this._importedSeriesMeta = t.meta, this._importedDataActive = !0, this._importedSources = t.series.map((e) => e.source), this._targetSettings = {}, this._selectedSources = [], this._selectedTargets = {}, this._removedConfigSourceIds = [], this._rangeStart = i, this._rangeEnd = a, this._viewStart = n, this._viewEnd = r, this._hiddenSeriesIds = [], this._prevClipX.clear(), this._chartRenderCache = void 0, this._graphGroupRenderCache = void 0;
		let o = gt(this._importedSources);
		this._lastFetchKey = `${o}|${i.getTime()}|${a.getTime()}`, this._lastFetchSources = [...this._importedSources], this._data.setImportedSeries(t.series, i, a), this.dispatchEvent(new CustomEvent("data-imported", {
			detail: {
				start: i,
				end: a,
				seriesCount: t.series.length
			},
			bubbles: !0,
			composed: !0
		}));
	}
	_isExportPayload(e) {
		return typeof e == "object" && !!e && e.format === "ha-better-history-series-v1";
	}
	_parseImportedSeries(e) {
		let t = [], n = /* @__PURE__ */ new Map();
		for (let r of e) {
			if (typeof r != "object" || !r) return;
			let e = r, i = typeof e.id == "string" && e.id.trim() !== "" ? e.id : void 0, a = typeof e.entityId == "string" && e.entityId.trim() !== "" ? e.entityId : void 0, o = typeof e.label == "string" && e.label.trim() !== "" ? e.label : i, s = e.valueType === "number" || e.valueType === "boolean" || e.valueType === "string" ? e.valueType : void 0, c = Array.isArray(e.points) ? e.points : void 0;
			if (!i || !a || !o || !s || !c) return;
			let l = typeof e.attribute == "string" && e.attribute.trim() !== "" ? e.attribute : void 0, u = {
				id: i,
				kind: l ? "entity_attribute" : "entity_state",
				entityId: a,
				label: o,
				path: l?.split("."),
				valueType: s,
				unit: typeof e.unit == "string" ? e.unit : void 0,
				decimals: ii(e.decimals),
				scalePreference: e.scalePreference === "primary" || e.scalePreference === "secondary" ? e.scalePreference : "auto"
			}, d = Yt(c.map((e) => this._parseImportedPoint(e, s)).filter((e) => e !== void 0).sort((e, t) => e.time - t.time));
			t.push({
				source: u,
				points: d
			}), n.set(i, {
				color: typeof e.color == "string" && e.color.trim() !== "" ? e.color : void 0,
				lineMode: e.lineMode === "line" || e.lineMode === "column" || e.lineMode === "stair" ? e.lineMode : void 0,
				scalePreference: e.scalePreference === "primary" || e.scalePreference === "secondary" ? e.scalePreference : void 0,
				showPoints: e.showPoints === !0,
				pointRadius: Fi(e.pointRadius)
			});
		}
		return {
			series: t,
			meta: n
		};
	}
	_parseImportedPoint(e, t) {
		if (typeof e != "object" || !e) return;
		let n = e, r = Date.parse(String(n.timestamp ?? "")), i = n.value;
		if (Number.isFinite(r) && (i === null || t === "number" && typeof i == "number" && Number.isFinite(i) || t === "boolean" && typeof i == "boolean" || t === "string" && typeof i == "string")) return {
			time: r,
			value: i
		};
	}
	_parseDate(e) {
		if (typeof e != "string") return;
		let t = Date.parse(e);
		return Number.isFinite(t) ? new Date(t) : void 0;
	}
	_renderToolsPanel() {
		if (!this.toolsOpen || !this._resolved || this._lastGraphVisible === !1) return j;
		let e = this._effectiveViewRange(), t = this._rangePercent(e.start, this._resolved.startDate), n = this._rangePercent(e.end, this._resolved.endDate), r = this._defaultLineMode(), i = this._showTimeRangeSelector(), a = this._showLineModeButtons(), o = this._showExportButton(), s = this._showImportButton();
		return !i && !a && !o && !s ? j : k`
      <div class="tools-panel">
        <div class="tool-range">
          <div class="tool-range-row">
            ${i ? k`
                <div class="tool-range-control">
                  <div class="range-values">
                    <span>${this._formatRangeDate(e.start)}</span>
                    <span>${this._formatRangeDate(e.end)}</span>
                  </div>
                  <div
                    class="range-slider-stack"
                    @pointerdown=${(e) => this._onRangeSliderStackPointerDown(e)}
                  >
                    <div
                      class="range-selection"
                      style="left:${t / 10}%;right:${100 - n / 10}%;"
                    ></div>
                    <div
                      class="range-selection-hit"
                      style="left:${t / 10}%;right:${100 - n / 10}%;"
                    ></div>
                    <input class="range-slider" type="range" min="0" max="1000" .value=${String(t)} @input=${(e) => this._setViewRangePart("start", e)} />
                    <input class="range-slider" type="range" min="0" max="1000" .value=${String(n)} @input=${(e) => this._setViewRangePart("end", e)} />
                  </div>
                </div>
                <button
                  class="tool-action-button tool-reset-button"
                  title=${H(this.hass, "reset_zoom")}
                  aria-label=${H(this.hass, "reset_zoom")}
                  @click=${() => this._resetViewRange()}
                >
                  <ha-icon .icon=${"mdi:restore"}></ha-icon>
                </button>
              ` : j}
            <div class="tool-actions">
              ${a ? k`
                <div class="mode-switch" role="group" aria-label=${H(this.hass, "line_mode")}>
                  ${[
			[
				"stair",
				"mdi:stairs",
				"mode_stair"
			],
			[
				"line",
				"mdi:chart-line",
				"mode_line"
			],
			[
				"column",
				"mdi:chart-bar",
				"mode_column"
			]
		].map(([e, t, n]) => k`
                    <button
                      class="mode-button"
                      ?active=${r === e}
                      title=${H(this.hass, n)}
                      @click=${() => this._setRuntimeLineMode(e)}
                    >
                      <ha-icon .icon=${t}></ha-icon>
                    </button>
                  `)}
                </div>
              ` : j}
              ${o ? k`
                  <button
                    class="tool-action-button"
                    title=${H(this.hass, "export_data")}
                    aria-label=${H(this.hass, "export_data")}
                    @click=${() => this._exportData()}
                  >
                    <ha-icon .icon=${"mdi:download"}></ha-icon>
                  </button>
                ` : j}
              ${s ? k`
                  <button
                    class="tool-action-button"
                    title=${H(this.hass, "import_data")}
                    aria-label=${H(this.hass, "import_data")}
                    ?disabled=${this._hasForcedConfigSeries()}
                    @click=${() => this._importData()}
                  >
                    <ha-icon .icon=${"mdi:upload"}></ha-icon>
                  </button>
                ` : j}
            </div>
          </div>
        </div>
      </div>
    `;
	}
	_queueGraphVisible(e) {
		this._pendingGraphVisible = e;
	}
	_emitGraphVisibilityState() {
		let e = this._pendingGraphVisible;
		e !== void 0 && this._lastGraphVisible !== e && (this._lastGraphVisible = e, this.dispatchEvent(new CustomEvent("graph-visibility-changed", {
			detail: { visible: e },
			bubbles: !0,
			composed: !0
		})), this.requestUpdate());
	}
	render() {
		let e = this._resolved?.width ?? "100%", t = this._resolved?.backgroundColor ?? "transparent", n = this._resolved?.title?.trim(), r = [
			this._resolved?.titleFontFamily ? `font-family:${this._resolved.titleFontFamily};` : "",
			this._resolved?.titleFontSize ? `font-size:${this._resolved.titleFontSize};` : "",
			this._resolved?.titleColor ? `color:${this._resolved.titleColor};` : ""
		].join(""), i = this._hasVisibleControls(), a = i || this.toolsOpen && this._lastGraphVisible !== !1;
		return k`
      <div class="root" style="width:${e};background:${t};">
        ${n ? k`<div class="graph-title" style=${r}>${n}</div>` : j}
        <div class="chart-layout">
          ${a ? k`<div class="surface-header">
                ${i ? k`<div class="controls-bar">
                      ${this._renderDatePicker()}
                      ${this._renderEntityPickerUI()}
                    </div>` : j}
                ${this._renderToolsPanel()}
              </div>` : j}
          <div class="chart-area">
            ${this._renderChartBody()}
          </div>
        </div>
      </div>
      <span class="axis-touch-drag-preview"></span>
    `;
	}
	_toggleSeries(e) {
		let t = !this._hiddenSeriesIds.includes(e);
		this._hiddenSeriesIds = t ? [...this._hiddenSeriesIds, e] : this._hiddenSeriesIds.filter((t) => t !== e), this.dispatchEvent(new CustomEvent("series-toggled", {
			detail: {
				id: e,
				hidden: t
			},
			bubbles: !0,
			composed: !0
		}));
	}
	_hasVisibleControls() {
		return this.showControls && (this._resolved?.showDatePicker === !0 && this._datePickerReady || this._resolved?.showEntityPicker === !0 && this._entityComponentsReady);
	}
	_renderDatePicker() {
		return !this._resolved?.showDatePicker || !this._datePickerReady ? j : va({
			hass: this.hass,
			startDate: this._resolved.startDate,
			endDate: this._resolved.endDate,
			onChange: (e, t) => this._onDateRangeChanged(e, t),
			onOpen: () => this._onDatePickerOpened(),
			onClose: () => this._onDatePickerClosed()
		});
	}
	_positionEntityMenu() {
		let e = this.renderRoot?.querySelector(".target-picker, .entity-trigger"), t = this.renderRoot?.querySelector(".entity-menu");
		if (!e || !t) return;
		t.style.top = "0", t.style.left = "0", t.style.right = "", t.style.width = "", t.style.maxHeight = "";
		let n = t.getBoundingClientRect(), r = e.getBoundingClientRect(), i = this.getBoundingClientRect(), a = i.left + 8, o = i.right - 8, s = o - a, c = Math.min(420, s);
		t.style.width = `${c}px`;
		let l;
		window.matchMedia("(hover: hover) and (pointer: fine)").matches ? (l = r.left, l = Math.min(l, o - c), l = Math.max(l, a)) : (l = a, t.style.width = `${s}px`);
		let u = window.visualViewport, d = u?.offsetTop ?? 0, f = d + (u?.height ?? window.innerHeight) - 8 - r.bottom - 6, p = r.top - d - 8 - 6, m = f < Math.min(t.scrollHeight || t.offsetHeight || 420, 420) && p > f, h = Math.min(Math.max(m ? p : f, 120), 420), g = m ? Math.max(d + 8, r.top - 6 - h) : r.bottom + 6;
		t.style.maxHeight = `${h}px`, t.style.top = `${g - n.top}px`, t.style.left = `${l - n.left}px`, t.style.right = "";
	}
	_positionSourceSettingsPopover() {
		let e = this._sourceSettingsSourceId;
		if (!e) return;
		let t = this.renderRoot?.querySelector("[data-source-settings-popover]"), n = Array.from(this.renderRoot?.querySelectorAll(".source-chip") ?? []).find((t) => t.dataset.sourceId === e);
		if (!t || !n) return;
		t.style.top = "0", t.style.left = "0", t.style.right = "";
		let r = t.getBoundingClientRect(), i = n.getBoundingClientRect(), a = this.getBoundingClientRect(), o = Math.min(280, Math.max(220, a.width - 16));
		t.style.width = `${o}px`;
		let s = a.left + 8, c = a.right - 8, l = Math.max(s, Math.min(i.left, c - o)), u = i.bottom + 6, d = i.top - t.offsetHeight - 6, f = u + t.offsetHeight <= window.innerHeight - 8 ? u : Math.max(8, d);
		t.style.left = `${l - r.left}px`, t.style.top = `${f - r.top}px`;
	}
	_openEntityActions(e, t, n) {
		if (!this.hass?.states[e] || !W(this._selectedTargets).includes(e)) return !1;
		let r = t.getBoundingClientRect();
		return this._sourceSettingsSourceId = void 0, this._entityActionsAnchorRect = {
			left: r.left,
			top: r.top,
			right: r.right,
			bottom: r.bottom,
			width: r.width,
			height: r.height
		}, this._entityActionsEntityId = e, !0;
	}
	_closeEntityActions() {
		this._entityActionsEntityId = void 0, this._entityActionsAnchorRect = void 0;
	}
	_selectAttributesFromEntityActions() {
		let e = this._entityActionsEntityId;
		e && (this._closeEntityActions(), this._openAttributeMenu(e));
	}
	_positionEntityActionsPopover() {
		let e = this._entityActionsAnchorRect, t = this.renderRoot.querySelector("[data-entity-actions-popover]");
		if (!e || !t) return;
		t.style.top = "0", t.style.left = "0";
		let n = t.getBoundingClientRect(), r = window.visualViewport, i = r?.offsetLeft ?? 0, a = r?.offsetTop ?? 0, o = i + (r?.width ?? window.innerWidth), s = a + (r?.height ?? window.innerHeight), c = t.offsetWidth, l = t.offsetHeight, u = Math.max(i + 8, Math.min(e.left, o - 8 - c)), d = e.bottom + 6, f = e.top - 6 - l, p = d + l <= s - 8 ? d : f, m = Math.max(a + 8, Math.min(p, s - 8 - l));
		t.style.left = `${u - n.left}px`, t.style.top = `${m - n.top}px`;
	}
	_closeAttributeMenu() {
		this._closeBrowserHistoryLayer("attribute-picker", () => this._closePickerOverlay());
	}
	_onEntitySelected(e) {
		this._selectingEntityForAttributeMenu = !0, this._entityPickerOpen = !1, this._openAttributeMenu(e), queueMicrotask(() => {
			this._selectingEntityForAttributeMenu = !1;
		});
	}
	_onEntityPickerOpened() {
		(!this._entityPickerOpen || this._attributeMenuOpen) && (this._entityPickerOpen = !0, this._attributeMenuOpen = !1, this._pushBrowserHistoryLayer("target-picker"), this._targetPickerReady || da().then((e) => {
			this._targetPickerReady = e && customElements.get("ha-target-picker") !== void 0, this._targetPickerLoadComplete = !0;
		}));
	}
	_onEntityPickerClosed() {
		this._pendingAttributeEntityId ? (this._entityPickerOpen = !1, this._schedulePendingAttributeMenu()) : this._selectingEntityForAttributeMenu ? this._entityPickerOpen = !1 : this._closeBrowserHistoryLayer("target-picker", () => {
			this._entityPickerOpen = !1;
		});
	}
	_openAttributeMenu(e) {
		new Set(this._pickerEntities().map((e) => e.entity_id)).has(e) || (this._customEntityIds = [...this._customEntityIds, e]), this._selectedEntityId = e, this._path = [], this._attributeSearch = "", this._attributeMenuOpen = !0, this._browserHistoryEntry()?.layer === "target-picker" ? this._replaceBrowserHistoryLayer("attribute-picker") : this._pushBrowserHistoryLayer("attribute-picker");
	}
	_openPendingAttributeMenu() {
		let e = this._pendingAttributeEntityId;
		return e ? (this._pendingAttributeEntityId = void 0, this._entityPickerOpen = !1, this._openAttributeMenu(e), !0) : !1;
	}
	_schedulePendingAttributeMenu() {
		this._pendingAttributeEntityId && (this._pendingAttributeOpenTimer !== void 0 && clearTimeout(this._pendingAttributeOpenTimer), this._pendingAttributeOpenTimer = setTimeout(() => {
			this._pendingAttributeOpenTimer = void 0, this._openPendingAttributeMenu();
		}, Ds));
	}
	_onTargetSelectionChanged(e, t = !0) {
		let n = this._selectedTargets, r = U(e), i = new Set(W(n)), a = W(r), o = a.filter((e) => !i.has(e)), s = t && o.length === 1 && !Oa(n, r) ? o[0] : void 0, c = s ? U({
			...r,
			entity_id: a.filter((e) => e !== s)
		}) : r, l = W(c), u = new Set(this.hass ? Aa(this.hass, n) : []);
		this._selectedTargets = c, this._entityActionsEntityId && !l.includes(this._entityActionsEntityId) && this._closeEntityActions();
		let d = this.hass ? Aa(this.hass, c) : [], f = new Set(d);
		this._targetSettings = Object.fromEntries(Object.entries(this._targetSettings).filter(([e]) => f.has(e))), s && (this._pendingAttributeEntityId = s, this._schedulePendingAttributeMenu());
		for (let e of l.filter((e) => !i.has(e))) {
			if (t) continue;
			let n = this.hass?.states[e] ? Wt(this.hass.states[e]) : void 0;
			n && this._emitSeriesEvent("series-added", { source: n });
		}
		for (let e of W(n)) !l.includes(e) && u.has(e) && !f.has(e) && this._emitSeriesEvent("series-removed", { sourceId: `state:${e}` });
		this.dispatchEvent(new CustomEvent("target-selection-changed", {
			detail: {
				targets: c,
				entityIds: d
			},
			bubbles: !0,
			composed: !0
		}));
	}
	_setExplicitTargetEntity(e, t, n = !0) {
		let r = W(this._selectedTargets), i = t ? [.../* @__PURE__ */ new Set([...r, e])] : r.filter((t) => t !== e);
		this._onTargetSelectionChanged({
			...this._selectedTargets,
			entity_id: i
		}, n);
	}
	_emitSeriesEvent(e, t) {
		this.dispatchEvent(new CustomEvent(e, {
			detail: t,
			bubbles: !0,
			composed: !0
		}));
	}
	_isEventInsideAttributeOverlay(e) {
		let t = e.composedPath(), n = this.renderRoot?.querySelector(".entity-menu");
		if (n && this._pathContainsElement(t, n)) return !0;
		let r = this.renderRoot?.querySelector(".target-picker, .entity-trigger");
		if (r && this._pathContainsElement(t, r) || Array.from(this.renderRoot?.querySelectorAll(".target-chip") ?? []).some((e) => this._pathContainsElement(t, e))) return !0;
		let i = this.renderRoot?.querySelector("[data-source-settings-popover]");
		if (i && this._pathContainsElement(t, i)) return !0;
		let a = this.renderRoot?.querySelector("[data-entity-actions-popover]");
		if (a && this._pathContainsElement(t, a)) return !0;
		if (this._sourceSettingsSourceId) {
			let e = Array.from(this.renderRoot?.querySelectorAll(".source-chip") ?? []).find((e) => e.dataset.sourceId === this._sourceSettingsSourceId);
			if (e && this._pathContainsElement(t, e)) return !0;
		}
		for (let e of t) {
			if (e === this) break;
			if (!(e instanceof HTMLElement)) continue;
			let t = e.localName;
			if (t === "ha-generic-picker" || t === "ha-target-picker" || t === "ha-combo-box" || t === "ha-picker-combo-box" || t === "wa-popover" || t === "vaadin-combo-box-overlay" || t === "mwc-menu-surface" || t === "md-menu") return !0;
		}
		return !1;
	}
	_pathContainsElement(e, t) {
		return e.some((e) => e instanceof Node && t.contains(e));
	}
	_sourceWithAttributeUnit(e) {
		if (e.kind !== "entity_attribute" || !e.path || e.unit) return e;
		if (e.entityId.startsWith("climate.") && e.path.length === 1 && ws.has(e.path[0])) {
			let t = this._climateTemperatureUnit(e.entityId);
			if (t) return {
				...e,
				unit: t
			};
		}
		let t = wi(e.path, this.attributeUnits ?? this.config?.attributeUnits), n = Ci(t) ? this._resolvedTemperatureUnit() ?? t : t;
		return !n || e.unit === n ? e : {
			...e,
			unit: n
		};
	}
	_climateTemperatureUnit(e) {
		let t = this.hass?.states[e], n = t?.attributes.temperature_unit;
		if (typeof n == "string" && n !== "") return n;
		let r = t?.attributes.unit_of_measurement;
		if (typeof r == "string" && r !== "") return r;
		let i = this.hass?.config?.unit_system?.temperature;
		return typeof i == "string" && i !== "" ? i : void 0;
	}
	_expandedSelectedSources(e) {
		if (e.kind !== "entity_state" || !e.entityId.startsWith("climate.")) return [this._sourceWithAttributeUnit(e)];
		let t = this.hass?.states[e.entityId];
		if (!t) return [this._sourceWithAttributeUnit(e)];
		let n = this._climateTemperatureUnit(e.entityId), r = Cs.map((r) => {
			let i = Gt(t, [r]), a = {
				id: `attr:${e.entityId}:${r}`,
				kind: "entity_attribute",
				entityId: e.entityId,
				label: r,
				path: [r],
				valueType: r === "hvac_action" ? "string" : "number",
				unit: ws.has(r) ? n : void 0,
				scalePreference: e.scalePreference
			}, o = i ?? a, s = Ms(e);
			return ws.has(r) && n ? {
				...o,
				unit: n,
				group: s,
				scalePreference: e.scalePreference
			} : ws.has(r) ? {
				...o,
				group: s,
				scalePreference: e.scalePreference
			} : {
				...o,
				scalePreference: e.scalePreference
			};
		});
		return [this._sourceWithAttributeUnit(e), ...r.map((e) => this._sourceWithAttributeUnit(e))];
	}
	_addSource(e) {
		if (this._resolved?.series.find((t) => t.id === e.id && t.forced === !1 && this._removedConfigSourceIds.includes(t.id))) {
			this._removedConfigSourceIds = this._removedConfigSourceIds.filter((t) => t !== e.id), this._hiddenSeriesIds = this._hiddenSeriesIds.filter((t) => t !== e.id);
			return;
		}
		if (e.kind === "entity_state") {
			this._setExplicitTargetEntity(e.entityId, !0, !1);
			return;
		}
		if (this._selectedSources.some((t) => t.id === e.id) || this._pendingAddedSources.some((t) => t.id === e.id) || (this._resolved?.series ?? []).some((t) => t.id === e.id)) return;
		let t = this._sourceWithAttributeUnit(e);
		this._pendingAddedSources = [...this._pendingAddedSources, t], this.dispatchEvent(new CustomEvent("series-added", {
			detail: { source: t },
			bubbles: !0,
			composed: !0
		})), this._sourceAddBatchTimer !== void 0 && clearTimeout(this._sourceAddBatchTimer), this._sourceAddBatchTimer = setTimeout(() => this._flushPendingAddedSources(), Jo);
	}
	_flushPendingAddedSources() {
		if (this._sourceAddBatchTimer = void 0, this._pendingAddedSources.length === 0) return;
		let e = new Set(this._selectedSources.map((e) => e.id)), t = this._pendingAddedSources.filter((t) => !e.has(t.id));
		this._pendingAddedSources = [], t.length !== 0 && (this._selectedSources = [...this._selectedSources, ...t], this.requestUpdate());
	}
	_removeSource(e) {
		let t = this._selectedSources.find((t) => t.id === e);
		if (this._pendingAddedSources = this._pendingAddedSources.filter((t) => t.id !== e), this._sourceSettingsSourceId === e && (this._sourceSettingsSourceId = void 0), this._activeResolvedSeries().find((t) => t.id === e && t.forced === !1)) this._removedConfigSourceIds = [...this._removedConfigSourceIds, e], this._hiddenSeriesIds = this._hiddenSeriesIds.filter((t) => t !== e), this._data.removeSources([e]), this.dispatchEvent(new CustomEvent("series-removed", {
			detail: { sourceId: e },
			bubbles: !0,
			composed: !0
		}));
		else if (e.startsWith("state:")) {
			let t = e.slice(6);
			W(this._selectedTargets).includes(t) && this._setExplicitTargetEntity(t, !1);
		} else t && !this._isDefaultSource(t) && (this._selectedSources = this._selectedSources.filter((t) => t.id !== e), this._hiddenSeriesIds = this._hiddenSeriesIds.filter((t) => t !== e), this.dispatchEvent(new CustomEvent("series-removed", {
			detail: { sourceId: e },
			bubbles: !0,
			composed: !0
		})), this.requestUpdate());
	}
	_sourceSettingsSource() {
		return this._selectedSources.find((e) => e.id === this._sourceSettingsSourceId);
	}
	_openSourceSettings(e) {
		(e.kind === "entity_attribute" || e.kind === "entity_state") && (this._closeEntityActions(), this._sourceSettingsSourceId = e.id);
	}
	_updateTargetSettings(e, t) {
		if (!W(this._selectedTargets).includes(e)) return;
		let n = Object.fromEntries(Object.entries({
			...this._targetSettings[e],
			...t
		}).filter(([, e]) => e !== void 0)), r = { ...this._targetSettings };
		Object.keys(n).length === 0 ? delete r[e] : r[e] = n, this._targetSettings = r;
	}
	_updateSourceSettings(e) {
		let t = this._sourceSettingsSourceId;
		t && (this._selectedSources = this._selectedSources.map((n) => n.id === t ? {
			...n,
			...e
		} : n), this.requestUpdate());
	}
	_onSourceDragStart(e, t) {
		let n = this._selectedSources.find((t) => t.id === e);
		!n || this._isDefaultSource(n) ? t.preventDefault() : (this._draggingSourceId = e, this._dragStartSourceIds = this._selectedSources.map((e) => e.id), this._dragDropCommitted = !1, t.dataTransfer?.setData("text/plain", e), t.dataTransfer && (t.dataTransfer.effectAllowed = "move"));
	}
	_onSourceDragEnd() {
		if (!this._dragDropCommitted && this._dragStartSourceIds) {
			let e = new Map(this._dragStartSourceIds.map((e, t) => [e, t]));
			this._selectedSources = [...this._selectedSources].sort((t, n) => (e.get(t.id) ?? 2 ** 53 - 1) - (e.get(n.id) ?? 2 ** 53 - 1));
		}
		this._draggingSourceId = void 0, this._dragStartSourceIds = void 0, this._dragDropCommitted = !1;
	}
	_onSourceDragOver(e, t) {
		t.preventDefault(), t.stopPropagation(), t.dataTransfer && (t.dataTransfer.dropEffect = "move");
		let n = this._draggingSourceId ?? t.dataTransfer?.getData("text/plain");
		n && this._previewSourceOrder(n, e);
	}
	_onSourceDrop(e, t) {
		t.preventDefault(), t.stopPropagation();
		let n = this._draggingSourceId ?? t.dataTransfer?.getData("text/plain");
		n && (this._previewSourceOrder(n, e), this._dragDropCommitted = !0, this.dispatchEvent(new CustomEvent("series-reordered", {
			detail: { sourceIds: this._selectedSources.map((e) => e.id) },
			bubbles: !0,
			composed: !0
		})), this.requestUpdate());
	}
	_previewSourceOrder(e, t) {
		if (e === t) return;
		let n = this._selectedSources.find((t) => t.id === e);
		if (!n || this._isDefaultSource(n)) return;
		let r = this._selectedSources.filter((t) => t.id !== e), i = t ? r.findIndex((e) => e.id === t) : r.length;
		if (i < 0) return;
		let a = [
			...r.slice(0, i),
			n,
			...r.slice(i)
		];
		a.map((e) => e.id).join("|") !== this._selectedSources.map((e) => e.id).join("|") && (this._selectedSources = a, this.requestUpdate());
	}
};
G([M({ attribute: !1 })], K.prototype, "hass", void 0), G([N()], K.prototype, "_targetSettings", void 0), G([M({ attribute: !1 })], K.prototype, "config", void 0), G([M({ attribute: !1 })], K.prototype, "entities", void 0), G([M({ attribute: !1 })], K.prototype, "attributeUnits", void 0), G([M({ type: Number })], K.prototype, "hours", void 0), G([M({ attribute: !1 })], K.prototype, "startDate", void 0), G([M({ attribute: !1 })], K.prototype, "endDate", void 0), G([M({
	type: Boolean,
	attribute: "show-date-picker"
})], K.prototype, "showDatePicker", void 0), G([M({
	type: Boolean,
	attribute: "show-entity-picker"
})], K.prototype, "showEntityPicker", void 0), G([M({
	type: Boolean,
	attribute: "show-import-button"
})], K.prototype, "showImportButton", void 0), G([M({
	type: Boolean,
	attribute: "show-export-button"
})], K.prototype, "showExportButton", void 0), G([M({
	type: Boolean,
	attribute: "show-time-range-selector"
})], K.prototype, "showTimeRangeSelector", void 0), G([M({
	type: Boolean,
	attribute: "show-line-mode-buttons"
})], K.prototype, "showLineModeButtons", void 0), G([M({
	type: Boolean,
	attribute: "show-legend"
})], K.prototype, "showLegend", void 0), G([M({
	type: Boolean,
	attribute: "show-tooltip"
})], K.prototype, "showTooltip", void 0), G([M({
	type: Boolean,
	attribute: "show-grid"
})], K.prototype, "showGrid", void 0), G([M({
	type: Boolean,
	attribute: "show-scale"
})], K.prototype, "showScale", void 0), G([M({
	type: Boolean,
	attribute: "auto-scale-split"
})], K.prototype, "autoScaleSplit", void 0), G([M({
	type: Boolean,
	attribute: "show-controls"
})], K.prototype, "showControls", void 0), G([M()], K.prototype, "width", void 0), G([M()], K.prototype, "height", void 0), G([M({ attribute: "line-mode" })], K.prototype, "lineMode", void 0), G([M({ attribute: "line-width" })], K.prototype, "lineWidth", void 0), G([M({ attribute: "background-color" })], K.prototype, "backgroundColor", void 0), G([M({ attribute: "graph-title" })], K.prototype, "graphTitle", void 0), G([M({ attribute: "title-font-family" })], K.prototype, "titleFontFamily", void 0), G([M({ attribute: "title-font-size" })], K.prototype, "titleFontSize", void 0), G([M({ attribute: "title-color" })], K.prototype, "titleColor", void 0), G([M()], K.prototype, "language", void 0), G([M({
	type: Boolean,
	attribute: "debug-performance"
})], K.prototype, "debugPerformance", void 0), G([M({
	type: Boolean,
	attribute: "tools-open"
})], K.prototype, "toolsOpen", void 0), G([N()], K.prototype, "_resolved", void 0), G([N()], K.prototype, "_hiddenSeriesIds", void 0), G([N()], K.prototype, "_rangeStart", void 0), G([N()], K.prototype, "_rangeEnd", void 0), G([N()], K.prototype, "_viewStart", void 0), G([N()], K.prototype, "_viewEnd", void 0), G([N()], K.prototype, "_liveNow", void 0), G([N()], K.prototype, "_datePickerReady", void 0), G([N()], K.prototype, "_entityComponentsReady", void 0), G([N()], K.prototype, "_targetPickerReady", void 0), G([N()], K.prototype, "_targetPickerLoadComplete", void 0), G([N()], K.prototype, "_runtimeLineMode", void 0), G([N()], K.prototype, "_attributeMenuOpen", void 0), G([N()], K.prototype, "_attributeSearch", void 0), G([N()], K.prototype, "_selectedEntityId", void 0), G([N()], K.prototype, "_path", void 0), G([N()], K.prototype, "_selectedSources", void 0), G([N()], K.prototype, "_selectedTargets", void 0), G([N()], K.prototype, "_removedConfigSourceIds", void 0), G([N()], K.prototype, "_scalePreferences", void 0), G([N()], K.prototype, "_customEntityIds", void 0), G([N()], K.prototype, "_entityPickerOpen", void 0), G([N()], K.prototype, "_datePickerOpen", void 0), G([N()], K.prototype, "_draggingSourceId", void 0), G([N()], K.prototype, "_draggingAxisSeriesId", void 0), G([N()], K.prototype, "_axisDropTarget", void 0), G([N()], K.prototype, "_sourceSettingsSourceId", void 0), G([N()], K.prototype, "_entityActionsEntityId", void 0), G([N()], K.prototype, "_pendingAddedSources", void 0), G([N()], K.prototype, "_importedDataActive", void 0), G([N()], K.prototype, "_containerWidth", void 0), G([N()], K.prototype, "_chartSurfaceHeight", void 0), G([N()], K.prototype, "_chartSurfaceConstrained", void 0);
var Is = "haBetterHistory", Ls = 50;
function Rs(e) {
	return e?.group ?? e?.scaleGroup;
}
var q = class extends Ne {
	constructor(...e) {
		super(...e), this.browserHistory = !0, this._selectedSources = [], this._selectedTargets = {}, this._attributeMenuOpen = !1, this._entityPickerOpen = !1, this._entitySearch = "", this._path = [], this._attributeSearch = "", this._componentsReady = !1, this._targetPickerReady = !1, this._targetPickerLoadComplete = !1, this._customEntityIds = [], this._browserHistoryInstanceId = `abh-picker-${Math.random().toString(36).slice(2)}`, this._lastPointerDownInside = !1, this._syncingBrowserHistory = !1, this._selectingEntityForAttributeMenu = !1, this._handleDocumentPointerDown = (e) => {
			this._lastPointerDownInside = this._isEventInsideAttributeOverlay(e), (this._attributeMenuOpen || this._sourceSettingsSourceId) && (this._lastPointerDownInside || (e.stopPropagation(), e.stopImmediatePropagation()));
		}, this._handleDocumentClick = (e) => {
			if (!this._attributeMenuOpen && !this._entityPickerOpen && !this._sourceSettingsSourceId) {
				this._lastPointerDownInside = !1;
				return;
			}
			let t = this._lastPointerDownInside;
			this._lastPointerDownInside = !1, t || this._isEventInsideAttributeOverlay(e) || (this._sourceSettingsSourceId ? (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation(), this._sourceSettingsSourceId = void 0) : this._entityPickerOpen && !this._attributeMenuOpen ? this._closeBrowserHistoryLayer("target-picker", () => {
				this._entityPickerOpen = !1, this._entitySearch = "";
			}) : (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation(), this._closeAttributeMenu()));
		}, this._handleBrowserPopState = (e) => {
			let t = this._browserHistoryEntry(e.state);
			this._syncingBrowserHistory = !0;
			try {
				if (!t) {
					this._closePickerOverlay();
					return;
				}
				this._entityPickerOpen = t.layer === "target-picker", this._attributeMenuOpen = t.layer === "attribute-picker", t.layer !== "attribute-picker" && (this._attributeSearch = "");
			} finally {
				this._syncingBrowserHistory = !1;
			}
		}, this._getItems = () => Wa(this.hass), this._getAdditionalItems = (e) => {
			if (!this.hass || !e?.trim()) return [];
			let t = new Set(this._pickerEntities().map((e) => e.entity_id));
			return Ja(Wa(this.hass, Object.values(this.hass.states).filter((e) => e !== void 0).filter((e) => !t.has(e.entity_id))), e);
		};
	}
	static {
		this.styles = [na, o`
      :host {
        display: block;
      }
    `];
	}
	connectedCallback() {
		super.connectedCallback(), document.addEventListener("pointerdown", this._handleDocumentPointerDown, !0), document.addEventListener("click", this._handleDocumentClick, !0), window.addEventListener("popstate", this._handleBrowserPopState), Xa().then(() => {
			this._componentsReady = Za();
		}), da().then((e) => {
			this._targetPickerReady = e && customElements.get("ha-target-picker") !== void 0, this._targetPickerLoadComplete = !0;
		});
	}
	disconnectedCallback() {
		super.disconnectedCallback(), document.removeEventListener("pointerdown", this._handleDocumentPointerDown, !0), document.removeEventListener("click", this._handleDocumentClick, !0), window.removeEventListener("popstate", this._handleBrowserPopState), this._pendingAttributeOpenTimer !== void 0 && (clearTimeout(this._pendingAttributeOpenTimer), this._pendingAttributeOpenTimer = void 0);
	}
	willUpdate(e) {
		e.has("initialSources") && this.initialSources && (this._selectedSources = [...this.initialSources]), (e.has("_attributeMenuOpen") && this._attributeMenuOpen || e.has("_entityPickerOpen") && this._entityPickerOpen) && this.updateComplete.then(() => this._positionEntityMenu()), e.has("_sourceSettingsSourceId") && this._sourceSettingsSourceId && this.updateComplete.then(() => this._positionSourceSettingsPopover());
	}
	_isEventInsideAttributeOverlay(e) {
		let t = e.composedPath(), n = this.renderRoot?.querySelector(".entity-menu[open], .entity-select-menu[open]");
		if (n && this._pathContainsElement(t, n)) return !0;
		let r = this.renderRoot?.querySelector(".target-picker, .entity-trigger");
		if (r && this._pathContainsElement(t, r) || Array.from(this.renderRoot?.querySelectorAll(".target-chip") ?? []).some((e) => this._pathContainsElement(t, e))) return !0;
		let i = this.renderRoot?.querySelector("[data-source-settings-popover]");
		if (i && this._pathContainsElement(t, i)) return !0;
		if (this._sourceSettingsSourceId) {
			let e = Array.from(this.renderRoot?.querySelectorAll(".source-chip") ?? []).find((e) => e.dataset.sourceId === this._sourceSettingsSourceId);
			if (e && this._pathContainsElement(t, e)) return !0;
		}
		for (let e of t) {
			if (e === this) break;
			if (!(e instanceof HTMLElement)) continue;
			let t = e.localName;
			if (t === "ha-generic-picker" || t === "ha-target-picker" || t === "ha-combo-box" || t === "ha-picker-combo-box" || t === "wa-popover" || t === "vaadin-combo-box-overlay" || t === "mwc-menu-surface" || t === "md-menu") return !0;
		}
		return !1;
	}
	_pathContainsElement(e, t) {
		return e.some((e) => e instanceof Node && t.contains(e));
	}
	_positionEntityMenu() {
		let e = this.renderRoot?.querySelector(".target-picker, .entity-trigger"), t = this.renderRoot?.querySelector(".entity-menu[open], .entity-select-menu[open]");
		if (!e || !t) return;
		t.style.top = "0", t.style.left = "0", t.style.right = "", t.style.width = "", t.style.maxHeight = "";
		let n = t.getBoundingClientRect(), r = e.getBoundingClientRect(), i = this.getBoundingClientRect(), a = i.left + 8, o = i.right - 8, s = o - a, c = Math.min(420, s);
		t.style.width = `${c}px`;
		let l;
		window.matchMedia("(hover: hover) and (pointer: fine)").matches ? (l = r.left, l = Math.min(l, o - c), l = Math.max(l, a)) : (l = a, t.style.width = `${s}px`);
		let u = window.visualViewport, d = u?.offsetTop ?? 0, f = d + (u?.height ?? window.innerHeight) - 8 - r.bottom - 6, p = r.top - d - 8 - 6, m = t.classList.contains("entity-select-menu") ? 360 : 420, h = f < Math.min(t.scrollHeight || t.offsetHeight || m, m) && p > f, g = Math.min(Math.max(h ? p : f, 120), m), _ = h ? Math.max(d + 8, r.top - 6 - g) : r.bottom + 6;
		t.style.maxHeight = `${g}px`, t.style.top = `${_ - n.top}px`, t.style.left = `${l - n.left}px`, t.style.right = "";
	}
	_positionSourceSettingsPopover() {
		let e = this._sourceSettingsSourceId;
		if (!e) return;
		let t = this.renderRoot?.querySelector("[data-source-settings-popover]"), n = Array.from(this.renderRoot?.querySelectorAll(".source-chip") ?? []).find((t) => t.dataset.sourceId === e);
		if (!t || !n) return;
		t.style.top = "0", t.style.left = "0", t.style.right = "";
		let r = t.getBoundingClientRect(), i = n.getBoundingClientRect(), a = this.getBoundingClientRect(), o = Math.min(280, Math.max(220, a.width - 16));
		t.style.width = `${o}px`;
		let s = a.left + 8, c = a.right - 8, l = Math.max(s, Math.min(i.left, c - o)), u = i.bottom + 6, d = i.top - t.offsetHeight - 6, f = u + t.offsetHeight <= window.innerHeight - 8 ? u : Math.max(8, d);
		t.style.left = `${l - r.left}px`, t.style.top = `${f - r.top}px`;
	}
	_browserHistoryEntry(e = window.history.state) {
		let t = typeof e == "object" && e ? e[Is] : void 0;
		if (typeof t != "object" || !t) return;
		let n = t;
		if (n.instanceId === this._browserHistoryInstanceId && (n.layer === "target-picker" || n.layer === "attribute-picker")) return {
			instanceId: n.instanceId,
			layer: n.layer
		};
	}
	_browserHistoryState(e) {
		return {
			...typeof window.history.state == "object" && window.history.state !== null ? window.history.state : {},
			[Is]: {
				instanceId: this._browserHistoryInstanceId,
				layer: e
			}
		};
	}
	_pushBrowserHistoryLayer(e) {
		this.browserHistory && (this._syncingBrowserHistory || this._browserHistoryEntry()?.layer !== e && (ya() || window.history.pushState(this._browserHistoryState(e), "", window.location.href)));
	}
	_replaceBrowserHistoryLayer(e) {
		this.browserHistory && (this._syncingBrowserHistory || ya() || window.history.replaceState(this._browserHistoryState(e), "", window.location.href));
	}
	_closeBrowserHistoryLayer(e, t) {
		this.browserHistory && !this._syncingBrowserHistory && this._browserHistoryEntry()?.layer === e ? window.history.back() : t();
	}
	_pickerEntities() {
		return this.hass ? this._customEntityIds.filter((e) => typeof e == "string" && e !== "").filter((e, t, n) => n.indexOf(e) === t).map((e) => this.hass?.states[e]).filter((e) => e !== void 0) : [];
	}
	_onEntitySelected(e) {
		this._selectingEntityForAttributeMenu = !0, new Set(this._pickerEntities().map((e) => e.entity_id)).has(e) || (this._customEntityIds = [...this._customEntityIds, e]), this._selectedEntityId = e, this._entitySearch = "", this._path = [], this._attributeSearch = "", this._entityPickerOpen = !1, this._attributeMenuOpen = !0, this._browserHistoryEntry()?.layer === "target-picker" ? this._replaceBrowserHistoryLayer("attribute-picker") : this._pushBrowserHistoryLayer("attribute-picker"), queueMicrotask(() => {
			this._selectingEntityForAttributeMenu = !1;
		});
	}
	_closeAttributeMenu() {
		this._closeBrowserHistoryLayer("attribute-picker", () => this._closePickerOverlay());
	}
	_closePickerOverlay() {
		this._attributeMenuOpen = !1, this._entityPickerOpen = !1, this._entitySearch = "", this._attributeSearch = "", this._sourceSettingsSourceId = void 0, !this._targetPickerReady && this._selectedSources.length > 0 && (this._confirm(), this._selectedSources = []);
	}
	_addSource(e) {
		this._selectedSources.some((t) => t.id === e.id) || (this._selectedSources = [...this._selectedSources, e]);
	}
	_removeSource(e) {
		this._selectedSources = this._selectedSources.filter((t) => t.id !== e), this._sourceSettingsSourceId === e && (this._sourceSettingsSourceId = void 0);
	}
	_sourceSettingsSource() {
		return this._selectedSources.find((e) => e.id === this._sourceSettingsSourceId);
	}
	_openSourceSettings(e) {
		(e.kind === "entity_attribute" || e.kind === "entity_state") && (this._sourceSettingsSourceId = e.id);
	}
	_updateSourceSettings(e) {
		let t = this._sourceSettingsSourceId;
		t && (this._selectedSources = this._selectedSources.map((n) => n.id === t ? {
			...n,
			...e
		} : n));
	}
	_confirm() {
		let e = this.hass ? [...ja(this.hass, this._selectedTargets), ...this._selectedSources] : [...this._selectedSources], t = /* @__PURE__ */ new Set(), n = e.filter((e) => !t.has(e.id) && (t.add(e.id), !0));
		this.dispatchEvent(new CustomEvent("sources-confirmed", {
			detail: { sources: n },
			bubbles: !0,
			composed: !0
		})), this._selectedTargets = {}, this._selectedSources = [], this._selectedEntityId = void 0, this._path = [], this._entitySearch = "", this._attributeSearch = "";
	}
	render() {
		return !this._componentsReady || !this._targetPickerLoadComplete ? k`` : k`
      ${Qa({
			hass: this.hass,
			menuOpen: this._attributeMenuOpen,
			entityPickerOpen: this._entityPickerOpen,
			selectedEntityId: this._selectedEntityId,
			entitySearch: this._entitySearch,
			path: this._path,
			selectedSources: this._selectedSources,
			targetSelection: this._selectedTargets,
			targetPickerReady: this._targetPickerReady,
			targetEntityIds: this.hass ? Aa(this.hass, this._selectedTargets) : [],
			explicitTargetEntityIds: W(this._selectedTargets),
			draggingSourceId: void 0,
			resolved: void 0,
			loading: !1,
			attributeSearch: this._attributeSearch,
			getItems: this._getItems,
			getAdditionalItems: this._getAdditionalItems,
			onEntityPickerOpened: () => {
				(!this._entityPickerOpen || this._attributeMenuOpen) && (this._entityPickerOpen = !0, this._attributeMenuOpen = !1, this._pushBrowserHistoryLayer("target-picker"), this._targetPickerReady || da().then((e) => {
					this._targetPickerReady = e && customElements.get("ha-target-picker") !== void 0, this._targetPickerLoadComplete = !0;
				}));
			},
			onEntityPickerClosed: () => {
				this._pendingAttributeEntityId ? (this._entityPickerOpen = !1, this._schedulePendingAttributeMenu()) : this._selectingEntityForAttributeMenu ? this._entityPickerOpen = !1 : this._closeBrowserHistoryLayer("target-picker", () => {
					this._entityPickerOpen = !1;
				});
			},
			onEntitySelected: (e) => this._onEntitySelected(e),
			onTargetSelectionChanged: (e) => this._onTargetSelectionChanged(e),
			onEntityStateAdded: this._targetPickerReady ? (e) => this._setExplicitTargetEntity(e, !0, !1) : void 0,
			onEntityStateRemoved: this._targetPickerReady ? (e) => this._setExplicitTargetEntity(e, !1, !1) : void 0,
			onEntitySearchChanged: (e) => {
				this._entitySearch = e;
			},
			onAttributeSearchChanged: (e) => {
				this._attributeSearch = e;
			},
			onSourceAdded: (e) => this._addSource(e),
			onSourceRemoved: (e) => this._removeSource(e),
			onSourceDragStart: () => {},
			onSourceDragOver: () => {},
			onSourceDragEnd: () => {},
			onSourceDrop: () => {},
			sourceSettingsSourceId: this._sourceSettingsSourceId,
			sourceSettingsUnit: this._sourceSettingsSource()?.unit,
			sourceSettingsGroup: Rs(this._sourceSettingsSource()),
			sourceSettingsNumeric: this._sourceSettingsSource()?.valueType === "number",
			sourceSettingsDecimals: this._sourceSettingsSource()?.decimals,
			onSourceSettingsDecimalsChanged: (e) => this._updateSourceSettings({ decimals: ai(e) }),
			onSourceSettingsOpen: (e) => this._openSourceSettings(e),
			onSourceSettingsClose: () => {
				this._sourceSettingsSourceId = void 0;
			},
			onSourceSettingsUnitChanged: (e) => {
				let t = e.trim();
				this._updateSourceSettings({ unit: t || void 0 });
			},
			onSourceSettingsGroupChanged: (e) => {
				let t = e.trim();
				this._updateSourceSettings({
					group: t || void 0,
					scaleGroup: void 0
				});
			},
			onBreadcrumbClick: (e) => {
				this._path = e;
			},
			onCloseMenu: () => this._closeAttributeMenu(),
			hideEmptyPickerState: this._pickerEntities().length === 0
		})}
      ${this._targetPickerReady && (!wa(this._selectedTargets) || this._selectedSources.length > 0) ? k`<button class="target-picker-done" @click=${() => this._confirm()}>${H(this.hass, "done")}</button>` : k``}
    `;
	}
	_onTargetSelectionChanged(e) {
		let t = new Set(W(this._selectedTargets)), n = U(e), r = W(n).filter((e) => !t.has(e)), i = r.length === 1 && !Oa(this._selectedTargets, n) ? r[0] : void 0, a = i ? U({
			...n,
			entity_id: W(n).filter((e) => e !== i)
		}) : n;
		this._selectedTargets = a, i && (this._pendingAttributeEntityId = i, this._schedulePendingAttributeMenu());
	}
	_openPendingAttributeMenu() {
		let e = this._pendingAttributeEntityId;
		return e ? (this._pendingAttributeEntityId = void 0, this._entityPickerOpen = !1, this._onEntitySelected(e), !0) : !1;
	}
	_schedulePendingAttributeMenu() {
		this._pendingAttributeEntityId && (this._pendingAttributeOpenTimer !== void 0 && clearTimeout(this._pendingAttributeOpenTimer), this._pendingAttributeOpenTimer = setTimeout(() => {
			this._pendingAttributeOpenTimer = void 0, this._openPendingAttributeMenu();
		}, Ls));
	}
	_setExplicitTargetEntity(e, t, n = !0) {
		let r = W(this._selectedTargets), i = t ? [.../* @__PURE__ */ new Set([...r, e])] : r.filter((t) => t !== e);
		this._selectedTargets = U({
			...this._selectedTargets,
			entity_id: i
		}), n && t && (this._pendingAttributeEntityId = e, this._schedulePendingAttributeMenu());
	}
};
G([M({ attribute: !1 })], q.prototype, "hass", void 0), G([M({ attribute: !1 })], q.prototype, "initialSources", void 0), G([M({
	type: Boolean,
	attribute: "browser-history"
})], q.prototype, "browserHistory", void 0), G([N()], q.prototype, "_selectedSources", void 0), G([N()], q.prototype, "_selectedTargets", void 0), G([N()], q.prototype, "_attributeMenuOpen", void 0), G([N()], q.prototype, "_entityPickerOpen", void 0), G([N()], q.prototype, "_selectedEntityId", void 0), G([N()], q.prototype, "_entitySearch", void 0), G([N()], q.prototype, "_path", void 0), G([N()], q.prototype, "_attributeSearch", void 0), G([N()], q.prototype, "_componentsReady", void 0), G([N()], q.prototype, "_targetPickerReady", void 0), G([N()], q.prototype, "_targetPickerLoadComplete", void 0), G([N()], q.prototype, "_customEntityIds", void 0), G([N()], q.prototype, "_sourceSettingsSourceId", void 0), customElements.get("abh-series-picker") || customElements.define("abh-series-picker", q);
function zs(e = "ha-better-history") {
	customElements.get(e) || customElements.define(e, K);
}
// node_modules/@vtherm/dashboard-sdk/dist/types.js
var Bs = [
	"top_tab",
	"tab_page",
	"global_page",
	"global_widget",
	"general_config",
	"thermostat_config",
	"thermostat_widget"
], Vs = [
	1,
	2,
	3,
	"full"
], Hs = [
	1,
	2,
	3
], Us = class extends Error {
	issues;
	constructor(e) {
		super(`The plugin definition is not valid:\n${e.map((e) => `  ${e.path}: ${e.message}`).join("\n")}`), this.name = "UiPluginValidationError", this.issues = e;
	}
}, Ws = [
	"top_tab",
	"tab_page",
	"global_page",
	"general_config",
	"thermostat_config"
], Gs = [
	"tab_page",
	"global_page",
	"global_widget",
	"general_config",
	"thermostat_config",
	"thermostat_widget"
], Ks = [
	"first",
	"last",
	"before",
	"after",
	"replace",
	"remove"
], qs = [
	"order",
	"priority",
	"position",
	"weight"
];
function J(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Y(e) {
	return typeof e == "string" && e.trim() !== "";
}
function X(e) {
	return typeof e == "string" ? JSON.stringify(e) : String(e);
}
function Js(e, t, n) {
	if (!J(e)) return n.push({
		path: t,
		message: "The placement must be an object with one form: first, last, before, after, replace or remove"
	}), !1;
	let r = Object.keys(e), i = r.filter((e) => !Ks.includes(e));
	for (let e of i) n.push({
		path: `${t}.${e}`,
		message: `Unknown placement form '${e}', expected one of ${Ks.join(", ")}. A numeric order is not supported`
	});
	let a = r.filter((e) => Ks.includes(e));
	if (a.length !== 1) return n.push({
		path: t,
		message: `A placement has exactly one form, found ${a.length === 0 ? "none" : a.join(" and ")}`
	}), !1;
	let o = a[0], s = e[o];
	return (o === "first" || o === "last") && s !== !0 ? (n.push({
		path: `${t}.${o}`,
		message: `The value of '${o}' must be true, got ${X(s)}`
	}), !1) : o !== "first" && o !== "last" && !Y(s) ? (n.push({
		path: `${t}.${o}`,
		message: `The value of '${o}' must be the identifier of a contribution, got ${X(s)}`
	}), !1) : i.length === 0;
}
function Ys(e, t, n, r) {
	t in e && !Y(e[t]) && r.push({
		path: `${n}.${t}`,
		message: `'${t}' must be a non-empty string, got ${X(e[t])}`
	});
}
function Xs(e, t, n, r, i) {
	Y(e[t]) || r.push({
		path: `${n}.${t}`,
		message: `'${t}' is required: ${i}`
	});
}
var Zs = ["general_config", "thermostat_config"];
function Qs(e, t, n, r) {
	Zs.includes(e) ? t !== "component" && t !== "dashboard" && r.push({
		path: n,
		message: `'save_actions' must be "component" or "dashboard", got ${X(t)}`
	}) : r.push({
		path: n,
		message: `'save_actions' is only accepted by the contributions of ${Zs.join(" and ")}`
	});
}
function $s(e, t, n, r, i) {
	Zs.includes(e) ? i !== void 0 && r.push({
		path: `${n}.${t}`,
		message: i
	}) : r.push({
		path: `${n}.${t}`,
		message: `'${t}' is only accepted by the contributions of ${Zs.join(" and ")}`
	});
}
var ec = ["global_widget", "thermostat_widget"], tc = ["columns", "rows"];
function nc(e, t, n, r) {
	if (!ec.includes(e)) r.push({
		path: n,
		message: `'size' is only accepted by the contributions of ${ec.join(" and ")}`
	});
	else if (!J(t)) r.push({
		path: n,
		message: `'size' must be an object with 'columns' and 'rows', got ${X(t)}`
	});
	else {
		for (let e of Object.keys(t).filter((e) => !tc.includes(e))) r.push({
			path: `${n}.${e}`,
			message: `Unknown key '${e}' of 'size', expected ${tc.join(" or ")}`
		});
		"columns" in t && !Vs.includes(t.columns) && r.push({
			path: `${n}.columns`,
			message: `'columns' must be 1, 2, 3 or "full", got ${X(t.columns)}`
		}), "rows" in t && !Hs.includes(t.rows) && r.push({
			path: `${n}.rows`,
			message: `'rows' must be 1, 2 or 3, got ${X(t.rows)}`
		});
	}
}
function rc(e, t, n, r, i) {
	if (!J(n)) {
		i.push({
			path: r,
			message: "A contribution must be an object"
		});
		return;
	}
	let a = `${e}.`, o = n.id;
	Y(o) ? o.startsWith(a) && o.length !== a.length || i.push({
		path: `${r}.id`,
		message: `The identifier ${X(o)} must start with the identifier of the plugin and a dot, followed by a name (${a}<name>)`
	}) : i.push({
		path: `${r}.id`,
		message: "'id' is required and must be a non-empty string"
	});
	for (let e of qs) e in n && i.push({
		path: `${r}.${e}`,
		message: "A numeric order is not supported, declare the position with 'placement'"
	});
	let s = !1;
	return "placement" in n && (Js(n.placement, `${r}.placement`, i), s = J(n.placement) && "remove" in n.placement), "on_missing" in n && n.on_missing !== "last" && n.on_missing !== "skip" && i.push({
		path: `${r}.on_missing`,
		message: `'on_missing' must be "last" or "skip", got ${X(n.on_missing)}`
	}), "visible" in n && typeof n.visible != "function" && i.push({
		path: `${r}.visible`,
		message: "'visible' must be a function"
	}), s || (Ws.includes(t) && Xs(n, "title", r, i, "the key of the title in the translation catalog of the plugin"), Gs.includes(t) && Xs(n, "component", r, i, "the tag name of the custom element"), t === "tab_page" && Xs(n, "tab", r, i, "the identifier of the top tab where the entry is shown"), t === "top_tab" && "zone" in n && n.zone !== "start" && n.zone !== "end" && i.push({
		path: `${r}.zone`,
		message: `'zone' must be "start" or "end", got ${X(n.zone)}`
	}), "save_actions" in n && Qs(t, n.save_actions, `${r}.save_actions`, i), "status" in n && $s(t, "status", r, i, typeof n.status == "function" ? void 0 : "'status' must be a function"), "feature" in n && $s(t, "feature", r, i, Y(n.feature) ? void 0 : "'feature' must be a non-empty string: the key of the value that turns the feature on"), "size" in n && nc(t, n.size, `${r}.size`, i), Ys(n, "icon", r, i), Ys(n, "group", r, i)), Y(o) ? o : void 0;
}
function ic(e) {
	let t = [];
	if (!J(e)) return [{
		path: "definition",
		message: "The definition must be an object with an 'id' and 'contributions'"
	}];
	let n = e.id;
	Y(n) || t.push({
		path: "id",
		message: "'id' is required and must be a non-empty string"
	});
	let r = e.translations;
	J(r) && J(r.english) || t.push({
		path: "translations",
		message: "'translations' is required and must be made with defineTranslations: a plugin needs at least an English catalog"
	});
	let i = e.contributions;
	if (!J(i)) return t.push({
		path: "contributions",
		message: "'contributions' is required and must be an object with the contributions by hook"
	}), t;
	for (let [e, r] of Object.entries(i)) {
		if (!Bs.includes(e)) {
			t.push({
				path: `contributions.${e}`,
				message: `Unknown hook '${e}', expected one of ${Bs.join(", ")}`
			});
			continue;
		}
		if (!Array.isArray(r)) {
			t.push({
				path: `contributions.${e}`,
				message: "The contributions of a hook must be a list"
			});
			continue;
		}
		let i = /* @__PURE__ */ new Map();
		r.forEach((r, a) => {
			let o = `contributions.${e}[${a}]`, s = rc(Y(n) ? n : "", e, r, o, t);
			if (s !== void 0) {
				let n = i.get(s);
				n === void 0 ? i.set(s, a) : t.push({
					path: `${o}.id`,
					message: `The identifier ${X(s)} is already used by contributions.${e}[${n}]`
				});
			}
		});
	}
	return t;
}
function ac(e) {
	let t = ic(e);
	if (t.length > 0) throw new Us(t);
}
// node_modules/@vtherm/dashboard-sdk/dist/registry.js
var oc = class extends Error {
	constructor() {
		super("The Versatile Thermostat dashboard was not found in this page: window.VThermUiPluginRegistry is missing. A plugin module must be loaded by the dashboard."), this.name = "DashboardNotFoundError";
	}
}, sc = "VThermUiPluginRegistry";
function cc() {
	let e = globalThis[sc];
	if (e === void 0) throw new oc();
	return e;
}
function lc(e) {
	ac(e), cc().register(e);
}
// node_modules/@vtherm/dashboard-sdk/dist/translations.js
function uc(e) {
	return e.trim().toLowerCase().replace(/_/g, "-");
}
function dc(e) {
	let t = uc(e), n = t.split("-")[0] ?? t;
	return [...new Set([
		t,
		n,
		"en"
	].filter((e) => e !== ""))];
}
function fc(e) {
	return typeof e == "function";
}
function pc(e) {
	let t = Object.keys(e), n = e.default, r = Object.prototype.toString.call(e) === "[object Module]" && "default" in e, i = t.length === 1 && t[0] === "default" && typeof n == "object" && !!n && typeof n.other != "string";
	return r || i ? n : e;
}
function mc(e, t, n) {
	return e[new Intl.PluralRules(t).select(n)] ?? e.other;
}
function hc(e, t = {}) {
	let n = /* @__PURE__ */ new Map([["en", e]]), r = /* @__PURE__ */ new Map();
	for (let [e, i] of Object.entries(t)) fc(i) ? r.set(uc(e), i) : n.set(uc(e), i);
	let i = [], a = /* @__PURE__ */ new Set(), o = "en", s = (e) => {
		let t = `${e.code}|${e.language}|${e.key}|${e.detail ?? ""}`;
		a.has(t) || (a.add(t), i.push(e));
	}, c = (e, t, r = {}) => {
		let i = dc(e);
		for (let a of i) {
			let o = n.get(a)?.[t];
			if (o === void 0) continue;
			a === "en" && i.some((e) => e !== "en" && n.has(e)) && s({
				code: "fallback",
				language: e,
				key: t
			});
			let c;
			if (typeof o == "string") c = o;
			else {
				let n = r.count;
				typeof n != "number" && s({
					code: "missing_param",
					language: e,
					key: t,
					detail: "count"
				}), c = mc(o, a, typeof n == "number" ? n : NaN);
			}
			return c.replace(/\{(\w+)\}/g, (n, i) => {
				let a = r[i];
				return a === void 0 ? (s({
					code: "missing_param",
					language: e,
					key: t,
					detail: i
				}), n) : String(a);
			});
		}
		return s({
			code: "missing_key",
			language: e,
			key: t
		}), t;
	};
	return {
		english: e,
		catalogs: t,
		t: (e, t) => c(o, e, t),
		get language() {
			return o;
		},
		async setLanguage(e) {
			o = e, await Promise.all(dc(e).filter((e) => r.has(e) && !n.has(e)).map(async (e) => {
				try {
					let t = await r.get(e)();
					n.set(e, pc(t));
				} catch (t) {
					r.delete(e), s({
						code: "load_failed",
						language: e,
						key: "",
						detail: t instanceof Error ? t.message : String(t)
					});
				}
			}));
		},
		resolve: c,
		get warnings() {
			return i;
		}
	};
}
var gc = Object.freeze({
	deviceId: void 0,
	entities: Object.freeze([]),
	climate: void 0,
	byKey: Object.freeze({})
});
function _c(e, t) {
	let n = e.devices, r = e.entities;
	if (n === void 0 || r === void 0 || typeof t != "string" || t === "") return gc;
	let i = Object.values(n).find((e) => (e.identifiers ?? []).some((e) => e[0] === "versatile_thermostat" && e[1] === t));
	if (i === void 0) return gc;
	let a = [], o = {}, s;
	for (let e of Object.values(r)) {
		if (e.device_id !== i.id) continue;
		let t = e.entity_id.slice(0, Math.max(0, e.entity_id.indexOf("."))), n = typeof e.translation_key == "string" && e.translation_key !== "" ? e.translation_key : void 0;
		a.push({
			entityId: e.entity_id,
			domain: t,
			translationKey: n,
			platform: e.platform
		}), n !== void 0 && !(n in o) && (o[n] = e.entity_id), t === "climate" && s === void 0 && (s = e.entity_id);
	}
	return {
		deviceId: i.id,
		entities: a,
		climate: s,
		byKey: o
	};
}
// node_modules/@vtherm/dashboard-sdk/dist/fields.js
var vc = ["sensor", "binary_sensor"];
function yc(e) {
	let t = e.domains ?? [], n = e.device_classes ?? [];
	if (n.length === 0) return t.length === 0 ? void 0 : [{ domain: [...t] }];
	let r = e.device_class_domains ?? vc, i = t.length === 0 ? [...r] : t.filter((e) => r.includes(e)), a = t.filter((e) => !r.includes(e));
	return [...i.length === 0 ? [] : [{
		domain: i,
		device_class: [...n]
	}], ...a.length === 0 ? [] : [{ domain: a }]];
}
function bc(e, t) {
	return t === void 0 ? {} : { [e]: t };
}
function xc(e) {
	switch (e.type) {
		case "boolean": return { boolean: {} };
		case "number":
		case "integer": return { number: {
			...bc("min", e.min),
			...bc("max", e.max),
			step: e.step ?? (e.type === "integer" ? 1 : "any"),
			mode: "box",
			...bc("unit_of_measurement", e.unit)
		} };
		case "text": return { text: e.multiline === !0 ? { multiline: !0 } : {} };
		case "text_list": return { text: { multiple: !0 } };
		case "entity": return { entity: { ...bc("filter", yc(e)) } };
		case "entity_list": return { entity: {
			multiple: !0,
			reorder: e.reorder ?? !0,
			...bc("filter", yc(e))
		} };
		case "select": return { select: {
			options: e.options.map((e) => ({
				value: e.value,
				label: e.label
			})),
			mode: e.mode ?? "dropdown"
		} };
		case "duration": return { duration: {} };
		case "time": return { time: {} };
		case "template": return { template: {} };
	}
}
// node_modules/@vtherm/dashboard-sdk/dist/ha-controls.js
var Sc = [
	"ha-selector",
	"ha-switch",
	"ha-button",
	"ha-icon",
	"ha-alert",
	"ha-card",
	"ha-dialog",
	"ha-expansion-panel",
	"ha-service-picker",
	"ha-data-table",
	"ha-list-base",
	"ha-list-item-button",
	"ha-progress-button"
], Cc = /* @__PURE__ */ new Set([
	"ha-progress-button",
	"ha-list-base",
	"ha-list-item-button"
]), wc = () => Sc.filter((e) => !Cc.has(e)), Tc = ["ha-spinner", "ha-circular-progress"], Ec = [
	"home-assistant",
	"home-assistant-main",
	"partial-panel-resolver"
], Dc;
function Oc(e = customElements) {
	let t = [...Sc, ...Tc], n = Object.fromEntries(t.map((t) => [t, e.get(t) !== void 0]));
	return {
		loaded: n["ha-selector"],
		defined: n,
		spinner: Tc.find((e) => n[e])
	};
}
var kc = (e) => wc().every((t) => e.defined[t]) && e.spinner !== void 0, Ac = (e) => new Promise((t) => setTimeout(t, e));
async function jc(e) {
	try {
		let t = document.createElement("partial-panel-resolver");
		if (typeof t.getRoutes != "function") return;
		await t.getRoutes([{
			component_name: "config",
			url_path: "a"
		}]).routes?.a?.load?.(), await e.whenDefined("ha-panel-config"), await document.createElement("ha-panel-config").routerOptions?.routes?.automation?.load?.();
	} catch {}
}
async function Mc(e, t) {
	let n = Oc(e);
	if (kc(n) || !Ec.some((t) => e.get(t) !== void 0)) return n;
	let r = wc().filter((e) => !n.defined[e]), i = Promise.all(r.map((t) => e.whenDefined(t)));
	return await Promise.race([i, Ac(t)]), Oc(e).loaded || (await jc(e), await Promise.race([e.whenDefined("ha-selector"), Ac(t / 2)])), Oc(e);
}
function Nc(e = {}) {
	return Dc ??= Mc(e.registry ?? customElements, e.timeout ?? 1e4);
}
function Pc(e) {
	return e.config?.unit_system?.temperature ?? "°C";
}
function Fc(e) {
	return e.locale?.language ?? e.language;
}
function Ic(e, t, n, r = !1) {
	if (e === void 0 || !Number.isFinite(e)) return "—";
	let i = {
		minimumFractionDigits: n,
		maximumFractionDigits: n
	};
	r && (i.signDisplay = "exceptZero");
	try {
		return new Intl.NumberFormat(Fc(t), i).format(e);
	} catch {
		return e.toFixed(n);
	}
}
function Lc(e, t) {
	let n = Ic(e, t, 0);
	return n === "—" ? n : `${n} %`;
}
function Rc(e, t, n, r = !1) {
	let i = Ic(e, t, n, r);
	return i === "—" ? i : `${i} ${Pc(t)}`;
}
// src/state.ts
var zc = "hysteresis";
function Bc(e) {
	return typeof e == "object" && e && !Array.isArray(e) ? e : void 0;
}
function Z(e) {
	return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
function Vc(e) {
	return typeof e == "string" && e !== "" ? e : void 0;
}
function Hc(e) {
	let t = Z(e);
	return t === void 0 ? void 0 : t * 100;
}
function Uc(e) {
	return e?.proportional_function === zc;
}
function Wc(e, t) {
	return _c(e, t).climate;
}
function Gc(e) {
	if (e === void 0 || e.state === "unavailable" || e.state === "unknown") return;
	let t = Bc(Bc(e.attributes.specific_states)?.hysteresis);
	if (t === void 0) return;
	let n = t.hvac_mode;
	return {
		isActive: typeof t.is_active == "boolean" ? t.is_active : void 0,
		mode: n === "heat" || n === "cool" || n === "off" ? n : void 0,
		powerPercent: Hc(t.on_percent),
		reason: Vc(t.last_reason),
		startThreshold: Z(t.activation_threshold),
		stopThreshold: Z(t.deactivation_threshold),
		startDelta: Z(t.hysteresis_on),
		stopDelta: Z(t.hysteresis_off),
		activePercent: Hc(t.max_on_percent),
		inactivePercent: Hc(t.min_on_percent),
		room: Z(e.attributes.current_temperature),
		setpoint: Z(e.attributes.temperature)
	};
}
var Kc = .2;
function qc(e) {
	let { startThreshold: t, stopThreshold: n, setpoint: r, room: i } = e;
	if (t === void 0 || n === void 0) return;
	let a = [
		t,
		n,
		...r === void 0 ? [] : [r],
		...i === void 0 ? [] : [i]
	], o = Math.min(...a), s = Math.max(...a), c = Math.max(Kc, (s - o) * .25), l = o - c, u = s + c, d = (e) => (e - l) / (u - l) * 100;
	return {
		min: l,
		max: u,
		bandFrom: d(Math.min(t, n)),
		bandTo: d(Math.max(t, n)),
		setpoint: r === void 0 ? void 0 : d(r),
		room: i === void 0 ? void 0 : d(i)
	};
}
var Jc = hc({
	"widget.title": "Hysteresis",
	"state.heating": "Heating",
	"state.cooling": "Cooling",
	"state.waiting": "Waiting",
	"state.off": "Off",
	"label.power": "Power asked",
	"gauge.label": "Room temperature within the hysteresis band",
	"gauge.start": "Start",
	"gauge.stop": "Stop",
	"gauge.room": "Room",
	"status.unavailable": "Not published yet",
	"common.unavailable": "unavailable",
	"reason.idle": "No decision yet",
	"reason.hvac_off": "The thermostat is off",
	"reason.unsupported_hvac_mode": "This mode is not regulated by Hysteresis",
	"reason.missing_temperature": "Waiting for the room temperature or the setpoint",
	"reason.below_activation_threshold": "The room is at or below the start threshold",
	"reason.above_activation_threshold": "The room is at or above the start threshold",
	"reason.above_deactivation_threshold": "The room is at or above the stop threshold",
	"reason.below_deactivation_threshold": "The room is at or below the stop threshold",
	"reason.hold_in_band": "Inside the band: the previous state holds",
	"page.title": "Regulation",
	"page.heading": "Hysteresis regulation",
	"page.values": "Thresholds and power",
	"page.start_threshold": "Start threshold",
	"page.stop_threshold": "Stop threshold",
	"page.start_delta": "Start delta",
	"page.stop_delta": "Stop delta",
	"page.power_active": "Power when active",
	"page.power_inactive": "Power when inactive",
	"page.chart": "Last 24 hours",
	"page.chart_note": "Shaded areas: the thermostat heats.",
	"series.room": "Room temperature",
	"series.setpoint": "Setpoint",
	"series.action": "Action",
	"menu.group": "Hysteresis",
	"section.title": "Hysteresis settings",
	"section.defaults_title": "Hysteresis defaults",
	"settings.scope.global": "This thermostat uses the Hysteresis defaults.",
	"settings.scope.customize": "Customize this thermostat",
	"settings.scope.dedicated": "This thermostat has its own Hysteresis settings.",
	"settings.scope.use_defaults": "Use the defaults",
	"settings.scope.confirm": "Its own settings are deleted and the defaults apply; they may differ.",
	"settings.used_by": "Used by {n} thermostat(s)",
	"settings.saving_note": "Saving reloads the thermostat(s) concerned (a few seconds).",
	"settings.unauthorized": "Only an administrator can change these settings.",
	"settings.unavailable": "Settings unavailable",
	"settings.loading": "Loading the settings…",
	"settings.operation_failed": "The operation failed.",
	"settings.retry": "Retry",
	"settings.discard": "Discard",
	"settings.save": "Save",
	"settings.cancel": "Cancel",
	"settings.confirm": "Confirm",
	"settings.error.invalid_type": "Invalid value",
	"settings.error.out_of_range": "Out of the allowed range",
	"settings.error.unknown_field": "Unknown setting"
}, { fr: {
	"widget.title": "Hysteresis",
	"state.heating": "Chauffe",
	"state.cooling": "Refroidit",
	"state.waiting": "En attente",
	"state.off": "Arrêt",
	"label.power": "Puissance demandée",
	"gauge.label": "Température de la pièce dans la bande d'hystérésis",
	"gauge.start": "Démarrage",
	"gauge.stop": "Arrêt",
	"gauge.room": "Pièce",
	"status.unavailable": "Pas encore publié",
	"common.unavailable": "indisponible",
	"reason.idle": "Pas encore de décision",
	"reason.hvac_off": "Le thermostat est éteint",
	"reason.unsupported_hvac_mode": "Ce mode n'est pas régulé par Hysteresis",
	"reason.missing_temperature": "En attente de la température de la pièce ou de la consigne",
	"reason.below_activation_threshold": "La pièce est au seuil de démarrage ou en dessous",
	"reason.above_activation_threshold": "La pièce est au seuil de démarrage ou au-dessus",
	"reason.above_deactivation_threshold": "La pièce est au seuil d'arrêt ou au-dessus",
	"reason.below_deactivation_threshold": "La pièce est au seuil d'arrêt ou en dessous",
	"reason.hold_in_band": "Dans la bande : l'état précédent est maintenu",
	"page.title": "Régulation",
	"page.heading": "Régulation Hysteresis",
	"page.values": "Seuils et puissance",
	"page.start_threshold": "Seuil de démarrage",
	"page.stop_threshold": "Seuil d'arrêt",
	"page.start_delta": "Écart de démarrage",
	"page.stop_delta": "Écart d'arrêt",
	"page.power_active": "Puissance quand active",
	"page.power_inactive": "Puissance quand inactive",
	"page.chart": "Dernières 24 heures",
	"page.chart_note": "Zones ombrées : le thermostat chauffe.",
	"series.room": "Température de la pièce",
	"series.setpoint": "Consigne",
	"series.action": "Action",
	"menu.group": "Hysteresis",
	"section.title": "Paramètres Hysteresis",
	"section.defaults_title": "Hysteresis : réglages par défaut",
	"settings.scope.global": "Ce thermostat utilise les réglages Hysteresis par défaut.",
	"settings.scope.customize": "Personnaliser ce thermostat",
	"settings.scope.dedicated": "Ce thermostat a ses propres réglages Hysteresis.",
	"settings.scope.use_defaults": "Revenir aux réglages par défaut",
	"settings.scope.confirm": "Ses propres réglages sont supprimés et les réglages par défaut s'appliquent ; ils peuvent être différents.",
	"settings.used_by": "Utilisés par {n} thermostat(s)",
	"settings.saving_note": "Enregistrer recharge le ou les thermostats concernés (quelques secondes).",
	"settings.unauthorized": "Seul un administrateur peut modifier ces réglages.",
	"settings.unavailable": "Réglages indisponibles",
	"settings.loading": "Chargement des réglages…",
	"settings.operation_failed": "L'opération a échoué.",
	"settings.retry": "Réessayer",
	"settings.discard": "Annuler",
	"settings.save": "Enregistrer",
	"settings.cancel": "Annuler",
	"settings.confirm": "Confirmer",
	"settings.error.invalid_type": "Valeur invalide",
	"settings.error.out_of_range": "Hors de la plage autorisée",
	"settings.error.unknown_field": "Réglage inconnu"
} }), { t: Q } = Jc, Yc = "background-color: var(--vtherm-surface, var(--card-background-color)); border: 1px solid var(--vtherm-border, var(--divider-color)); border-radius: var(--ha-card-border-radius, 12px); display: block", Xc = o`
  :host {
    display: block;
    box-sizing: border-box;
    color: var(--primary-text-color);
    min-width: 0;
  }
  h2 {
    font-size: 1rem;
    font-weight: 500;
    margin: 0 0 12px;
  }
  h3 {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--secondary-text-color);
    margin: 12px 0 4px;
  }
  p {
    margin: 0;
  }
  .note,
  .missing {
    color: var(--secondary-text-color);
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
`, Zc = class extends Ne {
	static {
		this.properties = {
			hass: { attribute: !1 },
			narrow: {
				attribute: !1,
				type: Boolean
			},
			thermostatId: { type: String },
			language: { type: String }
		};
	}
	constructor() {
		super(), this.narrow = !1, this.thermostatId = "", this.language = "";
	}
	connectedCallback() {
		super.connectedCallback(), this._syncLanguage();
	}
	get climateId() {
		let e = this.hass;
		if (e === void 0 || this.thermostatId === "") return;
		let t = this._discovered;
		if (t !== void 0 && t.entities === e.entities && t.devices === e.devices && t.id === this.thermostatId) return t.climate;
		let n = Wc(e, this.thermostatId);
		return this._discovered = {
			entities: e.entities,
			devices: e.devices,
			id: this.thermostatId,
			climate: n
		}, n;
	}
	get climateState() {
		let e = this.climateId;
		return e === void 0 ? void 0 : this.hass?.states[e];
	}
	shouldUpdate(e) {
		let t = this.hass;
		if (t === void 0) return !0;
		let n = {
			climate: this.climateState,
			unit: Pc(t),
			language: t.language,
			locale: t.locale?.language
		}, r = this._snapshot;
		return this._snapshot = n, !(e.size === 1 && e.has("hass")) || r === void 0 || r.climate !== n.climate || r.unit !== n.unit || r.language !== n.language || r.locale !== n.locale;
	}
	updated(e) {
		super.updated(e), e.has("hass") && this._syncLanguage();
	}
	_syncLanguage() {
		let e = this.hass?.language;
		e !== void 0 && e !== Jc.language && Jc.setLanguage(e).then(() => this.requestUpdate());
	}
	value(e) {
		return e === "—" ? k`<span class="missing"><span aria-hidden="true">${"—"}</span><span class="sr-only">${Q("common.unavailable")}</span></span>` : k`${e}`;
	}
};
function Qc(e, t, n) {
	return {
		hours: 24,
		showDatePicker: !1,
		showEntityPicker: !1,
		showImportButton: !1,
		showExportButton: !1,
		showTimeRangeSelector: !1,
		showLineModeButtons: !1,
		showLegend: !0,
		showTooltip: !0,
		showScale: !0,
		showGrid: !0,
		series: [
			{
				entity: e,
				attribute: "current_temperature",
				label: n.room,
				unit: t,
				group: "temperature",
				forced: !0
			},
			{
				entity: e,
				attribute: "temperature",
				label: n.setpoint,
				unit: t,
				group: "temperature",
				forced: !0,
				lineMode: "stair"
			},
			{
				entity: e,
				attribute: "hvac_action",
				label: n.action,
				forced: !0
			}
		]
	};
}
// src/regulation-page.ts
var $c = "vtherm-hysteresis-history", el = class extends Zc {
	static {
		this.styles = [Xc, o`
      :host {
        padding: 16px;
      }
      h1 {
        font-size: 1.5rem;
        font-weight: 400;
        margin: 0 0 16px;
      }
      .cards {
        display: grid;
        gap: 16px;
      }
      .summary {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 16px;
      }
      .card-content {
        padding: 16px;
      }
      dl {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
        gap: 12px 16px;
        margin: 0;
      }
      dt {
        color: var(--secondary-text-color);
        font-size: 0.875rem;
      }
      dd {
        margin: 2px 0 0;
        font-size: 1.125rem;
        font-weight: 500;
      }
      .chart {
        display: flex;
        width: 100%;
        min-width: 0;
        height: min(360px, 46vh);
        min-height: 260px;
        --better-history-min-height: 0px;
      }
      .chart + .note {
        margin-top: 8px;
      }
    `];
	}
	_chartFor(e, t) {
		let n = `${e}|${t}|${this.hass?.language ?? ""}`;
		if (this._chart?.key !== n) {
			let r = Qc(e, t, {
				room: Q("series.room"),
				setpoint: Q("series.setpoint"),
				action: Q("series.action")
			});
			this._chart = {
				key: n,
				config: r
			};
		}
		return this._chart.config;
	}
	render() {
		let e = this.hass, t = this.climateId, n = Gc(this.climateState);
		return e === void 0 || t === void 0 || n === void 0 ? k`<h1>${Q("page.heading")}</h1>
        <ha-card style=${Yc}><div class="card-content"><p class="note" role="status">${Q("status.unavailable")}</p></div></ha-card>` : k`<h1>${Q("page.heading")}</h1>
      <div class="cards">
        <div class="summary">
          <ha-card style=${Yc}>
            <vtherm-hysteresis-widget .hass=${e} .thermostatId=${this.thermostatId} .narrow=${this.narrow} .language=${this.language}></vtherm-hysteresis-widget>
          </ha-card>
          <ha-card style=${Yc}><div class="card-content">${this._renderValues(n)}</div></ha-card>
        </div>
        <ha-card style=${Yc}>
          <div class="card-content">
            <h2>${Q("page.chart")}</h2>
            <vtherm-hysteresis-history
              class="chart"
              .hass=${e}
              .config=${this._chartFor(t, Pc(e))}
              .language=${e.language}
              .showControls=${!1}
              .toolsOpen=${!1}
              .showExportButton=${!1}
              .showImportButton=${!1}
              .showLineModeButtons=${!1}
              .showTimeRangeSelector=${!1}
            ></vtherm-hysteresis-history>
            <p class="note">${Q("page.chart_note")}</p>
          </div>
        </ha-card>
      </div>`;
	}
	_renderValues(e) {
		let t = this.hass;
		if (t === void 0) return k``;
		let n = (e) => this.value(Rc(e, t, 1)), r = (e) => this.value(Rc(e, t, 2));
		return k`<h2>${Q("page.values")}</h2>
      <dl>
        ${this._item("page.start_threshold", n(e.startThreshold))}
        ${this._item("page.stop_threshold", n(e.stopThreshold))}
        ${this._item("page.start_delta", r(e.startDelta))}
        ${this._item("page.stop_delta", r(e.stopDelta))}
        ${this._item("page.power_active", this.value(Lc(e.activePercent, t)))}
        ${this._item("page.power_inactive", this.value(Lc(e.inactivePercent, t)))}
      </dl>`;
	}
	_item(e, t) {
		return k`<div><dt>${Q(e)}</dt><dd>${t}</dd></div>`;
	}
}, tl = "vtherm_hysteresis";
function nl(e) {
	if (typeof e == "object" && e && "code" in e) {
		let t = e.code;
		return typeof t == "string" ? t : void 0;
	}
}
function rl(e) {
	if (e instanceof Error) return e.message;
	if (typeof e == "object" && e && "message" in e) {
		let t = e.message;
		return typeof t == "string" ? t : "";
	}
	return "";
}
function il(e) {
	return e === void 0 || e === "" ? {} : { thermostat: e };
}
function al(e, t) {
	return e.callWS({
		type: `${tl}/config/get`,
		...il(t)
	});
}
function ol(e, t, n) {
	return e.callWS({
		type: `${tl}/config/save`,
		...il(t),
		values: n
	});
}
function sl(e, t, n) {
	return e.callWS({
		type: `${tl}/config/scope`,
		thermostat: t,
		scope: n
	});
}
var cl = /* @__PURE__ */ new Map();
async function ll(e, t, n) {
	return { ...(await e.callWS({
		type: "frontend/get_translations",
		language: t,
		category: n,
		integration: [tl]
	})).resources };
}
function ul(e) {
	let t = e.language, n = cl.get(t);
	if (n !== void 0) return n;
	let r = ll(e, t, "options").then((e) => ({ resources: e }), () => (cl.delete(t), { resources: {} }));
	return cl.set(t, r), r;
}
// src/settings-fields.ts
var dl = {
	invalid_type: "settings.error.invalid_type",
	out_of_range: "settings.error.out_of_range",
	unknown_field: "settings.error.unknown_field"
};
function fl(e, t) {
	let n = {};
	for (let [r, i] of Object.entries(t)) Object.is(i, e[r]) || (n[r] = i);
	return n;
}
function pl(e) {
	if (e == null || e === "") return null;
	let t = typeof e == "string" ? Number(e.trim()) : e;
	return typeof t == "number" && Number.isFinite(t) ? t : null;
}
function ml(e, t) {
	return e.unit === "temperature" ? t.config?.unit_system?.temperature : e.unit;
}
function hl(e, t) {
	let n = ml(e, t);
	return xc({
		type: "number",
		key: e.key,
		...e.min === void 0 ? {} : { min: e.min },
		...e.max === void 0 ? {} : { max: e.max },
		...e.step === void 0 ? {} : { step: e.step },
		...n === void 0 ? {} : { unit: n }
	});
}
function gl(e, t, n) {
	let r = e.resources[`component.${tl}.options.step.init.${n}.${t.key}`];
	return r === void 0 || r === "" ? void 0 : r;
}
function _l(e, t) {
	return gl(e, t, "data") ?? t.key;
}
function vl(e, t) {
	return gl(e, t, "data_description");
}
// src/settings-card.ts
var yl = "M13,3A9,9 0 0,0 4,12H1L4.89,15.89L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3Z";
function $(e) {
	return customElements.get(e) !== void 0;
}
var bl = class extends Zc {
	static {
		this.properties = {
			...Zc.properties,
			_phase: { state: !0 },
			_state: { state: !0 },
			_draft: { state: !0 },
			_errors: { state: !0 },
			_labels: { state: !0 },
			_controls: { state: !0 },
			_loadMessage: { state: !0 },
			_notice: { state: !0 },
			_saving: { state: !0 },
			_switching: { state: !0 },
			_confirm: { state: !0 }
		};
	}
	static {
		this.styles = [Xc, o`
      :host {
        padding: 16px;
      }
      .card-content {
        padding: 16px;
      }
      .card-actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
        padding: 8px 16px 16px;
      }
      .progress {
        display: flex;
        align-items: center;
        gap: 12px;
        color: var(--secondary-text-color);
      }
      ha-alert,
      .alert {
        display: block;
        margin-bottom: 12px;
      }
      .alert {
        padding: 8px 12px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
      }
      .alert.error {
        color: var(--error-color);
        border-color: var(--error-color);
      }
      .scope {
        margin-bottom: 12px;
      }
      .scope-actions {
        margin-top: 8px;
      }
      .used-by {
        margin-bottom: 12px;
        color: var(--secondary-text-color);
      }
      .fields {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
        column-gap: 16px;
        align-items: start;
      }
      .narrow .fields {
        grid-template-columns: minmax(0, 1fr);
      }
      .field {
        margin-bottom: 12px;
        min-width: 0;
      }
      ha-selector {
        display: block;
      }
      .plain-field label {
        display: block;
        margin-bottom: 4px;
      }
      .plain-field input {
        box-sizing: border-box;
        max-width: 100%;
        font: inherit;
      }
      .help {
        display: block;
        margin-top: 2px;
        font-size: 0.8125rem;
        color: var(--secondary-text-color);
      }
      .field-error {
        margin-top: 4px;
        font-size: 0.875rem;
        color: var(--error-color);
      }
      .inline-error {
        margin-top: 8px;
        font-size: 0.875rem;
        color: var(--error-color);
      }
      .saving-note {
        margin-top: 8px;
        font-size: 0.875rem;
        color: var(--secondary-text-color);
      }
    `];
	}
	constructor() {
		super(), this._request = 0, this._retry = () => {
			this._start(this.thermostatId);
		}, this._discard = () => {
			this._state !== void 0 && (this._adopt(this._state), this._notice = void 0);
		}, this._onSave = async (e) => {
			let t = e.currentTarget;
			if (!this._dirty || this._busy || this._readOnly) return;
			let n = typeof t.actionSuccess == "function";
			n && (t.progress = !0);
			let r = await this._save();
			n && (t.progress = !1, r === "success" ? t.actionSuccess?.() : t.actionError?.());
		}, this._customize = () => {
			this._switchTo("dedicated");
		}, this._useDefaults = () => {
			this._ask(Q("settings.scope.use_defaults"), Q("settings.scope.confirm"), () => this._switchTo("global"));
		}, this._cancelConfirm = () => {
			this._confirm = void 0;
		}, this._acceptConfirm = () => {
			let e = this._confirm;
			this._confirm = void 0, e !== void 0 && e.run();
		}, this._phase = "loading", this._state = void 0, this._draft = {}, this._errors = {}, this._labels = { resources: {} }, this._controls = void 0, this._loadMessage = void 0, this._notice = void 0, this._saving = !1, this._switching = !1, this._confirm = void 0;
	}
	connectedCallback() {
		super.connectedCallback(), Nc().then((e) => {
			this._controls = e;
		});
	}
	willUpdate(e) {
		super.willUpdate(e);
		let t = this.hass;
		if (t !== void 0) {
			if (this._target === void 0 || this._target !== this.thermostatId) this._start(this.thermostatId);
			else if (this._labelsLanguage !== t.language) {
				this._labelsLanguage = t.language;
				let e = this._request;
				ul(t).then((t) => {
					e === this._request && (this._labels = t);
				});
			}
		}
	}
	_start(e) {
		let t = this.hass;
		if (t === void 0) return;
		let n = ++this._request;
		this._target = e, this._labelsLanguage = t.language, this._phase = "loading", this._state = void 0, this._draft = {}, this._errors = {}, this._loadMessage = void 0, this._notice = void 0, this._confirm = void 0, Promise.all([al(t, e === "" ? void 0 : e), ul(t)]).then(([e, t]) => {
			n === this._request && (this._labels = t, this._adopt(e), this._phase = "ready");
		}, (e) => {
			n === this._request && (this._phase = nl(e) === "unauthorized" ? "unauthorized" : "error", this._loadMessage = rl(e));
		});
	}
	_adopt(e) {
		this._state = e, this._draft = { ...e.values }, this._errors = {};
	}
	get _changes() {
		return this._state === void 0 ? {} : fl(this._state.values, this._draft);
	}
	get _dirty() {
		return Object.keys(this._changes).length > 0;
	}
	get _readOnly() {
		return this._state !== void 0 && this.thermostatId !== "" && this._state.scope === "global";
	}
	get _busy() {
		return this._saving || this._switching;
	}
	_onChange(e, t) {
		t.stopPropagation(), this._setValue(e, t.detail?.value);
	}
	_setValue(e, t) {
		if (this._draft = {
			...this._draft,
			[e.key]: pl(t)
		}, this._errors[e.key] !== void 0) {
			let { [e.key]: t, ...n } = this._errors;
			this._errors = n;
		}
		this._notice = void 0;
	}
	async _save() {
		let e = this.hass;
		if (e === void 0 || this._state === void 0 || this._busy) return "error";
		let t = this._changes;
		if (Object.keys(t).length === 0) return "success";
		let n = this._request;
		this._saving = !0, this._notice = void 0;
		try {
			let r = await ol(e, this.thermostatId === "" ? void 0 : this.thermostatId, t);
			return n === this._request ? r.saved === !0 ? (this._adopt(r), "success") : (this._errors = r.errors ?? {}, "error") : "error";
		} catch (e) {
			return n === this._request && (this._notice = this._failure(e)), "error";
		} finally {
			this._saving = !1;
		}
	}
	_failure(e) {
		let t = rl(e);
		return t === "" ? Q("settings.operation_failed") : `${Q("settings.operation_failed")} ${t}`;
	}
	async _switchTo(e) {
		let t = this.hass;
		if (t === void 0 || this.thermostatId === "" || this._switching) return;
		let n = this._request;
		this._switching = !0, this._notice = void 0;
		try {
			let r = await sl(t, this.thermostatId, e);
			n === this._request && this._adopt(r);
		} catch (e) {
			n === this._request && (this._notice = this._failure(e));
		} finally {
			this._switching = !1;
		}
	}
	_ask(e, t, n) {
		$("ha-dialog") ? this._confirm = {
			title: e,
			body: t,
			run: n
		} : window.confirm(t) && n();
	}
	render() {
		return k`<ha-card style=${Yc} class=${this.narrow ? "narrow" : ""}>${this._renderBody()}${this._renderConfirm()}</ha-card>`;
	}
	_renderBody() {
		if (this.hass === void 0 || this._phase === "loading" || this._controls === void 0) return this._renderLoading();
		if (this._phase === "unauthorized") return k`<div class="card-content">${this._alert("warning", Q("settings.unauthorized"))}</div>`;
		if (this._phase === "error" || this._state === void 0) {
			let e = this._loadMessage === void 0 || this._loadMessage === "" ? j : k` ${this._loadMessage}`;
			return k`<div class="card-content">${this._alert("error", k`${Q("settings.unavailable")}${e}`)}</div>
        <div class="card-actions">${this._button(Q("settings.retry"), this._retry, { className: "retry" })}</div>`;
		}
		return this._renderSettings(this._state);
	}
	_renderLoading() {
		let e = Q("settings.loading");
		return k`<div class="card-content"><div class="progress" role="status">${$("ha-spinner") ? k`<ha-spinner size="small" aria-label=${e}></ha-spinner>` : $("ha-circular-progress") ? k`<ha-circular-progress indeterminate size="small" aria-label=${e}></ha-circular-progress>` : j}<span>${e}</span></div></div>`;
	}
	_renderSettings(e) {
		let t = new Set(e.fields.map((e) => e.key));
		return k`<div class="card-content">
        ${this._renderScope(e)}
        <div class="fields">${e.fields.map((e) => this._renderField(e))}</div>
        ${this._renderGeneralErrors(t)}
        ${this._notice === void 0 ? j : k`<p class="inline-error" role="alert">${this._notice}</p>`}
        ${this._dirty ? k`<p class="saving-note">${Q("settings.saving_note")}</p>` : j}
      </div>
      <div class="card-actions">${this._renderDiscard()} ${this._renderSave()}</div>`;
	}
	_renderScope(e) {
		if (this.thermostatId === "") {
			let t = e.thermostats_using_defaults;
			return t === void 0 ? j : k`<p class="used-by">${Q("settings.used_by", { n: t })}</p>`;
		}
		let t = e.scope === "global", n = t ? this._button(Q("settings.scope.customize"), this._customize, {
			className: "customize",
			disabled: this._busy
		}) : this._button(Q("settings.scope.use_defaults"), this._useDefaults, {
			className: "use-defaults",
			disabled: this._busy,
			plain: !0
		});
		return k`<div class="scope">
      ${this._alert("info", Q(t ? "settings.scope.global" : "settings.scope.dedicated"))}
      <div class="scope-actions">${n}</div>
    </div>`;
	}
	_renderField(e) {
		let t = this.hass;
		if (t === void 0) return k``;
		let n = this._draft[e.key], r = _l(this._labels, e), i = vl(this._labels, e), a = this._readOnly || this._busy, o = this._errors[e.key], s = o === void 0 ? j : k`<div class="field-error" role="alert">${this._errorText(o)}</div>`;
		if (this._controls?.loaded === !0) return k`<div class="field" data-key=${e.key}>
        <ha-selector
          .hass=${t}
          .selector=${hl(e, t)}
          .value=${n ?? void 0}
          .label=${r}
          .helper=${i ?? ""}
          .disabled=${a}
          @value-changed=${(t) => this._onChange(e, t)}
        ></ha-selector>
        ${s}
      </div>`;
		let c = `field-${e.key}`, l = ml(e, t);
		return k`<div class="field plain-field" data-key=${e.key}>
      <label for=${c}>${r}${l === void 0 ? j : k` (${l})`}</label>
      <input
        type="number"
        id=${c}
        min=${e.min === void 0 ? j : String(e.min)}
        max=${e.max === void 0 ? j : String(e.max)}
        step=${e.step === void 0 ? "any" : String(e.step)}
        .value=${n == null ? "" : String(n)}
        ?disabled=${a}
        @input=${(t) => this._setValue(e, t.target.value)}
      />
      ${i === void 0 ? j : k`<span class="help">${i}</span>`}${s}
    </div>`;
	}
	_errorText(e) {
		return Object.hasOwn(dl, e) ? Q(dl[e]) : e;
	}
	_renderGeneralErrors(e) {
		let t = Object.entries(this._errors).filter(([t]) => !e.has(t));
		return t.length === 0 ? j : k`<div class="general-errors">${t.map(([e, t]) => this._alert("error", `${e}: ${this._errorText(t)}`))}</div>`;
	}
	_renderDiscard() {
		let e = !this._dirty || this._busy;
		if ($("ha-button")) {
			let t = $("ha-svg-icon") ? k`<ha-svg-icon slot="start" .path=${yl}></ha-svg-icon>` : j;
			return k`<ha-button class="discard" appearance="plain" .disabled=${e} @click=${this._discard}>${t}${Q("settings.discard")}</ha-button>`;
		}
		return k`<button class="discard" ?disabled=${e} @click=${this._discard}>${Q("settings.discard")}</button>`;
	}
	_renderSave() {
		let e = !this._dirty || this._busy || this._readOnly;
		return $("ha-progress-button") ? k`<ha-progress-button class="save" appearance="filled" .disabled=${e} @click=${this._onSave}>${Q("settings.save")}</ha-progress-button>` : $("ha-button") ? k`<ha-button class="save" appearance="filled" .disabled=${e} @click=${this._onSave}>${Q("settings.save")}</ha-button>` : k`<button class="save" ?disabled=${e} @click=${this._onSave}>${Q("settings.save")}</button>`;
	}
	_button(e, t, n) {
		let r = n.disabled === !0;
		return $("ha-button") ? k`<ha-button
        class=${n.className}
        slot=${n.slot ?? j}
        appearance=${n.plain === !0 ? "plain" : "accent"}
        .disabled=${r}
        @click=${() => !r && t()}
        >${e}</ha-button
      >` : k`<button class=${n.className} slot=${n.slot ?? j} ?disabled=${r} @click=${() => !r && t()}>${e}</button>`;
	}
	_alert(e, t) {
		return $("ha-alert") ? k`<ha-alert alert-type=${e}>${t}</ha-alert>` : k`<div class="alert ${e}" role=${e === "error" ? "alert" : "status"}>${t}</div>`;
	}
	_renderConfirm() {
		let e = this._confirm;
		if (e === void 0) return j;
		let t = k`${this._button(Q("settings.cancel"), this._cancelConfirm, {
			className: "cancel",
			plain: !0,
			slot: "secondaryAction"
		})}${this._button(Q("settings.confirm"), this._acceptConfirm, {
			className: "confirm",
			slot: "primaryAction"
		})}`;
		return k`<ha-dialog .open=${!0} header-title=${e.title} .heading=${e.title} @closed=${this._cancelConfirm}>
      <p class="confirm-text">${e.body}</p>
      ${$("ha-dialog-footer") ? k`<ha-dialog-footer slot="footer">${t}</ha-dialog-footer>` : t}
    </ha-dialog>`;
	}
}, xl = {
	idle: "reason.idle",
	hvac_off: "reason.hvac_off",
	unsupported_hvac_mode: "reason.unsupported_hvac_mode",
	missing_temperature: "reason.missing_temperature",
	below_activation_threshold: "reason.below_activation_threshold",
	above_activation_threshold: "reason.above_activation_threshold",
	above_deactivation_threshold: "reason.above_deactivation_threshold",
	below_deactivation_threshold: "reason.below_deactivation_threshold",
	hold_in_band: "reason.hold_in_band"
};
function Sl(e) {
	if (e !== void 0) return Object.hasOwn(xl, e) ? Q(xl[e]) : e;
}
function Cl(e) {
	return e.mode === void 0 || e.mode === "off" ? {
		key: "state.off",
		icon: "mdi:power-off",
		active: !1
	} : e.isActive === !0 ? e.mode === "cool" ? {
		key: "state.cooling",
		icon: "mdi:snowflake",
		active: !0
	} : {
		key: "state.heating",
		icon: "mdi:fire",
		active: !0
	} : {
		key: "state.waiting",
		icon: "mdi:pause-circle-outline",
		active: !1
	};
}
var wl = o`
  :host {
    padding: 16px;
  }
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 4px;
  }
  .head h2 {
    margin: 0;
  }
  .state {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-weight: 500;
    color: var(--secondary-text-color);
  }
  .state.active {
    color: var(--state-climate-heat-color, var(--vtherm-accent, var(--primary-color)));
  }
  .state.active.cool {
    color: var(--state-climate-cool-color, var(--vtherm-accent, var(--primary-color)));
  }
  ha-icon {
    --mdc-icon-size: 20px;
    flex: none;
  }
  .reason {
    color: var(--secondary-text-color);
    font-size: 0.875rem;
    margin-bottom: 16px;
  }
  .gauge {
    position: relative;
    height: 10px;
    margin: 16px 0 6px;
    border-radius: 5px;
    background: var(--divider-color);
  }
  .band {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 5px;
    background: var(--vtherm-accent, var(--primary-color));
    opacity: 0.35;
  }
  .setpoint {
    position: absolute;
    top: -3px;
    bottom: -3px;
    width: 2px;
    margin-left: -1px;
    background: var(--secondary-text-color);
  }
  .room {
    position: absolute;
    top: 50%;
    width: 14px;
    height: 14px;
    margin: -7px 0 0 -7px;
    border-radius: 50%;
    box-sizing: border-box;
    border: 2px solid var(--card-background-color, #fff);
    background: var(--primary-text-color);
  }
  .thresholds {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.8125rem;
    color: var(--secondary-text-color);
  }
  .thresholds strong {
    color: var(--primary-text-color);
    font-weight: 500;
  }
  .room-line {
    margin-top: 4px;
    font-size: 0.875rem;
  }
  .power {
    display: flex;
    justify-content: space-between;
    margin-top: 16px;
  }
`, Tl = class extends Zc {
	static {
		this.styles = [Xc, wl];
	}
	render() {
		let e = this.hass, t = Gc(this.climateState);
		if (e === void 0 || t === void 0) return k`<h2>${Q("widget.title")}</h2>
        <p class="note" role="status">${Q("status.unavailable")}</p>`;
		let n = Cl(t), r = Sl(t.reason);
		return k`<div class="head">
        <h2>${Q("widget.title")}</h2>
        <span class="state ${n.active ? "active" : ""} ${t.mode ?? ""}" role="status"><ha-icon icon=${n.icon}></ha-icon>${Q(n.key)}</span>
      </div>
      ${r === void 0 ? j : k`<p class="reason">${r}</p>`} ${this._renderGauge(t)}
      <p class="power"><span>${Q("label.power")}</span> <strong>${this.value(Lc(t.powerPercent, e))}</strong></p>`;
	}
	_renderGauge(e) {
		let t = this.hass, n = qc(e);
		if (t === void 0 || n === void 0 || e.startThreshold === void 0 || e.stopThreshold === void 0) return j;
		let r = (e) => this.value(Rc(e, t, 1)), i = e.startThreshold <= e.stopThreshold, a = k`<span>${Q(i ? "gauge.start" : "gauge.stop")} <strong>${r(i ? e.startThreshold : e.stopThreshold)}</strong></span>`, o = k`<span>${Q(i ? "gauge.stop" : "gauge.start")} <strong>${r(i ? e.stopThreshold : e.startThreshold)}</strong></span>`;
		return k`<div class="gauge" role="img" aria-label=${Q("gauge.label")}>
        <div class="band" style=${`left: ${n.bandFrom}%; width: ${n.bandTo - n.bandFrom}%`}></div>
        ${n.setpoint === void 0 ? j : k`<div class="setpoint" style=${`left: ${n.setpoint}%`}></div>`}
        ${n.room === void 0 ? j : k`<div class="room" style=${`left: ${n.room}%`}></div>`}
      </div>
      <div class="thresholds">${a}${o}</div>
      <p class="room-line">${Q("gauge.room")} <strong>${r(e.room)}</strong></p>`;
	}
}, El = "vtherm_hysteresis";
function Dl(e, t) {
	customElements.get(e) === void 0 && customElements.define(e, t);
}
Dl("vtherm-hysteresis-widget", Tl), Dl("vtherm-hysteresis-settings", bl), Dl("vtherm-hysteresis-regulation", el), zs($c), lc({
	id: El,
	translations: Jc,
	contributions: {
		thermostat_config: [{
			id: `${El}.tab.main`,
			title: "section.title",
			icon: "mdi:arrow-expand-vertical",
			group: "menu.group",
			component: "vtherm-hysteresis-settings",
			placement: { last: !0 },
			save_actions: "component",
			visible: ({ values: e }) => Uc(e)
		}, {
			id: `${El}.tab.regulation`,
			title: "page.title",
			icon: "mdi:chart-line",
			placement: { after: "core.page.thermostat_overview" },
			component: "vtherm-hysteresis-regulation",
			save_actions: "component",
			visible: ({ values: e }) => Uc(e)
		}],
		general_config: [{
			id: `${El}.general.main`,
			title: "section.defaults_title",
			icon: "mdi:arrow-expand-vertical",
			group: "menu.group",
			component: "vtherm-hysteresis-settings",
			placement: { last: !0 },
			save_actions: "component"
		}],
		thermostat_widget: [{
			id: `${El}.widget.main`,
			component: "vtherm-hysteresis-widget",
			size: {
				columns: 1,
				rows: 2
			},
			placement: { after: "core.widget.alerts" },
			visible: ({ values: e }) => Uc(e)
		}]
	}
});
export { El as PLUGIN_ID };
