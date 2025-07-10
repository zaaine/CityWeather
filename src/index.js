import inquirer from "inquirer";

// Récupération des données du jeu
const cityName = await getRandomCityName();
const cityWeather = await fetchCityWeather(cityName);

// Logique du jeu
let userTemperatureGuess;

do {
  userTemperatureGuess = await promptUserForTemperature(cityName);

  if (userTemperatureGuess < cityWeather.temperature) { console.log("C'est plus !"); }
  if (userTemperatureGuess > cityWeather.temperature) { console.log("C'est moins !"); }

} while (userTemperatureGuess !== cityWeather.temperature);

// Résultat
console.log(`Bien joué ! La température à ${cityName} est bien de ${cityWeather.temperature}°C.`);



async function promptUserForTemperature(cityName) {
  const { temperature } = await inquirer.prompt({
    type: "number",
    name: "temperature",
    message: `Quelle est la température à ${cityName} ?`
  });
  return temperature;
}

async function getRandomCityName() {
  // TODO: implement this function using this API: https://restcountries.com
  // Tips: look for the "ALL" endpoint
  // Note: if this API doeesn't response, you can try this one instead: https://www.apicountries.com/countries
  return "Paris";
}

async function fetchCityWeather(cityName) {
  // TODO: implement this function using this API : https://github.com/chubin/wttr.in
  // Tips: look for the "JSON" format
  return { temperature: 10 };
}
