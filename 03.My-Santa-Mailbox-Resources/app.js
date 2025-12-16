const url = "http://localhost:3030/jsonstore/gifts";

const loadButton = document.getElementById("load-presents");
const addButton = document.getElementById("add-present");
const editButton = document.getElementById("edit-present");
const giftsList = document.getElementById("gift-list");

const formContainer = document.querySelector("div#form");
const giftInput = formContainer.querySelector("input#gift");
const forWhomInput = formContainer.querySelector("input#for-whom");
const priceInput = formContainer.querySelector("input#price");

loadButton.addEventListener("click", loadPresents);

addButton.addEventListener("click", async () => {
    const body = createPresent();
    if (!body) return;
    await fetch(url, {
        method: "POST",
        body: JSON.stringify(body)
    });

    clearInputs();
    await loadPresents();
});

let giftToEdit = null;
editButton.addEventListener("click", async () => {
    if (!giftToEdit) return;

    const body = createPresent();
    if (!body) return;

    const putUrl = `${url}/${giftToEdit._id}`;
    await fetch(putUrl, { method: "PUT", body: JSON.stringify(body) });

    clearInputs();
    addButton.disabled = false;
    editButton.disabled = true;
    giftToEdit = null;
    await loadPresents();
});

function createPresent() {
    if (!giftInput.value || !forWhomInput.value || !priceInput.value) return null;
    return { gift: giftInput.value, price: priceInput.value, forWhom: forWhomInput.value };
}

function clearInputs() {
    giftInput.value = "";
    forWhomInput.value = "";
    priceInput.value = "";
}

async function loadPresents() {
    const getResponse = await fetch(url);
    const presents = await getResponse.json();

    giftsList.replaceChildren(...Object.entries(presents || {}).map(([id, data]) => {
        const present = Object.assign({}, data, { _id: id });
        return createPresentElement(present);
    }));
    loadButton.disabled = true;
}

function createPresentElement(present) {
    const giftHeader = document.createElement("p");
    giftHeader.textContent = present.gift;

    const priceHeader = document.createElement("p");
    priceHeader.textContent = present.price;

    const forWhomHeader = document.createElement("p");
    forWhomHeader.textContent = present.forWhom;

    const contentContainer = document.createElement("div");
    contentContainer.className = "content";
    contentContainer.appendChild(giftHeader);
    contentContainer.appendChild(priceHeader);
    contentContainer.appendChild(forWhomHeader);

    const changeButton = document.createElement("button");
    changeButton.className = "change-btn";
    changeButton.textContent = "Change";

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";

    const buttonsContainer = document.createElement("div");
    buttonsContainer.className = "buttons-container";
    buttonsContainer.appendChild(changeButton);
    buttonsContainer.appendChild(deleteButton);

    const presentElement = document.createElement("div");
    presentElement.className = "gift-box";
    presentElement.appendChild(contentContainer);
    presentElement.appendChild(buttonsContainer);

    changeButton.addEventListener("click", () => {
        presentElement.remove();

        giftInput.value = present.gift;
        forWhomInput.value = present.forWhom;
        priceInput.value = present.price;

        addButton.disabled = true;
        editButton.disabled = false;

        giftToEdit = present;
    });

    deleteButton.addEventListener("click", async () => {
        const deleteUrl = `${url}/${present._id}`;
        await fetch(deleteUrl, { method: "DELETE" });
        await loadPresents();
    });

    return presentElement;
}