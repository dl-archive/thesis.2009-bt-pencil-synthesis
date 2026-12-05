# Computergenerierte Bleistiftzeichnungen von 3D-Stadtmodellen

[Daniel Müller](https://orcid.org/0000-0002-9111-4809)

*Bachelor's thesis* (B.Sc. IT-Systems Engineering), Hasso Plattner Institute, University of Potsdam. Submitted 2009-06-30. Supervised by [Jürgen Döllner](https://orcid.org/0000-0002-8981-8583) and [Jan Eric Kyprianidis](https://orcid.org/0000-0002-8837-2938). Written in German.
Part of the bachelor's project *Nicht-photorealistisches Rendering von 3D-Stadtmodellen* (bp2008d1, winter term 2008/09 – summer term 2009).

[![DOI: 10.5281/zenodo.24860120](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24860120-007ec6)](https://doi.org/10.5281/zenodo.24860120) · [PDF on Zenodo](https://zenodo.org/records/24860121/files/limberger2009-pencil-synthesis.pdf)

> Diese Arbeit befasst sich mit der Erstellung von Bleistiftzeichnungen dreidimensionaler Modelle in Echtzeit und prüft die Anwendbarkeit auf virtuelle 3D-Stadtmodelle.
> Bisherige Verfahren gehen kaum auf stilprägende subjektive Einflüsse der Zeichner ein.
> So werden stilrelevante Maßnahmen wie weiche Schatten und Lichteinflüsse durch Umgebungsverdeckung häufig vernachlässigt.
> Nach einer kurzen Zusammenfassung bisheriger Ansätze zur Nachahmung von Bleistiftzeichnungen, werden effiziente Implementierung für Konturdarstellung und Krümmungsapproximation zur Schraffur vorgestellt.
> Da die meisten Berechnungen diskretisiert im Bildraum vorgenommen werden, entstehen beim Rendern komplexer 3D-Stadtmodelle störende, mit der Tiefe zunehmende Artefakte.
> Zur Abschwächung dieser Störfaktoren werden praktische Lösungen wie stilkonforme Tiefenfokussierung diskutiert.

This work covers real-time 3D-image synthesis of pencil and crayon drawings of virtual 3D city models.

Daniel Müller is now Daniel Limberger.

<p><a href="limberger2009-pencil-synthesis-as-submitted.pdf"><img src="preview/page-3.webp" width="24%" alt="page 3"/></a> <a href="limberger2009-pencil-synthesis-as-submitted.pdf"><img src="preview/page-12.webp" width="24%" alt="page 12"/></a> <a href="limberger2009-pencil-synthesis-as-submitted.pdf"><img src="preview/page-13.webp" width="24%" alt="page 13"/></a> <a href="limberger2009-pencil-synthesis-as-submitted.pdf"><img src="preview/page-22.webp" width="24%" alt="page 22"/></a></p>

## Contents

- [`src/`](src/) – LaTeX sources of the submitted version (Springer `llncs` class, as used for all theses of the project; `sign.tex` = statutory declaration)
- [`limberger2009-pencil-synthesis-as-submitted.pdf`](limberger2009-pencil-synthesis-as-submitted.pdf) – the submitted PDF (31 pages, built 2009-07-07)
- [`build.sh`](build.sh) – reproducible build with TeX Live 2013, podman or docker
- [`preview/`](preview/) – page previews for this README

The thesis was also printed, without cover page and declaration and with minor cuts, on pp. 27–56 of the project's joint volume (2009-07-17).

## Build

```bash
./build.sh        # → build/bp2008d1_daniel.pdf
```

The thesis was compiled with MiKTeX (pdfTeX 1.40.9) in 2009.
The TeX Live 2013 container (the oldest one available) reproduces the submitted PDF with identical text and page breaks; images are rasterized marginally differently.

## Citation

```bibtex
@Thesis{limberger2009-pencil-synthesis,
  author    = {M{\"u}ller, Daniel},
  title     = {Computergenerierte Bleistiftzeichnungen von {3D}-Stadtmodellen},
  type      = {Bachelor's Thesis},
  school    = {Hasso Plattner Institute, University of Potsdam},
  year      = {2009},
}
```
