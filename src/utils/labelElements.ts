import type {
    LabelTextStyle,
    TextElement
} from '../types/label'

/* ==================================================
   DEFAULT VALUES
   ================================================== */

export const DEFAULT_TEXT_STYLE: Readonly<LabelTextStyle> =
    Object.freeze({
        italic: false,
        underline: false,
        color: '#111111'
    })

/* ==================================================
   ELEMENT OVERRIDES
   ================================================== */

export type TextElementOverrides =
    Partial<
        Omit<TextElement, 'id' | 'type' | 'style'>
    > & {
    style?: Partial<LabelTextStyle>
}

/* ==================================================
   TEXT ELEMENT FACTORY
   ================================================== */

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
        italic:
            over.style?.italic
            ?? DEFAULT_TEXT_STYLE.italic,

        underline:
            over.style?.underline
            ?? DEFAULT_TEXT_STYLE.underline,

        color:
            over.style?.color
            ?? DEFAULT_TEXT_STYLE.color
    }
})