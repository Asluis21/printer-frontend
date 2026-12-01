import type {
    LabelElement,
    LabelTextStyle,
    TextElement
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