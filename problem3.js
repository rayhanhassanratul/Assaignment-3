/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;

for (day = 1; day <= lastDay; day++) {
  if (day % 3 === 0) {
    console.log(day + " " + "-" + " " + "medicine");
  } else {
    console.log(day + " " + "-" + " " + "rest");
  }
}
