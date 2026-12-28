#!/bin/sh
# Cuts New Computer Modern down to the characters the site can use, as WOFF2.
# Get the OTF files from https://ctan.org/pkg/newcomputermodern.
# Usage: scripts/subset-fonts.sh OTF_FOLDER
set -eu

otf=$1
out=$(dirname "$0")/../src/fonts

text='U+0020-007E,U+00A0-017F,U+02C6-02DD,U+0370-03FF,U+2010-2027,U+202F-203A,U+2070-209F,U+20AC,U+2100-214F,U+2190-2193,U+2200-22FF'

# The alphabets of \mathit, \mathbf, \mathcal, \mathfrak and \mathbb, bold Greek
# and bold digits. Those without serifs and those of fixed width stay out.
alphabets='U+1D400-1D59F,U+1D6A4-1D755,U+1D7CE-1D7E1'
math="$text,U+0300-036F,U+2032-2037,U+2043-2063,U+20D0-20F0,U+2150-218F,U+2190-21FF,U+2300-23FF,U+25A0-25FF,U+27C0-27FF,U+2900-29FF,U+2A00-2AFF,$alphabets"

cut() {
  uvx --with brotli --from fonttools pyftsubset "$otf/$1.otf" --unicodes="$2" \
    --layout-features='kern,liga,mark,mkmk,ccmp,locl,lnum,tnum,ssty,dtls,flac' \
    --flavor=woff2 --output-file="$out/$3.woff2"
}

cut NewCM10-Book "$text" newcm-latin-book
cut NewCM10-BookItalic "$text" newcm-latin-book-italic
cut NewCM10-Bold "$text" newcm-latin-bold
cut NewCMMath-Book "$math" newcm-math-book
