import { Injectable } from "@angular/core";

@Injectable({providedIn: 'root'})
export class FxFLexFillClass {
    matchScreenCard(field,screenSize,type){
        if(screenSize<=599){
            //xs //lt-sm
            if(field['fxFlexFillXs'+type]){
                return true;
            }
            if(field['fxFlexFillLtSm'+type]){
                return true
            }
            // return false;
        }
        if(screenSize>=600 && screenSize<=959){
            //sm //lt-md //gt-xs
            if(field['fxFlexFillSm'+type]){
                return true;
            }
            if(field['fxFlexFillLtMd'+type]){
                return true
            }
            if(field['fxFlexFillGtXs'+type]){
                return true;
            }
        }
        if(screenSize>=960 && screenSize<=1279){
            //md//lt-lg //gt-sm
            if(field['fxFlexFillMd'+type]){
                return true;
            }
            if(field['fxFlexFillLtLg'+type]){
                return true
            }
            if(field['fxFlexFillGtSm'+type]){
                return true;
            }
        }
        if(screenSize>=1280 && screenSize<=1919){
            //lg//lt-xl // gt-md
            if(field['fxFlexFillLg'+type]){
                return true;
            }
            if(field['fxFlexFillLtXl'+type]){
                return true
            }
            if(field['fxFlexFillGtMd'+type]){
                return true;
            }
        }
        if(screenSize>=1920 && screenSize<=4999){
            //xl//gt-lg
            if(field['fxFlexFillXl'+type]){
                return true;
            }
            if(field['fxFlexFillGtLg'+type]){
                return true;
            }
        }
        if(field['fxFlexFill'+type]){
            return true;
        }
        return false; 
    }

    matchScreen(field,screenSize){ 
        if(screenSize<=599){
            //xs //lt-sm
            if(field.fxFlexFillXs){
                return true;
            }
            if(field.fxFlexFillLtSm){
                return true
            }
            // return false;
        }
        if(screenSize>=600 && screenSize<=959){
            //sm //lt-md //gt-xs
            if(field.fxFlexFillSm){
                return true;
            }
            if(field.fxFlexFillLtMd){
                return true
            }
            if(field.fxFlexFillGtXs){
                return true;
            }
        }
        if(screenSize>=960 && screenSize<=1279){
            //md//lt-lg //gt-sm
            if(field.fxFlexFillMd){
                return true;
            }
            if(field.fxFlexFillLtLg){
                return true
            }
            if(field.fxFlexFillGtSm){
                return true;
            }
        }
        if(screenSize>=1280 && screenSize<=1919){
            //lg//lt-xl // gt-md
            if(field.fxFlexFillLg){
                return true;
            }
            if(field.fxFlexFillLtXl){
                return true
            }
            if(field.fxFlexFillGtMd){
                return true;
            }
        }
        if(screenSize>=1920 && screenSize<=4999){
            //xl//gt-lg
            if(field.fxFlexFillXl){
                return true;
            }
            if(field.fxFlexFillGtLg){
                return true;
            }
        }
        if(field.fxFlexFill){
            return true;
        }
        return false;
    }

}
