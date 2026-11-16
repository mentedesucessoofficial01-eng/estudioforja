"""Gera os SVGs oficiais da marca Estúdio Forja (símbolo F, logo horizontal, favicon).

Geometria medida em pixels nos arquivos de /marca:
- simbolo-f.jpg (1254x1254): F e faísca, todos os cortes a 45°.
- logo-horizontal.jpg (1600x533): posição e tamanho de ESTÚDIO e FORJA.

As letras são convertidas em contornos, a partir das fontes originais
(Bebas Neue e Montserrat), para a logo não depender de fonte carregada.

Uso: python -I tools/gerar-marca.py <pasta-com-ttf> <pasta-de-saida>
A pasta de TTF precisa ter BebasNeue.ttf e Montserrat-<Peso>.ttf.
"""
import struct
import sys
from pathlib import Path

AÇO_CLARO = "#A7B1BC"
BRASA = "#FF5E1A"
BRANCO = "#FFFFFF"
FUNDO = "#0F141A"

# ---------- símbolo (coordenadas do arquivo simbolo-f.jpg) ----------
F_POLY = [
    (427, 401.5), (902, 401.5), (795.5, 508), (488.5, 508),
    (488.5, 572.5), (833, 572.5), (727, 678.5), (488.5, 678.5),
    (488.5, 775.5), (367, 897), (367, 461.5),
]
FAISCA = [(988, 302), (872, 390), (913, 392), (910, 432)]


def poly_d(pts, sx=1.0, ox=0.0, oy=0.0, x0=0.0, y0=0.0):
    out = []
    for i, (x, y) in enumerate(pts):
        X = ox + (x - x0) * sx
        Y = oy + (y - y0) * sx
        out.append(("M" if i == 0 else "L") + f"{X:.2f} {Y:.2f}")
    return "".join(out) + "Z"


# ---------- leitor mínimo de TrueType ----------
class TTF:
    def __init__(self, path):
        self.b = Path(path).read_bytes()
        n = struct.unpack(">H", self.b[4:6])[0]
        self.t = {}
        for i in range(n):
            tag, _, off, ln = struct.unpack(">4sIII", self.b[12 + 16 * i: 28 + 16 * i])
            self.t[tag.decode()] = (off, ln)
        h = self.t["head"][0]
        self.upm = struct.unpack(">H", self.b[h + 18:h + 20])[0]
        self.loc_fmt = struct.unpack(">h", self.b[h + 50:h + 52])[0]
        self._cmap()

    def _cmap(self):
        off = self.t["cmap"][0]
        n = struct.unpack(">H", self.b[off + 2:off + 4])[0]
        self.map = {}
        for i in range(n):
            pid, eid, sub = struct.unpack(">HHI", self.b[off + 4 + 8 * i: off + 12 + 8 * i])
            so = off + sub
            if struct.unpack(">H", self.b[so:so + 2])[0] == 4 and pid in (0, 3):
                seg = struct.unpack(">H", self.b[so + 6:so + 8])[0] // 2
                ends = struct.unpack(f">{seg}H", self.b[so + 14:so + 14 + 2 * seg])
                p = so + 16 + 2 * seg
                starts = struct.unpack(f">{seg}H", self.b[p:p + 2 * seg]); p += 2 * seg
                deltas = struct.unpack(f">{seg}h", self.b[p:p + 2 * seg]); p += 2 * seg
                ro_pos = p
                ros = struct.unpack(f">{seg}H", self.b[p:p + 2 * seg])
                for s in range(seg):
                    for c in range(starts[s], ends[s] + 1):
                        if c == 0xFFFF:
                            continue
                        if ros[s] == 0:
                            g = (c + deltas[s]) & 0xFFFF
                        else:
                            a = ro_pos + 2 * s + ros[s] + 2 * (c - starts[s])
                            g = struct.unpack(">H", self.b[a:a + 2])[0]
                            if g:
                                g = (g + deltas[s]) & 0xFFFF
                        self.map.setdefault(c, g)
                return

    def _loca(self, g):
        o = self.t["loca"][0]
        if self.loc_fmt == 0:
            a, b = struct.unpack(">HH", self.b[o + 2 * g:o + 2 * g + 4])
            return a * 2, b * 2
        return struct.unpack(">II", self.b[o + 4 * g:o + 4 * g + 8])

    def contours(self, g, dx=0.0, dy=0.0):
        a, b = self._loca(g)
        if a == b:
            return []
        o = self.t["glyf"][0] + a
        nc = struct.unpack(">h", self.b[o:o + 2])[0]
        if nc < 0:  # composta
            res, p = [], o + 10
            while True:
                flags, gi = struct.unpack(">HH", self.b[p:p + 4]); p += 4
                if flags & 1:
                    x, y = struct.unpack(">hh", self.b[p:p + 4]); p += 4
                else:
                    x, y = struct.unpack(">bb", self.b[p:p + 2]); p += 2
                if flags & 8: p += 2
                elif flags & 0x40: p += 4
                elif flags & 0x80: p += 8
                res += self.contours(gi, dx + x, dy + y)
                if not flags & 0x20:
                    return res
        ends = struct.unpack(f">{nc}H", self.b[o + 10:o + 10 + 2 * nc])
        npts = ends[-1] + 1
        p = o + 10 + 2 * nc
        il = struct.unpack(">H", self.b[p:p + 2])[0]
        p += 2 + il
        fl = []
        while len(fl) < npts:
            f = self.b[p]; p += 1
            fl.append(f)
            if f & 8:
                r = self.b[p]; p += 1
                fl += [f] * r
        xs, v = [], 0
        for f in fl:
            if f & 2:
                d = self.b[p]; p += 1
                v += d if f & 16 else -d
            elif not f & 16:
                v += struct.unpack(">h", self.b[p:p + 2])[0]; p += 2
            xs.append(v)
        ys, v = [], 0
        for f in fl:
            if f & 4:
                d = self.b[p]; p += 1
                v += d if f & 32 else -d
            elif not f & 32:
                v += struct.unpack(">h", self.b[p:p + 2])[0]; p += 2
            ys.append(v)
        out, s = [], 0
        for e in ends:
            out.append([(xs[i] + dx, ys[i] + dy, fl[i] & 1) for i in range(s, e + 1)])
            s = e + 1
        return out

    def glyph(self, ch):
        return self.contours(self.map[ord(ch)])

    def avanco(self, ch):
        g = self.map[ord(ch)]
        h = self.t["hhea"][0]
        n = struct.unpack(">H", self.b[h + 34:h + 36])[0]
        o = self.t["hmtx"][0] + 4 * min(g, n - 1)
        return struct.unpack(">H", self.b[o:o + 2])[0]


