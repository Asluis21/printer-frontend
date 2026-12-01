type PreviewFont = {
    family: string
    weight?: number
    stretch?: string
}

/* ---------- Font families ---------- */

const SANS =
    '"Univers", "Helvetica Neue", Helvetica, Arial, sans-serif'

const CONDENSED =
    '"Univers Condensed", "Arial Narrow", Arial, sans-serif'

const SERIF =
    '"Times New Roman", Times, serif'

const MONO =
    '"Andale Mono", Menlo, Consolas, "Courier New", monospace'

const MONO_821 =
    'Menlo, Consolas, "DejaVu Sans Mono", monospace'

/* ---------- Printer font mapping ---------- */

const previewFonts: Record<string, PreviewFont> = {

    'Univers': {
        family: SANS
    },

    'Univers Bold': {
        family: SANS,
        weight: 700
    },

    'Univers Condensed Bold': {
        family: CONDENSED,
        weight: 700,
        stretch: 'condensed'
    },

    'Univers Extra Condensed': {
        family: CONDENSED,
        stretch: 'extra-condensed'
    },

    'CG Times': {
        family: SERIF
    },

    'CG Times Bold': {
        family: SERIF,
        weight: 700
    },

    'Century Schoolbook Roman': {
        family: '"Century Schoolbook", Georgia, serif'
    },

    'Dutch 801 Roman': {
        family: SERIF
    },

    'CG Triumvirate Condensed Bold': {
        family: CONDENSED,
        weight: 700,
        stretch: 'condensed'
    },

    'Andale Mono': {
        family: MONO
    },

    'Andale Mono Bold': {
        family: MONO,
        weight: 700
    },

    'Monospace 821': {
        family: MONO_821
    },

    'Monospace 821 Bold': {
        family: MONO_821,
        weight: 700
    },

    'Letter Gothic': {
        family: '"Letter Gothic", "Courier New", monospace'
    },

    'OCR A': {
        family: '"OCR A Std", "OCR-A", monospace'
    },

    'OCR B': {
        family: '"OCR B", "OCR-B", monospace'
    }
}

/* ---------- Preview font style ---------- */

export const previewFontStyle = (font: string) => {

    const f =
        previewFonts[font] ??
        previewFonts['Univers']!

    return {
        fontFamily: f.family,
        fontWeight: f.weight ?? 400,
        fontStretch: f.stretch ?? 'normal'
    }
}