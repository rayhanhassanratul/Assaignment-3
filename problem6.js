/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
var currentSalary = startingSalary;
for (var startYear = 1; startYear <= experience; startYear++) {
  currentSalary = currentSalary * 1.05; //  beton barle age theke beton ache 100% ar barbe hocche 5% tahole hoys 105 / 100 = 1.05
}
currentSalary = currentSalary.toFixed(2);
console.log(currentSalary);
