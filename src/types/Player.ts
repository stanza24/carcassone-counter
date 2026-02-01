import {MeepleColor} from "./MeepleColor";

export type Player = {
    id: string;
    name: string;
    color: MeepleColor;
    score: number;
};