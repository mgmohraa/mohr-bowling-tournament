// AUTO SAVE ALL TOURNAMENT FIELDS

const fields = document.querySelectorAll(
    "input, textarea"
);

// LOAD SAVED DATA
window.addEventListener("DOMContentLoaded", () => {

    fields.forEach((field, index) => {

        const saved = localStorage.getItem(
            `mohr-bowling-${index}`
        );

        if(saved){
            field.value = saved;
        }

    });

});

// SAVE LIVE DATA
fields.forEach((field, index) => {

    field.addEventListener("input", () => {

        localStorage.setItem(
            `mohr-bowling-${index}`,
            field.value
        );

    });

});