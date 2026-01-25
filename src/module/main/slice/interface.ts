interface ISwiperItem {
    title: string
    description: string
}

type ISwiperItems = Array<ISwiperItem>

interface IStagesItem {
    title: string,
    dateFrom: number
    dateTo: number
    swiperItems: ISwiperItems,
}

type IStagesItems = Array<IStagesItem>

interface IStageState {
    stage: number,
    stagesItems: IStagesItems

}


export type {IStageState, IStagesItems, ISwiperItem, ISwiperItems, IStagesItem}
