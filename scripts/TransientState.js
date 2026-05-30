const transientState = {
  entreeId: 0,
  vegetableId: 0,
  sideId: 0,
};

const resetTransientState = () => {
  transientState.entreeId = 0;
  transientState.vegetableId = 0;
  transientState.sideId = 0;
};

export const setEntree = (id) => {
  transientState.entreeId = id;
};

export const setVegetable = (id) => {
  transientState.vegetableId = id;
};

export const setSide = (id) => {
  transientState.sideId = id;
};

export const getTransientState = () => structuredClone(transientState);

document.addEventListener("change", (event) => {
  if (event.target.name === "selectedEntree") {
    setEntree(parseInt(event.target.value));
  }
  if (event.target.name === "selectedVegetable") {
    setVegetable(parseInt(event.target.value));
  }
  if (event.target.name === "selectedSide") {
    setSide(parseInt(event.target.value));
  }
});

document.addEventListener("click", async (event) => {
  if (event.target.id === "purchase") {
    const purchase = {
      entreeId: transientState.entreeId,
      vegetableId: transientState.vegetableId,
      sideId: transientState.sideId,
    };

    await fetch("http://localhost:8088/purchases", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(purchase),
    });

    resetTransientState();

    document.dispatchEvent(new CustomEvent("stateChanged"));
  }
});
