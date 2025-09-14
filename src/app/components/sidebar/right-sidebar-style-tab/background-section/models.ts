import { idGeneratorService } from "src/app/provider/utils/id-generator.service";

export enum BackgroundType {
    Image = 'image',
    LinearGradient = 'linear',
    RadicalGradient = 'radical',
    Overlay = 'overlay',
}
export class ImageBackground {
    
    constructor(
        public backgroundImage: string,
        public backgroundSize: string,
        public backgroundPosition: string,
        public backgroundRepeat: string,
        public backgroundAttachment: string,
        public type: BackgroundType,
        private idGenerator?: idGeneratorService,
        public id: string = idGenerator.generateNumericId(),
        public hidden: boolean = false,
    ) { }
}
export class RadicalBackground {
    
    constructor(
        public backgroundPosition: string,
        public backgroundSize: string,
        public colors: {}[],
        public repeat: boolean,
        public type: BackgroundType,
        private idGenerator?: idGeneratorService,
        public id: string = idGenerator.generateNumericId(),
        public hidden: boolean = false,
    ) { }
}

export class LinearBackground {
    constructor(
        public angle: string,
        public repeat: boolean,
        public colors: {}[],
        public type: BackgroundType,
        private idGenerator?: idGeneratorService,
        public id: string = idGenerator.generateNumericId(),
        public hidden: boolean = false,
    ){}
}
export class overlayBackground {
    constructor(
        public color: string,
        public type: BackgroundType,
        private idGenerator?: idGeneratorService,
        public id: string = idGenerator.generateNumericId(),
        public hidden: boolean = false,
    ){}
}

export interface BackgroundStyles { 
    background: (ImageBackground | LinearBackground | overlayBackground| RadicalBackground)[];
    backgroundColor: string;
    backgroundClip: string;
}