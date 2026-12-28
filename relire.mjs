import { createReadStream, createWriteStream, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { createRequire } from "module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
// node_modules/fflate/esm/index.mjs
var require = createRequire("/");
var _a;
try {
	_a = require("worker_threads"), _a.Worker, _a.isMarkedAsUntransferable;
} catch (e) {}
var u8 = Uint8Array, u16 = Uint16Array, i32 = Int32Array;
var fleb = new u8([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]);
var fdeb = new u8([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]);
var clim = new u8([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]);
var freb = function(eb, start) {
	var b = new u16(31);
	for (var i = 0; i < 31; ++i) b[i] = start += 1 << eb[i - 1];
	var r = new i32(b[30]);
	for (var i = 1; i < 30; ++i) for (var j = b[i]; j < b[i + 1]; ++j) r[j] = j - b[i] << 5 | i;
	return {
		b,
		r
	};
};
var _a = freb(fleb, 2), fl = _a.b, revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
_b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (var i = 0; i < 32768; ++i) {
	var x = (i & 43690) >> 1 | (i & 21845) << 1;
	x = (x & 52428) >> 2 | (x & 13107) << 2;
	x = (x & 61680) >> 4 | (x & 3855) << 4;
	rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var hMap = (function(cd, mb, r) {
	var s = cd.length;
	var i = 0;
	var l = new u16(mb);
	for (; i < s; ++i) if (cd[i]) ++l[cd[i] - 1];
	var le = new u16(mb);
	for (i = 1; i < mb; ++i) le[i] = le[i - 1] + l[i - 1] << 1;
	var co;
	if (r) {
		co = new u16(1 << mb);
		var rvb = 15 - mb;
		for (i = 0; i < s; ++i) if (cd[i]) {
			var sv = i << 4 | cd[i];
			var r_1 = mb - cd[i];
			var v = le[cd[i] - 1]++ << r_1;
			for (var m = v | (1 << r_1) - 1; v <= m; ++v) co[rev[v] >> rvb] = sv;
		}
	} else {
		co = new u16(s);
		for (i = 0; i < s; ++i) if (cd[i]) co[i] = rev[le[cd[i] - 1]++] >> 15 - cd[i];
	}
	return co;
});
var flt = new u8(288);
for (var i = 0; i < 144; ++i) flt[i] = 8;
for (var i = 144; i < 256; ++i) flt[i] = 9;
for (var i = 256; i < 280; ++i) flt[i] = 7;
for (var i = 280; i < 288; ++i) flt[i] = 8;
var fdt = new u8(32);
for (var i = 0; i < 32; ++i) fdt[i] = 5;
var flm = /*#__PURE__*/ hMap(flt, 9, 0);
var fdm = /*#__PURE__*/ hMap(fdt, 5, 0);
var shft = function(p) {
	return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
	if (s == null || s < 0) s = 0;
	if (e == null || e > v.length) e = v.length;
	return new u8(v.subarray(s, e));
};
var wbits = function(d, p, v) {
	v <<= p & 7;
	var o = p / 8 | 0;
	d[o] |= v;
	d[o + 1] |= v >> 8;
};
var wbits16 = function(d, p, v) {
	v <<= p & 7;
	var o = p / 8 | 0;
	d[o] |= v;
	d[o + 1] |= v >> 8;
	d[o + 2] |= v >> 16;
};
var hTree = function(d, mb) {
	var t = [];
	for (var i = 0; i < d.length; ++i) if (d[i]) t.push({
		s: i,
		f: d[i]
	});
	var s = t.length;
	var t2 = t.slice();
	if (s <= 1) {
		var c = s && t[0].s;
		var v = new u8(c + 1);
		v[c] = 1;
		return {
			t: v,
			l: 1
		};
	}
	t.sort(function(a, b) {
		return a.f - b.f;
	});
	t.push({
		s: -1,
		f: 25001
	});
	var l = t[0], r = t[1], i0 = 0, i1 = 1, i2 = 2;
	t[0] = {
		s: -1,
		f: l.f + r.f,
		l,
		r
	};
	while (i1 != s - 1) {
		l = t[t[i0].f < t[i2].f ? i0++ : i2++];
		r = t[i0 != i1 && t[i0].f < t[i2].f ? i0++ : i2++];
		t[i1++] = {
			s: -1,
			f: l.f + r.f,
			l,
			r
		};
	}
	var maxSym = t2[0].s;
	for (var i = 1; i < s; ++i) if (t2[i].s > maxSym) maxSym = t2[i].s;
	var tr = new u16(maxSym + 1);
	var mbt = ln(t[i1 - 1], tr, 0);
	if (mbt > mb) {
		var i = 0, dt = 0;
		var lft = mbt - mb, cst = 1 << lft;
		t2.sort(function(a, b) {
			return tr[b.s] - tr[a.s] || a.f - b.f;
		});
		for (; i < s; ++i) {
			var i2_1 = t2[i].s;
			if (tr[i2_1] > mb) {
				dt += cst - (1 << mbt - tr[i2_1]);
				tr[i2_1] = mb;
			} else break;
		}
		dt >>= lft;
		while (dt > 0) {
			var i2_2 = t2[i].s;
			if (tr[i2_2] < mb) dt -= 1 << mb - tr[i2_2]++ - 1;
			else ++i;
		}
		for (; i >= 0 && dt; --i) {
			var i2_3 = t2[i].s;
			if (tr[i2_3] == mb) {
				--tr[i2_3];
				++dt;
			}
		}
		mbt = mb;
	}
	return {
		t: new u8(tr),
		l: mbt
	};
};
var ln = function(n, l, d) {
	return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
};
var lc = function(c) {
	var s = c.length;
	while (s && !c[--s]);
	var cl = new u16(++s);
	var cli = 0, cln = c[0], cls = 1;
	var w = function(v) {
		cl[cli++] = v;
	};
	for (var i = 1; i <= s; ++i) if (c[i] == cln && i != s) ++cls;
	else {
		if (!cln && cls > 2) {
			for (; cls > 138; cls -= 138) w(32754);
			if (cls > 2) {
				w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
				cls = 0;
			}
		} else if (cls > 3) {
			w(cln), --cls;
			for (; cls > 6; cls -= 6) w(8304);
			if (cls > 2) w(cls - 3 << 5 | 8208), cls = 0;
		}
		while (cls--) w(cln);
		cls = 1;
		cln = c[i];
	}
	return {
		c: cl.subarray(0, cli),
		n: s
	};
};
var clen = function(cf, cl) {
	var l = 0;
	for (var i = 0; i < cl.length; ++i) l += cf[i] * cl[i];
	return l;
};
var wfblk = function(out, pos, dat) {
	var s = dat.length;
	var o = shft(pos + 2);
	out[o] = s;
	out[o + 1] = s >> 8;
	out[o + 2] = out[o] ^ 255;
	out[o + 3] = out[o + 1] ^ 255;
	for (var i = 0; i < s; ++i) out[o + i + 4] = dat[i];
	return (o + 4 + s) * 8;
};
var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
	wbits(out, p++, final);
	++lf[256];
	var _a = hTree(lf, 15), dlt = _a.t, mlb = _a.l;
	var _b = hTree(df, 15), ddt = _b.t, mdb = _b.l;
	var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
	var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
	var lcfreq = new u16(19);
	for (var i = 0; i < lclt.length; ++i) ++lcfreq[lclt[i] & 31];
	for (var i = 0; i < lcdt.length; ++i) ++lcfreq[lcdt[i] & 31];
	var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
	var nlcc = 19;
	for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc);
	var flen = bl + 5 << 3;
	var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
	var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
	if (bs >= 0 && flen <= ftlen && flen <= dtlen) return wfblk(out, p, dat.subarray(bs, bs + bl));
	var lm, ll, dm, dl;
	wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
	if (dtlen < ftlen) {
		lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
		var llm = hMap(lct, mlcb, 0);
		wbits(out, p, nlc - 257);
		wbits(out, p + 5, ndc - 1);
		wbits(out, p + 10, nlcc - 4);
		p += 14;
		for (var i = 0; i < nlcc; ++i) wbits(out, p + 3 * i, lct[clim[i]]);
		p += 3 * nlcc;
		var lcts = [lclt, lcdt];
		for (var it = 0; it < 2; ++it) {
			var clct = lcts[it];
			for (var i = 0; i < clct.length; ++i) {
				var len = clct[i] & 31;
				wbits(out, p, llm[len]), p += lct[len];
				if (len > 15) wbits(out, p, clct[i] >> 5 & 127), p += clct[i] >> 12;
			}
		}
	} else lm = flm, ll = flt, dm = fdm, dl = fdt;
	for (var i = 0; i < li; ++i) {
		var sym = syms[i];
		if (sym > 255) {
			var len = sym >> 18 & 31;
			wbits16(out, p, lm[len + 257]), p += ll[len + 257];
			if (len > 7) wbits(out, p, sym >> 23 & 31), p += fleb[len];
			var dst = sym & 31;
			wbits16(out, p, dm[dst]), p += dl[dst];
			if (dst > 3) wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
		} else wbits16(out, p, lm[sym]), p += ll[sym];
	}
	wbits16(out, p, lm[256]);
	return p + ll[256];
};
var deo = /*#__PURE__*/ new i32([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]);
var et = /*#__PURE__*/ new u8(0);
var dflt = function(dat, lvl, plvl, pre, post, st) {
	var s = st.z == null ? dat.length : st.z;
	var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
	var w = o.subarray(pre, o.length - post);
	var lst = st.l;
	var pos = (st.r || 0) & 7, wi = st.w || 0;
	if (lvl) {
		if (pos) w[0] = st.r >> 3;
		var opt = deo[lvl - 1];
		var n = opt >> 13, c = opt & 8191;
		var msk_1 = (1 << plvl) - 1;
		var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
		var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
		var hsh = function(i) {
			return (dat[i] ^ dat[i + 1] << bs1_1 ^ dat[i + 2] << bs2_1) & msk_1;
		};
		var syms = new i32(25e3);
		var lf = new u16(288), df = new u16(32);
		var lc_1 = 0, eb = 0, i = st.i || 0, li = 0, bs = wi;
		for (; i + 2 < s; ++i) {
			var hv = hsh(i);
			var imod = i & 32767, pimod = head[hv];
			prev[imod] = pimod;
			head[hv] = imod;
			if (wi <= i) {
				var rem = s - i;
				if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
					pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i - bs, pos);
					li = lc_1 = eb = 0, bs = i;
					for (var j = 0; j < 286; ++j) lf[j] = 0;
					for (var j = 0; j < 30; ++j) df[j] = 0;
				}
				var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
				if (rem > 2 && hv == hsh(i - dif)) {
					var maxn = Math.min(n, rem) - 1;
					var maxd = Math.min(32767, i);
					var ml = Math.min(258, rem);
					while (dif <= maxd && --ch_1 && imod != pimod) {
						if (dat[i + l] == dat[i + l - dif]) {
							var nl = 0;
							for (; nl < ml && dat[i + nl] == dat[i + nl - dif]; ++nl);
							if (nl > l) {
								l = nl, d = dif;
								if (nl > maxn) break;
								var mmd = Math.min(dif, nl - 2);
								var md = 0;
								for (var j = 0; j < mmd; ++j) {
									var ti = i - dif + j & 32767;
									var cd = ti - prev[ti] & 32767;
									if (cd > md) md = cd, pimod = ti;
								}
							}
						}
						imod = pimod, pimod = prev[imod];
						dif += imod - pimod & 32767;
					}
				}
				if (d) {
					syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
					var lin = revfl[l] & 31, din = revfd[d] & 31;
					eb += fleb[lin] + fdeb[din];
					++lf[257 + lin];
					++df[din];
					wi = i + l;
					++lc_1;
				} else {
					syms[li++] = dat[i];
					++lf[dat[i]];
				}
			}
		}
		for (i = Math.max(i, wi); i < s; ++i) {
			syms[li++] = dat[i];
			++lf[dat[i]];
		}
		pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i - bs, pos);
		if (!lst) {
			st.r = pos & 7 | w[pos / 8 | 0] << 3;
			pos -= 7;
			st.h = head, st.p = prev, st.i = i;
		}
	} else {
		var z = Math.max(s, wi + lst);
		for (var i = wi; i < z; i += 65535) {
			var e = i + 65535;
			if (e >= s) {
				w[pos / 8 | 0] = lst;
				e = s;
			}
			pos = wfblk(w, pos + 1, dat.subarray(i, e));
		}
		st.i = s;
	}
	return slc(o, 0, pre + shft(pos) + post);
};
var crct = /*#__PURE__*/ (function() {
	var t = /* @__PURE__ */ new Int32Array(256);
	for (var i = 0; i < 256; ++i) {
		var c = i, k = 9;
		while (--k) c = (c & 1 && -306674912) ^ c >>> 1;
		t[i] = c;
	}
	return t;
})();
var crc = function() {
	var c = -1;
	return {
		p: function(d) {
			var cr = c;
			for (var i = 0; i < d.length; ++i) cr = crct[cr & 255 ^ d[i]] ^ cr >>> 8;
			c = cr;
		},
		d: function() {
			return ~c;
		}
	};
};
var dopt = function(dat, opt, pre, post, st) {
	if (!st) {
		st = { l: 1 };
		if (opt.dictionary) {
			var dict = opt.dictionary.subarray(-32768);
			var newDat = new u8(dict.length + dat.length);
			newDat.set(dict);
			newDat.set(dat, dict.length);
			dat = newDat;
			st.w = dict.length;
		}
	}
	return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var wbytes = function(d, b, v) {
	for (; v; ++b) d[b] = v, v >>>= 8;
};
var gzh = function(c, o) {
	var fn = o.filename;
	c[0] = 31, c[1] = 139, c[2] = 8, c[8] = o.level < 2 ? 4 : o.level == 9 ? 2 : 0, c[9] = 3;
	if (o.mtime != 0) wbytes(c, 4, Math.floor(new Date(o.mtime || Date.now()) / 1e3));
	if (fn) {
		c[3] = 8;
		for (var i = 0; i <= fn.length; ++i) c[i + 10] = fn.charCodeAt(i);
	}
};
var gzhl = function(o) {
	return 10 + (o.filename ? o.filename.length + 1 : 0);
};
/**
* Compresses data with GZIP
* @param data The data to compress
* @param opts The compression options
* @returns The gzipped version of the data
*/
function gzipSync(data, opts) {
	if (!opts) opts = {};
	var c = crc(), l = data.length;
	c.p(data);
	var d = dopt(data, opts, gzhl(opts), 8), s = d.length;
	return gzh(d, opts), wbytes(d, s - 8, c.d()), wbytes(d, s - 4, l), d;
}
var te = typeof TextEncoder != "undefined" && /*#__PURE__*/ new TextEncoder();
var td = typeof TextDecoder != "undefined" && /*#__PURE__*/ new TextDecoder();
try {
	td.decode(et, { stream: true });
} catch (e) {}
/**
* Converts a string into a Uint8Array for use with compression/decompression methods
* @param str The string to encode
* @param latin1 Whether or not to interpret the data as Latin-1. This should
*               not need to be true unless decoding a binary string.
* @returns The string encoded in UTF-8/Latin-1 binary
*/
function strToU8(str, latin1) {
	if (latin1) {
		var ar_1 = new u8(str.length);
		for (var i = 0; i < str.length; ++i) ar_1[i] = str.charCodeAt(i);
		return ar_1;
	}
	if (te) return te.encode(str);
	var l = str.length;
	var ar = new u8(str.length + (str.length >> 1));
	var ai = 0;
	var w = function(v) {
		ar[ai++] = v;
	};
	for (var i = 0; i < l; ++i) {
		if (ai + 5 > ar.length) {
			var n = new u8(ai + 8 + (l - i << 1));
			n.set(ar);
			ar = n;
		}
		var c = str.charCodeAt(i);
		if (c < 128 || latin1) w(c);
		else if (c < 2048) w(192 | c >> 6), w(128 | c & 63);
		else if (c > 55295 && c < 57344) c = 65536 + ((c & 1023) << 10) | str.charCodeAt(++i) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
		else w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
	}
	return slc(ar, 0, ai);
}
// src/engines/veille/tar.ts
/** Lecture en flux d'une archive .tar.gz : seuls les fichiers demandés sont conservés en mémoire. */
async function lireTarGz(flux, voulu, progres, 
/** Traite chaque fichier au passage, sans rien garder en mémoire */
surFichier) {
	let recus = 0;
	const compte = new TransformStream({ transform(c, ctl) {
		recus += c.byteLength;
		progres?.(recus);
		ctl.enqueue(c);
	} });
	const lecteur = flux.pipeThrough(compte).pipeThrough(new DecompressionStream("gzip")).getReader();
	const sortie = /* @__PURE__ */ new Map();
	const dec = new TextDecoder();
	const morceaux = [];
	let dispo = 0, fini = false;
	const remplir = async (n) => {
		while (dispo < n && !fini) {
			const r = await lecteur.read();
			if (r.done) fini = true;
			else {
				morceaux.push(r.value);
				dispo += r.value.byteLength;
			}
		}
		return dispo >= n;
	};
	/** Consomme n octets ; ne les copie que si `garder`. */
	const prendre = async (n, garder) => {
		const out = garder ? new Uint8Array(n) : null;
		let lu = 0;
		while (lu < n) {
			if (!await remplir(1)) throw new Error("Archive tronquée");
			const m = morceaux[0], pris = Math.min(m.byteLength, n - lu);
			out?.set(m.subarray(0, pris), lu);
			lu += pris;
			dispo -= pris;
			if (pris === m.byteLength) morceaux.shift();
			else morceaux[0] = m.subarray(pris);
		}
		return out;
	};
	const txt = (b, d, l) => dec.decode(b.subarray(d, d + l)).replace(/\0.*$/s, "");
	let nomPax;
	while (await remplir(512)) {
		const h = await prendre(512, true);
		if (h.every((x) => x === 0)) break;
		const taille = parseInt(txt(h, 124, 12).trim() || "0", 8);
		const type = String.fromCharCode(h[156]);
		const prefixe = txt(h, 345, 155);
		const nom = nomPax ?? (prefixe ? `${prefixe}/${txt(h, 0, 100)}` : txt(h, 0, 100));
		nomPax = void 0;
		const special = type === "x" || type === "L";
		const corps = await prendre(taille, special || (type === "0" || h[156] === 0) && voulu(nom));
		if (taille % 512) await prendre(512 - taille % 512, false);
		if (corps && special) {
			const t = dec.decode(corps);
			nomPax = type === "L" ? t.replace(/\0.*$/s, "") : t.match(/\d+ path=([^\n]+)\n/)?.[1];
		} else if (corps) {
			if (surFichier) surFichier(nom, dec.decode(corps));
			else sortie.set(nom, dec.decode(corps));
		}
	}
	return sortie;
}
// src/engines/veille/format.ts
/** Chemins acceptés pour chaque champ, du plus précis au plus large. Un chemin est une fin de parcours : « META_CONTENEUR/TITRE ». */
const FORMAT = {
	conteneur: {
		num: ["META_CONTENEUR/NUM", "NUM"],
		titre: ["META_CONTENEUR/TITRE", "TITRE"],
		etat: ["META_CONTENEUR/ETAT", "ETAT"]
	},
	texte: {
		titre: [
			"META_TEXTE_VERSION/TITREFULL",
			"TITREFULL",
			"META_TEXTE_VERSION/TITRE",
			"TITRE"
		],
		etat: ["META_TEXTE_VERSION/ETAT", "ETAT"],
		date: ["META_TEXTE_CHRONICLE/DATE_TEXTE", "DATE_TEXTE"]
	},
	article: {
		num: ["META_ARTICLE/NUM", "NUM"],
		titre: ["META_ARTICLE/TITRE", "TITRE"],
		etat: ["META_ARTICLE/ETAT", "ETAT"],
		contenu: ["BLOC_TEXTUEL/CONTENU", "CONTENU"]
	}
};
const ENT = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: "\"",
	apos: "'",
	nbsp: " "
};
const decoder = (s) => s.replace(/&(#x?[\da-f]+|\w+);/gi, (t, c) => c[0] === "#" ? String.fromCodePoint(c[1] === "x" || c[1] === "X" ? parseInt(c.slice(2), 16) : +c.slice(1)) : ENT[c] ?? t);
const plat = (s) => decoder(s.replace(/<!\[CDATA\[|\]\]>/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const proche = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const HTML = /^(p|br|div|span|b|i|u|em|strong|sup|sub|table|tbody|thead|tr|td|th|ul|ol|li|a|font|center|blockquote|h\d|hr|img|col|colgroup|caption)$/i;
/** Toutes les feuilles d'une fiche : éléments XML (balises de mise en forme exclues), attributs, ou propriétés JSON */
function parcourir(x) {
	const out = [];
	if (/^\s*[{[]/.test(x)) {
		const v = (o, c) => {
			if (o && typeof o === "object") for (const [k, y] of Object.entries(o)) v(y, Array.isArray(o) ? c : `${c}/${k}`);
			else if (o !== null && o !== void 0) out.push({
				chemin: c,
				brut: String(o)
			});
		};
		try {
			v(JSON.parse(x), "");
		} catch {}
		return out;
	}
	const pile = [], re = /<(\/)?([\w:.-]+)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/)?>/g;
	for (let m; m = re.exec(x);) {
		const nom = m[2].replace(/^.*:/, "");
		if (HTML.test(nom)) continue;
		const c = `${pile.map((p) => `/${p.nom}`).join("")}/${nom}`;
		if (m[1]) {
			let k = pile.length - 1;
			while (k >= 0 && pile[k].nom !== nom) k--;
			if (k >= 0) {
				const ch = pile.slice(0, k + 1).map((p) => `/${p.nom}`).join("");
				out.push({
					chemin: ch,
					brut: x.slice(pile[k].de, m.index)
				});
				pile.length = k;
			}
			continue;
		}
		for (const a of m[3].matchAll(/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) out.push({
			chemin: `${c}/@${a[1]}`,
			brut: a[2] ?? a[3]
		});
		if (!m[4]) pile.push({
			nom,
			de: re.lastIndex
		});
	}
	return out;
}
const finit = (chemin, fin) => chemin.toUpperCase().endsWith(`/${fin.toUpperCase()}`);
/** Valeur brute d'un champ, d'après les chemins du format */
function champBrut(N, chemins = []) {
	for (const c of chemins) {
		const n = N.find((y) => finit(y.chemin, c) && y.brut.trim());
		if (n) return n.brut;
	}
	return "";
}
/** Lecture rapide : la balise attendue, sans parcourir la fiche. Sert tant que le format habituel tient. */
function champVite(x, chemins = []) {
	for (const c of chemins) {
		const P = c.split("/"), b = P.at(-1);
		let z = x;
		if (P.length > 1) {
			const d = x.search(new RegExp(`<${P[0]}[ >]`)), f = d < 0 ? -1 : x.indexOf(`</${P[0]}>`, d);
			if (f < 0) continue;
			z = x.slice(d, f);
		}
		const m = z.match(new RegExp(`<${b}(?: [^>]*)?>([\\s\\S]*?)</${b}>`));
		if (m?.[1].trim()) return m[1];
	}
	return "";
}
/** Valeur d'un champ : lecture rapide en XML, parcours complet pour le JSON ou une valeur rangée dans un attribut */
const valeur = (x, chemins = []) => /^\s*[{[]/.test(x) || chemins[0]?.includes("@") ? champBrut(parcourir(x), chemins) : champVite(x, chemins);
const identifiant = (chemin, x) => chemin.match(/KALI(?:CONT|TEXT|ARTI)\d+/g)?.at(-1) ?? x.match(/KALI(?:CONT|TEXT|ARTI)\d+/)?.[0] ?? "";
const genreDe = (id) => id.startsWith("KALICONT") ? "conteneur" : id.startsWith("KALITEXT") ? "texte" : id.startsWith("KALIARTI") ? "article" : void 0;
const egal = (champ, lu, attendu) => {
	if (champ === "etat") return plat(lu) === attendu;
	const a = proche(plat(decoder(lu))), b = proche(attendu);
	return champ === "contenu" ? b.length > 12 && a.startsWith(b) : a === b;
};
/** Contrôle le format sur les témoins présents dans la livraison ; réapprend chaque champ qui ne répond plus. */
function accorder(fiches, temoins, format = FORMAT, seuil = .6) {
	const T = new Map(temoins.map((t) => [t.id, t])), f = structuredClone(format), appris = [], perdus = [], taux = {}, L = fiches.flatMap((y) => {
		const t = T.get(y.id);
		return t ? [{
			t,
			N: parcourir(y.x)
		}] : [];
	});
	for (const g of [
		"conteneur",
		"texte",
		"article"
	]) for (const c of Object.keys(FORMAT[g])) {
		const ici = L.filter((y) => y.t.genre === g && y.t[c]);
		if (ici.length < 5) continue;
		const cle = `${g}.${c}`, juste = (ch) => ici.filter((y) => egal(c, champBrut(y.N, ch), y.t[c])).length / ici.length;
		taux[cle] = juste(f[g][c]);
		if (taux[cle] >= seuil) continue;
		const score = /* @__PURE__ */ new Map();
		for (const y of ici) for (const ch of new Set(y.N.filter((n) => egal(c, n.brut, y.t[c])).map((n) => n.chemin))) score.set(ch, (score.get(ch) ?? 0) + 1);
		const max = Math.max(0, ...score.values()), m = [...score].filter((y) => y[1] >= max * .95).sort((a, b) => Number(a[0].includes("@")) - Number(b[0].includes("@")) || a[0].length - b[0].length || b[1] - a[1])[0];
		if (!m || m[1] / ici.length < seuil) {
			perdus.push(cle);
			continue;
		}
		f[g][c] = [m[0].split("/").slice(-2).join("/"), ...f[g][c]];
		taux[cle] = juste(f[g][c]);
		if (taux[cle] >= seuil) appris.push(`${cle} ← ${m[0]}`);
		else perdus.push(cle);
	}
	return {
		format: f,
		appris,
		taux,
		perdus
	};
}
/** Textes rattachés à une convention, avec le nom de leur groupe (« Textes Salaires »). Le second passage ne s'appuie que sur les identifiants et l'ordre de lecture. */
function liensDe(x) {
	const out = [];
	let groupe = "";
	for (const m of x.matchAll(/<TITRE_TM[^>]*>([\s\S]*?)<\/TITRE_TM>|<LIEN_TXT[^>]*idtxt="(\w+)"/g)) if (m[1] !== void 0) groupe = plat(m[1]);
	else out.push({
		id: m[2],
		groupe
	});
	if (out.length) return out;
	const vus = /* @__PURE__ */ new Set();
	for (const m of x.matchAll(/(KALITEXT\d+)|[>"]\s*(textes? (?:de base|attach[ée]s|salaires?|parus|extension|associ[ée]s)[^<"]{0,60})\s*[<"]/gi)) if (m[2]) groupe = plat(m[2]);
	else if (!vus.has(m[1])) {
		vus.add(m[1]);
		out.push({
			id: m[1],
			groupe
		});
	}
	return out;
}
/** Texte auquel appartient un article */
const texteDe = (x) => x.match(/<TEXTE [^>]*cid="(KALITEXT\d+)"/)?.[1] ?? x.match(/id_txt="(KALITEXT\d+)"/)?.[1] ?? x.match(/KALITEXT\d+/)?.[0] ?? "";
const texteVoisin = (x) => x.match(/id_txt="(KALITEXT\d+)"/)?.[1] ?? "";
const sectionsDe = (x) => [...(x.match(/<CONTEXTE>([\s\S]*?)<\/CONTEXTE>/)?.[1] ?? "").matchAll(/<TITRE_TM[^>]*>([\s\S]*?)<\/TITRE_TM>/g)].map((m) => plat(m[1]));
/** Contenu en HTML : le XML l'écrit parfois échappé, le JSON toujours en texte */
const html = (brut) => decoder(brut.replace(/<!\[CDATA\[|\]\]>/g, "").replace(/&(lt|gt|amp);/g, /<[a-z]/i.test(brut) ? "&amp;$1;" : "&$1;"));
/** Nom des archives : la complète, puis celles des jours suivants. Reconnues à leur date et à leur nom, pas à une écriture exacte. */
function choisirArchives(page) {
	const noms = [...new Set([...page.matchAll(/href=["']?(?:[^"'>]*\/)?([^"'>/]+\.(?:tar\.gz|tgz))["'>\s]/gi)].map((m) => decodeURIComponent(m[1])))], jour = (n) => {
		const m = n.match(/(20\d\d)[-_]?(\d\d)[-_]?(\d\d)(?:[-_T]?(\d{4,6}))?/);
		return m ? `${m[1]}${m[2]}${m[3]}-${(m[4] ?? "").padEnd(6, "0")}` : "";
	}, D = noms.filter(jour), globale = D.filter((n) => /freemium|global|complet|full|stock/i.test(n)).sort((a, b) => jour(a).localeCompare(jour(b))).at(-1);
	if (!globale) throw new Error("Archive complète introuvable sur le serveur de la DILA");
	return [globale, ...D.filter((n) => n !== globale && !/freemium|global|complet|full|stock/i.test(n) && jour(n) > jour(globale)).sort((a, b) => jour(a).localeCompare(jour(b)))];
}
const jourArchive = (n) => n.match(/(20\d\d)[-_]?(\d\d)[-_]?(\d\d)/)?.slice(1, 4).join("-") ?? "";
// scripts/kaliDila.ts
/**
* Base KALI de la DILA (données ouvertes de Légifrance) : toutes les conventions collectives, mise à jour chaque jour ouvré.
* Une archive complète, puis une archive par jour. Les archives sont gardées dans un dossier de cache.
*/
const BASE = "https://echanges.dila.gouv.fr/OPENDATA/KALI/";
const CACHE = process.env.KALI_CACHE ?? join(tmpdir(), "conventions-kali");
/** Trois essais espacés : une coupure du serveur n'est pas un changement de format */
async function essayer(f) {
	let e;
	for (const p of [
		0,
		5,
		30
	]) {
		if (p) await new Promise((x) => setTimeout(x, p * 1e3));
		try {
			const r = await f();
			if (r.ok) return r;
			e = /* @__PURE__ */ new Error(`${new URL(r.url).pathname} : réponse ${r.status}`);
		} catch (x) {
			e = x;
		}
	}
	throw e;
}
async function archives() {
	mkdirSync(CACHE, { recursive: true });
	const liste = choisirArchives(await (await essayer(() => fetch(BASE))).text());
	for (let i = 0; i < liste.length; i += 4) await Promise.all(liste.slice(i, i + 4).map(async (n) => {
		const f = join(CACHE, n);
		if (existsSync(f) && statSync(f).size) return;
		const r = await essayer(() => fetch(BASE + n));
		if (!r.body) throw new Error(`${n} : réponse vide`);
		await pipeline(Readable.fromWeb(r.body), createWriteStream(`${f}.part`));
		renameSync(`${f}.part`, f);
	}));
	for (const f of readdirSync(CACHE)) if (/\.(tar\.gz|tgz)$/.test(f) && !liste.includes(f)) rmSync(join(CACHE, f));
	return liste.map((n) => join(CACHE, n));
}
/** `utiles` choisit, une fois conteneurs et textes connus, les textes dont il faut lire les articles. `temoins` : fiches connues d'une lecture précédente, pour contrôler le format. */
async function lireKali(utiles, temoins = [], format0 = FORMAT, sources) {
	const fichiers = sources ?? await archives(), lire = (voulu, f) => fichiers.reduce((p, a) => p.then(async () => {
		await lireTarGz(Readable.toWeb(createReadStream(a, { highWaterMark: 1 << 20 })), voulu, void 0, f);
	}), Promise.resolve());
	const conteneurs = /* @__PURE__ */ new Map(), textes = /* @__PURE__ */ new Map(), articles = /* @__PURE__ */ new Map(), connus = new Set(temoins.map((t) => t.id)), appris = [];
	let F = format0;
	const retirer = (x) => {
		for (const [id] of x.matchAll(/KALI(?:CONT|TEXT|ARTI)\d+/g)) {
			conteneurs.delete(id);
			textes.delete(id);
			articles.delete(id);
		}
	}, champ = (x, g, c) => valeur(x, F[g][c]);
	/** Relit une étape si les témoins montrent que le format a changé */
	const etape = async (nom, chemins, passage, vide) => {
		let vus = /* @__PURE__ */ new Map(), voulu = chemins[0];
		await passage(voulu, vus);
		if (vide()) {
			voulu = chemins[1];
			vus = /* @__PURE__ */ new Map();
			await passage(voulu, vus);
			if (!vide()) appris.push(`${nom} : fichiers rangés ailleurs`);
		}
		const a = accorder([...vus].map(([id, x]) => ({
			id,
			x
		})), temoins, F);
		if (a.perdus.length) throw new Error(`Format de Légifrance non reconnu (${a.perdus.join(", ")}) : données précédentes conservées`);
		if (a.appris.length) {
			appris.push(...a.appris);
			F = a.format;
			await passage(voulu, /* @__PURE__ */ new Map());
		}
	};
	await etape("conventions et textes", [/\/(conteneur|texte\/version)\/.*\.xml$/, /KALI(CONT|TEXT)\d+\.(xml|json)$/i], (voulu, vus) => {
		conteneurs.clear();
		textes.clear();
		return lire((c) => voulu.test(c) || /suppression.*\.dat$/.test(c), (c, x) => {
			if (c.endsWith(".dat")) return retirer(x.replace(/^.*(section_ta|\/article\/).*$/gm, ""));
			const id = identifiant(c, x), g = genreDe(id);
			if (connus.has(id) && (g !== "texte" || valeur(x, F.texte.etat) || !vus.has(id))) vus.set(id, x);
			if (g === "texte") {
				const etat = champ(x, "texte", "etat").trim(), titre = plat(champ(x, "texte", "titre"));
				if (etat || !textes.has(id)) textes.set(id, {
					id,
					titre,
					etat,
					date: champ(x, "texte", "date").trim(),
					fin: x.match(/<DATE_FIN>([^<]*)/)?.[1] ?? ""
				});
				return;
			}
			if (g !== "conteneur") return;
			const nature = x.match(/<NATURE>([^<]*)</)?.[1];
			if (nature && nature !== "IDCC") return;
			conteneurs.set(id, {
				id,
				idcc: champ(x, "conteneur", "num").trim(),
				titre: plat(champ(x, "conteneur", "titre")),
				etat: champ(x, "conteneur", "etat").trim(),
				textes: liensDe(x)
			});
		});
	}, () => !conteneurs.size || !textes.size);
	const voulus = utiles([...conteneurs.values()], textes);
	await etape("articles", [/\/article\/.*\.xml$/, /KALIARTI\d+\.(xml|json)$/i], (voulu, vus) => {
		articles.clear();
		return lire((c) => voulu.test(c) || /suppression.*\.dat$/.test(c), (c, x) => {
			if (c.endsWith(".dat")) return retirer(x);
			const id = identifiant(c, x);
			if (connus.has(id)) vus.set(id, x);
			const t = texteDe(x), v = voulus.has(t) ? t : texteVoisin(x);
			if (!voulus.has(v)) return;
			articles.set(id, {
				id,
				texte: v,
				num: plat(champ(x, "article", "num")),
				titre: plat(champ(x, "article", "titre")),
				etat: champ(x, "article", "etat").trim(),
				sections: sectionsDe(x),
				html: html(champ(x, "article", "contenu"))
			});
		});
	}, () => !articles.size);
	const parTexte = /* @__PURE__ */ new Map();
	for (const a of [...articles.values()].sort((p, q) => p.id.localeCompare(q.id))) {
		if (!parTexte.has(a.texte)) parTexte.set(a.texte, []);
		parTexte.get(a.texte).push(a);
	}
	const un = (L, bon) => {
		const B = L.filter(bon).sort((a, b) => a.id.localeCompare(b.id)), pas = Math.max(1, Math.floor(B.length / 40));
		return B.filter((_, i) => i % pas === 0).slice(0, 40);
	};
	const neufs = [
		...un([...conteneurs.values()], (c) => /^\d+$/.test(c.idcc) && !!c.titre && !!c.etat).map((c) => ({
			id: c.id,
			genre: "conteneur",
			num: c.idcc,
			titre: c.titre,
			etat: c.etat
		})),
		...un([...textes.values()], (t) => !!t.titre && !!t.etat && !!t.date).map((t) => ({
			id: t.id,
			genre: "texte",
			titre: t.titre,
			etat: t.etat,
			date: t.date
		})),
		...un([...articles.values()], (a) => !!a.etat && plat(a.html).length > 90).map((a) => ({
			id: a.id,
			genre: "article",
			...a.num ? { num: a.num } : {},
			...a.titre ? { titre: a.titre } : {},
			etat: a.etat,
			contenu: plat(a.html).slice(0, 80)
		}))
	];
	return {
		conteneurs: [...conteneurs.values()],
		textes,
		articles: parTexte,
		archive: jourArchive(fichiers.at(-1)),
		fichiers: [.../* @__PURE__ */ new Set([fichiers[0], fichiers.at(-1)])].map((f) => f.split("/").at(-1)),
		format: F,
		temoins: neufs,
		appris
	};
}
// scripts/catalogueCcn.ts
/** Noms courts des conventions récentes, que le catalogue des ministères sociaux ne connaît pas encore. */
const NOMS$1 = {
	"3249": "Carrières et matériaux de construction",
	"3251": "Bijouterie, joaillerie, orfèvrerie, horlogerie",
	"3252": "Création et événement (entreprises techniques)",
	"3253": "Cabinets d’avocats (avocats salariés et personnel)",
	"3254": "Boucherie, charcuterie, traiteur, poissonnerie",
	"3255": "Boulangerie et pâtisserie industrielles, professionnels de l’œuf",
	"3256": "Établissements de soins vétérinaires",
	"7026": "Activités hippiques (centres équestres, entraînement)",
	"7027": "Conseil et service en élevage",
	"7028": "Coopératives agricoles de fleurs, fruits et légumes, conserveries, lin et déshydratation",
	"7520": "Enseignement et formation aux métiers du territoire",
	"1816": "Importation charbonnière maritime : ouvriers",
	"1622": "Importation charbonnière et combustibles en gros : ETAM",
	"1591": "Importation charbonnière et combustibles en gros : cadres",
	"1391": "Manutention et nettoyage sur les aéroports de la région parisienne",
	"2064": "Laboratoires cinématographiques et sous-titrage",
	"354": "Ganterie de peau",
	"1740": "Bâtiment de la région parisienne : ouvriers (1993)",
	"7015": "Gardes-chasse et gardes-pêche particuliers",
	"14": "Production cinématographique : techniciens (1950)",
	"294": "Studios de production cinématographique : ouvriers indépendants",
	"179": "Coopératives de consommation : personnel (1956)",
	"388": "Auditoriums cinématographiques : cadres, agents de maîtrise et assistants",
	"435": "Production cinématographique : acteurs et acteurs de complément",
	"2567": "Glaces, sorbets et crèmes glacées",
	"2636": "Écoles supérieures d’ingénieurs et de cadres (FESIC)",
	"2270": "Universités et instituts catholiques de France",
	"2450": "Crédit mutuel Centre Est Europe, Sud-Est"
};
/** Conventions absorbées par une autre : succession lue dans les textes de fusion ou dans le préambule de la nouvelle convention. */
const SUCCESSEURS = {
	...Object.fromEntries([
		"54",
		"650",
		"1635",
		"2344",
		"2542",
		"2579"
	].map((i) => [i, "3248"])),
	...Object.fromEntries([
		"87",
		"135",
		"211"
	].map((i) => [i, "3249"])),
	...Object.fromEntries(["567", "1044"].map((i) => [i, "3251"])),
	...Object.fromEntries(["2397", "2717"].map((i) => [i, "3252"])),
	...Object.fromEntries(["1000", "1850"].map((i) => [i, "3253"])),
	...Object.fromEntries(["992", "1504"].map((i) => [i, "3254"])),
	...Object.fromEntries(["1747", "2075"].map((i) => [i, "3255"])),
	...Object.fromEntries(["1875", "2564"].map((i) => [i, "3256"])),
	...Object.fromEntries([
		"1492",
		"1495",
		"700",
		"707"
	].map((i) => [i, "3238"])),
	...Object.fromEntries([
		"1624",
		"1761",
		"635"
	].map((i) => [i, "573"])),
	...Object.fromEntries(["1710", "412"].map((i) => [i, "3245"])),
	...Object.fromEntries(["1921", "2785"].map((i) => [i, "3250"])),
	...Object.fromEntries(["1974", "2174"].map((i) => [i, "3229"])),
	...Object.fromEntries(["1383", "731"].map((i) => [i, "3243"])),
	...Object.fromEntries(["802", "925"].map((i) => [i, "3224"])),
	...Object.fromEntries([
		"7012",
		"7013",
		"7014"
	].map((i) => [i, "7026"])),
	...Object.fromEntries(["7008", "7021"].map((i) => [i, "7027"])),
	...Object.fromEntries([
		"7003",
		"7006",
		"7007",
		"7023"
	].map((i) => [i, "7028"])),
	"673": "303",
	"1800": "1558",
	"1423": "3236"
};
const TITRES_EXTRAITS = {
	3: "Période d’essai",
	20: "Préavis de démission",
	23: "Préavis de licenciement",
	45: "Maintien de salaire en cas de maladie",
	50: "Congés pour événements familiaux",
	904: "Heures supplémentaires",
	905: "Travail de nuit",
	906: "Dimanches et jours fériés",
	907: "Prime annuelle, treizième mois, vacances",
	908: "Départ à la retraite",
	909: "Prévoyance et frais de santé",
	910: "Temps partiel",
	911: "Panier et repas",
	912: "Astreintes",
	913: "Embauche et contrat",
	914: "Heures pour recherche d’emploi",
	915: "Déplacements et transport",
	[901]: "Indemnité de licenciement",
	[902]: "Prime d’ancienneté",
	[903]: "Congés supplémentaires"
};
const net$1 = (h) => h.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, " ").replace(/&nbsp;|\u00a0|\u202f/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, (_, c) => String.fromCharCode(+c)).replace(/&amp;/g, "&").replace(/[ \t]+/g, " ");
/** Article → texte lisible : une ligne par alinéa, les tirets en puces, les tableaux en « ligne, colonne : valeur ». */
function enTexte(html) {
	const t = html.replace(/<table[\s\S]*?<\/table>/gi, (m) => {
		const L = [...m.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((r) => [...r[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((c) => net$1(c[1]).replace(/\s+/g, " ").trim()));
		if (L.length < 2) return `\n${L.flat().join(" ; ")}\n`;
		const tete = L[0], larg = tete.length;
		return `\n${L.slice(1).map((l) => l.length === larg && larg > 2 ? l.slice(1).map((c, i) => c ? `- ${l[0]}, ${tete[i + 1]} : ${c}` : "").filter(Boolean).join("\n") : l.length === 2 ? `- ${l[0]} : ${l[1]}` : `- ${l.filter(Boolean).join(" ; ")}`).join("\n")}\n`;
	}).replace(/<\/(p|div|li|h\d)>/gi, "\n");
	return net$1(t).split("\n").map((l) => l.replace(/\s+/g, " ").trim().replace(/^[–—•―-]\s*/, "- ").replace(/^(- )?[–—-] ?/, "- ")).filter((l) => l && !/^\((1|2|3)\)$/.test(l)).join("\n").replace(/\n[;.,]\n?/g, "\n");
}
const DUREES = /(\d+|\bun|\bune|\bdeux|\btrois|\bquatre|\bsix|\bhuit|\bquinze)\s?(?:\(\d+\) )?(mois|jours?|semaines?)\b/gi;
const SUJETS = [
	{
		index: 3,
		titre: /p[ée]riode d['’ ]?\s?essai|\bessai\b/i,
		cle: /\bessai\b/i,
		mesure: DUREES,
		exclu: /dur[ée]e d[ée]termin[ée]e|int[ée]rim|non[- ]concurrence/i,
		hors: /pr[ée]venance|auparavant|pr[ée]venir|temporaire|dur[ée]e d[ée]termin/i
	},
	{
		index: 20,
		titre: /pr[ée]avis|d[ée]lai[- ]cong[ée]|d[ée]mission/i,
		cle: /pr[ée]avis|d[ée]lai[- ]cong[ée]/i,
		mesure: DUREES,
		exclu: /retraite|gr[èe]ve|essai|non[- ]concurrence|maladie|dur[ée]e d[ée]termin|d[ée]nonciation|r[ée]vision|(temps|dur[ée]e|horaires?|am[ée]nagement) (de|du) (la |le |l')?(travail|convention)|forfait|maternit|[ée]lever|n[ée]gociation|syndica|mandat|formation|commission|recherche d['’]emploi|champ d['’]application|d[ée]placement/i,
		hors: /retraite|non[- ]concurrence|indemnit|heures|gr[èe]ve|essai|dur[ée]e d[ée]termin/i
	},
	{
		index: 23,
		titre: /pr[ée]avis|d[ée]lai[- ]cong[ée]|licenciement/i,
		cle: /pr[ée]avis|d[ée]lai[- ]cong[ée]/i,
		mesure: DUREES,
		exclu: /retraite|gr[èe]ve|essai|non[- ]concurrence|maladie|dur[ée]e d[ée]termin|d[ée]nonciation|r[ée]vision|(temps|dur[ée]e|horaires?|am[ée]nagement) (de|du) (la |le |l')?(travail|convention)|forfait|maternit|[ée]lever|n[ée]gociation|syndica|mandat|formation|commission|recherche d['’]emploi|champ d['’]application|d[ée]placement/i,
		hors: /retraite|non[- ]concurrence|indemnit|heures|gr[èe]ve|essai|dur[ée]e d[ée]termin/i
	},
	{
		index: 45,
		titre: /maladie|accident|incapacit[ée]|maintien (de|du) salaire|indemnisation des absences/i,
		cle: /maladie|accident/i,
		mesure: /\d+ ?%|\d+(e|er|ème)? jours?|int[ée]gral|plein (salaire|traitement|tarif)|demi[- ]|indemnit[ée]s? journali[èe]res/gi,
		exclu: /cong[ée]s? pay|pr[ée]voyance|maternit|garantie d'emploi/i,
		hors: /maternit|pr[ée]voyance|cotisation/i
	},
	{
		index: 50,
		titre: /[ée]v[ée]nements? (familiaux|de famille|personnel)|cong[ée]s? (exceptionnels|familiaux|sp[ée]ciaux|pour [ée]v)|absences? (exceptionnelles|autoris)|circonstances de famille/i,
		cle: /mariage|d[ée]c[èe]s/i,
		mesure: /(mariage|d[ée]c[èe]s|naissance|pacs)[^\n]{0,160}(jours?|semaine)/gi
	},
	{
		index: 901,
		titre: /indemnit[ée]s? (conventionnelles? )?(de|du) (licenciement|cong[ée]diement)|licenciement/i,
		cle: /indemnit[ée]/i,
		mesure: /\d+ ?\/ ?\d+|cinqui[èe]me|dixi[èe]me|\bquart\b|\btiers\b|\d+ ?% (du|de|par)|mois (de salaire )?par ann[ée]e/gi,
		exige: /licenci|cong[ée]di/i,
		exclu: /modification|maladie|retraite|proc[ée]dure|[ée]conomique|collectif/i,
		hors: /retraite/i
	},
	{
		index: 902,
		titre: /anciennet[ée]/i,
		cle: /prime|majoration|anciennet[ée]/i,
		mesure: /\d+(,\d+)? ?%/g,
		exige: /(prime|majoration|suppl[ée]ment|indemnit[ée]|bonification|allocation|garantie)s? (mensuelles? )?(d['’ ]|pour |li[ée]e?s? [àa] l['’ ])\s?ancien|anciennet[ée][^.\n]{0,120}\d ?%|\d ?%[^.\n]{0,120}anciennet[ée]/i,
		exclu: /cong[ée]|licenciement|calcul de l'anciennet|maladie|apprenti|temps partiel|repos|vacances|retraite|r[ée]gularit|assiduit|forfait/i,
		hors: /licenci|maladie/i
	},
	{
		index: 903,
		titre: /cong[ée]s? (suppl[ée]mentaires?|d['’]anciennet|pay[ée]s|annuels?)/i,
		cle: /suppl[ée]mentaires?/i,
		mesure: /(\d+|un|deux|trois) (jours?|jour ouvr\w+)[^\n]{0,40}(suppl[ée]mentaires?|apr[èe]s|anciennet)/gi,
		exige: /cong[ée]/i,
		exclu: /[ée]v[ée]nements|exceptionnel|heures|syndica|commission|repr[ée]sentant|paritaire|n[ée]gociation|absences? autoris|autorisations? d['’]absence/i
	},
	{
		index: 904,
		strict: true,
		titre: /heures? suppl[ée]mentaires?/i,
		cle: /suppl[ée]mentaires?/i,
		mesure: /\d+ ?%|contingent|\d+ heures|repos compensateur/gi,
		exclu: /compl[ée]mentaires? sant/i
	},
	{
		index: 905,
		strict: true,
		titre: /travail(leurs?)? (habituel )?(de|la) nuit|heures? de nuit|poste de nuit|travail nocturne/i,
		cle: /nuit/i,
		mesure: /\d+ ?%|\d+ ?(h\b|heures)|repos compensateur/gi
	},
	{
		index: 906,
		strict: true,
		titre: /dimanche|jours? f[ée]ri[ée]s?|1er mai|repos hebdomadaire/i,
		cle: /dimanche|f[ée]ri[ée]/i,
		mesure: /\d+ ?%|ch[ôo]m[ée]s?|major|repos compensateur|double/gi
	},
	{
		index: 907,
		strict: true,
		titre: /prime (annuelle|de fin d['’]ann|de vacances|de treizi|d['’]assiduit|semestrielle)|treizi[èe]me mois|13 ?e(me|ème)? mois|gratification|allocation annuelle/i,
		cle: /prime|treizi|13|gratification|allocation/i,
		mesure: /\d+ ?%|mois de salaire|1\/\d+|douzi[èe]me|100 %|\d+ ?€|prorata/gi,
		exclu: /stag|m[ée]daille/i
	},
	{
		index: 908,
		strict: true,
		titre: /retraite/i,
		cle: /retraite/i,
		mesure: /mois de (salaire|traitement)|\d+ ?\/ ?\d+|\d+ ?%|mois après|ann[ée]es? d['’]anciennet/gi,
		exclu: /compl[ée]mentaire|r[ée]gime|caisse|progressive|pr[ée]voyance|[ée]pargne|indisponib|participation/i
	},
	{
		index: 909,
		strict: true,
		tous: true,
		titre: /pr[ée]voyance|frais de sant[ée]|compl[ée]mentaire sant[ée]|garanties|cotisations?|incapacit[ée]/i,
		cle: /pr[ée]voyance|frais de sant|incapacit|d[ée]c[èe]s|cotisation/i,
		mesure: /\d+(,\d+)? ?%|\d+ ?€/gi,
		exclu: /comit[ée]|commission|suivi|gestion|d[ée]p[ôo]t|dur[ée]e|r[ée]vision|adh[ée]sion|organisme/i
	},
	{
		index: 910,
		strict: true,
		titre: /temps partiel|heures? compl[ée]mentaires?/i,
		cle: /partiel|compl[ée]mentaire/i,
		mesure: /\d+ ?(h\b|heures)|\d+ ?%|1\/\d+|dixi[èe]me|tiers/gi,
		exclu: /th[ée]rapeutique|sant[ée]|retraite/i
	},
	{
		index: 911,
		strict: true,
		titre: /panier|repas|restauration|casse-cro[ûu]te/i,
		cle: /panier|repas/i,
		mesure: /\d+(,\d+)? ?€|\d+ ?%|minimum garanti|indemnit[ée]/gi,
		exclu: /pause|avantages? en nature/i
	},
	{
		index: 912,
		strict: true,
		titre: /astreintes?/i,
		cle: /astreinte/i,
		mesure: /\d+(,\d+)? ?(€|%)|\d+ ?(h\b|heures|jours)|indemnit[ée]|compens/gi
	},
	{
		index: 913,
		strict: true,
		titre: /embauch|engagement|contrat de travail|lettre d['’]engagement|recrutement|conclusion du contrat/i,
		cle: /contrat|embauche|engagement/i,
		mesure: /[ée]crit|pr[ée]cis|mention|exemplaire|coefficient|classification|salaire|lieu/gi,
		exclu: /rupture|suspension|modification|dur[ée]e d[ée]termin|apprenti|professionnalisation|int[ée]rim|interm[ée]diaire|syndical|nouvelles? embauches?|politique|jeunes|priorit/i
	},
	{
		index: 914,
		strict: true,
		titre: /recherche d['’](un |nouvel )?emploi|heures? (pour|de) recherche|absences? pour recherche|pr[ée]avis/i,
		cle: /recherche[r]? (d['’]|un )(un )?(nouvel )?emploi|chercher (un |du )/i,
		mesure: /\d+ ?(h\b|heures)|deux heures|heures? par jour|50/gi
	},
	{
		index: 915,
		strict: true,
		titre: /d[ée]placement|frais de (transport|voyage|route)|indemnit[ée]s? kilom|trajet/i,
		cle: /d[ée]placement|transport|trajet|kilom/i,
		mesure: /\d+(,\d+)? ?(€|%|km)|indemnit[ée]|rembours/gi,
		exclu: /syndica|commission|paritaire|n[ée]gociation/i
	}
];
const VIF = /^VIGUEUR/, MAX_EMBARQUE = 1500;
/** Passage le plus chiffré d'un article long : point de départ et nombre de règles trouvées. */
function fenetre(txt, s) {
	const L = txt.split("\n");
	let mieux = {
		depuis: 0,
		force: 0
	}, hors = false, actif = false;
	const poids = L.map((l) => {
		if (/^\d+(\.\d+)*[.°)]? |^[a-z]\)|:$/i.test(l) || !/^- /.test(l)) {
			hors = !!s.hors?.test(l) && !s.cle.test(l);
			actif = s.cle.test(l) || actif && /^- |^[a-z]\)|^[A-ZÉ][^.]{0,120}:$/.test(l);
		}
		return !hors && (actif || s.cle.test(l) || s.titre.test(l)) && !s.hors?.test(l) ? l.match(s.mesure)?.length ?? 0 : 0;
	});
	for (let i = 0; i < L.length; i++) {
		if (!poids[i] && !(poids[i + 1] && /:$|^\d|^[a-z]\)/i.test(L[i]))) continue;
		let n = 0, c = 0;
		for (let j = i; j < L.length && c < 900; j++) {
			n += poids[j];
			c += L[j].length;
		}
		if (n > mieux.force) mieux = {
			depuis: i,
			force: n
		};
	}
	for (let k = 0; k < 14 && mieux.depuis > 0 && mieux.force; k++) {
		const p = L[mieux.depuis - 1];
		if (/^- /.test(p) || /:$/.test(p) || poids[mieux.depuis - 1]) mieux.depuis--;
		else break;
	}
	return mieux;
}
const couper = (t, n) => t.length <= n ? t : `${t.slice(0, t.lastIndexOf("\n", n) > n * .6 ? t.lastIndexOf("\n", n) : n).trimEnd()}\n[…]`;
function extraireArticles$1(textes, MAX = MAX_EMBARQUE) {
	const bases = textes.filter((t) => VIF.test(t.etat) && /base/i.test(t.groupe)), attaches = textes.filter((t) => VIF.test(t.etat) && /attach/i.test(t.groupe) && !/apprenti|pr[ée]voyance|formation professionnelle|r[ée]gionale? |CPPNI|droit syndical/i.test(t.titre));
	const lus = [
		...bases,
		...attaches.filter((t) => /annexe|avenant.*(cadres|ma[îi]trise|employ|ouvrier|etam)|clauses|dispositions/i.test(t.titre)),
		...attaches
	].filter((t, i, a) => a.indexOf(t) === i).map((t) => ({
		t,
		base: bases.includes(t),
		articles: t.articles.filter((a) => VIF.test(a.etat)).map((a) => ({
			a,
			tete: `${a.titre} ${a.sections.at(-1) ?? ""}`,
			txt: ""
		}))
	}));
	const parDate = (a, b) => (b.date ?? "").localeCompare(a.date ?? ""), sante = () => textes.filter((t) => VIF.test(t.etat) && /attach/i.test(t.groupe) && /pr[ée]voyance|frais de sant|compl[ée]mentaire sant/i.test(t.titre)).sort(parDate).slice(0, 6).map((t) => ({
		t,
		base: false,
		articles: t.articles.filter((a) => VIF.test(a.etat)).map((a) => ({
			a,
			tete: "",
			txt: ""
		}))
	}));
	const out = [];
	for (const s of SUJETS) {
		const pris = [];
		for (const { t, base, articles } of s.tous ? [...sante(), ...lus] : lus) {
			if (!base && pris.length >= 2) break;
			const c = articles.map((x) => {
				const nom = x.a.titre || x.a.sections.at(-1) || "";
				if (s.exclu?.test(nom)) return void 0;
				const enTete = s.titre.test(x.a.titre) ? 3 : s.titre.test(x.a.sections.at(-1) ?? "") ? 2 : 0;
				if (!enTete && (s.strict || !s.cle.test(x.a.html))) return void 0;
				x.txt ||= enTexte(x.a.html);
				if (s.exige && !s.exige.test(`${nom}\n${x.txt}`)) return void 0;
				const w = fenetre(x.txt, s);
				if (!w.force) return void 0;
				return {
					a: x.a,
					t,
					txt: x.txt,
					n: (enTete ? enTete + 1 : 0) + Math.min(3, w.force),
					depuis: w.depuis,
					enTete
				};
			}).filter((x) => !!x).sort((p, q) => q.n - p.n);
			const fort = c.filter((x) => x.enTete);
			pris.push(...fort.length ? fort.slice(0, 3) : c.slice(0, 1));
		}
		if (!pris.length) continue;
		const ici = pris.some((x) => x.enTete) ? pris.filter((x) => x.enTete).slice(0, 4) : pris.slice(0, 1), part = Math.floor((s.index === 901 ? 3 * MAX : MAX) / ici.length);
		const md = ici.map((x) => {
			const depuis = x.txt.length > part ? x.txt.split("\n").slice(x.depuis).join("\n") : x.txt;
			return `## ${[
				bases.includes(x.t) && bases.length < 2 ? "" : x.t.titre.replace(/\s+/g, " ").slice(0, 90),
				x.a.num ? `Article ${x.a.num.replace(/^article /i, "")}` : "",
				x.a.titre || x.a.sections.at(-1) || ""
			].filter(Boolean).join(" — ").slice(0, 200)}\n${couper(depuis, part)}`;
		}).join("\n\n");
		out.push({
			index: s.index,
			titre: TITRES_EXTRAITS[s.index],
			ccn: md,
			url: `https://www.legifrance.gouv.fr/conv_coll/article/${ici[0].a.id}`,
			origine: "texte"
		});
	}
	return out;
}
/** Signature des articles sur l'essai et le préavis : si l'un change, la lecture de leurs durées doit être refaite. */
function empreinte(f) {
	let h = 5381;
	for (const c of f.filter((x) => [
		3,
		20,
		23
	].includes(x.index)).map((x) => x.ccn ?? "").join("|").replace(/\s+/g, "")) h = (h * 33 ^ c.codePointAt(0)) >>> 0;
	return h.toString(36);
}
/** « Préavis » désigne aussi le délai pour dénoncer l'accord lui-même : ces articles ne disent rien du départ d'un salarié. */
function sansDenonciation(f) {
	const horsSujet = (a) => /d[ée]nonc/i.test(a) && !/pr[ée]avis[^\n]{0,80}cadres|d[ée]mission|licenci|d[ée]lai[- ]cong|rupture du contrat|quitt/i.test(a);
	return f.map((x) => [20, 23].includes(x.index) && x.ccn ? {
		...x,
		ccn: x.ccn.split(/^(?=## )/m).filter((a) => !horsSujet(a)).join("").trim()
	} : x).filter((x) => x.ccn);
}
// src/engines/veille/sources.ts
const NPM = "https://registry.npmjs.org/";
const OPENFISCA = "https://raw.githubusercontent.com/openfisca/openfisca-france/master/openfisca_france/parameters/";
const PAQUETS = {
	legi: "@socialgouv/legi-data",
	kali: "@socialgouv/kali-data",
	cdtn: "@socialgouv/contributions-data",
	/** Règles des simulateurs du ministère */
	modeles: "@socialgouv/modeles-social"
};
const obtenir = async (url) => {
	const r = await fetch(url, {
		credentials: "omit",
		referrerPolicy: "no-referrer",
		cache: "no-cache"
	});
	if (!r.ok) throw new Error(`${new URL(url).host} a répondu ${r.status}`);
	return r;
};
async function versionPaquet(p) {
	const j = await (await obtenir(`${NPM}${PAQUETS[p]}/latest`)).json();
	if (typeof j.version !== "string" || !String(j.dist?.tarball).startsWith(NPM)) throw new Error("Réponse inattendue du registre");
	return {
		version: j.version,
		archive: j.dist.tarball
	};
}
async function lirePaquet(archive, voulu, progres) {
	const r = await obtenir(archive);
	if (!r.body) throw new Error("Flux indisponible");
	return lireTarGz(r.body, voulu, progres);
}
/** Lit la série datée d'un fichier de paramètres OpenFisca (YAML simple : « AAAA-MM-JJ: » puis « value: x »). */
function lireSerie(yaml) {
	const bloc = yaml.split(/^metadata:/m)[0].split(/^values:/m)[1] ?? "";
	const out = [];
	const re = /^\s{2}["']?(\d{4}-\d{2}-\d{2})["']?:\s*\n\s+value:\s*([\d.]+)/gm;
	for (let m; m = re.exec(bloc);) out.push({
		date: m[1],
		valeur: +m[2]
	});
	return out.sort((a, b) => a.date.localeCompare(b.date));
}
const serieSmic = async () => lireSerie(await (await obtenir(`${OPENFISCA}marche_travail/salaire_minimum/smic/smic_b_horaire.yaml`)).text());
const seriePmss = async () => lireSerie(await (await obtenir(`${OPENFISCA}prelevements_sociaux/pss/plafond_securite_sociale_mensuel.yaml`)).text());
// src/engines/veille/legi.ts
const iso = (t) => typeof t === "number" && t < 4e12 ? new Date(t).toISOString().slice(0, 10) : void 0;
const CODE_TRAVAIL = "package/data/LEGITEXT000006072050.json";
/** Extrait du Code du travail les seuls articles sur lesquels reposent les règles de l'application. */
function extraireArticles(json, nums, longueur = 3500) {
	const out = {};
	const visite = (n) => {
		if (n.type === "article") {
			const d = n.data, num = String(d.num ?? "");
			if (nums.has(num) && !out[num]) {
				const t = String(d.texte ?? "");
				out[num] = {
					num,
					id: String(d.id),
					debut: iso(d.dateDebut) ?? "",
					fin: iso(d.dateFin),
					etat: String(d.etat),
					texte: t.length > longueur ? t.slice(0, longueur) + " […]" : t
				};
			}
		}
		n.children?.forEach(visite);
	};
	visite(JSON.parse(json));
	return out;
}
/** Même article lu sur une page du Code du travail numérique : une seconde source, d'un autre format */
function articleCdtn(num, page, connu) {
	const m = (page.match(/<main[\s\S]*?<\/main>/)?.[0] ?? page).replace(/<(script|style|svg|nav)[\s\S]*?<\/\1>/g, " ").replace(/<\/?(?:p|li|h\d|div|br|tr)[^>]*>/g, "\n").replace(/<[^>]+>/g, "").replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").match(/Mis à jour le\s*:\s*(\d\d)\/(\d\d)\/(\d{4})\s*([\s\S]*?)\s*(?:\nNOTA|Avez-vous trouvé|$)/);
	if (!m || m[4].trim().length < 30) return void 0;
	const texte = m[4].replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim(), debut = `${m[3]}-${m[2]}-${m[1]}`, egal = (a) => a.replace(/<[^>]+>/g, " ").replace(/[^\p{L}\d]+/gu, "").slice(0, 1200);
	return connu && egal(connu.texte) === egal(texte) ? connu : {
		num,
		id: `cdtn-${num}-${debut}`,
		debut,
		etat: "VIGUEUR",
		texte: texte.length > 3500 ? `${texte.slice(0, 3500)} […]` : texte
	};
}
const urlCdtnArticle = (num) => `https://code.travail.gouv.fr/code-du-travail/${num.toLowerCase()}`;
// src/engines/veille/bareme.ts
/**
* Barème de droit : les chiffres des calculs (délais, durées, taux, seuils) sont lus dans l'article en vigueur, pas écrits dans le programme.
* Une valeur lue n'est retenue que si elle reste plausible ; sinon la dernière valeur sûre est gardée et la règle est signalée.
*/
const U = {
	zero: 0,
	un: 1,
	une: 1,
	premier: 1,
	premiere: 1,
	deux: 2,
	trois: 3,
	quatre: 4,
	cinq: 5,
	six: 6,
	sept: 7,
	huit: 8,
	neuf: 9,
	dix: 10,
	onze: 11,
	douze: 12,
	treize: 13,
	quatorze: 14,
	quinze: 15,
	seize: 16,
	vingt: 20,
	vingts: 20,
	trente: 30,
	quarante: 40,
	cinquante: 50,
	soixante: 60,
	cent: 100,
	cents: 100,
	mille: 1e3
};
const MOT = Object.keys(U).filter((k) => !/^(zero|premi)/.test(k)).sort((a, b) => b.length - a.length).join("|");
/** Nombre en chiffres ou en toutes lettres : « 1 200 », « quarante-quatre », « deux cent soixante-dix » */
const NB = `(\\d{1,3}(?: \\d{3})+(?:,\\d+)?|\\d+(?:,\\d+)?|(?:${MOT})(?:(?:-| et | )(?:${MOT}))*)`;
function nombre(s) {
	if (!s) return void 0;
	const t = s.trim();
	if (/^\d/.test(t)) {
		const v = +t.replace(/ /g, "").replace(",", ".");
		return Number.isFinite(v) ? v : void 0;
	}
	let total = 0, c = 0;
	for (const m of t.replace(/\bet\b/g, " ").split(/[- ]+/).filter(Boolean)) {
		const v = U[m];
		if (v === void 0) return void 0;
		if (v === 100) c = (c || 1) * 100;
		else if (v === 1e3) {
			total += (c || 1) * 1e3;
			c = 0;
		} else if (v === 20 && c % 100 === 4) c += 76;
		else c += v;
	}
	return total + c;
}
/** Texte d'un article ramené à une ligne, sans balises, sans accents, sans renvois à d'autres articles : seuls restent les chiffres de la règle */
const net = (t) => t.replace(/<[^>]+>/g, " ").replace(/&nbsp;|[\u00a0\u202f]/g, " ").replace(/&#39;|&apos;|’/g, "'").replace(/&amp;/g, "&").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\b(?:articles?|art\.) ?[lrd]\*?\.? ?\d[\d-]*(?:\s*(?:,|et|a|ou|au)\s*[lrd]\*?\.? ?\d[\d-]*)*/g, " ").replace(/\b[lrd]\*?\. ?\d[\d-]+/g, " ").replace(/\bloi n° ?[\d-]+[^,.;)]*?\d{4}/g, " ").replace(/\s+/g, " ").replace(/ ([,.;])/g, "$1").trim();
const lu = (t, re) => nombre(t.match(new RegExp(re))?.[1]);
const M = `${NB} mois`, A = `${NB} (?:ans?|annees?)`, J = `${NB} jours?`, H$1 = `${NB} heures?`;
const tous = (L) => L.every((x) => x !== void 0) ? L : void 0;
/** Compare des fractions écrites : « un quart de mois », « un tiers », « 0,3 mois », « deux cinquièmes » */
const FRACTION = {
	demi: 2,
	tiers: 3,
	quart: 4,
	quarts: 4,
	cinquieme: 5,
	cinquiemes: 5,
	sixieme: 6,
	sixiemes: 6,
	dixieme: 10,
	dixiemes: 10
};
const fraction = (t) => {
	const f = t.match(new RegExp(`${NB} (demi|tiers|quarts?|cinquiemes?|sixiemes?|dixiemes?)\\b`));
	if (f) return nombre(f[1]) / FRACTION[f[2]];
	const d = t.match(new RegExp(`${NB} mois de salaire`));
	return d ? nombre(d[1]) : void 0;
};
const REGLES = {
	convocation: {
		nom: "Délai avant l’entretien préalable",
		art: "L1232-2",
		unite: "jours ouvrables",
		min: 1,
		max: 30,
		lire: (t) => lu(t, `${NB} jours ouvrables apres la presentation`) ?? lu(t, `(?:moins de|delai de) ${NB} jours ouvrables`)
	},
	expedition: {
		nom: "Délai avant l’envoi de la lettre de licenciement",
		art: "L1232-6",
		unite: "jours ouvrables",
		min: 1,
		max: 30,
		lire: (t) => lu(t, `(?:moins de|delai de) ${NB} jours ouvrables`)
	},
	sanctionMin: {
		nom: "Délai minimal avant une sanction",
		art: "L1332-2",
		unite: "jours ouvrables",
		min: 1,
		max: 30,
		lire: (t) => lu(t, `(?:moins de|delai de) ${NB} jours ouvrables`)
	},
	sanctionMax: {
		nom: "Délai maximal pour sanctionner après l’entretien",
		art: "L1332-2",
		unite: "mois",
		min: 1,
		max: 6,
		lire: (t) => lu(t, `plus (?:de |d')${M}`)
	},
	prescription: {
		nom: "Prescription des faits fautifs",
		art: "L1332-4",
		unite: "mois",
		min: 1,
		max: 24,
		lire: (t) => lu(t, `delai de ${M}`)
	},
	oubli: {
		nom: "Durée pendant laquelle une sanction peut être invoquée",
		art: "L1332-5",
		unite: "ans",
		min: 1,
		max: 10,
		lire: (t) => lu(t, `plus de ${A}`)
	},
	precision: {
		nom: "Délai pour demander des précisions sur les motifs",
		art: "R1232-13",
		unite: "jours",
		min: 5,
		max: 90,
		lire: (t) => lu(t, `les ${J} suivant la notification`)
	},
	reprise: {
		nom: "Délai minimal de reprise du poste en cas d’abandon",
		art: "R1237-13",
		unite: "jours",
		min: 2,
		max: 90,
		lire: (t) => lu(t, `inferieur a ${J}`)
	},
	retractation: {
		nom: "Rétractation après une rupture conventionnelle",
		art: "L1237-13",
		unite: "jours",
		min: 5,
		max: 60,
		lire: (t) => lu(t, `delai de ${NB} jours calendaires`)
	},
	homologation: {
		nom: "Instruction de la rupture conventionnelle",
		art: "L1237-14",
		unite: "jours ouvrables",
		min: 5,
		max: 60,
		lire: (t) => lu(t, `delai d'instruction de ${NB} jours ouvrables`)
	},
	reglementDelai: {
		nom: "Délai avant l’entrée en vigueur du règlement intérieur",
		art: "L1321-4",
		unite: "mois",
		min: 1,
		max: 6,
		lire: (t) => lu(t, `posterieure (?:de |d')${M}`)
	},
	indemnite: {
		nom: "Indemnité légale de licenciement",
		art: "R1234-2",
		unite: "mois de salaire par année",
		min: .05,
		max: 2,
		lire: (t) => {
			const P = t.split(/(?=\d° )/).filter((x) => /^\d° /.test(x)), L = (P.length ? P : [t]).map((p) => {
				const taux = fraction(p.replace(/^\d° /, "")), j = nombre(p.match(new RegExp(`jusqu'a ${A}`))?.[1] ?? p.match(new RegExp(`(?:a partir|au-dela) de ${NB} (?:ans?)? ?(?:et )?jusqu'a ${A}`))?.[2]);
				return taux === void 0 ? void 0 : {
					taux,
					...j ? { jusque: j } : {}
				};
			});
			return L.length && L.every((x) => x) && L.slice(0, -1).every((x) => x.jusque) && !L.at(-1).jusque ? L : void 0;
		}
	},
	indemniteAnciennete: {
		nom: "Ancienneté ouvrant droit à l’indemnité",
		art: "L1234-9",
		unite: "mois",
		min: 1,
		max: 36,
		lire: (t) => lu(t, `${M} d'anciennete`)
	},
	preavisLegal: {
		nom: "Préavis légal de licenciement (ancienneté puis durée, deux paliers)",
		art: "L1234-1",
		unite: "mois",
		min: 1,
		max: 60,
		lire: (t) => {
			const a = t.match(new RegExp(`entre ${M} et moins de ${A}, a un preavis (?:de |d')${M}`)), b = t.match(new RegExp(`d'au moins ${A}, a un preavis de ${M}`));
			return a && b ? tous([
				nombre(a[1]),
				nombre(a[3]),
				nombre(b[1]) * 12,
				nombre(b[2])
			]) : void 0;
		}
	},
	essai: {
		nom: "Période d’essai : ouvriers et employés, maîtrise, cadres",
		art: "L1221-19",
		unite: "mois",
		min: .5,
		max: 12,
		lire: (t) => tous([
			lu(t, `ouvriers et les employes, de ${M}`),
			lu(t, `techniciens, de ${M}`),
			lu(t, `cadres, de ${M}`)
		])
	},
	essaiTotal: {
		nom: "Essai, renouvellement compris",
		art: "L1221-21",
		unite: "mois",
		min: 1,
		max: 24,
		lire: (t) => tous([
			lu(t, `${M} pour les ouvriers`),
			lu(t, `${M} pour les agents de maitrise`),
			lu(t, `${M} pour les cadres`)
		])
	},
	prevenance: {
		nom: "Prévenance de l’employeur en fin d’essai : heures, heures, semaines, mois",
		art: "L1221-25",
		unite: "",
		min: 1,
		max: 96,
		lire: (t) => tous([
			lu(t, `${H$1} en deca`),
			lu(t, `${H$1} entre`),
			lu(t, `${NB} semaines? apres`),
			lu(t, `${M} apres`)
		])
	},
	essaiCdd: {
		nom: "Essai en CDD : semaines, durée de contrat, mois au-delà",
		art: "L1242-10",
		unite: "",
		min: 1,
		max: 24,
		lire: (t) => tous([
			lu(t, `limite de ${NB} semaines?`),
			lu(t, `egale a ${M}`),
			lu(t, `et (?:de |d')${M} dans les autres cas`)
		])
	},
	cddMax: {
		nom: "Durée totale maximale d’un CDD",
		art: "L1242-8-1",
		unite: "mois",
		min: 6,
		max: 60,
		lire: (t) => lu(t, `ne peut exceder ${M}`)
	},
	cddRenouvellements: {
		nom: "Renouvellements d’un CDD",
		art: "L1243-13-1",
		unite: "fois",
		min: 1,
		max: 10,
		lire: (t) => lu(t, `renouvelable ${NB} fois`)
	},
	precarite: {
		nom: "Indemnité de fin de contrat",
		art: "L1243-8",
		unite: "%",
		min: 1,
		max: 30,
		lire: (t) => lu(t, `egale a ${NB} ?%`)
	},
	maintien: {
		nom: "Maintien de salaire : jours et taux, deux périodes",
		art: "D1226-1",
		unite: "",
		min: 10,
		max: 180,
		lire: (t) => {
			const a = t.match(new RegExp(`les ${NB} premiers jours, ?${NB} ?%`)), b = t.match(new RegExp(`les ${NB} jours suivants, ([^.]+)`));
			if (!a || !b) return void 0;
			const p = lu(b[2], `${NB} ?%`), f = fraction(b[2]);
			return tous([
				nombre(a[1]),
				nombre(a[2]),
				nombre(b[1]),
				p ?? (f === void 0 ? void 0 : Math.round(f * 1e4) / 100)
			]);
		}
	},
	maintienPlus: {
		nom: "Maintien : jours en plus, par période d’années, plafond",
		art: "D1226-2",
		unite: "",
		min: 1,
		max: 365,
		lire: (t) => tous([
			lu(t, `augmentees de ${J}`),
			lu(t, `periode entiere de ${A}`),
			lu(t, `depasser ${J}`)
		])
	},
	carence: {
		nom: "Carence du maintien légal",
		art: "D1226-3",
		unite: "jours",
		min: 0,
		max: 30,
		lire: (t) => lu(t, `au-dela de ${J} d'absence`)
	},
	jour: {
		nom: "Durée maximale par jour",
		art: "L3121-18",
		unite: "heures",
		min: 6,
		max: 14,
		lire: (t) => lu(t, `ne peut exceder ${H$1}`)
	},
	semaine: {
		nom: "Durée maximale par semaine",
		art: "L3121-20",
		unite: "heures",
		min: 35,
		max: 60,
		lire: (t) => lu(t, `est de ${H$1}`)
	},
	moyenne: {
		nom: "Moyenne maximale sur douze semaines",
		art: "L3121-22",
		unite: "heures",
		min: 35,
		max: 60,
		lire: (t) => lu(t, `ne peut depasser ${H$1}`)
	},
	repos: {
		nom: "Repos quotidien",
		art: "L3131-1",
		unite: "heures",
		min: 8,
		max: 16,
		lire: (t) => lu(t, `minimale de ${H$1}`)
	},
	consecutifs: {
		nom: "Jours de travail par semaine",
		art: "L3132-1",
		unite: "jours",
		min: 4,
		max: 7,
		lire: (t) => lu(t, `plus de ${J} par semaine`)
	},
	pause: {
		nom: "Pause après six heures",
		art: "L3121-16",
		unite: "minutes",
		min: 10,
		max: 60,
		lire: (t) => lu(t, `minimale de ${NB} minutes`)
	},
	jourNuit: {
		nom: "Durée quotidienne d’un travailleur de nuit",
		art: "L3122-6",
		unite: "heures",
		min: 6,
		max: 12,
		lire: (t) => lu(t, `ne peut exceder ${H$1}`)
	},
	moyenneNuit: {
		nom: "Moyenne hebdomadaire d’un travailleur de nuit",
		art: "L3122-7",
		unite: "heures",
		min: 30,
		max: 50,
		lire: (t) => lu(t, `ne peut depasser ${H$1}`)
	},
	nuitSeuil: {
		nom: "Heures de nuit qui font le travailleur de nuit",
		art: "L3122-23",
		unite: "heures par an",
		min: 50,
		max: 600,
		lire: (t) => lu(t, `fixe a ${H$1}`)
	},
	penibilite: {
		nom: "Seuils de pénibilité : hyperbare, températures, bruit, nuit, équipes, répétitif",
		art: "D4163-2",
		unite: "par an",
		min: 10,
		max: 3e3,
		lire: (t) => tous([
			lu(t, `hyperbare.{0,120}?${NB} interventions ou travaux par an`),
			lu(t, `temperatures extremes.{0,160}?${H$1} par an`),
			lu(t, `decibels \\(a\\) ${H$1} par an`),
			lu(t, `travail de nuit.{0,220}?${NB} nuits par an`),
			lu(t, `successives alternantes.{0,260}?${NB} nuits par an`),
			lu(t, `travail repetitif.{0,460}?${H$1} par an`)
		])
	},
	visiteInitiale: {
		nom: "Visite d’information et de prévention initiale",
		art: "R4624-10",
		unite: "mois",
		min: 1,
		max: 24,
		lire: (t) => lu(t, `n'excede pas ${M}`)
	},
	visite: {
		nom: "Visite périodique",
		art: "R4624-16",
		unite: "ans",
		min: 1,
		max: 10,
		lire: (t) => lu(t, `ne peut exceder ${A}`)
	},
	visiteAdaptee: {
		nom: "Visite périodique, suivi adapté et nuit",
		art: "R4624-17",
		unite: "ans",
		min: 1,
		max: 10,
		lire: (t) => lu(t, `n'excede pas une duree de ${A}`)
	},
	visiteRenforcee: {
		nom: "Visite intermédiaire du suivi renforcé",
		art: "R4624-28",
		unite: "ans",
		min: 1,
		max: 10,
		lire: (t) => lu(t, `au plus tard ${A} apres`)
	},
	conduite: {
		nom: "Validité de l’attestation médicale de conduite",
		art: "R4323-56",
		unite: "ans",
		min: 1,
		max: 10,
		lire: (t) => lu(t, `validite de ${A}`)
	},
	entretien: {
		nom: "Entretien de parcours : période, puis état des lieux",
		art: "L6315-1",
		unite: "ans",
		min: 1,
		max: 15,
		lire: (t) => tous([lu(t, `parcours professionnel tous les ${A}`), lu(t, `ii\\. ?.{0,4}tous les ${A}`)])
	},
	seuilCse: {
		nom: "Seuil du CSE",
		art: "L2311-2",
		unite: "salariés",
		min: 5,
		max: 100,
		lire: (t) => lu(t, `au moins ${NB} salaries`)
	},
	seuilReglement: {
		nom: "Seuil du règlement intérieur",
		art: "L1311-2",
		unite: "salariés",
		min: 5,
		max: 500,
		lire: (t) => lu(t, `au moins ${NB} salaries`)
	},
	seuilIndex: {
		nom: "Seuil de l’Index de l’égalité",
		art: "L1142-8",
		unite: "salariés",
		min: 11,
		max: 1e3,
		lire: (t) => lu(t, `au moins ${NB} salaries`)
	},
	seuilReferent: {
		nom: "Seuil du référent harcèlement",
		art: "L1153-5-1",
		unite: "salariés",
		min: 11,
		max: 1e3,
		lire: (t) => lu(t, `au moins ${NB} salaries`)
	},
	seuilParticipation: {
		nom: "Seuil de la participation",
		art: "L3322-2",
		unite: "salariés",
		min: 11,
		max: 1e3,
		lire: (t) => lu(t, `au moins ${NB} salaries`)
	},
	seuilGepp: {
		nom: "Seuil de la négociation sur les emplois et les parcours",
		art: "L2242-20",
		unite: "salariés",
		min: 50,
		max: 2e3,
		lire: (t) => lu(t, `au moins ${NB} salaries`)
	},
	seuilBilan: {
		nom: "Seuil du bilan social",
		art: "L2312-28",
		unite: "salariés",
		min: 50,
		max: 2e3,
		lire: (t) => lu(t, `au moins ${NB} salaries`)
	},
	handicapTaux: {
		nom: "Obligation d’emploi de travailleurs handicapés",
		art: "L5212-2",
		unite: "%",
		min: 1,
		max: 20,
		lire: (t) => lu(t, `minimale de ${NB} ?%`)
	},
	handicapSenior: {
		nom: "Majoration des bénéficiaires de 50 ans et plus",
		art: "D5212-3",
		unite: "×",
		min: 1,
		max: 3,
		lire: (t) => lu(t, `ages d'au moins 50 ans par ${NB}`)
	},
	handicapMontants: {
		nom: "Contribution handicap : effectif et multiple du SMIC, trois tranches",
		art: "D5212-20",
		unite: "",
		min: 5,
		max: 5e3,
		lire: (t) => {
			const L = [...t.matchAll(new RegExp(`${NB} fois le salaire horaire minimum de croissance brut pour les entreprises de ${NB}`, "g"))].map((m) => [nombre(m[2]), nombre(m[1])]);
			return L.length === 3 ? tous(L.flat()) : void 0;
		}
	},
	gardeRegistre: {
		nom: "Conservation du registre du personnel après le départ",
		art: "R1221-26",
		unite: "ans",
		min: 1,
		max: 50,
		lire: (t) => lu(t, `pendant ${A}`)
	},
	gardeAccidents: {
		nom: "Conservation des déclarations d’accident",
		art: "D4711-3",
		unite: "ans",
		min: 1,
		max: 50,
		lire: (t) => lu(t, `des ${NB} dernieres annees`)
	},
	gardePaie: {
		nom: "Prescription d’une demande de salaire",
		art: "L3245-1",
		unite: "ans",
		min: 1,
		max: 30,
		lire: (t) => lu(t, `se prescrit par ${A}`)
	},
	interimMax: {
		nom: "Mission d’intérim : durée maximale, cas courts, cas longs, apprentissage",
		art: "L1251-12-1",
		unite: "mois",
		min: 3,
		max: 72,
		lire: (t) => tous([
			lu(t, `ne peut exceder ${M}`),
			lu(t, `reduite a ${M}`),
			lu(t, `egalement de ${M}`),
			lu(t, `portee a ${M}`)
		])
	},
	interimRenouvellements: {
		nom: "Renouvellements d’une mission d’intérim",
		art: "L1251-35-1",
		unite: "fois",
		min: 1,
		max: 10,
		lire: (t) => lu(t, `renouvelable ${NB} fois`)
	},
	interimCarence: {
		nom: "Carence entre deux missions : seuil en jours, part au-dessus, part en dessous",
		art: "L1251-36-1",
		unite: "",
		min: .05,
		max: 90,
		lire: (t) => {
			const P = {
				moitie: .5,
				tiers: 1 / 3,
				quart: .25,
				cinquieme: .2
			}, L = [...t.matchAll(/(?:au|a la) (moitie|tiers|quart|cinquieme) de la duree/g)].map((m) => P[m[1]]);
			return tous([
				lu(t, `est de ${J} ou plus`),
				L[0],
				L[1]
			]);
		}
	},
	finMission: {
		nom: "Indemnité de fin de mission",
		art: "L1251-32",
		unite: "%",
		min: 1,
		max: 30,
		lire: (t) => lu(t, `egale a ${NB} ?%`)
	},
	forfait: {
		nom: "Forfait jours annuel",
		art: "L3121-64",
		unite: "jours",
		min: 150,
		max: 260,
		lire: (t) => lu(t, `limite de ${NB} jours s'agissant`) ?? lu(t, `limite de ${J}`)
	},
	partiel: {
		nom: "Durée minimale d’un temps partiel",
		art: "L3123-27",
		unite: "heures par semaine",
		min: 5,
		max: 34,
		lire: (t) => lu(t, `fixee a ${H$1} par semaine`)
	},
	contributionRc: {
		nom: "Contribution patronale sur l’indemnité de rupture conventionnelle",
		art: "L. 137-12 CSS",
		unite: "%",
		min: 5,
		max: 80,
		hors: true,
		lire: () => void 0
	},
	indemnitesJournalieres: {
		nom: "Indemnités journalières maladie : taux, plafond en SMIC, jours de carence",
		art: "R. 323-4 CSS",
		unite: "",
		min: 0,
		max: 100,
		hors: true,
		lire: () => void 0
	},
	indexPoints: {
		nom: "Index de l’égalité : note minimale",
		art: "D. 1142-6",
		unite: "points",
		min: 50,
		max: 100,
		hors: true,
		lire: () => void 0
	}
};
/** Valeurs relues le 28 décembre 2026 : repli si un article devient illisible */
const REPLI = {
	convocation: 5,
	expedition: 2,
	sanctionMin: 2,
	sanctionMax: 1,
	prescription: 2,
	oubli: 3,
	precision: 15,
	reprise: 15,
	retractation: 15,
	homologation: 15,
	reglementDelai: 1,
	indemnite: [{
		taux: .25,
		jusque: 10
	}, { taux: 1 / 3 }],
	indemniteAnciennete: 8,
	preavisLegal: [
		6,
		1,
		24,
		2
	],
	essai: [
		2,
		3,
		4
	],
	essaiTotal: [
		4,
		6,
		8
	],
	prevenance: [
		24,
		48,
		2,
		1
	],
	essaiCdd: [
		2,
		6,
		1
	],
	cddMax: 18,
	cddRenouvellements: 2,
	precarite: 10,
	maintien: [
		30,
		90,
		30,
		66.67
	],
	maintienPlus: [
		10,
		5,
		90
	],
	carence: 7,
	jour: 10,
	semaine: 48,
	moyenne: 44,
	repos: 11,
	consecutifs: 6,
	pause: 20,
	jourNuit: 8,
	moyenneNuit: 40,
	nuitSeuil: 270,
	penibilite: [
		60,
		900,
		600,
		100,
		30,
		900
	],
	visiteInitiale: 3,
	visite: 5,
	visiteAdaptee: 3,
	visiteRenforcee: 2,
	conduite: 5,
	entretien: [4, 8],
	seuilCse: 11,
	seuilReglement: 50,
	seuilIndex: 50,
	seuilReferent: 250,
	seuilParticipation: 50,
	seuilGepp: 300,
	seuilBilan: 300,
	handicapTaux: 6,
	handicapSenior: 1.5,
	handicapMontants: [
		20,
		400,
		250,
		500,
		750,
		600
	],
	gardeRegistre: 5,
	gardeAccidents: 5,
	gardePaie: 3,
	interimMax: [
		18,
		9,
		24,
		36
	],
	interimRenouvellements: 2,
	interimCarence: [
		14,
		1 / 3,
		.5
	],
	finMission: 10,
	forfait: 218,
	partiel: 24,
	contributionRc: 40,
	indemnitesJournalieres: [
		50,
		1.4,
		3
	],
	indexPoints: 75
};
structuredClone(REPLI);
const forme = (v) => Array.isArray(v) ? `[${v.length && typeof v[0] === "object" ? "tranches" : v.length}]` : typeof v;
const plausible = (r, v) => (Array.isArray(v) ? v : [v]).every((x) => {
	const n = typeof x === "number" ? x : x.taux;
	return Number.isFinite(n) && n >= r.min && n <= r.max;
});
const valide = (id, v) => forme(v) === forme(REPLI[id]) && plausible(REGLES[id], v);
/** Lit une règle dans le texte de son article */
function lireRegle(id, texte) {
	if (!texte) return void 0;
	const v = REGLES[id].lire(net(texte));
	return v !== void 0 && valide(id, v) ? v : void 0;
}
const IDS = Object.keys(REGLES);
/** Priorité : valeur gardée par l'utilisateur, correction du relais à sa date d'effet, article, dernière valeur sûre. */
function lireDroit(articles, o = {}) {
	return IDS.map((id) => {
		const a = articles[REGLES[id].art], g = o.gardes?.[id], c = o.corrections?.[id], v = lireRegle(id, a?.etat === "ABROGE" ? void 0 : a?.texte), repli = o.avant?.[id] ?? REPLI[id];
		if (g !== void 0 && valide(id, g)) return {
			id,
			valeur: g,
			source: "garde"
		};
		if (c && valide(id, c.valeur) && /^\d{4}-\d\d-\d\d$/.test(c.des) && (!o.jour || c.des <= o.jour) && !(a && a.debut > c.des && v !== void 0)) return {
			id,
			valeur: c.valeur,
			source: "relais",
			depuis: c.des,
			motif: c.motif
		};
		if (REGLES[id].hors) return {
			id,
			valeur: repli,
			source: "fixe"
		};
		return v !== void 0 ? {
			id,
			valeur: v,
			source: "texte",
			depuis: a.debut
		} : {
			id,
			valeur: repli,
			source: "doute",
			depuis: a?.debut
		};
	});
}
IDS.map((id) => ({
	id,
	valeur: REPLI[id],
	source: "texte"
}));
const fr = (n) => String(Math.round(n * 100) / 100).replace(".", ",");
function ecrireValeur(id, v) {
	const u = REGLES[id].unite;
	if (typeof v === "number") return `${fr(v)} ${u}`.trim();
	if (typeof v[0] === "object") return v.map((t, i, L) => `${[
		[4, "¼"],
		[3, "⅓"],
		[2, "½"]
	].find(([d]) => Math.abs(t.taux - 1 / d) < 1e-6)?.[1] ?? fr(t.taux)} de mois par année ${t.jusque ? `jusqu’à ${t.jusque} ans` : i ? `au-delà de ${L[i - 1].jusque} ans` : ""}`.trim()).join(", puis ");
	return `${v.map(fr).join(" / ")} ${u}`.trim();
}
// src/engines/veille/garde.ts
const mediane = (v) => {
	const s = [...v].sort((a, b) => a - b);
	return s[Math.floor(s.length / 2)] ?? 0;
}, trace = (s) => {
	let h = 5381;
	for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0;
	return h.toString(36);
};
function raisonDouteuse(a, b, smicMensuel) {
	const A = a?.lignes ?? [], B = b?.lignes ?? [];
	if (A.length < 3 || JSON.stringify(A) === JSON.stringify(B)) return void 0;
	if (!B.length) return "la grille de salaires a disparu";
	if (B.length < A.length * .4) return `${B.length} lignes de salaire au lieu de ${A.length}`;
	if (B.filter((l) => !(l.mensuel > smicMensuel * .55 && l.mensuel < 3e4)).length > B.length * .2 && !(A.filter((l) => !(l.mensuel > smicMensuel * .55 && l.mensuel < 3e4)).length > A.length * .2)) return "montants hors de toute vraisemblance";
	const cle = (L) => {
		const n = /* @__PURE__ */ new Map();
		return L.map((l) => {
			const k = `${l.code}|${l.libelle}`, i = n.get(k) ?? 0;
			n.set(k, i + 1);
			return `${k}|${i}`;
		});
	}, kA = cle(A), kB = cle(B), M = new Map(A.map((l, i) => [kA[i], l.mensuel])), R = B.flatMap((l, i) => {
		const o = M.get(kB[i]);
		return o ? [l.mensuel / o] : [];
	}), r = R.length >= 3 ? mediane(R) : mediane(B.map((l) => l.mensuel)) / mediane(A.map((l) => l.mensuel));
	return r < .97 ? `salaires en baisse de ${Math.round((1 - r) * 100)} %` : r > 1.25 ? `salaires en hausse de ${Math.round((r - 1) * 100)} %` : void 0;
}
/** Fusionne la nouvelle lecture avec l'ancienne. Un doute isolé et stable pendant sept jours est accepté : une vraie refonte de grille finit par passer, une panne passagère jamais. */
function garder(avant, apres, nom, jour, smicMensuel, connus) {
	if (!avant) return {
		d: apres,
		suspects: []
	};
	const d = {
		...apres,
		grilles: { ...apres.grilles }
	}, suspects = [];
	const doute = (cle, raison, contenu, remettre) => {
		const empreinte = trace(`${cle}|${JSON.stringify(contenu)}`), depuis = connus.find((s) => s.idcc === apres.idcc && s.empreinte === empreinte)?.depuis ?? jour, age = (Date.parse(jour) - Date.parse(depuis)) / 864e5;
		if (!(contenu === null) && age >= 7) return;
		suspects.push({
			idcc: apres.idcc,
			nom,
			raison,
			empreinte,
			depuis
		});
		remettre();
	};
	for (const k of /* @__PURE__ */ new Set([...Object.keys(avant.grilles), ...Object.keys(apres.grilles)])) {
		const a = avant.grilles[k], b = apres.grilles[k], r = raisonDouteuse(a, b, smicMensuel);
		if (r) doute(k, r, b?.lignes.length ? b.lignes : null, () => {
			d.grilles[k] = {
				...a,
				...b?.texte && b.texte !== a.texte ? { plusRecent: {
					texte: b.texte,
					url: b.url
				} } : {}
			};
		});
	}
	if (avant.extraits.length >= 3 && apres.extraits.length < avant.extraits.length * .3) doute("extraits", `${apres.extraits.length} extraits d’articles au lieu de ${avant.extraits.length}`, apres.extraits.length ? apres.extraits : null, () => {
		d.extraits = avant.extraits;
		d.lecture = avant.lecture;
	});
	return {
		d,
		suspects
	};
}
/** Beaucoup de doutes le même jour : ce n'est pas la loi qui a changé, c'est le format. Rien n'est publié. */
const panneGenerale = (n, total) => n > Math.max(12, total * .1);
function extraireFiches(json, idcc, seules) {
	const cle = idcc.padStart(4, "0");
	return JSON.parse(json).filter((q) => !seules || seules.includes(q.index)).map((q) => {
		const c = q.answers.conventions?.find((x) => x.idcc === cle);
		return {
			index: q.index,
			titre: q.title.replace(/\u00a0/g, " ").trim(),
			ccn: c?.markdown,
			generique: q.answers.generic?.markdown,
			url: c?.references?.find((r) => r.url)?.url
		};
	});
}
// src/engines/veille/points.ts
/** Plafond mensuel de la sécurité sociale par date d'effet, tenu à jour par la veille */
let plafonds = [{
	date: "2026-01-01",
	valeur: 4005
}, {
	date: "2027-01-01",
	valeur: 4075
}];
const reglerPlafonds = (s) => {
	plafonds = [...new Map([...plafonds, ...s].map((x) => [x.date, x])).values()].sort((a, b) => a.date.localeCompare(b.date));
};
const r2$1 = (n) => Math.round(n * 100) / 100;
const num = (s) => +s.replace(/\s/g, "").replace(",", ".");
const f2 = (n, d = 2) => n.toLocaleString("fr-FR", {
	minimumFractionDigits: d,
	maximumFractionDigits: 4
});
const MOIS$1 = [
	"janvier",
	"février",
	"mars",
	"avril",
	"mai",
	"juin",
	"juillet",
	"août",
	"septembre",
	"octobre",
	"novembre",
	"décembre"
];
const EFFET = new RegExp(`(?:à compter du|au|le) (\\d{1,2})(?:er)? (${MOIS$1.join("|")}) (\\d{4})`, "gi");
/** Prend, dans le texte le plus récent, des valeurs dont la date d'effet annoncée est passée. */
function outil(T, jour, region, articles = () => []) {
	return {
		T,
		articles,
		jour,
		region,
		val: (re, dans) => {
			for (const t of T) {
				if (dans && !dans.test(t.titre)) continue;
				const m = t.prose.match(re);
				if (!m) continue;
				const d = [...t.prose.slice(Math.max(0, m.index - 160), m.index + m[0].length + 60).matchAll(EFFET)].map((x) => `${x[3]}-${String(MOIS$1.indexOf(x[2].toLowerCase()) + 1).padStart(2, "0")}-${x[1].padStart(2, "0")}`).at(0);
				if (d && d > jour) continue;
				return {
					v: m.slice(1).filter(Boolean).map(num),
					t
				};
			}
		}
	};
}
const N = "(\\d[\\d ]*(?:,\\d+)?)";
const ligne = (code, libelle, csp, mensuel) => ({
	code,
	libelle,
	csp,
	mensuel: r2$1(mensuel)
});
const beau = (s) => {
	const t = s.replace(/^[A-Z] ?\d+\.? ?-? ?/, "").replace(/\s*\((annexe|ex)[^)]*\)/i, "").replace(/\s+/g, " ").trim(), b = /[a-zà-ÿ]{3}/.test(t) ? t : t.toLowerCase();
	return b.charAt(0).toUpperCase() + b.slice(1);
};
const CALCULS = {
	"3219": ({ T, jour }) => {
		const t = T.find((x) => /classification et à la rémunération/i.test(x.titre)), p = plafonds.filter((x) => x.date <= jour).at(-1);
		if (!t || !p) return void 0;
		return {
			lignes: [...t.prose.matchAll(/(\d\d) % du plafond sécurité sociale pour un salarié porté (premier niveau|junior|senior|expert)/g)].map((m) => ligne(beau(m[2]), `Salarié porté ${m[2]}, ${m[1]} % du plafond`, "Cadre", p.valeur * +m[1] / 100)),
			sources: [t],
			formule: `pourcentage × plafond mensuel de la sécurité sociale (${f2(p.valeur, 0)} €), hors réserve de 10 %`
		};
	},
	"2264": ({ T, val }) => {
		const p = val(new RegExp(`valeur du point[^.]{0,120}?(?:est )?portée à ${N} €`)), t = T.find((x) => /1 ?7\d\d,\d\d/.test(x.prose) && x.tables.some((y) => y.some((l) => l[0] === "176")));
		if (!p || !t) return void 0;
		const bas = t.tables.flat().flatMap((l) => {
			const o = [];
			for (let i = 0; i + 1 < l.length; i++) if (/^\d{3}$/.test(l[i]) && /^\d \d{3},\d\d$/.test(l[i + 1])) o.push([+l[i], num(l[i + 1])]);
			return o;
		}).filter(([c, m]) => c <= 242 && m < 3e3);
		const lignes = [...new Map(bas)].sort((a, b) => a[0] - b[0]).map(([c, m]) => ligne(String(c), `Coefficient ${c}, rémunération annuelle garantie comprise`, void 0, m));
		for (let c = 243; c <= 640; c += c === 243 ? 2 : 5) lignes.push(ligne(String(c), `Coefficient ${c}`, void 0, c * p.v[0]));
		return bas.length ? {
			lignes,
			sources: [p.t],
			formule: `montants forfaitaires jusqu’au coefficient 242, puis coefficient × ${f2(p.v[0])} €`
		} : void 0;
	},
	"3218": ({ T, val }) => {
		const p = val(new RegExp(`valeur du point EPNL[^.]*?${N} € au 1er septembre`)), t = T.find((x) => /Nombre de points poste/.test(x.prose) && /Base strate/.test(x.prose) && /salaire/i.test(x.titre));
		if (!p || !t) return void 0;
		const lignes = [];
		let strate = "", degres = [];
		for (const l of t.tables.flat()) {
			const s = l.find((c) => /^(I|II|III|IV|V)$/.test(c));
			if (s) strate = s;
			const d = l.filter((c) => /^\d+ degrés$/.test(c));
			if (d.length) degres = d;
			if (l.some((c) => /^Nombre de points/.test(c))) l.filter((c) => /^\d ?\d{3}$/.test(c)).forEach((c, i) => {
				if (degres[i] && strate) lignes.push(ligne(`${strate}-${parseInt(degres[i])}`, `Strate ${strate}, ${degres[i]}, ${c} points`, void 0, num(c) * p.v[0] / 12));
			});
		}
		return {
			lignes,
			sources: [t],
			formule: `points × ${f2(p.v[0])} €, divisé par 12`
		};
	},
	"413": ({ articles, T, val }) => {
		const p = val(new RegExp(`valeur du point est portée à ${N} €`)), A = articles(), suj = A.map((a) => a.prose.match(/sujétion spéciale de (\d+,\d+) ?%/)?.[1]).filter((x) => !!x).map(num).sort((a, b) => b - a)[0];
		if (!p || !suj || !T.length) return void 0;
		const lignes = /* @__PURE__ */ new Map();
		for (const a of A) for (const t of a.tables) {
			const l = t.find((x) => /^(de )?début$/i.test(x[0] ?? "") && /^\d{3}$/.test(x[1] ?? "")), nom = /annexe/i.test(a.titre) || !a.sections.length ? a.titre : a.sections.at(-1);
			if (!l || !nom || nom.length > 90 || /^annexe|^article|classification|grille|reclassement/i.test(nom)) continue;
			const cle = beau(nom).toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
			if (!lignes.has(cle)) lignes.set(cle, ligne(beau(nom), `${beau(nom)}, début de carrière, coefficient ${l[1]}`, /ouvrier|agent de service|surveillant|commis|jardinier/i.test(nom) ? "Ouvrier" : "Employé", +l[1] * p.v[0] * (1 + suj / 100)));
		}
		return {
			lignes: [...lignes.values()].sort((a, b) => a.mensuel - b.mensuel),
			sources: [p.t],
			formule: `coefficient × ${f2(p.v[0])} € + ${f2(suj)} % de sujétion, en début de carrière`
		};
	},
	"29": ({ articles, val }) => {
		const p = val(new RegExp(`valeur du point de la convention collective nationale du 31 octobre 1951 est portée à .*?et à ${N} €`));
		if (!p) return void 0;
		const lignes = /* @__PURE__ */ new Map(), A = articles().filter((a) => /^Annexe I /.test(a.texte) && /coef\. ?réf\./i.test(a.prose));
		for (const a of [...A.filter((x) => x.sections.some((s) => /2014-01/.test(s))), ...A.filter((x) => !x.sections.some((s) => /2014-01/.test(s)))]) for (const m of a.prose.matchAll(/([A-ZÀ-Ý][A-ZÀ-Ý0-9'’ ().,/-]{3,80}?) Coef\. ?Réf\. (\d{3})/g)) {
			if (+m[2] < 250) continue;
			const n = beau(m[1].replace(/^.*\)\. /, "")), cle = n.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
			if (!lignes.has(cle)) lignes.set(cle, ligne(n, `${n}, coefficient ${m[2]}`, /^cadre|directeur|m[ée]decin|pharmacien$|psychologue|chef de service/i.test(n) ? "Cadre" : /ouvrier|logistique/i.test(n) ? "Ouvrier" : +m[2] >= 392 ? "TAM" : "Employé", +m[2] * p.v[0]));
		}
		return {
			lignes: [...lignes.values()].sort((a, b) => a.mensuel - b.mensuel),
			sources: [p.t],
			formule: `coefficient de référence × ${f2(p.v[0])} €, avant ancienneté et compléments`
		};
	},
	"787": ({ T, val }) => {
		const p = val(new RegExp(`valeur de base : ${N} euros.*?valeur hiérarchique : ${N} euros`)), c = T.find((t) => /classification/i.test(t.titre) && /Poste de référence/.test(t.prose));
		if (!p || !c) return void 0;
		const vus = /* @__PURE__ */ new Set();
		return {
			lignes: [...c.prose.matchAll(/Poste de référence : ([^,]{3,60}?),? coefficient (\d{3})/g)].filter((m) => !vus.has(m[2]) && vus.add(m[2])).map((m) => ligne(m[2], `${m[1][0].toUpperCase()}${m[1].slice(1)}, coefficient ${m[2]}`, +m[2] >= 330 ? "Cadre" : "Employé", (Math.min(164, +m[2]) * p.v[0] + Math.max(0, +m[2] - 164) * p.v[1]) / 12)),
			sources: [p.t, c],
			formule: `164 points × ${f2(p.v[0])} € + points suivants × ${f2(p.v[1])} €, divisé par 12`
		};
	},
	"1518": ({ T, val }) => {
		const p = val(new RegExp(`\\(V1\\) est fixée à ${N} €.*?\\(V2\\) est fixée à ${N} €`), /salariale annuelle|négociation/i), c = T.find((t) => /^Annexe I/i.test(t.titre));
		if (!p || !c) return void 0;
		const coef = /* @__PURE__ */ new Map();
		c.tables.flat().forEach((l) => {
			if (/^[A-K]$/.test(l[0] ?? "") && /^\d{3}\b/.test(l[1] ?? "") && !coef.has(l[0])) coef.set(l[0], parseInt(l[1]));
		});
		const base = coef.get("A");
		if (!base) return void 0;
		return {
			lignes: [...coef].map(([g, n]) => ligne(g, `Groupe ${g}, coefficient ${n}`, g <= "B" ? "Employé" : g <= "F" ? "TAM" : "Cadre", base * p.v[0] + (n - base) * p.v[1])),
			sources: [p.t, c],
			formule: `${base} points × ${f2(p.v[0])} € + points suivants × ${f2(p.v[1])} €`
		};
	},
	"2332": ({ T, jour, region }) => {
		const parRegion = /* @__PURE__ */ new Map();
		for (const t of T) {
			const m = t.titre.match(/^(.{3,28}?) Accord du .*(valeur du point|salaires)/i);
			if (m && t.date > `${+jour.slice(0, 4) - 3}` && /valeur du point est fixée/i.test(t.prose) && !/guadeloupe|martinique|guyane|réunion/i.test(m[1]) && !parRegion.has(m[1])) parRegion.set(m[1], t);
		}
		const r = region && parRegion.has(region) ? region : "Île-de-France", t = parRegion.get(r);
		if (!t) return void 0;
		const valeurs = [...t.prose.matchAll(/fixée à (?:: ?–? ?)?(\d+,\d+)(.*?)(?=La valeur|;|$)/g)].map((m) => ({
			v: num(m[1]),
			z: /zone 2/i.test(m[2]),
			b: m[2].match(/coefficients (?:de )?(\d{3}) à (\d{3})/)
		})).filter((x) => !x.z);
		const lignes = [];
		for (let c = 200; c <= 600; c += 20) {
			const q = valeurs.find((x) => !x.b || c >= +x.b[1] && c <= +x.b[2]);
			if (q) lignes.push(ligne(String(c), `Catégorie ${c <= 240 ? "1" : c <= 360 ? "2" : c <= 480 ? "3" : "4"}, coefficient ${c}`, c <= 240 ? "Employé" : c <= 360 ? "TAM" : "Cadre", c * q.v));
		}
		return {
			lignes,
			sources: [t],
			formule: `coefficient × valeur du point (${[...new Set(valeurs.map((x) => f2(x.v)))].join(" / ")} €)${/zone 1/i.test(t.prose) ? ", zone 1" : ""}`,
			regions: [...parRegion.keys()].sort((a, b) => a.localeCompare(b, "fr")),
			region: r
		};
	},
	"1043": ({ val }) => {
		const p = val(new RegExp(`catégorie A : ${N}.*?catégorie B : ${N}.*?valeur fixe : ${N} €`));
		if (!p) return void 0;
		const [a, b, fixe] = p.v, lignes = [];
		for (const [cat, v, nom] of [[
			"A",
			a,
			"horaire de 151,67 h"
		], [
			"B",
			b,
			"10 000 unités de valeur"
		]]) for (const c of [
			583,
			590,
			602,
			610,
			620,
			630,
			640,
			650,
			660,
			680,
			700
		]) lignes.push(ligne(`${cat} ${c}`, `Catégorie ${cat} (${nom}), coefficient ${c}`, "Employé", c * v + fixe));
		return {
			lignes,
			sources: [p.t],
			formule: `coefficient de la pesée × ${f2(a)} € (catégorie A) ou ${f2(b)} € (catégorie B) + ${f2(fixe)} €`
		};
	},
	"2149": ({ T, val }) => {
		const p = val(new RegExp(`valeur du point est fixée à ${N} €`)), c = T.find((t) => /classifi/i.test(t.titre) && t.tables.flat().some((l) => l.includes("100") && l.includes("I")));
		if (!p || !c) return void 0;
		const vus = /* @__PURE__ */ new Map();
		let niv = "";
		for (const l of c.tables[0].length > 4 ? c.tables[0] : c.tables.flat()) {
			const n = l.slice(0, 3).find((x) => /^(I|II|III|IV|V|VI|VII)$/.test(x));
			if (n) niv = n;
			const k = l.slice(0, 4).map((x) => /^\d{3}$/.test(x) ? +x : 0).find((x) => x >= 100 && x < 400);
			if (k && niv && !vus.has(k)) vus.set(k, niv);
		}
		return {
			lignes: [...vus].sort((x, y) => x[0] - y[0]).map(([k, n]) => ligne(String(k), `Niveau ${n}, coefficient ${k}`, k < 150 ? "Ouvrier" : k < 170 ? "TAM" : "Cadre", k * p.v[0])),
			sources: [p.t, c],
			formule: `coefficient × ${f2(p.v[0])} €`
		};
	},
	"2941": ({ T, val }) => {
		const p = val(new RegExp(`valeur du point est de ${N} euros`)), c = T.find((t) => /coefficients? conventionnels?|salaire/i.test(t.titre) && (t.prose.match(/Coef\. \d{3}/g)?.length ?? 0) >= 18);
		if (!p || !c) return void 0;
		const S = [
			["Employé", "Employé"],
			["Technicien, agent de maîtrise", "TAM"],
			["Cadre", "Cadre"]
		], lignes = [];
		[
			/Pour la catégorie employé[\s\S]*?Article 16/i,
			/Pour la catégorie TAM[\s\S]*?Article 17/i,
			/Pour la catégorie cadre[\s\S]*?(Article 18|$)/i
		].forEach((re, i) => [...(c.prose.match(re)?.[0] ?? "").matchAll(/Coef\. (\d{3})/g)].slice(0, 6).forEach((m, j) => lignes.push(ligne(`${"ETC"[i]}${Math.floor(j / 3) + 1}-${j % 3 + 1}`, `${S[i][0]}, degré ${Math.floor(j / 3) + 1}, échelon ${j % 3 + 1} (coefficient ${m[1]})`, S[i][1], +m[1] * p.v[0]))));
		return {
			lignes,
			sources: [c, p.t],
			formule: `coefficient × ${f2(p.v[0])} €, sans pouvoir être inférieur au SMIC`
		};
	},
	"1671": ({ T }) => {
		const t = T.find((x) => /valeur annuelle du point conventionnel est fixée à/i.test(x.prose)), p = t?.prose.match(new RegExp(`valeur annuelle du point conventionnel est fixée à ${N} €`));
		if (!t || !p) return void 0;
		const lignes = [];
		t.tables.flat().forEach((l) => {
			const i = l.findIndex((x) => /^[123][AB]$/.test(x)), k = l.map((x) => /^\d{3}$/.test(x) ? +x : 0).find((x) => x > 300 && x < 600);
			if (i >= 0 && k && !lignes.some((x) => x.code === l[i])) lignes.push(ligne(l[i], `${l.at(-1).replace(/[….]+$/, "").slice(0, 90)} (coefficient ${k})`, l[i][0] === "1" ? "Employé" : l[i][0] === "2" ? "TAM" : "Cadre", k * num(p[1]) / 12));
		});
		return {
			lignes,
			sources: [t],
			formule: `coefficient × ${f2(num(p[1]))} € par an, divisé par 12`
		};
	},
	"1388": ({ val }) => {
		const p = val(new RegExp(`point mensuel de base est portée à ${N} €.*?sur la base de ${N} € par point.*?sur la base de ${N} € par point`));
		if (!p) return void 0;
		const [a, b, c] = p.v;
		return {
			lignes: [
				160,
				170,
				185,
				200,
				215,
				230,
				250,
				270,
				290,
				310,
				340,
				360,
				400,
				460,
				560,
				660,
				770,
				880
			].map((k) => ligne(String(k), `Coefficient ${k}`, k < 215 ? "Ouvrier" : k < 310 ? "TAM" : "Cadre", k * a + Math.max(0, 880 - k) * b + Math.max(0, 215 - k) * c)),
			sources: [p.t],
			formule: `coefficient × ${f2(a)} € + (880 − coefficient) × ${f2(b)} € + (215 − coefficient) × ${f2(c)} €`
		};
	},
	"1261": ({ T, jour }) => {
		const t = T.find((x) => /Emploi repère : /.test(x.prose) && /Total pesée/.test(x.prose) && /Salaire socle/i.test(x.prose));
		const an = t?.tables.flat().map((l) => l.map((x) => x.replace(/[ €]/g, ""))).filter((l) => /^20\d\d$/.test(l[0]) && +l[1] > 20 && +l[2] > 2e4).filter((l) => l[0] <= jour.slice(0, 4)).at(-1);
		if (!t || !an) return void 0;
		return {
			lignes: [...t.prose.matchAll(/Emploi repère : ([^|]{3,90}?) (?:\| )?(?:\| )?Niveau de positionnement.*?Total pesée \|(?: \|)* (\d+)/g)].map((m, i) => ligne(String(i + 1).padStart(2, "0"), `${m[1].trim()[0].toUpperCase()}${m[1].trim().slice(1)} (pesée minimale ${m[2]})`, /direct|cadre|coordin|responsable/i.test(m[1]) ? "Cadre" : "Employé", (+an[2] + +m[2] * +an[1]) / 12)),
			sources: [t],
			formule: `(salaire socle ${(+an[2]).toLocaleString("fr-FR")} € + points de la pesée × ${an[1]} €) ÷ 12, valeurs ${an[0]}`
		};
	},
	"2190": ({ T }) => {
		const g = T.find((x) => /Grille d.indice professionnel minimal/i.test(x.prose)), t = T.find((x) => /À compter du \d\d\/\d\d\/\d{4} \| \d,\d\d/.test(x.prose));
		if (!t || !g) return void 0;
		const v = [...t.prose.matchAll(/À compter du \d\d\/\d\d\/\d{4} \| (\d,\d\d)/g)].at(-1), ip = g.tables.flat().filter((l) => /^\d{1,2}$/.test(l[0]) && /^[3-9]\d\d$/.test(l[1] ?? ""));
		return v && ip.length ? {
			lignes: ip.map((l) => ligne(l[0], `Cotation ${l[0]}, indice ${l[1]}`, +l[0] >= 13 ? "Cadre" : +l[0] >= 10 ? "TAM" : "Employé", +l[1] * num(v[1]))),
			sources: [g, t],
			formule: `indice professionnel × ${v[1]} €`
		} : void 0;
	},
	"2336": ({ val }) => {
		const p = val(new RegExp(`base : ${N} € ; – valeur du point : ${N} €`));
		if (!p) return void 0;
		return {
			lignes: [
				314,
				330,
				350,
				380,
				410,
				450,
				500,
				550,
				600,
				700,
				800
			].map((k) => ligne(String(k), `Coefficient de pesée ${k}`, void 0, k * p.v[1] + p.v[0])),
			sources: [p.t],
			formule: `coefficient de la pesée × ${f2(p.v[1])} € + ${f2(p.v[0])} €`
		};
	},
	"3016": ({ T }) => {
		const re = new RegExp(`“ ?valeur socle ?” est de ${N} euros.*?valeur du point est de ${N} euros`), t = T.find((x) => re.test(x.prose)), p = t?.prose.match(re);
		if (!t || !p) return void 0;
		return {
			lignes: [
				240,
				260,
				280,
				290,
				310,
				330,
				350,
				370,
				400,
				440,
				480,
				520
			].map((k) => ligne(String(k), `Coefficient ${k}`, k < 290 ? "Employé" : k < 440 ? "TAM" : "Cadre", num(p[1]) + k * num(p[2]))),
			sources: [t],
			formule: `${f2(num(p[1]))} € + coefficient × ${f2(num(p[2]))} €`
		};
	},
	"2697": ({ T, val }) => {
		const re = /INM est fixée à (\d+[.,]\d+) ?(?:€|euros)/i, t = T.find((x) => re.test(x.prose)), v = t && num(t.prose.match(re)[1].replace(".", ",")), g = T.find((x) => x.tables.flat().some((l) => l[0] === "1er" && l.length > 7));
		if (!t || !v || !g) return void 0;
		const NIV = [
			"I",
			"II",
			"III",
			"III bis",
			"IV",
			"V",
			"VI"
		], lignes = [];
		g.tables.flat().filter((l) => /^(1er|5e|10e)$/.test(l[0]) && l.length > 7).reverse().forEach((l) => NIV.forEach((n, i) => {
			const k = +(l[i + 2].match(/\d{3}/)?.[0] ?? 0);
			if (k) lignes.push(ligne(`${n}-${l[0]}`, `Niveau ${n}, ${l[0]} échelon (indice ${k})`, i < 2 ? "Cadre" : i < 5 ? "TAM" : "Employé", k * v));
		}));
		return {
			lignes,
			sources: [t, g],
			formule: `indice minimal de l'échelon × ${f2(v)} €`
		};
	},
	"3256": ({ T }) => {
		const t = T.find((x) => /Salaires minima des non-vétérinaires/i.test(x.prose));
		if (!t) return void 0;
		const lignes = [], v = num(t.prose.match(/Valeur du point.*?\| (\d\d,\d\d) \|/)?.[1] ?? "0");
		t.tables.flat().forEach((l) => {
			const k = +(l[1] ?? 0);
			if (/^(I|II|III|IV|V)$/.test(l[0]) && k >= 100 && k < 130) lignes.push(ligne(l[0], `Personnel non vétérinaire, échelon ${l[0]} (coefficient ${k})`, "Employé", k * v));
			else if (/^[1-5]$/.test(l[0]) && k >= 130 && k <= 260) lignes.push(ligne(`V${l[0]}`, `Vétérinaire, échelon ${l[0]} (coefficient ${k})`, "Cadre", k * v));
		});
		return v ? {
			lignes,
			sources: [t],
			formule: `coefficient × ${f2(v)} €`
		} : void 0;
	},
	"2046": ({ T }) => {
		const lignes = /* @__PURE__ */ new Map(), src = /* @__PURE__ */ new Set();
		for (const t of T.filter((x) => /RMAG/.test(x.prose)).slice(0, 2)) for (const m of t.prose.matchAll(/groupe de rémunération ([A-Z]) (?:sont|est) revalorisée?s? et portée?s?(?: respectivement)? à(.*?)(?=groupe de rémunération [A-Z] (?:sont|est)|$)/g)) for (const x of m[2].matchAll(/(\d\d \d{3}) € pour le RMAG (\d)/g)) {
			const c = `${m[1]}-${x[2]}`;
			if (!lignes.has(c)) {
				lignes.set(c, ligne(c, `Groupe ${m[1]}, RMAG ${x[2]} (${x[1]} € par an)`, "Employé", num(x[1]) / 12));
				src.add(t);
			}
		}
		return lignes.size > 3 ? {
			lignes: [...lignes.values()],
			sources: [...src],
			formule: "rémunération minimale annuelle garantie ÷ 12"
		} : void 0;
	}
};
CALCULS["2564"] = CALCULS["1875"] = CALCULS["3256"];
// src/engines/veille/kali.ts
const H = 151.67;
const r2 = (n) => Math.round(n * 100) / 100;
/** « 1 815 € », « 14 69 € » (coquille du JO), « 12,03 » */
const nb = (s) => {
	const t = (s ?? "").replace(/[€\s\u00a0\u202f]/g, "").replace(",", ".");
	return /^\d+(\.\d+)?$/.test(t) ? +t : NaN;
};
const FORMATS = {
	"1486": {
		conteneur: "KALICONT000005635173",
		titres: [/salaires? (minima|minimaux|minimum)/i],
		lire: ([t]) => t.filter((l) => /^\d\.\d$/.test(l[0]) && nb(l[2]) > 1e3).map((l) => {
			const etam = +l[1] >= 240 && +l[1] <= 500 && +l[1] !== 270, coef = +l[1];
			return {
				code: `${etam ? "ETAM" : "IC"} ${l[0]}${l[0] === "2.1" && !etam ? ` (${coef})` : ""}`,
				libelle: `Position ${l[0]}, coefficient ${coef}`,
				csp: etam ? coef >= 400 ? "TAM" : "Employé" : "Cadre",
				mensuel: nb(l[2])
			};
		})
	},
	"3248": {
		conteneur: "KALICONT000046993250",
		titres: [/salaires minima hi[ée]rarchiques/i],
		lire: ([t]) => {
			const out = [];
			let g = "A";
			for (const l of t) {
				if (/^[A-I]$/.test(l[0])) {
					g = l[0];
					l.splice(0, 1);
				}
				const c = nb(l[0]), v = nb(l[1]);
				if (c >= 1 && c <= 18 && v > 15e3 && !out.some((x) => x.code === `${g}${c}`)) out.push({
					code: `${g}${c}`,
					libelle: `Classe ${c}, groupe ${g} (${v.toLocaleString("fr-FR")} €/an)`,
					csp: g <= "C" ? "Ouvrier" : g <= "E" ? "TAM" : "Cadre",
					mensuel: r2(v / 12)
				});
			}
			return out;
		}
	},
	"2216": {
		conteneur: "KALICONT000005635085",
		titres: [/salaires minima conventionnels/i],
		lire: ([t]) => {
			const out = [];
			for (const l of t) {
				const niv = l[0].match(/^Niveau (\d)$/)?.[1], sous = l.join(" ").match(/\((\d) ?([AB])\b/);
				const montants = l.map(nb).filter((x) => x > 1500 && x < 1e4);
				if (!montants.length || !(niv || sous)) continue;
				const code = sous ? sous[1] + sous[2] : niv, n = +code[0];
				out.push({
					code,
					libelle: `Niveau ${code} (pause de 5 % comprise)`,
					csp: n <= 4 ? "Employé" : n <= 6 ? "TAM" : "Cadre",
					mensuel: montants.at(-1)
				});
			}
			return out.sort((a, b) => a.code.localeCompare(b.code));
		}
	},
	"1979": {
		conteneur: "KALICONT000005635534",
		titres: [/^Avenant n° \d+ .*relatif aux salaires\s*$/i],
		lire: ([t]) => {
			const out = [], N = [
				"I",
				"II",
				"III",
				"IV",
				"V"
			];
			for (const l of t) {
				const e = l[0].match(/chelon (\d)/)?.[1];
				if (e) N.forEach((n, i) => {
					let v = nb(l[i + 1]);
					if (v > 200) v /= 100;
					if (v > 5) out.push({
						code: `${n}-${e}`,
						libelle: `Niveau ${n}, échelon ${e} (${v.toFixed(2).replace(".", ",")} €/h)`,
						csp: i < 3 ? "Employé" : i === 3 ? "TAM" : "Cadre",
						mensuel: r2(v * H)
					});
				});
			}
			return out.sort((a, b) => a.mensuel - b.mensuel);
		}
	},
	"16": {
		conteneur: "KALICONT000005635624",
		titres: [
			/r[ée]mun[ée]rations conventionnelles des ouvriers/i,
			/r[ée]mun[ée]rations conventionnelles des employ[ée]s/i,
			/des techniciens et agents de ma[îi]trise/i,
			/des ing[ée]nieurs et cadres/i,
			/entreprises exer[çc]ant des activit[ée]s de prestations logistiques/i
		],
		lire: ([ouv, emp, tam, cad, log]) => {
			const out = [];
			const ajoute = (code, libelle, csp, mensuel) => {
				if (mensuel > 1500 && !out.some((x) => x.code === code && x.csp === csp)) out.push({
					code,
					libelle,
					csp,
					mensuel: r2(mensuel)
				});
			};
			const horaire = (t, csp, suf) => t?.forEach((l) => {
				const i = l.findIndex((c, k) => k <= 1 && /^\d{3}(,5)?( ?[VML])?$/.test(c) && nb(l[k + 1]) > 8 && nb(l[k + 1]) < 60);
				if (i >= 0) {
					const c = l[i].replace(" ", "") + suf;
					ajoute(c, `Coefficient ${c}`, csp, nb(l[i + 1]) * H);
				}
			});
			horaire(ouv, "Ouvrier", "");
			horaire(emp, "Employé", "");
			horaire(tam, "TAM", "");
			cad?.forEach((l) => {
				const c = l[1];
				if (/^\d{3}(,5)?$/.test(c ?? "") && /5 ans/.test(l[2] ?? "")) ajoute(c, `Coefficient ${c} (mensuel garanti)`, "Cadre", nb(l[4]));
			});
			log?.forEach((l) => {
				const c = l[0].replace(" ", ""), v = nb(l[2]);
				if (/^\d{3}(,5)?L$/.test(c) && v > 8 && v < 60) ajoute(c, `Logistique ${c}, ${l[1].replace(/\s*\[\d\]/, "")}`, parseFloat(c) >= 150 ? "TAM" : /administratif|ordonnancement|inventaire/i.test(l[1]) ? "Employé" : "Ouvrier", v * H);
			});
			return out;
		}
	},
	"1619": {
		conteneur: "KALICONT000005635655",
		titres: [/relatif aux salaires/i],
		lire: ([t]) => {
			const fin = t.findIndex((l) => /^IV\./.test(l[0] ?? "")), out = [];
			let emploi = "";
			for (const l of t.slice(0, fin < 0 ? void 0 : fin)) {
				const c = l[0]?.match(/^(\d(?:\.\d)+|I)\. (.*)/), v = nb(l.at(-1));
				if (/^3\.3\. /.test(l[0] ?? "")) emploi = "Prothésiste, ";
				if (c && v > 9) out.push({
					code: c[1] === "I" ? "1" : c[1],
					libelle: `${c[1].startsWith("3.3") ? emploi : ""}${c[2]} (${v.toFixed(2).replace(".", ",")} €/h)`,
					csp: "Employé",
					mensuel: r2(v * H)
				});
			}
			return out;
		}
	},
	"1597": {
		conteneur: "KALICONT000005635220",
		titres: [/^[ÎI]le-de-France .*salaires? minima/i],
		lire: ([t]) => t.filter((l) => /^\d{3}$/.test(l[1] ?? "") && nb(l[2]) > 1500).map((l) => ({
			code: l[1],
			libelle: `Ouvrier, coefficient ${l[1]} (Île-de-France)`,
			csp: "Ouvrier",
			mensuel: nb(l[2])
		}))
	}
};
const texte = (h) => h.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&nbsp;|\u00a0|\u202f/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#(\d+);/g, (_, c) => String.fromCharCode(+c)).replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
function tableaux(html) {
	return [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((m) => [...m[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((c) => texte(c[1])));
}
/** Tableaux séparés, cellules fusionnées recopiées, avec le texte qui les précède. */
function tableauxComplets(html) {
	const out = [];
	let fin = 0;
	for (const m of html.matchAll(/<table[\s\S]*?<\/table>/gi)) {
		let conflits = 0;
		const estM = (t) => !!t && /^\d[\d ]*(,\d+)? ?€?$/.test(t) && /[€,]/.test(t), trs = [...m[0].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
		/** Certaines cellules de montant annoncent une hauteur fausse et décalent les lignes suivantes : on relit alors sans les étendre. */
		const poser = (etendreMontants) => {
			const L = [];
			conflits = 0;
			trs.forEach((tr, i) => {
				L[i] ??= [];
				let c = 0;
				const recu = L[i].some(estM);
				for (const td of tr[1].matchAll(/<t[dh]([^>]*)>([\s\S]*?)<\/t[dh]>/gi)) {
					while (L[i][c] !== void 0) c++;
					const n = (a) => Math.min(60, +(td[1].match(new RegExp(`${a}\\s*=\\s*["']?(\\d+)`, "i"))?.[1] ?? 1) || 1), t = texte(td[2]), R = !etendreMontants && estM(t) ? 1 : n("rowspan"), C = n("colspan");
					for (let y = 0; y < R && i + y < trs.length; y++) {
						L[i + y] ??= [];
						for (let x = 0; x < C; x++) L[i + y][c + x] = t;
					}
					c += C;
					if (recu && estM(t)) {
						conflits++;
						break;
					}
				}
			});
			return L;
		};
		let L = poser(true);
		if (conflits > L.length / 3) {
			L = poser(false);
			L.forEach((l) => {
				while (l.length < L[0].length && estM(l.at(-1))) l.splice(-1, 0, "");
			});
		}
		out.push({
			avant: texte(html.slice(Math.max(fin, m.index - 400), m.index)),
			lignes: L.map((l) => Array.from(l, (x) => x ?? ""))
		});
		fin = m.index + m[0].length;
	}
	return out;
}
const MOIS = [
	"janvier",
	"février",
	"mars",
	"avril",
	"mai",
	"juin",
	"juillet",
	"août",
	"septembre",
	"octobre",
	"novembre",
	"décembre"
];
const RE_DATE = new RegExp(`(\\d{1,2})(?:er)? (${MOIS.join("|")}) (\\d{4})`, "i");
function dateDuTitre(t) {
	const m = t.match(RE_DATE);
	return m ? `${m[3]}-${String(MOIS.indexOf(m[2].toLowerCase()) + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}` : void 0;
}
const montant = (s) => {
	const m = s.replace(/[\u00a0\u202f]/g, " ").replace(/\(\d\)|\[\d+\]|\*+/g, "").match(/^\s*(\d{1,3}(?:[ .]\d{3})+|\d+)(?:,\s*(\d{1,4}))?\s*(?:€|euros?)?\s*(?:bruts?)?\s*(?:mensuels?|annuels?|\/ ?h|de l'heure)?\s*$/i);
	return m ? +`${m[1].replace(/[ .]/g, "")}.${m[2] ?? 0}` : NaN;
};
/** SMIC mensuel par année : une grille ancienne se lit avec le plancher de son époque. */
const SMIC_ANNEE = {
	2012: 1398,
	2013: 1430,
	2014: 1445,
	2015: 1457,
	2016: 1466,
	2017: 1480,
	2018: 1498,
	2019: 1521,
	2020: 1539,
	2021: 1554,
	2022: 1603,
	2023: 1709,
	2024: 1766,
	2025: 1801,
	2026: 1823
};
const unitesDe = (jour) => {
	const s = SMIC_ANNEE[Math.min(2026, Math.max(2012, +jour.slice(0, 4)))] * .92;
	return [
		{
			id: "mensuel",
			min: s,
			max: 14e3,
			k: 1
		},
		{
			id: "annuel",
			min: s * 12,
			max: 19e4,
			k: 1 / 12
		},
		{
			id: "horaire",
			min: s / H,
			max: 75,
			k: H
		}
	];
};
/** Catégorie citée dans un libellé, ou rien s'il en cite plusieurs. */
const cspDe = (t) => {
	const c = /ing[ée]nieurs?|(^|[^a-z])cadres?\b/i.test(t), m = /agents? de ma[îi]trise|techniciens?|\bTAM\b|\bETAM\b|\bAM ?\d|ma[îi]trise/i.test(t), o = /ouvriers?|compagnons?/i.test(t), e = /employ[ée]s?\b/i.test(t);
	return +c + +m + +(o || e) !== 1 ? void 0 : c ? "Cadre" : m ? "TAM" : e ? "Employé" : "Ouvrier";
};
const GENRES = /^(niveaux?|coefficients?|coef\.?|groupes?|classes?|cat[ée]gories?|[ée]chelons?|positions?|degr[ée]s?|paliers?|indices?|seuils?)\b\.?\s*(?:n° ?)?/i;
const NOMS = [
	[/coef/i, "Coefficient"],
	[/niveau/i, "Niveau"],
	[/[ée]chelon/i, "Échelon"],
	[/position/i, "Position"],
	[/degr/i, "Degré"],
	[/groupe/i, "Groupe"],
	[/classe/i, "Classe"],
	[/cat[ée]gorie/i, "Catégorie"],
	[/palier/i, "Palier"],
	[/seuil/i, "Seuil"],
	[/indice/i, "Indice"]
];
/** Date d'un en-tête de colonne : jour complet, « janvier 2026 » ou simple année. */
const dateDEntete = (h) => {
	const j = dateDuTitre(h);
	if (j) return j;
	const m = [...h.matchAll(new RegExp(`(${MOIS.join("|")}) (20\\d{2})`, "gi"))].at(-1);
	if (m) return `${m[2]}-${String(MOIS.indexOf(m[1].toLowerCase()) + 1).padStart(2, "0")}-01`;
	const n = [...h.matchAll(/\b(20[12]\d)\b/g)].at(-1);
	return n ? `${n[1]}-01-01` : void 0;
};
/** Grille écrite en phrases : « – coefficient 130 : 1 819,67 € ». */
function lireListe(html, U, csp) {
	const t = texte(html.replace(/<table[\s\S]*?<\/table>/gi, " ")), out = /* @__PURE__ */ new Map();
	for (const m of t.matchAll(/\b(coefficient|niveau|groupe|classe|cat[ée]gorie|[ée]chelon|position|indice) ([A-Z]{0,3} ?\d{0,4}[A-Z]?|[IVX]+)(?: \([^)]{1,40}\))? ?: ?(\d[\d ]*(?:,\d{1,3})?) ?(?:€|euros)/gi)) {
		const v = montant(m[3]), u = U.find((x) => v >= x.min && v <= x.max), code = m[2].trim();
		if (u && code && !out.has(code)) out.set(code, {
			code,
			libelle: `${m[1][0].toUpperCase()}${m[1].slice(1).toLowerCase()} ${code}`,
			csp,
			mensuel: r2(v * u.k)
		});
	}
	return out.size >= 3 ? [...out.values()] : [];
}
/** Grille écrite en largeur (« Débutant | Confirmé | Référent » puis une seule ligne de montants) : remise en hauteur. */
function redresser(L, estMontant) {
	if (L.length !== 2 || L[0].length < 3 || !L[1].slice(1).every((c) => estMontant(c)) || L[0].slice(1).some((c) => estMontant(c) || !c)) return L;
	return L[0].slice(1).map((c, i) => [
		L[0][0],
		c,
		L[1][i + 1]
	]);
}
/** Lit une grille dont la mise en page est inconnue : repère la colonne de montants, son unité, et les colonnes de classement. */
function lireGrilleGenerique(html, contexte, jour, dateTexte = jour) {
	const UNITES = unitesDe(dateTexte);
	const parCode = /* @__PURE__ */ new Map(), ctx = cspDe(contexte);
	for (const { avant, lignes: L0 } of tableauxComplets(html)) {
		const lignes = redresser(L0, (c) => UNITES.slice(0, 2).some((u) => {
			const v = montant(c);
			return v >= u.min && v <= u.max;
		}));
		const larg = Math.max(0, ...lignes.map((l) => l.length));
		if (lignes.length < 2 || larg < 2 || larg > 14) continue;
		const debut = lignes.findIndex((l) => l.some((c) => UNITES.some((u) => {
			const v = montant(c);
			return v >= u.min && v <= u.max && (u.id !== "horaire" || /,\d{2}/.test(c));
		})));
		if (debut < 0) continue;
		const entete = (c) => [...new Set(lignes.slice(0, debut).filter((l) => new Set(l).size > 1).map((l) => l[c] ?? ""))].join(" "), corps = lignes.slice(debut), unite = (x) => UNITES.find((u) => x >= u.min && x <= u.max), utiles = corps.filter((l) => l.some((c) => unite(montant(c)))).length;
		const cols = [];
		for (let c = 1; c < larg; c++) {
			const h = entete(c);
			if (/indemnit|trajet|repas|panier|\bprimes?\b(?! comprise)|garantie annuelle de|au[- ]del[àa] de/i.test(h) || /pourcentage|anciennet[ée]|valeur du point|points?\b.*calcul|coefficient de calcul/i.test(h) && !/salaire|r[ée]mun|minim/i.test(h)) continue;
			const v = corps.map((l) => montant(l[c] ?? "")).filter((x) => !Number.isNaN(x)), tousOk = v.filter((x) => unite(x)), u = [...UNITES].sort((a, b) => tousOk.filter((x) => unite(x) === b).length - tousOk.filter((x) => unite(x) === a).length)[0], ok = tousOk.filter((x) => unite(x) === u);
			if (ok.length < Math.min(3, corps.length) || tousOk.length < utiles * .6 || tousOk.length < v.length * .85) continue;
			if (u.id === "horaire" && corps.filter((l) => /,\d{1,4}/.test(l[c] ?? "")).length < ok.length * .8) continue;
			const pas = ok.slice(1).map((x, i) => x - ok[i]), m = pas.filter((x) => x >= -.01).length, d = pas.filter((x) => x <= .01).length;
			if (Math.max(m, d) < pas.length * .7 && !(corps.filter((l) => /[a-zé]{4}/i.test(l[0] ?? "")).length > corps.length * .8)) continue;
			if (ok.length > 5 && new Set(ok).size === 1) continue;
			cols.push({
				c,
				u,
				n: ok.length,
				h,
				date: dateDEntete(h)
			});
		}
		if (!cols.length) continue;
		const pleines = cols.filter((x) => !/\d ?%/.test(x.h)), rang = (x) => UNITES.indexOf(x.u), retenues = pleines.length ? pleines : cols, meilleur = Math.min(...retenues.map(rang)), pool = retenues.filter((x) => rang(x) === meilleur);
		const datees = pool.filter((x) => x.date), enVigueur = datees.filter((x) => x.date <= jour).sort((a, b) => a.date.localeCompare(b.date)).at(-1);
		const V = datees.length > 1 ? enVigueur ?? datees[0] : pool[0], dTable = V.date ?? dateDuTitre(avant.slice(-160)) ?? "";
		const cles = Array.from({ length: V.c }, (_, c) => c).filter((c) => !cols.some((x) => x.c === c) && !corps.some((l) => /%/.test(l[c] ?? "")) && corps.filter((l) => /^\d+,\d+$/.test((l[c] ?? "").replace(/ /g, ""))).length < corps.length / 2 && (/groupe|niveau|classe|cat[ée]gorie|position/i.test(entete(c)) || !/point|calcul|pourcentage|heure/i.test(entete(c))) && corps.filter((l) => {
			const v = montant(l[c] ?? "");
			return v >= UNITES[1].min && v <= UNITES[1].max;
		}).length < corps.length / 2);
		if (!cles.length) continue;
		let groupe = "";
		const rangs = corps.map((l) => /^\d(er|e|ème)? ?[ée]chelon$/i.test(l[0] ?? "") || /^[ée]chelon ?\d$/i.test(l[0] ?? ""));
		for (const l of corps) {
			const v = montant(l[V.c] ?? "");
			if (Number.isNaN(v)) {
				const t = l.filter(Boolean)[0];
				if (t && t.length < 90) groupe = t;
				continue;
			}
			if (/^taux horaire/i.test(l[0] ?? "") || /^taux horaire/i.test(l[V.c - 1] ?? "")) continue;
			const u = unite(v);
			if (!u) continue;
			const vals = cles.map((c) => ({
				h: entete(c),
				t: (l[c] ?? "").replace(/\s*(\(\d\)|\[\d+\])/g, "").trim()
			})).filter((x) => x.t && !/€|^\d[\d ]*,\d{2,3}$|^mensuel$/i.test(x.t));
			if (rangs[corps.indexOf(l)] && /^(niveau|classe|groupe|cat[ée]gorie|position)/i.test(groupe)) vals.unshift({
				h: "",
				t: groupe.slice(0, 40)
			});
			if (!vals.length || vals.every((x) => /^(\d+ ans?|apr[èe]s \d+|de \d+ [àa] \d+ ans|total|avant|ancien)/i.test(x.t))) continue;
			const courts = vals.filter((x) => x.t.replace(GENRES, "").length <= 14 && /\d|^[A-Z]{1,3}$|^[IVX]+$/.test(x.t.replace(GENRES, ""))), coef = courts.find((x) => /coef/i.test(x.h + " " + x.t));
			const code = (coef ? [coef] : courts.length ? courts : vals.filter((x) => !/\bans?\b|moins d|anciennet|mois/i.test(x.t)).slice(-1).concat(vals).slice(0, 1)).map((x) => x.t.replace(GENRES, "").trim()).filter((x, i, a) => a.indexOf(x) === i).join("-").slice(0, 40);
			const libelle = vals.map((x) => {
				const g = !GENRES.test(x.t) && x.t.length <= 14 ? NOMS.find(([re]) => re.test(x.h))?.[1] : void 0;
				return g ? `${g} ${x.t}` : x.t;
			}).filter((x, i, a) => a.indexOf(x) === i).join(", ").slice(0, 140);
			const csp = cspDe(vals.map((x) => x.t).join(" ")) ?? cspDe(groupe) ?? (/^E\d/.test(code) && /AM\d|C\d/.test(corps.map((x) => x[0]).join(" ")) ? "Employé" : /^C\d/.test(code) && /AM\d/.test(corps.map((x) => x[0]).join(" ")) ? "Cadre" : void 0) ?? cspDe(entete(V.c)) ?? cspDe(avant.slice(-120)) ?? ctx;
			const cle = `${code}|${csp ?? ""}`, deja = parCode.get(cle);
			if (deja && !(deja.u === u.id && deja.date && dTable > deja.date && dTable <= jour)) continue;
			parCode.set(cle, {
				date: dTable,
				u: u.id,
				l: {
					code,
					libelle,
					csp,
					mensuel: r2(v * u.k)
				}
			});
		}
	}
	if (parCode.size < 3) lireListe(html, UNITES, ctx).forEach((l) => parCode.set(l.code, {
		l,
		date: "",
		u: ""
	}));
	const out = [...parCode.values()].map((x) => x.l).filter((l, i, a) => a.findIndex((x) => x.code === l.code && x.libelle === l.libelle && x.csp === l.csp) === i && !/^1er |\b20[12]\d\b/.test(l.code) && !/€|^\d[\d ]*,\d{2}$|(\d+ \d{3}-){2}|taux horaire|\bprimes?\b|indemnit|\bfeux?\b/i.test(l.code) && !/^\bprimes?\b|indemnit[ée]/i.test(l.libelle));
	return out.length >= 3 && new Set(out.map((l) => l.mensuel)).size > 1 ? out : [];
}
const REGIONS = [
	"Auvergne-Rhône-Alpes",
	"Bourgogne-Franche-Comté",
	"Bretagne",
	"Centre-Val de Loire",
	"Corse",
	"Grand Est",
	"Hauts-de-France",
	"Île-de-France",
	"Normandie",
	"Nouvelle-Aquitaine",
	"Occitanie",
	"Pays de la Loire",
	"Provence-Alpes-Côte d'Azur"
];
const simple = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]+/g, " ").trim();
/** Certaines branches (bâtiment, travaux publics, boulangerie…) négocient leurs minima par région : le titre du texte commence par son nom. */
const regionDuTitre = (t) => {
	const s = simple(t);
	return REGIONS.find((r) => s.startsWith(simple(r)) || r.startsWith("Provence") && /^(paca|provence alpes)/.test(s));
};
const contenu = (n) => n.type === "article" ? String(n.data.content ?? "") : (n.children ?? []).map(contenu).join("\n");
/** Tous les articles, y compris ceux des annexes sans date, du texte le plus récent au plus ancien */
const enProse = (h) => texte(h.replace(/<\/t[dh]>/gi, " | ").replace(/<\/(tr|p|li|div)>|<br\s*\/?>/gi, " "));
function articlesDe(racine) {
	const out = [], voir = (n, t, sections) => {
		if (n.type === "article") {
			const h = String(n.data.content ?? "");
			out.push({
				texte: t.titre,
				date: t.date,
				titre: String(n.data.title ?? ""),
				sections: n.data.sections ?? sections,
				get prose() {
					return enProse(h);
				},
				get tables() {
					return tableauxComplets(h).map((x) => x.lignes);
				}
			});
			return;
		}
		const titre = String(n.data.title ?? "").replace(/\s+/g, " ").trim(), date = String(n.data.date ?? "") || dateDuTitre(titre), ici = date ? {
			titre,
			date
		} : t;
		n.children?.forEach((x) => voir(x, ici, date ? [] : [...sections, titre]));
	};
	voir(racine, {
		titre: "",
		date: ""
	}, []);
	return out.map((a, i) => ({
		a,
		i
	})).sort((x, y) => y.a.date.localeCompare(x.a.date) || x.i - y.i).map((x) => x.a);
}
const lien = (id) => `https://www.legifrance.gouv.fr/conv_coll/id/${String(id ?? "")}`;
/** Cherche, dans une convention, le texte le plus récent sur les salaires et le lit. Un format connu et relu l'emporte sur la lecture générique. */
function extraireGrille(json, idcc, jour = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), region) {
	const racine = JSON.parse(json), f = FORMATS[idcc];
	const tous = [];
	const visite = (n, salaires) => {
		const titre = String(n.data.title ?? "").replace(/\s+/g, " ").trim(), date = dateDuTitre(titre);
		if (n.type === "section" && date && !/apprenti|alternan|professionnalisation|égalité|mayotte|guadeloupe|martinique|guyane|r[ée]union\b|saint-(pierre|martin|barth)|indemnités? (de|kilom)|petits? d[ée]placements?|\bpaniers?\b/i.test(titre)) {
			tous.push({
				titre,
				date,
				noeud: n,
				salaires
			});
			if (salaires) return;
		}
		n.children?.forEach((x) => visite(x, salaires || /^Textes Salaires/i.test(titre)));
	};
	visite(racine, false);
	tous.sort((a, b) => a.date.localeCompare(b.date));
	const parle = (t) => t.salaires ? !/\b(primes?|congés?)\b/i.test(t.titre) || /salaire|r[ée]mun|minima/i.test(t.titre) : /salaires? (minim|hi[ée]rarch)|relatif aux salaires|r[ée]mun[ée]rations? (minim|conventionn)|minima (conventionn|hi[ée]rarch)|grille (de|des) salaires/i.test(t.titre);
	if (CALCULS[idcc]) {
		const lus = /* @__PURE__ */ new Map(), T = [...tous].reverse().map((t) => {
			const h = contenu(t.noeud), l = {
				titre: t.titre,
				date: t.date,
				id: String(t.noeud.data.id ?? ""),
				get prose() {
					const v = enProse(h);
					Object.defineProperty(l, "prose", { value: v });
					return v;
				},
				get tables() {
					const v = tableauxComplets(h).map((x) => x.lignes);
					Object.defineProperty(l, "tables", { value: v });
					return v;
				}
			};
			lus.set(t, l);
			return l;
		});
		let c;
		try {
			c = CALCULS[idcc](outil(T, jour, region, () => articlesDe(racine)));
		} catch {
			c = void 0;
		}
		if (c && c.lignes.length >= 3 && c.lignes.every((l) => l.mensuel > 900 && l.mensuel < 15e3)) return {
			idcc,
			texte: c.sources[0].titre,
			date: c.sources[0].date,
			lignes: c.lignes,
			methode: "calcul",
			formule: c.formule,
			region: c.region,
			regions: c.regions,
			url: lien(c.sources[0].id),
			brut: []
		};
	}
	let retenus = [], lignes = [], regionLue, plusRecent, methode;
	const regionales = /* @__PURE__ */ new Map();
	tous.filter((t) => t.date > `${+jour.slice(0, 4) - 4}` && parle(t)).forEach((t) => {
		const r = regionDuTitre(t.titre);
		if (r) regionales.set(r, t);
	});
	const voulue = region ?? (regionales.size > 3 ? "Île-de-France" : void 0), choisie = voulue && regionales.has(voulue) ? voulue : void 0;
	if (f && (!choisie || choisie === "Île-de-France")) {
		retenus = f.titres.map((m) => tous.filter((t) => m.test(t.titre)).at(-1)).filter((t) => !!t);
		if (retenus.length === f.titres.length) try {
			lignes = f.lire(retenus.map((t) => tableaux(contenu(t.noeud))));
		} catch {
			lignes = [];
		}
		if (lignes.length) {
			methode = "format";
			regionLue = regionDuTitre(retenus[0].titre);
		}
	}
	if (!lignes.length) {
		const nom = String(racine.data.shortTitle ?? racine.data.title ?? ""), limite = (n) => `${+jour.slice(0, 4) - n}${jour.slice(4)}`, candidats = (choisie ? tous.filter((t) => regionDuTitre(t.titre) === choisie) : tous).filter((t) => parle(t) && t.date > limite(12)).reverse();
		for (const t of idcc === "3090" ? [] : candidats) {
			if (plusRecent && t.date < limite(2)) break;
			const l = lireGrilleGenerique(contenu(t.noeud), nom, jour, t.date);
			if (l.length) {
				retenus = [t];
				lignes = l;
				methode = "generique";
				regionLue = regionDuTitre(t.titre);
				break;
			}
			plusRecent ??= t;
		}
		if (!lignes.length) retenus = plusRecent ? [plusRecent] : tous.filter(parle).slice(-1);
	}
	if (!retenus.length) return void 0;
	const recent = retenus.reduce((a, b) => a.date > b.date ? a : b);
	const prose = lignes.length ? "" : contenu(recent.noeud).replace(/<\/(p|li|div|tr)>|<br\s*\/?>/gi, "\n").replace(/<\/t[dh]>/gi, " ; ").split("\n").map(texte).filter((l) => l.length > 3), i0 = prose ? prose.findIndex((l) => /€|euros|valeur du point/i.test(l)) : -1;
	return {
		idcc,
		texte: recent.titre,
		date: recent.date,
		lignes,
		methode,
		region: regionLue,
		regions: regionales.size > 1 ? [...regionales.keys()].sort((a, b) => a.localeCompare(b, "fr")) : void 0,
		plusRecent: lignes.length && plusRecent && plusRecent.date > recent.date ? {
			texte: plusRecent.titre,
			url: lien(plusRecent.noeud.data.id)
		} : void 0,
		extrait: i0 >= 0 ? prose.slice(Math.max(0, i0 - 1), i0 + 8).join("\n").slice(0, 1400) : void 0,
		url: lien(recent.noeud.data.id),
		brut: retenus.flatMap((r) => tableaux(contenu(r.noeud))).filter((l) => l.length > 1 && l.some((c) => montant(c) > 8)).slice(0, 80)
	};
}
// src/data/veilleArticles.ts
/** Articles du Code du travail dont dépendent les contrôles. Clé : numéro ; valeur : règle concernée dans l'application. */
const ARTICLES_SUIVIS = {
	"L5212-1": "Emploi de travailleurs handicapés (20 salariés)",
	"R4228-23": "Emplacement de repas (moins de 50)",
	"L2142-8": "Local syndical (200 salariés)",
	"L4631-1": "Service social du travail (250 salariés)",
	"L1142-11": "Représentation des femmes parmi les dirigeants (1 000)",
	"D4622-14": "Adhésion au service de santé au travail",
	"L3243-2": "Remise du bulletin de paie",
	"D3141-6": "Ordre des départs en congé",
	"L3171-1": "Affichage des horaires",
	"L2312-2": "Pouvoirs du CSE au passage à 50 salariés",
	"L2312-34": "Passage à 300 salariés",
	"L2314-9": "Procès-verbal de carence",
	"L3322-1": "Départ de l’obligation de participation",
	"L1111-2": "Calcul de l’effectif",
	"R4323-55": "Formation des conducteurs d’engins",
	"R4544-11": "Travaux sous tension",
	"R4323-69": "Formation au montage d’échafaudages",
	"R4323-89": "Travail sur cordes",
	"L3251-1": "Interdiction des retenues pour matériel",
	"L6321-2": "Formations obligatoires",
	"R4624-29": "Visite de préreprise",
	"L6315-1": "Entretiens de parcours professionnel et état des lieux",
	"L6323-13": "Abondement correctif du CPF",
	"R6323-3": "Montant de l’abondement correctif (3 000 €)",
	"L1221-10": "Déclaration préalable à l’embauche",
	"R1221-5": "Délai de la DPAE",
	"L1221-13": "Registre unique du personnel",
	"L1221-19": "Durées maximales de la période d’essai",
	"L1221-21": "Renouvellement de l’essai",
	"L1221-22": "Articulation loi et branche sur l’essai",
	"L1221-23": "Essai prévu au contrat",
	"L1221-25": "Délai de prévenance de l’employeur",
	"L1221-26": "Délai de prévenance du salarié",
	"L1242-2": "Cas de recours au CDD",
	"L1242-8-1": "Durée maximale du CDD (18 mois)",
	"L1242-10": "Essai en CDD",
	"L1242-12": "Mentions obligatoires du CDD",
	"L1242-13": "Transmission du CDD sous 2 jours",
	"L1243-8": "Indemnité de fin de contrat (10 %)",
	"L1243-13-1": "Renouvellement du CDD",
	"L1244-3-1": "Délai de carence entre CDD",
	"L1245-1": "Requalification en CDI",
	"L1222-9": "Télétravail",
	"L1222-6": "Modification du contrat pour motif économique",
	"L1152-4": "Prévention du harcèlement moral",
	"L1153-5-1": "Référent harcèlement (250 salariés)",
	"L1226-1": "Maintien de salaire en cas de maladie",
	"D1226-1": "Taux du maintien légal",
	"D1226-2": "Durées du maintien selon l’ancienneté",
	"D1226-3": "Carence du maintien légal",
	"L1225-26": "Rattrapage salarial au retour de maternité",
	"L1225-4": "Protection de la maternité",
	"L1226-9": "Protection pendant un arrêt AT/MP",
	"L1132-1": "Interdiction des discriminations",
	"L1232-2": "Convocation à l’entretien préalable",
	"L1232-4": "Assistance du salarié",
	"L1232-6": "Notification du licenciement",
	"R1232-1": "Contenu de la convocation",
	"R1232-13": "Précision des motifs",
	"R1231-1": "Report des délais au jour ouvrable",
	"L1234-1": "Préavis légal",
	"L1234-9": "Droit à l’indemnité de licenciement",
	"R1234-2": "Montant de l’indemnité légale",
	"R1234-4": "Salaire de référence",
	"L1234-19": "Certificat de travail",
	"D1234-6": "Contenu du certificat de travail",
	"L1234-20": "Solde de tout compte",
	"R1234-9": "Attestation France Travail",
	"L1235-3": "Barème d’indemnités prud’homales",
	"L1237-1-1": "Présomption de démission",
	"R1237-13": "Délai de 15 jours de la mise en demeure",
	"L1237-11": "Rupture conventionnelle",
	"L1237-12": "Entretiens et assistance",
	"L1237-13": "Rétractation de 15 jours",
	"L1237-14": "Homologation de 15 jours ouvrables",
	"L1237-15": "Salariés protégés",
	"L1237-5": "Mise à la retraite",
	"L1331-1": "Définition de la sanction",
	"L1331-2": "Interdiction des sanctions pécuniaires",
	"L1332-1": "Information écrite des griefs",
	"L1332-2": "Délais de notification de la sanction",
	"L1332-4": "Prescription des faits (2 mois)",
	"L3245-1": "Prescription d’une demande de salaire",
	"L1332-5": "Oubli des sanctions de plus de 3 ans",
	"R1332-1": "Convocation disciplinaire",
	"R1332-2": "Notification de la sanction",
	"R1332-3": "Computation du délai d’un mois",
	"L1311-2": "Règlement intérieur (50 salariés)",
	"L1142-8": "Publication de l’Index",
	"D1142-2": "Indicateurs de l’Index (plus de 250)",
	"D1142-2-1": "Indicateurs de l’Index (50 à 250)",
	"D1142-3": "Barème de l’Index",
	"D1142-4": "Date de publication (1er mars)",
	"L1142-9": "Mesures correctives sous 75 points",
	"L1142-9-1": "Objectifs de progression",
	"L1142-10": "Pénalité de 1 %",
	"L3221-2": "Égalité de rémunération",
	"L2242-1": "Négociations obligatoires",
	"L2242-13": "Périodicité supplétive des négociations",
	"L2242-20": "GEPP (300 salariés)",
	"L2311-2": "Mise en place du CSE (11 salariés)",
	"L2312-18": "BDESE",
	"L2312-28": "Bilan social (300 salariés)",
	"L2315-27": "Réunions santé-sécurité du CSE",
	"L2315-28": "Fréquence des réunions du CSE",
	"R2312-8": "Contenu de la BDESE (moins de 300)",
	"R2312-9": "Contenu de la BDESE (300 et plus)",
	"L3121-58": "Salariés éligibles au forfait jours",
	"L3121-60": "Suivi de la charge de travail",
	"L3121-64": "Plafond de 218 jours",
	"L3121-65": "Suivi à défaut d’accord",
	"L3123-6": "Mentions du contrat à temps partiel",
	"L3123-7": "Durée minimale et dérogations",
	"L3123-27": "Durée minimale de 24 heures",
	"L3123-28": "Plafond des heures complémentaires",
	"L3231-2": "SMIC",
	"D3231-6": "Champ du SMIC",
	"L3322-2": "Participation (50 salariés)",
	"L4121-3-1": "DUERP",
	"R4121-2": "Mise à jour annuelle du DUERP",
	"R4624-10": "Visite d’information sous 3 mois",
	"R4624-16": "Visite périodique (5 ans)",
	"R4624-17": "Suivi adapté (3 ans)",
	"R4624-28": "Suivi renforcé (4 ans et visite à 2 ans)",
	"R4624-31": "Visite de reprise",
	"L4624-2-2": "Visite de mi-carrière",
	"L5212-2": "Obligation d’emploi de 6 %",
	"L5212-13": "Bénéficiaires de l’obligation d’emploi",
	"D5212-3": "Décompte des bénéficiaires",
	"D5212-20": "Calcul de la contribution AGEFIPH",
	"D5212-21": "Contribution majorée (1 500 SMIC)",
	"D1221-23": "Mentions du registre du personnel",
	"D3141-5": "Information sur la période de congés",
	"D3171-16": "Conservation des décomptes d’heures",
	"D3171-2": "Affichage de l’horaire collectif",
	"D3171-8": "Décompte individuel du temps de travail",
	"D4161-1": "Définition des facteurs de risques",
	"D4162-1": "Seuils de négociation : 25 % d’exposés, sinistralité de 0,25",
	"D4162-2": "Contenu de l’accord de prévention",
	"D4163-2": "Seuils du compte professionnel de prévention",
	"D4163-5": "Appréciation des seuils, nuits en équipes alternantes",
	"D4711-1": "Affichages obligatoires",
	"D4711-3": "Conservation des rapports de vérification et des déclarations d’accident",
	"D8222-5": "Vérifications des sous-traitants",
	"D8254-2": "Salariés étrangers des sous-traitants",
	"L1153-5": "Prévention du harcèlement sexuel",
	"L1221-5-1": "Informations écrites à l’embauche",
	"L1222-4": "Information sur les dispositifs de contrôle",
	"L1225-9": "Grossesse et travail de nuit",
	"L1226-2": "Reclassement après inaptitude",
	"L1251-43": "Contrat de mise à disposition",
	"L1262-4-1": "Vérifications sur les salariés détachés",
	"L1321-4": "Adoption du règlement intérieur",
	"L1321-1": "Contenu du règlement intérieur",
	"L1321-2": "Rappels obligatoires du règlement intérieur",
	"L1321-3": "Clauses interdites du règlement intérieur",
	"L1321-5": "Notes de service",
	"R1321-1": "Diffusion du règlement intérieur",
	"R1321-4": "Envoi à l’inspection du travail",
	"L1332-3": "Mise à pied conservatoire",
	"L1152-5": "Sanction du harcèlement moral",
	"L1153-6": "Sanction du harcèlement sexuel",
	"L1222-1": "Bonne foi contractuelle",
	"L4122-1": "Obligation de sécurité du salarié",
	"R4228-20": "Alcool sur le lieu de travail",
	"R4228-21": "Ivresse sur le lieu de travail",
	"L1251-26": "Rupture du contrat de mission",
	"L1251-11": "Mission d’intérim sans terme précis",
	"L1251-5": "Interdiction de pourvoir durablement un emploi permanent",
	"L1251-6": "Cas de recours à l’intérim",
	"L1251-12-1": "Durée maximale d’une mission d’intérim",
	"L1251-35-1": "Renouvellement d’une mission d’intérim",
	"L1251-36-1": "Calcul de la carence entre deux missions",
	"L1251-37-1": "Missions sans délai de carence",
	"L1251-32": "Indemnité de fin de mission",
	"L1251-40": "Requalification d’une mission en CDI",
	"R1221-26": "Conservation du registre du personnel",
	"L1471-1": "Prescription des actions sur le contrat de travail",
	"L2242-8": "Pénalité sans accord d’égalité professionnelle",
	"L2262-5": "Information sur la convention applicable",
	"L2312-22": "Consultations annuelles du CSE",
	"L2315-18": "Formation santé et sécurité des élus",
	"L2315-36": "Commission santé et sécurité (300 salariés)",
	"L2315-61": "Subvention du CSE",
	"L3121-11": "Astreintes",
	"L3121-16": "Pause de vingt minutes",
	"L3121-18": "Durée quotidienne de 10 heures",
	"L3121-20": "Durée hebdomadaire de 48 heures",
	"L3121-22": "Moyenne de 44 heures sur douze semaines",
	"L3121-30": "Contingent d’heures supplémentaires",
	"L3122-1": "Recours exceptionnel au travail de nuit",
	"L3122-2": "Période de travail de nuit",
	"L3122-5": "Définition du travailleur de nuit",
	"L3122-6": "Durée quotidienne de nuit (8 heures)",
	"L3122-7": "Moyenne de 40 heures de nuit",
	"L3122-8": "Contreparties au travail de nuit",
	"L3122-10": "Consultation du médecin du travail",
	"L3122-13": "Priorité pour un poste de jour",
	"L3122-15": "Accord sur le travail de nuit",
	"L3122-20": "Période de nuit à défaut d’accord",
	"L3122-23": "Seuil de 270 heures de nuit",
	"L3131-1": "Repos quotidien de 11 heures",
	"L3132-1": "Six jours de travail au plus par semaine",
	"L3132-3": "Repos dominical",
	"L3141-19-3": "Information sur les congés après un arrêt",
	"L3163-2": "Interdiction du travail de nuit des mineurs",
	"L4121-1": "Obligation de prévention",
	"L4121-3": "Évaluation des risques",
	"L4141-2": "Formation à la sécurité",
	"L4153-9": "Travaux interdits aux mineurs",
	"L4154-2": "Formation renforcée des intérimaires et CDD",
	"L4161-1": "Facteurs de risques professionnels",
	"L4162-1": "Négociation sur la prévention de la pénibilité",
	"L4163-1": "Déclaration des expositions",
	"L4532-9": "Plan particulier de sécurité des chantiers",
	"L4622-6": "Service de prévention et de santé au travail",
	"L4644-1": "Salarié compétent en prévention",
	"L5213-6-1": "Référent handicap (250 salariés)",
	"L5221-8": "Vérification du titre de travail",
	"L6223-5": "Maître d’apprentissage",
	"R2262-3": "Avis sur les conventions applicables",
	"R3243-1": "Mentions du bulletin de paie",
	"R4121-1": "Contenu du document unique",
	"R4121-1-1": "Annexe du document unique sur les expositions",
	"R4163-8": "Date de déclaration des expositions",
	"R4163-9": "Points du compte de prévention",
	"R4163-11": "Utilisation des points",
	"R4224-15": "Secouristes",
	"R4227-39": "Exercices incendie",
	"R4228-1": "Installations sanitaires",
	"R4228-22": "Local de restauration (50 salariés)",
	"R4323-23": "Vérifications périodiques des équipements",
	"R4323-56": "Autorisation de conduite",
	"R4323-95": "Équipements de protection individuelle",
	"R4412-38": "Information sur les produits chimiques",
	"R4412-93-1": "Liste des exposés aux agents CMR",
	"R4433-1": "Évaluation du bruit",
	"R4463-2": "Risque de chaleur intense",
	"R4512-7": "Plan de prévention",
	"R4515-4": "Protocole de chargement",
	"R4541-8": "Manutentions manuelles",
	"R4542-3": "Postes sur écran",
	"R4544-9": "Habilitation électrique",
	"R4544-10": "Délivrance de l’habilitation électrique",
	"R4624-18": "Visite avant l’affectation de nuit",
	"R4624-23": "Postes à risques particuliers",
	"R4624-46": "Fiche d’entreprise",
	"L6331-1": "Contribution formation (moins de 11)",
	"L6331-3": "Contribution formation (11 et plus)",
	"L1226-2-1": "Licenciement pour inaptitude non professionnelle",
	"L1233-16": "Lettre de licenciement économique",
	"L1233-15": "Délai d’envoi du licenciement économique",
	"L1233-8": "Procédure de moins de dix licenciements",
	"L1226-4": "Reprise du salaire un mois après l’inaptitude",
	"L1226-14": "Indemnité spéciale d’inaptitude professionnelle",
	"R2314-1": "Nombre d’élus et heures de délégation",
	"L2314-1": "Composition du CSE",
	"L2314-4": "Information du personnel sur les élections",
	"L2314-5": "Invitation des syndicats aux élections",
	"L2314-10": "Élections partielles",
	"L2314-33": "Durée du mandat des élus",
	"L2315-21": "Réception mensuelle des élus",
	"L2315-22": "Réponses écrites aux élus",
	"L2315-29": "Ordre du jour du CSE",
	"L2315-30": "Délai d’envoi de l’ordre du jour",
	"L2315-32": "Vote du CSE",
	"L2315-34": "Procès-verbal du CSE",
	"D2315-26": "Délai du procès-verbal du CSE",
	"R2315-5": "Report des heures de délégation",
	"R2312-6": "Délai d’avis du CSE",
	"L2312-24": "Consultation sur les orientations stratégiques",
	"L2312-25": "Consultation économique et financière",
	"L2312-27": "Bilan santé et sécurité au CSE",
	"L2312-8": "Consultations ponctuelles du CSE",
	"L2312-13": "Enquêtes du CSE après un accident",
	"L2312-59": "Droit d’alerte pour atteinte aux personnes",
	"L3141-16": "Ordre des départs en congé",
	"R4121-4": "Conservation du document unique",
	"R4121-5": "Accident mortel : prévenir l’inspection",
	"L4121-2": "Principes généraux de prévention",
	"L1152-2": "Protection de ceux qui signalent un harcèlement",
	"L1221-20": "Rôle de la période d’essai",
	"L1244-2": "Reconduction des contrats saisonniers",
	"L1243-10": "Cas sans indemnité de fin de contrat",
	"L5331-3": "Offre d’emploi trompeuse",
	"L1221-8": "Information du candidat sur les méthodes de recrutement",
	"L1221-9": "Collecte d’informations sur un candidat",
	"L1131-2": "Formation des recruteurs à la non-discrimination",
	"L2312-38": "Information du CSE sur le recrutement et le contrôle",
	"L1233-45": "Priorité de réembauche",
	"L3123-3": "Priorité pour changer de durée du travail",
	"L1242-17": "Information des CDD sur les CDI à pourvoir",
	"L1243-11-1": "Refus d’un CDI après un CDD",
	"R1251-3-1": "Refus d’un CDI après une mission",
	"R4141-3": "Contenu de la formation à la sécurité",
	"R4141-20": "Délai de la formation à la conduite en cas d’accident",
	"R4141-3-1": "Information des salariés sur les risques",
	"R4141-5": "Formation à la sécurité : langue et temps de travail",
	"L1222-2": "Informations demandées à un salarié",
	"L8113-4": "Documents à présenter à l’inspection du travail",
	"L2242-17": "Négociation sur la qualité de vie et la déconnexion",
	"L2281-1": "Droit d’expression des salariés",
	"L1222-3": "Information sur les méthodes d’évaluation",
	"L2222-4": "Durée des accords collectifs",
	"L2262-6": "Information annuelle sur les changements de convention",
	"L1132-3": "Protection des témoins de discrimination",
	"L2141-5": "Discrimination syndicale",
	"L2312-26": "Consultation du CSE sur la politique sociale",
	"D4132-1": "Registre des dangers graves et imminents",
	"D1221-24": "Copie des titres de travail au registre",
	"D2231-4": "Dépôt des accords d’entreprise",
	"D6222-26": "Salaire minimum des apprentis",
	"L1221-1": "Forme du contrat de travail",
	"L1221-6": "Questions posées aux candidats",
	"L1225-46-2": "Congé supplémentaire de naissance",
	"L1226-8": "Retour après un accident du travail",
	"L1233-5": "Critères d’ordre des licenciements",
	"L1251-18": "Rémunération de l’intérimaire",
	"L1251-36": "Délai de carence entre deux missions",
	"L2315-7": "Heures de délégation",
	"L2411-1": "Salariés protégés",
	"L3121-36": "Majoration des heures supplémentaires",
	"L3121-55": "Convention individuelle de forfait",
	"L3123-31": "Délai de changement d’horaire à temps partiel",
	"L3133-7": "Journée de solidarité",
	"L3141-24": "Indemnité de congés payés",
	"L3141-28": "Congés payés non pris au départ",
	"L3141-3": "Acquisition des congés payés",
	"L3141-5-1": "Congés acquis pendant la maladie",
	"L3142-4": "Congés pour événements familiaux",
	"L3242-1": "Paiement mensuel du salaire",
	"L3243-4": "Conservation des bulletins",
	"L3252-2": "Saisies sur salaire",
	"L3261-2": "Prise en charge des transports",
	"L4141-5": "Passeport de prévention",
	"L5213-6": "Aménagements pour les travailleurs handicapés",
	"L6321-1": "Adaptation au poste et formation",
	"R1221-34": "Informations remises à l’embauche",
	"R2262-1": "Information sur les accords applicables"
};
/** Questions du Code du travail numérique embarquées hors connexion (les autres arrivent avec la mise à jour). */
const FICHES_EMBARQUEES = [
	3,
	4,
	7,
	8,
	10,
	11,
	12,
	13,
	14,
	20,
	23,
	35,
	36,
	45,
	50
];
// scripts/maj-referentiel.ts
/** npm run maj-legale : régénère les données légales embarquées depuis la base KALI de la DILA (Légifrance), LEGI et le Code du travail numérique. */
/** Dans le dépôt public des conventions, ce programme tourne seul : il ne lit et n'écrit que les textes officiels. */
const DEPOT = process.env.DEPOT_CONVENTIONS === "1", racine = DEPOT ? pathToFileURL(`${process.cwd()}/`) : new URL("../", import.meta.url), donnees = (nom) => new URL(`${DEPOT ? "donnees" : "src/data/generated"}/${nom}.json`, racine);
const sortie = (nom, d) => {
	if (!DEPOT || nom === "catalogue") writeFileSync(donnees(nom), JSON.stringify(d) + "\n");
};
const lireJson = (nom, defaut) => {
	try {
		return JSON.parse(readFileSync(donnees(nom), "utf8"));
	} catch {
		return defaut;
	}
};
const jour = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), nums = new Set(Object.keys(ARTICLES_SUIVIS)), dossier = new URL("maj/", racine);
mkdirSync(dossier, { recursive: true });
const lireMaj = (f) => {
	try {
		return JSON.parse(readFileSync(new URL(f, dossier), "utf8"));
	} catch {
		return;
	}
};
/** Ce que l'humain doit savoir : le dépôt en fait un message GitHub, envoyé par courriel à son propriétaire */
const alertes = [], alerter = () => {
	const u = new URL("alerte.md", racine);
	if (alertes.length) writeFileSync(u, `${alertes.join("\n\n")}\n`);
	else rmSync(u, { force: true });
}, prevenir = (t) => {
	alertes.push(t);
	console.warn(t);
};
process.on("uncaughtException", (e) => {
	prevenir(`**La lecture de Légifrance a échoué le ${jour.split("-").reverse().join("/")}.** Rien n'a été remplacé : les données de la veille restent en ligne.\n\n> ${e.message}`);
	alerter();
	console.error(e);
	process.exit(1);
});
/** SMIC : la série ouverte, sinon la dernière connue */
const lireSmic = () => serieSmic().then((x) => x.length ? x : droitAvant?.smic ?? [], () => droitAvant?.smic ?? []);
const ancienCat = lireJson("catalogue", []), appoint = (p) => versionPaquet(p).catch((e) => {
	if (!DEPOT) throw e;
	console.warn(`${p} : ${e.message}`);
});
const [legi, kali, cdtn] = await Promise.all([
	appoint("legi"),
	appoint("kali"),
	appoint("cdtn")
]);
const droitAvant = lireMaj("droit.json"), connus = droitAvant?.articles ?? lireJson("articles", {});
let articles = {};
try {
	if (!legi) throw new Error("source absente");
	const j = (await lirePaquet(legi.archive, (c) => c === CODE_TRAVAIL)).get(CODE_TRAVAIL);
	if (!j) throw new Error("fichier absent");
	articles = extraireArticles(j, nums);
	if (Object.values(articles).filter((a) => a.texte.length > 30).length < nums.size * .8) throw new Error("format inattendu");
} catch (e) {
	prevenir(`Code du travail : les données ouvertes n'ont pas pu être lues (${e.message}). Articles relus sur code.travail.gouv.fr.`);
	articles = {};
	const L = [...nums];
	for (let i = 0; i < L.length; i += 6) await Promise.all(L.slice(i, i + 6).map(async (n) => {
		const a = articleCdtn(n, await fetch(urlCdtnArticle(n)).then((q) => q.ok ? q.text() : "", () => ""), connus[n]);
		if (a) articles[n] = a;
	}));
	if (Object.keys(articles).length < nums.size * .8) {
		if (!Object.keys(connus).length) throw new Error("Code du travail illisible aux deux adresses");
		prevenir("Code du travail : la seconde adresse ne répond pas non plus. Les articles de la dernière lecture sont gardés.");
		articles = connus;
	}
}
const absents = [...nums].filter((n) => !articles[n]);
if (absents.length) console.warn("Articles introuvables :", absents.join(", "));
sortie("articles", articles);
const doutes = lireDroit(articles, {
	corrections: lireMaj("corrections.json") ?? {},
	jour
}).filter((e) => e.source === "doute");
for (const e of doutes) prevenir(`**Règle de calcul à corriger : ${REGLES[e.id].nom}** (article ${REGLES[e.id].art}). Le texte a changé et le chiffre n'a pas pu être relu. Les applications gardent « ${ecrireValeur(e.id, e.valeur)} » et préviennent leurs utilisateurs.\n\nPour diffuser la bonne valeur, ajoutez cette ligne dans \`maj/corrections.json\` :\n\n\`\`\`json\n"${e.id}": { "valeur": ${JSON.stringify(e.valeur)}, "des": "${jour}", "motif": "référence du texte" }\n\`\`\`\n\nTexte : ${urlCdtnArticle(REGLES[e.id].art)}`);
const enDirect = !kali ? new Set(ancienCat.filter((c) => c.texte).map((c) => c.id)) : new Set([...await lirePaquet(kali.archive, (c) => /\/KALICONT\d+\.json$/.test(c))].filter(([, j]) => /"content"/.test(j)).map(([c]) => c.match(/KALICONT\d+/)[0]));
const contrib = cdtn && (await lirePaquet(cdtn.archive, (c) => c === "package/data/contributions.json")).get("package/data/contributions.json");
const avecFiches = !contrib ? new Set(ancienCat.filter((c) => c.fiches).map((c) => c.idcc)) : new Set(JSON.parse(contrib).flatMap((q) => (q.answers.conventions ?? []).map((c) => String(+c.idcc))));
const ancien = new Map(lireJson("catalogue", []).map((c) => [c.idcc, c])), lectures = lireJson("lectures", {});
const enVigueur = (e) => /^VIGUEUR|^MODIFIE$/.test(e), vif = (e) => /^VIGUEUR/.test(e);
const base = await lireKali((c, t) => new Set(c.filter((x) => enVigueur(x.etat)).flatMap((x) => x.textes.filter((y) => vif(t.get(y.id)?.etat ?? "")).map((y) => y.id))), lireJson("temoins", []));
if (base.appris.length) prevenir(`**Légifrance a changé le format de ses fichiers.** Le programme l'a réappris seul et la lecture a réussi. Rien à faire.\n\n${base.appris.map((x) => `- ${x}`).join("\n")}`);
reglerPlafonds(await seriePmss());
const catalogue = [], grilles = {}, extraits = {}, retenues = {}, perimees = [];
const leger = (x) => ({
	...x,
	brut: x.lignes.length ? [] : x.brut.slice(0, 40),
	extrait: x.extrait || void 0
});
const nomCourt = (t) => {
	const n = t.replace(/\s+/g, " ").replace(/^Convention collective (nationale|régionale|de branche)?\s*(de travail )?(du |de la |de l['’]|des |de |concernant |relative aux? )?/i, "").replace(/ du \d.*$| du 1er .*$/, "");
	return n[0].toUpperCase() + n.slice(1, 110);
};
/** Demain n'est pas aujourd'hui : une grille déjà signée pour le mois prochain est embarquée avec sa date d'effet. */
const mois = (n) => {
	const d = /* @__PURE__ */ new Date(`${jour.slice(0, 7)}-01T12:00:00Z`);
	d.setUTCMonth(d.getUTCMonth() + n);
	return d.toISOString().slice(0, 10);
};
const avecSuite = (lire) => {
	const g = lire(jour);
	if (!g?.lignes.length) return g;
	for (const n of [
		1,
		2,
		3,
		4
	]) {
		const s = lire(mois(n));
		if (s?.lignes.length && JSON.stringify(s.lignes) !== JSON.stringify(g.lignes)) return {
			...g,
			suivante: {
				des: mois(n),
				texte: s.texte,
				date: s.date,
				lignes: s.lignes,
				formule: s.formule,
				url: s.url
			}
		};
	}
	return g;
};
for (const c of base.conteneurs) {
	if (!/^\d+$/.test(c.idcc)) continue;
	const v = enVigueur(c.etat), remplacee = SUCCESSEURS[c.idcc], avant = ancien.get(c.idcc);
	if (!v && !avant) continue;
	const textes = c.textes.flatMap((t) => {
		const x = base.textes.get(t.id);
		return x ? [{
			...t,
			titre: x.titre,
			etat: x.etat,
			date: x.date,
			articles: base.articles.get(t.id) ?? []
		}] : [];
	}), lisible = v && textes.some((t) => t.articles.length);
	catalogue.push({
		idcc: c.idcc,
		nom: NOMS$1[c.idcc] ?? avant?.nom ?? nomCourt(c.titre),
		id: c.id,
		texte: enDirect.has(c.id) && !remplacee || void 0,
		fiches: avecFiches.has(c.idcc) && !remplacee || void 0,
		remplacee,
		close: !v && !remplacee || void 0
	});
	if (!lisible || remplacee) continue;
	const groupes = /* @__PURE__ */ new Map();
	for (const t of textes) if (vif(t.etat)) {
		if (!groupes.has(t.groupe)) groupes.set(t.groupe, []);
		groupes.get(t.groupe).push({
			type: "section",
			data: {
				title: t.titre,
				id: t.id,
				date: t.date
			},
			children: t.articles.filter((a) => vif(a.etat)).map((a) => ({
				type: "article",
				data: {
					content: a.html,
					title: a.titre,
					sections: a.sections
				}
			}))
		});
	}
	const arbre = JSON.stringify({
		type: "agreement",
		data: { title: c.titre },
		children: [...groupes].map(([title, children]) => ({
			type: "section",
			data: { title },
			children
		}))
	});
	const x = sansDenonciation(extraireArticles$1(textes));
	if (x.length) extraits[c.idcc] = x.filter((f) => !avecFiches.has(c.idcc) || f.index > 900 || f.index === 45 || f.index === 50).map((f) => ({
		index: f.index,
		titre: f.titre,
		ccn: f.ccn,
		url: f.url,
		origine: f.origine
	}));
	const l = lectures[c.idcc];
	if (l && !avecFiches.has(c.idcc)) {
		if (l.empreinte === empreinte(extraireArticles$1(textes, 2600))) retenues[c.idcc] = l;
		else {
			retenues[c.idcc] = {
				...l,
				perimee: true
			};
			perimees.push(c.idcc);
		}
	}
	const g = avecSuite((j) => extraireGrille(arbre, c.idcc, j));
	if (!g) continue;
	grilles[c.idcc] = leger(g);
	for (const r of g.regions ?? []) {
		const y = avecSuite((j) => extraireGrille(arbre, c.idcc, j, r));
		if (y?.lignes.length && y.region === r) grilles[`${c.idcc}|${r}`] = leger({
			...y,
			regions: void 0
		});
	}
	if (g.regions) grilles[c.idcc].regions = g.regions.filter((r) => grilles[`${c.idcc}|${r}`]);
}
catalogue.sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
for (const i of Object.keys(FORMATS)) if (!grilles[i]?.lignes.length) console.warn("Format à revoir :", i);
if (perimees.length) console.warn("Essai et préavis à relire, articles modifiés :", perimees.join(", "));
const actives = catalogue.filter((c) => !c.close && !c.remplacee);
if (actives.length < 250 || Object.values(grilles).filter((g) => g.lignes.length).length < 180) throw new Error("Lecture des conventions anormalement pauvre : données précédentes conservées");
sortie("catalogue", catalogue);
if (!DEPOT) {
	const fiches = Object.fromEntries(["0", ...catalogue.filter((c) => c.fiches).map((c) => c.idcc)].map((i) => [i, extraireFiches(contrib, i, FICHES_EMBARQUEES).map((f) => i === "0" ? f : {
		index: f.index,
		ccn: f.ccn,
		url: f.url
	})]));
	sortie("conventions", { gz: Buffer.from(gzipSync(strToU8(JSON.stringify({
		grilles,
		extraits,
		lectures: retenues,
		fiches
	})), {
		level: 9,
		mtime: 0
	})).toString("base64") });
}
const ids = new Set(actives.map((c) => `${c.idcc}.json`)), changees = [], etat = lireMaj("etat.json"), suspects = [], smicB = (await lireSmic()).filter((x) => x.date <= jour).at(-1).valeur * 151.67;
const fond = (o) => JSON.stringify({
	...o,
	genereLe: "",
	base: ""
}), aEcrire = [];
for (const c of actives) {
	const neuf = JSON.parse(JSON.stringify({
		idcc: c.idcc,
		genereLe: jour,
		base: base.archive,
		grilles: Object.fromEntries(Object.entries(grilles).filter(([k]) => k.split("|")[0] === c.idcc)),
		extraits: extraits[c.idcc] ?? [],
		lecture: retenues[c.idcc]
	})), avant = lireMaj(`${c.idcc}.json`), g = garder(avant, neuf, c.nom, jour, smicB, etat?.suspects ?? []);
	suspects.push(...g.suspects);
	if (avant && fond(avant) === fond(g.d)) continue;
	aEcrire.push([c.idcc, JSON.stringify(g.d)]);
	changees.push({
		idcc: c.idcc,
		nom: c.nom
	});
}
if (panneGenerale(suspects.length, actives.length)) throw new Error(`${suspects.length} conventions lues de façon anormale le même jour : le format a sans doute changé (${suspects.slice(0, 5).map((x) => `${x.nom} : ${x.raison}`).join(" ; ")})`);
const neufs = suspects.filter((x) => !etat?.suspects?.some((y) => y.empreinte === x.empreinte));
if (neufs.length) prevenir(`**${neufs.length} convention${neufs.length > 1 ? "s" : ""} à regarder.** La nouvelle lecture paraît anormale, l'ancienne est gardée. Si rien ne change en sept jours, elle sera acceptée.\n\n${neufs.map((x) => `- IDCC ${x.idcc}, ${x.nom} : ${x.raison}`).join("\n")}`);
for (const [i, t] of aEcrire) writeFileSync(new URL(`${i}.json`, dossier), t);
for (const f of readdirSync(dossier)) if (/^\d+\.json$/.test(f) && !ids.has(f)) rmSync(new URL(f, dossier));
writeFileSync(donnees("temoins"), JSON.stringify(base.temoins) + "\n");
writeFileSync(new URL("etat.json", dossier), JSON.stringify({
	verifieLe: jour,
	base: base.archive,
	source: "DILA, https://echanges.dila.gouv.fr/OPENDATA/KALI/",
	fichiers: base.fichiers,
	conventions: actives.length,
	changees,
	suspects
}, null, 1) + "\n");
console.log(changees.length, "conventions modifiées depuis la dernière lecture");
console.log(catalogue.length, "conventions,", actives.length, "en vigueur ;", actives.filter((c) => grilles[c.idcc]?.lignes.length).length, "grilles de salaires ;", actives.filter((c) => extraits[c.idcc]?.length || c.fiches).length, "avec règles officielles ;", Object.keys(retenues).length, "durées lues ; base du", base.archive);
const serieS = await lireSmic(), serieP = await seriePmss().then((x) => x.length ? x : droitAvant?.pmss ?? [], () => droitAvant?.pmss ?? []), smic = serieS.filter((x) => x.date <= jour).at(-1), pmss = serieP.filter((x) => x.date <= jour).at(-1);
writeFileSync(new URL("droit.json", dossier), JSON.stringify({
	verifieLe: jour,
	suivis: [...nums],
	articles,
	smic: serieS.slice(-4),
	pmss: serieP.slice(-4)
}) + "\n");
if (!existsSync(new URL("corrections.json", dossier))) writeFileSync(new URL("corrections.json", dossier), "{}\n");
sortie("versions", {
	genereLe: jour,
	legi: legi?.version,
	kali: kali?.version,
	dila: base.archive,
	cdtn: cdtn?.version,
	smic,
	pmss
});
alerter();
console.log(Object.keys(articles).length, "articles ;", IDS.filter((i) => !("hors" in REGLES[i])).length - doutes.length, "règles de calcul relues sur", IDS.filter((i) => !("hors" in REGLES[i])).length, "; SMIC", smic, "; PMSS", pmss);
export {};
