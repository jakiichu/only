import type {IStageState} from "./interface.ts";
import {randomText} from "@/utils/random-text.ts";

const mockItem = (date: string) => ({
    title: date,
    description: randomText()
})

const initialState: IStageState = {
    stage: 0,

    stagesItems: [
        {
            title: '',
            dateFrom: 1930,
            dateTo: 1945,
            swiperItems: Array.from({length: 10}).map((_, index) => mockItem(`${1930 + index}`))
        },
        {
            title: 'Кино',
            dateFrom: 1945,
            dateTo: 1960,
            swiperItems: Array.from({length: 10}).map((_, index) => mockItem(`${1945 + index}`))
        },
        {
            title: 'Литература',
            dateFrom: 1960,
            dateTo: 1985,
            swiperItems: Array.from({length: 10}).map((_, index) => mockItem(`${1960 + index}`))
        },
        {
            title: '',
            dateFrom: 1985,
            dateTo: 2000,
            swiperItems: Array.from({length: 10}).map((_, index) => mockItem(`${1985 + index}`))
        },
        {
            title: 'Спорт',
            dateFrom: 2000,
            dateTo: 2015,
            swiperItems: Array.from({length: 10}).map((_, index) => mockItem(`${2000 + index}`))
        },
        {
            title: 'Наука',
            dateFrom: 2015,
            dateTo: 2025,
            swiperItems: Array.from({length: 15}).map((_, index) => mockItem(`${2015 + index}`))
        }
    ]
}
export {initialState}
