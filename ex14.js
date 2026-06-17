function etudiantsAdmis(tabEtudiants) {
	const tabResult = [];

	for (let i = 0; i < tabEtudiants.length; i++) {
		if (tabEtudiants[i].note >= 10) {
			tabResult.push(tabEtudiants[i].nom);
		}
	}

	return tabResult;
}

console.log(
	etudiantsAdmis([
		{ nom: "Alice", note: 15 },
		{ nom: "Bob", note: 8 },
		{ nom: "Clara", note: 10 },
	]),
);
// Résultat attendu : ["Alice", "Clara"]

console.log(
	etudiantsAdmis([
		{ nom: "Luis", note: 5 },
		{ nom: "Diego", note: 18 },
	]),
);
// Résultat attendu : ["Diego"]

console.log(etudiantsAdmis([]));
// Résultat attendu : []

/* 
Les méthodes fonctionnelles telles que 
/( .map(), .filter(), .reduce(), .find(), .reverse(), .concat(), .forEach(), .some(), .every() )\
ne sont pas autorisées.
*/