def bbox(contours):
    xs = [p[0] for c in contours for p in c]
    ys = [p[1] for c in contours for p in c]
    return min(xs), min(ys), max(xs), max(ys)


def contours_d(contours, s, ox, oy, sx=1.0):
    """Fonte (y para cima) -> SVG; (ox, oy) é a origem do glifo na linha de base."""
    T = lambda x, y: (ox + x * s * sx, oy - y * s)
    d = []
    for c in contours:
        n = len(c)
        if n == 0:
            continue
        # começa num ponto "on"; se não houver, usa o meio de dois "off"
        k = next((i for i, p in enumerate(c) if p[2]), None)
        if k is None:
            start = ((c[0][0] + c[1][0]) / 2, (c[0][1] + c[1][1]) / 2)
            pts = c[1:] + c[:1]
        else:
            start = c[k][:2]
            pts = c[k + 1:] + c[:k]
        X, Y = T(*start)
        d.append(f"M{X:.2f} {Y:.2f}")
        ctrl = None
        for x, y, on in pts + [(start[0], start[1], 1)]:
            if on:
                X, Y = T(x, y)
                if ctrl:
                    cx, cy = T(*ctrl)
                    d.append(f"Q{cx:.2f} {cy:.2f} {X:.2f} {Y:.2f}")
                    ctrl = None
                else:
                    d.append(f"L{X:.2f} {Y:.2f}")
            else:
                if ctrl:
                    mx, my = (ctrl[0] + x) / 2, (ctrl[1] + y) / 2
                    cx, cy = T(*ctrl)
                    MX, MY = T(mx, my)
                    d.append(f"Q{cx:.2f} {cy:.2f} {MX:.2f} {MY:.2f}")
                ctrl = (x, y)
        d.append("Z")
    return "".join(d)


def palavra(font, texto, cap_px, baseline, lefts, cap_units, sx=1.0, rights=None):
    """Coloca cada letra com a borda esquerda da tinta em lefts[i] (medido na logo).
    Se rights[i] existir, alinha pela borda direita (útil no J, de gancho curto)."""
    s = cap_px / cap_units
    out = []
    for i, (ch, L) in enumerate(zip(texto, lefts)):
        cs = font.glyph(ch)
        x0, _, x1, _ = bbox(cs)
        if rights and rights[i] is not None:
            ox = rights[i] - x1 * s * sx
        else:
            ox = L - x0 * s * sx
        out.append(contours_d(cs, s, ox, baseline, sx))
    return "".join(out)


