import { FoodTruck } from "./FoodTruck.js";
import "./TransientState.js";

const mainContainer = document.querySelector("#container");

const renderAllHTML = async () => {
  mainContainer.innerHTML = await FoodTruck();
};

renderAllHTML();

document.addEventListener("stateChanged", () => {
  renderAllHTML();
});
