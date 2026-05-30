import { Sales } from "./Sales.js";
import { EntreeChoices } from "./Entrees.js";
import { VeggieChoices } from "./Vegetables.js";
import { SideChoices } from "./SideDishes.js";

export const FoodTruck = async () => {
  const entreeHTML = await EntreeChoices();
  const veggieHTML = await VeggieChoices();
  const sideHTML = await SideChoices();

  const salesHTML = await Sales();

  return `
        <header class="header">
            <img src="./images/hummus.png" class="logo" />
            <h1 class="title">Laura Kathryn's House of Hummus</h1>
        </header>

        <article class="choices">
            ${entreeHTML}
            ${veggieHTML}
            ${sideHTML}
        </article>

        <article>
            <button id="purchase">Purchase Combo</button>
        </article>

        <article class="customerOrders">
            <h2>Monthly Sales</h2>
            ${salesHTML}
        </article>

    `;
};