def palavra_ajustada(font, texto, cap_px, baseline, esquerda, direita, cap_units, sx=1.0):
    """Espaçamento da própria fonte (avanços) + rastreio uniforme, ajustado para a tinta
    ocupar exatamente de `esquerda` a `direita` (medidas da logo original)."""
    s = cap_px / cap_units * 1.0
    k = s * sx
    gl = [font.glyph(ch) for ch in texto]
    av = [font.avanco(ch) * k for ch in texto]
    x0 = bbox(gl[0])[0] * k
    x1 = bbox(gl[-1])[2] * k
    o0 = esquerda - x0
    soma = sum(av[:-1])
    t = (direita - x1 - o0 - soma) / (len(texto) - 1)
    out, o = [], o0
    for i, cs in enumerate(gl):
        out.append(contours_d(cs, s, o, baseline, sx))
        o += av[i] + t
    return "".join(out)


def main():
    ttf_dir, saida = Path(sys.argv[1]), Path(sys.argv[2])
    saida.mkdir(parents=True, exist_ok=True)
    peso = sys.argv[3] if len(sys.argv) > 3 else "Regular"
    bebas = TTF(ttf_dir / "BebasNeue.ttf")
    mont = TTF(ttf_dir / f"Montserrat-{peso}.ttf")
    cap_bebas = bbox(bebas.glyph("F"))[3]
    cap_mont = bbox(mont.glyph("E"))[3]

    # ---- símbolo F (quadro quadrado, com respiro) ----
    # caixa do desenho: x 367..988, y 302..897 -> centraliza num quadrado 1000
    bx0, by0, bx1, by1 = 367, 302, 988, 897
    s = 1.0
    lado = 760
    ox = (lado - (bx1 - bx0)) / 2
    oy = (lado - (by1 - by0)) / 2
    f_d = poly_d(F_POLY, s, ox, oy, bx0, by0)
    fa_d = poly_d(FAISCA, s, ox, oy, bx0, by0)
    simbolo = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {lado} {lado}" role="img" aria-label="Estúdio Forja">'
        f'<path fill="{AÇO_CLARO}" d="{f_d}"/><path fill="{BRASA}" d="{fa_d}"/></svg>\n'
    )
    (saida / "simbolo-f.svg").write_text(simbolo, encoding="utf-8")

    # favicon: só a caixa justa, com fundo aço-escuro e cantos cortados a 45°
    fav_lado = 820
    fox = (fav_lado - (bx1 - bx0)) / 2 - 8
    foy = (fav_lado - (by1 - by0)) / 2 + 10
    c = 130
    fundo = f"M{c} 0H{fav_lado}V{fav_lado - c}L{fav_lado - c} {fav_lado}H0V{c}Z"
    fav = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {fav_lado} {fav_lado}">'
        f'<path fill="{FUNDO}" d="{fundo}"/>'
        f'<path fill="{AÇO_CLARO}" d="{poly_d(F_POLY, 1, fox, foy, bx0, by0)}"/>'
        f'<path fill="{BRASA}" d="{poly_d(FAISCA, 1, fox, foy, bx0, by0)}"/></svg>\n'
    )
    (saida / "favicon.svg").write_text(fav, encoding="utf-8")

    # ---- logo horizontal (coordenadas do arquivo logo-horizontal.jpg) ----
    # F: altura 141.5..386 na logo; escala a partir do símbolo
    sf = (386 - 141.5) / (897 - 401.5)
    lf = poly_d(F_POLY, sf, 351, 141.5, 367, 401.5)
    lfa = poly_d(FAISCA, sf, 351, 141.5, 367, 401.5)
    estudio = palavra(mont, "ESTÚDIO", 179 - 147, 179.5,
                      [725, 799, 873, 950, 1031, 1111, 1169], cap_mont)
    # FORJA na logo original é a Bebas Neue alargada ~13% (traço de 33 px).
    forja = palavra_ajustada(bebas, "FORJA", 379 - 203, 379.5, 724, 1259.5, cap_bebas, sx=1.13)
    # caixa: x 351..1260, y 93..386 -> margem de 0
    vx, vy, vw, vh = 351, 93, 1260 - 351, 386 - 93
    logo = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx} {vy} {vw} {vh}" role="img" aria-label="Estúdio Forja">'
        f'<path fill="{AÇO_CLARO}" d="{lf}"/><path fill="{BRASA}" d="{lfa}"/>'
        f'<path fill="{AÇO_CLARO}" d="{estudio}"/><path fill="{BRANCO}" d="{forja}"/></svg>\n'
    )
    (saida / "logo-horizontal.svg").write_text(logo, encoding="utf-8")

    # versão para fundo claro (letras escuras), útil em documentos
    claro = logo.replace(f'fill="{BRANCO}"', f'fill="{FUNDO}"').replace(
        f'fill="{AÇO_CLARO}"', 'fill="#5B6672"')
    (saida / "logo-horizontal-fundo-claro.svg").write_text(claro, encoding="utf-8")
    print("ok", saida)


if __name__ == "__main__":
    main()
