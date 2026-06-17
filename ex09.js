function tableauDoubles(tab) {
	const tabResult = [];

	for (let i = 0; i < tab.length; i++) {
		tabResult.push(tab[i] * 2);
	}

	return tabResult;
}

console.log(tableauDoubles([1, 2, 3, 4])); // Résultat attendu : [2, 4, 6, 8]
console.log(tableauDoubles([0, 5, -3])); // Résultat attendu : [0, 10, -6]
console.log(tableauDoubles([7])); // Résultat attendu : [14]

/* 
Les méthodes fonctionnelles telles que 
/( .map(), .filter(), .reduce(), .find(), .reverse(), .concat(), .forEach(), .some(), .every() )\
ne sont pas autorisées.
*/
