function apprecierTemperature(temperature) {
	if (temperature < 0) {
		return "Glacial";
	} else if (temperature >= 0 && temperature < 10) {
		return "Frais";
	} else if (temperature >= 10 && temperature < 20) {
		return "Doux";
	} else if (temperature >= 20 && temperature < 30) {
		return "Chaud";
	} else if (temperature >= 30) {
		return "Caniculaire";
	}
}

console.log(apprecierTemperature(30)); // Résultat attendu : "Caniculaire"
console.log(apprecierTemperature(25)); // Résultat attendu : "Chaud"
console.log(apprecierTemperature(15)); // Résultat attendu : "Doux"
console.log(apprecierTemperature(0)); // Résultat attendu : "Frais"
console.log(apprecierTemperature(-7)); // Résultat attendu : "Glacial"

/* 
Les méthodes fonctionnelles telles que 
/( .map(), .filter(), .reduce(), .find(), .reverse(), .concat(), .forEach(), .some(), .every() )\
ne sont pas autorisées.
*/
