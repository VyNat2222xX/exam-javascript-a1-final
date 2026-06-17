function trouverMaximum(tab) {
	let result = 0;

	for (let i = 0; i < tab.length; i++) {
		if (tab[i] > result) {
			result = tab[i];
		}
	}

	return result;
}

console.log(trouverMaximum([3, 1, 7, 2, 9])); // Résultat attendu : 9
console.log(trouverMaximum([10, -5, 3, 0])); // Résultat attendu : 10
console.log(trouverMaximum([42])); // Résultat attendu : 42

// ⚠️ L'utilisation de Math.max() est interdite pour cet exercice.

/* 
Les méthodes fonctionnelles telles que 
/( .map(), .filter(), .reduce(), .find(), .reverse(), .concat(), .forEach(), .some(), .every() )\
ne sont pas autorisées.
*/
