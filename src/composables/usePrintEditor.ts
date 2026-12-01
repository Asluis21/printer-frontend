import { computed, reactive, ref } from 'vue'

/* ---------- Composables ---------- */

import { usePrinter } from './usePrinter'

/* ---------- Services ---------- */

import {
    DOTS_PER_MM,
    LABEL_HEIGHT,
    LABEL_WIDTH,
    MAX_ITEMS,
    MAX_COPIES,
    buildPrintPayload,
    type PrintItem
} from '../services/printerService'

/* ---------- Element utilities ---------- */

import {
    createTextElement,
    createBarcodeElement,
    isTextElement,
    type TextElementOverrides
} from '../utils/labelElements'

/* ---------- Types ---------- */

import type {
    LabelElement,
    TextElement
} from '../types/label'

import type {
    HistoryEntry,
    Box
} from '../types/printer'

export function usePrintEditor() {

    const { loading, error, sendJob } = usePrinter()

    /* ---------- Element factories ---------- */

    let nextId = 1

    const newItem = (
        over: TextElementOverrides = {}
    ): TextElement =>
        createTextElement(nextId++, over)

    const firstItem = () =>
        newItem({ x: 50, y: 200 })

    /* ---------- Document state ---------- */

    const elements = ref<LabelElement[]>([
        firstItem()
    ])

    const copies = ref(1)

    const items = computed(() =>
        elements.value.filter(isTextElement)
    )

    const canAddElement = computed(() =>
        elements.value.length < MAX_ITEMS
    )

    const hasUnsupportedElements = computed(() =>
        elements.value.some(
            element => !isTextElement(element)
        )
    )

    /* ---------- Selection state ---------- */

    const selectedId = ref<number | null>(
        elements.value[0]!.id
    )

    const selectedIds = ref<number[]>([
        elements.value[0]!.id
    ])

    const selectedElement = computed(() =>
        elements.value.find(
            element => element.id === selectedId.value
        ) ?? null
    )

    const selectedElements = computed(() =>
        elements.value.filter(
            element =>
                selectedIds.value.includes(element.id)
        )
    )

    const selected = computed(() => {
        const element = selectedElement.value

        return element && isTextElement(element)
            ? element
            : null
    })

    const selectedItems = computed(() =>
        selectedElements.value.filter(isTextElement)
    )

    const selectedIndex = computed(() =>
        items.value.findIndex(
            item => item.id === selectedId.value
        )
    )

    const isSelected = (id: number): boolean =>
        selectedIds.value.includes(id)

    /* ---------- Print state ---------- */

    const sentOk = ref(false)

    const history = ref<HistoryEntry[]>([])

    const boxes = ref<Record<number, Box>>({})

    const unsupportedMessage =
        'Some label elements are not supported by the print server yet.'

    /* ---------- Label configuration ---------- */

    const maxX = LABEL_WIDTH - 1
    const maxY = LABEL_HEIGHT - 1

    const label = {
        width: LABEL_WIDTH,
        height: LABEL_HEIGHT
    }

    /* ---------- Utilities ---------- */

    const clamp = (
        value: number,
        min: number,
        max: number
    ) =>
        Math.min(Math.max(value, min), max)

    const toMm = (dots: number) =>
        (dots / DOTS_PER_MM).toFixed(1)

    const ptToDots = (pt: number) =>
        (pt || 12) * (203 / 72)

    const dirDegrees = (dir: number) =>
        (dir - 1) * 90

    /* ---------- Print payload ---------- */

    const toRequestItems = (
        list: TextElement[]
    ): Required<PrintItem>[] =>
        buildPrintPayload({
            items: list
        }).items

    const endpoint =
        `${import.meta.env.VITE_API_URL ?? ''}/printer/print`

    const payload = computed(() => {

        if (hasUnsupportedElements.value) {
            return JSON.stringify(
                { error: unsupportedMessage },
                null,
                2
            )
        }

        return JSON.stringify(
            buildPrintPayload({
                copies: copies.value,
                items: items.value
            }),
            null,
            2
        )
    })

    /* ---------- Status ---------- */

    const status = computed<{
        kind: 'error' | 'success'
        text: string
    } | null>(() => {

        if (error.value) {
            return {
                kind: 'error',
                text: error.value
            }
        }

        if (sentOk.value) {
            return {
                kind: 'success',
                text: 'Sent to the printer.'
            }
        }

        return null
    })

    /* ---------- Element selection ---------- */

    const selectItem = (
        id: number,
        multiple = false
    ) => {

        if (!elements.value.some(
            element => element.id === id
        )) return

        if (!multiple) {
            selectedIds.value = [id]
            selectedId.value = id
            return
        }

        if (isSelected(id)) {

            selectedIds.value =
                selectedIds.value.filter(
                    selected => selected !== id
                )

            if (selectedId.value === id) {
                selectedId.value =
                    selectedIds.value.at(-1) ?? null
            }

        } else {

            selectedIds.value = [
                ...selectedIds.value,
                id
            ]

            selectedId.value = id
        }
    }

    /* ---------- Generic element insertion ---------- */

    const addElement = (
        factory: (id: number) => LabelElement
    ) => {

        if (
            loading.value ||
            !canAddElement.value
        ) return

        const id = nextId++

        const element: LabelElement = {
            ...factory(id),
            id
        }

        elements.value.push(element)

        selectItem(element.id)

        return element.id
    }

    /* ---------- Text insertion ---------- */

    const addItem = () => {

        if (
            loading.value ||
            !canAddElement.value
        ) return

        const base =
            selected.value ??
            items.value.at(-1)

        return addElement(id =>
            createTextElement(id, {
                x: base?.x ?? 20,

                y: base
                    ? clamp(
                        Math.round(
                            base.y +
                            ptToDots(base.fontSize) * 1.3
                        ),
                        0,
                        maxY
                    )
                    : 20,

                font: base?.font ?? 'Univers',

                fontSize: base?.fontSize ?? 12
            })
        )
    }

    /* ---------- Barcode insertion ---------- */

    const addBarcode = () => {
        return addElement(id =>
            createBarcodeElement(id)
        )
    }

    /* ---------- Element removal ---------- */

    const removeItem = (id: number) => {

        if (
            loading.value ||
            elements.value.length <= 1
        ) return

        const index = elements.value.findIndex(
            element => element.id === id
        )

        if (index < 0) return

        elements.value.splice(index, 1)

        delete boxes.value[id]

        if (!isSelected(id)) return

        selectedIds.value =
            selectedIds.value.filter(
                selected => selected !== id
            )

        if (selectedIds.value.length === 0) {

            const next = elements.value[
                Math.min(
                    index,
                    elements.value.length - 1
                )
                ]!

            selectItem(next.id)

        } else if (selectedId.value === id) {

            selectedId.value =
                selectedIds.value.at(-1) ?? null
        }
    }

    /* ---------- Grid configuration ---------- */

    const grid = reactive({
        cols: 2,
        rows: 2
    })

    const gridCount = computed(() => {
        const cols = clamp(
            Math.round(grid.cols) || 1,
            1,
            10
        )

        const rows = clamp(
            Math.round(grid.rows) || 1,
            1,
            10
        )

        const nonTextCount = elements.value.filter(
            element => !isTextElement(element)
        ).length

        const availableSlots = Math.max(
            0,
            MAX_ITEMS - nonTextCount
        )

        return Math.min(
            cols * rows,
            availableSlots
        )
    })

    /* ---------- Grid generation ---------- */

    const fillGrid = () => {
        if (
            loading.value ||
            gridCount.value === 0
        ) return

        const cols = clamp(
            Math.round(grid.cols) || 1,
            1,
            10
        )

        const rows = clamp(
            Math.round(grid.rows) || 1,
            1,
            10
        )

        const previousTexts = items.value

        const preservedElements = elements.value.filter(
            element => !isTextElement(element)
        )

        const style = selected.value ?? previousTexts[0]

        const pad = 20

        const nextTexts = Array.from(
            { length: gridCount.value },
            (_, i) => createTextElement(nextId++, {
                text: previousTexts[i]?.text ?? '',

                x: Math.round(
                    ((i % cols) * LABEL_WIDTH) / cols
                ) + pad,

                y: Math.round(
                    (Math.floor(i / cols) * LABEL_HEIGHT) / rows
                ) + pad,

                font: style?.font ?? 'Univers',

                fontSize: style?.fontSize ?? 12,

                style: previousTexts[i]?.style ?? style?.style
            })
        )

        elements.value = [
            ...nextTexts,
            ...preservedElements
        ]

        boxes.value = {}

        selectItem(nextTexts[0]!.id)
    }

    /* ---------- Overflow validation ---------- */

    const overflows = (id: number) => {

        const box = boxes.value[id]

        if (!box) return false

        const slack = 0.5

        return (
            box.x < -slack ||
            box.y < -slack ||
            box.x + box.width > LABEL_WIDTH + slack ||
            box.y + box.height > LABEL_HEIGHT + slack
        )
    }

    /* ---------- Copies ---------- */

    const changeCopies = (delta: number) => {

        copies.value = clamp(
            (copies.value || 1) + delta,
            1,
            MAX_COPIES
        )
    }

    /* ---------- Reset document ---------- */

    const reset = () => {

        if (loading.value) return

        elements.value = [firstItem()]

        boxes.value = {}

        selectItem(elements.value[0]!.id)

        copies.value = 1

        sentOk.value = false

        error.value = null
    }

    /* ---------- Reuse print job ---------- */

    const reuse = (entry: HistoryEntry) => {

        if (
            loading.value ||
            entry.items.length === 0
        ) return

        elements.value = entry.items.map(
            item => newItem(item)
        )

        boxes.value = {}

        copies.value = entry.copies

        selectItem(elements.value[0]!.id)

        sentOk.value = false

        error.value = null
    }

    /* ---------- Submit print job ---------- */

    const onSubmit = async () => {

        if (loading.value) return

        sentOk.value = false

        if (hasUnsupportedElements.value) {
            error.value = unsupportedMessage
            return
        }

        const sentItems =
            toRequestItems(items.value)

        const sentCopies = copies.value

        const ok = await sendJob({
            copies: sentCopies,
            items: sentItems
        })

        sentOk.value = ok

        history.value.unshift({
            id: Date.now(),

            items: sentItems,

            copies: sentCopies,

            ok,

            time: new Date().toLocaleTimeString(
                [],
                {
                    hour: '2-digit',
                    minute: '2-digit'
                }
            )
        })

        history.value =
            history.value.slice(0, 5)
    }

    /* ---------- Bulk text update ---------- */

    const updateSelectedText = (text: string) => {

        if (
            loading.value ||
            !text.trim()
        ) return

        selectedItems.value.forEach(item => {
            item.text = text
        })
    }

    /* ---------- Public editor API ---------- */

    return {

        /* Document */

        elements,
        items,
        copies,
        label,

        /* Capabilities */

        canAddElement,
        hasUnsupportedElements,

        /* Selection */

        selectedId,
        selectedIds,
        selectedElement,
        selectedElements,
        selected,
        selectedItems,
        selectedIndex,
        isSelected,
        selectItem,

        /* Print state */

        history,
        loading,
        error,
        status,
        endpoint,
        payload,

        /* Geometry */

        boxes,
        maxX,
        maxY,
        clamp,
        toMm,
        ptToDots,
        dirDegrees,
        overflows,

        /* Element management */

        addElement,
        addItem,
        removeItem,

        /* Grid */

        grid,
        gridCount,
        fillGrid,

        /* Actions */

        changeCopies,
        reset,
        reuse,
        onSubmit,
        updateSelectedText,

        addBarcode
    }
}

export type PrintEditor =
    ReturnType<typeof usePrintEditor>