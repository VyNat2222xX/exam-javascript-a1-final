function niveauPile(pourcentage) {
	if (pourcentage < 10) {
		return "Critique";
	} else if (pourcentage >= 10 && pourcentage < 30) {
		return "Faible";
	} else if (pourcentage >= 30 && pourcentage < 80) {
		return "Correct";
	} else if (pourcentage >= 80) {
		return "Plein";
	}
}

console.log(niveauPile(5)); // Résultat attendu : "Critique"
console.log(niveauPile(20)); // Résultat attendu : "Faible"
console.log(niveauPile(50)); // Résultat attendu : "Correct"
console.log(niveauPile(95)); // Résultat attendu : "Plein"

/* 
Les méthodes fonctionnelles telles que 
/( .map(), .filter(), .reduce(), .find(), .reverse(), .concat(), .forEach(), .some(), .every() )\
ne sont pas autorisées.
*/
