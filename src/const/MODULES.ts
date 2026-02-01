import {Module} from "../types";
import castlesImage from '../images/castle.png';
import tavernImage from '../images/tavern.jpg';

export const MODULES: {
    id: Module;
    title: string;
    image: string;
}[] = [
    { id: Module.CASTLES, title: "Замки", image: castlesImage },
    { id: Module.TAVERNS, title: "Таверны", image: tavernImage },
];