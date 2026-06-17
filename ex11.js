function trouverMoinsCher(tabProduits) {
	let number = Infinity;
	let result = {};

	for (let i = 0; i < tabProduits.length; i++) {
		if (tabProduits[i].prix < number) {
			number = tabProduits[i].prix;
			result = tabProduits[i];
		}
	}

	return result;
}

console.log(
	trouverMoinsCher([
		{ nom: "Télévision", prix: 499 },
		{ nom: "Casque audio", prix: 89 },
		{ nom: "Smartphone", prix: 649 },
	]),
);
// Résultat attendu : { nom: "Casque audio", prix: 89 }

console.log(
	trouverMoinsCher([
		{ nom: "Souris", prix: 25 },
		{ nom: "Clavier", prix: 75 },
	]),
);
// Résultat attendu : { nom: "Souris", prix: 25 }

/* 
Les méthodes fonctionnelles telles que 
/( .map(), .filter(), .reduce(), .find(), .reverse(), .concat(), .forEach(), .some(), .every() )\
ne sont pas autorisées.
*/
