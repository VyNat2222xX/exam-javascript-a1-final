function plusPetit(a, b) {
	if (a <= b) {
		return a;
	} else {
		return b;
	}
}

console.log(plusPetit(10, 3)); // Résultat attendu : 3
console.log(plusPetit(7, 42)); // Résultat attendu : 7
console.log(plusPetit(5, 5)); // Résultat attendu : 5

// ⚠️ L'utilisation de Math.min() est interdite pour cet exercice.

/* 
Les méthodes fonctionnelles telles que 
/( .map(), .filter(), .reduce(), .find(), .reverse(), .concat(), .forEach(), .some(), .every() )\
ne sont pas autorisées.
*/
