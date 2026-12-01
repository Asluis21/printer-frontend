import type {
    LabelElement,
    LabelTextStyle,
    TextElement,
    BarcodeElement
} from '../types/label'

/* ---------- Default values ---------- */

export const DEFAULT_TEXT_STYLE: Readonly<LabelTextStyle> =
    Object.freeze({
        italic: false,
        underline: false,
        color: '#111111'
    })

/* ---------- Type guards ---------- */

export const isTextElement = (
    element: LabelElement
): element is TextElement =>
    element.type === 'text'

/* ---------- Element overrides ---------- */

export type TextElementOverrides =
    Partial<
        Omit<TextElement, 'id' | 'type' | 'style'>
    > & {
    style?: Partial<LabelTextStyle>
}

/* ---------- Text element factory ---------- */

export const createTextElement = (
    id: number,
    over: TextElementOverrides = {}
): TextElement => ({
    id,

    type: 'text',

    text: over.text ?? '',

    x: over.x ?? 20,
    y: over.y ?? 20,

    dir: over.dir ?? 1,

    locked: over.locked ?? false,
    visible: over.visible ?? true,

    font: over.font ?? 'Univers',
    fontSize: over.fontSize ?? 12,

    style: {
        ...DEFAULT_TEXT_STYLE,
        ...over.style
    }
})

/* ---------- Barcode element overrides ---------- */

export type BarcodeElementOverrides =
    Partial<Omit<BarcodeElement, 'id' | 'type'>>

/* ---------- Barcode element factory ---------- */

export const createBarcodeElement = (
    id: number,
    over: BarcodeElementOverrides = {}
): BarcodeElement => ({
    id,

    type: 'barcode',

    x: over.x ?? 50,
    y: over.y ?? 100,

    dir: over.dir ?? 1,

    locked: over.locked ?? false,
    visible: over.visible ?? true,

    value: over.value ?? '123456789012',

    format: over.format ?? 'CODE128',

    moduleWidth: over.moduleWidth ?? 2,

    height: over.height ?? 80,

    showText: over.showText ?? true
})