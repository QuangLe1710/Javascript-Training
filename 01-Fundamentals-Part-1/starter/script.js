function BMI(mass , height) {
    return mass / ( height**2 )
}

let massMark = 78;
let heightMark = 1.69;

let massJohn = 92;
let heightJohn = 1.95

let markHigherBMI;

if ( BMI(massMark , heightMark) < BMI(massJohn , heightJohn) ) {
    console.log(`Mark's BMI (${BMI(massMark , heightMark)}) is smaller than John's BMI (${BMI(massJohn , heightJohn)})`) 
} else if ( BMI(massMark , heightMark) > BMI(massJohn , heightJohn) ) {
    console.log(`Mark's BMI (${BMI(massMark , heightMark)}) is bigger than John's BMI (${BMI(massJohn , heightJohn)})`) 
} else {
    console.log("Equal BMI")
}


