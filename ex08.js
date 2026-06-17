function compterPositifs(tab) {
	let result = 0;

	for (let i = 0; i < tab.length; i++) {
		if (tab[i] > 0) {
			result++;
		}
	}

	return result;
}

console.log(compterPositifs([1, -2, -5, 0, 3])); // Résultat attendu : 2
console.log(compterPositifs([4, 8, 15, 16])); // Résultat attendu : 4
console.log(compterPositifs([-1, -2, -3])); // Résultat attendu : 0

/* 
Les méthodes fonctionnelles telles que 
/( .map(), .filter(), .reduce(), .find(), .reverse(), .concat(), .forEach(), .some(), .every() )\
ne sont pas autorisées.
*/
