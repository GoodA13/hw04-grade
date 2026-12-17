// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
 grade = "A";   
}else if (score >= 81) {
 grade = "B";  
}else if (score >= 71) {
grade = "C";
}else if (score >= 61) {
grade = "D"
}else if (score >= 51) {
grade = "E";
}else {
grade = "F";
}
 // ჩაბარების სტატუსი
 const status = score >= 51 ? "passed" : "not passed";
 
 //მოკლე შეტყობინებები

 let message;
 switch (grade) {
case "A":
message = "great";
break;
case "B":
message = "verry well";
break;
case "C":
    message = "good";
    break;
    case "D":
        message = "not bad";
        break;
        case "E":
            message = "enaugh";
            break;
            case "F":
                message = "fall";
                break;
                default:
                    message = "incorect assess.";

 }

 console.log (`score: ${score} | grade: ${grade} (${status}) - ${message}`);