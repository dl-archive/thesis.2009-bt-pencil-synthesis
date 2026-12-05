#!/usr/bin/env bash
# Reproducible build of the bachelor's thesis sources (submitted 2009-06-30, PDF built 2009-07-07).
# Requires podman (or docker: export ENGINE=docker).
#   ./build.sh          → build/bp2008d1_daniel.pdf
# The original was compiled with MiKTeX (pdfTeX 1.40.9, TeX Live 2008 equivalent); the oldest available
# container is TeX Live 2013.
set -euo pipefail
cd "$(dirname "$0")"
ENGINE=${ENGINE:-podman}
IMAGE=${IMAGE:-docker.io/texlive/texlive:TL2013-historic}
MAIN=bp2008d1_daniel
mkdir -p build
"$ENGINE" run --rm -e openout_any=a -v "$PWD/src:/src:ro,Z" -v "$PWD/build:/out:Z" -w /src "$IMAGE" \
  latexmk -pdf -interaction=nonstopmode -outdir=/out "$MAIN.tex"
