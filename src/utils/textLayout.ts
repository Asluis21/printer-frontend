export const TEXT_LINE_HEIGHT = 1.2

export const splitTextLines = (
    text: string
): string[] =>
    text.split(/\r\n|\r|\n/)

export const textLineStepDots = (
    fontSizeDots: number
): number =>
    Math.max(
        1,
        Math.round(
            fontSizeDots * TEXT_LINE_HEIGHT
        )
    )