window.addEventListener("load", solve);

function solve() {
  const form = document.querySelector("form");
  const placeInput = form.querySelector("input#place");
  const actionInput = form.querySelector("input#action");
  const personInput = form.querySelector("input#person");
  const addButton = form.querySelector("input#add-btn");

  const tasks = document.querySelector("ul#task-list");
  const doneTasks = document.querySelector("ul#done-list");

  addButton.addEventListener("click", () => {
    if (!placeInput.value || !actionInput.value || !personInput.value) return;

    const data = { place: placeInput.value, action: actionInput.value, person: personInput.value };

    const placeP = document.createElement("p");
    placeP.textContent = `Place:${data.place}`;

    const actionP = document.createElement("p");
    actionP.textContent = `Action:${data.action}`;
  
    const personP = document.createElement("p");
    personP.textContent = `Person:${data.person}`;

    const article = document.createElement("article");
    article.appendChild(placeP);
    article.appendChild(actionP);
    article.appendChild(personP);

    const editButton = createButton("edit");
    const doneButton = createButton("done");

    const divItem = document.createElement("div");
    divItem.className = "buttons";
    divItem.appendChild(editButton);
    divItem.appendChild(doneButton);

    const listItem = document.createElement("li");
    listItem.className = "clean-task";
    listItem.appendChild(article);
    listItem.appendChild(divItem);

    editButton.addEventListener("click", () => {
        listItem.remove();

        placeInput.value = data.place;
        actionInput.value = data.action;
        personInput.value = data.person;
    });

    const listItemDone = document.createElement("li");
    const article2 = document.createElement("article");

    const placeP2 = document.createElement("p");
    placeP2.textContent = `Place:${data.place}`;

    const actionP2 = document.createElement("p");
    actionP2.textContent = `Action:${data.action}`;
  
    const personP2 = document.createElement("p");
    personP2.textContent = `Person:${data.person}`;

    article2.appendChild(placeP2);
    article2.appendChild(actionP2);
    article2.appendChild(personP2);

    const deleteButton = createButton("delete");
    listItemDone.appendChild(article2);
    listItemDone.appendChild(deleteButton);

    doneButton.addEventListener("click", () => {
        listItem.remove();

        editButton.remove();
        doneButton.remove();
        doneTasks.appendChild(listItemDone);
    });

    deleteButton.addEventListener("click", () => {
        deleteButton.remove();
        doneTasks.remove(listItemDone);
    });

    tasks.appendChild(listItem);

    placeInput.value = "";
    actionInput.value = "";
    personInput.value = "";
  });

  function createButton(action) {
      const button = document.createElement("button");
      button.classList.add(action);
      button.textContent = action.charAt(0).toUpperCase() + action.slice(1);

      return button;
  }
}