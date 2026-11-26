// packages/core/src/parser/ast.ts
function e(e, t, n) {
	let r = n;
	for (let n of e.options) n.name === t && n.value.nodeType === "Text" && (r = n.value.value);
	return r;
}
function t(e, t, n) {
	let r = n;
	for (let n of e.options) n.name === t && n.value.nodeType === "Int" && (r = n.value.value);
	return r;
}
function n(e, t) {
	return e.options.some((e) => e.name === t);
}
function r(e, t) {
	let n = e.options.filter((e) => e.name !== t);
	return n.length === e.options.length ? e : {
		nodeType: "OptionList",
		options: n
	};
}
// packages/core/src/model/layout-settings.ts
var i = 18, a = (e) => e / 18 * 100, o = [
	{
		name: "layout",
		kind: "ORIENTATION",
		documentDefault: "HORIZONTAL"
	},
	{
		name: "dir",
		kind: "DIRECTION",
		documentDefault: "LEFT_TO_RIGHT"
	},
	{
		name: "quadratheight",
		kind: "LENGTH",
		documentDefault: a(18)
	},
	{
		name: "quadratwidth",
		kind: "LENGTH",
		documentDefault: a(22)
	},
	{
		name: "signheight",
		kind: "LENGTH",
		documentDefault: a(18)
	},
	{
		name: "linegap",
		kind: "LENGTH",
		documentDefault: a(6)
	},
	{
		name: "columngap",
		kind: "LENGTH",
		documentDefault: a(8)
	},
	{
		name: "quadratgap",
		kind: "LENGTH",
		documentDefault: a(2)
	},
	{
		name: "innerquadratgap",
		kind: "LENGTH",
		documentDefault: a(2)
	},
	{
		name: "columnquadratgap",
		kind: "LENGTH",
		documentDefault: a(2)
	},
	{
		name: "cartouchelinewidth",
		kind: "LENGTH",
		documentDefault: a(1)
	},
	{
		name: "textbaseline",
		kind: "LENGTH",
		documentDefault: a(4)
	},
	{
		name: "underlinegap",
		kind: "LENGTH",
		documentDefault: a(2)
	},
	{
		name: "smalltextsize",
		kind: "LENGTH",
		documentDefault: a(7.2)
	},
	{
		name: "fitsigns",
		kind: "FLAG",
		documentDefault: !0
	},
	{
		name: "honourmaxquadratwidth",
		kind: "FLAG",
		documentDefault: !0
	},
	{
		name: "uniformquadratscaling",
		kind: "FLAG",
		documentDefault: !1
	},
	{
		name: "centresmallsigns",
		kind: "FLAG",
		documentDefault: !1
	},
	{
		name: "retrograde",
		kind: "FLAG",
		documentDefault: !1
	}
];
function s(e) {
	return Math.round(e * 1e6) / 1e6;
}
var c = Object.freeze(Object.fromEntries(o.map((e) => [e.name, e.kind === "LENGTH" ? s(e.documentDefault) : e.documentDefault])));
function l(e) {
	return o.find((t) => t.name === e).kind;
}
function u(e) {
	return o.some((t) => t.name === e);
}
function d(e) {
	return f("fitsigns", e);
}
function f(e, t) {
	let n = t.trim().toLowerCase();
	switch (l(e)) {
		case "LENGTH": {
			if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(n)) return;
			let e = Number.parseFloat(n);
			return Number.isFinite(e) && e >= 0 ? s(e) : void 0;
		}
		case "FLAG": return n === "yes" || n === "true" || n === "1" ? !0 : n === "no" || n === "false" || n === "0" ? !1 : void 0;
		case "ORIENTATION": return n === "lines" ? "HORIZONTAL" : n === "columns" ? "VERTICAL" : void 0;
		case "DIRECTION": return n === "lr" ? "LEFT_TO_RIGHT" : n === "rl" ? "RIGHT_TO_LEFT" : void 0;
	}
}
function p(e, t) {
	switch (l(e)) {
		case "LENGTH": return m(t);
		case "FLAG": return t ? "yes" : "no";
		case "ORIENTATION": return t === "HORIZONTAL" ? "lines" : "columns";
		case "DIRECTION": return t === "LEFT_TO_RIGHT" ? "lr" : "rl";
	}
}
function m(e) {
	return String(s(e));
}
function h(e) {
	let t = [];
	for (let n of o) {
		let r = e[n.name];
		r !== void 0 && t.push([n.name, r]);
	}
	return t;
}
// packages/core/src/parser/symbols.ts
var g = /* @__PURE__ */ function(e) {
	return e.PAGE_END = "PAGE_END", e.LINE_END = "LINE_END", e.ABSOLUTE_TAB = "ABSOLUTE_TAB", e.TAB = "TAB", e.HRULE = "HRULE", e.ZONE = "ZONE", e.QUADRAT = "QUADRAT", e.INSERT = "INSERT", e.STACK = "STACK", e.HKERN = "HKERN", e.VKERN = "VKERN", e.HAPLOGRAPHY = "HAPLOGRAPHY", e.LACUNA = "LACUNA", e.START_HIEROGLYPHS = "START_HIEROGLYPHS", e.TEXT_SUPER = "TEXT_SUPER", e.WORD_END = "WORD_END", e.SENTENCE_END = "SENTENCE_END", e.SEPARATOR = "SEPARATOR", e.TOGGLE = "TOGGLE", e.SHADING = "SHADING", e.COLON = "COLON", e.STAR = "STAR", e.OPEN_BRACE = "OPEN_BRACE", e.BEGIN_OLD_CARTOUCHE = "BEGIN_OLD_CARTOUCHE", e.BEGIN_CARTOUCHE = "BEGIN_CARTOUCHE", e.END_CARTOUCHE = "END_CARTOUCHE", e.BEGIN_PHIL = "BEGIN_PHIL", e.END_PHIL = "END_PHIL", e.LPAREN = "LPAREN", e.RPAREN = "RPAREN", e.OVERWRITE = "OVERWRITE", e.AMP = "AMP", e.GRAMMAR = "GRAMMAR", e.MODIFIER = "MODIFIER", e.HIEROGLYPH = "HIEROGLYPH", e.DOUBLE_AMP = "DOUBLE_AMP", e.LIG_AFTER = "LIG_AFTER", e.LIG_BEFORE = "LIG_BEFORE", e.DOUBLE_LEFT_CURLY = "DOUBLE_LEFT_CURLY", e.DOUBLE_RIGHT_CURLY = "DOUBLE_RIGHT_CURLY", e.CLOSE_BRACE = "CLOSE_BRACE", e.COMMA = "COMMA", e.EQUAL = "EQUAL", e.INTEGER = "INTEGER", e.IDENTIFIER = "IDENTIFIER", e.TEXT = "TEXT", e.UNKNOWN = "UNKNOWN", e.EOF = "EOF", e;
}({});
// packages/core/src/parser/lexer.ts
function _(e) {
	let t = new RegExp(e, "suy");
	return (e, n) => {
		t.lastIndex = n;
		let r = t.exec(e);
		return r && r[0].length > 0 ? r[0].length : -1;
	};
}
function v(e) {
	return (t, n) => t.startsWith(e, n) ? e.length : -1;
}
function y(...e) {
	return (t, n) => Math.max(...e.map((e) => e(t, n)));
}
var b = (e, t) => t >= e.length ? -1 : (e.codePointAt(t) ?? 0) > 65535 ? 2 : 1, ee = (e, t) => {
	if (e[t] !== "+" || t + 1 >= e.length) return -1;
	let n = e[t + 1];
	if (!/[a-rt-z+]/.test(n)) return -1;
	let r = t + 2;
	for (; r < e.length;) {
		let t = e[r];
		if (t === "\\" && e[r + 1] === "+") r += 2;
		else if (t !== "+") r += 1;
		else if (r + 1 < e.length && !/[a-z+]/.test(e[r + 1])) r += 2;
		else break;
	}
	return r - t;
};
function te(e) {
	return _(`\\${e}-\\.{1,2}(?:-\\.{1,2})*-\\${e}`);
}
var ne = "[ \\t\\n\\r_]", re = "[ \\t\\n\\r_-]*", ie = [
	{
		type: 0,
		match: _(`!!${re}`)
	},
	{
		type: 1,
		match: _(`!(?:=[0-9]+%)?${re}`)
	},
	{
		type: 2,
		match: _("\\?[0-9]+")
	},
	{
		type: 4,
		match: _("\\{l[0-9]+,[0-9]+\\}")
	},
	{
		type: 5,
		match: _("\\{L[0-9]+,[0-9]+\\}")
	},
	{
		type: 6,
		match: ee
	},
	{
		type: 7,
		match: v("%zone")
	},
	{
		type: 3,
		match: v("%tab")
	},
	{
		type: 8,
		match: v("%quadrat")
	},
	{
		type: 9,
		match: v("%insert")
	},
	{
		type: 10,
		match: v("%stack")
	},
	{
		type: 11,
		match: v("%hkern")
	},
	{
		type: 12,
		match: v("%vkern")
	},
	{
		type: 13,
		match: v("%haplography")
	},
	{
		type: 14,
		match: v("%lacuna")
	},
	{
		type: 15,
		match: te("^")
	},
	{
		type: 16,
		match: te("?")
	},
	{
		type: 17,
		match: v("+s")
	},
	{
		type: 18,
		match: _("\\|(?:[^-\\\\]|\\\\[\\s\\S])*\\\\?")
	},
	{
		type: 19,
		match: _(ne)
	},
	{
		type: 20,
		match: _(`(?:${ne}${ne})+`)
	},
	{
		type: 21,
		match: _(`-${re}`)
	},
	{
		type: 22,
		match: _("-#-?")
	},
	{
		type: 23,
		match: _("#(?:-| +)")
	},
	{
		type: 24,
		match: v("#")
	},
	{
		type: 25,
		match: _("-?#b")
	},
	{
		type: 26,
		match: _("-?#e")
	},
	{
		type: 27,
		match: v("$r")
	},
	{
		type: 28,
		match: v("$b")
	},
	{
		type: 29,
		match: v("?")
	},
	{
		type: 30,
		match: v("??")
	},
	{
		type: 31,
		match: v("^")
	},
	{
		type: 32,
		match: v("$")
	},
	{
		type: 33,
		match: _("#1?2?3?4?")
	},
	{
		type: 34,
		match: v(":")
	},
	{
		type: 35,
		match: v("*")
	},
	{
		type: 36,
		match: v("["),
		next: 1
	},
	{
		type: 37,
		match: v("<")
	},
	{
		type: 38,
		match: _("<[SFH][bme]")
	},
	{
		type: 39,
		match: _("<[SFHG]")
	},
	{
		type: 40,
		match: _("<[bme]")
	},
	{
		type: 41,
		match: _("<[sfhg][0123]")
	},
	{
		type: 42,
		match: _("<[sfhg]")
	},
	{
		type: 43,
		match: _("<[012]")
	},
	{
		type: 44,
		match: v(">")
	},
	{
		type: 45,
		match: _("[sfhg][0123]>")
	},
	{
		type: 46,
		match: _("[sfhg]>")
	},
	{
		type: 47,
		match: _("[012]>")
	},
	{
		type: 48,
		match: v("[[")
	},
	{
		type: 49,
		match: v("[{")
	},
	{
		type: 50,
		match: v("[\"")
	},
	{
		type: 51,
		match: v("['")
	},
	{
		type: 52,
		match: v("[&")
	},
	{
		type: 53,
		match: v("]]")
	},
	{
		type: 54,
		match: v("}]")
	},
	{
		type: 55,
		match: v("\"]")
	},
	{
		type: 56,
		match: v("']")
	},
	{
		type: 57,
		match: v("&]")
	},
	{
		type: 58,
		match: v(")]")
	},
	{
		type: 59,
		match: v("[(")
	},
	{
		type: 60,
		match: v("?]")
	},
	{
		type: 61,
		match: v("[?")
	},
	{
		type: 62,
		match: v("(")
	},
	{
		type: 63,
		match: v(")")
	},
	{
		type: 64,
		match: v("##")
	},
	{
		type: 65,
		match: v("&")
	},
	{
		type: 66,
		match: v("=")
	},
	{
		type: 67,
		match: v("\\?")
	},
	{
		type: 68,
		match: _("\\\\R-?[0-9]*")
	},
	{
		type: 69,
		match: _("\\\\[A-Za-z]*[0-9]*")
	},
	{
		type: 70,
		match: v("`")
	},
	{
		type: 71,
		match: v("o")
	},
	{
		type: 72,
		match: v("O")
	},
	{
		type: 73,
		match: _("\"(?:[^\"\\\\\\]]|\\\\.)*\"")
	},
	{
		type: 74,
		match: y(_("(?:[A-Z]|Aa)[0-9]+A*"), _("[@a-zA-Z0-9]+"), _("@."))
	},
	{
		type: 75,
		match: v(".")
	},
	{
		type: 76,
		match: v("..")
	},
	{
		type: 77,
		match: v("//")
	},
	{
		type: 78,
		match: v("v/")
	},
	{
		type: 79,
		match: v("/")
	},
	{
		type: 80,
		match: v("h/")
	},
	{
		type: 81,
		match: y(v("&&"), v("**"))
	},
	{
		type: 82,
		match: v("&&&")
	},
	{
		type: 83,
		match: y(v("^^^"), v("^^"))
	},
	{
		type: 84,
		match: v("{{"),
		next: 1
	},
	{
		type: 91,
		match: b
	},
	{
		type: 87,
		match: v(",")
	}
], ae = [
	{
		type: 85,
		match: v("}}"),
		next: 0
	},
	{
		type: 86,
		match: v("]"),
		next: 0
	},
	{
		type: 87,
		match: v(",")
	},
	{
		type: 88,
		match: v("=")
	},
	{
		type: 89,
		match: _("[0-9]+")
	},
	{
		type: 90,
		match: _("[A-Za-z_][A-Za-z0-9_]*")
	},
	{
		type: 91,
		match: b
	}
], oe = /[ \t\n\r]*/y, se = class {
	source;
	pos = 0;
	state = 0;
	philologyAsSigns = !1;
	expectSpace = !1;
	justAfterSign = !1;
	constructor(e) {
		this.source = e;
	}
	position() {
		return this.pos;
	}
	nextSymbol() {
		for (;;) {
			let e = this.nextToken();
			if (e === void 0) return;
			let t = this.interpret(e.type, e.text, e.start);
			if (t !== void 0) return this.fixExpect(t), t;
		}
	}
	nextToken() {
		if (this.state === 1 && (oe.lastIndex = this.pos, oe.exec(this.source), this.pos = oe.lastIndex), this.pos >= this.source.length) return;
		let e = this.state === 0 ? ie : ae, t, n = 0;
		for (let r of e) {
			let e = r.match(this.source, this.pos);
			(e > n || e === n && e > 0 && r.type < t.type) && (t = r, n = e);
		}
		let r = this.pos;
		return this.pos += n, t.next !== void 0 && (this.state = t.next), {
			type: t.type,
			text: this.source.substring(r, this.pos),
			start: r
		};
	}
	fixExpect(e) {
		this.expectSpace = e.code === g.HIEROGLYPH || e.code === g.MODIFIER || e.code === g.DOUBLE_RIGHT_CURLY, this.justAfterSign = e.code === g.HIEROGLYPH;
	}
	interpret(e, t, n) {
		let r = (e, r = null) => ({
			code: e,
			value: r,
			text: t,
			position: n
		}), i = (e) => r(g.HIEROGLYPH, {
			subtype: e,
			text: t
		}), a = (e) => r(g.TOGGLE, e), o = (e, n) => this.philologyAsSigns ? r(g.HIEROGLYPH, {
			subtype: {
				nodeType: "Philology",
				kind: e,
				begin: n
			},
			text: t
		}) : r(n ? g.BEGIN_PHIL : g.END_PHIL, e);
		switch (e) {
			case 0: return r(g.PAGE_END);
			case 1: return r(g.LINE_END, pe(t));
			case 2: return r(g.ABSOLUTE_TAB, parseInt(t.substring(1), 10));
			case 4: return r(g.HRULE, ue("l", t));
			case 5: return r(g.HRULE, ue("L", t));
			case 6: return r(g.TEXT, fe(t));
			case 7: return r(g.ZONE);
			case 3: return r(g.TAB);
			case 8: return r(g.QUADRAT);
			case 9: return r(g.INSERT);
			case 10: return r(g.STACK);
			case 11: return r(g.HKERN);
			case 12: return r(g.VKERN);
			case 13: return r(g.HAPLOGRAPHY);
			case 14: return r(g.LACUNA);
			case 15: return r(g.HAPLOGRAPHY, le(t));
			case 16: return r(g.LACUNA, le(t));
			case 17: return r(g.START_HIEROGLYPHS);
			case 18: return r(g.TEXT_SUPER, t.substring(1));
			case 19: return this.expectSpace ? r(g.WORD_END) : void 0;
			case 20: return this.expectSpace ? r(g.SENTENCE_END) : void 0;
			case 21: return r(g.SEPARATOR);
			case 22: return a("SHADING_TOGGLE");
			case 23: return this.justAfterSign ? r(g.SHADING, "#1234") : a("SHADING_TOGGLE");
			case 24: return this.justAfterSign ? r(g.OVERWRITE) : a("SHADING_TOGGLE");
			case 25: return a("SHADING_ON");
			case 26: return a("SHADING_OFF");
			case 27: return a("RED");
			case 28: return a("BLACK");
			case 29: return a("LACUNA");
			case 30: return a("LINE_LACUNA");
			case 31: return a("OMIT");
			case 32: return a("BLACK_RED");
			case 33: return r(g.SHADING, t);
			case 34: return r(g.COLON);
			case 35: return r(g.STAR);
			case 36: return r(g.OPEN_BRACE);
			case 37: return r(g.BEGIN_OLD_CARTOUCHE, {
				code: "c",
				part: "a"
			});
			case 38: return r(g.BEGIN_OLD_CARTOUCHE, {
				code: t[1],
				part: t[2]
			});
			case 39: return r(g.BEGIN_OLD_CARTOUCHE, {
				code: t[1],
				part: "a"
			});
			case 40: return r(g.BEGIN_OLD_CARTOUCHE, {
				code: "c",
				part: t[1]
			});
			case 41: return r(g.BEGIN_CARTOUCHE, {
				type: t[1],
				part: ce(t[2])
			});
			case 42: return r(g.BEGIN_CARTOUCHE, {
				type: t[1],
				part: 1
			});
			case 43: return r(g.BEGIN_CARTOUCHE, {
				type: "c",
				part: ce(t[1])
			});
			case 44: return r(g.END_CARTOUCHE, {
				type: "c",
				part: 2
			});
			case 45: return r(g.END_CARTOUCHE, {
				type: t[0],
				part: ce(t[1])
			});
			case 46: return r(g.END_CARTOUCHE, {
				type: t[0],
				part: 2
			});
			case 47: return r(g.END_CARTOUCHE, {
				type: "c",
				part: ce(t[0])
			});
			case 48: return o("ERASED_SIGNS", !0);
			case 53: return o("ERASED_SIGNS", !1);
			case 49: return o("EDITOR_SUPERFLUOUS", !0);
			case 54: return o("EDITOR_SUPERFLUOUS", !1);
			case 50: return o("PREVIOUSLY_READABLE", !0);
			case 55: return o("PREVIOUSLY_READABLE", !1);
			case 51: return o("SCRIBE_ADDITION", !0);
			case 56: return o("SCRIBE_ADDITION", !1);
			case 52: return o("EDITOR_ADDITION", !0);
			case 57: return o("EDITOR_ADDITION", !1);
			case 58: return o("MINOR_ADDITION", !1);
			case 59: return o("MINOR_ADDITION", !0);
			case 60: return o("DUBIOUS", !1);
			case 61: return o("DUBIOUS", !0);
			case 62: return r(g.LPAREN);
			case 63: return r(g.RPAREN);
			case 64: return r(g.OVERWRITE);
			case 65: return r(g.AMP);
			case 66: return r(g.GRAMMAR);
			case 67:
			case 68:
			case 69: return r(g.MODIFIER, de(t));
			case 70:
			case 74: return i("MDC_CODE");
			case 71: return i("RED_POINT");
			case 72: return i("BLACK_POINT");
			case 73: return i("SMALL_TEXT");
			case 75: return i("HALF_SPACE");
			case 76: return i("FULL_SPACE");
			case 77: return i("FULL_SHADE");
			case 78: return i("VERTICAL_SHADE");
			case 79: return i("QUARTER_SHADE");
			case 80: return i("HORIZONTAL_SHADE");
			case 81: return r(g.DOUBLE_AMP);
			case 82: return r(g.LIG_AFTER);
			case 83: return r(g.LIG_BEFORE);
			case 84: return r(g.DOUBLE_LEFT_CURLY);
			case 85: return r(g.DOUBLE_RIGHT_CURLY);
			case 86: return r(g.CLOSE_BRACE);
			case 87: return r(g.COMMA);
			case 88: return r(g.EQUAL);
			case 89: return r(g.INTEGER, parseInt(t, 10));
			case 90: return r(g.IDENTIFIER, t);
			case 91: return r(g.UNKNOWN, t);
		}
	}
};
function ce(e) {
	return e.charCodeAt(0) - 48;
}
function le(e) {
	return [...e].filter((e) => e === ".").length * 50;
}
function ue(e, t) {
	let n = t.indexOf(",");
	return {
		type: e,
		start: parseInt(t.substring(2, n), 10),
		end: parseInt(t.substring(n + 1, t.indexOf("}")), 10)
	};
}
function de(e) {
	let t = 1;
	for (; t < e.length && /[\p{L}?]/u.test(e[t]);) t++;
	return {
		name: e.substring(1, t),
		value: t < e.length ? parseInt(e.substring(t), 10) : null
	};
}
function fe(e) {
	let t = e.length > 2 ? e.substring(2) : "";
	return t = t.replaceAll("\\+", "+").replaceAll("\\\\", "\\"), {
		code: e[1],
		text: t
	};
}
function pe(e) {
	let t = e.indexOf("=");
	return t === -1 ? 100 : parseInt(e.substring(t + 1, e.indexOf("%")), 10);
}
// packages/core/src/parser/parser.ts
var me = class extends Error {
	line;
	charPos;
	token;
	constructor(e, t, n, r) {
		super(e), this.line = t, this.charPos = n, this.token = r, this.name = "MdcSyntaxError";
	}
}, he = {
	c: "CARTOUCHE",
	s: "SEREKH",
	h: "HWT",
	f: "CASTLE",
	g: "CIRCULAR_ENCLOSURE"
}, ge = [
	"NONE",
	"FIRST",
	"SECOND",
	"THIRD"
], _e = {
	s: "START",
	e: "END",
	t: "TOP",
	b: "BOTTOM",
	ts: "TOP_START",
	bs: "BOTTOM_START",
	te: "TOP_END",
	be: "BOTTOM_END",
	c: "CENTER"
};
function ve(e) {
	let t = he[e.toLowerCase()];
	if (t === void 0) throw Error("Not a valid cartouche type code: " + e);
	return t;
}
function ye(e) {
	let t = ge[e];
	if (t === void 0) throw Error("Not a valid cartouche part digit: " + e);
	return t;
}
function be(e, t = {}) {
	return new xe(t).parse(e);
}
var xe = class {
	philologyAsSigns;
	lexer;
	source = "";
	token;
	constructor(e = {}) {
		this.philologyAsSigns = e.philologyAsSigns ?? !0;
	}
	parse(e) {
		this.source = e, this.lexer = new se(e), this.lexer.philologyAsSigns = this.philologyAsSigns;
		try {
			return this.advance(), this.parseMdcFile();
		} catch (e) {
			throw e instanceof me ? e : new me("Generic Error: " + e.message, 0, 0, "");
		}
	}
	lineOf(e) {
		let t = 0, n = Math.min(e, this.source.length);
		for (let e = 0; e < n; e++) this.source[e] === "\n" && t++;
		return t;
	}
	error(e) {
		let t = this.lineOf(this.token.position), n = this.token.position, r = this.token.text;
		return new me(`${e} line ${t} char ${n} at token '${r}'`, t, n, r);
	}
	advance() {
		this.token = this.lexer.nextSymbol() ?? {
			code: g.EOF,
			value: null,
			text: "",
			position: this.lexer.position()
		};
	}
	at(e) {
		return this.token.code === e;
	}
	expect(e, t) {
		if (!this.at(e)) throw this.error("expected " + t);
		let n = this.token.value;
		return this.advance(), n;
	}
	atHieroglyphStart() {
		return this.at(g.GRAMMAR) || this.at(g.HIEROGLYPH);
	}
	atCadratStart() {
		return this.atHieroglyphStart() || this.at(g.BEGIN_PHIL) || this.at(g.LPAREN) || this.at(g.BEGIN_CARTOUCHE) || this.at(g.BEGIN_OLD_CARTOUCHE) || this.at(g.QUADRAT) || this.at(g.INSERT) || this.at(g.STACK) || this.at(g.HKERN) || this.at(g.VKERN);
	}
	parseMdcFile() {
		let e = this.parseTopItems();
		if (!this.at(g.EOF)) throw this.error("unexpected or unknown item.");
		return {
			nodeType: "Document",
			topItems: {
				nodeType: "TopItemList",
				items: e
			}
		};
	}
	parseTopItems() {
		let e = [];
		for (;;) {
			this.skipOptSeparator();
			let t, n = this.token.value;
			switch (this.token.code) {
				case g.TOGGLE:
					t = {
						nodeType: "Toggle",
						toggleType: n
					}, this.advance();
					break;
				case g.START_HIEROGLYPHS:
					t = { nodeType: "StartHieroglyphicText" }, this.advance();
					break;
				case g.TEXT: {
					let e = n;
					t = {
						nodeType: "AlphabeticText",
						scriptCode: e.code,
						text: e.text
					}, this.advance();
					break;
				}
				case g.TEXT_SUPER:
					t = {
						nodeType: "Superscript",
						text: n
					}, this.advance();
					break;
				case g.LINE_END:
					this.advance(), t = {
						nodeType: "LineBreak",
						skip: n,
						options: this.parseOptOptionList()
					};
					break;
				case g.PAGE_END:
					this.advance(), t = {
						nodeType: "PageBreak",
						options: this.parseOptOptionList()
					};
					break;
				case g.ABSOLUTE_TAB:
					t = {
						nodeType: "AbsoluteTab",
						stopWidth: n
					}, this.advance();
					break;
				case g.HRULE: {
					let e = n;
					t = {
						nodeType: "HRule",
						lineType: e.type,
						startPos: e.start,
						endPos: e.end
					}, this.advance();
					break;
				}
				case g.ZONE:
					t = this.parseZone();
					break;
				case g.TAB:
					this.advance(), t = {
						nodeType: "Tab",
						options: this.parseOptOptionList()
					};
					break;
				case g.HAPLOGRAPHY:
					t = this.parseRunningAnnotation("HAPLOGRAPHY");
					break;
				case g.LACUNA:
					t = this.parseRunningAnnotation("LACUNA");
					break;
				default: t = this.atCadratStart() ? this.parseCadratWithShading() : null;
			}
			if (t === null) break;
			e.push(t);
		}
		return e;
	}
	parseRunningAnnotation(e) {
		let t = this.token.value;
		return this.advance(), typeof t == "number" ? {
			nodeType: "RunningAnnotation",
			kind: e,
			options: {
				nodeType: "OptionList",
				options: [{
					nodeType: "Option",
					name: "size",
					value: {
						nodeType: "Int",
						value: t
					}
				}]
			}
		} : {
			nodeType: "RunningAnnotation",
			kind: e,
			options: this.parseOptOptionList()
		};
	}
	skipOptSeparator() {
		this.at(g.SEPARATOR) && this.advance();
	}
	parseZone() {
		this.expect(g.ZONE, "zone");
		let e = {
			nodeType: "OptionList",
			options: []
		};
		this.at(g.OPEN_BRACE) && (e = this.parseOptionList()), this.expect(g.LPAREN, "'('");
		let t = this.parseTopItems();
		return this.expect(g.RPAREN, "')'"), {
			nodeType: "Zone",
			options: e,
			list: {
				nodeType: "TopItemList",
				items: t
			}
		};
	}
	parseOptOptionList() {
		return this.at(g.OPEN_BRACE) ? this.parseOptionList() : {
			nodeType: "OptionList",
			options: []
		};
	}
	parseOptionList() {
		this.expect(g.OPEN_BRACE, "'['");
		let e = [];
		for (;;) {
			let t = this.expect(g.IDENTIFIER, "option name");
			if (this.at(g.EQUAL)) {
				if (this.advance(), this.at(g.IDENTIFIER)) e.push({
					nodeType: "Option",
					name: t,
					value: {
						nodeType: "Text",
						value: this.token.value
					}
				});
				else if (this.at(g.INTEGER)) e.push({
					nodeType: "Option",
					name: t,
					value: {
						nodeType: "Int",
						value: this.token.value
					}
				});
				else throw this.error("expected option value");
				this.advance();
			} else e.push({
				nodeType: "Option",
				name: t,
				value: { nodeType: "Flag" }
			});
			if (!this.at(g.COMMA)) break;
			this.advance();
		}
		return this.expect(g.CLOSE_BRACE, "']'"), {
			nodeType: "OptionList",
			options: e
		};
	}
	parseCadratWithShading() {
		let e = {
			nodeType: "Cadrat",
			hBoxes: [],
			shading: 0,
			options: null
		};
		return this.parseCadrat(e), this.at(g.SHADING) && (e.shading = Se(this.token.value), this.advance()), e;
	}
	parseCadrat(e) {
		this.at(g.QUADRAT) ? (this.advance(), this.at(g.OPEN_BRACE) && (e.options = this.parseOptionList()), this.expect(g.LPAREN, "'('"), this.parseVerticalStack(e), this.expect(g.RPAREN, "')'")) : this.parseVerticalStack(e);
	}
	parseVerticalStack(e) {
		for (e.hBoxes.push(this.parseHorizontalList()); this.at(g.COLON);) this.advance(), e.hBoxes.push(this.parseHorizontalList());
	}
	parseHorizontalList() {
		let e = [this.parseHorizontalListElement()];
		for (; this.at(g.STAR);) this.advance(), e.push(this.parseHorizontalListElement());
		return {
			nodeType: "HBox",
			elements: e
		};
	}
	parseHorizontalListElement() {
		if (this.at(g.BEGIN_CARTOUCHE) || this.at(g.BEGIN_OLD_CARTOUCHE)) return this.parseCartouche();
		let e;
		if (this.atHieroglyphStart()) {
			let t = this.parseHieroglyph();
			if (this.at(g.LIG_AFTER)) return this.advance(), {
				nodeType: "ComplexLigature",
				beforeGroup: null,
				hieroglyph: t,
				afterGroup: this.parseInnerGroup()
			};
			e = this.continueInnerGroup(t);
		} else e = this.parseInnerGroup();
		if (this.at(g.LIG_BEFORE)) {
			this.advance();
			let t = this.parseHieroglyph(), n = null;
			return this.at(g.LIG_AFTER) && (this.advance(), n = this.parseInnerGroup()), {
				nodeType: "ComplexLigature",
				beforeGroup: e,
				hieroglyph: t,
				afterGroup: n
			};
		}
		return e;
	}
	parseInnerGroup() {
		if (this.atHieroglyphStart()) return this.continueInnerGroup(this.parseHieroglyph());
		if (this.at(g.BEGIN_PHIL)) return this.parsePhilology();
		if (this.at(g.LPAREN)) return this.parseSubgroup();
		if (this.at(g.INSERT)) return this.parseInsert();
		if (this.at(g.STACK)) return this.parseStack();
		if (this.at(g.HKERN) || this.at(g.VKERN)) return this.parseKerning();
		throw this.error("unexpected or unknown item.");
	}
	parseInsert() {
		this.expect(g.INSERT, "insert");
		let n = this.parseOptionList(), i = e(n, "dir", null);
		if (i === null) throw this.error("insert: missing 'dir' option");
		let a = _e[i];
		if (a === void 0) throw this.error("insert: unknown 'dir' option value: " + i);
		let o = t(n, "target", 1);
		if (o !== 1 && o !== 2) throw this.error("insert: 'target' option should be 1 or 2, not " + o);
		this.expect(g.LPAREN, "'('");
		let s = this.parseBasicItems();
		this.expect(g.COMMA, "','");
		let c = this.parseBasicItems();
		return this.expect(g.RPAREN, "')'"), {
			nodeType: "Insert",
			direction: a,
			target: o,
			options: r(r(n, "dir"), "target"),
			firstItems: s,
			secondItems: c
		};
	}
	parseStack() {
		this.expect(g.STACK, "stack"), this.expect(g.LPAREN, "'('");
		let e = this.parseBasicItems();
		this.expect(g.COMMA, "','");
		let t = this.parseBasicItems();
		return this.expect(g.RPAREN, "')'"), {
			nodeType: "Stack",
			firstItems: e,
			secondItems: t
		};
	}
	parseKerning() {
		let e = this.at(g.HKERN) ? "HORIZONTAL" : "VERTICAL";
		return this.advance(), {
			nodeType: "Kerning",
			axis: e,
			options: this.at(g.OPEN_BRACE) ? this.parseOptionList() : {
				nodeType: "OptionList",
				options: []
			}
		};
	}
	continueInnerGroup(e) {
		switch (this.token.code) {
			case g.AMP:
			case g.DOUBLE_AMP: {
				let t = this.token.code, n = [e];
				for (; this.at(t);) this.advance(), n.push(this.parseHieroglyph());
				return t === g.AMP ? {
					nodeType: "Ligature",
					hieroglyphs: n
				} : {
					nodeType: "AbsoluteGroup",
					hieroglyphs: n
				};
			}
			case g.OVERWRITE: return this.advance(), {
				nodeType: "Overwrite",
				first: e,
				second: this.parseHieroglyph()
			};
			default: return e;
		}
	}
	parsePhilology() {
		let e = this.expect(g.BEGIN_PHIL, "philology start"), t = this.parseBasicItems();
		return {
			nodeType: "Philology",
			openingKind: e,
			closingKind: this.expect(g.END_PHIL, "philology end"),
			content: t
		};
	}
	parseSubgroup() {
		this.expect(g.LPAREN, "'('");
		let e = this.parseBasicItems();
		return this.expect(g.RPAREN, "')'"), {
			nodeType: "SubCadrat",
			content: e
		};
	}
	parseCartouche() {
		if (this.at(g.BEGIN_CARTOUCHE)) {
			let e = this.token.value;
			this.advance();
			let t = this.parseBasicItems(), n = this.expect(g.END_CARTOUCHE, "end of cartouche");
			return this.parseModifiers(), {
				nodeType: "Cartouche",
				type: ve(e.type),
				startPart: ye(e.part),
				endPart: ye(n.part),
				content: t
			};
		}
		let e = this.expect(g.BEGIN_OLD_CARTOUCHE, "cartouche"), t = this.parseBasicItems();
		this.expect(g.END_CARTOUCHE, "end of cartouche");
		let n, r;
		switch (e.part.toLowerCase()) {
			case "b":
				n = "FIRST", r = "NONE";
				break;
			case "m":
				n = "NONE", r = "NONE";
				break;
			case "e":
				n = "NONE", r = "SECOND";
				break;
			default: n = "FIRST", r = "SECOND";
		}
		return {
			nodeType: "Cartouche",
			type: ve(e.code),
			startPart: n,
			endPart: r,
			content: t
		};
	}
	parseBasicItems() {
		let e = [];
		for (;;) if (this.skipOptSeparator(), this.at(g.TEXT)) {
			let t = this.token.value;
			e.push({
				nodeType: "AlphabeticText",
				scriptCode: t.code,
				text: t.text
			}), this.advance();
		} else if (this.at(g.START_HIEROGLYPHS)) e.push({ nodeType: "StartHieroglyphicText" }), this.advance();
		else if (this.at(g.TOGGLE)) e.push({
			nodeType: "Toggle",
			toggleType: this.token.value
		}), this.advance();
		else if (this.atCadratStart()) e.push(this.parseCadratWithShading());
		else break;
		return {
			nodeType: "BasicItemList",
			items: e
		};
	}
	parseHieroglyph() {
		let e = !1;
		this.at(g.GRAMMAR) && (e = !0, this.advance());
		let t = this.expect(g.HIEROGLYPH, "sign code"), n = this.parseModifiers(), r = 0, i = 0, a = 100;
		this.at(g.DOUBLE_LEFT_CURLY) && (this.advance(), r = this.expect(g.INTEGER, "integer"), this.expect(g.COMMA, "','"), i = this.expect(g.INTEGER, "integer"), this.expect(g.COMMA, "','"), a = this.expect(g.INTEGER, "integer"), this.expect(g.DOUBLE_RIGHT_CURLY, "'}}'"));
		let o = "NONE";
		return this.at(g.WORD_END) ? (o = "WORD_END", this.advance()) : this.at(g.SENTENCE_END) && (o = "SENTENCE_END", this.advance()), {
			nodeType: "Hieroglyph",
			isGrammar: e,
			type: t.subtype,
			code: t.text,
			modifiers: n,
			endingCode: o,
			x: r,
			y: i,
			scale: a
		};
	}
	parseModifiers() {
		let e = [];
		for (; this.at(g.MODIFIER);) {
			let t = this.token.value;
			e.push({
				nodeType: "Modifier",
				name: t.name,
				value: t.value
			}), this.advance();
		}
		return {
			nodeType: "ModifierList",
			modifiers: e
		};
	}
};
function Se(e) {
	let t = 0;
	for (let n of e) switch (n) {
		case "1":
			t |= 1;
			break;
		case "2":
			t |= 2;
			break;
		case "3":
			t |= 4;
			break;
		case "4": t |= 8;
	}
	return t;
}
// packages/core/src/model/constants.ts
var x = {
	HALFSPACE: 1,
	FULLSPACE: 2,
	REDPOINT: 3,
	BLACKPOINT: 4,
	FULLSHADE: 5,
	VERTICALSHADE: 6,
	HORIZONTALSHADE: 7,
	QUATERSHADE: 8,
	MDCCODE: 9,
	SMALLTEXT: 10,
	ERASEDSIGNS: 50,
	EDITORADDITION: 51,
	EDITORSUPERFLUOUS: 52,
	PREVIOUSLYREADABLE: 53,
	SCRIBEADDITION: 54,
	MINORADDITION: 55,
	DUBIOUS: 56,
	BEGINERASE: 100,
	ENDERASE: 101,
	BEGINEDITORADDITION: 102,
	ENDEDITORADDITION: 103,
	BEGINEDITORSUPERFLUOUS: 104,
	ENDEDITORSUPERFLUOUS: 105,
	BEGINPREVIOUSLYREADABLE: 106,
	ENDPREVIOUSLYREADABLE: 107,
	BEGINSCRIBEADDITION: 108,
	ENDSCRIBEADDITION: 109,
	BEGINMINORADDITION: 110,
	ENDMINORADDITION: 111,
	BEGINDUBIOUS: 112,
	ENDDUBIOUS: 113
}, S = {
	NONE: 0,
	TOP_START: 1,
	TOP_END: 2,
	BOTTOM_START: 4,
	BOTTOM_END: 8,
	FULL: 15
};
function Ce(e, t) {
	if (t === S.NONE) return "";
	let n = e;
	return t & S.TOP_START && (n += "1"), t & S.TOP_END && (n += "2"), t & S.BOTTOM_START && (n += "3"), t & S.BOTTOM_END && (n += "4"), n;
}
var we = {
	CARTOUCHE: "c",
	SEREKH: "s",
	HWT: "h",
	CASTLE: "f",
	CIRCULAR_ENCLOSURE: "g"
};
function Te(e) {
	return we[e];
}
function Ee(e) {
	let t = e.toLowerCase();
	for (let [e, n] of Object.entries(we)) if (n === t) return e;
	throw Error("Not a valid cartouche type code: " + e);
}
var De = {
	l: "LATIN",
	b: "BOLD",
	i: "ITALIC",
	t: "TRANSLITERATION",
	c: "COPTIC",
	g: "GREEK",
	h: "HEBREW",
	r: "CYRILLIC"
};
function Oe(e) {
	return De[e] ?? "OTHER";
}
var ke = {
	[x.HALFSPACE]: ".",
	[x.FULLSPACE]: "..",
	[x.REDPOINT]: "o",
	[x.BLACKPOINT]: "O",
	[x.FULLSHADE]: "//",
	[x.VERTICALSHADE]: "v/",
	[x.HORIZONTALSHADE]: "h/",
	[x.QUATERSHADE]: "/",
	[x.BEGINERASE]: "[[",
	[x.ENDERASE]: "]]",
	[x.BEGINEDITORADDITION]: "[&",
	[x.ENDEDITORADDITION]: "&]",
	[x.BEGINMINORADDITION]: "[(",
	[x.ENDMINORADDITION]: ")]",
	[x.BEGINDUBIOUS]: "[?",
	[x.ENDDUBIOUS]: "?]",
	[x.BEGINEDITORSUPERFLUOUS]: "[{",
	[x.ENDEDITORSUPERFLUOUS]: "}]",
	[x.BEGINPREVIOUSLYREADABLE]: "[\"",
	[x.ENDPREVIOUSLYREADABLE]: "\"]",
	[x.BEGINSCRIBEADDITION]: "['",
	[x.ENDSCRIBEADDITION]: "']",
	[x.SMALLTEXT]: "\"\""
}, Ae = new Map(Object.entries(ke).map(([e, t]) => [t, Number(e)]));
function je(e) {
	return ke[e];
}
function Me(e) {
	return Ae.get(e) ?? -1;
}
function Ne(e) {
	return {
		[x.ERASEDSIGNS]: "[[",
		[x.EDITORADDITION]: "[&",
		[x.EDITORSUPERFLUOUS]: "[{",
		[x.PREVIOUSLYREADABLE]: "[\"",
		[x.SCRIBEADDITION]: "['"
	}[e];
}
function Pe(e) {
	return {
		[x.ERASEDSIGNS]: "]]",
		[x.EDITORADDITION]: "&]",
		[x.EDITORSUPERFLUOUS]: "}]",
		[x.PREVIOUSLYREADABLE]: "\"]",
		[x.SCRIBEADDITION]: "']"
	}[e];
}
var Fe = {
	START: "s",
	END: "e",
	TOP: "t",
	BOTTOM: "b",
	TOP_START: "ts",
	BOTTOM_START: "bs",
	TOP_END: "te",
	BOTTOM_END: "be",
	CENTER: "c"
};
function Ie(e) {
	return e !== "TOP" && e !== "BOTTOM" && e !== "CENTER";
}
function Le(e) {
	return e !== "START" && e !== "END" && e !== "CENTER";
}
function Re(e) {
	return e === "START" || e === "TOP_START" || e === "BOTTOM_START";
}
function ze(e) {
	return e === "TOP" || e === "TOP_START" || e === "TOP_END";
}
var Be = {
	START: "start",
	END: "end",
	CENTER: "center",
	JUSTIFY: "justify"
};
function Ve(e) {
	for (let [t, n] of Object.entries(Be)) if (n === e) return t;
	return "START";
}
var He = {
	HAPLOGRAPHY: "haplography",
	LACUNA: "lacuna"
}, Ue = {
	HORIZONTAL: "hkern",
	VERTICAL: "vkern"
}, C = class {
	visitDefault(e) {}
	visitHieroglyphicText(e) {
		this.visitDefault(e);
	}
	visitCadrat(e) {
		this.visitDefault(e);
	}
	visitHBox(e) {
		this.visitDefault(e);
	}
	visitHieroglyph(e) {
		this.visitDefault(e);
	}
	visitModifiersList(e) {
		this.visitDefault(e);
	}
	visitModifier(e) {
		this.visitDefault(e);
	}
	visitLigature(e) {
		this.visitDefault(e);
	}
	visitAbsoluteGroup(e) {
		this.visitDefault(e);
	}
	visitOverwrite(e) {
		this.visitDefault(e);
	}
	visitInsert(e) {
		this.visitDefault(e);
	}
	visitStack(e) {
		this.visitDefault(e);
	}
	visitKerning(e) {
		this.visitDefault(e);
	}
	visitComplexLigature(e) {
		this.visitDefault(e);
	}
	visitSubCadrat(e) {
		this.visitDefault(e);
	}
	visitBasicItemList(e) {
		this.visitDefault(e);
	}
	visitCartouche(e) {
		this.visitDefault(e);
	}
	visitPhilology(e) {
		this.visitDefault(e);
	}
	visitAlphabeticCharacter(e) {
		this.visitDefault(e);
	}
	visitComment(e) {
		this.visitDefault(e);
	}
	visitSuperscript(e) {
		this.visitDefault(e);
	}
	visitLineBreak(e) {
		this.visitDefault(e);
	}
	visitPageBreak(e) {
		this.visitDefault(e);
	}
	visitAbsoluteTab(e) {
		this.visitDefault(e);
	}
	visitTab(e) {
		this.visitDefault(e);
	}
	visitHRule(e) {
		this.visitDefault(e);
	}
	visitRunningAnnotation(e) {
		this.visitDefault(e);
	}
	visitZone(e) {
		this.visitDefault(e);
	}
	visitZoneContent(e) {
		this.visitDefault(e);
	}
}, w = class {
	_children = [];
	_parent = null;
	updatesEnabled = !0;
	get parent() {
		return this._parent;
	}
	get children() {
		return this._children;
	}
	getChildAt(e) {
		let t = this._children[e];
		if (t === void 0) throw RangeError(`no child ${e} in ${this.constructor.name}`);
		return t;
	}
	get numberOfChildren() {
		return this._children.length;
	}
	get nextSibling() {
		if (this._parent === null) return null;
		let e = this._parent._children;
		return e[e.indexOf(this) + 1] ?? null;
	}
	get previousSibling() {
		if (this._parent === null) return null;
		let e = this._parent._children;
		return e[e.indexOf(this) - 1] ?? null;
	}
	indexInParent() {
		return this._parent === null ? -1 : this._parent._children.indexOf(this);
	}
	addChild(e) {
		this.addChildAt(this._children.length, e);
	}
	addChildAt(e, t) {
		t.detach(), t._parent = this, this._children.splice(e, 0, t), this.notify({
			kind: "insertion",
			element: this,
			index: e,
			children: [t]
		});
	}
	removeChildAt(e) {
		if (e < 0 || e >= this._children.length) return;
		let [t] = this._children.splice(e, 1);
		return t._parent = null, this.notify({
			kind: "deletion",
			element: this,
			start: e,
			end: e + 1
		}), t;
	}
	removeChild(e) {
		this.removeChildAt(this._children.indexOf(e));
	}
	removeChildren(e, t) {
		let n = this._children.splice(e, t - e);
		for (let e of n) e._parent = null;
		return this.notify({
			kind: "deletion",
			element: this,
			start: e,
			end: t
		}), n;
	}
	setChildAt(e, t) {
		t.detach();
		let n = this._children[e];
		n !== void 0 && (n._parent = null), t._parent = this, this._children[e] = t, this.notify({
			kind: "replacement",
			element: this,
			index: e
		});
	}
	clearChildren() {
		for (let e of this._children) e._parent = null;
		this._children.length = 0, this.notify({
			kind: "modification",
			element: this
		});
	}
	detach() {
		if (this._parent !== null) {
			let e = this._parent._children, t = e.indexOf(this);
			t >= 0 && e.splice(t, 1), this._parent = null;
		}
	}
	copyChildrenTo(e) {
		for (let t of this._children) e.addChild(t.deepCopy());
	}
	notifyModification() {
		this.notify({
			kind: "modification",
			element: this
		});
	}
	disableUpdates() {
		this.updatesEnabled = !1;
	}
	enableUpdates() {
		this.updatesEnabled = !0;
	}
	notify(e) {
		this.updatesEnabled && (this._parent === null ? this.notifyObservers(e) : this._parent.notify({
			kind: "child",
			element: this._parent,
			operation: e
		}));
	}
	notifyObservers(e) {}
	containsOnlyOneSign() {
		return this._children.length === 1 && this._children[0].containsOnlyOneSign();
	}
	getLoneSign() {
		if (!this.containsOnlyOneSign()) throw Error("Wrong call to getLoneSign.");
		return this._children[0].getLoneSign();
	}
	isBreak() {
		return !1;
	}
	followsQuadratDirection() {
		return !0;
	}
}, T = class e {
	isRed;
	isShaded;
	constructor(e = !1, t = !1) {
		this.isRed = e, this.isShaded = t;
	}
	duplicate() {
		return new e(this.isRed, this.isShaded);
	}
	equals(e) {
		return this.isRed === e.isRed && this.isShaded === e.isShaded;
	}
}, E = class extends w {
	state = new T();
	get isRed() {
		return this.state.isRed;
	}
	get isShaded() {
		return this.state.isShaded;
	}
	copyStateTo(e) {
		e.state = this.state.duplicate();
	}
}, We = class extends E {}, Ge = class extends w {}, D = class extends Ge {}, Ke = class e extends w {
	observers = /* @__PURE__ */ new Set();
	constructor(e = []) {
		super();
		for (let t of e) this.addTopItem(t);
	}
	accept(e) {
		return e.visitHieroglyphicText(this);
	}
	get topItems() {
		return this.children;
	}
	getTopItemAt(e) {
		return this.getChildAt(e);
	}
	addTopItem(e) {
		this.addChild(e);
	}
	addTopItemAt(e, t) {
		this.addChildAt(e, t);
	}
	addAll(e) {
		for (let t of e) this.addChild(t);
	}
	insertItemsAt(e, t) {
		t.forEach((t, n) => this.addChildAt(e + n, t));
	}
	removeItems(e, t) {
		return this.removeChildren(e, t);
	}
	removeTopItem(e) {
		this.removeChildAt(e);
	}
	deepCopy() {
		let t = new e();
		return this.copyChildrenTo(t), t;
	}
	addObserver(e) {
		this.observers.add(e);
	}
	deleteObserver(e) {
		this.observers.delete(e);
	}
	notifyObservers(e) {
		for (let t of this.observers) t(e);
	}
	getCodes() {
		let e = /* @__PURE__ */ new Set(), t = (n) => {
			n instanceof Ze && n.type === x.MDCCODE && e.add(n.code);
			for (let e of n.children) t(e);
		};
		return t(this), [...e];
	}
}, qe = class e extends We {
	shading = S.NONE;
	constructor(e = []) {
		super();
		for (let t of e) this.addHBox(t);
	}
	accept(e) {
		return e.visitCadrat(this);
	}
	get hBoxes() {
		return this.children;
	}
	getHBox(e) {
		return this.getChildAt(e);
	}
	get numberOfHBoxes() {
		return this.numberOfChildren;
	}
	addHBox(e) {
		this.addChild(e);
	}
	addHBoxAt(e, t) {
		this.addChildAt(e, t);
	}
	removeHBox(e) {
		this.removeChild(e);
	}
	setShading(e) {
		this.shading = e, this.notifyModification();
	}
	uselessSubCadratContent() {
		if (this.numberOfHBoxes !== 1 || this.getHBox(0).numberOfChildren !== 1) return;
		let t = this.getHBox(0).getChildAt(0);
		if (!(t instanceof O)) return;
		let n = t.basicItemList;
		if (n.numberOfChildren !== 1) return;
		let r = n.getChildAt(0);
		if (!(r instanceof e) || this.shading !== S.NONE && r.shading !== S.NONE && this.shading !== r.shading) return;
		let i = r.deepCopy();
		return r.shading === S.NONE && i.setShading(this.shading), i.uselessSubCadratContent() ?? i;
	}
	withoutUselessSubCadrats() {
		let t = this.uselessSubCadratContent() ?? this, n = t !== this, r = new e();
		r.shading = t.shading, t.copyStateTo(r);
		for (let i of t.hBoxes) {
			let t = [];
			for (let a of i.elements) {
				let o = e.flattenableContent(a);
				if (o) {
					if (i.numberOfChildren === 1) {
						n = !0;
						for (let e of o.hBoxes) r.addHBox(e.deepCopy());
						t = null;
						break;
					}
					if (o.numberOfHBoxes === 1) {
						n = !0;
						for (let e of o.getHBox(0).elements) t.push(e.deepCopy());
						continue;
					}
				}
				t.push(a.deepCopy());
			}
			t && r.addHBox(new Je(t));
		}
		return n ? r : void 0;
	}
	static flattenableContent(t) {
		if (!(t instanceof O)) return;
		let n = t.basicItemList;
		if (n.numberOfChildren !== 1) return;
		let r = n.getChildAt(0);
		if (r instanceof e && r.shading === S.NONE && !r.containsKerning()) return r.withoutUselessSubCadrats() ?? r;
	}
	isShadedPart(e) {
		return (this.shading & e) !== 0;
	}
	isWide() {
		return this.hBoxes.some((e) => e.isWide());
	}
	getKerningAxis() {
		let e;
		for (let t of this.hBoxes) if (e = t.getKerningAxis(), e === void 0) return;
		return e;
	}
	containsKerning() {
		return this.hBoxes.some((e) => e.containsKerning());
	}
	isEmbedded() {
		for (let e = this.parent; e !== null; e = e.parent) if (e instanceof O) return !0;
		return !1;
	}
	deepCopy() {
		let t = new e();
		return t.shading = this.shading, this.copyChildrenTo(t), this.copyStateTo(t), t;
	}
}, Je = class e extends w {
	constructor(e = []) {
		super();
		for (let t of e) this.addHorizontalListElement(t);
	}
	accept(e) {
		return e.visitHBox(this);
	}
	get elements() {
		return this.children;
	}
	getElementAt(e) {
		return this.getChildAt(e);
	}
	addHorizontalListElement(e) {
		this.addChild(e);
	}
	addHorizontalListElementAt(e, t) {
		this.addChildAt(e, t);
	}
	removeHorizontalListElement(e) {
		this.removeChild(e);
	}
	isWide() {
		let e = this.numberOfChildren === 1 ? this.getChildAt(0) : null;
		return e instanceof Ze && e.isWide();
	}
	getKerningAxis() {
		let e;
		for (let t of this.elements) {
			if (!(t instanceof rt)) return;
			e = t.axis;
		}
		return e;
	}
	containsKerning() {
		return this.elements.some((e) => e instanceof rt);
	}
	deepCopy() {
		let t = new e();
		return this.copyChildrenTo(t), t;
	}
}, Ye = class e extends w {
	name;
	value;
	constructor(e, t) {
		super(), this.name = e, this.value = t;
	}
	accept(e) {
		return e.visitModifier(this);
	}
	deepCopy() {
		return new e(this.name, this.value);
	}
	toString() {
		return "\\" + this.name + (this.value ?? "");
	}
}, Xe = class e extends w {
	angle = 0;
	reversed = !1;
	scale = 100;
	accept(e) {
		return e.visitModifiersList(this);
	}
	get modifiers() {
		return this.children;
	}
	static arity(e) {
		return e.value === null ? 0 : 1;
	}
	getModifierFrom(t, n) {
		return this.modifiers.find((r) => r.name === t && (n === -1 || e.arity(r) === n));
	}
	addAux(t) {
		let n = this.getModifierFrom(t.name, e.arity(t));
		n === void 0 ? this.addChild(t) : e.arity(t) === 1 && (n.value = t.value, this.notifyModification());
	}
	includeModifier(e) {
		if (e.name === "") e.value === null ? this.reversed = !0 : this.setScale(e.value);
		else if (e.value !== null) switch (e.name) {
			case "r":
				this.angle = (360 - e.value * 90) % 360;
				break;
			case "t":
				this.angle = (360 - e.value * 90) % 360, this.reversed = !0;
				break;
			case "R":
				this.angle = e.value % 360, this.angle < 0 && (this.angle += 360);
				break;
			case "s": {
				let t = 100;
				for (let n = 0; n < e.value; n++) t /= 1.4142136;
				this.setScale(Math.trunc(t));
				break;
			}
			default: this.addAux(e);
		}
		else this.addAux(e);
	}
	removeModifier(t) {
		if (t.name === "") t.value === null ? this.reversed = !1 : this.setScale(100);
		else if (t.value !== null && [
			"r",
			"t",
			"R"
		].includes(t.name)) this.angle = 0, t.name === "t" && (this.reversed = !1);
		else {
			let n = this.getModifierFrom(t.name, e.arity(t));
			n && this.removeChild(n);
		}
	}
	getBoolean(e) {
		return e === "" ? this.reversed : this.getModifierFrom(e, 0) !== void 0;
	}
	setBoolean(e, t) {
		t ? this.includeModifier(new Ye(e, null)) : this.removeModifier(new Ye(e, null));
	}
	hasInteger(e) {
		return this.getModifierFrom(e, 1) !== void 0;
	}
	getIntegerWithDefault(e, t) {
		return this.getModifierFrom(e, 1)?.value ?? t;
	}
	setInteger(e, t) {
		this.includeModifier(new Ye(e, t));
	}
	unsetInteger(e) {
		let t = this.getModifierFrom(e, 1);
		t && this.removeChild(t);
	}
	setScale(e) {
		this.scale = e, this.notifyModification();
	}
	setAngle(e) {
		this.angle = e % 360, this.notifyModification();
	}
	setReversed(e) {
		this.reversed = e, this.notifyModification();
	}
	deepCopy() {
		let t = new e();
		return t.angle = this.angle, t.reversed = this.reversed, t.scale = this.scale, this.copyChildrenTo(t), t;
	}
}, Ze = class e extends D {
	code = "A1";
	type = x.MDCCODE;
	grammar = !1;
	endingCode = "NONE";
	x = 0;
	y = 0;
	constructor(e, t = new Xe()) {
		super(), this.addChild(t), this.setCode(e);
	}
	accept(e) {
		return e.visitHieroglyph(this);
	}
	get modifiers() {
		return this.getChildAt(0);
	}
	setModifiers(e) {
		this.setChildAt(0, e), this.notifyModification();
	}
	setCode(e) {
		e.startsWith("J") ? e = "Aa" + e.substring(1) : e === "Ff2" ? e = "V49A" : e === "`" && (e = "Ff1"), this.code = e;
		let t = Me(e);
		this.type = t === -1 ? x.MDCCODE : t, this.notifyModification();
	}
	setType(e) {
		this.type = e, this.notifyModification();
	}
	setGrammar(e) {
		this.grammar = e, this.notifyModification();
	}
	setEndingCode(e) {
		this.endingCode = e, this.notifyModification();
	}
	setExplicitPosition(e, t, n) {
		this.x = e, this.y = t, this.modifiers.setScale(n);
	}
	get angle() {
		return this.modifiers.angle;
	}
	get relativeSize() {
		return this.modifiers.scale;
	}
	get isReversed() {
		return this.modifiers.reversed;
	}
	isWide() {
		return this.modifiers.getBoolean("l");
	}
	isShadingSign() {
		return this.type === x.HORIZONTALSHADE || this.type === x.VERTICALSHADE || this.type === x.FULLSHADE || this.type === x.QUATERSHADE;
	}
	getSmallText() {
		if (this.type !== x.SMALLTEXT) throw Error("Incorrect call");
		return this.code.substring(this.code.indexOf("\"") + 1, this.code.length - 1);
	}
	isAloneInQuadrat() {
		let e = this.parent;
		for (; e !== null && !(e instanceof qe);) e = e.parent;
		return e !== null && e.containsOnlyOneSign();
	}
	containsOnlyOneSign() {
		return !0;
	}
	getLoneSign() {
		return this;
	}
	deepCopy() {
		let t = new e(this.code, this.modifiers.deepCopy());
		return t.endingCode = this.endingCode, t.grammar = this.grammar, t.type = this.type, t.x = this.x, t.y = this.y, t;
	}
}, Qe = class e extends D {
	constructor(e = []) {
		super();
		for (let t of e) this.addHieroglyph(t);
	}
	accept(e) {
		return e.visitLigature(this);
	}
	get hieroglyphs() {
		return this.children;
	}
	addHieroglyph(e) {
		this.addChild(e);
	}
	containsOnlyOneSign() {
		return !1;
	}
	deepCopy() {
		let t = new e();
		return this.copyChildrenTo(t), t;
	}
}, $e = class e extends D {
	constructor(e = []) {
		super();
		for (let t of e) this.addHieroglyph(t);
	}
	accept(e) {
		return e.visitAbsoluteGroup(this);
	}
	get hieroglyphs() {
		return this.children;
	}
	addHieroglyph(e) {
		if (e.isShadingSign()) {
			let t = 0;
			for (; t < this.numberOfChildren && this.hieroglyphs[t].isShadingSign();) t++;
			this.addChildAt(t, e);
		} else this.addChild(e);
	}
	containsOnlyOneSign() {
		return this.numberOfChildren === 1;
	}
	compact() {
		if (this.numberOfChildren === 0) return;
		let e = Math.min(...this.hieroglyphs.map((e) => e.x)), t = Math.min(...this.hieroglyphs.map((e) => e.y));
		for (let n of this.hieroglyphs) n.setExplicitPosition(n.x - e, n.y - t, n.relativeSize);
	}
	deepCopy() {
		let t = new e();
		return this.copyChildrenTo(t), t;
	}
}, et = class e extends D {
	constructor(e, t) {
		super(), this.addChild(e), this.addChild(t);
	}
	accept(e) {
		return e.visitOverwrite(this);
	}
	get first() {
		return this.getChildAt(0);
	}
	get second() {
		return this.getChildAt(1);
	}
	containsOnlyOneSign() {
		return !1;
	}
	deepCopy() {
		return new e(this.first.deepCopy(), this.second.deepCopy());
	}
}, tt = class e extends D {
	constructor(e, t) {
		super(), this.addChild(e), this.addChild(t);
	}
	accept(e) {
		return e.visitStack(this);
	}
	get first() {
		return this.getChildAt(0);
	}
	get second() {
		return this.getChildAt(1);
	}
	containsOnlyOneSign() {
		return !1;
	}
	deepCopy() {
		return new e(this.first.deepCopy(), this.second.deepCopy());
	}
}, nt = class e extends D {
	_direction;
	_target;
	_dw = 0;
	_dh = 0;
	constructor(e, t, n, r = 1, i = 0, a = 0) {
		if (super(), r !== 1 && r !== 2) throw Error("insert target must be 1 or 2, not " + r);
		this._direction = e, this._target = r, this._dw = Math.max(0, i), this._dh = Math.max(0, a), this.addChild(t), this.addChild(n);
	}
	accept(e) {
		return e.visitInsert(this);
	}
	get first() {
		return this.getChildAt(0);
	}
	get second() {
		return this.getChildAt(1);
	}
	get main() {
		return this.getChildAt(this._target - 1);
	}
	get inserted() {
		return this.getChildAt(2 - this._target);
	}
	get target() {
		return this._target;
	}
	set target(e) {
		if (e !== 1 && e !== 2) throw Error("insert target must be 1 or 2, not " + e);
		this._target = e, this.notifyModification();
	}
	get direction() {
		return this._direction;
	}
	set direction(e) {
		this._direction = e, this.notifyModification();
	}
	get dw() {
		return this._dw;
	}
	set dw(e) {
		this._dw = Math.max(0, e), this.notifyModification();
	}
	get dh() {
		return this._dh;
	}
	set dh(e) {
		this._dh = Math.max(0, e), this.notifyModification();
	}
	containsOnlyOneSign() {
		return !1;
	}
	deepCopy() {
		return new e(this._direction, this.first.deepCopy(), this.second.deepCopy(), this._target, this._dw, this._dh);
	}
}, rt = class e extends D {
	axis;
	options;
	constructor(e, t = "") {
		super(), this.axis = e, this.options = t;
	}
	accept(e) {
		return e.visitKerning(this);
	}
	deepCopy() {
		return new e(this.axis, this.options);
	}
}, it = class e extends Ge {
	hasBeforeGroup;
	hasAfterGroup;
	constructor(e, t, n) {
		super(), this.hasBeforeGroup = e !== null, this.hasAfterGroup = n !== null, e !== null && this.addChild(e), this.addChild(t), n !== null && this.addChild(n);
	}
	accept(e) {
		return e.visitComplexLigature(this);
	}
	get beforeGroup() {
		return this.hasBeforeGroup ? this.getChildAt(0) : null;
	}
	get hieroglyph() {
		return this.getChildAt(+!!this.hasBeforeGroup);
	}
	get afterGroup() {
		return this.hasAfterGroup ? this.getChildAt(this.hasBeforeGroup ? 2 : 1) : null;
	}
	containsOnlyOneSign() {
		return !1;
	}
	deepCopy() {
		return new e(this.beforeGroup?.deepCopy() ?? null, this.hieroglyph.deepCopy(), this.afterGroup?.deepCopy() ?? null);
	}
}, at = class e extends w {
	constructor(e = []) {
		super();
		for (let t of e) this.addBasicItem(t);
	}
	accept(e) {
		return e.visitBasicItemList(this);
	}
	get items() {
		return this.children;
	}
	addBasicItem(e) {
		this.addChild(e);
	}
	insertItemsAt(e, t) {
		t.forEach((t, n) => this.addChildAt(e + n, t));
	}
	removeItems(e, t) {
		return this.removeChildren(e, t);
	}
	deepCopy() {
		let t = new e();
		return this.copyChildrenTo(t), t;
	}
}, O = class e extends D {
	constructor(e = new at()) {
		super(), this.addChild(e);
	}
	accept(e) {
		return e.visitSubCadrat(this);
	}
	get basicItemList() {
		return this.getChildAt(0);
	}
	deepCopy() {
		return new e(this.basicItemList.deepCopy());
	}
}, ot = class e extends D {
	type;
	startPart;
	endPart;
	constructor(e, t, n, r = new at()) {
		super(), this.type = e, this.startPart = t, this.endPart = n, this.addChild(r);
	}
	accept(e) {
		return e.visitCartouche(this);
	}
	get basicItemList() {
		return this.getChildAt(0);
	}
	containsOnlyOneSign() {
		return !1;
	}
	deepCopy() {
		return new e(this.type, this.startPart, this.endPart, this.basicItemList.deepCopy());
	}
}, st = class e extends D {
	type;
	constructor(e, t = new at()) {
		super(), this.type = e, this.addChild(t);
	}
	accept(e) {
		return e.visitPhilology(this);
	}
	get basicItemList() {
		return this.getChildAt(0);
	}
	containsOnlyOneSign() {
		return !1;
	}
	deepCopy() {
		return new e(this.type, this.basicItemList.deepCopy());
	}
};
function ct(e) {
	return e.replaceAll("!", "^h").replaceAll("@", "^H").replaceAll("#", "^x").replaceAll("£", "^X").replaceAll("%", "^s").replaceAll("&", "^t").replaceAll("ß", "^T").replaceAll("*", "^T").replaceAll("\"", "^d").replaceAll("c", "s");
}
var k = class e extends We {
	mdcScriptCode;
	codePoint;
	script;
	uppercase;
	constructor(e, t, n = !1) {
		super(), this.mdcScriptCode = e, this.codePoint = t, this.script = Oe(e), this.uppercase = n && this.script === "TRANSLITERATION";
	}
	static fromMdcText(t, n) {
		let r = [], i = Oe(t) === "TRANSLITERATION";
		i && (n = ct(n));
		let a = !1;
		for (let o of n) {
			let n = o.codePointAt(0);
			i && o === "^" ? a = !0 : ((o === "\n" || o === "\r" || o === "	") && (n = 32), r.push(new e(t, n, a)), a = !1);
		}
		return r;
	}
	accept(e) {
		return e.visitAlphabeticCharacter(this);
	}
	get mdcText() {
		let e = String.fromCodePoint(this.codePoint);
		return this.uppercase ? "^" + e : e;
	}
	isSameScriptAs(e) {
		return this.mdcScriptCode === e.mdcScriptCode;
	}
	isSpace() {
		return /\s/u.test(String.fromCodePoint(this.codePoint));
	}
	deepCopy() {
		let t = new e(this.mdcScriptCode, this.codePoint, this.uppercase);
		return this.copyStateTo(t), t;
	}
}, lt = class e extends We {
	text;
	constructor(e) {
		super(), this.text = e;
	}
	accept(e) {
		return e.visitComment(this);
	}
	deepCopy() {
		let t = new e(this.text);
		return this.copyStateTo(t), t;
	}
}, ut = class e extends E {
	text;
	constructor(e) {
		super(), this.text = e;
	}
	accept(e) {
		return e.visitSuperscript(this);
	}
	deepCopy() {
		let t = new e(this.text);
		return this.copyStateTo(t), t;
	}
}, dt = class e extends E {
	spacing;
	alignment;
	constructor(e = 100, t = "START") {
		super(), this.spacing = e, this.alignment = t;
	}
	withAlignment(t) {
		let n = new e(this.spacing, t);
		return this.copyStateTo(n), n;
	}
	accept(e) {
		return e.visitLineBreak(this);
	}
	isBreak() {
		return !0;
	}
	deepCopy() {
		return this.withAlignment(this.alignment);
	}
	followsQuadratDirection() {
		return !1;
	}
}, ft = class e extends E {
	alignment;
	constructor(e = "START") {
		super(), this.alignment = e;
	}
	withAlignment(t) {
		let n = new e(t);
		return this.copyStateTo(n), n;
	}
	accept(e) {
		return e.visitPageBreak(this);
	}
	isBreak() {
		return !0;
	}
	deepCopy() {
		return this.withAlignment(this.alignment);
	}
	followsQuadratDirection() {
		return !1;
	}
}, pt = class e extends E {
	stopPos;
	constructor(e) {
		super(), this.stopPos = e;
	}
	accept(e) {
		return e.visitAbsoluteTab(this);
	}
	deepCopy() {
		let t = new e(this.stopPos);
		return this.copyStateTo(t), t;
	}
	followsQuadratDirection() {
		return !1;
	}
}, mt = 0, A = class e extends E {
	alignment;
	index;
	constructor(e = 0, t = "START") {
		super(), this.alignment = t, this.index = e > 0 ? e : 0;
	}
	static resolveIndex(e, t) {
		return e > t ? e : t + 1;
	}
	get hasExplicitIndex() {
		return this.index !== 0;
	}
	withIndex(t) {
		let n = new e(t, this.alignment);
		return this.copyStateTo(n), n;
	}
	withAlignment(t) {
		let n = new e(this.index, t);
		return this.copyStateTo(n), n;
	}
	accept(e) {
		return e.visitTab(this);
	}
	deepCopy() {
		let t = new e(this.index, this.alignment);
		return this.copyStateTo(t), t;
	}
	followsQuadratDirection() {
		return !1;
	}
}, ht = class e extends E {
	type;
	startPos;
	endPos;
	constructor(e, t, n) {
		super(), this.type = e, this.startPos = t, this.endPos = n;
	}
	startFraction() {
		return St(Math.min(this.startPos, this.endPos)) / 100;
	}
	endFraction() {
		return St(Math.max(this.startPos, this.endPos)) / 100;
	}
	accept(e) {
		return e.visitHRule(this);
	}
	deepCopy() {
		let t = new e(this.type, this.startPos, this.endPos);
		return this.copyStateTo(t), t;
	}
	followsQuadratDirection() {
		return !1;
	}
}, gt = class e extends E {
	kind;
	fill;
	static DEFAULT_PERCENT = 100;
	percent;
	constructor(t, n = e.DEFAULT_PERCENT, r = !1) {
		super(), this.kind = t, this.fill = r, this.percent = n > 0 ? n : e.DEFAULT_PERCENT;
	}
	static filling(t) {
		return new e(t, e.DEFAULT_PERCENT, !0);
	}
	accept(e) {
		return e.visitRunningAnnotation(this);
	}
	deepCopy() {
		let t = new e(this.kind, this.percent, this.fill);
		return this.copyStateTo(t), t;
	}
	followsQuadratDirection() {
		return !1;
	}
}, _t = -1;
function vt(e = {}) {
	let t = (e) => e !== void 0 && e > 0 ? e : -1;
	return {
		settings: e.settings ?? {},
		scale: e.scale !== void 0 && e.scale > 0 && e.scale !== 100 ? e.scale : -1,
		width: t(e.width),
		height: t(e.height),
		tabGap: ((e) => e !== void 0 && e >= 0 ? e : -1)(e.tabGap),
		separator: t(e.separator),
		frame: e.frame ?? !1,
		fill: e.fill ?? !1
	};
}
function yt(e, t) {
	return e.fill && (t ? e.width : e.height) === -1;
}
function bt(e) {
	return e.scale === -1 ? 1 : e.scale / 100;
}
var xt = vt(), j = class e extends E {
	parameters;
	constructor(e = xt, t = new M()) {
		super(), this.parameters = e, this.addChild(t);
	}
	accept(e) {
		return e.visitZone(this);
	}
	get content() {
		return this.getChildAt(0);
	}
	containsOnlyOneSign() {
		return !1;
	}
	deepCopy() {
		let t = new e(this.parameters, this.content.deepCopy());
		return this.copyStateTo(t), t;
	}
	followsQuadratDirection() {
		return !1;
	}
}, M = class e extends w {
	constructor(e = []) {
		super();
		for (let t of e) this.addChild(t);
	}
	accept(e) {
		return e.visitZoneContent(this);
	}
	get topItems() {
		return this.children;
	}
	getTopItemAt(e) {
		return this.getChildAt(e);
	}
	insertItemsAt(e, t) {
		t.forEach((t, n) => this.addChildAt(e + n, t));
	}
	removeItems(e, t) {
		return this.removeChildren(e, t);
	}
	containsOnlyOneSign() {
		return !1;
	}
	deepCopy() {
		let t = new e();
		return this.copyChildrenTo(t), t;
	}
	followsQuadratDirection() {
		return !1;
	}
};
function St(e) {
	return Math.max(0, Math.min(100, e));
}
// packages/core/src/mdcreader/builder.ts
function Ct(e, t = {}) {
	return new kt().buildText(be(e, t).topItems);
}
var wt = {
	CARTOUCHE: "CARTOUCHE",
	SEREKH: "SEREKH",
	HWT: "HWT",
	CASTLE: "CASTLE",
	CIRCULAR_ENCLOSURE: "CIRCULAR_ENCLOSURE"
}, Tt = {
	NONE: 0,
	FIRST: 1,
	SECOND: 2,
	THIRD: 3
}, Et = {
	ERASED_SIGNS: x.ERASEDSIGNS,
	EDITOR_ADDITION: x.EDITORADDITION,
	EDITOR_SUPERFLUOUS: x.EDITORSUPERFLUOUS,
	PREVIOUSLY_READABLE: x.PREVIOUSLYREADABLE,
	SCRIBE_ADDITION: x.SCRIBEADDITION,
	MINOR_ADDITION: x.MINORADDITION,
	DUBIOUS: x.DUBIOUS
}, Dt = {
	MDC_CODE: x.MDCCODE,
	RED_POINT: x.REDPOINT,
	BLACK_POINT: x.BLACKPOINT,
	SMALL_TEXT: x.SMALLTEXT,
	HALF_SPACE: x.HALFSPACE,
	FULL_SPACE: x.FULLSPACE,
	FULL_SHADE: x.FULLSHADE,
	VERTICAL_SHADE: x.VERTICALSHADE,
	QUARTER_SHADE: x.QUATERSHADE,
	HORIZONTAL_SHADE: x.HORIZONTALSHADE
};
function Ot(e) {
	if (typeof e == "string") return Dt[e];
	let t = Et[e.kind];
	return e.begin ? t * 2 : t * 2 + 1;
}
var kt = class {
	currentState = new T();
	buildText(e) {
		return new Ke(this.buildTopItems(e));
	}
	buildTopItems(e) {
		let t = [];
		for (let n of e.items) for (let e of this.buildTopItem(n)) n.nodeType !== "Zone" && (e.state = this.currentState.duplicate()), t.push(e);
		return t;
	}
	buildTopItem(n) {
		switch (n.nodeType) {
			case "Superscript": return [new ut(n.text.replace(/\\(\\|-)/g, "$1"))];
			case "LineBreak": return [new dt(n.skip, At(n.options))];
			case "PageBreak": return [new ft(At(n.options))];
			case "AbsoluteTab": return [new pt(n.stopWidth)];
			case "Tab": return [new A(t(n.options, "n", 0), At(n.options))];
			case "HRule": return [new ht(n.lineType, n.startPos, n.endPos)];
			case "RunningAnnotation": return [e(n.options, "size", "") === "fill" ? gt.filling(n.kind) : new gt(n.kind, t(n.options, "size", gt.DEFAULT_PERCENT))];
			case "Zone": return [new j(jt(n.options), new M(this.buildTopItems(n.list)))];
			default: return this.buildBasicItem(n);
		}
	}
	buildBasicItem(e) {
		switch (e.nodeType) {
			case "Cadrat": {
				let t = new qe(e.hBoxes.map((e) => new Je(e.elements.map((e) => this.buildElement(e)))));
				return t.shading = e.shading, [t.withoutUselessSubCadrats() ?? t];
			}
			case "AlphabeticText": return e.scriptCode === "+" ? [new lt(e.text)] : k.fromMdcText(e.scriptCode, e.text);
			case "Toggle": return this.applyToggle(e.toggleType), [];
			case "StartHieroglyphicText": return [];
		}
	}
	applyToggle(e) {
		let t = this.currentState;
		switch (e) {
			case "BLACK":
				t.isRed = !1;
				break;
			case "BLACK_RED":
				t.isRed = !t.isRed;
				break;
			case "RED":
				t.isRed = !0;
				break;
			case "SHADING_OFF":
				t.isShaded = !1;
				break;
			case "SHADING_ON":
				t.isShaded = !0;
				break;
			case "SHADING_TOGGLE": t.isShaded = !t.isShaded;
		}
	}
	buildBasicItemList(e) {
		let t = new at();
		for (let n of e.items) for (let e of this.buildBasicItem(n)) t.addBasicItem(e);
		return t;
	}
	buildElement(e) {
		return e.nodeType === "ComplexLigature" ? new it(e.beforeGroup === null ? null : this.buildInnerGroup(e.beforeGroup), this.buildHieroglyph(e.hieroglyph), e.afterGroup === null ? null : this.buildInnerGroup(e.afterGroup)) : this.buildInnerGroup(e);
	}
	buildInnerGroup(e) {
		switch (e.nodeType) {
			case "Hieroglyph": return this.buildHieroglyph(e);
			case "Cartouche": return new ot(wt[e.type], Tt[e.startPart], Tt[e.endPart], this.buildBasicItemList(e.content));
			case "Ligature": return new Qe(e.hieroglyphs.map((e) => this.buildHieroglyph(e)));
			case "AbsoluteGroup": return new $e(e.hieroglyphs.map((e) => this.buildHieroglyph(e)));
			case "Overwrite": return new et(this.buildHieroglyph(e.first), this.buildHieroglyph(e.second));
			case "SubCadrat": return new O(this.buildBasicItemList(e.content));
			case "Philology": return new st(Et[e.openingKind], this.buildBasicItemList(e.content));
			case "Insert": return new nt(e.direction, new O(this.buildBasicItemList(e.firstItems)), new O(this.buildBasicItemList(e.secondItems)), e.target, t(e.options, "dw", 0), t(e.options, "dh", 0));
			case "Stack": return new tt(new O(this.buildBasicItemList(e.firstItems)), new O(this.buildBasicItemList(e.secondItems)));
			case "Kerning": return new rt(e.axis, Mt(e.options));
		}
	}
	buildHieroglyph(e) {
		let t = new Ze(e.code, this.buildModifiers(e.modifiers));
		return t.setGrammar(e.isGrammar), t.setType(Ot(e.type)), t.setEndingCode(e.endingCode), (e.x !== 0 || e.y !== 0 || e.scale !== 100) && t.setExplicitPosition(e.x, e.y, e.scale), t;
	}
	buildModifiers(e) {
		let t = new Xe();
		for (let n of e.modifiers) t.includeModifier(new Ye(n.name, n.value));
		return t;
	}
};
function At(t) {
	return Ve(e(t, "align", ""));
}
function jt(e) {
	let r = {}, i = !1;
	for (let t of e.options) {
		if (t.name === "fill" && (i = t.value.nodeType === "Flag" || (d(String(t.value.value)) ?? !1)), t.value.nodeType === "Flag" || !u(t.name)) continue;
		let e = f(t.name, String(t.value.value));
		e !== void 0 && (r[t.name] = e);
	}
	let a = (n) => t(e, n, -1);
	return vt({
		settings: r,
		scale: a("scale"),
		width: a("width"),
		height: a("height"),
		tabGap: a("tabgap"),
		separator: a("separator"),
		frame: n(e, "frame"),
		fill: i
	});
}
function Mt(e) {
	return e.options.map((e) => e.value.nodeType === "Flag" ? e.name : e.name + "=" + e.value.value).join(",");
}
// packages/core/src/writer/writer.ts
function Nt(e, t = {}) {
	let n = new Ft(t.start ?? 0, t.end ?? e.numberOfChildren, t.normalize);
	return e.accept(n), n.out;
}
function Pt(e, t, n) {
	let r = e.children[t];
	if (!(r instanceof k)) return t;
	let i = t + 1;
	for (; i < e.numberOfChildren; i++) {
		let t = e.children[i];
		if (!(t instanceof k) || !t.isSameScriptAs(r) || n && !t.state.equals(r.state)) break;
	}
	return i;
}
var Ft = class {
	startIndex;
	endIndex;
	normalize;
	out = "";
	wantsMinus = !0;
	constructor(e, t, n) {
		this.startIndex = e, this.endIndex = t, this.normalize = n;
	}
	write(e) {
		this.out += e;
	}
	visitElementList(e, t) {
		let n = 0;
		for (; n < e.numberOfChildren;) n > 0 && this.write(t), n = this.writeElementOrRun(e, n, e.numberOfChildren);
	}
	writeElementOrRun(e, t, n) {
		let r = e.getChildAt(t);
		if (r instanceof k) {
			let i = Math.min(Pt(e, t, !0), n), a = "";
			for (let n = t; n < i; n++) a += e.getChildAt(n).mdcText;
			return this.writeTextBlock(r.mdcScriptCode, a), i;
		}
		return r.accept(this), t + 1;
	}
	writeTextBlock(e, t) {
		this.write("+" + e + t.replaceAll("\\", "\\\\").replaceAll("+", "\\+") + "+s");
	}
	visitAlphabeticCharacter(e) {
		this.writeTextBlock(e.mdcScriptCode, e.mdcText);
	}
	visitComment(e) {
		this.writeTextBlock("+", e.text);
	}
	visitBasicItemList(e) {
		this.visitElementList(e, "-");
	}
	visitCadrat(e) {
		e = e.withoutUselessSubCadrats() ?? e, this.visitElementList(e, ":"), this.write(Ce("#", e.shading));
	}
	visitCartouche(e) {
		let t = e.type === "CARTOUCHE" ? "" : Te(e.type), n, r;
		e.startPart === 1 && e.endPart === 2 ? (n = "<" + t.toUpperCase() + "-", r = "->") : (n = "<" + t + e.startPart + "-", r = "-" + t + e.endPart + ">"), this.write(n), e.basicItemList.accept(this), this.write(r);
	}
	visitHBox(e) {
		this.visitElementList(e, "*");
	}
	visitHieroglyph(e) {
		e.grammar && this.write("="), this.write(this.normalize ? this.normalize(e.code) : e.code);
		let t = e.modifiers;
		t.reversed && this.write("\\");
		let n = e.x !== 0 || e.y !== 0;
		!n && t.scale !== 100 && this.write("\\" + t.scale), t.angle !== 0 && this.write("\\R" + t.angle), this.visitModifiersList(t), n && this.write(`{{${e.x},${e.y},${t.scale}}}`), e.endingCode === "WORD_END" ? this.write("_") : e.endingCode === "SENTENCE_END" && this.write("__");
	}
	visitHRule(e) {
		this.write(`{${e.type}${e.startPos},${e.endPos}}`);
	}
	visitLigature(e) {
		this.visitElementList(e, "&");
	}
	visitModifier(e) {
		this.write("\\" + e.name + (e.value ?? ""));
	}
	visitModifiersList(e) {
		for (let t of e.modifiers) this.visitModifier(t);
	}
	visitStack(e) {
		this.write("%stack("), e.first.basicItemList.accept(this), this.write(","), e.second.basicItemList.accept(this), this.write(")");
	}
	visitInsert(e) {
		this.write("%insert[dir=" + Fe[e.direction]), e.target !== 1 && this.write(",target=" + e.target), e.dw !== 0 && this.write(",dw=" + e.dw), e.dh !== 0 && this.write(",dh=" + e.dh), this.write("]("), e.first.basicItemList.accept(this), this.write(","), e.second.basicItemList.accept(this), this.write(")");
	}
	visitKerning(e) {
		this.write("%" + Ue[e.axis]), e.options !== "" && this.write("[" + e.options + "]");
	}
	visitOverwrite(e) {
		e.first.accept(this), this.write("##"), e.second.accept(this);
	}
	visitPhilology(e) {
		this.write("(" + (Ne(e.type) ?? "null") + "-"), this.visitElementList(e, "-"), this.write("-" + (Pe(e.type) ?? "null") + ")");
	}
	visitSubCadrat(e) {
		this.write("("), this.visitElementList(e, "-"), this.write(")");
	}
	visitSuperscript(e) {
		this.write("|" + e.text.replaceAll("\\", "\\\\").replaceAll("-", "\\-") + "-"), this.wantsMinus = !1;
	}
	visitAbsoluteTab(e) {
		this.write("?" + e.stopPos);
	}
	visitTab(e) {
		let t = [];
		e.hasExplicitIndex && t.push("n=" + e.index), e.alignment !== "START" && t.push("align=" + Be[e.alignment]), this.write("%tab"), t.length > 0 && this.write("[" + t.join(",") + "]");
	}
	visitRunningAnnotation(e) {
		this.write(`%${He[e.kind]}[size=${e.fill ? "fill" : e.percent}]`);
	}
	visitHieroglyphicText(e) {
		this.writeSequence(e, this.startIndex, this.endIndex);
	}
	writeSequence(e, t, n) {
		let r = new T(), i = !1, a = t;
		for (; a < n;) {
			let o = e.getTopItemAt(a), s = o.state;
			a > t && this.wantsMinus && this.write("-"), this.wantsMinus = !0, (o instanceof dt || o instanceof ft || o instanceof j) && (s = new T()), i = this.fixToggles(r, s, i), a = this.writeElementOrRun(e, a, n), r = s;
		}
		this.fixToggles(r, new T(), i);
	}
	visitZone(e) {
		let t = e.parameters, n = [];
		for (let [e, r] of h(t.settings)) {
			let t = l(e) === "LENGTH" ? Math.round(r) : r;
			n.push(e + "=" + p(e, t));
		}
		let r = [
			["scale", t.scale],
			["width", t.width],
			["height", t.height],
			["tabgap", t.tabGap],
			["separator", t.separator]
		];
		for (let [e, t] of r) t !== -1 && n.push(e + "=" + t);
		t.frame && n.push("frame"), t.fill && n.push("fill=yes"), this.write("%zone"), n.length > 0 && this.write("[" + n.join(",") + "]"), this.write("("), e.content.accept(this), this.write(")"), this.wantsMinus = !0;
	}
	visitZoneContent(e) {
		this.writeSequence(e, 0, e.numberOfChildren);
	}
	fixToggles(e, t, n) {
		if (t.isRed === e.isRed && t.isShaded === e.isShaded) return n;
		let r = !t.isShaded && e.isShaded, i = t.isShaded && !e.isShaded, a = !t.isRed && e.isRed, o = t.isRed && !e.isRed;
		return r && a ? this.write(n ? "$b-#e-" : "#e-$b-") : r ? e.isRed && n ? (this.write("$b-#e-$r-"), n = !0) : this.write("#e-") : a && (e.isShaded && !n ? (this.write("#e-$b-#b-"), n = !1) : this.write("$b-")), i && (this.write("#b-"), n = !1), o && (this.write("$r-"), n = !0), n;
	}
	visitLineBreak(e) {
		this.write("!"), e.spacing !== 100 && this.write("=" + e.spacing + "%"), this.writeAlignment(e.alignment), this.write("\n"), this.wantsMinus = !1;
	}
	visitPageBreak(e) {
		this.write("!!"), this.writeAlignment(e.alignment), this.write("\n"), this.wantsMinus = !1;
	}
	writeAlignment(e) {
		e !== "START" && this.write("[align=" + Be[e] + "]");
	}
	visitAbsoluteGroup(e) {
		this.visitElementList(e, "**");
	}
	visitComplexLigature(e) {
		e.beforeGroup !== null && (e.beforeGroup.accept(this), this.write("^^^")), e.hieroglyph.accept(this), e.afterGroup !== null && (this.write("&&&"), e.afterGroup.accept(this));
	}
}, It = "sign", Lt = "JSesh_max_embedded_sign_id", Rt = "JSesh_embedded_sign_", zt = "-", Bt = "v0";
function Vt(e) {
	let t = /^sign([1-9][0-9]{0,8})$/.exec(e);
	return t === null ? void 0 : Number(t[1]);
}
function Ht(e) {
	return Vt(e) !== void 0;
}
function Ut(e) {
	let t = /* @__PURE__ */ new Map(), n = 0;
	for (let [r, i] of Object.entries(e)) {
		if (!r.startsWith(Rt)) continue;
		let e = r.substring(20), a = Vt(e), o = i.trim().split(/ +/);
		try {
			if (a === void 0 || o[1] !== "v0" || o.length !== 5) throw Error("malformed");
			let r = {
				code: e,
				description: o[2] === zt ? "" : Yt(o[2]),
				svg: o[3],
				rendering: o[4]
			};
			o[0] !== zt && (r.variantOf = o[0]), t.set(a, r), n = Math.max(n, a);
		} catch {
			console.warn(`Malformed embedded sign ${e} in document header`);
		}
	}
	let r = Number.parseInt(e[Lt] ?? "", 10);
	Number.isFinite(r) && (n = Math.max(n, r));
	let i = [...t.entries()].sort(([e], [t]) => e - t).map(([, e]) => e);
	return {
		maxId: n,
		signs: i
	};
}
function Wt(e) {
	let t = {};
	e.maxId > 0 && (t[Lt] = String(e.maxId));
	for (let n of e.signs) {
		let e = n.description === "" ? zt : Xt(n.description);
		t[Rt + n.code] = `${n.variantOf ?? zt} v0 ${e} ${n.svg} ${n.rendering}`;
	}
	return t;
}
function Gt(e) {
	return It + (e.maxId + 1);
}
function Kt(e) {
	return Jt(e.svg);
}
function qt(e) {
	return JSON.parse(Yt(e.rendering));
}
function Jt(e) {
	let t = atob(e), n = new Uint8Array(t.length);
	for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
	return n;
}
function Yt(e) {
	return new TextDecoder("utf-8", { fatal: !0 }).decode(Jt(e));
}
function Xt(e) {
	let t = "";
	for (let n of new TextEncoder().encode(e)) t += String.fromCharCode(n);
	return btoa(t);
}
// packages/core/src/document/header.ts
var Zt = "++JSesh_";
function Qt(e) {
	let t = +!!e.startsWith("﻿"), n = {};
	for (; e.startsWith(Zt, t);) {
		let r = t;
		for (; r < e.length && e[r] !== "\n" && e[r] !== "\r";) r++;
		let i = e.substring(t, r);
		t = e[r] === "\r" && e[r + 1] === "\n" ? r + 2 : r < e.length ? r + 1 : r;
		let a = i.split(" ");
		n[a[0].substring(2)] = $t(i, a);
	}
	return {
		properties: n,
		body: e.substring(t)
	};
}
function $t(e, t) {
	let n = e.indexOf(" ");
	return n >= 0 && e.endsWith(" +s") && e.length - 3 >= n + 1 ? e.substring(n + 1, e.length - 3) : t.length > 1 ? t[1] : "";
}
function en(e) {
	let t = "++JSesh_Info 2.0 +s\n";
	for (let [n, r] of Object.entries(e)) n !== "JSesh_Info" && (t += `++${n} ${r} +s\n`);
	return t;
}
// packages/core/src/document/preferences.ts
var tn = Object.freeze({
	unit: 18,
	settings: c,
	smallBodyScaleLimit: 12,
	useLinesForShading: !1,
	useUnderlineForRed: !1,
	pageWidth: 0,
	pageHeight: 0,
	marginLeft: 0,
	marginRight: 0,
	marginTop: 0,
	marginBottom: 0,
	pageNumberPosition: "NONE",
	pageTitlePosition: "NONE",
	pageTextsAlternate: !1,
	pageTitle: ""
}), nn = "JSesh_unit", rn = "JSesh_smallbodylimit", an = "JSesh_shading", on = "JSesh_redsigns", sn = {
	layout: "JSesh_page_orientation",
	dir: "JSesh_page_direction",
	quadratheight: "JSesh_max_quadrantHeight",
	quadratwidth: "JSesh_max_quadrant_width",
	signheight: "JSesh_standard_sign_height",
	linegap: "JSesh_line_skip",
	columngap: "JSesh_column_skip",
	quadratgap: "JSesh_small_skip",
	columnquadratgap: "JSesh_line_skip",
	cartouchelinewidth: "JSesh_cartouche_line_width",
	textbaseline: "JSesh_alphabetic_text_baseline",
	fitsigns: "JSesh_fit_lone_signs",
	honourmaxquadratwidth: "JSesh_limit_quadrat_width_in_lines",
	centresmallsigns: "JSesh_small_sign_centered"
}, N = {
	pageWidth: "JSesh_page_width",
	pageHeight: "JSesh_page_height",
	marginLeft: "JSesh_page_margin_left",
	marginRight: "JSesh_page_margin_right",
	marginTop: "JSesh_page_margin_top",
	marginBottom: "JSesh_page_margin_bottom"
}, cn = "JSesh_page_number_position", ln = "JSesh_page_title_position", un = "JSesh_page_texts_alternate", dn = "JSesh_page_title", fn = [
	"NONE",
	"TOP_LEFT",
	"TOP_CENTER",
	"TOP_RIGHT",
	"BOTTOM_LEFT",
	"BOTTOM_CENTER",
	"BOTTOM_RIGHT"
];
function pn(e) {
	return "JSesh_" + e;
}
function mn(e, t) {
	return e.unit * e.settings[t] / 100;
}
function hn(e) {
	let t = !(nn in e), n = xn(t ? e.JSesh_max_quadrantHeight : e[nn], 18), r = {};
	for (let i of o) {
		let a = e[pn(i.name)], o = a === void 0 ? void 0 : f(i.name, a), s = sn[i.name];
		o === void 0 && t && s !== void 0 && (o = vn(i.name, e[s], n)), o === void 0 && i.name === "innerquadratgap" && (o = r.quadratgap), r[i.name] = o ?? c[i.name];
	}
	let i = e[an];
	return {
		unit: n,
		settings: r,
		smallBodyScaleLimit: xn(rn in e ? e[rn] : e.JSesh_small_body_scale_limit, 12),
		useLinesForShading: i === void 0 ? yn(e.JSesh_use_lines_for_shading) === !0 : i.trim() === "lines",
		useUnderlineForRed: e[on]?.trim() === "underline",
		pageWidth: P(e[N.pageWidth], 0),
		pageHeight: P(e[N.pageHeight], 0),
		marginLeft: P(e[N.marginLeft], 0),
		marginRight: P(e[N.marginRight], 0),
		marginTop: P(e[N.marginTop], 0),
		marginBottom: P(e[N.marginBottom], 0),
		pageNumberPosition: bn(e[cn]),
		pageTitlePosition: bn(e[ln]),
		pageTextsAlternate: yn(e[un]) === !0,
		pageTitle: e[dn] ?? ""
	};
}
function gn(e) {
	let t = {};
	t[nn] = m(e.unit);
	for (let n of o) t[pn(n.name)] = p(n.name, e.settings[n.name]);
	if (t[rn] = m(e.smallBodyScaleLimit), t[an] = e.useLinesForShading ? "lines" : "gray", t[on] = e.useUnderlineForRed ? "underline" : "colour", _n(e, t), e.pageWidth > 0) {
		for (let [n, r] of Object.entries(N)) t[r] = Sn(e[n]);
		(e.pageNumberPosition !== "NONE" || e.pageTitlePosition !== "NONE" && e.pageTitle !== "") && (t[cn] = e.pageNumberPosition, t[ln] = e.pageTitlePosition, e.pageTextsAlternate && (t[un] = "true"), e.pageTitle !== "" && (t[dn] = e.pageTitle.replace(/[\r\n]+/g, " ")));
	}
	return Object.fromEntries(Object.entries(t).sort(([e], [t]) => e < t ? -1 : +(e > t)));
}
function _n(e, t) {
	for (let n of o) {
		if (n.name === "columnquadratgap") continue;
		let r = sn[n.name];
		if (r === void 0) continue;
		let i = e.settings[n.name];
		t[r] = n.kind === "LENGTH" ? Sn(Math.round(mn(e, n.name) * 1e6) / 1e6) : String(i);
	}
	t.JSesh_small_body_scale_limit = Sn(e.smallBodyScaleLimit), t.JSesh_use_lines_for_shading = String(e.useLinesForShading);
}
function vn(e, t, n) {
	let r = o.find((t) => t.name === e);
	switch (r.kind) {
		case "LENGTH": return s(P(t, r.documentDefault * 18 / 100) / n * 100);
		case "FLAG": return yn(t);
		case "ORIENTATION": {
			let e = t?.trim();
			return e === "HORIZONTAL" || e === "VERTICAL" ? e : void 0;
		}
		case "DIRECTION": {
			let e = t?.trim();
			return e === "LEFT_TO_RIGHT" || e === "RIGHT_TO_LEFT" ? e : void 0;
		}
	}
}
function yn(e) {
	return e === void 0 ? void 0 : f("fitsigns", e);
}
function bn(e) {
	let t = e?.trim();
	return t !== void 0 && fn.includes(t) ? t : "NONE";
}
function P(e, t) {
	if (e === void 0) return t;
	let n = Number.parseFloat(e.trim());
	return Number.isFinite(n) ? n : t;
}
function xn(e, t) {
	let n = P(e, t);
	return n > 0 ? n : t;
}
function Sn(e) {
	return Number.isInteger(e) ? e.toFixed(1) : String(e);
}
// packages/core/src/document/document.ts
var Cn = "JSesh_max_sign_id";
function wn(e, t = {}) {
	let { properties: n, body: r } = Qt(e), i = Object.keys(n).length > 0 ? hn(n) : { ...tn }, a;
	try {
		a = Ct(r);
	} catch (e) {
		if (t.failFast) throw e;
		a = new Ke();
		for (let e of r.split(/\r\n|\n|\r/)) try {
			a.addAll(Ct(e).topItems.slice());
		} catch (t) {
			a.addAll(k.fromMdcText("b", "Error in file: " + t.message)), a.addTopItem(new dt()), a.addAll(k.fromMdcText("l", e)), a.addTopItem(new dt());
		}
	}
	let o = Ut(n), s = o.maxId > 0 ? {
		preferences: i,
		text: a,
		embeddedSigns: o
	} : {
		preferences: i,
		text: a
	}, c = n[Cn];
	if (c !== void 0) {
		let e = Number.parseInt(c.trim(), 10);
		s.maxSignId = Number.isNaN(e) ? 0 : e;
	}
	return s;
}
function Tn(e) {
	let t = gn(e.preferences);
	if (e.maxSignId !== void 0 && (t[Cn] = String(e.maxSignId)), e.embeddedSigns !== void 0) {
		let n = Wt(e.embeddedSigns);
		for (let e of Object.keys(n).sort()) t[e] = n[e];
	}
	return en(t) + Nt(e.text);
}
// packages/core/src/render/embedded-glyphs.ts
var En = {
	s: "START",
	c: "CENTER",
	e: "END"
}, Dn = {
	t: "TOP",
	c: "CENTER",
	b: "BOTTOM"
};
function On(e) {
	return {
		width: e.w,
		height: e.h,
		shape: { d: e.d },
		zones: [
			0,
			1,
			2
		].map((t) => {
			let n = e.zones[t];
			if (n == null) return;
			let [r, i, a, o, s] = n;
			return {
				x: r,
				y: i,
				width: a,
				height: o,
				horizontalGravity: En[s[0]] ?? "CENTER",
				verticalGravity: Dn[s[1]] ?? "CENTER"
			};
		})
	};
}
var kn = class {
	base;
	signs = /* @__PURE__ */ new Map();
	glyphs = /* @__PURE__ */ new Map();
	constructor(e, t) {
		this.base = e;
		for (let e of t) this.signs.set(e.code, e);
	}
	glyph(e) {
		let t = this.glyphs.get(e);
		if (t === void 0) {
			try {
				t = On(qt(this.signs.get(e)));
			} catch (n) {
				console.warn(`Unreadable embedded sign ${e}`, n), t = null;
			}
			this.glyphs.set(e, t);
		}
		return t ?? void 0;
	}
	canonicalCode(e) {
		return this.signs.has(e) ? e : this.base.canonicalCode(e);
	}
	size(e) {
		if (!this.signs.has(e)) return this.base.size(e);
		let t = this.glyph(e);
		return t === void 0 ? void 0 : {
			width: t.width,
			height: t.height
		};
	}
	ligatureZone(e, t) {
		return this.signs.has(e) ? this.glyph(e)?.zones[t] : this.base.ligatureZone(e, t);
	}
	ligaturePositions(e) {
		return this.base.ligaturePositions(e);
	}
	shape(e) {
		return this.signs.has(e) ? this.glyph(e)?.shape : this.base.shape(e);
	}
	async loadShapes(e) {
		await this.base.loadShapes([...e].filter((e) => !this.signs.has(e)));
	}
};
function An(e, t) {
	return t === void 0 || t.signs.length === 0 ? e : new kn(e, t.signs);
}
// packages/core/src/model/tab-line.ts
var jn = class e {
	constructor() {}
	static stopIndexes(e) {
		let t = Array(e.length).fill(0), n = 0;
		return e.forEach((e, r) => {
			e instanceof A && (n = A.resolveIndex(e.index, n), t[r] = n);
		}), t;
	}
	static stopIndexOf(t) {
		let n = [], r = t.previousSibling;
		for (; r !== null && !r.isBreak();) n.unshift(r), r = r.previousSibling;
		return n.push(t), e.stopIndexes(n)[n.length - 1];
	}
	static moveTab(t, n, r) {
		if (!(t[n] instanceof A)) throw Error("not a tab: " + String(t[n]));
		let i = e.stopIndexes(t), a = 0;
		for (let e = 0; e < n; e++) t[e] instanceof A && (a = i[e]);
		let o = i[n] + r;
		if (o <= a) return;
		let s = [...t];
		for (let e = n; e < t.length; e++) {
			let r = t[e];
			if (!(r instanceof A)) continue;
			let c = e === n ? o : Math.max(i[e], a + 1), l = c === a + 1 && (e === n || !r.hasExplicitIndex) ? 0 : c;
			l !== r.index && (s[e] = r.withIndex(l)), a = c;
		}
		return s;
	}
}, F = class e {
	x;
	y;
	width;
	height;
	constructor(e = 0, t = 0, n = 0, r = 0) {
		this.x = e, this.y = t, this.width = n, this.height = r;
	}
	get minX() {
		return this.x;
	}
	get minY() {
		return this.y;
	}
	get maxX() {
		return this.x + this.width;
	}
	get maxY() {
		return this.y + this.height;
	}
	get centerX() {
		return this.x + this.width / 2;
	}
	get centerY() {
		return this.y + this.height / 2;
	}
	isEmpty() {
		return this.width <= 0 || this.height <= 0;
	}
	union(t) {
		let n = Math.min(this.minX, t.minX), r = Math.min(this.minY, t.minY);
		return new e(n, r, Math.max(this.maxX, t.maxX) - n, Math.max(this.maxY, t.maxY) - r);
	}
	clone() {
		return new e(this.x, this.y, this.width, this.height);
	}
	add(e) {
		this.setFromDiagonal(Math.min(this.minX, e.minX), Math.min(this.minY, e.minY), Math.max(this.maxX, e.maxX), Math.max(this.maxY, e.maxY));
	}
	addPoint(e, t) {
		this.setFromDiagonal(Math.min(this.minX, e), Math.min(this.minY, t), Math.max(this.maxX, e), Math.max(this.maxY, t));
	}
	setFromDiagonal(e, t, n, r) {
		this.x = e, this.y = t, this.width = n - e, this.height = r - t;
	}
}, Mn = class {
	model;
	_angle = 0;
	deltaBaseX = 0;
	deltaBaseY = 0;
	xStretchable = !1;
	yStretchable = !1;
	direction = "LEFT_TO_RIGHT";
	orientation = null;
	separators = [];
	_naturalLength = NaN;
	_parent = null;
	_next = null;
	_previous = null;
	position = {
		x: 0,
		y: 0
	};
	subViews = [];
	_width = 0;
	_height = 0;
	_xScale = 1;
	_yScale = 1;
	constructor(e) {
		this.model = e;
	}
	get width() {
		return this._width;
	}
	get naturalLength() {
		return this._naturalLength;
	}
	set naturalLength(e) {
		this._naturalLength = Number.isNaN(e) ? NaN : e;
	}
	get isFilling() {
		return !Number.isNaN(this._naturalLength);
	}
	set width(e) {
		this._width = e;
	}
	get height() {
		return this._height;
	}
	set height(e) {
		this._height = e;
	}
	get xScale() {
		return this._xScale;
	}
	set xScale(e) {
		this._xScale = e;
	}
	get yScale() {
		return this._yScale;
	}
	set yScale(e) {
		this._yScale = e;
	}
	get angle() {
		return this._angle;
	}
	set angle(e) {
		this._angle = e;
	}
	get parent() {
		return this._parent;
	}
	get next() {
		return this._next;
	}
	get previous() {
		return this._previous;
	}
	get numberOfSubviews() {
		return this.subViews.length;
	}
	get subviews() {
		return this.subViews;
	}
	getSubView(e) {
		let t = this.subViews[e];
		if (t === void 0) throw RangeError(`no subview ${e}`);
		return t;
	}
	get firstSubView() {
		return this.getSubView(0);
	}
	get lastSubView() {
		return this.subViews[this.subViews.length - 1] ?? null;
	}
	add(e) {
		this.addAt(this.subViews.length, e);
	}
	addAt(e, t) {
		this.subViews.splice(e, 0, t), this.fixSiblingsAt(e - 1), this.fixSiblingsAt(e), this.fixSiblingsAt(e + 1), t._parent = this;
	}
	remove(e, t = e + 1) {
		for (let n = t - 1; n >= e; n--) {
			let e = this.getSubView(n);
			e._parent = null, e._next = null, e._previous = null, this.subViews.splice(n, 1);
		}
		this.fixSiblingsAt(e - 1), this.fixSiblingsAt(e);
	}
	replaceSubView(e, t) {
		this.subViews[e] = t, this.fixSiblingsAt(e - 1), this.fixSiblingsAt(e), this.fixSiblingsAt(e + 1), t._parent = this;
	}
	clear() {
		for (let e of this.subViews) e._parent = null, e._next = null, e._previous = null;
		this.subViews.length = 0;
	}
	fixSiblingsAt(e) {
		if (e < 0 || e >= this.subViews.length) return;
		let t = this.subViews[e];
		t._previous = this.subViews[e - 1] ?? null, t._next = this.subViews[e + 1] ?? null;
	}
	get internalWidth() {
		return this._width / this._xScale;
	}
	get internalHeight() {
		return this._height / this._yScale;
	}
	centerSubViewHorizontally() {
		for (let e of this.subViews) e.position.x = (this.internalWidth - e.width) / 2;
	}
	centerSubViewsVertically() {
		for (let e of this.subViews) e.position.y = (this.internalHeight - e.height) / 2;
	}
	distributeFromTopToBottom() {
		if (this.subViews.length > 1) {
			let e = this.sumOfSubViewsHeights, t = (this.internalHeight - e) / (this.subViews.length - 1), n = 0;
			for (let e of this.subViews) e.position.y = n, n += e.height + t;
		}
	}
	distributeHorizontally() {
		let e = this.subViews.length;
		if (e > 1) {
			let t = this.sumOfSubViewsWidths, n = (this.internalWidth - t) / (e - 1), r = 0;
			for (let e of this.subViews) e.resetPos(), e.position.x = r, r += e.width + n;
		}
	}
	fitToSubViews(e) {
		if (this.width = 0, this.height = 0, this.subViews.length === 0) return;
		let t = null;
		for (let e of this.subViews) {
			let n = new F(e.position.x, e.position.y, e.width, e.height);
			t === null ? t = n : t.add(n);
		}
		if (e) {
			for (let e of this.subViews) e.position.x -= t.minX, e.position.y -= t.minY;
			this.width = t.width * this._xScale, this.height = t.height * this._yScale;
		} else this.width = t.maxX * this._xScale, this.height = t.maxY * this._yScale;
	}
	get maximalHeightOfSubView() {
		let e = 0;
		for (let t of this.subViews) e < t.height && (e = t.height);
		return e;
	}
	get maximalWidthOfSubView() {
		let e = 0;
		for (let t of this.subViews) e < t.width && (e = t.width);
		return e;
	}
	get sumOfSubViewsHeights() {
		let e = 0;
		for (let t of this.subViews) e += t.height;
		return e;
	}
	get sumOfSubViewsWidths() {
		let e = 0;
		for (let t of this.subViews) e += t.width;
		return e;
	}
	getSubViewBounds(e) {
		let t = this.getSubView(e);
		return this.layoutToDrawing(new F(t.position.x, t.position.y, t.width, t.height));
	}
	layoutToDrawing(e) {
		return this.direction === "RIGHT_TO_LEFT" ? new F(this.internalWidth - e.x - e.width, e.y, e.width, e.height) : e;
	}
	reScale(e) {
		this.xScale = e * this._xScale, this.yScale = e * this._yScale, this.width = this._width * e, this.height = this._height * e;
	}
	reset() {
		this.width = 0, this.height = 0, this._xScale = 1, this._yScale = 1, this._angle = 0, this.xStretchable = !1, this.yStretchable = !1;
	}
	resetPos() {
		this.position.x = 0, this.position.y = 0;
	}
	scaleForMaxHeight(e) {
		e !== 0 && this.height > e && this.reScale(e / this.height);
	}
	scaleForMaxWidth(e) {
		e !== 0 && this.width > e && this.reScale(e / this.width);
	}
	scaleToFitDimensions(e, t) {
		if (this.width < e && this.height < t) return;
		let n = 1, r = 1;
		this.width !== 0 && (n = e / this.width), this.height !== 0 && (r = t / this.height);
		let i = Math.min(r, n);
		this._xScale = i, this._yScale = i, this.width = this._width * i, this.height = this._height * i;
	}
	scaleToWidth(e) {
		this.internalWidth === 0 ? (this._xScale = 1, this.width = e) : (this.xScale = e / this.internalWidth, this.width = e);
	}
	setSubViewsToHeight() {
		let e = this.internalHeight;
		for (let t of this.subViews) t.model instanceof O && (t.height = e, t.distributeFromTopToBottom());
		this.stickSubViewsTo("BOTTOM");
	}
	stackTop(e) {
		let t = 0;
		for (let n of this.subViews) n.resetPos(), n.position.y = t, t += n.height + e;
		this.fitToSubViews(!0);
	}
	stickSubViewsTo(e) {
		for (let t of this.subViews) switch (e) {
			case "BOTTOM":
				t.position.y = this.internalHeight - t.height;
				break;
			case "TOP":
				t.position.y = 0;
				break;
			case "END":
				t.position.x = this.width - t.width;
				break;
			default: t.position.x = 0;
		}
	}
	nextIsHorizontallyAdjacent() {
		return this._next !== null && this._next.position.y < this.position.y + this.height;
	}
};
// packages/core/src/render/path.ts
function Nn(e) {
	let t = [];
	for (let n of e.matchAll(/([MLQCZ])([^MLQCZ]*)/g)) {
		let e = n[1], r = n[2].trim() === "" ? [] : n[2].trim().split(/[\s,]+/).map(Number);
		t.push(e === "Z" ? { type: e } : {
			type: e,
			points: r
		});
	}
	return t;
}
var Pn = [
	1,
	0,
	0,
	1,
	0,
	0
];
function Fn(e, t) {
	return [
		1,
		0,
		0,
		1,
		e,
		t
	];
}
function In(e, t) {
	return [
		e,
		0,
		0,
		t,
		0,
		0
	];
}
function I(e, t) {
	return [
		e[0] * t[0] + e[2] * t[1],
		e[1] * t[0] + e[3] * t[1],
		e[0] * t[2] + e[2] * t[3],
		e[1] * t[2] + e[3] * t[3],
		e[0] * t[4] + e[2] * t[5] + e[4],
		e[1] * t[4] + e[3] * t[5] + e[5]
	];
}
function Ln(e) {
	let t = e * Math.PI / 180, n = Math.cos(t), r = Math.sin(t);
	return [
		n,
		r,
		-r,
		n,
		0,
		0
	];
}
function L(e, t) {
	return e.map((e) => {
		if (e.type === "Z") return e;
		let n = [...e.points];
		for (let e = 0; e < n.length; e += 2) {
			let r = n[e], i = n[e + 1];
			n[e] = t[0] * r + t[2] * i + t[4], n[e + 1] = t[1] * r + t[3] * i + t[5];
		}
		return {
			type: e.type,
			points: n
		};
	});
}
function Rn(e) {
	let t = Infinity, n = Infinity, r = -Infinity, i = -Infinity, a = (e, a) => {
		t = Math.min(t, e), n = Math.min(n, a), r = Math.max(r, e), i = Math.max(i, a);
	}, o = 0, s = 0;
	for (let t of e) switch (t.type) {
		case "M":
		case "L":
			[o, s] = t.points, a(o, s);
			break;
		case "Q": {
			let [e, n, r, i] = t.points;
			for (let t of zn(o, e, r).concat(zn(s, n, i))) {
				let c = 1 - t;
				a(c * c * o + 2 * c * t * e + t * t * r, c * c * s + 2 * c * t * n + t * t * i);
			}
			a(r, i), o = r, s = i;
			break;
		}
		case "C": {
			let [e, n, r, i, c, l] = t.points;
			for (let t of Vn(o, e, r, c).concat(Vn(s, n, i, l))) a(Bn(o, e, r, c, t), Bn(s, n, i, l, t));
			a(c, l), o = c, s = l;
			break;
		}
	}
	return t === Infinity ? new F() : new F(t, n, r - t, i - n);
}
function zn(e, t, n) {
	let r = e - 2 * t + n;
	if (r === 0) return [];
	let i = (e - t) / r;
	return i > 0 && i < 1 ? [i] : [];
}
function Bn(e, t, n, r, i) {
	let a = 1 - i;
	return a * a * a * e + 3 * a * a * i * t + 3 * a * i * i * n + i * i * i * r;
}
function Vn(e, t, n, r) {
	let i = 3 * (-e + 3 * t - 3 * n + r), a = 6 * (e - 2 * t + n), o = 3 * (t - e), s = [];
	if (Math.abs(i) < 1e-12) a !== 0 && s.push(-o / a);
	else {
		let e = a * a - 4 * i * o;
		if (e >= 0) {
			let t = Math.sqrt(e);
			s.push((-a + t) / (2 * i), (-a - t) / (2 * i));
		}
	}
	return s.filter((e) => e > 0 && e < 1);
}
// packages/core/src/render/glyphs.ts
function Hn(e, t) {
	return {
		...e,
		x: e.x * t,
		y: e.y * t,
		width: e.width * t,
		height: e.height * t
	};
}
var Un = 2, Wn = .75, Gn = /* @__PURE__ */ new Set([
	"[[",
	"]]",
	"[?",
	"?]",
	"[&",
	"&]",
	"[{",
	"}]",
	"[\"",
	"\"]",
	"['",
	"']",
	"[(",
	")]"
]), Kn = 3, qn = class e {
	provider;
	heightOfA1;
	shadingSizes;
	constructor(e) {
		this.provider = e;
		let t = e.size(e.canonicalCode("A1"));
		if (t === void 0) throw Error("The glyph provider has no A1 sign");
		this.heightOfA1 = t.height;
		let n = t.width, r = this.heightOfA1;
		this.shadingSizes = /* @__PURE__ */ new Map([
			["/", new F(0, 0, n / 2, r / 2)],
			["//", new F(0, 0, n, r)],
			["h/", new F(0, 0, n, r / 2)],
			["v/", new F(0, 0, n / 2, r)]
		]);
	}
	static isSpecial(e) {
		return Gn.has(e);
	}
	getBBox(t, n, r) {
		if (e.isSpecial(t)) {
			if (n === 0 && !r) return new F(0, 0, Kn, Un);
			let e = new F(0, 0, Kn, 18);
			return n === 0 ? e : Jn(e, n);
		}
		let i = this.provider.canonicalCode(t);
		if (n === 0) {
			let e = this.provider.size(i);
			return e === void 0 ? this.shadingSizes.get(t)?.clone() : new F(0, 0, e.width, e.height);
		}
		let a = this.provider.shape(i);
		if (a !== void 0) return Rn(L(Nn(a.d), Ln(n)));
		let o = this.getBBox(t, 0, r);
		return o === void 0 ? void 0 : Jn(o, n);
	}
	getGroupUnitLength() {
		return this.heightOfA1 / 1e3;
	}
	getHeightOfA1() {
		return this.heightOfA1;
	}
	getLigatureZone(t, n) {
		if (!e.isSpecial(n)) return this.provider.ligatureZone(this.provider.canonicalCode(n), t);
	}
	isKnown(t) {
		return e.isSpecial(t) ? !0 : this.provider.size(this.provider.canonicalCode(t)) !== void 0 || this.shadingSizes.has(t);
	}
	getPositions(e) {
		return this.provider.ligaturePositions(e.map((e) => this.provider.canonicalCode(e)));
	}
	getShape(e) {
		return this.provider.shape(this.provider.canonicalCode(e));
	}
	scaleFromFontToStyle(e) {
		return e.geometry.standardSignHeight / this.heightOfA1;
	}
};
function Jn(e, t) {
	return Rn(L([
		{
			type: "M",
			points: [e.minX, e.minY]
		},
		{
			type: "L",
			points: [e.maxX, e.minY]
		},
		{
			type: "L",
			points: [e.maxX, e.maxY]
		},
		{
			type: "L",
			points: [e.minX, e.maxY]
		},
		{ type: "Z" }
	], Ln(t)));
}
// packages/core/src/render/insert/shape-mask.ts
function Yn(e, t = Pn) {
	let n = (e, n) => [t[0] * e + t[2] * n + t[4], t[1] * e + t[3] * n + t[5]];
	return {
		path: [
			{
				type: "M",
				points: n(e.minX, e.minY)
			},
			{
				type: "L",
				points: n(e.maxX, e.minY)
			},
			{
				type: "L",
				points: n(e.maxX, e.maxY)
			},
			{
				type: "L",
				points: n(e.minX, e.maxY)
			},
			{ type: "Z" }
		],
		evenOdd: !1
	};
}
var Xn = 4, Zn = 8;
function Qn(e, t, n, r, i, a) {
	n -= e, r -= t, i -= e, a -= t;
	let o = i * n + a * r, s;
	o <= 0 ? s = 0 : (i = n - i, a = r - a, o = i * n + a * r, s = o <= 0 ? 0 : o * o / (n * n + r * r));
	let c = i * i + a * a - s;
	return c < 0 ? 0 : c;
}
var $n = class e {
	cellSize;
	columns;
	rowCount;
	originX;
	originY;
	cells;
	constructor(t, n) {
		if (t instanceof e) this.originX = t.originX, this.originY = t.originY, this.cellSize = t.cellSize, this.columns = t.columns, this.rowCount = t.rowCount;
		else {
			if (n === void 0 || n < 1 || n > 64) throw RangeError("resolution must be in 1..64");
			if (t.width <= 0 || t.height <= 0) throw RangeError("empty frame");
			this.originX = t.minX, this.originY = t.minY, this.cellSize = Math.max(t.width, t.height) / n, this.columns = Math.max(1, Math.min(n, Math.ceil(t.width / this.cellSize - 1e-9))), this.rowCount = Math.max(1, Math.min(n, Math.ceil(t.height / this.cellSize - 1e-9)));
		}
		this.cells = new Uint8Array(this.columns * this.rowCount);
	}
	clear() {
		this.cells.fill(0);
	}
	isEmpty() {
		return this.cells.every((e) => e === 0);
	}
	get(e, t) {
		return this.cells[t * this.columns + e] !== 0;
	}
	fill(e, t = Pn) {
		let n = this.flatten(e.path, t), r = n.length / 4;
		if (r === 0) return;
		let i = new Float64Array(r), a = new Int8Array(r);
		for (let t = 0; t < this.rowCount; t++) for (let r = 0; r < Xn; r++) {
			let o = rr(n, this.originY + (t + (r + .5) / Xn) * this.cellSize, i, a);
			this.fillSpans(t, i, a, o, e.evenOdd);
		}
	}
	dilate(t) {
		let n = new e(this);
		n.cells.set(this.cells);
		let r = this.columns, i = this.rowCount;
		for (let e = 0; e < t; e++) {
			let e = n.cells.slice();
			for (let t = 0; t < i; t++) for (let a = 0; a < r; a++) {
				let o = t * r + a;
				(e[o] !== 0 || a > 0 && e[o - 1] !== 0 || a < r - 1 && e[o + 1] !== 0 || t > 0 && e[o - r] !== 0 || t < i - 1 && e[o + r] !== 0) && (n.cells[o] = 1);
			}
		}
		return n;
	}
	intersects(e) {
		for (let t = 0; t < this.cells.length; t++) if (this.cells[t] !== 0 && e.cells[t] !== 0) return !0;
		return !1;
	}
	overlap(e) {
		let t = 0;
		for (let n = 0; n < this.cells.length; n++) this.cells[n] !== 0 && e.cells[n] !== 0 && t++;
		return t;
	}
	flatten(e, t) {
		return er(e, t, this.cellSize / 4);
	}
	fillSpans(e, t, n, r, i) {
		let a = 0;
		for (let o = 0; o < r - 1; o++) a = i ? +(a === 0) : a + n[o], a !== 0 && this.setSpan(e, t[o], t[o + 1]);
	}
	setSpan(e, t, n) {
		let r = (t - this.originX) / this.cellSize, i = (n - this.originX) / this.cellSize, a = Math.floor(r), o = Math.max(a, Math.ceil(i) - 1);
		o < 0 || a >= this.columns || (a = Math.max(a, 0), o = Math.min(o, this.columns - 1), this.cells.fill(1, e * this.columns + a, e * this.columns + o + 1));
	}
};
function er(e, t, n) {
	let r = n ** 2, i = [], a = 0, o = 0, s = 0, c = 0, l = (e, t) => {
		i.push(s, c, e, t), s = e, c = t;
	}, u = (e, n) => [t[0] * e + t[2] * n + t[4], t[1] * e + t[3] * n + t[5]];
	for (let t of e) switch (t.type) {
		case "M":
			(s !== a || c !== o) && i.push(s, c, a, o), [a, o] = u(t.points[0], t.points[1]), s = a, c = o;
			break;
		case "L":
			l(...u(t.points[0], t.points[1]));
			break;
		case "Q": {
			let [e, n] = u(t.points[0], t.points[1]), [i, a] = u(t.points[2], t.points[3]);
			tr(s, c, e, n, i, a, 0, r, l);
			break;
		}
		case "C": {
			let [e, n] = u(t.points[0], t.points[1]), [i, a] = u(t.points[2], t.points[3]), [o, d] = u(t.points[4], t.points[5]);
			nr(s, c, e, n, i, a, o, d, 0, r, l);
			break;
		}
		case "Z": l(a, o);
	}
	return (s !== a || c !== o) && i.push(s, c, a, o), i;
}
function tr(e, t, n, r, i, a, o, s, c) {
	if (o < Zn && Qn(e, t, i, a, n, r) >= s) {
		let l = (e + n) / 2, u = (t + r) / 2, d = (n + i) / 2, f = (r + a) / 2, p = (l + d) / 2, m = (u + f) / 2;
		tr(e, t, l, u, p, m, o + 1, s, c), tr(p, m, d, f, i, a, o + 1, s, c);
	} else c(i, a);
}
function nr(e, t, n, r, i, a, o, s, c, l, u) {
	let d = Math.max(Qn(e, t, o, s, n, r), Qn(e, t, o, s, i, a));
	if (c < Zn && d >= l) {
		let d = (e + n) / 2, f = (t + r) / 2, p = (n + i) / 2, m = (r + a) / 2, h = (i + o) / 2, g = (a + s) / 2, _ = (d + p) / 2, v = (f + m) / 2, y = (p + h) / 2, b = (m + g) / 2, ee = (_ + y) / 2, te = (v + b) / 2;
		nr(e, t, d, f, _, v, ee, te, c + 1, l, u), nr(ee, te, y, b, h, g, o, s, c + 1, l, u);
	} else u(o, s);
}
function rr(e, t, n, r) {
	let i = 0;
	for (let a = 0; a < e.length; a += 4) {
		let o = e[a], s = e[a + 1], c = e[a + 2], l = e[a + 3];
		if (s === l) continue;
		let u = l > s ? 1 : -1;
		if (t < Math.min(s, l) || t >= Math.max(s, l)) continue;
		let d = o + (t - s) * (c - o) / (l - s), f = i++;
		for (; f > 0 && n[f - 1] > d;) n[f] = n[f - 1], r[f] = r[f - 1], f--;
		n[f] = d, r[f] = u;
	}
	return i;
}
// packages/core/src/render/insert/insertion-fitter.ts
function ir(e) {
	return I(Fn(e.translateX, e.translateY), In(e.scale, e.scale));
}
function ar(e, t) {
	return new F(e.translateX + e.scale * t.x, e.translateY + e.scale * t.y, e.scale * t.width, e.scale * t.height);
}
var or = .25, sr = 1e-9;
function cr(e) {
	return 2 ** (-e / 4);
}
function lr(e, t, n, r, i, a) {
	let o = n === "CENTER" && r === "CENTER", s = t.width * i / 100, c = t.height * a / 100, l = e.minX, u = e.maxX, d = e.minY, f = e.maxY;
	return o ? (l -= s / 2, u += s / 2, d -= c / 2, f += c / 2) : (n === "LEFT" ? l -= s : n === "RIGHT" && (u += s), r === "TOP" ? d -= c : r === "BOTTOM" && (f += c)), new F(l, d, u - l, f - d);
}
function ur(e, t = 64, n = 1) {
	let { frame: r, insertedBox: i } = e, a = pr(i, e.horizontal, e.vertical), o = mr(r, e.horizontal, e.vertical), s = e.horizontal === "CENTER" != (e.vertical === "CENTER");
	if (r.width <= 0 || r.height <= 0 || i.width <= 0 || i.height <= 0) return dr(1, o[0], a, !1);
	let c = new $n(r, t);
	for (let t of e.target) c.fill(t);
	let l = c.dilate(n), u = new $n(l), d = cr(8), f = o[0], p = 2 ** 53 - 1;
	for (let t = 0; t < 9; t++) {
		let n = cr(t), c = t === 8;
		for (let t of o) {
			let o = dr(n, t, a, !0), m = fr(r, i, o);
			if (m || c) {
				u.clear();
				let r = ir(o);
				for (let t of e.inserted) u.fill(t, r);
				let i = l.overlap(u);
				if (i === 0 && m) return o;
				if (c && i < p && (p = i, d = n, f = t), s && i > 0) break;
			}
		}
	}
	return dr(d, f, a, !1);
}
function dr(e, t, n, r) {
	return {
		scale: e,
		translateX: t.x - e * n.x,
		translateY: t.y - e * n.y,
		fits: r
	};
}
function fr(e, t, n) {
	let r = ar(n, t), i = sr * Math.max(e.width, e.height);
	return r.minX >= e.minX - i && r.maxX <= e.maxX + i && r.minY >= e.minY - i && r.maxY <= e.maxY + i;
}
function pr(e, t, n) {
	return {
		x: t === "LEFT" ? e.minX : t === "RIGHT" ? e.maxX : e.centerX,
		y: n === "TOP" ? e.minY : n === "BOTTOM" ? e.maxY : e.centerY
	};
}
function mr(e, t, n) {
	let r = [], i = e.width, a = e.height, o = t === "LEFT" ? 1 : -1, s = n === "TOP" ? 1 : -1, c = t === "LEFT" ? e.minX : e.maxX, l = n === "TOP" ? e.minY : e.maxY;
	if (t === "CENTER" && n === "CENTER") r.push({
		x: e.centerX,
		y: e.centerY
	});
	else if (t !== "CENTER" && n !== "CENTER") {
		let e = [];
		for (let t = 0; t < 5; t++) for (let n = 0; n < 5; n++) e.push([n, t]);
		e.sort((e, t) => e[0] * e[0] + e[1] * e[1] - (t[0] * t[0] + t[1] * t[1]) || e[0] - t[0]);
		let t = or * i / 4, n = or * a / 4;
		for (let [i, a] of e) r.push({
			x: c + o * i * t,
			y: l + s * a * n
		});
	} else if (n === "CENTER") for (let t = 0; t < 10; t++) {
		let n = .5 * t / 9;
		r.push({
			x: c + o * n * i,
			y: e.centerY
		});
	}
	else for (let t = 0; t < 10; t++) {
		let n = .5 * t / 9;
		r.push({
			x: e.centerX,
			y: l + s * n * a
		});
	}
	return r;
}
// packages/core/src/render/insert/view-outline-extractor.ts
function hr(e, t, n, r, i) {
	return I(I(e ? [
		-1,
		0,
		0,
		1,
		t,
		0
	] : Pn, In(n, n)), In(r, i));
}
var gr = class {
	drawer;
	baseSignScale;
	textDirection;
	constructor(e, t, n) {
		this.drawer = e, this.baseSignScale = t, this.textDirection = n;
	}
	outlines(e) {
		let t = [];
		return this.collect(e, Pn, t), t;
	}
	collect(e, t, n) {
		if (e.numberOfSubviews === 0) {
			this.collectLeaf(e, t, n);
			return;
		}
		let r = I(t, In(e.xScale, e.yScale));
		for (let t = 0; t < e.numberOfSubviews; t++) {
			let i = e.getSubViewBounds(t);
			this.collect(e.getSubView(t), I(r, Fn(i.minX, i.minY)), n);
		}
	}
	collectLeaf(e, t, n) {
		let r = e.model;
		r instanceof rt || r instanceof Ze && (r.type === x.HALFSPACE || r.type === x.FULLSPACE || r.type === x.MDCCODE && this.drawer.isKnown(r.code) && this.collectSign(r, e, t, n)) || n.push(Yn(new F(0, 0, e.width, e.height), t));
	}
	collectSign(e, t, n, r) {
		let i = this.drawer.getShape(e.code);
		if (i === void 0) return !1;
		let a = e.isReversed !== (this.textDirection === "RIGHT_TO_LEFT"), o = Nn(i.d);
		if (e.angle !== 0) {
			o = L(o, Ln(e.angle));
			let t = Rn(o);
			o = L(o, Fn(-t.minX, -t.minY));
		}
		let s = I(n, hr(a, t.width, this.baseSignScale, t.xScale, t.yScale));
		return r.push({
			path: L(o, s),
			evenOdd: i.evenOdd === !0
		}), !0;
	}
}, _r = class {
	outlineExtractor;
	rightToLeft;
	constructor(e, t, n) {
		this.outlineExtractor = new gr(e, t, n), this.rightToLeft = n === "RIGHT_TO_LEFT";
	}
	shift(e, t, n, r) {
		let i = n === "HORIZONTAL", a = Infinity, o = yr(t, i), s = o + br(t, i);
		for (let t of e) a = Math.min(a, vr(t, i)), o = Math.min(o, yr(t, i)), s = Math.max(s, yr(t, i) + br(t, i));
		let c = vr(t, i) - a;
		if (e.length === 0 || c <= 0 || s <= o) return 0;
		let l = new xr(o, s, i);
		for (let t of e) this.addView(l, t);
		let u = new xr(o, s, i);
		this.addView(u, t);
		let d = l.dilatedMax(r), f = Infinity;
		for (let e = 0; e < 64; e++) u.min[e] !== Infinity && d[e] !== -Infinity && (f = Math.min(f, u.min[e] - d[e]));
		let p = f === Infinity ? c : f - r;
		return Math.max(0, Math.min(p, c));
	}
	addView(e, t) {
		let n = Fn(t.position.x, t.position.y);
		this.rightToLeft && (n = I(n, [
			-1,
			0,
			0,
			1,
			t.width,
			0
		]));
		for (let r of this.outlineExtractor.outlines(t)) {
			let t = er(r.path, n, e.bandSize / 4);
			for (let n = 0; n < t.length; n += 4) e.addEdge(t[n], t[n + 1], t[n + 2], t[n + 3]);
		}
	}
};
function vr(e, t) {
	return t ? e.position.x : e.position.y;
}
function yr(e, t) {
	return t ? e.position.y : e.position.x;
}
function br(e, t) {
	return t ? e.height : e.width;
}
var xr = class {
	origin;
	horizontal;
	bandSize;
	min = (/* @__PURE__ */ new Float64Array(64)).fill(Infinity);
	max = (/* @__PURE__ */ new Float64Array(64)).fill(-Infinity);
	constructor(e, t, n) {
		this.origin = e, this.horizontal = n, this.bandSize = (t - e) / 64;
	}
	addEdge(e, t, n, r) {
		let i = this.horizontal ? e : t, a = this.horizontal ? t : e, o = this.horizontal ? n : r, s = this.horizontal ? r : n, c = Math.min(a, s), l = Math.max(a, s), u = Math.max(0, Math.floor((c - this.origin) / this.bandSize)), d = Math.min(63, Math.floor((l - this.origin) / this.bandSize));
		for (let e = u; e <= d; e++) {
			let t = Math.max(c, this.origin + e * this.bandSize), n = Math.min(l, this.origin + (e + 1) * this.bandSize);
			if (t > n) continue;
			let r, u;
			a === s ? (r = i, u = o) : (r = i + (t - a) * (o - i) / (s - a), u = i + (n - a) * (o - i) / (s - a)), this.min[e] = Math.min(this.min[e], r, u), this.max[e] = Math.max(this.max[e], r, u);
		}
	}
	dilatedMax(e) {
		let t = Math.ceil(e / this.bandSize - 1e-9) + 1, n = /* @__PURE__ */ new Float64Array(64);
		for (let r = 0; r < 64; r++) {
			let i = -Infinity;
			for (let n = Math.max(0, r - t); n <= Math.min(63, r + t); n++) {
				let t = Math.max(0, Math.abs(n - r) - 1) * this.bandSize;
				this.max[n] !== -Infinity && t < e && (i = Math.max(i, this.max[n] + Math.sqrt(e * e - t * t) - e));
			}
			n[r] = i;
		}
		return n;
	}
}, Sr = Object.freeze({
	pageWidth: 0,
	pageHeight: 0,
	marginLeft: 0,
	marginRight: 0,
	marginTop: 0,
	marginBottom: 0
}), Cr = 24;
function wr(e) {
	return e !== void 0 && Or(e) && e.pageHeight - e.marginTop - e.marginBottom > 0 && e.pageHeight > 0;
}
function Tr(e) {
	return e.pageHeight + 24;
}
function Er(e) {
	return e.pageWidth - e.marginLeft - e.marginRight;
}
function Dr(e) {
	return e.pageHeight > 0 ? e.pageHeight - e.marginTop - e.marginBottom : 0;
}
function Or(e) {
	return e !== void 0 && e.pageWidth > 0 && Er(e) > 0;
}
function R(e) {
	return Or(e.page) || e.wrapWidth > 0;
}
function kr(e) {
	return Or(e.page) ? Er(e.page) : e.wrapWidth - 2 * e.leftMargin;
}
function Ar(e) {
	return Or(e.page) && Dr(e.page) > 0 ? Dr(e.page) : e.columnHeight > 0 ? Math.max(0, e.columnHeight - 2 * e.topMargin) : 0;
}
var jr = Object.freeze({
	fineLineWidth: .5,
	wideLineWidth: 3,
	lineSkip: 6,
	columnSkip: 10,
	tabUnitWidth: 18 / 200,
	cartoucheLineWidth: 1,
	cartoucheLoopLength: 10,
	cartoucheMargin: 2,
	bastionDepth: 3,
	bastionLength: 4,
	hwtSmallMargin: 3,
	hwtSquareSize: 10,
	serekhDoorSize: 20,
	leftMargin: 6,
	topMargin: 5,
	maxCadratHeight: 18,
	maxCadratWidth: 22,
	smallSkip: 2,
	innerQuadratSkip: 2,
	largeSignSizeRatio: .8,
	smallSignSizeRatio: .4,
	smallBodyScaleLimit: 12,
	standardSignHeight: 18,
	alphabeticTextBaseline: 4,
	underlineGap: 2,
	smallTextSize: 7.2,
	wrapWidth: 0,
	columnHeight: 0,
	columnQuadratSkip: 2,
	unit: 18,
	page: Sr
});
function Mr(e) {
	return e.unit / 100;
}
function Nr(e) {
	return e.retrograde ? e.textDirection === "LEFT_TO_RIGHT" ? "RIGHT_TO_LEFT" : "LEFT_TO_RIGHT" : e.textDirection;
}
var Pr = Object.freeze({
	textDirection: "LEFT_TO_RIGHT",
	textOrientation: "HORIZONTAL",
	paged: !1,
	smallSignCentered: !1,
	honourMaxQuadratWidthInLines: !0,
	uniformQuadratScaling: !1,
	ignoreLineAlignment: !1,
	fitLoneSigns: !0,
	retrograde: !1
}), Fr = Object.freeze({
	blackColor: "#000000",
	redColor: "#ff0000",
	cursorColor: "#0000ff",
	grayColor: "rgba(153, 153, 153, 0.3)",
	backgroundColor: "#ffffff",
	shadingStyle: "GRAY_SHADING",
	underlineRed: !1,
	colorMap: Object.freeze({})
});
function Ir(e) {
	return `${e.style ?? "normal"} ${e.weight ?? "normal"} ${e.size}px ${e.family}`;
}
var Lr = "'Times New Roman', Times, serif", Rr = Object.freeze({
	translitUnicode: !0,
	yodChoice: "UA7BD",
	gardinerQofUsed: !0,
	plainFont: {
		family: Lr,
		size: 12
	},
	boldFont: {
		family: Lr,
		size: 12,
		weight: "bold"
	},
	italicFont: {
		family: Lr,
		size: 12,
		style: "italic"
	},
	superScriptFont: {
		family: Lr,
		size: 5,
		style: "italic"
	},
	transliterationFont: {
		family: `CharisSIL, ${Lr}`,
		size: 12
	}
});
function z(e) {
	return {
		...e.fonts.superScriptFont,
		size: e.geometry.smallTextSize
	};
}
function zr(e, t) {
	switch (t) {
		case "BOLD": return e.boldFont;
		case "ITALIC": return e.italicFont;
		case "TRANSLITERATION": return e.transliterationFont;
		default: return e.plainFont;
	}
}
var Br = Object.freeze({
	geometry: jr,
	painting: Fr,
	fonts: Rr,
	options: Pr
});
function B(e, t) {
	return {
		geometry: {
			...e.geometry,
			...t.geometry
		},
		painting: {
			...e.painting,
			...t.painting
		},
		fonts: {
			...e.fonts,
			...t.fonts
		},
		options: {
			...e.options,
			...t.options
		}
	};
}
function Vr(e) {
	return e.pageWidth > 0 ? {
		pageWidth: e.pageWidth,
		pageHeight: e.pageHeight,
		marginLeft: e.marginLeft,
		marginRight: e.marginRight,
		marginTop: e.marginTop,
		marginBottom: e.marginBottom
	} : Sr;
}
function Hr(e, t) {
	return Math.round(e * t * 100) / 1e4;
}
function Ur(e, t) {
	let n = {}, r = {}, i = (e) => e === void 0 ? void 0 : Hr(t, e);
	e.layout !== void 0 && (r.textOrientation = e.layout), e.dir !== void 0 && (r.textDirection = e.dir), e.fitsigns !== void 0 && (r.fitLoneSigns = e.fitsigns), e.honourmaxquadratwidth !== void 0 && (r.honourMaxQuadratWidthInLines = e.honourmaxquadratwidth), e.uniformquadratscaling !== void 0 && (r.uniformQuadratScaling = e.uniformquadratscaling), e.centresmallsigns !== void 0 && (r.smallSignCentered = e.centresmallsigns), e.retrograde !== void 0 && (r.retrograde = e.retrograde);
	let a = [
		[e.quadratheight, "maxCadratHeight"],
		[e.quadratwidth, "maxCadratWidth"],
		[e.signheight, "standardSignHeight"],
		[e.linegap, "lineSkip"],
		[e.columngap, "columnSkip"],
		[e.quadratgap, "smallSkip"],
		[e.innerquadratgap, "innerQuadratSkip"],
		[e.columnquadratgap, "columnQuadratSkip"],
		[e.cartouchelinewidth, "cartoucheLineWidth"],
		[e.textbaseline, "alphabeticTextBaseline"],
		[e.underlinegap, "underlineGap"],
		[e.smalltextsize, "smallTextSize"]
	];
	for (let [e, t] of a) {
		let r = i(e);
		r !== void 0 && (n[t] = r);
	}
	return {
		geometry: n,
		options: r
	};
}
function Wr(e, t) {
	return B(B(t, {
		geometry: {
			unit: e.unit,
			smallBodyScaleLimit: e.smallBodyScaleLimit,
			page: Vr(e),
			...e.pageWidth > 0 ? {
				leftMargin: e.marginLeft,
				topMargin: e.marginTop
			} : {}
		},
		painting: {
			shadingStyle: e.useLinesForShading ? "LINE_HATCHING" : "GRAY_SHADING",
			underlineRed: e.useUnderlineForRed
		}
	}), Ur(e.settings, e.unit));
}
function Gr(e, t, n) {
	let r = e.geometry;
	switch (t) {
		case "CARTOUCHE": switch (n) {
			case 0: return 0;
			case 1: return r.cartoucheLoopLength;
			case 2: return r.cartoucheLoopLength + r.cartoucheLineWidth;
			default: throw Error("bad value for element " + n);
		}
		case "CIRCULAR_ENCLOSURE": switch (n) {
			case 0: return 0;
			case 1:
			case 2: return r.cartoucheLoopLength;
			default: throw Error("bad value for element " + n);
		}
		case "SEREKH": switch (n) {
			case 1: return r.hwtSmallMargin + r.cartoucheLineWidth;
			case 2: return r.hwtSmallMargin + r.cartoucheLineWidth + r.serekhDoorSize;
			default: return 0;
		}
		case "HWT": switch (n) {
			case 1: return r.hwtSmallMargin + r.cartoucheLineWidth;
			case 2:
			case 3: return r.hwtSmallMargin + r.cartoucheLineWidth + r.hwtSquareSize;
			default: return 0;
		}
		case "CASTLE": return n === 0 ? 0 : r.hwtSmallMargin + r.bastionDepth + r.cartoucheLineWidth;
	}
}
function Kr(e, t) {
	let n = e.geometry, r = n.cartoucheMargin + n.cartoucheLineWidth;
	return t === "CASTLE" ? r + n.bastionDepth : r;
}
function qr(e) {
	switch (e >= 100 && (e = Math.trunc(e / 2)), e) {
		case x.EDITORADDITION:
		case x.EDITORSUPERFLUOUS:
		case x.ERASEDSIGNS:
		case x.SCRIBEADDITION:
		case x.PREVIOUSLYREADABLE:
		case x.MINORADDITION:
		case x.DUBIOUS: return 4;
		default: return 0;
	}
}
// packages/core/src/render/kerning-packer.ts
function V(e) {
	let t = e.model;
	if (t instanceof rt) return t.axis;
	if (t instanceof Je || t instanceof qe) return t.getKerningAxis();
}
function Jr(e) {
	return e.subviews.some((e) => V(e) !== void 0);
}
var Yr = class {
	kerner;
	axis;
	skip;
	constructor(e, t, n) {
		this.kerner = e, this.axis = t, this.skip = n;
	}
	blocks(e) {
		let t = [], n = null, r = [], i = !1;
		for (let a = 0; a < e.numberOfSubviews; a++) {
			let o = V(e.getSubView(a));
			o === void 0 ? (n !== null && i || (n = [], t.push(n)), n.push(a), i = !1, r.length > 0 && (n.unshift(...r), r.length = 0)) : n === null ? r.push(a) : (n.push(a), i ||= o === this.axis);
		}
		return r.length > 0 && t.push(r), t;
	}
	pack(e) {
		let t = [], n = [], r = null, i = 0, a = !1;
		for (let o of e.subviews) {
			let e = V(o);
			if (e !== void 0) {
				a ||= r !== null && e === this.axis, n.push(o);
				continue;
			}
			let s = 0;
			r !== null && (s = i + this.skip, this.setMain(o, s), a ? s -= this.kerner.shift(t, o, this.axis, this.skip) : t.length = 0), this.setMain(o, s);
			for (let e of n) this.setMain(e, r === null ? s : (i + s) / 2);
			n.length = 0, t.push(o), i = Math.max(i, s + this.length(o)), r = o, a = !1;
		}
		for (let e of n) this.setMain(e, i);
		return i;
	}
	distribute(e, t, n) {
		let r = 0;
		for (let n of t) r += this.blockLength(e, n);
		let i = (n - r) / (t.length - 1), a = 0;
		for (let n of t) this.moveBlockTo(e, n, a), a += this.blockLength(e, n) + i;
	}
	moveBlockTo(e, t, n) {
		let r = n - this.blockStart(e, t);
		for (let n of t) {
			let t = e.getSubView(n);
			this.setMain(t, this.main(t) + r);
		}
	}
	blockLength(e, t) {
		let n = Infinity, r = -Infinity;
		for (let i of t) {
			let t = e.getSubView(i);
			V(t) === void 0 && (n = Math.min(n, this.main(t)), r = Math.max(r, this.main(t) + this.length(t)));
		}
		return n > r ? 0 : r - n;
	}
	blockStart(e, t) {
		let n = Infinity;
		for (let r of t) {
			let t = e.getSubView(r);
			V(t) === void 0 && (n = Math.min(n, this.main(t)));
		}
		return n === Infinity ? this.main(e.getSubView(t[0])) : n;
	}
	main(e) {
		return this.axis === "HORIZONTAL" ? e.position.x : e.position.y;
	}
	setMain(e, t) {
		this.axis === "HORIZONTAL" ? e.position.x = t : e.position.y = t;
	}
	length(e) {
		return this.axis === "HORIZONTAL" ? e.width : e.height;
	}
};
// packages/core/src/render/text.ts
function Xr(e) {
	for (let t of e) for (let e of t) {
		if (/\p{Script=Arabic}|\p{Script=Hebrew}|\p{Script=Syriac}|\p{Script=Thaana}|\p{Script=Nko}/u.test(e)) return !0;
		if (/\p{L}/u.test(e)) return !1;
	}
	return !1;
}
function Zr(e, t) {
	return e.script === "TRANSLITERATION" && e.codePoint < 65536 ? Qr(String.fromCharCode(e.codePoint), e.uppercase, t) : String.fromCodePoint(e.codePoint);
}
function Qr(e, t, n) {
	if (!n.translitUnicode) return e;
	let r, i;
	switch (e) {
		case "A":
			[r, i] = ["Ꜣ", "ꜣ"];
			break;
		case "i":
			[r, i] = {
				U0313: ["I̓", "i̓"],
				UA7BD: ["Ꞽ", "ꞽ"],
				U0486: ["I҆", "i҆"],
				PLAIN_J: ["J", "j"]
			}[n.yodChoice];
			break;
		case "a":
			[r, i] = ["Ꜥ", "ꜥ"];
			break;
		case "H":
			[r, i] = ["Ḥ", "ḥ"];
			break;
		case "x":
			[r, i] = ["Ḫ", "ḫ"];
			break;
		case "X":
			[r, i] = ["H̱", "ẖ"];
			break;
		case "S":
			[r, i] = ["Š", "š"];
			break;
		case "q":
			[r, i] = n.gardinerQofUsed ? ["Ḳ", "ḳ"] : ["Q", "q"];
			break;
		case "T":
			[r, i] = ["Ṯ", "ṯ"];
			break;
		case "D":
			[r, i] = ["Ḏ", "ḏ"];
			break;
		default: [r, i] = [e.toUpperCase(), e];
	}
	return t ? r : i;
}
var $r = /^[\p{Pd}\p{Pe}\p{Pf}\p{Po}]$/u, ei = class e {
	start;
	end;
	offsets;
	widths;
	width;
	constructor(e, t, n, r, i) {
		this.start = e, this.end = t, this.offsets = n, this.widths = r, this.width = i;
	}
	layoutOffset(e, t) {
		return t ? this.width - this.offsets[e] - this.widths[e] : this.offsets[e];
	}
	minX(e, t) {
		let n = Infinity;
		for (let r = e; r < t; r++) n = Math.min(n, this.offsets[r]);
		return n;
	}
	partWidth(e, t) {
		let n = -Infinity;
		for (let r = e; r < t; r++) n = Math.max(n, this.offsets[r] + this.widths[r]);
		return n - this.minX(e, t);
	}
	layoutOffsets(e, t = 0, n = this.offsets.length) {
		let r = this.minX(t, n), i = this.partWidth(t, n), a = [];
		for (let o = t; o < n; o++) {
			let t = this.offsets[o] - r;
			a.push(e ? i - t - this.widths[o] : t);
		}
		return a;
	}
	static canBreakAfter(e) {
		return e.isSpace() || $r.test(String.fromCodePoint(e.codePoint));
	}
	views(e) {
		let t = [];
		for (let n = this.start; n < this.end; n++) t.push(e.getSubView(n));
		return t;
	}
	static layoutRuns(t, n, r) {
		let i = [], a = t.numberOfSubviews, o = 0;
		for (; o < a;) {
			let s = t.getSubView(o).model;
			if (!(s instanceof k)) {
				o++;
				continue;
			}
			let c = o + 1;
			for (; c < a;) {
				let e = t.getSubView(c).model;
				if (!(e instanceof k) || !e.isSameScriptAs(s)) break;
				c++;
			}
			let l = [];
			for (let e = o; e < c; e++) l.push(Zr(t.getSubView(e).model, n));
			let u = r.measureRun(n, s.script, l, Xr(l)), d = new e(o, c, u.offsets, u.widths, u.width);
			for (let e = o; e < c; e++) t.getSubView(e).width = d.widths[e - o];
			i.push(d), o = c;
		}
		return i;
	}
};
// packages/core/src/render/layout.ts
function ti(e, t, n = 0, r = e.numberOfChildren) {
	let i = new oi(t), a = !0, o = null, s = new class extends C {
		visitModifier(e) {
			throw Error("this method shouldn't be called");
		}
		visitModifiersList(e) {
			throw Error("this method shouldn't be called");
		}
		visitDefault(e) {
			let t = new Mn(e);
			i.preLayoutHook(t);
			let [s, c] = a ? [n, r] : [0, e.numberOfChildren];
			a = !1;
			for (let n = s; n < c; n++) e.getChildAt(n).accept(this), t.add(o);
			i.layout(t), i.postLayoutHook(t), o = t;
		}
		visitHieroglyph(e) {
			let t = new Mn(e);
			i.preLayoutHook(t), i.layout(t), o = t;
		}
	}();
	return i.setSubViewBuilder((e) => {
		let t = o;
		a = !1, e.accept(s);
		let n = o;
		return o = t, n;
	}), e.accept(s), o;
}
function ni(e, t, n = NaN, r = NaN) {
	let i = ri(e), a = t.settings.layout ?? e.options.textOrientation, o = Number.isNaN(n) ? t.width === -1 ? 0 : t.width * i : n, s = Number.isNaN(r) ? t.height === -1 ? 0 : t.height * i : r;
	return B(B(e, {
		options: {
			paged: !1,
			ignoreLineAlignment: !1
		},
		geometry: {
			leftMargin: 0,
			topMargin: 0,
			page: Sr,
			wrapWidth: a === "HORIZONTAL" ? o : 0,
			columnHeight: a === "HORIZONTAL" ? 0 : s
		}
	}), Ur(t.settings, e.geometry.unit));
}
function ri(e) {
	return Mr(e.geometry);
}
function ii(e) {
	return e.geometry.cartoucheMargin + e.geometry.cartoucheLineWidth;
}
function ai(e, t, n) {
	let r = e.frame ? ii(n) : 0;
	return Math.max(0, t - 2 * r) / bt(e);
}
var oi = class {
	currentView;
	centerSigns;
	currentTextOrientation;
	currentTextDirection;
	inAbsoluteGroup = !1;
	style;
	savedZoneStyles = [];
	hieroglyphsDrawer;
	measurer;
	aux = new si(this);
	forcedLengths = /* @__PURE__ */ new Map();
	subViewBuilder;
	constructor(e) {
		this.style = e.style, this.hieroglyphsDrawer = e.drawer, this.measurer = e.measurer, this.currentTextOrientation = this.style.options.textOrientation, this.currentTextDirection = this.style.options.textDirection, this.centerSigns = this.style.options.smallSignCentered;
	}
	layout(e) {
		this.currentView = e, e.direction = e.model.followsQuadratDirection() ? Nr(this.style.options) : this.currentTextDirection, e.orientation = this.currentTextOrientation, e.model.accept(this.aux);
	}
	setSubViewBuilder(e) {
		this.subViewBuilder = e;
	}
	forcedLength(e) {
		return this.forcedLengths.get(e);
	}
	preLayoutHook(e) {
		if (e.model instanceof ot) this.centerSigns = !0;
		else if (e.model instanceof $e) this.inAbsoluteGroup = !0;
		else if (e.model instanceof M && e.model.parent instanceof j) {
			let t = e.model.parent;
			this.savedZoneStyles.push(this.style);
			let n = this.forcedLengths.get(t);
			if (n === void 0) this.setStyle(ni(this.style, t.parameters));
			else {
				let e = ai(t.parameters, n, this.style);
				this.setStyle(this.currentTextOrientation === "HORIZONTAL" ? ni(this.style, t.parameters, e, NaN) : ni(this.style, t.parameters, NaN, e));
			}
		}
	}
	fillZone(e, t) {
		let n = e.model;
		if (this.subViewBuilder === void 0 || !(n instanceof j)) return;
		let r = e.naturalLength, i = t > r + Si, a = this.currentView, o = this.centerSigns;
		this.centerSigns = this.style.options.smallSignCentered, i && this.forcedLengths.set(n, t);
		try {
			e.replaceSubView(0, this.subViewBuilder(n.content)), this.layout(e);
		} finally {
			this.forcedLengths.delete(n), this.currentView = a, this.centerSigns = o;
		}
		e.naturalLength = r;
	}
	postLayoutHook(e) {
		e.model instanceof M && this.savedZoneStyles.length > 0 && this.setStyle(this.savedZoneStyles.pop());
	}
	setStyle(e) {
		this.style = e, this.currentTextOrientation = e.options.textOrientation, this.currentTextDirection = e.options.textDirection;
	}
	get v() {
		return this.currentView;
	}
	get s() {
		return this.style;
	}
	get parentStyle() {
		return this.savedZoneStyles[this.savedZoneStyles.length - 1];
	}
	get drawer() {
		return this.hieroglyphsDrawer;
	}
	get textMeasurer() {
		return this.measurer;
	}
	get orientation() {
		return this.currentTextOrientation;
	}
	get centered() {
		return this.centerSigns;
	}
	set centered(e) {
		this.centerSigns = e;
	}
	get absoluteGroup() {
		return this.inAbsoluteGroup;
	}
	set absoluteGroup(e) {
		this.inAbsoluteGroup = e;
	}
	computeScale() {
		return this.hieroglyphsDrawer.scaleFromFontToStyle(this.style);
	}
	getGroupUnitScale() {
		return this.hieroglyphsDrawer.getGroupUnitLength() * this.computeScale();
	}
	kerner() {
		return new _r(this.hieroglyphsDrawer, this.computeScale(), Nr(this.style.options));
	}
	packer(e, t = this.style.geometry.smallSkip) {
		return new Yr(this.kerner(), e, t);
	}
}, si = class extends C {
	l;
	constructor(e) {
		super(), this.l = e;
	}
	visitAbsoluteGroup(e) {
		let t = this.l.v;
		for (let n = 0; n < t.numberOfSubviews; n++) {
			let r = t.getSubView(n), i = e.hieroglyphs[n];
			r.resetPos(), r.position.x = i.x * this.l.getGroupUnitScale(), r.position.y = i.y * this.l.getGroupUnitScale();
		}
		t.fitToSubViews(!1), this.l.absoluteGroup = !1;
	}
	visitAlphabeticCharacter(e) {
		let t = this.l.s, n = this.l.textMeasurer.characterMetrics(t.fonts, e.script, Zr(e, t.fonts)), r = this.l.v;
		r.width = n.advance, r.height = n.ascent + n.descent;
		let i = t.geometry;
		r.deltaBaseY = i.maxCadratHeight - i.alphabeticTextBaseline - n.ascent;
	}
	visitComment(e) {
		this.l.v.reset(), this.l.v.resetPos();
	}
	layoutWithRuns(e, t, n) {
		let r = this.l.v, i = r.direction !== "LEFT_TO_RIGHT", a = r.numberOfSubviews, o = 0, s = 0, c = 0, l = 0;
		for (let n = 0; n < a;) {
			let i, a, u = e[l];
			if (u !== void 0 && u.start === n) {
				l++;
				let e = 0;
				for (let t of u.views(r)) e = Math.max(e, t.height);
				i = t ? u.width : e, a = t ? e : u.width, n = u.end;
			} else {
				let e = r.getSubView(n++);
				i = t ? e.width : e.height, a = t ? e.height : e.width;
			}
			o += i, s = Math.max(s, a), c++;
		}
		o += n * (c - 1), t ? (r.width = o, r.height = s) : (r.width = s, r.height = o);
		let u = 0;
		l = 0;
		for (let o = 0; o < a;) {
			let a = e[l];
			if (a !== void 0 && a.start === o) {
				l++;
				let e = a.views(r), c = 0;
				e.forEach((e, n) => {
					e.resetPos(), e.position = t ? {
						x: u + a.layoutOffset(n, i),
						y: 0
					} : {
						x: (s - a.width) / 2 + a.layoutOffset(n, i),
						y: u
					}, c = Math.max(c, e.height);
				}), u += (t ? a.width : c) + n, o = a.end;
			} else {
				let e = r.getSubView(o++);
				e.resetPos(), t ? (e.position = {
					x: u,
					y: 0
				}, u += e.width + n) : (e.position = {
					x: (s - e.width) / 2,
					y: u
				}, u += e.height + n);
			}
		}
	}
	visitBasicItemList(e) {
		let t = this.l.s, n = ei.layoutRuns(this.l.v, t.fonts, this.l.textMeasurer), r = t.options.textOrientation === "HORIZONTAL";
		n.length > 0 ? this.layoutWithRuns(n, r, t.geometry.smallSkip) : Jr(this.l.v) ? this.layoutKernedList(r) : r ? this.visitDefault(e) : (this.l.v.stackTop(t.geometry.smallSkip), this.l.v.centerSubViewHorizontally());
	}
	layoutKernedList(e) {
		let t = this.l.v, n = e ? t.maximalHeightOfSubView : t.maximalWidthOfSubView;
		for (let r of t.subviews) {
			r.resetPos();
			let t = V(r) !== void 0;
			e ? r.position.y = t ? (n - r.height) / 2 : 0 : r.position.x = (n - r.width) / 2;
		}
		let r = this.l.packer(e ? "HORIZONTAL" : "VERTICAL").pack(t);
		t.width = e ? r : n, t.height = e ? n : r;
	}
	visitCadrat(e) {
		new ui(this.l.s, this.l.drawer, this.l.kerner(), this.l.centered, this.l.orientation).layout(this.l.v, e);
	}
	visitCartouche(e) {
		let t = this.l.s, n = this.l.v, r = n.firstSubView, i = 0, a = 2 * Kr(t, e.type), o = Kr(t, e.type);
		i += Gr(t, e.type, e.startPart);
		let s = i;
		i += Gr(t, e.type, e.endPart);
		let c = t.geometry;
		this.l.orientation === "HORIZONTAL" ? (n.width = r.width + i, n.height = Math.max(r.height + a, c.maxCadratHeight + a), r.position = {
			x: s,
			y: o
		}) : (n.height = r.height + i, n.width = r.width < c.maxCadratWidth + a ? c.maxCadratWidth + a : r.width + a, r.position = {
			x: (n.width - r.width) / 2,
			y: s
		}), this.l.orientation === "HORIZONTAL" ? (n.deltaBaseY = -o, n.deltaBaseX = 0) : (n.deltaBaseY = 0, n.deltaBaseX = -o), this.l.centered = t.options.smallSignCentered;
	}
	visitComplexLigature(e) {
		let t = [];
		for (let n = 0; n < 3; n++) {
			let r = this.l.computeScale(), i = e.hieroglyph.relativeSize === 100 ? r : r * (e.hieroglyph.relativeSize / 100), a = this.l.drawer.getLigatureZone(n, e.hieroglyph.code);
			t.push(a === void 0 ? void 0 : Hn(a, i));
		}
		let n = this.l.v, r = 0;
		if (e.beforeGroup !== null && (t[0] !== void 0 && li(t[0], n.getSubView(r)), r++), r++, e.afterGroup !== null) {
			let e = n.getSubView(r);
			t[2] === void 0 ? t[1] !== void 0 && li(t[1], e) : li(t[2], e);
		}
		n.fitToSubViews(!0);
	}
	visitDefault(e) {
		let t = this.l.s, n = this.l.v;
		if (n.numberOfSubviews !== 0) {
			if (t.options.textOrientation === "HORIZONTAL") n.width = n.sumOfSubViewsWidths + t.geometry.smallSkip * (n.numberOfSubviews - 1), n.height = n.maximalHeightOfSubView, n.distributeHorizontally();
			else {
				let e = n.sumOfSubViewsHeights + t.geometry.smallSkip * (n.numberOfSubviews - 1);
				n.width = n.maximalWidthOfSubView, n.height = e, n.distributeFromTopToBottom();
			}
		}
	}
	visitHBox(e) {
		let t = this.l.s, n = this.l.v, r = n.maximalHeightOfSubView;
		for (let e of n.subviews) {
			let n = e.model, i = !1;
			n.containsOnlyOneSign() && e.height > t.geometry.largeSignSizeRatio * this.l.drawer.getHeightOfA1() && (i = !0), i && n.getLoneSign().relativeSize === 100 && e.reScale(r / e.height), new ci().enlarge(e, r);
		}
		let i = n.sumOfSubViewsWidths + (n.numberOfSubviews - 1) * t.geometry.innerQuadratSkip;
		n.height = r, n.width = i;
		for (let e of n.subviews) new ci().enlarge(e, r);
		if (e.containsKerning()) {
			for (let e of n.subviews) e.position.y = V(e) === void 0 ? r - e.height : r / 2;
			n.width = this.l.packer("HORIZONTAL", t.geometry.innerQuadratSkip).pack(n);
		}
	}
	visitKerning(e) {
		this.l.v.width = 0, this.l.v.height = 0;
	}
	visitHieroglyph(e) {
		let t = this.l.s, n = t.geometry, r = this.l.v, i = this.l.drawer;
		switch (e.type) {
			case x.SMALLTEXT: {
				let n = this.l.textMeasurer.smallTextDimensions(z(t), e.getSmallText());
				r.height = n.height, r.width = n.width;
				break;
			}
			case x.FULLSHADE:
			case x.FULLSPACE:
				r.width = n.maxCadratWidth, r.height = n.maxCadratHeight;
				break;
			case x.QUATERSHADE:
			case x.HALFSPACE:
				r.width = n.maxCadratWidth / 2, r.height = n.maxCadratHeight / 2;
				break;
			case x.VERTICALSHADE:
				r.width = n.maxCadratWidth / 2, r.height = n.maxCadratHeight;
				break;
			case x.HORIZONTALSHADE:
				r.width = n.maxCadratWidth, r.height = n.maxCadratHeight / 2;
				break;
			case x.BEGINERASE:
			case x.ENDERASE:
			case x.REDPOINT:
			case x.BLACKPOINT:
			case x.BEGINEDITORADDITION:
			case x.ENDEDITORADDITION:
			case x.BEGINEDITORSUPERFLUOUS:
			case x.ENDEDITORSUPERFLUOUS:
			case x.BEGINPREVIOUSLYREADABLE:
			case x.ENDPREVIOUSLYREADABLE:
			case x.BEGINMINORADDITION:
			case x.ENDMINORADDITION:
			case x.BEGINSCRIBEADDITION:
			case x.ENDSCRIBEADDITION:
			case x.BEGINDUBIOUS:
			case x.ENDDUBIOUS: {
				let t = e.relativeSize !== 100 || this.l.absoluteGroup || e.isAloneInQuadrat() || e.angle !== 0;
				t || (r.yStretchable = !0);
				let n = i.getBBox(e.code, e.angle, t);
				r.width = n?.width ?? 0, r.height = n?.height ?? 0;
				break;
			}
			case x.MDCCODE: {
				let n = e.code;
				if (i.isKnown(n)) {
					let t = i.getBBox(n, e.angle, !0);
					r.height = t.height * this.l.computeScale(), r.width = t.width * this.l.computeScale();
				} else {
					let e = this.l.textMeasurer.smallTextDimensions(z(t), n);
					r.height = e.height, r.width = e.width;
				}
				break;
			}
		}
		e.relativeSize !== 100 && r.reScale(e.relativeSize / 100);
	}
	visitHRule(e) {
		let t = this.l.s.geometry, n = t.maxCadratWidth;
		this.l.orientation === "HORIZONTAL" && R(t) && (n = Math.max(n, kr(t))), this.l.v.width = n, this.l.v.height = this.l.s.geometry.wideLineWidth;
	}
	visitRunningAnnotation(e) {
		let t = this.l.s.geometry, n = e.fill ? 0 : e.percent * ri(this.l.s);
		this.l.orientation === "HORIZONTAL" ? (this.l.v.width = n, this.l.v.height = t.maxCadratHeight) : (this.l.v.width = t.maxCadratWidth, this.l.v.height = n), e.fill && (this.l.v.naturalLength = 0);
	}
	visitInsert(e) {
		let t = this.l.v, n = t.getSubView(e.target - 1), r = t.getSubView(2 - e.target), i = t.direction === "RIGHT_TO_LEFT", a = e.direction, o = "CENTER";
		Ie(a) && (o = Re(a) ? "LEFT" : "RIGHT");
		let s = "CENTER";
		Le(a) && (s = ze(a) ? "TOP" : "BOTTOM");
		let c = new gr(this.l.drawer, this.l.computeScale(), t.direction), l = n.width, u = r.width, d = new F(0, 0, l, n.height), f = new F(0, 0, u, r.height), p = c.outlines(n), m = c.outlines(r);
		i && (p = Oi(p, l), m = Oi(m, u));
		let h = lr(d, f, o, s, e.dw, e.dh), g = ur({
			target: p,
			frame: h,
			inserted: m,
			insertedBox: f,
			horizontal: o,
			vertical: s
		});
		i && (h = new F(l - h.maxX, h.y, h.width, h.height), g = {
			...g,
			translateX: l - g.translateX - g.scale * u
		}), r.reScale(g.scale);
		let _ = ar(g, f), v = h.union(_);
		t.width = v.width, t.height = v.height;
		let y = d.x - v.minX, b = _.minX - v.minX;
		i && (y = t.width - y - n.width, b = t.width - b - r.width), n.position = {
			x: y,
			y: d.y - v.minY
		}, r.position = {
			x: b,
			y: _.minY - v.minY
		};
	}
	visitLigature(e) {
		let t = this.l.v, n = this.l.drawer, r = e.hieroglyphs.map((e) => e.code), i = n.getPositions(r);
		if (i !== void 0) i.forEach((e, n) => {
			let r = t.getSubView(n), i = this.l.computeScale(), a = e.x * i * this.l.getGroupUnitScale(), o = e.y * i * this.l.getGroupUnitScale();
			r.resetPos(), r.reScale(e.scale / 100), r.position = {
				x: a,
				y: o
			};
		});
		else if (e.numberOfChildren === 2) {
			let r = 0, i = 1, a = 2;
			t.getSubView(1).height * .8 > t.getSubView(0).height && (r = 1, i = 0, a = 0);
			let o = e.hieroglyphs[r].code;
			a === 2 && n.getLigatureZone(a, o) === void 0 && (a = 1);
			let s = n.getLigatureZone(a, o);
			s !== void 0 && (t.getSubView(r).resetPos(), li(Hn(s, this.l.computeScale()), t.getSubView(i)));
		} else if (e.numberOfChildren === 3) {
			let r = e.hieroglyphs[1].code, i = n.getLigatureZone(0, r), a = n.getLigatureZone(1, r);
			i !== void 0 && a !== void 0 && (t.getSubView(1).resetPos(), li(Hn(i, this.l.computeScale()), t.getSubView(0)), li(Hn(a, this.l.computeScale()), t.getSubView(2)));
		}
		t.fitToSubViews(!0);
	}
	visitLineBreak(e) {
		this.l.v.width = 0, this.l.v.height = this.l.s.geometry.maxCadratHeight;
	}
	visitOverwrite(e) {
		let t = this.l.v;
		t.width = Math.max(t.getSubView(0).width, t.getSubView(1).width), t.height = Math.max(t.getSubView(0).height, t.getSubView(1).height), t.centerSubViewHorizontally(), t.centerSubViewsVertically();
	}
	visitStack(e) {
		let t = this.l.v, n = this.l.s.geometry;
		for (let e = 0; e < 2; e++) {
			let r = t.getSubView(e), i = this.l.orientation === "HORIZONTAL" ? n.maxCadratHeight / r.height : n.maxCadratWidth / r.width;
			i < 1 && r.reScale(i);
		}
		t.width = Math.max(t.getSubView(0).width, t.getSubView(1).width), t.height = Math.max(t.getSubView(0).height, t.getSubView(1).height), t.centerSubViewHorizontally(), t.centerSubViewsVertically();
	}
	visitPageBreak(e) {}
	visitPhilology(e) {
		let t = this.l.v, n = t.firstSubView, r = qr(e.type) + this.l.s.geometry.smallSkip;
		n.position = {
			x: r,
			y: 0
		}, t.width = r * 2 + n.width, t.height = n.height;
	}
	visitSubCadrat(e) {
		let t = this.l.v;
		t.width = t.sumOfSubViewsWidths, t.height = t.maximalHeightOfSubView, t.distributeHorizontally();
	}
	visitSuperscript(e) {
		let t = this.l.s, n = this.l.textMeasurer.smallTextDimensions(z(t), e.text);
		this.l.v.width = n.width, this.l.v.height = Math.max(t.geometry.maxCadratHeight, n.height + t.geometry.smallSkip * 2);
	}
	visitAbsoluteTab(e) {}
	visitTab(e) {}
	visitHieroglyphicText(e) {
		this.layoutTopItems();
	}
	visitZoneContent(e) {
		this.layoutTopItems();
	}
	visitZone(e) {
		let t = this.l.s, n = e.parameters, r = this.l.v, i = r.firstSubView, a = ri(t), o = n.frame ? ii(t) : 0, s = n.width === -1 ? i.width : n.width * a, c = n.height === -1 ? i.height : n.height * a, l = this.l.orientation === "HORIZONTAL", u = this.l.forcedLength(e);
		if (u !== void 0) {
			let e = ai(n, u, t);
			l ? s = e : c = e;
		}
		e.content.numberOfChildren === 0 && (s = Math.max(s, t.geometry.maxCadratHeight), c = Math.max(c, t.geometry.maxCadratHeight)), i.width = s, i.height = c, n.scale !== -1 && (i.reScale(bt(n)), s = i.width, c = i.height), i.resetPos(), i.position = {
			x: o,
			y: o
		}, r.width = s + 2 * o, r.height = c + 2 * o, yt(n, l) ? u === void 0 && (r.naturalLength = l ? r.width : r.height) : r.naturalLength = NaN, this.l.orientation === "HORIZONTAL" ? (r.deltaBaseX = 0, r.deltaBaseY = -o) : (r.deltaBaseX = -o, r.deltaBaseY = 0);
	}
	tabGap(e, t, n) {
		return e.tabGap === -1 ? this.l.orientation === "HORIZONTAL" ? n.geometry.smallSkip : n.geometry.columnQuadratSkip : e.tabGap * ri(t);
	}
	layoutTopItems() {
		let e = this.l.s, t = this.l.v, n = this.l.orientation === "HORIZONTAL" ? new Ei(t, e, this.l.kerner()) : new Di(t, e, this.l.kerner()), r = ei.layoutRuns(t, e.fonts, this.l.textMeasurer), i = this.l.parentStyle;
		t.model instanceof M && t.model.parent instanceof j && i !== void 0 && n.enableTabs(this.tabGap(t.model.parent.parameters, i, e));
		let a = this.l;
		n.enableFill((e, t) => a.fillZone(e, t), this.l.orientation !== "HORIZONTAL" || !e.options.ignoreLineAlignment);
		let o = 0;
		n.startLayout();
		let s = 0;
		for (; s < t.numberOfSubviews;) {
			let e = r[o];
			if (e !== void 0 && e.start === s) {
				o++;
				let r = e.views(t);
				for (let e of r) e.resetPos();
				n.layoutTextRun(e, r), s = e.end;
			} else {
				let e = t.getSubView(s++);
				e.resetPos(), n.layoutElement(e);
			}
		}
		n.endLayout(), t.width = n.documentArea.width, t.height = n.documentArea.height, t.separators = n.separatorPositions();
	}
}, ci = class extends C {
	height = 0;
	view;
	enlarge(e, t) {
		this.height = t, this.view = e, e.model.accept(this);
	}
	visitSubCadrat(e) {
		let t = this.view.firstSubView, n = !1;
		for (let e of t.subviews) e.yStretchable && (e.height = this.height, e.distributeFromTopToBottom(), n = !0);
		n && (t.fitToSubViews(!1), this.view.fitToSubViews(!1));
	}
	visitHieroglyph(e) {
		this.view.yStretchable && (this.view.height = this.height);
	}
};
function li(e, t) {
	t.scaleToFitDimensions(e.width, e.height);
	let n, r;
	n = e.horizontalGravity === "START" ? e.x : e.horizontalGravity === "END" ? e.x + e.width - t.width : e.x + (e.width - t.width) / 2, r = e.verticalGravity === "TOP" ? e.y : e.verticalGravity === "BOTTOM" ? e.y + e.height - t.height : e.y + (e.height - t.height) / 2, t.position = {
		x: n,
		y: r
	};
}
var ui = class {
	style;
	hieroglyphsDrawer;
	kerner;
	centerSigns;
	currentTextOrientation;
	currentView;
	constructor(e, t, n, r, i) {
		this.style = e, this.hieroglyphsDrawer = t, this.kerner = n, this.centerSigns = r, this.currentTextOrientation = i;
	}
	layout(e, t) {
		if (this.currentView = e, t.getKerningAxis() !== void 0) {
			this.layoutKerningOnly(t);
			return;
		}
		let n = this.style.geometry;
		e.yStretchable = !0, e.xStretchable = !0;
		let r, i;
		this.currentTextOrientation === "HORIZONTAL" ? (i = !0, r = !1) : (i = !1, r = !0);
		let a = t.isEmbedded();
		a && (i = !1, r = !1);
		let o = n.maxCadratWidth, s = t.isWide(), c = t.hBoxes.filter((e) => e.getKerningAxis() === void 0).length, l = c !== t.numberOfHBoxes, u = this.currentTextOrientation !== "HORIZONTAL" || this.style.options.honourMaxQuadratWidthInLines, d = r || u && c !== 1 && !s, f = d && this.style.options.uniformQuadratScaling;
		if (d && !f) for (let t of e.subviews) t.scaleForMaxWidth(o);
		let p = f ? Math.max(o, e.maximalWidthOfSubView) : o;
		if (s) {
			let n = r ? p : e.maximalWidthOfSubView;
			for (let r = 0; r < e.numberOfSubviews; r++) t.getHBox(r).isWide() && e.getSubView(r).scaleToWidth(n);
		} else {
			let n = e.maximalWidthOfSubView;
			r && !a && n < p && (n = p), this.style.options.fitLoneSigns && this.fitLoneSignsToColumnWidth(t, n);
		}
		let m = 1;
		if (l) m = this.layoutWithKerningLines(t, r, i, a, p, o, f);
		else {
			let s = e.sumOfSubViewsHeights;
			s += (e.numberOfSubviews - 1) * n.innerQuadratSkip, f && (m = this.uniformScale(e.maximalWidthOfSubView, s, i, o));
			let c = n.maxCadratHeight / m;
			i && s < c && (s = c), e.height = s;
			let l = e.maximalWidthOfSubView;
			r && !a && l < p && (l = p), e.width = l, e.numberOfSubviews > 1 ? e.distributeFromTopToBottom() : this.centerSigns ? e.centerSubViewsVertically() : e.stickSubViewsTo("BOTTOM"), this.layoutLines(t, l);
		}
		if (f) m < 1 && e.reScale(m);
		else {
			let t = e.height;
			i && t > n.maxCadratHeight && e.reScale(n.maxCadratHeight / t);
		}
	}
	uniformScale(e, t, n, r) {
		let i = 1;
		e > r && (i = r / e);
		let a = this.style.geometry.maxCadratHeight;
		return n && t > a && (i = Math.min(i, a / t)), i;
	}
	layoutLines(e, t) {
		let n = this.currentView;
		for (let r = 0; r < n.numberOfSubviews; r++) {
			let i = n.getSubView(r);
			if (i.width < t && (i.width = t), e.getHBox(r).containsKerning()) {
				let e = this.packer("HORIZONTAL"), t = e.blocks(i);
				if (t.length > 1) e.distribute(i, t, i.internalWidth);
				else if (t.length > 0) {
					let n = t[0];
					e.moveBlockTo(i, n, (i.internalWidth - e.blockLength(i, n)) / 2);
				}
			} else i.numberOfSubviews === 1 ? i.centerSubViewHorizontally() : (i.distributeHorizontally(), i.stickSubViewsTo("BOTTOM"));
		}
	}
	layoutWithKerningLines(e, t, n, r, i, a, o) {
		let s = this.currentView, c = this.style.geometry, l = s.maximalWidthOfSubView, u = l;
		t && !r && u < i && (u = i), s.width = u, this.layoutLines(e, u);
		for (let e of s.subviews) e.position.x = 0;
		let d = this.packer("VERTICAL"), f = d.pack(s), p = o ? this.uniformScale(l, f, n, a) : 1, m = c.maxCadratHeight / p;
		n && f < m && (f = m), s.height = f;
		let h = d.blocks(s);
		if (h.length > 1) d.distribute(s, h, s.internalHeight);
		else if (h.length > 0) {
			let e = h[0], t = s.internalHeight - d.blockLength(s, e);
			d.moveBlockTo(s, e, this.centerSigns ? t / 2 : t);
		}
		return p;
	}
	layoutKerningOnly(e) {
		let t = this.style.geometry, n = 0, r = 0;
		e.isEmbedded() || (this.currentTextOrientation === "HORIZONTAL" ? r = t.maxCadratHeight : n = t.maxCadratWidth);
		let i = this.currentView;
		i.width = n, i.height = r;
		for (let e of i.subviews) e.position = {
			x: n / 2,
			y: r / 2
		};
	}
	packer(e) {
		return new Yr(this.kerner, e, this.style.geometry.innerQuadratSkip);
	}
	fitLoneSignsToColumnWidth(e, t) {
		let n = this.style.geometry, r = this.currentView;
		for (let i = 0; i < r.numberOfSubviews; i++) {
			if (r.getSubView(i).numberOfSubviews !== 1) continue;
			let a = e.getHBox(i).children[0];
			if (!a.containsOnlyOneSign()) continue;
			let o = a.getLoneSign(), s = r.getSubView(i).getSubView(0), c = this.hieroglyphsDrawer.getHeightOfA1();
			o.relativeSize === 100 && s.internalWidth >= n.largeSignSizeRatio * c && s.internalHeight <= n.smallSignSizeRatio * c && (s.reScale(t / s.width), r.getSubView(i).fitToSubViews(!0));
		}
	}
}, di = -1, H = class {
	currentPoint = {
		x: 0,
		y: 0
	};
	tabMarks = [];
	zoneArea;
	views = [];
	units = [];
	columnEnd;
	constructor(e, t) {
		this.zoneArea = new F(0, 0, e, t);
	}
	add(e) {
		e.position = {
			x: this.currentPoint.x + e.deltaBaseX,
			y: this.currentPoint.y + e.deltaBaseY
		}, this.zoneArea.add(new F(e.position.x, e.position.y, e.width, e.height)), this.views.push(e), this.units.push([e]);
	}
	addColumnEnd(e) {
		e.position = {
			x: this.currentPoint.x + e.deltaBaseX,
			y: this.currentPoint.y + e.deltaBaseY
		}, this.zoneArea.add(new F(e.position.x, e.position.y, e.width, e.height)), this.views.push(e), this.columnEnd = e;
	}
	addKerned(e) {
		let t = this.units[this.units.length - 1];
		t === void 0 ? this.add(e) : (e.position = {
			x: this.currentPoint.x + e.deltaBaseX,
			y: this.currentPoint.y + e.deltaBaseY
		}, this.zoneArea.add(new F(e.position.x, e.position.y, e.width, e.height)), this.views.push(e), t.push(e));
	}
	addRun(e, t) {
		e.forEach((e, n) => {
			e.position = {
				x: this.currentPoint.x + t[n] + e.deltaBaseX,
				y: this.currentPoint.y + e.deltaBaseY
			}, this.zoneArea.add(new F(e.position.x, e.position.y, e.width, e.height)), this.views.push(e);
		}), this.units.push([...e]);
	}
	addTab(e, t, n) {
		let r = this.tabMarks.length === 0 ? 0 : this.tabMarks[this.tabMarks.length - 1].index, i = A.resolveIndex(t, r);
		return t > 0 && t <= r && console.warn(`%tab[n=${t}] after tab stop ${r} in the same line: using ${i}`), e.position = {
			x: this.currentPoint.x + e.deltaBaseX,
			y: this.currentPoint.y + e.deltaBaseY
		}, this.views.push(e), this.tabMarks.push({
			unitIndex: this.units.length,
			index: i,
			alignment: n,
			view: e
		}), i;
	}
	hasTabs() {
		return this.tabMarks.length > 0;
	}
	tabCells() {
		let e = [], t = 0, n = 0;
		for (let r of this.tabMarks) e.push({
			startTab: t,
			endTab: r.index,
			alignment: r.alignment,
			units: this.units.slice(n, r.unitIndex)
		}), t = r.index, n = r.unitIndex;
		return e.push({
			startTab: t,
			endTab: di,
			alignment: "START",
			units: this.units.slice(n)
		}), e;
	}
	placeTabViews(e, t, n) {
		for (let r of this.tabMarks) n ? r.view.position.y = e + t[r.index] : r.view.position.x = e + t[r.index];
	}
	computeNewSizeWith(e) {
		let t = this.zoneArea.clone();
		return t.add(new F(this.currentPoint.x + e.deltaBaseX, this.currentPoint.y + e.deltaBaseY, e.width, e.height)), t;
	}
	get width() {
		return this.zoneArea.width;
	}
	get height() {
		return this.zoneArea.height;
	}
	isEmpty() {
		return this.zoneArea.isEmpty();
	}
	get minX() {
		return this.zoneArea.minX;
	}
	get minY() {
		return this.zoneArea.minY;
	}
	get maxX() {
		return this.zoneArea.maxX;
	}
	moveCurrentPoint(e, t) {
		this.currentPoint.x += e, this.currentPoint.y += t;
	}
	translateBy(e) {
		for (let t of this.views) t.position.x += e.x, t.position.y += e.y;
	}
	alignTo(e, t, n) {
		this.alignAlong(!1, e, t, n);
	}
	alignVerticallyTo(e, t, n) {
		this.alignAlong(!0, e, t, n);
	}
	alignAlong(e, t, n, r) {
		switch (t) {
			case "START": break;
			case "END": {
				let t = this.visibleExtent(e);
				t && this.shift(e, n + r - t[1]);
				break;
			}
			case "CENTER":
				this.centerIn(e, n, r);
				break;
			case "JUSTIFY": this.justifyTo(e, n, r);
		}
	}
	justifyWidthTo(e, t) {
		this.justifyTo(!1, e, t);
	}
	justifyTo(e, t, n) {
		gi(this.units, e, t, n);
	}
	visibleExtent(e) {
		let t = Infinity, n = -Infinity;
		for (let r of this.views) {
			let i = r === this.columnEnd ? 0 : pi(r, e);
			i > 0 && (t = Math.min(t, fi(r, e)), n = Math.max(n, fi(r, e) + i));
		}
		return t > n ? null : [t, n];
	}
	getViews() {
		return this.views;
	}
	get visibleWidth() {
		let e = this.visibleExtent(!1);
		return e ? e[1] - e[0] : 0;
	}
	visibleBounds(e, t) {
		let n = this.visibleExtent(!1);
		return n ? new F(n[0], e, n[1] - n[0], t) : null;
	}
	visibleVerticalBounds(e, t) {
		let n = this.visibleExtent(!0);
		return n ? new F(e, n[0], t, n[1] - n[0]) : null;
	}
	shift(e, t) {
		this.translateBy(e ? {
			x: 0,
			y: t
		} : {
			x: t,
			y: 0
		});
	}
	centerIn(e, t, n) {
		let r = this.visibleExtent(e);
		if (!r) return;
		let i = t + (n - (r[1] - r[0])) / 2;
		this.shift(e, i - r[0]);
	}
};
function fi(e, t) {
	return t ? e.position.y : e.position.x;
}
function pi(e, t) {
	return t ? e.height : e.width;
}
function mi(e, t) {
	return Math.min(...e.map((e) => fi(e, t)));
}
function hi(e, t) {
	return e.length === 1 ? pi(e[0], t) : Math.max(...e.map((e) => fi(e, t) + pi(e, t))) - mi(e, t);
}
function gi(e, t, n, r) {
	let i = 0, a = [];
	for (let n of e) {
		let e = hi(n, t);
		i += e, e !== 0 && a.push(n);
	}
	let o = r - i;
	if (a.length > 1 && o > 0) {
		let e = o / (a.length - 1), r = n;
		for (let n of a) xi(n, r, t), r += hi(n, t) + e;
	}
}
function _i(e, t) {
	let n = Infinity, r = -Infinity;
	for (let i of e) for (let e of i) {
		let i = pi(e, t);
		i > 0 && (n = Math.min(n, fi(e, t)), r = Math.max(r, fi(e, t) + i));
	}
	return n > r ? null : [n, r];
}
function vi(e, t) {
	let n = _i(e, t);
	return n === null ? 0 : n[1] - n[0];
}
function yi(e, t, n, r, i) {
	let a = _i(e, i);
	if (a === null) return;
	let o = a[1] - a[0], s = n;
	t === "END" ? s = n + r - o : t === "CENTER" && (s = n + (r - o) / 2);
	let c = s - a[0];
	for (let t of e) for (let e of t) i ? e.position.y += c : e.position.x += c;
	t === "JUSTIFY" && gi(e, i, n, r);
}
var bi = class {
	vertical;
	gap;
	fill;
	constructor(e, t, n) {
		this.vertical = e, this.gap = t, this.fill = n;
	}
	apply(e, t, n) {
		let r = e.map((e) => e.line.tabCells()), i = 0;
		for (let e of r) for (let t of e) i = Math.max(i, t.endTab);
		let a = this.tabPositions(r, i), o = t > 0 ? t : n;
		if (t <= 0) for (let e of r) {
			let t = e[e.length - 1];
			o = Math.max(o, a[t.startTab] + this.size(t));
		}
		return e.forEach((e, t) => {
			for (let n of r[t]) {
				let t = a[n.startTab], r = n.endTab === di, i = r ? o : a[n.endTab] - this.gap, s = Math.max(i - t, this.size(n)), c = r ? e.lastCellAlignment : n.alignment;
				this.fill !== void 0 && this.fill.fillCell(n.units, e.origin + t, s) || yi(n.units, c, e.origin + t, s, this.vertical);
			}
			e.line.placeTabViews(e.origin, a, this.vertical);
		}), a;
	}
	tabPositions(e, t) {
		let n = [];
		for (let e = 0; e <= t; e++) n.push([]);
		for (let t of e) for (let e of t) e.endTab !== di && n[e.endTab].push(e);
		let r = Array(t + 1).fill(0);
		for (let e = 1; e <= t; e++) {
			let t = r[e - 1];
			for (let i of n[e]) {
				let e = this.size(i);
				e > 0 && (t = Math.max(t, r[i.startTab] + e + this.gap));
			}
			r[e] = t;
		}
		return r;
	}
	size(e) {
		return vi(e.units, this.vertical);
	}
};
function xi(e, t, n) {
	let r = t - mi(e, n);
	for (let t of e) n ? t.position.y += r : t.position.x += r;
}
var Si = .01, Ci = class e {
	vertical;
	filler;
	stretches;
	laidOutLengths = /* @__PURE__ */ new Map();
	constructor(e, t, n) {
		this.vertical = e, this.filler = t, this.stretches = n;
	}
	static isFillingAnnotation(e) {
		return e.isFilling && e.model instanceof gt;
	}
	resize(e, t) {
		e.model instanceof j ? this.filler(e, t) : this.setLength(e, t);
	}
	overhang(t) {
		let n = this.vertical ? t.visibleVerticalBounds(0, 0) : t.visibleBounds(0, 0);
		if (n === null) return 0;
		let r = this.vertical ? n.maxY : n.maxX, i = 0;
		for (let n of t.getViews()) if (e.isFillingAnnotation(n)) {
			let e = this.vertical ? n.position.y : n.position.x;
			i = Math.max(i, e + n.naturalLength - r);
		}
		return i;
	}
	fillCell(t, n, r) {
		if (!this.stretches) return !1;
		let i = t.flat(), a = i.filter((t) => e.isFillingAnnotation(t));
		if (a.length === 0) return !1;
		let o = Infinity;
		for (let e of i) o = Math.min(o, this.coordinate(e));
		for (let e of i) this.move(e, n - o);
		let s = -Infinity;
		for (let e of i) s = Math.max(s, this.coordinate(e) + this.length(e));
		let c = Math.max(0, n + r - s) / a.length, l = 0;
		for (let e of i) if (l !== 0 && this.move(e, l), a.includes(e)) {
			this.laidOutLengths.delete(e);
			let t = e.naturalLength + (c > Si ? c : 0);
			this.setLength(e, t), l += t - e.naturalLength;
		}
		return !0;
	}
	prepare(e) {
		if (!e.isFilling) return;
		let t = this.length(e);
		Math.abs(t - e.naturalLength) > Si && (this.laidOutLengths.set(e, t), this.setLength(e, e.naturalLength));
	}
	fillLine(e, t) {
		let n = e.getViews(), r = n.filter((e) => e.isFilling).length;
		if (r === 0) return !1;
		let i = Math.max(0, t - this.overhang(e)) / r, a = 0, o = !1;
		for (let e of n) {
			if (a !== 0 && this.move(e, a), !e.isFilling) continue;
			let t = e.naturalLength, n = i > Si ? t + i : t, r = this.laidOutLengths.get(e);
			this.laidOutLengths.delete(e), r !== void 0 && Math.abs(r - n) <= Si ? this.setLength(e, r) : (r !== void 0 || n > t) && this.resize(e, n);
			let s = this.length(e) - t;
			o ||= s !== 0, a += s;
		}
		return o;
	}
	finish() {
		for (let e of this.laidOutLengths.keys()) this.resize(e, e.naturalLength);
		this.laidOutLengths.clear();
	}
	length(e) {
		return this.vertical ? e.height : e.width;
	}
	coordinate(e) {
		return this.vertical ? e.position.y : e.position.x;
	}
	setLength(e, t) {
		this.vertical ? e.height = t : e.width = t;
	}
	move(e, t) {
		this.vertical ? e.position.y += t : e.position.x += t;
	}
};
function wi(e) {
	let t = [];
	for (let n = 0; n + 1 < e.length; n++) t.push((e[n][1] + e[n + 1][0]) / 2);
	return t;
}
var Ti = class {
	kerner;
	axis;
	skip;
	kernedGroup = [];
	pendingKerning = !1;
	kerningViews = [];
	constructor(e, t, n) {
		this.kerner = e, this.axis = t, this.skip = n;
	}
	get isPending() {
		return this.pendingKerning;
	}
	reset() {
		this.kernedGroup.length = 0, this.pendingKerning = !1, this.kerningViews.length = 0;
	}
	add(e, t) {
		let n = V(t), r = this.axis === "HORIZONTAL";
		if (n !== void 0) return this.pendingKerning ||= this.kernedGroup.length > 0 && n === this.axis, e.addKerned(t), this.kerningViews.push(t), !1;
		if (this.pendingKerning) {
			t.position = {
				x: e.currentPoint.x + t.deltaBaseX,
				y: e.currentPoint.y + t.deltaBaseY
			};
			let n = this.kerner.shift(this.kernedGroup, t, this.axis, this.skip);
			r ? e.moveCurrentPoint(-n, 0) : e.moveCurrentPoint(0, -n), e.addKerned(t);
		} else e.add(t);
		let i = this.kernedGroup[this.kernedGroup.length - 1];
		if (i !== void 0) {
			if (r) {
				let e = (i.position.x + i.width + t.position.x) / 2;
				for (let t of this.kerningViews) t.position.x = e - t.width / 2;
			} else {
				let e = (i.position.y + i.height + t.position.y) / 2;
				for (let t of this.kerningViews) t.position.y = e - t.height / 2;
			}
		}
		return this.kerningViews.length = 0, this.pendingKerning || (this.kernedGroup.length = 0), this.pendingKerning = !1, this.kernedGroup.push(t), !0;
	}
}, Ei = class extends C {
	documentView;
	style;
	documentArea = new F();
	zone = new H(0, 0);
	alignedLines = [];
	alignments = [];
	currentLogicalLine = [];
	previousAlignment = "START";
	lineExtents = [];
	zoneOriginPosition = {
		x: 0,
		y: 0
	};
	currentTextDirection;
	subView;
	addTopMargin = !0;
	pageIndex = 0;
	kerning;
	tabGap = -1;
	wrappedLogicalLine = !1;
	tabbedLines = /* @__PURE__ */ new Set();
	fillLayout;
	constructor(e, t, n) {
		super(), this.documentView = e, this.style = t, this.currentTextDirection = t.options.textDirection, this.kerning = new Ti(n, "HORIZONTAL", t.geometry.smallSkip);
	}
	enableTabs(e) {
		this.tabGap = Math.max(0, e);
	}
	get tabsEnabled() {
		return this.tabGap >= 0;
	}
	enableFill(e, t) {
		this.fillLayout = new Ci(!1, e, t);
	}
	layoutElement(e) {
		this.subView = e, this.fillLayout?.prepare(e), e.position = {
			x: 0,
			y: 0
		}, e.model.accept(this);
	}
	layoutTextRun(e, t) {
		this.kerning.reset();
		let n = this.currentTextDirection !== "LEFT_TO_RIGHT", r = t.length;
		if (!R(this.style.geometry)) {
			this.placeRunPart(e, t, 0, r, n);
			return;
		}
		let i = [], a = [];
		for (let e of t) {
			let t = e.model;
			i.push(ei.canBreakAfter(t)), a.push(t.isSpace());
		}
		let o = 0;
		for (; o < r;) {
			let s = this.runPartEnd(e, o, i, a);
			this.placeRunPart(e, t, o, s, n), o = s, o < r && this.wrapLine();
		}
	}
	placeRunPart(e, t, n, r, i) {
		this.zone.addRun(t.slice(n, r), e.layoutOffsets(i, n, r));
		let a = e.partWidth(n, r);
		a !== 0 && this.zone.moveCurrentPoint(a + this.style.geometry.smallSkip, 0);
	}
	runPartEnd(e, t, n, r) {
		let i = this.fittingEnd(e, t, n, r, !0);
		return i > t || !this.zone.isEmpty() && (this.wrapLine(), i = this.fittingEnd(e, t, n, r, !0), i > t) ? i : Math.max(t + 1, this.fittingEnd(e, t, n, r, !1));
	}
	fittingEnd(e, t, n, r, i) {
		let a = this.maxLineWidth() - this.zone.currentPoint.x, o = n.length, s = t;
		for (let c = t + 1; c <= o; c++) {
			let l = c;
			for (; l > t + 1 && r[l - 1];) l--;
			if (e.partWidth(t, l) > a) break;
			(!i || c === o || n[c - 1]) && (s = c);
		}
		return s;
	}
	endLayout() {
		let e = this.style.geometry;
		this.zone.isEmpty() || this.flushZone(), this.endLogicalLine(this.previousAlignment), this.fitRules(), this.layoutTabs(), this.fillZones(), this.style.options.ignoreLineAlignment || this.alignLines(), wr(e.page) && this.documentArea.add(new F(0, 0, e.page.pageWidth, this.pageIndex * Tr(e.page) + e.page.pageHeight)), this.documentArea.addPoint(this.documentArea.maxX + e.leftMargin, this.documentArea.minY + e.topMargin);
	}
	endLogicalLine(e) {
		this.currentLogicalLine.forEach((t, n) => {
			let r = e, i = n > 0 && n === this.currentLogicalLine.length - 1;
			r === "JUSTIFY" && i && (r = "START"), this.alignedLines.push(t), this.alignments.push(r);
		}), this.currentLogicalLine.length = 0;
	}
	fitRules() {
		let e = this.style.geometry;
		if (R(e)) return;
		let t = 0, n = !1;
		for (let r of this.alignedLines) {
			n ||= r.line.getViews().some((e) => e.model instanceof ht);
			let i = r.line.visibleBounds(0, 0);
			i && (t = Math.max(t, i.maxX - e.leftMargin));
		}
		if (n) for (let n of this.alignedLines) {
			let r = !1;
			for (let i of n.line.getViews()) {
				if (!(i.model instanceof ht)) continue;
				let n = t - (i.position.x - e.leftMargin);
				n > i.width && (i.width = n, r = !0);
			}
			if (!r) continue;
			let i = n.line.visibleBounds(n.top, n.height);
			i && this.documentArea.add(i);
		}
	}
	layoutTabs() {
		if (!this.tabsEnabled) return;
		let e = this.style.geometry, t = e.leftMargin, n = this.style.options.ignoreLineAlignment, r = [], i = 0;
		if (this.alignedLines.forEach((e, a) => {
			let o = e.line;
			if (o.hasTabs()) r.push({
				line: o,
				origin: t,
				lastCellAlignment: n ? "START" : this.alignments[a]
			}), this.tabbedLines.add(o);
			else {
				let e = o.visibleBounds(0, 0);
				e && (i = Math.max(i, e.maxX - t));
			}
		}), r.length === 0) return;
		let a = R(e) ? this.maxLineWidth() : 0;
		new bi(!1, this.tabGap, this.fillLayout).apply(r, a, i);
		for (let e of this.alignedLines) {
			if (!this.tabbedLines.has(e.line)) continue;
			let t = e.line.visibleBounds(e.top, e.height);
			t && this.documentArea.add(t);
		}
	}
	fillZones() {
		let e = this.fillLayout;
		if (e !== void 0) {
			if (e.stretches) {
				let t = this.style.geometry, n = t.leftMargin, r = 0;
				if (R(t)) r = this.maxLineWidth();
				else for (let e of this.alignedLines) {
					let t = e.line.visibleBounds(0, 0);
					t && (r = Math.max(r, t.maxX - n));
				}
				for (let t of this.alignedLines) {
					if (this.tabbedLines.has(t.line)) continue;
					let i = t.line.visibleBounds(0, 0), a = i ? i.maxX - n : 0;
					if (e.fillLine(t.line, r - a)) {
						let e = t.line.visibleBounds(t.top, t.height);
						e && this.documentArea.add(e);
					}
				}
			}
			e.finish();
		}
	}
	alignLines() {
		if (!this.alignments.some((e) => e !== "START")) return;
		let e = this.style.geometry, t = 0;
		if (R(e)) t = this.maxLineWidth();
		else for (let n of this.alignedLines) {
			let r = n.line.visibleBounds(0, 0);
			r && (t = Math.max(t, r.maxX - e.leftMargin));
		}
		this.alignedLines.forEach((n, r) => {
			let i = this.alignments[r];
			if (i === "START" || this.tabbedLines.has(n.line)) return;
			n.line.alignTo(i, e.leftMargin, t);
			let a = n.line.visibleBounds(n.top, n.height);
			a && this.documentArea.add(a);
		});
	}
	maxLineWidth() {
		return kr(this.style.geometry);
	}
	wouldOverflow(e) {
		return R(this.style.geometry) && !this.zone.isEmpty() && e > this.maxLineWidth();
	}
	wrapLine() {
		this.kerning.reset(), this.wrappedLogicalLine = !0;
		let e = this.zone.height + this.zone.minY + this.style.geometry.lineSkip;
		this.flushZone(), this.startNextZone(e);
	}
	startNextZone(e) {
		this.zone = new H(0, this.style.geometry.maxCadratHeight), this.zoneOriginPosition.y += e, this.addTopMargin = !1;
	}
	separatorPositions() {
		return wi(this.lineExtents);
	}
	startLayout() {
		this.alignedLines.length = 0, this.alignments.length = 0, this.currentLogicalLine.length = 0, this.tabbedLines.clear(), this.wrappedLogicalLine = !1, this.previousAlignment = "START", this.pageIndex = 0, this.lineExtents.length = 0, this.addTopMargin = !0, this.documentView.reset(), this.documentView.direction = this.currentTextDirection, this.initZoneForPage();
	}
	initZoneForPage() {
		this.zone = new H(0, this.style.geometry.maxCadratHeight), this.zoneOriginPosition = {
			x: 0,
			y: 0
		};
	}
	avoidPageBottom(e) {
		let t = this.style.geometry.page, n = this.pageIndex * Tr(t), r = this.zoneOriginPosition.y + e;
		r + this.zone.height > n + t.pageHeight - t.marginBottom && r > n + t.marginTop + .001 && (this.pageIndex++, this.zoneOriginPosition.y = this.pageIndex * Tr(t) + t.marginTop - e);
	}
	flushZone(e = !0) {
		let t = this.style.geometry, n = t.leftMargin, r = this.addTopMargin ? t.topMargin : 0, i = this.zone.minX, a = this.zone.minY;
		e && wr(t.page) && this.avoidPageBottom(r), this.zoneOriginPosition.y = this.zoneOriginPosition.y + r - a, this.zoneOriginPosition.x = n - i, this.zone.translateBy(this.zoneOriginPosition), this.documentArea.add(new F(this.zoneOriginPosition.x + i, this.zoneOriginPosition.y + a, this.zone.width, this.zone.height)), e && (this.lineExtents.push([this.zoneOriginPosition.y + a, this.zoneOriginPosition.y + a + this.zone.height]), this.currentLogicalLine.push({
			line: this.zone,
			top: this.zoneOriginPosition.y + a,
			height: this.zone.height
		}));
	}
	visitLineBreak(e) {
		this.kerning.reset();
		let t = this.style.geometry, n = this.zone.height + this.zone.minY + t.lineSkip;
		e.spacing !== 100 && (n = n * e.spacing / 100), this.zone.add(this.subView), this.flushZone(), this.endLogicalLine(e.alignment), this.previousAlignment = e.alignment, this.wrappedLogicalLine = !1, this.startNextZone(n);
	}
	visitPageBreak(e) {
		this.kerning.reset();
		let t = this.style.geometry, n = this.zone.height;
		wr(t.page) && this.zone.add(this.subView), this.flushZone(), this.endLogicalLine(e.alignment), this.previousAlignment = e.alignment, this.wrappedLogicalLine = !1, wr(t.page) ? (this.pageIndex++, this.zone = new H(0, t.maxCadratHeight), this.zoneOriginPosition.y = this.pageIndex * Tr(t.page)) : this.style.options.paged ? this.initZoneForPage() : (this.zone = new H(0, 0), this.zoneOriginPosition.y += t.lineSkip + n, this.subView.width = 32, this.subView.height = t.lineSkip, this.zone.add(this.subView), this.flushZone(!1), this.zone = new H(0, t.maxCadratHeight)), this.addTopMargin = !0;
	}
	visitAbsoluteTab(e) {
		if (this.kerning.reset(), this.tabsEnabled && this.zone.hasTabs()) {
			this.zone.add(this.subView);
			return;
		}
		let t = e.stopPos * this.style.geometry.tabUnitWidth;
		this.zone.currentPoint.x = t, this.zone.currentPoint.y = 0, this.zone.add(this.subView);
	}
	visitTab(e) {
		this.kerning.reset(), this.tabsEnabled && !this.wrappedLogicalLine ? this.zone.addTab(this.subView, e.index, e.alignment) : this.zone.add(this.subView);
	}
	visitDefault(e) {
		let t = 0;
		(this.subView.width !== 0 || this.subView.isFilling) && (t = this.subView.width + this.style.geometry.smallSkip), V(this.subView) === void 0 && !this.kerning.isPending && this.subView.width !== 0 && this.wouldOverflow(this.zone.computeNewSizeWith(this.subView).maxX) && this.wrapLine(), this.kerning.add(this.zone, this.subView) && this.zone.moveCurrentPoint(t, 0);
	}
}, Di = class extends C {
	documentView;
	documentArea = new F();
	zone;
	zoneStart = {
		x: 0,
		y: 0
	};
	style;
	currentTextDirection;
	subView;
	kerning;
	columnExtents = [];
	placedColumns = [];
	alignments = [];
	previousAlignment = "START";
	tabGap = -1;
	tabbedColumns = /* @__PURE__ */ new Set();
	fillLayout;
	constructor(e, t, n) {
		super(), this.documentView = e, this.style = t, this.currentTextDirection = t.options.textDirection, this.kerning = new Ti(n, "VERTICAL", t.geometry.smallSkip);
	}
	enableTabs(e) {
		this.tabGap = Math.max(0, e);
	}
	get tabsEnabled() {
		return this.tabGap >= 0;
	}
	enableFill(e, t) {
		this.fillLayout = new Ci(!0, e, t);
	}
	layoutElement(e) {
		this.subView = e, this.fillLayout?.prepare(e), e.model.accept(this);
	}
	layoutTextRun(e, t) {
		this.kerning.reset();
		let n = this.currentTextDirection !== "LEFT_TO_RIGHT", r = 0;
		for (let e of t) e.deltaBaseY = 0, r = Math.max(r, e.height);
		this.zone.addRun(t, e.layoutOffsets(n)), r !== 0 && this.zone.moveCurrentPoint(0, r + this.style.geometry.columnQuadratSkip);
	}
	endLayout() {
		this.zone.isEmpty() || this.flushZone(this.previousAlignment), this.layoutTabs(), this.fillZones(), this.alignColumns(), this.documentArea.addPoint(this.documentArea.maxX + this.style.geometry.leftMargin, this.documentArea.minY);
	}
	separatorPositions() {
		return wi(this.columnExtents);
	}
	startLayout() {
		this.columnExtents.length = 0, this.placedColumns.length = 0, this.alignments.length = 0, this.tabbedColumns.clear(), this.previousAlignment = "START", this.documentView.reset(), this.style = B(this.style, { options: { textOrientation: "VERTICAL" } }), this.documentView.direction = this.currentTextDirection, this.zone = this.createNewZone(), this.zoneStart = {
			x: this.style.geometry.leftMargin,
			y: 0
		};
	}
	createNewZone() {
		let e = new H(0, 0);
		return e.moveCurrentPoint(0, this.style.geometry.topMargin), e;
	}
	layoutTabs() {
		if (!this.tabsEnabled) return;
		let e = [], t = 0;
		if (this.placedColumns.forEach((n, r) => {
			if (n.column.hasTabs()) e.push({
				line: n.column,
				origin: n.top,
				lastCellAlignment: this.alignments[r]
			}), this.tabbedColumns.add(n.column);
			else {
				let e = n.column.visibleVerticalBounds(0, 0);
				e && (t = Math.max(t, e.maxY - n.top));
			}
		}), e.length !== 0) {
			new bi(!0, this.tabGap, this.fillLayout).apply(e, Ar(this.style.geometry), t);
			for (let e of this.placedColumns) {
				if (!this.tabbedColumns.has(e.column)) continue;
				let t = e.column.visibleVerticalBounds(e.left, e.width);
				t && this.documentArea.add(t);
			}
		}
	}
	fillZones() {
		let e = this.fillLayout;
		if (e !== void 0) {
			if (e.stretches) {
				let t = Ar(this.style.geometry);
				if (t <= 0) for (let e of this.placedColumns) {
					let n = e.column.visibleVerticalBounds(0, 0);
					n && (t = Math.max(t, n.maxY - e.top));
				}
				for (let n of this.placedColumns) {
					if (this.tabbedColumns.has(n.column)) continue;
					let r = n.column.visibleVerticalBounds(0, 0), i = r ? r.maxY - n.top : 0;
					if (e.fillLine(n.column, t - i)) {
						let e = n.column.visibleVerticalBounds(n.left, n.width);
						e && this.documentArea.add(e);
					}
				}
			}
			e.finish();
		}
	}
	alignColumns() {
		if (this.alignments.every((e) => e === "START")) return;
		let e = Ar(this.style.geometry);
		if (e <= 0) for (let t of this.placedColumns) {
			let n = t.column.visibleVerticalBounds(0, 0);
			n && (e = Math.max(e, n.maxY - t.top));
		}
		this.placedColumns.forEach((t, n) => {
			let r = this.alignments[n];
			if (r === "START" || this.tabbedColumns.has(t.column)) return;
			t.column.alignVerticallyTo(r, t.top, e);
			let i = t.column.visibleVerticalBounds(t.left, t.width);
			i && this.documentArea.add(i);
		});
	}
	flushZone(e) {
		this.zoneStart.y += -this.zone.minY, this.zoneStart.x += -this.zone.minX, this.zone.translateBy(this.zoneStart), this.columnExtents.push([this.zoneStart.x, this.zoneStart.x + this.zone.width]), this.placedColumns.push({
			column: this.zone,
			top: this.zoneStart.y + this.style.geometry.topMargin,
			left: this.zoneStart.x,
			width: this.zone.width
		}), this.alignments.push(e), this.documentArea.add(new F(this.zoneStart.x, this.zoneStart.y, this.zone.width, this.zone.height));
	}
	visitLineBreak(e) {
		this.endColumn(e.alignment);
	}
	endColumn(e) {
		this.kerning.reset(), this.subView.height = .1, this.subView.width = this.style.geometry.maxCadratWidth, this.zone.addColumnEnd(this.subView), this.flushZone(e), this.previousAlignment = e, this.zoneStart.x += this.zone.width + this.style.geometry.columnSkip, this.zone = this.createNewZone();
	}
	visitPageBreak(e) {
		this.style.options.paged || this.endColumn(e.alignment);
	}
	visitAbsoluteTab(e) {
		this.visitDefault(e);
	}
	visitTab(e) {
		this.kerning.reset(), this.tabsEnabled ? this.zone.addTab(this.subView, e.index, e.alignment) : this.visitDefault(e);
	}
	visitDefault(e) {
		this.kerning.add(this.zone, this.subView) && (this.subView.height !== 0 || this.subView.isFilling) && this.zone.moveCurrentPoint(0, this.subView.height + this.style.geometry.columnQuadratSkip);
	}
};
function Oi(e, t) {
	return e.map((e) => ({
		...e,
		path: L(e.path, [
			-1,
			0,
			0,
			1,
			t,
			0
		])
	}));
}
// packages/core/src/render/codes.ts
function ki(e, t) {
	let n = /* @__PURE__ */ new Set(), r = (e) => {
		if (e instanceof Ze) n.add(t.canonicalCode(e.code));
		else for (let t of e.children) r(t);
	};
	return r(e), n;
}
// packages/core/src/render/svg-writer.ts
function U(e) {
	let t = Math.round(e * 1e3) / 1e3;
	return Object.is(t, -0) ? "0" : String(t);
}
function W(e) {
	return e.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "").replace(/[&<>"']/g, (e) => `&#${e.charCodeAt(0)};`);
}
var G = class {
	d = "";
	moveTo(e, t) {
		return this.d += `M${U(e)} ${U(t)}`, this;
	}
	lineTo(e, t) {
		return this.d += `L${U(e)} ${U(t)}`, this;
	}
	curveTo(e, t, n, r, i, a) {
		return this.d += `C${U(e)} ${U(t)} ${U(n)} ${U(r)} ${U(i)} ${U(a)}`, this;
	}
	line(e, t, n, r) {
		return this.moveTo(e, t).lineTo(n, r);
	}
	rect(e, t, n, r) {
		return this.d += `M${U(e)} ${U(t)}h${U(n)}v${U(r)}h${U(-n)}Z`, this;
	}
	closePath() {
		return this.d += "Z", this;
	}
	isEmpty() {
		return this.d === "";
	}
	toString() {
		return this.d;
	}
};
function K(e, t, n) {
	let r = e.toString();
	return r === "" ? "" : `<path d="${r}" fill="none" stroke="${t}" stroke-width="${U(n)}" stroke-linecap="square" stroke-miterlimit="10"/>`;
}
function Ai(e, t, n = !1) {
	let r = e.toString();
	return r === "" ? "" : `<path d="${r}" fill="${t}"${n ? " fill-rule=\"evenodd\"" : ""}/>`;
}
// packages/core/src/render/cartouches.ts
var q = (e, t) => ({
	x: e,
	y: t
});
function ji(e, t, n, r, i, a = t.options.textDirection, o = t.options.textOrientation) {
	let s = new Mi(t, a, o, n, r, i), c = o === "HORIZONTAL";
	switch (e.type) {
		case "CASTLE": return c ? s.enclosureHorizontal(e) : s.enclosureVertical(e);
		case "SEREKH": return c ? s.serekhHorizontal(e) : s.serekhVertical(e);
		case "HWT": return c ? s.hwtHorizontal(e) : s.hwtVertical(e);
		case "CIRCULAR_ENCLOSURE": return c ? s.circularHorizontal(e) : s.circularVertical(e);
		default: return c ? s.normalHorizontal(e) : s.normalVertical(e);
	}
}
var Mi = class {
	style;
	direction;
	orientation;
	width;
	height;
	color;
	lines = new G();
	fineLines = new G();
	fills = new G();
	constructor(e, t, n, r, i, a) {
		this.style = e, this.direction = t, this.orientation = n, this.width = r, this.height = i, this.color = a;
	}
	result() {
		let e = this.style.geometry;
		return K(this.lines, this.color, e.cartoucheLineWidth) + K(this.fineLines, this.color, e.fineLineWidth) + Ai(this.fills, this.color);
	}
	line(e, t, n = !1) {
		(n ? this.fineLines : this.lines).line(e.x, e.y, t.x, t.y);
	}
	sides(e) {
		return this.direction === "LEFT_TO_RIGHT" ? [e.startPart, e.endPart] : [e.endPart, e.startPart];
	}
	partLength(e, t) {
		return Gr(this.style, e.type, t);
	}
	horizontalCorners(e, t) {
		let n = this.style.geometry.cartoucheLineWidth / 2;
		return [
			q(e, n),
			q(e, this.height - n),
			q(this.width - t, n),
			q(this.width - t, this.height - n)
		];
	}
	verticalCorners(e, t) {
		let n = this.style.geometry.cartoucheLineWidth / 2;
		return [
			q(this.width - n, e),
			q(n, e),
			q(this.width - n, this.height - n - t),
			q(n, this.height - n - t)
		];
	}
	normalHorizontal(e) {
		let t = this.style.geometry, [n, r] = this.sides(e), [i, a, o, s] = this.horizontalCorners(this.partLength(e, n), this.partLength(e, r)), c = t.cartoucheLineWidth / 2, l = t.cartoucheLoopLength / 3;
		if (n !== 0) {
			let e = c;
			n === 2 && (e += t.cartoucheLineWidth, this.lines.line(c * 1.5, i.y, c * 1.5, a.y)), this.lines.moveTo(i.x, i.y).curveTo(e - l, i.y, e - l, a.y, a.x, a.y);
		}
		if (this.line(i, o), this.line(a, s), r !== 0) {
			let e = -c;
			r === 2 && (e += -t.cartoucheLineWidth, this.lines.line(this.width - c * 1.5, o.y, this.width - c * 1.5, s.y)), this.lines.moveTo(o.x, o.y).curveTo(this.width + l + e, o.y, this.width + l + e, s.y, s.x, s.y);
		}
		return this.result();
	}
	normalVertical(e) {
		let t = this.style.geometry, n = this.partLength(e, e.startPart), r = this.partLength(e, e.endPart), i = t.cartoucheLineWidth / 2, a = i, o = q(this.width - a, n), s = q(a, n), c = q(this.width - a, this.height - r), l = q(a, this.height - r), u = t.cartoucheLoopLength / 3;
		if (e.startPart !== 0) {
			let n = i;
			e.startPart === 2 && (n += t.cartoucheLineWidth, this.lines.line(s.x, i * 1.5, o.x, i * 1.5)), this.lines.moveTo(o.x, o.y).curveTo(o.x, n - u, s.x, n - u, s.x, s.y);
		}
		if (this.line(o, c), this.line(s, l), e.endPart !== 0) {
			let n = -i;
			e.endPart === 2 && (n += -t.cartoucheLineWidth, this.lines.line(l.x, this.height - i * 1.5, c.x, this.height - i * 1.5)), this.lines.moveTo(c.x, c.y).curveTo(c.x, this.height + u + n, l.x, this.height + u + n, l.x, l.y);
		}
		return this.result();
	}
	hwtHorizontal(e) {
		let t = this.style.geometry.cartoucheLineWidth / 2, [n, r] = this.sides(e), [i, a, o, s] = this.horizontalCorners(this.partLength(e, n), this.partLength(e, r));
		return n !== 0 && this.drawHutEnd(n, q(t, t), q(t, this.height - t), i, a), this.line(i, o), this.line(a, s), r !== 0 && this.drawHutEnd(r, q(this.width - t, t), q(this.width - t, this.height - t), o, s), this.result();
	}
	hwtVertical(e) {
		let t = this.style.geometry.cartoucheLineWidth / 2, [n, r, i, a] = this.verticalCorners(this.partLength(e, e.startPart), this.partLength(e, e.endPart));
		return e.startPart !== 0 && this.drawHutEnd(e.startPart, q(this.width - t, t), q(t, t), n, r), this.line(n, i), this.line(r, a), e.endPart !== 0 && this.drawHutEnd(e.endPart, q(this.width - t, this.height - t), q(t, this.height - t), i, a), this.result();
	}
	drawHutEnd(e, t, n, r, i) {
		if (e === 0) return;
		let a = this.style.geometry, o = 1, s = 1;
		this.line(t, n), this.line(t, r), this.line(n, i);
		let c = a.hwtSquareSize - a.cartoucheLineWidth / 2, l = this.orientation === "HORIZONTAL";
		if (l ? r.x < t.x && (o = -1) : (t.x < n.x && (o = -1), r.y > t.y && (s = -1), this.direction !== "LEFT_TO_RIGHT" && (e === 2 ? e = 3 : e === 3 && (e = 2))), e === 2) {
			let e = l ? q(n.x, n.y - c) : q(n.x, n.y - c * s), t = q(n.x + o * c, n.y), r = l ? q(n.x + o * c, n.y - c) : q(n.x + o * c, n.y - c * s);
			this.line(e, r), this.line(r, t);
		} else if (e === 3) {
			let e, n, i;
			l ? (e = q(t.x, t.y + c), n = q(t.x + o * c, t.y), i = q(t.x + o * c, r.y + c)) : (e = q(t.x, t.y - c * s), n = q(t.x - o * c, t.y), i = q(t.x - o * c, t.y - c * s)), this.line(e, i), this.line(i, n);
		}
	}
	serekhHorizontal(e) {
		let t = this.style.geometry.cartoucheLineWidth / 2, [n, r] = this.sides(e), [i, a, o, s] = this.horizontalCorners(this.partLength(e, n), this.partLength(e, r));
		if (n !== 0) {
			let e = q(t, t), r = q(t, this.height - t);
			n === 1 ? this.drawHutEnd(n, e, r, i, a) : this.drawSerekhEnd(i, a, e, r);
		}
		if (this.line(i, o), this.line(a, s), r !== 0) {
			let e = q(this.width - t, t), n = q(this.width - t, this.height - t);
			r === 1 ? this.drawHutEnd(r, e, n, o, s) : this.drawSerekhEnd(o, s, e, n);
		}
		return this.result();
	}
	serekhVertical(e) {
		let t = this.style.geometry.cartoucheLineWidth / 2, [n, r, i, a] = this.verticalCorners(this.partLength(e, e.startPart), this.partLength(e, e.endPart));
		if (e.startPart !== 0) {
			let i = q(t, t), a = q(this.width - t, t);
			e.startPart === 1 ? this.drawHutEnd(1, a, i, n, r) : this.drawSerekhEnd(n, r, a, i);
		}
		if (this.line(n, i), this.line(r, a), e.endPart !== 0) {
			let n = q(t, this.height - t), r = q(this.width - t, this.height - t);
			e.endPart === 1 ? this.drawHutEnd(1, r, n, i, a) : this.drawSerekhEnd(i, a, r, n);
		}
		return this.result();
	}
	drawSerekhEnd(e, t, n, r) {
		if (this.line(e, n), this.line(t, r), this.orientation === "HORIZONTAL") {
			let r = n.x - e.x, i = t.y - e.y, a = e.x + r * .1, o = e.x + r * .3, s = e.x + r * .4;
			this.lines.line(a, e.y, a, t.y), this.fineLines.line(o, e.y, o, t.y), this.fineLines.line(s, e.y, s, t.y);
			let c = e.x + r * .5;
			for (let t = 1; t < 10; t += 3) {
				let r = e.y + .1 * i * t, a = e.y + .1 * i * (t + 1), o = e.y + .1 * i * (t + 2), s = n.x;
				this.fineLines.line(c, r, s, r), this.fineLines.line(c, o, s, o), this.fineLines.line(c, r, c, o);
				let l = c + .2 * (s - c);
				this.fineLines.line(l, a, s, a);
			}
		} else {
			let r = t.x - e.x, i = n.y - e.y, a = e.y + i * .1, o = e.y + i * .3, s = e.y + i * .4;
			this.lines.line(e.x, a, t.x, a), this.fineLines.line(e.x, o, t.x, o), this.fineLines.line(e.x, s, t.x, s);
			let c = e.y + i * .5, l = n.y;
			for (let t = 1; t < 10; t += 3) {
				let n = e.x + .1 * r * t, i = e.x + .1 * r * (t + 1), a = e.x + .1 * r * (t + 2);
				this.fineLines.line(n, c, n, l), this.fineLines.line(a, c, a, l), this.fineLines.line(n, c, a, c);
				let o = c + .2 * (l - c);
				this.fineLines.line(i, o, i, l);
			}
		}
	}
	enclosureHorizontal(e) {
		let [t, n] = this.sides(e);
		return this.drawEnclosure(this.width, this.height, !0, !0, t !== 0, n !== 0), this.result();
	}
	enclosureVertical(e) {
		return this.drawEnclosure(this.width, this.height, e.startPart !== 0, e.endPart !== 0, !0, !0), this.result();
	}
	drawEnclosure(e, t, n, r, i, a) {
		let o = this.style.geometry, s = o.bastionLength, c = o.bastionDepth, l = 0, u = 0, d = e, f = t;
		i && (l += c, d -= c), n && (u += c, f -= c), r && (f -= c), a && (d -= c);
		let p = q(l, u), m = q(p.x, p.y + f), h = q(p.x + d, p.y), g = q(p.x + d, m.y), _ = this.bastionInfo(d), v = this.bastionInfo(f), y = (e, t, n, r) => this.fills.rect(e, t, n, r), b = (e, t, n, r) => {
			let i = t + e.interBastionSkip + s, a = r ? n - c : n;
			for (let t = 0; t < e.numberOfBastions; t++) y(i, a, s, c), i += s + e.interBastionSkip;
		}, ee = (e, t, n, r) => {
			let i = n + e.interBastionSkip + s, a = r ? t - c : t;
			for (let t = 0; t < e.numberOfBastions; t++) y(a, i, c, s), i += s + e.interBastionSkip;
		};
		if (n && (this.line(p, h), b(_, p.x, h.y, !0)), r && (this.line(m, g), b(_, m.x, m.y, !1)), i && (this.line(p, m), ee(v, p.x, p.y, !0)), a && (this.line(h, g), ee(v, h.x, h.y, !1)), n && i) {
			let e = p.x - c, t = p.y - c;
			y(e, t, c + s, c), y(e, t, c, c + s);
		}
		if (r && i) {
			let e = p.x - c, t = m.y;
			y(e, t - s, c, s), y(e, t, c + s, c);
		}
		if (n && a) {
			let e = h.x, t = h.y - c;
			y(e - s, t, c + s, c), y(e, t, c, c + s);
		}
		if (r && a) {
			let e = h.x, t = g.y;
			y(e, t - s, c, s), y(e - s, t, c + s, c);
		}
	}
	bastionInfo(e) {
		let t = this.style.geometry.bastionLength, n = Math.trunc((e - 3 * t) / (2 * t)), r = (e - (n + 2) * t) / (n + 1);
		return n === 1 && (n = 0, r = 0), {
			numberOfBastions: n,
			interBastionSkip: r
		};
	}
	circularHorizontal(e) {
		let t = this.style.geometry, [n, r] = this.sides(e), [i, a, o, s] = this.horizontalCorners(this.partLength(e, n), this.partLength(e, r)), c = t.cartoucheLineWidth / 2, l = t.cartoucheLoopLength / 3, u = q(this.width / 2, this.height / 2), d = null;
		n !== 0 && (d = [q(c - l, i.y), q(c - l, a.y)], this.lines.moveTo(i.x, i.y).curveTo(d[0].x, d[0].y, d[1].x, d[1].y, a.x, a.y)), this.line(i, o), this.line(a, s);
		let f = null;
		return r !== 0 && (f = [q(this.width + l - c, o.y), q(this.width + l - c, s.y)], this.lines.moveTo(o.x, o.y).curveTo(f[0].x, f[0].y, f[1].x, f[1].y, s.x, s.y)), this.bastionRow(i, o, 0, -1), this.bastionRow(a, s, 0, 1), d !== null && this.bastionsAlongCubic(i, d[0], d[1], a, u), f !== null && this.bastionsAlongCubic(o, f[0], f[1], s, u), this.result();
	}
	circularVertical(e) {
		let t = this.style.geometry, [n, r, i, a] = this.verticalCorners(this.partLength(e, e.startPart), this.partLength(e, e.endPart)), o = t.cartoucheLineWidth / 2, s = t.cartoucheLineWidth / 3, c = q(this.width / 2, this.height / 2), l = null;
		e.startPart !== 0 && (l = [q(n.x, o - s), q(r.x, o - s)], this.lines.moveTo(n.x, n.y).curveTo(l[0].x, l[0].y, l[1].x, l[1].y, r.x, r.y)), this.line(n, i), this.line(r, a);
		let u = null;
		return e.endPart !== 0 && (u = [q(i.x, this.height + s - o), q(a.x, this.height + s - o)], this.lines.moveTo(i.x, i.y).curveTo(u[0].x, u[0].y, u[1].x, u[1].y, a.x, a.y)), this.bastionRow(n, i, 1, 0), this.bastionRow(r, a, -1, 0), l !== null && this.bastionsAlongCubic(n, l[0], l[1], r, c), u !== null && this.bastionsAlongCubic(i, u[0], u[1], a, c), this.result();
	}
	bastionRadius() {
		return this.style.geometry.cartoucheLineWidth * 1.5;
	}
	bastionRow(e, t, n, r) {
		let i = Math.hypot(t.x - e.x, t.y - e.y), a = this.bastionRadius(), o = Math.round(i / (a * 3));
		if (o <= 0) return;
		let s = i / o, c = (t.x - e.x) / i, l = (t.y - e.y) / i;
		for (let t = 0; t < o; t++) {
			let i = s * (t + .5);
			this.bastion(e.x + c * i, e.y + l * i, n, r);
		}
	}
	bastionsAlongCubic(e, t, n, r, i) {
		let a = [], o = [];
		for (let i = 0; i <= 48; i++) {
			let s = i / 48, c = 1 - s;
			a.push(q(c * c * c * e.x + 3 * c * c * s * t.x + 3 * c * s * s * n.x + s * s * s * r.x, c * c * c * e.y + 3 * c * c * s * t.y + 3 * c * s * s * n.y + s * s * s * r.y)), o.push(i === 0 ? 0 : o[i - 1] + Math.hypot(a[i].x - a[i - 1].x, a[i].y - a[i - 1].y));
		}
		let s = o[48], c = Math.round(s / (this.bastionRadius() * 3));
		if (c <= 0) return;
		let l = s / c, u = 0;
		for (let e = 0; e < c; e++) {
			let t = l * (e + .5);
			for (; u < 47 && o[u + 1] < t;) u++;
			let n = a[u], r = a[u + 1], s = o[u + 1] - o[u], c = s <= 0 ? 0 : (t - o[u]) / s, d = n.x + (r.x - n.x) * c, f = n.y + (r.y - n.y) * c, p = r.x - n.x, m = r.y - n.y, h = Math.hypot(p, m);
			if (h === 0) continue;
			p /= h, m /= h;
			let g = -m, _ = p;
			g * (d - i.x) + _ * (f - i.y) < 0 && (g = -g, _ = -_), this.bastion(d, f, g, _);
		}
	}
	bastion(e, t, n, r) {
		let i = this.bastionRadius(), a = i * .5522847498307936, o = i / 4, s = -r, c = n, l = e - i * s, u = t - i * c, d = e + i * n, f = t + i * r, p = e + i * s, m = t + i * c;
		this.fills.moveTo(l - o * n, u - o * r).lineTo(l, u).curveTo(e + a * n - i * s, t + a * r - i * c, e + i * n - a * s, t + i * r - a * c, d, f).curveTo(e + i * n + a * s, t + i * r + a * c, e + a * n + i * s, t + a * r + i * c, p, m).lineTo(p - o * n, m - o * r).closePath();
	}
}, J = (e, t) => ({
	type: "M",
	points: [e, t]
}), Y = (e, t) => ({
	type: "L",
	points: [e, t]
}), Ni = (e, t, n, r, i, a) => ({
	type: "C",
	points: [
		e,
		t,
		n,
		r,
		i,
		a
	]
}), X = (e) => ({
	actual: e,
	bounding: null
});
function Pi(e, t) {
	return [
		J(0, 0),
		Y(e, 0),
		Y(e, t),
		Y(0, t),
		Y(0, 0)
	];
}
var Fi = (e, t, n) => X([
	J(e - n / 2, n / 2),
	Y(n / 2, n / 2),
	Y(n / 2, t - n / 2),
	Y(e - n / 2, t - n / 2)
]), Ii = (e, t, n) => X([
	J(n / 2, n / 2),
	Y(e - n / 2, n / 2),
	Y(e - n / 2, t - n / 2),
	Y(n / 2, t - n / 2)
]), Li = (e, t, n) => X([
	J(e, n / 2),
	Y(n / 2, n / 2),
	Y(n / 2, t / 2)
]), Ri = (e, t, n) => X([
	J(n / 2, n / 2),
	Y(e - n / 2, n / 2),
	Y(e - n / 2, t / 2)
]), zi = (e, t, n) => X([
	J(e - n / 2, n / 2),
	Y(n / 2, t / 2),
	Y(e - n / 2, t - n / 2)
]), Bi = (e, t, n) => X([
	J(n / 2, n / 2),
	Y(e - n / 2, t / 2),
	Y(n / 2, t - n / 2)
]), Vi = (e, t, n) => X([J(e - n / 2, n / 2), Ni(0, 0, 0, t - n / 2, e - n / 2, t - n / 2)]), Hi = (e, t, n) => X([J(n / 2, n / 2), Ni(e, n / 2, e, t - n / 2, n / 2, t - n / 2)]), Ui = (e, t, n) => ({
	actual: [J(e / 2, n / 2), Y(e / 2, t / 3)],
	bounding: Pi(e, t)
}), Wi = Ui;
function Z(e, t, n, r) {
	let i = n / 2, a = t / 2, o = e - i;
	return r ? [
		J(o, i),
		Ni(i, i, o, a, i, a),
		J(i, a),
		Ni(o, a, i, t - i, o, t - i)
	] : [
		J(i, i),
		Ni(e - i, i, i, a, e - i, a),
		J(e - i, a),
		Ni(i, a, e - i, t - i, i, t - i)
	];
}
var Gi = (e, t, n) => ({
	actual: Z(e, t, n, !0).slice(0, 2),
	bounding: Z(e, t, n, !0)
}), Ki = (e, t, n) => ({
	actual: Z(e, t, n, !0).slice(2),
	bounding: Z(e, t, n, !0)
}), qi = (e, t, n) => ({
	actual: Z(e, t, n, !1).slice(0, 2),
	bounding: Z(e, t, n, !1)
}), Ji = (e, t, n) => ({
	actual: Z(e, t, n, !1).slice(2),
	bounding: Z(e, t, n, !1)
});
function Yi(e, t) {
	return (n, r) => {
		let i = n / 2 + t, a = 3 * t, o = e ? i : n - i;
		return {
			actual: [J(o, a), Y(o, r - a)],
			bounding: Pi(n, r)
		};
	};
}
var Xi = {
	"[[": [[Fi, 1]],
	"]]": [[Ii, 1]],
	"[?": [[Li, 1]],
	"?]": [[Ri, 1]],
	"[&": [[zi, 1]],
	"&]": [[Bi, 1]],
	"[{": [[Gi, 1], [Ki, 1]],
	"}]": [[qi, 1], [Ji, 1]],
	"[\"": [[Fi, 1], [Yi(!0, Wn), .75]],
	"\"]": [[Ii, 1], [Yi(!1, Wn), .75]],
	"['": [[Ui, 1]],
	"']": [[Wi, 1]],
	"[(": [[Vi, 1]],
	")]": [[Hi, 1]]
}, Zi = 3;
function Qi(e, t, n, r, i, a, o) {
	let s = "";
	for (let [c, l] of Xi[e] ?? []) {
		let e = Wn * l, u;
		if (t === 0) u = c(n, r, e).actual;
		else {
			let n = c(Zi * i, 18 * a, e), r = Ln(t), o = L(n.actual, r), s = Rn(n.bounding === null ? o : L(n.bounding, r));
			u = L(o, [
				1,
				0,
				0,
				1,
				-s.minX + e / 2,
				-s.minY + e / 2
			]);
		}
		let d = u.map((e) => e.type === "Z" ? "Z" : e.type + e.points.map(U).join(" ")).join("");
		s += `<path d="${d}" fill="none" stroke="${o}" stroke-width="${U(e)}" stroke-linecap="square" stroke-miterlimit="10"/>`;
	}
	return s;
}
// packages/core/src/render/svg.ts
var $i = "#1e64e6";
function ea(e, t, n = {}) {
	let r = n.scale ?? 1, i = Math.ceil(e.width) + 2, a = Math.ceil(e.height) + 2, o = new ta(t, n.idPrefix ?? "jsesh", n.showKerningMarks ?? !1, n.showTabs ?? !1), s = o.draw(e), c = n.title === void 0 ? "" : `<title>${W(n.title)}</title>`, l = n.title === void 0 ? " aria-hidden=\"true\"" : " role=\"img\"", u = n.background ? `<rect width="100%" height="100%" fill="${t.style.painting.backgroundColor}"/>` : "";
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i} ${a}" width="${U(i * r)}" height="${U(a * r)}"${l}${n.attributes ? " " + n.attributes : ""}>` + c + o.defs() + u + s + o.hatching() + "</svg>";
}
var ta = class {
	prefix;
	showKerningMarks;
	showTabs;
	style;
	drawer;
	measurer;
	drawingState = new T();
	pendingUnderline;
	hatched = [];
	shapeIds = /* @__PURE__ */ new Map();
	shapeDefs = "";
	constructor(e, t, n, r = !1) {
		this.prefix = t, this.showKerningMarks = n, this.showTabs = r, this.style = e.style, this.drawer = e.drawer, this.measurer = e.measurer;
	}
	draw(e) {
		return this.drawView(e, 0, {
			sx: 1,
			sy: 1,
			tx: 0,
			ty: 0
		});
	}
	useShape(e, t, n) {
		let r = this.shapeIds.get(e);
		return r === void 0 && (r = `${this.prefix}-s${this.shapeIds.size}`, this.shapeIds.set(e, r), this.shapeDefs += `<path id="${r}" d="${t.d}"${t.evenOdd ? " fill-rule=\"evenodd\"" : ""}/>`), `<use href="#${r}" fill="${n}"/>`;
	}
	defs() {
		let e = this.shapeDefs;
		return this.hatched.length > 0 && (e += this.hatchingPattern()), e === "" ? "" : `<defs>${e}</defs>`;
	}
	hatchingPattern() {
		let e = U(3 / Math.SQRT2);
		return `<pattern id="${this.prefix}-hatching" patternUnits="userSpaceOnUse" width="${e}" height="${e}" patternTransform="rotate(45) translate(-0.25 0)"><rect width="0.5" height="${e}" fill="${this.style.painting.blackColor}"/></pattern>`;
	}
	hatching() {
		if (this.hatched.length === 0) return "";
		let e = new G();
		for (let t of this.hatched) e.rect(t.x, t.y, t.width, t.height);
		return `<path d="${e}" fill="url(#${this.prefix}-hatching)"/>`;
	}
	drawView(e, t, n) {
		e.model instanceof E && (t === 1 || e.model.parent instanceof M) && (this.drawingState = e.model.state);
		let r = this.style;
		e.model instanceof M && e.model.parent instanceof j && (this.style = ni(r, e.model.parent.parameters));
		try {
			return this.drawViewIn(e, t, n);
		} finally {
			this.style = r;
		}
	}
	drawViewIn(e, t, n) {
		let r = this.style.painting, i = this.drawingState.isRed && !r.underlineRed ? r.redColor : r.blackColor, a = new oa(this, e, i, n);
		a.underline = this.pendingUnderline, this.pendingUnderline = void 0;
		let o = a.draw(!1), s = "", c = {
			sx: n.sx * e.xScale,
			sy: n.sy * e.yScale,
			tx: n.tx,
			ty: n.ty
		};
		for (let n = 0; n < e.numberOfSubviews; n++) {
			let r = e.getSubViewBounds(n), i = {
				sx: c.sx,
				sy: c.sy,
				tx: c.tx + r.x * c.sx,
				ty: c.ty + r.y * c.sy
			};
			this.pendingUnderline = this.underlineFor(e, n, t);
			let a = this.drawView(e.getSubView(n), t + 1, i);
			a !== "" && (s += ia(na(r.x, r.y), a));
		}
		return s !== "" && (o += ia(ra(e.xScale, e.yScale), s)), o += a.draw(!0), o;
	}
	underlineFor(e, t, n) {
		if (!this.style.painting.underlineRed) return;
		let r = (e) => e.model instanceof qe && e.model.state.isRed;
		if (!r(e.getSubView(t)) || !(n + 1 === 1 || e.model instanceof M)) return;
		let i = 0, a = 0;
		if (t + 1 < e.numberOfSubviews && r(e.getSubView(t + 1))) {
			let n = e.getSubViewBounds(t), r = e.getSubViewBounds(t + 1);
			r.y < n.y + n.height && n.y < r.y + r.height && (r.x >= n.x + n.width ? a = r.x - (n.x + n.width) : r.x + r.width <= n.x && (i = n.x - (r.x + r.width)));
		}
		return {
			left: i,
			right: a
		};
	}
	get s() {
		return this.style;
	}
	get signs() {
		return this.drawer;
	}
	get textMeasurer() {
		return this.measurer;
	}
	get state() {
		return this.drawingState;
	}
	hatch(e) {
		this.hatched.push(e);
	}
};
function na(e, t) {
	return e === 0 && t === 0 ? "" : `translate(${U(e)} ${U(t)})`;
}
function ra(e, t) {
	return e === 1 && t === 1 ? "" : e === t ? `scale(${U(e)})` : `scale(${U(e)} ${U(t)})`;
}
function ia(e, t) {
	return e === "" ? t : `<g transform="${e}">${t}</g>`;
}
function aa(e, t, n, r, i) {
	return e.trim() === "" ? "" : `<text x="${U(t)}" y="${U(n)}" fill="${i}" style="font:${W(Ir(r))};white-space:pre">${W(e)}</text>`;
}
var oa = class extends C {
	d;
	view;
	color;
	page;
	postfix = !1;
	out = "";
	underline;
	constructor(e, t, n, r) {
		super(), this.d = e, this.view = t, this.color = n, this.page = r;
	}
	draw(e) {
		return this.postfix = e, this.out = "", this.view.model.accept(this), this.out;
	}
	visitAlphabeticCharacter(e) {
		if (!this.postfix) return;
		let t = this.d.s.fonts, n = Zr(e, t), r = this.d.textMeasurer.characterMetrics(t, e.script, n);
		this.out += aa(n, 0, r.ascent, zr(t, e.script), this.color);
	}
	visitCartouche(e) {
		this.postfix && (this.out += ji(e, this.d.s, this.view.width, this.view.height, this.color, this.view.direction ?? this.d.s.options.textDirection, this.view.orientation ?? this.d.s.options.textOrientation));
	}
	visitCadrat(e) {
		if (this.postfix && this.doShade(e.shading), !this.postfix && this.underline) {
			let e = this.d.s.geometry, t = this.view.height + e.underlineGap;
			this.out += K(new G().line(-this.underline.left, t, this.view.width + this.underline.right, t), this.color, e.fineLineWidth);
		}
	}
	visitHieroglyph(e) {
		let t = this.d.s;
		if (!this.postfix) e.modifiers.hasInteger("shading") && this.doShade(ca(String(e.modifiers.getIntegerWithDefault("shading", 0))));
		else {
			for (let n of e.modifiers.modifiers) {
				let e = t.painting.colorMap[n.name];
				e !== void 0 && (this.color = e);
			}
			switch (e.modifiers.getBoolean("red") && !t.painting.underlineRed && (this.color = t.painting.redColor), e.modifiers.getBoolean("i") && (this.color = t.painting.grayColor), e.type) {
				case x.SMALLTEXT: {
					let n = e.getSmallText(), r = z(t), i = this.d.textMeasurer.smallTextDimensions(r, n);
					this.out += ia(ra(this.view.xScale, this.view.yScale), aa(n, 0, i.height, r, this.color));
					break;
				}
				case x.REDPOINT:
					this.out += this.sign(e.code, 0, !1, this.d.signs.scaleFromFontToStyle(t), t.painting.redColor);
					break;
				case x.HALFSPACE:
				case x.FULLSPACE: break;
				case x.FULLSHADE:
				case x.VERTICALSHADE:
				case x.HORIZONTALSHADE:
				case x.QUATERSHADE:
					this.shadeArea([new F(0, 0, this.view.width, this.view.height)]);
					break;
				default: {
					let n = e.type >= x.BEGINERASE && e.type <= x.ENDDUBIOUS, r = e.isReversed !== (this.view.direction === "RIGHT_TO_LEFT"), i = n ? 1 : this.d.signs.scaleFromFontToStyle(t);
					this.out += this.sign(e.code, e.angle, r, i, this.color);
				}
			}
		}
	}
	sign(e, t, n, r, i) {
		let a = this.view, o = this.d.s, s = this.d.signs, c;
		if (s.isKnown(e)) {
			if (qn.isSpecial(e)) c = Qi(e, t, a.width, a.height, a.xScale, a.yScale, i);
			else {
				let n = s.getShape(e);
				if (n === void 0) c = "";
				else {
					let o = this.d.useShape(s.provider.canonicalCode(e), n, i);
					if (t !== 0) {
						let e = Rn(L(Nn(n.d), Ln(t)));
						o = ia(`${na(-e.minX, -e.minY)} rotate(${U(t)})`.trim(), o);
					}
					c = ia(ra(r * a.xScale, r * a.yScale), o);
				}
			}
		} else {
			let t = z(o), n = this.d.textMeasurer.smallTextDimensions(t, e);
			c = ia(ra(a.xScale, a.yScale), aa(e, 0, n.height, t, o.painting.redColor));
		}
		return n && c !== "" && (c = ia(`matrix(-1 0 0 1 ${U(a.width)} 0)`, c)), c;
	}
	visitKerning(e) {
		if (!this.postfix || !this.d.showKerningMarks) return;
		let t = this.d.s, n = t.geometry.maxCadratHeight / 6, r = n / 2, i = [
			[
				0,
				-n,
				0,
				n
			],
			[
				-2 * r,
				-r / 2,
				-r / 2,
				0
			],
			[
				-r / 2,
				0,
				-2 * r,
				r / 2
			],
			[
				2 * r,
				-r / 2,
				r / 2,
				0
			],
			[
				r / 2,
				0,
				2 * r,
				r / 2
			]
		], a = e.axis === "HORIZONTAL", o = new G();
		for (let [e, t, n, r] of i) a ? o.line(e, t, n, r) : o.line(t, e, r, n);
		this.out += K(o, t.painting.cursorColor, t.geometry.fineLineWidth);
	}
	visitHRule(e) {
		if (!this.postfix) return;
		let t = this.d.s.geometry, n = this.view.width, r = (this.view.direction ?? this.d.s.options.textDirection) === "RIGHT_TO_LEFT", i = r ? 1 - e.endFraction() : e.startFraction(), a = r ? 1 - e.startFraction() : e.endFraction(), o = new G().line(i * n, 0, a * n, 0);
		this.out += K(o, this.color, e.type === "L" ? t.wideLineWidth : t.fineLineWidth);
	}
	visitRunningAnnotation(e) {
		if (!this.postfix) return;
		let t = this.d.s.geometry, n = (this.view.orientation ?? this.d.s.options.textOrientation) === "HORIZONTAL", r = n ? this.view.width : this.view.height, i = (n ? this.view.height : this.view.width) / 2;
		if (r <= 0) return;
		let a = (e, t) => n ? [e, t] : [t, e], o = new G(), s = (e, t, n, r) => o.line(...a(e, t), ...a(n, r));
		if (e.kind === "HAPLOGRAPHY") {
			let e = Math.min(t.maxCadratHeight / 5, r / 2);
			s(0, i, r, i), o.moveTo(...a(e, i - e / 2)).lineTo(...a(0, i)).lineTo(...a(e, i + e / 2)), o.moveTo(...a(r - e, i - e / 2)).lineTo(...a(r, i)).lineTo(...a(r - e, i + e / 2)), this.out += K(o, this.color, t.fineLineWidth);
		} else {
			let e = Math.max(t.fineLineWidth * 4, t.maxCadratHeight / 20);
			s(0, i, r, i), this.out += `<path d="${o}" fill="none" stroke="${this.color}" stroke-width="${U(t.fineLineWidth)}" stroke-dasharray="${U(e)} ${U(e)}" stroke-miterlimit="10"/>`;
		}
	}
	visitTab(e) {
		if (!this.postfix || !this.d.showTabs) return;
		let t = this.d.s, n = t.geometry, r = (this.view.orientation ?? t.options.textOrientation) === "HORIZONTAL", i = n.maxCadratHeight, a = r ? i : n.maxCadratWidth, o = i / 8, s = (this.view.direction ?? t.options.textDirection) === "RIGHT_TO_LEFT" ? -1 : 1, c = new G();
		r ? c.line(0, 0, 0, a).line(0, 0, o * s, 0) : c.line(0, 0, a * s, 0).line(0, 0, 0, o);
		let l = $i;
		this.out += K(c, l, n.fineLineWidth);
		let u = i / 4, d = `font:${W(Ir({
			family: "sans-serif",
			size: u
		}))}`, f = W(String(jn.stopIndexOf(e))), [p, m, h] = r ? [
			0,
			-u * .2,
			s > 0 ? "start" : "end"
		] : [
			-o / 4 * s,
			u * .8,
			s > 0 ? "end" : "start"
		];
		this.out += `<text x="${U(p)}" y="${U(m)}" fill="${l}" text-anchor="${h}" style="${d}">${f}</text>`;
	}
	visitPageBreak(e) {
		!this.postfix || this.d.s.options.paged || wr(this.d.s.geometry.page) || (this.out += K(new G().line(-1e4, 0, 1e4, 0), this.color, this.d.s.geometry.fineLineWidth));
	}
	visitPhilology(e) {
		if (!this.postfix) return;
		let t = qr(e.type);
		this.out += this.bracket(e.type * 2 + 1, this.view.width - t), this.out += this.bracket(e.type * 2, 0);
	}
	bracket(e, t) {
		let n = sa[e] ?? "??", r = qr(e), i = this.view.height, a = this.d.s.fonts.plainFont;
		return `<text x="0" y="0" fill="${this.color}" textLength="${U(r)}" lengthAdjust="spacingAndGlyphs" transform="translate(${U(t)} ${U(i * .8)}) scale(1 ${U(i / a.size)})" style="font:${W(Ir(a))}">${W(n)}</text>`;
	}
	visitSuperscript(e) {
		if (!this.postfix) return;
		let t = this.d.s, n = z(t), r = this.d.textMeasurer.smallTextDimensions(n, e.text), i = r.ascent ?? r.height * .8;
		this.out += aa(e.text, 0, i, n, this.color);
		let a = new G().line(r.width / 2, r.height + t.geometry.smallSkip, r.width / 2, this.view.internalHeight);
		this.out += K(a, this.color, t.geometry.fineLineWidth);
	}
	visitHieroglyphicText(e) {}
	visitZone(e) {
		if (!this.postfix) return;
		let t = this.d.s.geometry, n = this.view;
		if (e.parameters.frame) {
			let e = t.cartoucheLineWidth;
			this.out += K(new G().rect(e / 2, e / 2, n.width - e, n.height - e), this.color, e);
		}
		e.parameters.separator !== -1 && this.drawSeparators(e);
	}
	drawSeparators(e) {
		let t = this.view.firstSubView;
		if (t.separators.length === 0) return;
		let n = bt(e.parameters), r = e.parameters.separator * Mr(this.d.s.geometry) * n, i = t.orientation === null || t.orientation === "HORIZONTAL", { x: a, y: o } = t.position, s = new G();
		for (let e of t.separators) if (i) s.line(a, o + e * n, a + t.width, o + e * n);
		else {
			let r = t.layoutToDrawing(new F(e, 0, 0, 0)).x * n;
			s.line(a + r, o, a + r, o + t.height);
		}
		this.out += K(s, this.color, r);
	}
	doShade(e) {
		let t = this.view, n = this.d.state.isShaded;
		if (n && (e = S.FULL), e === S.NONE) return;
		let [r, i, a, o] = t.parent !== null && t.parent.direction === "LEFT_TO_RIGHT" ? [
			S.TOP_START,
			S.TOP_END,
			S.BOTTOM_START,
			S.BOTTOM_END
		] : [
			S.TOP_END,
			S.TOP_START,
			S.BOTTOM_END,
			S.BOTTOM_START
		], s = t.width / 2, c = t.height / 2, l = [];
		e & r && l.push(new F(0, 0, s, c)), e & i && l.push(new F(s, 0, s, c)), e & a && l.push(new F(0, c, s, c)), e & o && l.push(new F(s, c, s, c));
		let u = t.next, d = t.orientation ?? this.d.s.options.textOrientation;
		if (u !== null && n && d === "HORIZONTAL" && t.nextIsHorizontallyAdjacent()) {
			let e = u.position.x - t.position.x - t.width;
			l.push(new F(t.width, 0, e / t.xScale, t.height));
		}
		this.shadeArea(l);
	}
	shadeArea(e) {
		let t = this.d.s.painting;
		if (t.shadingStyle === "GRAY_SHADING") {
			let n = new G();
			for (let t of e) n.rect(t.x, t.y, t.width, t.height);
			this.out += Ai(n, t.grayColor);
		} else {
			let t = this.page;
			for (let n of e) this.d.hatch(new F(t.tx + n.x * t.sx, t.ty + n.y * t.sy, n.width * t.sx, n.height * t.sy));
		}
	}
}, sa = {
	[x.BEGINERASE]: "[",
	[x.ENDERASE]: "]",
	[x.BEGINEDITORADDITION]: "<",
	[x.ENDEDITORADDITION]: ">",
	[x.BEGINEDITORSUPERFLUOUS]: "{",
	[x.ENDEDITORSUPERFLUOUS]: "}",
	[x.BEGINPREVIOUSLYREADABLE]: "[|",
	[x.ENDPREVIOUSLYREADABLE]: "|]",
	[x.BEGINSCRIBEADDITION]: "'",
	[x.ENDSCRIBEADDITION]: "'"
};
function ca(e) {
	let t = 0;
	for (let n of e) n === "1" ? t |= S.TOP_START : n === "2" ? t |= S.TOP_END : n === "3" ? t |= S.BOTTOM_START : n === "4" && (t |= S.BOTTOM_END);
	return t;
}
// packages/core/src/render/measurers.ts
function la(e, t, n) {
	let r = [0], i = "";
	for (let t of e) i += t, r.push(n(i));
	let a = r[e.length], o = e.map((e, t) => Math.max(0, r[t + 1] - r[t]));
	return {
		offsets: e.map((e, n) => t ? a - r[n + 1] : r[n]),
		widths: o,
		width: a
	};
}
var ua = class {
	context;
	constructor() {
		let e = null;
		if (typeof OffscreenCanvas < "u" ? e = new OffscreenCanvas(1, 1).getContext("2d") : typeof document < "u" && (e = document.createElement("canvas").getContext("2d")), e === null) throw Error("No canvas available to measure text");
		this.context = e;
	}
	metrics(e, t) {
		return this.context.font = Ir(e), this.context.measureText(t);
	}
	measureRun(e, t, n, r) {
		let i = zr(e, t);
		return la(n, r, (e) => this.metrics(i, e).width);
	}
	characterMetrics(e, t, n) {
		let r = zr(e, t), i = this.metrics(r, n);
		return {
			advance: i.width,
			ascent: i.fontBoundingBoxAscent ?? r.size * .8,
			descent: i.fontBoundingBoxDescent ?? r.size * .2
		};
	}
	smallTextDimensions(e, t) {
		let n = this.metrics(e, t), r = n.fontBoundingBoxAscent ?? e.size * .8, i = n.fontBoundingBoxDescent ?? e.size * .2;
		return {
			width: n.width,
			height: r + i,
			ascent: r
		};
	}
}, da = class {
	width(e, t) {
		let n = 0;
		for (let r of t) n += e.size * (r >= "A" && r <= "Z" ? .65 : r === " " ? .25 : .5);
		return n;
	}
	measureRun(e, t, n, r) {
		let i = zr(e, t);
		return la(n, r, (e) => this.width(i, e));
	}
	characterMetrics(e, t, n) {
		let r = zr(e, t);
		return {
			advance: this.width(r, n),
			ascent: r.size * .9,
			descent: r.size * .22
		};
	}
	smallTextDimensions(e, t) {
		return {
			width: this.width(e, t),
			height: e.size * 1.15,
			ascent: e.size * .9
		};
	}
}, fa;
function pa() {
	if (fa === void 0) try {
		fa = new ua();
	} catch {
		fa = new da();
	}
	return fa;
}
function ma(e) {
	return e.geometry !== void 0 && e.painting !== void 0 && e.fonts !== void 0 && e.options !== void 0;
}
function ha(e, t) {
	let n, r = Br, i = t.glyphs;
	if (typeof e == "string") {
		let t = wn(e);
		n = t.text, i = An(i, t.embeddedSigns), Object.keys(Qt(e).properties).length > 0 && (r = Wr(t.preferences, r));
	} else n = e;
	return t.style !== void 0 && (r = ma(t.style) ? t.style : B(r, t.style)), {
		text: n,
		style: r,
		glyphs: i
	};
}
function ga(e, t) {
	let { text: n, style: r, glyphs: i } = ha(e, t);
	return va(n, r, i, t);
}
async function _a(e, t) {
	let { text: n, style: r, glyphs: i } = ha(e, t);
	return await i.loadShapes(ki(n, i)), va(n, r, i, t);
}
function va(e, t, n, r) {
	let i = new qn(n), a = r.measurer ?? pa();
	return {
		text: e,
		style: t,
		view: ti(e, {
			style: t,
			drawer: i,
			measurer: a
		}),
		drawer: i,
		measurer: a
	};
}
function ya(e, t = {}) {
	let n = t.cadratHeight === void 0 ? t.scale : t.cadratHeight / e.style.geometry.standardSignHeight;
	return ea(e.view, {
		style: e.style,
		drawer: e.drawer,
		measurer: e.measurer
	}, {
		...t,
		scale: n
	});
}
async function ba(e, t) {
	return ya(await _a(e, t), {
		title: typeof e == "string" ? e : void 0,
		...t
	});
}
// packages/glyphs/src/glyph-files.ts
function xa(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		t += r >= "a" && r <= "z" || r >= "0" && r <= "9" ? r : r >= "A" && r <= "Z" ? "_" + r.toLowerCase() : "-" + e.charCodeAt(n).toString(16) + "-";
	}
	return t;
}
// packages/glyphs/src/provider.ts
var Sa = {
	s: "START",
	c: "CENTER",
	e: "END"
}, Ca = {
	t: "TOP",
	c: "CENTER",
	b: "BOTTOM"
}, wa = class {
	index;
	loadShape;
	ligatures = /* @__PURE__ */ new Map();
	shapes = /* @__PURE__ */ new Map();
	pending = /* @__PURE__ */ new Map();
	constructor(e, t) {
		this.index = e, this.loadShape = t;
		for (let [t, n] of e.ligatures) this.ligatures.set(t.join("\0"), n.map(([e, t, n]) => ({
			x: e,
			y: t,
			scale: n
		})));
	}
	get codes() {
		return Object.keys(this.index.glyphs);
	}
	canonicalCode(e) {
		let t = this.index.canonical[e];
		if (t !== void 0) return t;
		let n = e;
		return (e.endsWith("H") || e.endsWith("V")) && e.length > 1 && /\d/.test(e[e.length - 2]) && (n = e.substring(0, e.length - 1) + e.substring(e.length - 1).toLowerCase()), this.index.canonical[n] ?? n;
	}
	size(e) {
		let t = this.index.glyphs[e];
		return t === void 0 ? void 0 : {
			width: t[0],
			height: t[1]
		};
	}
	ligatureZone(e, t) {
		let n = this.index.glyphs[e]?.[2]?.[t];
		if (n == null) return;
		let [r, i, a, o, s] = n;
		return {
			x: r,
			y: i,
			width: a,
			height: o,
			horizontalGravity: Sa[s[0]],
			verticalGravity: Ca[s[1]]
		};
	}
	ligaturePositions(e) {
		return this.ligatures.get(e.join("\0"));
	}
	shape(e) {
		return this.shapes.get(e);
	}
	async loadShapes(e) {
		let t = [];
		for (let n of e) {
			if (this.shapes.has(n) || this.index.glyphs[n] === void 0) continue;
			let e = this.pending.get(n);
			e === void 0 && (e = this.loadShape(xa(n)).then((e) => {
				this.shapes.set(n, e), this.pending.delete(n);
			}, (e) => {
				this.pending.delete(n), console.warn(`Could not load the shape of ${n}`, e);
			}), this.pending.set(n, e)), t.push(e);
		}
		await Promise.all(t);
	}
}, Ta = [], Ea = /^(US[0-9]+)?(Aa|Ff|NL|NU|[A-Z])[0-9]+[a-z]*$/i, Da = class {
	data;
	signs = /* @__PURE__ */ new Map();
	order = /* @__PURE__ */ new Map();
	containing = /* @__PURE__ */ new Map();
	families;
	constructor(e) {
		this.data = e, e.signs.forEach((e, t) => {
			this.signs.set(e.c, e), this.order.set(e.c, t);
			for (let t of e.in ?? []) {
				let n = this.containing.get(t);
				n === void 0 && this.containing.set(t, n = []), n.push(e.c);
			}
		}), this.families = e.families.map(([e, t]) => ({
			code: e,
			description: t
		}));
	}
	compareCodes = (e, t) => {
		let n = this.order.get(e) ?? 2 ** 53 - 1, r = this.order.get(t) ?? 2 ** 53 - 1;
		return n === r ? e < t ? -1 : +(e > t) : n - r;
	};
	getCodesSet() {
		return this.data.signs.map((e) => e.c);
	}
	getFamilies() {
		return this.families;
	}
	getCodesForFamily(e, t) {
		let n = e === "" ? void 0 : RegExp(`^(US[0-9]+)?${e}[0-9]+[a-zA-Z]*$`);
		return this.data.signs.filter((e) => (n === void 0 || n.test(e.c)) && (t || e.b === 1)).map((e) => e.c);
	}
	isAlwaysDisplayed(e) {
		return this.signs.get(e)?.b === 1;
	}
	getValuesFor(e) {
		return this.signs.get(e)?.v ?? Ta;
	}
	getTagsForSign(e) {
		return this.signs.get(e)?.t ?? Ta;
	}
	getVariants(e) {
		return (this.signs.get(e)?.var ?? []).map(([e, t]) => ({
			code: e,
			type: t
		}));
	}
	getSignsContaining(e) {
		return this.containing.get(e) ?? Ta;
	}
	getSignsIn(e) {
		return this.signs.get(e)?.in ?? Ta;
	}
	getDescriptionFor(e) {
		return this.signs.get(e)?.d ?? "";
	}
	getPossibilityFor(e) {
		return this.data.values[e.replaceAll("-", "")] ?? Ta;
	}
	getCodesStartingWith(e) {
		let t = RegExp(`^(US[0-9]+)?${Oa(e)}`);
		return this.getCodesSet().filter((e) => t.test(e));
	}
	getSuitableSignsForCode(e) {
		let t = RegExp(`^(US[0-9]+)?${Oa(e)}[a-zA-Z]*$`, "i"), n = e.toLowerCase();
		return [...this.getCodesSet().filter((e) => e.toLowerCase() === n), ...this.getCodesSet().filter((e) => e.toLowerCase() !== n && t.test(e))];
	}
	getPossibilityListFor(e) {
		let t = Ea.test(e) ? this.getSuitableSignsForCode(e) : this.data.keyboard?.[e.replaceAll("-", "")] ?? Ta;
		return t.length > 0 ? [...t] : [e];
	}
	getTallNarrowSigns() {
		return this.data.tallNarrow;
	}
	getLowBroadSigns() {
		return this.data.lowBroad;
	}
	getLowNarrowSigns() {
		return this.data.lowNarrow;
	}
};
function Oa(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
// packages/glyphs/src/load.ts
function ka() {
	return new URL("../data/", "" + import.meta.url).href;
}
var Aa = /* @__PURE__ */ new Map();
function ja(e = ka()) {
	let t = e.endsWith("/") ? e : e + "/", n = Aa.get(t);
	return n === void 0 && (n = Pa(t + "glyph-index.json").then((e) => new wa(e, (e) => Pa(`${t}glyphs/${e}.json`))), n.catch(() => Aa.delete(t)), Aa.set(t, n)), n;
}
var Ma = /* @__PURE__ */ new Map();
function Na(e = ka()) {
	let t = e.endsWith("/") ? e : e + "/", n = Ma.get(t);
	return n === void 0 && (n = Pa(t + "sign-info.json").then((e) => new Da(e)), n.catch(() => Ma.delete(t)), Ma.set(t, n)), n;
}
async function Pa(e) {
	let t = await fetch(e);
	if (!t.ok) throw Error(`${e}: ${t.status} ${t.statusText}`);
	return await t.json();
}
// packages/elements/src/config.ts
var Fa = B(Br, { geometry: {
	leftMargin: 1,
	topMargin: 1
} }), Ia = {}, La, Ra;
function za(e) {
	Ia = {
		...Ia,
		...e
	}, Ra = void 0;
}
function Ba(e) {
	let t = typeof location > "u" ? void 0 : location.href, n = new URL(e ?? Ia.glyphsUrl ?? ka(), t).href;
	return n.endsWith("/") ? n : n + "/";
}
async function Va(e) {
	return e === void 0 && Ia.glyphs !== void 0 ? Ia.glyphs : ja(Ba(e));
}
function Ha(e) {
	let t = Ia.style === void 0 ? Fa : B(Fa, Ia.style);
	return e === void 0 ? t : B(t, e);
}
function Ua(e) {
	if (Ra === void 0) {
		if (typeof document > "u" || document.fonts === void 0) Ra = Promise.resolve();
		else {
			if (typeof FontFace < "u") {
				let e = new FontFace("CharisSIL", `url(${Ba()}fonts/CharisSIL-R.woff)`);
				document.fonts.add(e);
			}
			let t = e.fonts;
			Ra = Promise.all([
				t.plainFont,
				t.boldFont,
				t.italicFont,
				t.superScriptFont,
				t.transliterationFont
			].map((e) => document.fonts.load(Ir(e), "aꜣ").catch(() => void 0)));
		}
	}
	return Ra;
}
async function Wa(e, t = {}) {
	let n = Ha(t.style), [r] = await Promise.all([Va(t.glyphsUrl), Ua(n)]);
	return La ??= new ua(), _a(e, {
		glyphs: r,
		style: n,
		measurer: La
	});
}
var Ga = 0;
async function Ka(e, t = {}) {
	return ya(await Wa(e, t), {
		cadratHeight: t.cadratHeight,
		title: e,
		idPrefix: `jsesh${Ga++}`
	});
}
// packages/elements/src/jsesh-text.ts
var qa = ":host{display:inline-block;vertical-align:middle;line-height:0}svg{display:block}", Ja = 0, Ya = class extends HTMLElement {
	static observedAttributes = [
		"mdc",
		"cadrat-height",
		"direction",
		"orientation",
		"centered",
		"glyphs-url"
	];
	root;
	idPrefix = `jsesh-text${Ja++}`;
	_style;
	renderPending = !1;
	generation = 0;
	contentObserver;
	constructor() {
		super(), this.root = this.attachShadow({ mode: "open" });
	}
	get mdc() {
		return this.getAttribute("mdc") ?? this.textContent ?? "";
	}
	set mdc(e) {
		this.setAttribute("mdc", e);
	}
	get jseshStyle() {
		return this._style;
	}
	set jseshStyle(e) {
		this._style = e, this.scheduleRender();
	}
	connectedCallback() {
		this.contentObserver ??= new MutationObserver(() => {
			this.hasAttribute("mdc") || this.scheduleRender();
		}), this.contentObserver.observe(this, {
			childList: !0,
			characterData: !0,
			subtree: !0
		}), this.scheduleRender();
	}
	disconnectedCallback() {
		this.contentObserver?.disconnect();
	}
	attributeChangedCallback() {
		this.scheduleRender();
	}
	scheduleRender() {
		!this.renderPending && this.isConnected && (this.renderPending = !0, queueMicrotask(() => {
			this.renderPending = !1, this.render();
		}));
	}
	styleChanges() {
		let e = {}, t = this.getAttribute("direction");
		t !== null && (e.textDirection = t.toLowerCase() === "rtl" ? "RIGHT_TO_LEFT" : "LEFT_TO_RIGHT");
		let n = this.getAttribute("orientation");
		return n !== null && (e.textOrientation = n.toLowerCase() === "vertical" ? "VERTICAL" : "HORIZONTAL"), this.hasAttribute("centered") && (e.smallSignCentered = !0), {
			...this._style,
			options: {
				...this._style?.options,
				...e
			}
		};
	}
	cadratHeight() {
		let e = Number.parseFloat(this.getAttribute("cadrat-height") ?? "");
		if (Number.isFinite(e) && e > 0) return e;
		let t = Number.parseFloat(getComputedStyle(this).fontSize);
		return Number.isFinite(t) ? t * 1.5 : 24;
	}
	async render() {
		let e = ++this.generation, t = this.mdc.trim();
		try {
			let n = await Wa(t, {
				style: this.styleChanges(),
				glyphsUrl: this.getAttribute("glyphs-url") ?? void 0
			});
			if (e !== this.generation) return;
			let r = ya(n, {
				cadratHeight: this.cadratHeight(),
				title: t,
				idPrefix: this.idPrefix
			});
			this.root.innerHTML = `<style>${qa}</style>${r}`, this.dispatchEvent(new CustomEvent("jsesh-render"));
		} catch (t) {
			if (e !== this.generation) return;
			this.root.innerHTML = `<style>${qa}</style><slot></slot>`, this.dispatchEvent(new CustomEvent("jsesh-error", { detail: t }));
		}
	}
}, Xa = "mdc", Za = "hieroglyphs-processed";
function Qa(e = {}) {
	let t = e.selector ?? `.${CSS.escape(e.className ?? "mdc")}`, n = e.root ?? document, r = () => Promise.all(Array.from(n.querySelectorAll(t)).filter((e) => !e.classList.contains(Za)).map((t) => $a(t, e))).then(() => void 0), i = r(), a;
	return e.observe && (a = new MutationObserver(() => void r()), a.observe(n instanceof Document ? n.documentElement : n, {
		childList: !0,
		subtree: !0
	})), {
		done: i,
		disconnect: () => a?.disconnect()
	};
}
async function $a(e, t) {
	e.classList.add(Za);
	let n = (e.textContent ?? "").trim(), r = Number.parseFloat(getComputedStyle(e).fontSize);
	try {
		let i = await Ka(n, {
			style: t.style,
			cadratHeight: t.cadratHeight ?? (Number.isFinite(r) ? r * 1.5 : 24)
		});
		e.dataset.mdc = n, e.innerHTML = i, e.firstElementChild?.style.setProperty("vertical-align", "middle");
	} catch (e) {
		console.error(`Could not display ${n}`, e);
	}
}
// packages/elements/src/index.ts
function eo() {
	typeof customElements < "u" && customElements.get("jsesh-text") === void 0 && customElements.define("jsesh-text", Ya);
}
eo();
// packages/editor/src/geometry.ts
var to = 2;
function no(e, t) {
	let n = t / e.style.geometry.standardSignHeight, r = e.view;
	return r.subviews.map((e, t) => {
		let i = r.getSubViewBounds(t);
		return {
			x: i.x * r.xScale * n,
			y: i.y * r.yScale * n,
			width: i.width * r.xScale * n,
			height: i.height * r.yScale * n
		};
	});
}
function ro(e, t, n, r) {
	if (e.length === 0) return 0;
	let i = 0, a = Infinity;
	e.forEach((e, o) => {
		let s = Math.max(e.x - t, 0, t - (e.x + e.width)), c = Math.max(e.y - n, 0, n - (e.y + e.height)), l = r.vertical ? s * 4 + c : c * 4 + s;
		l < a && (a = l, i = o);
	});
	let o = e[i], s;
	return s = r.vertical ? n > o.y + o.height / 2 : r.rightToLeft ? t < o.x + o.width / 2 : t > o.x + o.width / 2, s ? i + 1 : i;
}
function io(e, t, n, r, i) {
	let a = r, o = e[t], s = e[t - 1];
	if (o === void 0 && s === void 0) return n.vertical ? {
		x: i,
		y: i,
		width: a,
		height: 2
	} : {
		x: i,
		y: i,
		width: 2,
		height: a
	};
	let c = o ?? s;
	return n.vertical ? {
		x: c.x,
		y: o === void 0 ? c.y + c.height : c.y - 2,
		width: Math.max(c.width, a / 2),
		height: 2
	} : {
		x: o !== void 0 === n.rightToLeft ? c.x + c.width : c.x - 2,
		y: c.y,
		width: 2,
		height: Math.max(c.height, a / 2)
	};
}
// packages/editor/src/view.ts
var ao = 6, oo = 0, so = "\n.caret, .selection-box { position: absolute; pointer-events: none; }\n.caret { background: var(--jsesh-caret-color, #c00); }\n.selection-box { background: var(--jsesh-selection-color, rgb(74 127 212 / 25%)); }\n.surface:focus .caret { animation: jsesh-blink 1s step-end infinite; }\n.surface:not(:focus) .caret { background: var(--jsesh-inactive-caret-color, #999); }\n@keyframes jsesh-blink { 50% { opacity: 0; } }\n", co = class {
	session;
	surface;
	_cadratHeight;
	style;
	glyphsUrl;
	_showKerningMarks;
	_showTabs;
	_wrapLines;
	laidOutWidth = 0;
	resizeObserver;
	onError;
	idPrefix = `jsesh-editor${oo++}`;
	laidOut;
	_areas = [];
	generation = 0;
	unsubscribe;
	onKeyDown = (e) => {
		this.session.handleKey(e) && e.preventDefault();
	};
	onMouseDown = (e) => {
		e.preventDefault(), this.surface.focus();
		let t = this.surface.getBoundingClientRect(), n = e.clientX - t.left + this.surface.scrollLeft, r = e.clientY - t.top + this.surface.scrollTop;
		this.session.moveCaret(ro(this._areas, n, r, this.flow()), e.shiftKey);
	};
	constructor(e, t, n = {}) {
		this.session = e, this.surface = t, this._cadratHeight = n.cadratHeight ?? 45, this.style = n.style, this.glyphsUrl = n.glyphsUrl, this._showKerningMarks = n.showKerningMarks ?? !1, this._showTabs = n.showTabs ?? !1, this._wrapLines = n.wrapLines ?? !1, this.onError = n.onError ?? ((e) => console.error("jsesh editor:", e)), getComputedStyle(t).position === "static" && (t.style.position = "relative"), t.addEventListener("keydown", this.onKeyDown), t.addEventListener("mousedown", this.onMouseDown), this.unsubscribe = e.subscribe(({ layout: e }) => {
			e ? this.renderSafely() : this.drawCaret();
		}), this.applyWrapSettings(), queueMicrotask(() => this.renderSafely());
	}
	destroy() {
		this.generation++, this.resizeObserver?.disconnect(), this.unsubscribe(), this.surface.removeEventListener("keydown", this.onKeyDown), this.surface.removeEventListener("mousedown", this.onMouseDown);
	}
	get cadratHeight() {
		return this._cadratHeight;
	}
	set cadratHeight(e) {
		this._cadratHeight = e, this.renderSafely();
	}
	get showKerningMarks() {
		return this._showKerningMarks;
	}
	set showKerningMarks(e) {
		e !== this._showKerningMarks && (this._showKerningMarks = e, this.laidOut !== void 0 && this.draw(this.laidOut));
	}
	get showTabs() {
		return this._showTabs;
	}
	set showTabs(e) {
		e !== this._showTabs && (this._showTabs = e, this.laidOut !== void 0 && this.draw(this.laidOut));
	}
	get wrapLines() {
		return this._wrapLines;
	}
	set wrapLines(e) {
		e !== this._wrapLines && (this._wrapLines = e, this.applyWrapSettings(), this.renderSafely());
	}
	applyWrapSettings() {
		this.surface.style.overflowX = this._wrapLines ? "hidden" : "", this.surface.style.scrollbarGutter = this._wrapLines ? "stable" : "", this._wrapLines && this.resizeObserver === void 0 && typeof ResizeObserver < "u" ? (this.resizeObserver = new ResizeObserver(() => {
			this._wrapLines && this.surface.clientWidth !== this.laidOutWidth && this.renderSafely();
		}), this.resizeObserver.observe(this.surface)) : this._wrapLines || (this.resizeObserver?.disconnect(), this.resizeObserver = void 0);
	}
	wrapWidth() {
		let e = this.surface.clientWidth;
		if (this.laidOutWidth = e, !this._wrapLines || e <= 0 || Or(this.style?.geometry?.page)) return;
		let t = Ha(this.style).geometry.standardSignHeight;
		return e / (this._cadratHeight / t);
	}
	setStyle(e) {
		this.style = e, this.renderSafely();
	}
	get areas() {
		return this._areas;
	}
	focus() {
		this.surface.focus();
	}
	renderSafely() {
		this.render().catch((e) => this.onError(e));
	}
	async render() {
		let e = ++this.generation, t = this.session.options, n = this.wrapWidth(), r = await Wa(this.session.text, {
			style: {
				...this.style,
				geometry: {
					leftMargin: ao,
					topMargin: ao,
					...this.style?.geometry,
					...n === void 0 ? {} : { wrapWidth: n }
				},
				options: {
					...this.style?.options,
					...t,
					...n === void 0 ? {} : { ignoreLineAlignment: !0 }
				}
			},
			glyphsUrl: this.glyphsUrl
		});
		e === this.generation && (this.laidOut = r, this.draw(r));
	}
	draw(e) {
		this.surface.innerHTML = ya(e, {
			cadratHeight: this._cadratHeight,
			idPrefix: this.idPrefix,
			showKerningMarks: this._showKerningMarks,
			showTabs: this._showTabs
		}), this._areas = no(e, this._cadratHeight), this.drawCaret();
	}
	flow() {
		return {
			vertical: this.session.isVertical,
			rightToLeft: this.session.isRightToLeft
		};
	}
	drawCaret() {
		if (this.laidOut === void 0) return;
		for (let e of this.surface.querySelectorAll(".caret, .selection-box")) e.remove();
		let e = this.session.state;
		for (let t = e.selectionStart; t < e.selectionEnd && t < this._areas.length; t++) this.addBox("selection-box", this._areas[t]);
		let t = this._cadratHeight / this.laidOut.style.geometry.standardSignHeight;
		this.addBox("caret", io(this._areas, e.caret, this.flow(), this._cadratHeight, ao * t)).scrollIntoView?.({
			block: "nearest",
			inline: "nearest"
		});
	}
	addBox(e, { x: t, y: n, width: r, height: i }) {
		let a = document.createElement("div");
		return a.className = e, Object.assign(a.style, {
			left: `${t}px`,
			top: `${n}px`,
			width: `${r}px`,
			height: `${i}px`
		}), this.surface.append(a), a;
	}
}, lo = class {
	step(e, t) {
		let n = t.isRightToLeft, r = {
			ArrowRight: n ? -1 : 1,
			ArrowLeft: n ? 1 : -1
		};
		return t.isVertical && Object.assign(r, {
			ArrowDown: 1,
			ArrowUp: -1
		}), r[e];
	}
}, uo = class {
	direction;
	orientation;
	constructor(e = "ltr", t = "horizontal") {
		this.direction = e, this.orientation = t;
	}
	step(e) {
		let t = this.direction === "ltr" ? 1 : -1;
		return (this.orientation === "horizontal" ? {
			ArrowRight: t,
			ArrowLeft: -t
		} : {
			ArrowDown: 1,
			ArrowUp: -1
		})[e];
	}
};
// packages/editor/src/tabs.ts
function fo(e, t, n) {
	if (n !== null) {
		for (let r = Math.min(t, n); r < Math.max(t, n); r++) if (e[r] instanceof A) return r;
	}
	return t > 0 && e[t - 1] instanceof A ? t - 1 : t < e.length && e[t] instanceof A ? t : -1;
}
function po(e, t) {
	let n = t;
	for (; n > 0 && !e[n - 1].isBreak();) n--;
	let r = t;
	for (; r < e.length && !e[r].isBreak();) r++;
	return [n, r];
}
function mo(e, t, n, r) {
	let i = fo(e, t, n);
	if (i < 0) return;
	let [a, o] = po(e, i), s = r(e.slice(a, o), i - a);
	return s === void 0 ? void 0 : {
		start: a,
		end: o,
		items: s
	};
}
function ho(e) {
	return (t, n) => jn.moveTab(t, n, e);
}
// packages/editor/src/session.ts
var go = 200, _o = class {
	_text = new Ke();
	_caret = 0;
	_mark = null;
	_code = "";
	_separator = " ";
	_error;
	_options = {};
	arrowPolicy = new uo();
	undoStack = [];
	redoStack = [];
	listeners = /* @__PURE__ */ new Set();
	cachedState;
	retry;
	possibilities = (e) => [e];
	subscribe(e) {
		return this.listeners.add(e), () => this.listeners.delete(e);
	}
	get state() {
		if (this.cachedState === void 0) {
			let [e, t] = this.selectionRange();
			this.cachedState = {
				mdc: Nt(this._text),
				code: this._code,
				separator: this._separator,
				caret: this._caret,
				length: this._text.topItems.length,
				selection: t - e,
				selectionStart: e,
				selectionEnd: t,
				error: this._error,
				canUndo: this.undoStack.length > 0,
				canRedo: this.redoStack.length > 0
			};
		}
		return this.cachedState;
	}
	get text() {
		return this._text;
	}
	get options() {
		return this._options;
	}
	get isVertical() {
		return this._options.textOrientation === "VERTICAL";
	}
	get isRightToLeft() {
		return this._options.textDirection === "RIGHT_TO_LEFT";
	}
	setOptions(e) {
		this._options = {
			...this._options,
			...e
		}, this.changed();
	}
	setMdc(e, { undoable: t = !0 } = {}) {
		let n;
		try {
			n = Ct(e);
		} catch {
			return !1;
		}
		return this.setText(n, { undoable: t }), !0;
	}
	setText(e, { undoable: t = !0 } = {}) {
		t && this.saveForUndo(), this._text = e, this._caret = e.topItems.length, this._mark = null, this.clearCode(), this.changed();
	}
	document() {
		return Tn({
			preferences: tn,
			text: this._text
		});
	}
	insertSign(e) {
		this._code !== "" && this.acceptSeparator(this._separator), this._code = e, this.accept(" ", {
			propose: !1,
			cycle: !1
		});
	}
	insertMdc(e) {
		this._code !== "" && this.acceptSeparator(" ");
		let t = this.read(e);
		t !== void 0 && (this.saveForUndo(), this.replaceSelection(t), this.clearCode(), this.changed());
	}
	group(e) {
		this._code !== "" && this.acceptSeparator(" ");
		let [t, n] = this._mark === null ? [Math.max(0, this._caret - 2), this._caret] : this.selectionRange(), r = this.buildGroup(this._text.topItems.slice(t, n), e);
		r !== void 0 && (this.saveForUndo(), this.replaceRange(t, n, r), this.changed());
	}
	cartouche() {
		this._code !== "" && this.acceptSeparator(" ");
		let [e, t] = this.selectionOrPrevious();
		if (e === t) return;
		let n = this.read("<-" + this._text.topItems.slice(e, t).map(vo).join("-") + "->");
		n !== void 0 && (this.saveForUndo(), this.replaceRange(e, t, n), this.changed());
	}
	toggleRed() {
		let [e, t] = this.selectionOrPrevious();
		if (e === t) return;
		this.saveForUndo();
		let n = this._text.topItems.slice(e, t), r = !n[0].isRed;
		for (let e of n) e.state.isRed = r;
		this.changed();
	}
	insertTab() {
		this._code !== "" && this.acceptSeparator(" "), this.saveForUndo(), this.replaceSelection([new A()]), this.clearCode(), this.changed();
	}
	moveTabToNextStop() {
		return this.changeTabLine(ho(1));
	}
	moveTabToPreviousStop() {
		return this.changeTabLine(ho(-1));
	}
	setTabAlignment(e) {
		return this.changeTabLine((t, n) => {
			let r = t[n];
			if (r.alignment === e) return;
			let i = [...t];
			return i[n] = r.withAlignment(e), i;
		});
	}
	changeTabLine(e) {
		this._code !== "" && this.acceptSeparator(" ");
		let t = mo(this._text.topItems, this._caret, this._mark, e);
		if (t === void 0) return !1;
		let n = this._text.topItems.slice(t.start, t.end);
		return this.saveForUndo(), t.items.forEach((e, r) => {
			e !== n[r] && (this._text.removeItems(t.start + r, t.start + r + 1), this._text.insertItemsAt(t.start + r, [e]));
		}), this._separator = " ", this.changed(), !0;
	}
	undo() {
		this.swapWith(this.undoStack, this.redoStack);
	}
	redo() {
		this.swapWith(this.redoStack, this.undoStack);
	}
	refresh() {
		this.changed({
			layout: !1,
			keepRetry: !0
		});
	}
	acceptSeparator(e) {
		this.accept(e, {
			propose: !0,
			cycle: e === " "
		});
	}
	accept(e, { propose: t, cycle: n }) {
		let r;
		if (this._code !== "") {
			let e = t ? this.possibilities(this._code) : [this._code], i = this.read(e[0] ?? this._code);
			if (i === void 0) return;
			this.saveForUndo();
			let [a, o] = this.selectionRange();
			this.insertAndGroup(a, o, i, this._separator), n && e.length > 1 && (r = {
				candidates: e,
				index: 0,
				separator: this._separator,
				start: a,
				end: o
			}), this._code = "";
		} else this._separator !== " " && (this.saveForUndo(), this.groupBeforeCaret(this._separator));
		this._separator = e, this.changed(), this.retry = r;
	}
	nextPossibility() {
		let e = this.retry, t = this.undoStack.at(-1);
		if (e === void 0 || t === void 0) return !1;
		let n = (e.index + 1) % e.candidates.length, r = this.read(e.candidates[n]);
		return r === void 0 || (this._text = t.text.deepCopy(), this.insertAndGroup(e.start, e.end, r, e.separator), this.changed(), this.retry = {
			...e,
			index: n,
			end: e.start + r.length
		}), !0;
	}
	typeCharacter(e) {
		this._code += e, this._error = void 0, this.changed({ layout: !1 });
	}
	escape() {
		this.clearCode(), this._mark = null, this.changed({ layout: !1 });
	}
	backspace() {
		if (this._code !== "") this._code = this._code.slice(0, -1), this.changed({ layout: !1 });
		else if (this._separator !== " ") this._separator = " ", this.changed({ layout: !1 });
		else {
			if (this._mark !== null) this.saveForUndo(), this.replaceSelection([]);
			else if (this._caret > 0) this.saveForUndo(), this.replaceRange(this._caret - 1, this._caret, []);
			else return;
			this.changed();
		}
	}
	delete() {
		if (this._code === "" && this._separator === " ") {
			if (this._mark !== null) this.saveForUndo(), this.replaceSelection([]);
			else if (this._caret < this._text.topItems.length) this.saveForUndo(), this._text.removeItems(this._caret, this._caret + 1);
			else return;
			this.changed();
		}
	}
	handleKey(e) {
		let t = e.key;
		if (e.ctrlKey || e.metaKey) {
			let n = t.toLowerCase();
			if (n === "z") e.shiftKey ? this.redo() : this.undo();
			else if (n === "y") this.redo();
			else if (n === "a") this.selectAll();
			else return !1;
			return !0;
		}
		if (this.moveKey(t, e.shiftKey === !0)) return !0;
		switch (t) {
			case "Backspace": return this.backspace(), !0;
			case "Delete": return this.delete(), !0;
			case "Escape": return this.escape(), !0;
			case " ": return this._code === "" && this._separator === " " && this.nextPossibility() || this.acceptSeparator(" "), !0;
			case "-":
			case "Enter": return this.accept(" ", {
				propose: !0,
				cycle: !1
			}), !0;
			case ":":
			case "*":
			case "&": return this.acceptSeparator(t), !0;
			case "!": return this.insertMdc("!"), !0;
		}
		return t.length === 1 && !e.altKey && (this.typeCharacter(t), !0);
	}
	moveKey(e, t) {
		let n = e.startsWith("Arrow") ? this.arrowPolicy.step(e, this) : void 0, r;
		if (n !== void 0) r = this._caret + n;
		else if (e.startsWith("Arrow")) return !1;
		else if (e === "Home") r = 0;
		else if (e === "End") r = this._text.topItems.length;
		else return !1;
		return this.moveCaret(r, t), !0;
	}
	moveCaret(e, t = !1) {
		this._code !== "" && this.acceptSeparator(" "), this._separator = " ", t && this._mark === null && (this._mark = this._caret), t || (this._mark = null), this._caret = Math.max(0, Math.min(e, this._text.topItems.length)), this._mark === this._caret && (this._mark = null), this.changed({ layout: !1 });
	}
	selectAll() {
		this._mark = 0, this._caret = this._text.topItems.length, this.changed({ layout: !1 });
	}
	read(e) {
		try {
			let t = [...Ct(e).topItems];
			return this._error = void 0, t;
		} catch (t) {
			this._error = `Can't read “${e}”: ${t instanceof Error ? t.message : String(t)}`, this.changed({ layout: !1 });
			return;
		}
	}
	buildGroup(e, t) {
		if (e.length < 2 || !e.every((e) => e instanceof qe)) return;
		let n = e.map(vo);
		if (t === "*" && (n = n.map((e) => e.includes(":") ? `(${e})` : e)), t === "&" && !n.every((e) => /^[A-Za-z0-9]+$/.test(e))) return;
		let r = this.read(n.join(t));
		if (r !== void 0 && e[0].isRed) for (let e of r) e.state.isRed = !0;
		return r;
	}
	insertAndGroup(e, t, n, r) {
		this.replaceRange(e, t, n), r !== " " && n.length === 1 && this.groupBeforeCaret(r);
	}
	groupBeforeCaret(e) {
		let t = this._caret - 2;
		if (t < 0) return;
		let n = this.buildGroup(this._text.topItems.slice(t, this._caret), e);
		n !== void 0 && this.replaceRange(t, this._caret, n);
	}
	replaceRange(e, t, n) {
		this._text.removeItems(e, t), this._text.insertItemsAt(e, n), this._caret = e + n.length, this._mark = null;
	}
	replaceSelection(e) {
		let [t, n] = this.selectionRange();
		this.replaceRange(t, n, e);
	}
	selectionRange() {
		return this._mark === null ? [this._caret, this._caret] : [Math.min(this._caret, this._mark), Math.max(this._caret, this._mark)];
	}
	selectionOrPrevious() {
		return this._mark === null ? [Math.max(0, this._caret - 1), this._caret] : this.selectionRange();
	}
	clearCode() {
		this._code = "", this._separator = " ";
	}
	saveForUndo() {
		this.undoStack.push(this.snapshot()), this.undoStack.length > go && this.undoStack.shift(), this.redoStack.length = 0;
	}
	snapshot() {
		return {
			text: this._text.deepCopy(),
			caret: this._caret
		};
	}
	swapWith(e, t) {
		let n = e.pop();
		n !== void 0 && (t.push(this.snapshot()), this._text = n.text, this._caret = n.caret, this._mark = null, this.clearCode(), this.changed());
	}
	changed({ layout: e = !0, keepRetry: t = !1 } = {}) {
		this.cachedState = void 0, t || (this.retry = void 0);
		for (let t of [...this.listeners]) t({ layout: e });
	}
};
function vo(e) {
	return Nt(new Ke([e.deepCopy()])).replace(/\$[rb]-?/g, "").replace(/-+$/, "").trim();
}
// packages/editor/src/jsesh-editor.ts
var yo = `
:host { display: block; }
.surface {
  position: relative;
  box-sizing: border-box;
  min-height: var(--jsesh-editor-min-height, 6rem);
  overflow: auto;
  cursor: text;
  line-height: 0;
  border: var(--jsesh-editor-border, 1px solid #aaa);
  border-radius: 4px;
  background: var(--jsesh-editor-background, white);
}
.surface:focus { outline: 2px solid #4a7fd4; outline-offset: 1px; }
.surface svg { display: block; }
${so}
`, bo = class extends HTMLElement {
	static observedAttributes = [
		"mdc",
		"cadrat-height",
		"direction",
		"orientation",
		"glyphs-url",
		"show-kerning-marks",
		"show-tabs",
		"wrap-lines"
	];
	session = new _o();
	surface;
	view;
	_cadratHeight = 45;
	_style;
	initialized = !1;
	unsubscribe;
	constructor() {
		super();
		let e = this.attachShadow({
			mode: "open",
			delegatesFocus: !0
		});
		e.innerHTML = `<style>${yo}</style>`, this.surface = document.createElement("div"), this.surface.className = "surface", this.surface.setAttribute("part", "surface"), this.surface.tabIndex = 0, this.surface.setAttribute("role", "textbox"), this.surface.setAttribute("aria-multiline", "true"), this.surface.setAttribute("aria-label", "Hieroglyphic text"), e.append(this.surface);
	}
	get mdc() {
		return this.session.state.mdc;
	}
	set mdc(e) {
		e !== this.session.state.mdc && this.session.setMdc(e, { undoable: this.initialized });
	}
	get state() {
		return this.session.state;
	}
	get cadratHeight() {
		return this._cadratHeight;
	}
	set cadratHeight(e) {
		this._cadratHeight = e, this.view !== void 0 && (this.view.cadratHeight = e);
	}
	get showKerningMarks() {
		return this.hasAttribute("show-kerning-marks");
	}
	set showKerningMarks(e) {
		this.toggleAttribute("show-kerning-marks", e);
	}
	get showTabs() {
		return this.hasAttribute("show-tabs");
	}
	set showTabs(e) {
		this.toggleAttribute("show-tabs", e);
	}
	get wrapLines() {
		return this.hasAttribute("wrap-lines");
	}
	set wrapLines(e) {
		this.toggleAttribute("wrap-lines", e);
	}
	get jseshStyle() {
		return this._style;
	}
	set jseshStyle(e) {
		this._style = e, this.view?.setStyle(e);
	}
	focus() {
		this.surface.focus();
	}
	insertSign(e) {
		this.session.insertSign(e);
	}
	insertMdc(e) {
		this.session.insertMdc(e);
	}
	group(e) {
		this.session.group(e);
	}
	cartouche() {
		this.session.cartouche();
	}
	toggleRed() {
		this.session.toggleRed();
	}
	insertTab() {
		this.session.insertTab();
	}
	moveTabToNextStop() {
		return this.session.moveTabToNextStop();
	}
	moveTabToPreviousStop() {
		return this.session.moveTabToPreviousStop();
	}
	setTabAlignment(e) {
		return this.session.setTabAlignment(e);
	}
	undo() {
		this.session.undo();
	}
	redo() {
		this.session.redo();
	}
	document() {
		return this.session.document();
	}
	connectedCallback() {
		if (!this.initialized) {
			this.initialized = !0;
			let e = this.getAttribute("mdc") ?? this.textContent?.trim() ?? "";
			e !== "" && this.session.state.length === 0 && this.session.setMdc(e, { undoable: !1 });
		}
		this.view = new co(this.session, this.surface, {
			cadratHeight: this._cadratHeight,
			style: this._style,
			glyphsUrl: this.getAttribute("glyphs-url") ?? void 0,
			showKerningMarks: this.showKerningMarks,
			showTabs: this.showTabs,
			wrapLines: this.wrapLines,
			onError: (e) => this.dispatchEvent(new CustomEvent("jsesh-error", { detail: e }))
		}), this.unsubscribe = this.session.subscribe(() => this.dispatchEvent(new CustomEvent("jsesh-change", {
			detail: this.session.state,
			bubbles: !0
		}))), Promise.resolve().then(() => Na(Ba(this.getAttribute("glyphs-url") ?? void 0))).then((e) => {
			this.session.possibilities = (t) => e.getPossibilityListFor(t);
		}, () => void 0);
	}
	disconnectedCallback() {
		this.view?.destroy(), this.view = void 0, this.unsubscribe?.();
	}
	attributeChangedCallback(e, t, n) {
		switch (e) {
			case "mdc":
				this.initialized && n !== null && (this.mdc = n);
				break;
			case "cadrat-height": {
				let e = Number.parseFloat(n ?? "");
				Number.isFinite(e) && e > 0 && (this.cadratHeight = e);
				break;
			}
			case "direction":
			case "orientation":
				this.session.setOptions(this.optionsFromAttributes());
				break;
			case "glyphs-url": break;
			case "show-kerning-marks":
				this.view !== void 0 && (this.view.showKerningMarks = n !== null);
				break;
			case "show-tabs":
				this.view !== void 0 && (this.view.showTabs = n !== null);
				break;
			case "wrap-lines": this.view !== void 0 && (this.view.wrapLines = n !== null);
		}
	}
	optionsFromAttributes() {
		let e = {}, t = this.getAttribute("direction");
		t !== null && (e.textDirection = t.toLowerCase() === "rtl" ? "RIGHT_TO_LEFT" : "LEFT_TO_RIGHT");
		let n = this.getAttribute("orientation");
		return n !== null && (e.textOrientation = n.toLowerCase() === "vertical" ? "VERTICAL" : "HORIZONTAL"), e;
	}
};
// packages/editor/src/index.ts
function xo() {
	typeof customElements < "u" && customElements.get("jsesh-editor") === void 0 && customElements.define("jsesh-editor", bo);
}
xo();
// packages/palette/src/labels.ts
var So = {
	selectFamily: "Select a sign family",
	lastUsed: "Latest signs",
	userPalette: "User palette",
	allSigns: "All signs",
	tallNarrowSigns: "Tall narrow signs",
	lowBroadSigns: "Low broad signs",
	lowNarrowSigns: "Low narrow signs",
	allTags: "All",
	otherTags: "Others",
	variantTypes: {
		FULL: "full variant",
		PARTIAL: "partial variant",
		OTHER: "other variant",
		NO: "graphical variant only",
		UNSPECIFIED: "variant"
	},
	part: "part",
	showAllVariants: "show all variants",
	searchPlaceholder: "value or code, then Enter",
	containingPlaceholder: "containing…",
	signCount: (e) => `${e} sign${e === 1 ? "" : "s"}`,
	choose: "Choose",
	variantsButton: "Variants",
	variantsHint: "Show the variants of the sign (again: variants of variants)",
	containingButton: "Containing",
	containingHint: "Show the signs containing this one (again: one level further)",
	back: "Back",
	backHint: "Previous sign",
	inUserPalette: "in my palette",
	values: "Values",
	tags: "Tags",
	variants: "Variants",
	contains: "Contains",
	loading: "Loading the sign database…"
}, Co = {
	load(e) {
		try {
			let t = JSON.parse(localStorage.getItem(e) ?? "[]");
			return Array.isArray(t) ? t.filter((e) => typeof e == "string") : [];
		} catch {
			return [];
		}
	},
	save(e, t) {
		try {
			localStorage.setItem(e, JSON.stringify(t));
		} catch {}
	}
};
function wo(e = {}) {
	let t = new Map(Object.entries(e));
	return {
		load: (e) => [...t.get(e) ?? []],
		save: (e, n) => void t.set(e, [...n])
	};
}
// packages/palette/src/controller.ts
var Q = {
	LAST_USED: "*last",
	USER_PALETTE: "*user",
	ALL: "*all",
	TALL_NARROW: "*tallNarrow",
	LOW_BROAD: "*lowBroad",
	LOW_NARROW: "*lowNarrow"
}, To = "jsesh-palette-last", Eo = "jsesh-palette-user", Do = 6, Oo = class {
	database;
	storage;
	labels;
	lastUsed;
	userPalette;
	listeners = /* @__PURE__ */ new Set();
	chosenListeners = /* @__PURE__ */ new Set();
	history = [];
	variantSet;
	partSet;
	cachedState;
	family = "";
	showAllVariants = !1;
	tags = [];
	tag = "";
	secondaryTags = [];
	secondaryTag = "";
	containingOptions = [];
	displayed = [];
	selected;
	constructor(e, t = {}) {
		this.database = e, this.storage = t.storage ?? Co, this.labels = {
			...So,
			...t.labels
		}, this.lastUsed = new Set(this.storage.load(To)), this.userPalette = new Set(this.storage.load(Eo)), this.family = t.initialFamily ?? "A", this.selectCategory();
	}
	subscribe(e) {
		return this.listeners.add(e), () => this.listeners.delete(e);
	}
	onSignChosen(e) {
		return this.chosenListeners.add(e), () => this.chosenListeners.delete(e);
	}
	get state() {
		return this.cachedState ??= {
			family: this.family,
			showAllVariants: this.showAllVariants,
			tags: this.tags,
			tag: this.tag,
			secondaryTags: this.secondaryTags,
			secondaryTag: this.secondaryTag,
			containingOptions: this.containingOptions,
			displayed: this.displayed,
			selected: this.selected,
			info: this.selected === void 0 ? void 0 : this.signInfo(this.selected),
			canGoBack: this.history.length >= 2
		}, this.cachedState;
	}
	get familyOptions() {
		let e = this.labels;
		return [
			{
				value: Q.LAST_USED,
				label: e.lastUsed
			},
			{
				value: Q.USER_PALETTE,
				label: e.userPalette
			},
			...this.database.getFamilies().map((e) => ({
				value: e.code,
				label: `${e.code}. ${e.description}`
			})),
			{
				value: Q.ALL,
				label: e.allSigns
			},
			{
				value: Q.TALL_NARROW,
				label: e.tallNarrowSigns
			},
			{
				value: Q.LOW_BROAD,
				label: e.lowBroadSigns
			},
			{
				value: Q.LOW_NARROW,
				label: e.lowNarrowSigns
			}
		];
	}
	setFamily(e) {
		this.family = e, this.selectCategory(), this.changed();
	}
	setShowAllVariants(e) {
		this.showAllVariants = e, this.selectCategory(), this.changed();
	}
	setTag(e) {
		this.tag = e;
		let t = this.signsForTag(e);
		this.setDisplayedSigns(t);
		let n = new Set(t.flatMap((e) => this.database.getTagsForSign(e)));
		n.delete(e), this.secondaryTags = n.size === 0 ? [] : ["", ...[...n].sort()], this.secondaryTag = "", this.changed();
	}
	setSecondaryTag(e) {
		this.secondaryTag = e;
		let t = this.signsForTag(this.tag);
		e !== "" && (t = t.filter((t) => this.database.getTagsForSign(t).includes(e))), this.setDisplayedSigns(t), this.changed();
	}
	search(e) {
		if (e = e.trim(), e === "") return;
		let t;
		t = /^[a-zA-Z].*[0-9]/.test(e) ? [.../* @__PURE__ */ new Set([...this.database.getSuitableSignsForCode(e), ...this.database.getCodesStartingWith(e)])] : [...this.database.getPossibilityFor(e)], this.selectNoFamily(), this.setDisplayedSigns(t), t.length > 0 ? this.select(t[0]) : this.changed();
	}
	showVariants() {
		if (this.selected !== void 0) {
			this.variantSet === void 0 && (this.variantSet = /* @__PURE__ */ new Set([this.selected]), this.partSet = void 0);
			for (let e of [...this.variantSet]) for (let t of this.database.getVariants(e)) this.variantSet.add(t.code);
			this.selectNoFamily(), this.setDisplayedSigns([...this.variantSet].sort(this.database.compareCodes), { keepClosures: !0 }), this.changed();
		}
	}
	showContaining() {
		if (this.selected !== void 0) {
			this.partSet === void 0 && (this.partSet = /* @__PURE__ */ new Set([this.selected]), this.variantSet = void 0);
			for (let e of [...this.partSet]) for (let t of this.database.getSignsContaining(e)) this.partSet.add(t);
			this.selectNoFamily(), this.setDisplayedSigns([...this.partSet].sort(this.database.compareCodes), { keepClosures: !0 }), this.changed();
		}
	}
	filterContaining(e) {
		if (e === "") return;
		let t = /* @__PURE__ */ new Set(), n = [e];
		for (; n.length > 0;) {
			let e = n.pop();
			t.has(e) || (t.add(e), n.push(...this.database.getSignsContaining(e)));
		}
		this.selectNoFamily(), this.setDisplayedSigns(this.displayed.filter((e) => t.has(e))), this.changed();
	}
	reveal(e) {
		this.displayed.includes(e) || (this.selectNoFamily(), this.setDisplayedSigns([e, ...this.displayed])), this.select(e);
	}
	select(e) {
		e !== this.history[this.history.length - 1] && (this.history.push(e), this.history.length > Do && this.history.shift()), this.selected = e, this.changed();
	}
	move(e) {
		if (this.displayed.length === 0) return;
		let t = this.selected === void 0 ? -1 : this.displayed.indexOf(this.selected), n = Math.max(0, Math.min(this.displayed.length - 1, t + e));
		this.select(this.displayed[n]);
	}
	back() {
		if (this.history.length < 2) return;
		this.history.pop();
		let e = this.history[this.history.length - 1];
		this.displayed.includes(e) || (this.selectNoFamily(), this.setDisplayedSigns([e, ...this.displayed])), this.selected = e, this.changed();
	}
	setInUserPalette(e, t = this.selected) {
		t !== void 0 && (e ? this.userPalette.add(t) : this.userPalette.delete(t), this.storage.save(Eo, [...this.userPalette]), this.family === Q.USER_PALETTE && this.selectCategory(), this.changed());
	}
	choose(e = this.selected) {
		if (e !== void 0) {
			this.lastUsed.add(e), this.storage.save(To, [...this.lastUsed]);
			for (let t of [...this.chosenListeners]) t(e);
		}
	}
	signsInFamily() {
		let e = this.database, t = (t) => [...t].sort(e.compareCodes);
		switch (this.family) {
			case "": return [];
			case Q.LAST_USED: return t(this.lastUsed);
			case Q.USER_PALETTE: return t(this.userPalette);
			case Q.ALL: return e.getCodesForFamily("", !0);
			case Q.TALL_NARROW: return [...e.getTallNarrowSigns()];
			case Q.LOW_BROAD: return [...e.getLowBroadSigns()];
			case Q.LOW_NARROW: return [...e.getLowNarrowSigns()];
			default: return e.getCodesForFamily(this.family, this.showAllVariants);
		}
	}
	signsForTag(e) {
		let t = this.signsInFamily();
		return e === this.labels.allTags ? t : e === this.labels.otherTags ? t.filter((e) => this.database.getTagsForSign(e).length === 0) : t.filter((t) => this.database.getTagsForSign(t).includes(e));
	}
	selectCategory() {
		let e = this.signsInFamily();
		this.setDisplayedSigns(e);
		let t = new Set(e.flatMap((e) => this.database.getTagsForSign(e)));
		this.tags = this.family === "" ? [] : [
			this.labels.allTags,
			...[...t].sort(),
			this.labels.otherTags
		], this.tag = this.family === "" ? "" : this.labels.allTags, this.secondaryTags = [], this.secondaryTag = "";
	}
	selectNoFamily() {
		this.family = "", this.tags = [], this.tag = "", this.secondaryTags = [], this.secondaryTag = "";
	}
	setDisplayedSigns(e, { keepClosures: t = !1 } = {}) {
		t || (this.variantSet = void 0, this.partSet = void 0), this.displayed = e, this.selected !== void 0 && e.includes(this.selected) || (this.selected = e[0]);
		let n = new Set(e.flatMap((e) => this.database.getSignsIn(e)));
		this.containingOptions = n.size === 0 ? [] : ["", ...[...n].sort(this.database.compareCodes)];
	}
	signInfo(e) {
		let t = this.database;
		return {
			code: e,
			values: t.getValuesFor(e),
			tags: t.getTagsForSign(e),
			variants: t.getVariants(e).map((e) => ({
				code: e.code,
				type: e.type,
				typeLabel: this.labels.variantTypes[e.type] ?? e.type
			})),
			parts: t.getSignsIn(e),
			description: t.getDescriptionFor(e),
			inUserPalette: this.userPalette.has(e)
		};
	}
	changed() {
		this.cachedState = void 0;
		for (let e of [...this.listeners]) e();
	}
}, ko = "\n:host { display: block; container-type: inline-size; line-height: 1.4; }\n[hidden] { display: none !important; }\n.palette {\n  border: 1px solid var(--jsesh-palette-border, #aaa);\n  border-radius: 4px;\n  padding: 0.5rem;\n  background: var(--jsesh-palette-background, white);\n}\n.row { display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: center; margin-bottom: 0.4rem; }\n[data-palette=\"family\"] { max-width: 22rem; }\n.spacer { flex: 1; }\n.body { display: grid; grid-template-columns: minmax(0, 1fr) var(--jsesh-palette-info-width, 18rem); gap: 0.5rem; }\n@container (max-width: 40rem) {\n  .body { grid-template-columns: 1fr; }\n  [data-palette=\"info\"] { border-left: none !important; padding-left: 0 !important; max-height: none !important; }\n}\n[data-palette=\"signs\"] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(4.2rem, 1fr));\n  gap: 2px;\n  height: var(--jsesh-palette-grid-height, 24rem);\n  overflow-y: auto;\n  align-content: start;\n  background: var(--jsesh-palette-muted-background, #f4f4f4);\n  padding: 2px;\n}\n.sign {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: space-between;\n  height: 4.2rem;\n  padding: 2px;\n  background: var(--jsesh-palette-background, white);\n  border: 1px solid transparent;\n  cursor: pointer;\n  font-size: 0.7rem;\n}\n.sign .picture { flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; width: 100%; }\n.sign svg { max-width: 100%; max-height: 100%; height: auto; }\n.sign:hover { border-color: #9bb5e0; }\n.sign.selected {\n  background: var(--jsesh-palette-selected-background, #dbe6f8);\n  border-color: var(--jsesh-palette-selected-border, #4a7fd4);\n}\n[data-palette=\"info\"] {\n  border-left: 1px solid #ddd;\n  padding-left: 0.5rem;\n  font-size: 0.9rem;\n  overflow: auto;\n  max-height: var(--jsesh-palette-grid-height, 24rem);\n}\n.big { display: flex; align-items: center; gap: 0.75rem; }\n.big [data-palette=\"code\"] { font-size: 1.4rem; font-weight: 600; }\ndl { display: grid; grid-template-columns: auto 1fr; gap: 0.2rem 0.5rem; margin: 0.5rem 0; }\ndt { color: #666; }\ndd { margin: 0; }\n.code-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.2rem;\n  margin: 0 0.2rem 0.2rem 0;\n  padding: 0.1rem 0.3rem;\n  font-size: 0.75rem;\n  background: var(--jsesh-palette-background, white);\n  border: 1px solid #ccc;\n  border-radius: 3px;\n  cursor: pointer;\n}\n[data-palette=\"description\"] { overflow-x: auto; border-top: 1px solid #ddd; padding-top: 0.4rem; }\n.message { padding: 0.5rem; }\n";
function Ao(e) {
	return `
<div class="row" data-palette="filters">
  <select data-palette="family" aria-label="${$(e.selectFamily)}"></select>
  <label><input type="checkbox" data-palette="show-all" /> ${$(e.showAllVariants)}</label>
  <select data-palette="tag" aria-label="${$(e.tags)}"></select>
  <select data-palette="secondary-tag" aria-label="${$(e.tags)}"></select>
</div>
<div class="row" data-palette="search-row">
  <input data-palette="search" type="search" placeholder="${$(e.searchPlaceholder)}" size="22" />
  <select data-palette="contains" aria-label="${$(e.containingPlaceholder)}"></select>
  <span class="spacer"></span>
  <span data-palette="count"></span>
</div>
<div class="body">
  <div data-palette="signs" role="listbox" aria-label="Signs"></div>
  <div data-palette="info">
    <div class="big">
      <jsesh-text data-palette="picture" cadrat-height="70"></jsesh-text>
      <span data-palette="code"></span>
    </div>
    <div class="row">
      <button data-palette="choose">${$(e.choose)}</button>
      <button data-palette="variants" title="${$(e.variantsHint)}">${$(e.variantsButton)}</button>
      <button data-palette="containing" title="${$(e.containingHint)}">${$(e.containingButton)}</button>
      <button data-palette="back" title="${$(e.backHint)}">${$(e.back)}</button>
    </div>
    <label><input type="checkbox" data-palette="in-user-palette" /> ${$(e.inUserPalette)}</label>
    <dl>
      <dt>${$(e.values)}</dt>
      <dd data-palette="values"></dd>
      <dt>${$(e.tags)}</dt>
      <dd data-palette="tags"></dd>
      <dt>${$(e.variants)}</dt>
      <dd data-palette="variant-list"></dd>
      <dt>${$(e.contains)}</dt>
      <dd data-palette="parts"></dd>
    </dl>
    <div data-palette="description">
      <jsesh-text data-palette="description-text" cadrat-height="18"></jsesh-text>
    </div>
  </div>
</div>`;
}
function $(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
}
function jo(e, t) {
	let n = t.map((e) => e.value + "\0" + e.label).join("");
	e.dataset.options !== n && (e.dataset.options = n, e.replaceChildren(...t.map((e) => new Option(e.label, e.value)))), e.disabled = t.length === 0;
}
var Mo = class extends HTMLElement {
	static observedAttributes = ["glyphs-url"];
	root;
	_database;
	_controller;
	_labels = So;
	_storage;
	loading = 0;
	ui = /* @__PURE__ */ new Map();
	observer;
	unsubscribe;
	shownSigns;
	cells = /* @__PURE__ */ new Map();
	shownSelected;
	shownInfoCode;
	constructor() {
		super(), this.root = this.attachShadow({ mode: "open" });
	}
	get database() {
		return this._database;
	}
	set database(e) {
		this._database = e, this.isConnected && this.start();
	}
	get controller() {
		return this._controller;
	}
	get labels() {
		return this._labels;
	}
	set labels(e) {
		this._labels = {
			...So,
			...e
		}, this.isConnected && this.start();
	}
	get storage() {
		return this._storage;
	}
	set storage(e) {
		this._storage = e, this.isConnected && this.start();
	}
	choose(e) {
		this._controller?.choose(e);
	}
	connectedCallback() {
		this.start();
	}
	disconnectedCallback() {
		this.stop();
	}
	attributeChangedCallback() {
		this.isConnected && this.getAttribute("glyphs-url") !== null && (this._database = void 0, this.start());
	}
	stop() {
		this.unsubscribe?.(), this.unsubscribe = void 0, this.observer?.disconnect(), this.observer = void 0, this._controller = void 0;
	}
	start() {
		this.stop();
		let e = ++this.loading;
		this._database === void 0 ? (this.root.innerHTML = `<style>${ko}</style><div class="message">${$(this._labels.loading)}</div>`, Promise.resolve().then(() => Na(Ba(this.getAttribute("glyphs-url") ?? void 0))).then((t) => {
			e === this.loading && (this._database = t, this.build(t));
		}, (t) => {
			e === this.loading && (this.root.innerHTML = `<style>${ko}</style><div class="message" role="alert">${$(String(t))}</div>`, this.dispatchEvent(new CustomEvent("jsesh-error", { detail: t })));
		})) : this.build(this._database);
	}
	build(e) {
		let t = new Oo(e, {
			storage: this._storage,
			labels: this._labels
		});
		this._controller = t, this.root.innerHTML = `<style>${ko}</style><div class="palette" part="palette">${Ao(this._labels)}</div>`, this.ui = /* @__PURE__ */ new Map();
		for (let e of this.root.querySelectorAll("[data-palette]")) {
			let t = e.dataset.palette;
			this.ui.set(t, e), e.part.add(t);
		}
		this.shownSigns = void 0, this.shownSelected = void 0, this.shownInfoCode = void 0, this.cells = /* @__PURE__ */ new Map();
		let n = (e) => this.ui.get(e), r = this._labels, i = n("family");
		i.add(new Option(r.selectFamily, ""));
		for (let e of t.familyOptions) i.add(new Option(e.label, e.value));
		this.observer = new IntersectionObserver((e) => this.drawVisibleCells(e), {
			root: n("signs"),
			rootMargin: "200px"
		}), i.addEventListener("change", () => t.setFamily(i.value)), n("show-all").addEventListener("change", (e) => t.setShowAllVariants(e.target.checked));
		let a = n("tag");
		a.addEventListener("change", () => t.setTag(a.value));
		let o = n("secondary-tag");
		o.addEventListener("change", () => t.setSecondaryTag(o.value));
		let s = n("search");
		s.addEventListener("keydown", (e) => {
			e.key === "Enter" && t.search(s.value);
		});
		let c = n("contains");
		c.addEventListener("change", () => t.filterContaining(c.value)), n("variants").addEventListener("click", () => t.showVariants()), n("containing").addEventListener("click", () => t.showContaining()), n("back").addEventListener("click", () => t.back()), n("choose").addEventListener("click", () => t.choose()), n("in-user-palette").addEventListener("change", (e) => t.setInUserPalette(e.target.checked)), n("signs").addEventListener("keydown", (e) => this.gridKey(e)), t.onSignChosen((e) => this.dispatchEvent(new CustomEvent("sign-chosen", {
			detail: e,
			bubbles: !0,
			composed: !0
		}))), this.unsubscribe = t.subscribe(() => this.update()), this.update();
	}
	update() {
		let e = this._controller;
		if (e === void 0) return;
		let t = e.state, n = (e) => this.ui.get(e), r = this._labels, i = (e, t = "") => e.map((e) => ({
			value: e,
			label: e === "" ? t : e
		}));
		n("family").value = t.family, n("show-all").checked = t.showAllVariants, jo(n("tag"), i(t.tags)), n("tag").value = t.tag, jo(n("secondary-tag"), i(t.secondaryTags)), n("secondary-tag").value = t.secondaryTag, jo(n("contains"), i(t.containingOptions, r.containingPlaceholder)), n("contains").value = "", n("count").textContent = r.signCount(t.displayed.length), n("back").disabled = !t.canGoBack, t.displayed !== this.shownSigns && this.showSigns(t.displayed), this.showSelected(t), this.showInfo(t);
	}
	showSigns(e) {
		this.shownSigns = e, this.shownSelected = void 0;
		let t = this.ui.get("signs"), n = this._controller;
		this.observer?.disconnect(), t.scrollTop = 0, this.cells = /* @__PURE__ */ new Map();
		let r = e.map((e) => {
			let t = document.createElement("button");
			return t.className = "sign", t.part.add("sign"), t.dataset.code = e, t.title = e, t.tabIndex = -1, t.setAttribute("role", "option"), t.innerHTML = `<span class="picture"></span><span class="code">${$(e)}</span>`, t.addEventListener("click", () => n.select(e)), t.addEventListener("dblclick", () => n.choose(e)), this.cells.set(e, t), this.observer?.observe(t), t;
		});
		t.replaceChildren(...r);
	}
	showSelected(e) {
		if (e.selected === this.shownSelected) return;
		let t = this.ui.get("signs"), n = this.root.activeElement !== null && t.contains(this.root.activeElement), r = this.shownSelected === void 0 ? void 0 : this.cells.get(this.shownSelected);
		r !== void 0 && (r.classList.remove("selected"), r.part.remove("selected"), r.tabIndex = -1, r.setAttribute("aria-selected", "false")), this.shownSelected = e.selected;
		let i = e.selected === void 0 ? void 0 : this.cells.get(e.selected);
		i !== void 0 && (i.classList.add("selected"), i.part.add("selected"), i.tabIndex = 0, i.setAttribute("aria-selected", "true"), i.scrollIntoView({ block: "nearest" }), n && i.focus());
	}
	showInfo(e) {
		let t = (e) => this.ui.get(e), n = e.info;
		if (t("info").hidden = n === void 0, n === void 0) {
			this.shownInfoCode = void 0;
			return;
		}
		if (t("in-user-palette").checked = n.inUserPalette, n.code === this.shownInfoCode) return;
		this.shownInfoCode = n.code;
		let r = this._controller, i = this._labels;
		t("picture").mdc = n.code, t("code").textContent = n.code, t("values").textContent = n.values.join(", ") || "—", t("tags").textContent = n.tags.join(", ") || "—";
		let a = (e, t) => {
			let n = document.createElement("button");
			return n.className = "code-link", n.part.add("code-link"), n.title = `${e} (${t})`, n.innerHTML = `<jsesh-text cadrat-height="22">${$(e)}</jsesh-text>${$(e)}`, n.addEventListener("click", () => r.reveal(e)), n;
		};
		t("variant-list").replaceChildren(...n.variants.map((e) => a(e.code, e.typeLabel))), t("parts").replaceChildren(...n.parts.map((e) => a(e, i.part))), t("description").hidden = n.description === "", t("description-text").mdc = n.description;
	}
	drawVisibleCells(e) {
		for (let t of e) {
			if (!t.isIntersecting) continue;
			let e = t.target;
			this.observer?.unobserve(e);
			let n = e.firstElementChild;
			Ka(e.dataset.code, { cadratHeight: 34 }).then((e) => n.innerHTML = e, () => n.textContent = "?");
		}
	}
	gridKey(e) {
		let t = this._controller, n = this.ui.get("signs"), r = n.firstElementChild, i = Math.max(1, Math.round(n.clientWidth / (r?.offsetWidth || 1))), a = {
			ArrowRight: 1,
			ArrowLeft: -1,
			ArrowDown: i,
			ArrowUp: -i
		};
		if (e.key in a) t.move(a[e.key]);
		else if (e.key === "Enter" || e.key === " ") t.choose();
		else return;
		e.preventDefault();
	}
};
// packages/palette/src/index.ts
function No() {
	typeof customElements < "u" && customElements.get("jsesh-palette") === void 0 && customElements.define("jsesh-palette", Mo);
}
No();
export { $e as AbsoluteGroup, pt as AbsoluteTab, k as AlphabeticCharacter, da as ApproximateTextMeasurer, We as BasicItem, at as BasicItemList, to as CARET_THICKNESS, qe as Cadrat, ua as CanvasTextMeasurer, ot as Cartouche, it as ComplexLigature, Xa as DEFAULT_CLASS, tn as DEFAULT_DOCUMENT_PREFERENCES, Rr as DEFAULT_FONTS, jr as DEFAULT_GEOMETRY, Pr as DEFAULT_LAYOUT_OPTIONS, Fr as DEFAULT_PAINTING, So as DEFAULT_PALETTE_LABELS, Br as DEFAULT_STYLE, i as DEFAULT_UNIT, xt as DEFAULT_ZONE_PARAMETERS, c as DOCUMENT_DEFAULT_SETTINGS, so as EDITOR_VIEW_CSS, Bt as EMBEDDED_SIGN_FORMAT_VERSION, _o as EditorSession, co as EditorView, kn as EmbeddedSignGlyphProvider, wa as GlyphIndexProvider, Je as HBox, ht as HRule, Ze as Hieroglyph, qn as HieroglyphDrawer, Ke as HieroglyphicText, Ge as HorizontalListElement, Fe as INSERTION_DIRECTION_CODES, D as InnerGroup, nt as Insert, bo as JSeshEditorElement, Mo as JSeshPaletteElement, Ya as JSeshTextElement, Ue as KERNING_AXIS_CODES, rt as Kerning, To as LAST_USED_KEY, o as LAYOUT_SETTINGS, Be as LINE_ALIGNMENT_CODES, Qe as Ligature, dt as LineBreak, uo as LogicalArrowKeyPolicy, Mn as MDCView, lt as MdcComment, xe as MdcParser, me as MdcSyntaxError, w as ModelElement, C as ModelElementAdapter, Ye as Modifier, Xe as ModifiersList, Sr as NO_PAGE, et as Overwrite, Cr as PAGE_GAP, Za as PROCESSED_CLASS, ft as PageBreak, Oo as PaletteController, st as Philology, Q as PseudoFamily, He as RUNNING_ANNOTATION_CODES, F as Rect, gt as RunningAnnotation, S as ShadingCode, Da as SignDatabase, tt as Stack, O as SubCadrat, ut as Superscript, x as SymbolCodes, mt as TAB_AUTO, A as Tab, jn as TabLine, ei as TextRun, E as TopItem, T as TopItemState, Eo as USER_PALETTE_KEY, lo as VisualArrowKeyPolicy, _t as ZONE_UNSET, j as Zone, M as ZoneContent, Wr as applyDocumentPreferences, Qa as autoRender, ti as buildView, io as caretArea, Te as cartoucheTypeCode, Ee as cartoucheTypeForCode, Pe as closeCodeForPhilology, je as codeForLexicalItem, Gr as computeCartouchePartLength, Kr as computeCartoucheSecondaryLength, za as configureJSesh, ct as convertWindowsTransliteration, Ir as cssFont, ka as defaultGlyphDataUrl, xo as defineJSeshEditor, eo as defineJSeshElements, No as defineJSeshPalette, Zr as displayString, hn as documentPreferencesFromMap, gn as documentPreferencesToMap, ya as drawLaidOutText, ea as drawSvg, mo as editTabLine, Vt as embeddedSignId, qt as embeddedSignRendering, Kt as embeddedSignSvg, Ut as embeddedSignsFromMap, Wt as embeddedSignsToMap, xa as fileNameForCode, zr as fontForScript, p as formatLayoutSetting, m as formatLength, Ht as isEmbeddedSignCode, Ie as isHorizontalInsertion, u as isLayoutSettingName, Or as isPageDefined, wr as isPaginated, Xr as isRunRightToLeft, Re as isStartInsertion, ze as isTopInsertion, Le as isVerticalInsertion, R as isWrapping, no as itemAreas, Wa as layOutInPage, _a as layOutText, ga as layOutTextSync, l as layoutSettingKind, Ur as layoutSettingsChanges, Ve as lineAlignmentFromMdc, po as lineBounds, ja as loadGlyphProvider, Na as loadSignDatabase, Co as localStoragePaletteStorage, Ar as maxColumnHeight, kr as maxLineWidth, wo as memoryPaletteStorage, ho as moveTabChange, Gt as nextEmbeddedSignCode, s as normaliseLength, Ne as openCodeForPhilology, Tr as pageStride, Ha as pageStyle, d as parseFlag, f as parseLayoutSetting, Ct as parseMdc, be as parseMdcAst, Mr as percentUnit, qr as philologyWidth, ro as positionAt, mn as preferencePoints, Nr as quadratDirection, wn as readMdcDocument, Ka as renderMdc, ba as renderToSvg, Ba as resolveGlyphsUrl, Hn as scaleZone, Oe as scriptForMdcCode, h as setLayoutSettings, Hr as settingPoints, Ce as shadingToString, ki as signCodes, z as smallTextFont, Qt as stripJSeshHeader, fo as tabNearCaret, Nt as toMdc, Qr as transliterationString, Me as typeForCode, Dr as usableHeight, Er as usableWidth, An as withEmbeddedSigns, B as withStyle, en as writeJSeshHeader, Tn as writeMdcDocument, yt as zoneFills, vt as zoneParameters, bt as zoneScaleFactor };
