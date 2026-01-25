import {EmitterEvents} from "@/common/emitter/enum.ts";

type IEmitter = {
    [EmitterEvents.HANDLE_CLICK]: { index: number, prev: number }
}

export type {
    IEmitter
}
