import mitt from "mitt";
import type {IEmitter} from "@/common/emitter/interface.ts";


const emitter = mitt<IEmitter>();

export {emitter};
