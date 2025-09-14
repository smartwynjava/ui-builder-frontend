import { Injectable } from "@angular/core";
import { v4 as uuidv4 } from 'uuid';

@Injectable({
    providedIn: 'root'
})
export class idGeneratorService {
    length: number = 13;
    
    constructor() { }

    generateNumericId(): string {
        const uuid = uuidv4();
        const numericId = uuid.replace(/-/g, '').substring(0, this.length);
        return numericId;
    }
}